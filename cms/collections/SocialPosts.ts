import { APIError, type CollectionBeforeChangeHook, type CollectionConfig, type Endpoint, type PayloadRequest } from "payload";
import { isAdmin, admins } from "../access";
import { aiConfigured, draftPost } from "@/lib/social/draft";
import { renderSlide, SLIDE_TEMPLATES } from "@/lib/social/render";
import { zip } from "@/lib/social/zip";
import { parseSkillOutput } from "@/lib/social/parseSkill";
import { igCaption, isSignedSlide, publish, signedSlidePath } from "@/lib/social/instagram";
import { igConnection } from "../instagram";
import sharp from "sharp";

export const PILLARS = [
  { label: "Mythos & Fakt", value: "mythos" },
  { label: "So fühlt sich das an", value: "gefuehl" },
  { label: "Alltagstool", value: "tool" },
  { label: "Ablauf & Vertrauen", value: "ablauf" },
  { label: "Persönlich", value: "persoenlich" },
] as const;

export const FORMATS = [
  { label: "Karussell", value: "karussell" },
  { label: "Reel", value: "reel" },
  { label: "Einzelbild", value: "einzelbild" },
] as const;

type U = { roles?: string[] | null } | null | undefined;
const deny = () => Response.json({ error: "Nicht angemeldet" }, { status: 401 });
const param = (req: PayloadRequest, k: string) => String((req.routeParams as Record<string, unknown> | undefined)?.[k] ?? "");

const fail = (error: string, status = 400) => Response.json({ error }, { status });
const getPost = (req: PayloadRequest) => req.payload.findByID({ collection: "social-posts", id: param(req, "id"), depth: 1, req });

/** Admin-only helpers: slide PNGs, all slides as a ZIP, and the AI draft. */
const endpoints: Endpoint[] = [
  {
    path: "/:id/slide/:n",
    method: "get",
    handler: async (req) => {
      if (!isAdmin(req.user as U)) return deny();
      const post = await getPost(req);
      const slides = post.slides ?? [];
      const n = Number(param(req, "n").replace(/\.png$/, ""));
      const slide = slides[n - 1];
      if (!slide) return Response.json({ error: "Slide nicht gefunden" }, { status: 404 });
      const png = await renderSlide(req, slide, n, slides.length);
      return new Response(png, { headers: { "Content-Type": "image/png", "Cache-Control": "private, no-store" } });
    },
  },
  {
    path: "/:id/slides.zip",
    method: "get",
    handler: async (req) => {
      if (!isAdmin(req.user as U)) return deny();
      const post = await getPost(req);
      const slides = post.slides ?? [];
      if (!slides.length) return Response.json({ error: "Noch keine Slides" }, { status: 404 });
      const name = (post.title || "post").toLowerCase().replace(/[^a-z0-9äöüß]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "post";
      // one after another: each render holds the fonts and a full-size image in memory
      const files: { name: string; data: Uint8Array }[] = [];
      for (const [i, s] of slides.entries()) files.push({ name: `${name}-${String(i + 1).padStart(2, "0")}.png`, data: await renderSlide(req, s, i + 1, slides.length) });
      const caption = [post.caption, post.hashtags].filter(Boolean).join("\n\n");
      if (caption) files.push({ name: `${name}-caption.txt`, data: new TextEncoder().encode(caption) });
      return new Response(zip(files), {
        headers: { "Content-Type": "application/zip", "Content-Disposition": `attachment; filename="${name}.zip"`, "Cache-Control": "private, no-store" },
      });
    },
  },
  {
    // public, but only with a signed link that expires: Instagram downloads the slides from here when publishing
    path: "/:id/ig/:file",
    method: "get",
    handler: async (req) => {
      const id = param(req, "id");
      const n = Number(param(req, "file").replace(/\.jpg$/, ""));
      if (!isSignedSlide(id, n, Number(req.searchParams.get("exp")), req.searchParams.get("sig") ?? "")) return fail("Link ungültig oder abgelaufen", 403);
      const post = await getPost(req);
      const slides = post.slides ?? [];
      const slide = slides[n - 1];
      if (!slide) return fail("Slide nicht gefunden", 404);
      // Instagram accepts JPEG only
      const jpg = await sharp(await renderSlide(req, slide, n, slides.length)).jpeg({ quality: 92 }).toBuffer();
      return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
    },
  },
  {
    path: "/:id/instagram",
    method: "post",
    handler: async (req) => {
      if (!isAdmin(req.user as U)) return deny();
      const post = await getPost(req);
      if (post.instagramUrl || post.status === "gepostet") return fail("Dieser Post ist schon als gepostet markiert.", 409);
      if (post.format === "reel") return fail("Reels (Video) bitte weiterhin direkt in Instagram posten.");
      const slides = (post.slides ?? []).slice(0, post.format === "einzelbild" ? 1 : 10);
      if (!slides.length) return fail("Noch keine Slides.");
      const caption = igCaption(post.caption, post.hashtags);
      if (caption.error) return fail(caption.error);
      const host = process.env.VERCEL_ENV === "production" ? process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined;
      if (!host) return fail("Direkt veröffentlichen geht nur auf der Live-Seite: Instagram muss die Bilder von dort abrufen können.");
      const conn = await igConnection(req);
      if (!conn) return fail("Instagram ist noch nicht verbunden (Social Media → Instagram-Verbindung).");
      const exp = Math.floor(Date.now() / 1000) + 3600;
      try {
        const r = await publish(conn, slides.map((s: { alt?: string | null }, i: number) => ({ url: `https://${host}${signedSlidePath(post.id, i + 1, exp)}`, alt: s.alt })), caption.text);
        const url = r.permalink ?? `https://www.instagram.com/${conn.username}/`;
        await req.payload.update({ collection: "social-posts", id: post.id, data: { status: "gepostet", instagramUrl: url }, req });
        return Response.json({ ok: true, url });
      } catch (e) {
        req.payload.logger.error(e, "instagram publish failed");
        return fail(e instanceof Error ? e.message : "Veröffentlichen fehlgeschlagen", 502);
      }
    },
  },
  {
    path: "/:id/draft",
    method: "post",
    handler: async (req) => {
      if (!isAdmin(req.user as U)) return deny();
      const post = await getPost(req);
      try {
        const data = await draftPost(req, post);
        await req.payload.update({ collection: "social-posts", id: post.id, data, req });
        return Response.json({ ok: true });
      } catch (e) {
        req.payload.logger.error(e, "social draft failed");
        return Response.json({ error: e instanceof Error ? e.message : "Entwurf fehlgeschlagen" }, { status: 502 });
      }
    },
  },
];

/** "Ausgabe aus Claude einfügen": the text of the Claude skill meike-social-posts fills the post's fields on save. */
const importSkillOutput: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  const raw = typeof data.skillImport === "string" ? data.skillImport.trim() : "";
  if (!raw) return data;
  const parsed = parseSkillOutput(raw);
  if (!parsed.slides?.length && !parsed.caption)
    throw new APIError("Im eingefügten Text wurden weder Slides noch Caption gefunden. Bitte die komplette Antwort aus Claude einfügen.", 400, null, true);
  const status = data.status ?? originalDoc?.status;
  return {
    ...data,
    ...parsed,
    title: data.title || originalDoc?.title || parsed.title || "Neuer Post",
    ...(status === "idee" || !status ? { status: "entwurf" } : {}),
    skillImport: "",
  };
};

/** Instagram posts: idea (text or voice memo) → AI draft → edit → slide PNGs in the site's design → posted. */
export const SocialPosts: CollectionConfig = {
  slug: "social-posts",
  labels: { singular: "Social Post", plural: "Social Posts" },
  defaultSort: "-updatedAt",
  admin: {
    group: "Social Media",
    components: { beforeListTable: ["/cms/admin/SocialHelp#SocialHelp"] },
    useAsTitle: "title",
    defaultColumns: ["title", "status", "plannedAt", "pillar", "format"],
    listSearchableFields: ["title", "caption", "notes"],
    description: "Thema anlegen, die Antwort des Claude-Skills „meike-social-posts“ einfügen (oder Idee/Sprachnotiz für den KI-Entwurf) und speichern. Slides und Caption anpassen, direkt auf Instagram veröffentlichen oder Bilder herunterladen und selbst posten.",
  },
  access: { read: admins, create: admins, update: admins, delete: admins },
  endpoints,
  hooks: { beforeChange: [importSkillOutput] },
  fields: [
    { name: "title", label: "Thema", type: "text", required: true, admin: { description: "Arbeitstitel, z. B. „ADHS bei Frauen: spät erkannt“." } },
    {
      type: "row",
      fields: [
        { name: "pillar", label: "Content-Säule", type: "select", options: [...PILLARS] },
        { name: "format", label: "Format", type: "select", defaultValue: "karussell", options: [...FORMATS] },
      ],
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Idee",
          fields: [
            { name: "voiceNote", label: "Sprachnotiz", type: "upload", relationTo: "voice-notes", admin: { description: "Aufnahme vom Handy (m4a, mp3, webm …). Wird beim Entwurf in Text umgewandelt." } },
            {
              name: "skillImport",
              label: "Ausgabe aus Claude einfügen",
              type: "textarea",
              admin: {
                rows: 6,
                description:
                  "Die komplette Antwort des Claude-Skills „meike-social-posts“ hier einfügen und speichern: Säule, Format, Slides, Caption, Hashtags, Alt-Texte und Prüfhinweis werden übernommen (vorhandene Slides und Caption werden ersetzt). Das Feld leert sich danach.",
              },
            },
            { name: "notes", label: "Notizen / Stichpunkte", type: "textarea", admin: { rows: 6, description: "Oder einfach hier hineinschreiben bzw. per Handy-Tastatur diktieren." } },
            { name: "transcript", label: "Transkript der Sprachnotiz", type: "textarea", admin: { rows: 6, readOnly: true, condition: (d) => Boolean(d?.transcript) } },
          ],
        },
        {
          label: "Slides",
          fields: [
            {
              name: "slides",
              label: "Slides",
              labels: { singular: "Slide", plural: "Slides" },
              type: "array",
              maxRows: 10,
              admin: { initCollapsed: true, components: { RowLabel: "/cms/admin/SocialTools#SlideRowLabel" } },
              fields: [
                { name: "template", label: "Vorlage", type: "select", required: true, defaultValue: "inhalt", options: [...SLIDE_TEMPLATES] },
                { name: "eyebrow", label: "Überzeile / Button", type: "text", admin: { description: "Kleine Zeile über dem Titel. Bei „Aufruf“: Text des Buttons." } },
                { name: "title", label: "Titel", type: "textarea", admin: { rows: 2, description: "Bei „Mythos & Fakt“: der Mythos. Bei „Zitat“: das Zitat." } },
                { name: "highlight", label: "Hervorgehobenes Wort", type: "text", admin: { description: "Ein Wort aus dem Titel, das in der Akzentfarbe erscheint (optional)." } },
                { name: "text", label: "Text", type: "textarea", admin: { rows: 4, description: "Bei „Mythos & Fakt“: der Fakt. Bei „Alltagstool“: ein Schritt pro Zeile. Bei „Zitat“: wer es sagt." } },
                { name: "alt", label: "Alternativtext", type: "text", admin: { description: "Für Instagram → Erweiterte Einstellungen → Alternativtext." } },
              ],
            },
          ],
        },
        {
          label: "Caption",
          fields: [
            { name: "caption", label: "Caption", type: "textarea", admin: { rows: 12 } },
            { name: "hashtags", label: "Hashtags", type: "textarea", admin: { rows: 3 } },
            { name: "reelScript", label: "Reel-Skript", type: "textarea", admin: { rows: 10, condition: (d) => d?.format === "reel" } },
          ],
        },
      ],
    },
    // sidebar
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: "idee",
      options: [
        { label: "Idee", value: "idee" },
        { label: "Entwurf", value: "entwurf" },
        { label: "Freigegeben", value: "freigegeben" },
        { label: "Geplant", value: "geplant" },
        { label: "Gepostet", value: "gepostet" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "plannedAt", label: "Geplant für", type: "date", admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime", displayFormat: "dd.MM.yyyy HH:mm" } } },
    { name: "reviewNote", label: "Bitte prüfen", type: "textarea", admin: { position: "sidebar", readOnly: true, condition: (d) => Boolean(d?.reviewNote), description: "Hinweis der KI zu heiklen Formulierungen." } },
    { name: "tools", type: "ui", admin: { position: "sidebar", components: { Field: { path: "/cms/admin/SocialTools#SocialTools", clientProps: { ai: aiConfigured() } } } } },
    { name: "instagramUrl", label: "Link zum Post", type: "text", admin: { position: "sidebar", condition: (d) => d?.status === "gepostet" } },
  ],
};
