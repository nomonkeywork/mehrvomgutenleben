import type { PayloadRequest } from "payload";
import { SYSTEM_PROMPT } from "./prompt";

// Env: ANTHROPIC_API_KEY (required for drafts), ANTHROPIC_MODEL (optional),
// OPENAI_API_KEY (only for voice memos), OPENAI_TRANSCRIBE_MODEL (optional).
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
const TRANSCRIBE_MODEL = process.env.OPENAI_TRANSCRIBE_MODEL || "whisper-1";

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
  if (!process.env.OPENAI_API_KEY) throw new Error("Für Sprachnotizen fehlt OPENAI_API_KEY. Alternativ den Text ins Feld „Notizen“ diktieren.");
  if (!note.url) throw new Error("Sprachnotiz hat keine Datei.");
  const origin = process.env.NEXT_PUBLIC_SERVER_URL || new URL(req.url ?? "http://localhost:3000").origin;
  const url = new URL(note.url, origin);
  // the admin's login cookie only ever goes to this site (Payload serves the file and checks access), never to another host
  const own = url.origin === origin;
  const audio = await fetch(url, { headers: own ? { cookie: req.headers.get("cookie") ?? "", origin } : {} });
  if (!audio.ok) throw new Error(`Sprachnotiz konnte nicht gelesen werden (${audio.status}).`);
  const form = new FormData();
  form.append("file", new Blob([await audio.arrayBuffer()], { type: note.mimeType || "audio/mp4" }), note.filename || "sprachnotiz.m4a");
  form.append("model", TRANSCRIBE_MODEL);
  form.append("language", "de");
  const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: form,
  });
  if (!res.ok) throw new Error(`Transkription fehlgeschlagen (${res.status}): ${(await res.text()).slice(0, 200)}`);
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
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("Der KI-Entwurf ist nicht eingerichtet (ANTHROPIC_API_KEY fehlt). Alternativ: Text aus dem Claude-Skill im Tab „Idee“ einfügen und speichern.");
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

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4000,
      system: SYSTEM_PROMPT,
      tools: [POST_TOOL],
      tool_choice: { type: "tool", name: POST_TOOL.name },
      messages: [{ role: "user", content: ask }],
    }),
  });
  if (!res.ok) throw new Error(`KI-Entwurf fehlgeschlagen (${res.status}): ${(await res.text()).slice(0, 200)}`);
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
