import { getVercelOidcToken } from "@vercel/functions/oidc";
import type { PayloadRequest } from "payload";
import { SYSTEM_PROMPT } from "./prompt";

// Both calls go through Vercel AI Gateway (one bill, no provider keys). On Vercel it authenticates with the
// deployment's OIDC token; elsewhere set AI_GATEWAY_API_KEY. Optional: AI_GATEWAY_MODEL, AI_GATEWAY_TRANSCRIBE_MODEL
// (IDs from https://ai-gateway.vercel.sh/v1/models).
const GATEWAY = "https://ai-gateway.vercel.sh";
const MODEL = process.env.AI_GATEWAY_MODEL || "anthropic/claude-sonnet-5.5";
const TRANSCRIBE_MODEL = process.env.AI_GATEWAY_TRANSCRIBE_MODEL || "openai/gpt-transcribe";

/** Whether drafts can work here: an API key, or running on Vercel (OIDC). */
export const aiConfigured = () => Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL || process.env.VERCEL_OIDC_TOKEN);

/** Fresh per request: Vercel rotates the OIDC token within the hour. */
async function gatewayAuth(): Promise<string> {
  const token = process.env.AI_GATEWAY_API_KEY || (await getVercelOidcToken().catch(() => ""));
  if (!token) throw new Error("Der KI-Entwurf ist hier nicht eingerichtet (kein AI-Gateway-Zugang). Alternativ: Text aus dem Claude-Skill im Tab „Idee“ einfügen und speichern.");
  return `Bearer ${token}`;
}

/** Gateway errors in words Meike can act on; the rest with status and a short excerpt. */
async function gatewayError(what: string, res: Response): Promise<Error> {
  const body = (await res.text()).slice(0, 300);
  if (res.status === 401 || res.status === 403) return new Error(`${what}: kein Zugriff auf das AI Gateway (${res.status}).`);
  if (res.status === 402 || /credit|budget|customer_verification/i.test(body)) return new Error(`${what}: AI-Gateway-Guthaben oder -Budget aufgebraucht bzw. nicht freigeschaltet.`);
  if (res.status === 429) return new Error(`${what}: zu viele Anfragen, bitte in einer Minute noch einmal.`);
  return new Error(`${what} fehlgeschlagen (${res.status}): ${body.slice(0, 200)}`);
}

type Post = {
  id: number | string;
  title?: string | null;
  notes?: string | null;
  transcript?: string | null;
  format?: string | null;
  pillar?: string | null;
  status?: string | null;
  voiceNote?: { url?: string | null; filename?: string | null; mimeType?: string | null } | number | string | null;
};

/** Voice memo → text. The file is read through Payload's own URL (Blob in production, ./media locally). */
async function transcribe(req: PayloadRequest, note: NonNullable<Exclude<Post["voiceNote"], number | string>>): Promise<string> {
  if (!note.url) throw new Error("Sprachnotiz hat keine Datei.");
  const origin = process.env.NEXT_PUBLIC_SERVER_URL || new URL(req.url ?? "http://localhost:3000").origin;
  const url = new URL(note.url, origin);
  // the admin's login cookie only ever goes to this site (Payload serves the file and checks access), never to another host
  const own = url.origin === origin;
  const audio = await fetch(url, { headers: own ? { cookie: req.headers.get("cookie") ?? "", origin } : {} });
  if (!audio.ok) throw new Error(`Sprachnotiz konnte nicht gelesen werden (${audio.status}).`);
  // the Gateway's transcription REST endpoint takes base64 in JSON (no multipart)
  const res = await fetch(`${GATEWAY}/v4/ai/transcription-model`, {
    method: "POST",
    headers: {
      Authorization: await gatewayAuth(),
      "ai-gateway-protocol-version": "0.0.1",
      "ai-transcription-model-specification-version": "4",
      "ai-model-id": TRANSCRIBE_MODEL,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ audio: Buffer.from(await audio.arrayBuffer()).toString("base64"), mediaType: note.mimeType || "audio/mp4" }),
  });
  if (!res.ok) throw await gatewayError("Transkription", res);
  return String(((await res.json()) as { text?: string }).text ?? "").trim();
}

// The answer as a forced tool call, so it is always valid JSON in the shape of the collection.
const POST_TOOL = {
  name: "instagram_post",
  description: "Der fertige Instagram-Post für Meike.",
  input_schema: {
    type: "object",
    required: ["pillar", "format", "slides", "caption", "hashtags"],
    properties: {
      title: { type: "string", description: "Kurzer Arbeitstitel (max. 8 Wörter)" },
      pillar: { type: "string", enum: ["mythos", "gefuehl", "tool", "ablauf", "persoenlich"] },
      format: { type: "string", enum: ["karussell", "reel", "einzelbild"] },
      slides: {
        type: "array",
        minItems: 1,
        maxItems: 10,
        items: {
          type: "object",
          required: ["template", "title"],
          properties: {
            template: { type: "string", enum: ["hook", "mythos", "inhalt", "tool", "zitat", "cta"] },
            eyebrow: { type: "string" },
            title: { type: "string" },
            highlight: { type: "string", description: "Ein Wort aus title, das farbig hervorgehoben wird" },
            text: { type: "string" },
            alt: { type: "string", description: "Alternativtext der Slide" },
          },
        },
      },
      caption: { type: "string" },
      hashtags: { type: "string", description: "Hashtags, durch Leerzeichen getrennt" },
      reelScript: { type: "string", description: "Nur bei Format Reel" },
      reviewNote: { type: "string", description: "Nur wenn etwas vor dem Posten geprüft werden sollte, sonst leer" },
    },
  },
} as const;

type Draft = {
  title?: string;
  pillar: string;
  format: string;
  slides: { template: string; eyebrow?: string; title: string; highlight?: string; text?: string; alt?: string }[];
  caption: string;
  hashtags: string;
  reelScript?: string;
  reviewNote?: string;
};

/** Idea (notes and/or voice memo) → fields for the "Social Posts" document. */
export async function draftPost(req: PayloadRequest, post: Post): Promise<Record<string, unknown>> {
  const note = post.voiceNote && typeof post.voiceNote === "object" ? post.voiceNote : null;
  const transcript = note ? post.transcript || (await transcribe(req, note)) : "";
  const input = [post.notes?.trim(), transcript].filter(Boolean).join("\n\n");
  if (!input && !post.title) throw new Error("Bitte zuerst eine Notiz schreiben oder eine Sprachnotiz hochladen.");

  const ask = [
    `Thema: ${post.title || "(aus dem Inhalt ableiten)"}`,
    ...(post.format ? [`Gewünschtes Format: ${post.format}`] : []),
    ...(post.pillar ? [`Content-Säule: ${post.pillar}`] : []),
    "",
    input ? `Meikes Input:\n"""\n${input}\n"""` : "Kein weiterer Input, nur das Thema.",
  ].join("\n");

  // Anthropic Messages API, served by the Gateway with the same request shape
  const res = await fetch(`${GATEWAY}/v1/messages`, {
    method: "POST",
    headers: { Authorization: await gatewayAuth(), "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4000,
      system: SYSTEM_PROMPT,
      tools: [POST_TOOL],
      tool_choice: { type: "tool", name: POST_TOOL.name },
      messages: [{ role: "user", content: ask }],
    }),
  });
  if (!res.ok) throw await gatewayError("KI-Entwurf", res);
  const body = (await res.json()) as { content?: { type: string; input?: unknown }[] };
  const d = body.content?.find((c) => c.type === "tool_use")?.input as Draft | undefined;
  if (!d?.slides?.length) throw new Error("Die KI hat keinen verwertbaren Entwurf geliefert. Bitte noch einmal versuchen.");

  return {
    ...(post.title ? {} : { title: d.title || "Neuer Post" }),
    transcript: transcript || post.transcript || undefined,
    pillar: d.pillar,
    format: d.format,
    slides: d.slides.slice(0, 10).map((s) => ({ template: s.template, eyebrow: s.eyebrow ?? "", title: s.title, highlight: s.highlight ?? "", text: s.text ?? "", alt: s.alt ?? "" })),
    caption: d.caption,
    hashtags: d.hashtags,
    reelScript: d.reelScript ?? "",
    reviewNote: d.reviewNote ?? "",
    ...(post.status === "idee" ? { status: "entwurf" } : {}),
  };
}
