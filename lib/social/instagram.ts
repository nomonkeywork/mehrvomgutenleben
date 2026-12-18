import { createHmac, timingSafeEqual } from "node:crypto";

// Instagram API with Instagram Login (no Facebook Page needed): https://developers.facebook.com/docs/instagram-platform/content-publishing
const GRAPH = "https://graph.instagram.com";
const VERSION = "v27.0";
export const DAY = 24 * 60 * 60 * 1000;

type Fields = Record<string, string | undefined>;
type IgError = { message?: string; code?: number };

/** German message for the admin; the raw Meta message stays in the text for support. */
export function igMessage(err: IgError | undefined, status: number): string {
  const code = err?.code;
  if (code === 190 || status === 401) return "Der Instagram-Zugang ist abgelaufen oder ungültig. Bitte unter Social Media → Instagram-Verbindung einen neuen Token eintragen.";
  if (code === 10 || code === 200 || status === 403) return "Instagram erlaubt das Veröffentlichen mit diesem Token nicht (Berechtigung instagram_business_content_publish fehlt).";
  if (code === 4 || code === 9 || code === 17 || code === 32 || code === 613 || status === 429) return "Instagram-Limit erreicht. Bitte später noch einmal versuchen.";
  return `Instagram: ${err?.message ?? `Fehler ${status}`}`;
}

async function call<T>(token: string, path: string, fields: Fields, method: "GET" | "POST" = "POST", versioned = true): Promise<T> {
  const url = new URL(`${GRAPH}${versioned ? `/${VERSION}` : ""}${path}`);
  const params = new URLSearchParams({ access_token: token });
  for (const [k, v] of Object.entries(fields)) if (v !== undefined) params.set(k, v);
  const res = await fetch(method === "GET" ? `${url}?${params}` : url, {
    method,
    ...(method === "POST" ? { body: params } : {}),
    signal: AbortSignal.timeout(60_000),
  });
  const body = (await res.json().catch(() => ({}))) as T & { error?: IgError };
  if (!res.ok || body.error) throw new Error(igMessage(body.error, res.status));
  return body;
}

/** The professional account behind a token (validates the token). */
export async function whoAmI(token: string): Promise<{ userId: string; username: string }> {
  const me = await call<{ id: string; user_id?: string; username?: string }>(token, "/me", { fields: "user_id,username" }, "GET");
  return { userId: String(me.user_id ?? me.id), username: me.username ?? "" };
}

/** Long-lived tokens last 60 days; refreshing (allowed once the token is 24 h old) restarts the 60 days. */
export async function refreshToken(token: string): Promise<{ token: string; expiresAt: string }> {
  const r = await call<{ access_token: string; expires_in: number }>(token, "/refresh_access_token", { grant_type: "ig_refresh_token" }, "GET", false);
  return { token: r.access_token, expiresAt: new Date(Date.now() + r.expires_in * 1000).toISOString() };
}

/** Publishes one image or a carousel (2–20) and returns the post's link. Instagram fetches the images from the URLs itself. */
export async function publish(
  conn: { token: string; userId: string },
  images: { url: string; alt?: string | null }[],
  caption: string,
): Promise<{ id: string; permalink?: string }> {
  const media = `/${conn.userId}/media`;
  const alt = (a?: string | null) => a?.trim().slice(0, 1000) || undefined;
  let creation: string;
  if (images.length === 1) {
    creation = (await call<{ id: string }>(conn.token, media, { image_url: images[0].url, caption, alt_text: alt(images[0].alt) })).id;
  } else {
    // one after another: each image is rendered on demand when Instagram fetches it
    const children: string[] = [];
    for (const im of images) children.push((await call<{ id: string }>(conn.token, media, { image_url: im.url, is_carousel_item: "true", alt_text: alt(im.alt) })).id);
    creation = (await call<{ id: string }>(conn.token, media, { media_type: "CAROUSEL", children: children.join(","), caption })).id;
  }
  for (let i = 0; ; i++) {
    const { status_code } = await call<{ status_code?: string }>(conn.token, `/${creation}`, { fields: "status_code" }, "GET");
    if (status_code === "FINISHED") break;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error("Instagram konnte die Bilder nicht verarbeiten. Bitte später noch einmal versuchen.");
    if (i >= 30) throw new Error("Instagram verarbeitet die Bilder noch. Bitte in ein paar Minuten auf Instagram nachsehen, bevor erneut veröffentlicht wird.");
    await new Promise((r) => setTimeout(r, 2000));
  }
  const { id } = await call<{ id: string }>(conn.token, `/${conn.userId}/media_publish`, { creation_id: creation });
  const permalink = await call<{ permalink?: string }>(conn.token, `/${id}`, { fields: "permalink" }, "GET").then((m) => m.permalink, () => undefined);
  return { id, permalink };
}

/** Caption + hashtags as posted; null plus a reason if Instagram would reject it. */
export function igCaption(caption?: string | null, hashtags?: string | null): { text: string; error?: string } {
  const text = [caption, hashtags].map((s) => s?.trim()).filter(Boolean).join("\n\n");
  if (text.length > 2200) return { text, error: `Caption und Hashtags sind zusammen ${text.length} Zeichen lang, Instagram erlaubt 2200.` };
  const tags = text.match(/#[\p{L}\p{N}_]+/gu)?.length ?? 0;
  if (tags > 30) return { text, error: `${tags} Hashtags, Instagram erlaubt höchstens 30.` };
  return { text };
}

// Slide images for Instagram are public but only via a signed link that expires (Instagram fetches them right away).
const sign = (id: string, n: number, exp: number) =>
  createHmac("sha256", process.env.PAYLOAD_SECRET ?? "").update(`ig-slide:${id}:${n}:${exp}`).digest("base64url").slice(0, 32);

export function signedSlidePath(id: string | number, n: number, exp: number): string {
  return `/api/social-posts/${id}/ig/${n}.jpg?exp=${exp}&sig=${sign(String(id), n, exp)}`;
}

export function isSignedSlide(id: string, n: number, exp: number, sig: string, now = Date.now()): boolean {
  if (!process.env.PAYLOAD_SECRET || !Number.isFinite(exp) || exp * 1000 < now) return false;
  const want = sign(id, n, exp);
  return sig.length === want.length && timingSafeEqual(Buffer.from(sig), Buffer.from(want));
}
