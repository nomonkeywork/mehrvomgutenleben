import { ImageResponse } from "next/og";
import type { PayloadRequest } from "payload";
import { fromCms } from "@/cms/schema";
import { FONTS, theme as defaultTheme, type FontKey, type Theme } from "@/lib/theme";
import { toHex } from "./color";

/** Slide layouts; the same set as the Canva templates "Mehr vom guten Leben – Instagram". */
export const SLIDE_TEMPLATES = [
  { label: "Titelbild (Hook)", value: "hook" },
  { label: "Mythos & Fakt", value: "mythos" },
  { label: "Inhalt", value: "inhalt" },
  { label: "Alltagstool (Schritte)", value: "tool" },
  { label: "Zitat", value: "zitat" },
  { label: "Aufruf (CTA)", value: "cta" },
] as const;
export type SlideTemplate = (typeof SLIDE_TEMPLATES)[number]["value"];

export type Slide = { template?: string | null; eyebrow?: string | null; title?: string | null; highlight?: string | null; text?: string | null };

const W = 1080;
const H = 1350; // Instagram portrait 4:5
const SITE = "mehrvomgutenleben.de";

type Palette = Record<"dark" | "teal" | "mint" | "sage" | "pale" | "pink" | "white", string>;

export function palette(t: Theme): Palette {
  const c = t.colors;
  const d = defaultTheme.colors;
  const hex = (v: string, fallback: string) => toHex(v) ?? toHex(fallback) ?? "#000000";
  return {
    dark: hex(c.neutral, d.neutral),
    teal: hex(c.primary, d.primary),
    mint: hex(c.secondary, d.secondary),
    sage: hex(c.base100, d.base100),
    pale: hex(c.base200, d.base200),
    pink: hex(c.accent, d.accent),
    white: hex(c.primaryContent, d.primaryContent),
  };
}

/** The live "Design" page, so posts change with the website's colours and fonts. */
export async function getTheme(req: PayloadRequest): Promise<Theme> {
  try {
    const doc = await req.payload.findGlobal({ slug: "design", depth: 0, req });
    return doc?.updatedAt ? (fromCms(doc, defaultTheme) as Theme) : defaultTheme;
  } catch {
    return defaultTheme;
  }
}

// ImageResponse needs ttf/otf. Google Fonts serves truetype to a plain server fetch; the request comes from the
// server while rendering in the admin, never from a site visitor. Cached per font for the life of the function.
const fontCache = new Map<string, Promise<ArrayBuffer>>();
export function loadFont(family: string, weight: number): Promise<ArrayBuffer> {
  const key = `${family}:${weight}`;
  let p = fontCache.get(key);
  if (!p) {
    p = (async () => {
      const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}`)).text();
      const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
      if (!url) throw new Error(`Schrift „${family}“ konnte nicht geladen werden`);
      return (await fetch(url)).arrayBuffer();
    })();
    p.catch(() => fontCache.delete(key));
    fontCache.set(key, p);
  }
  return p;
}

/** A closed, smooth, slightly irregular blob (same shape family as the Canva templates). */
function blobPath(r: number, seed: number): string {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 10;
    const k = 1 + 0.09 * Math.sin(3 * a + seed) + 0.06 * Math.sin(5 * a + 2 * seed) + 0.04 * Math.cos(2 * a + seed);
    return [r + r * k * Math.cos(a), r + r * k * Math.sin(a)];
  });
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const start = mid(pts[pts.length - 1], pts[0]);
  let d = `M${start[0].toFixed(1)},${start[1].toFixed(1)}`;
  pts.forEach((p, i) => {
    const m = mid(p, pts[(i + 1) % pts.length]);
    d += ` Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`;
  });
  return d + "Z";
}

function Blob({ cx, cy, r, color, seed }: { cx: number; cy: number; r: number; color: string; seed: number }) {
  const s = r * 2.4;
  return (
    <svg width={s} height={s} viewBox={`${-r * 0.2} ${-r * 0.2} ${s} ${s}`} style={{ position: "absolute", left: cx - s / 2, top: cy - s / 2 }}>
      <path d={blobPath(r, seed)} fill={color} />
    </svg>
  );
}

/** Title with one word in the accent colour. Satori wraps flex items, so every word is its own span. */
function Title({ text, highlight, color, accent, size, font }: { text: string; highlight?: string | null; color: string; accent: string; size: number; font: string }) {
  const hl = highlight?.trim().toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", fontFamily: font, fontSize: size, lineHeight: 1.08, color }}>
      {words.map((w, i) => (
        <span key={i} style={{ marginRight: size * 0.25, color: hl && w.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, "") === hl.replace(/[^\p{L}\p{N}-]/gu, "") ? accent : color }}>
          {w}
        </span>
      ))}
    </div>
  );
}

function Eyebrow({ text, color }: { text?: string | null; color: string }) {
  if (!text) return null;
  return <div style={{ display: "flex", fontSize: 26, fontWeight: 600, letterSpacing: 5, color, marginBottom: 28 }}>{text.toUpperCase()}</div>;
}

function Footer({ n, total, color }: { n: number; total: number; color: string }) {
  return (
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 56, display: "flex", justifyContent: "space-between", fontSize: 24, color }}>
      <span>{SITE}</span>
      <span>{total > 1 ? `${n}/${total}` : ""}</span>
    </div>
  );
}

const lines = (t?: string | null) => (t ?? "").split("\n").map((l) => l.trim()).filter(Boolean);

function SlideView({ s, n, total, p, heading }: { s: Slide; n: number; total: number; p: Palette; heading: string }) {
  const tpl = (s.template ?? "inhalt") as SlideTemplate;
  const title = s.title?.trim() ?? "";
  const base = { width: W, height: H, display: "flex", flexDirection: "column" as const, position: "relative" as const, padding: "0 80px", fontSize: 40, lineHeight: 1.35 };

  switch (tpl) {
    case "hook":
      return (
        <div style={{ ...base, background: p.sage, color: p.dark, justifyContent: "center" }}>
          <Blob cx={840} cy={300} r={330} color={p.mint} seed={0.4} />
          <Blob cx={140} cy={1150} r={180} color={p.pale} seed={2.1} />
          <div style={{ position: "absolute", left: 880, top: 980, width: 34, height: 34, borderRadius: 999, background: p.pink }} />
          <div style={{ display: "flex", flexDirection: "column", marginTop: 120 }}>
            <Eyebrow text={s.eyebrow} color={p.teal} />
            <Title text={title} highlight={s.highlight} color={p.dark} accent={p.pink} size={title.length > 60 ? 76 : 96} font={heading} />
            <div style={{ display: "flex", marginTop: 70, fontSize: 32, fontWeight: 600, color: p.teal }}>{s.text?.trim() || "Swipe →"}</div>
          </div>
          <Footer n={n} total={total} color={p.teal} />
        </div>
      );
    case "mythos":
      return (
        <div style={{ ...base, background: p.sage, color: p.dark, paddingTop: 110 }}>
          <Blob cx={980} cy={140} r={200} color={p.mint} seed={1.3} />
          <Eyebrow text={s.eyebrow || "Mythos & Fakt"} color={p.teal} />
          <div style={{ display: "flex", flexDirection: "column", background: p.pale, borderRadius: 40, padding: "50px 60px", marginBottom: 40 }}>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 600, letterSpacing: 5, marginBottom: 20 }}>MYTHOS</div>
            <Title text={`„${title.replace(/^[„"“]|[“"”]$/g, "")}“`} color={p.dark} accent={p.pink} size={60} font={heading} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", background: p.teal, borderRadius: 40, padding: "50px 60px", color: p.white }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 26, fontWeight: 600, letterSpacing: 5, marginBottom: 20, color: p.mint }}>
              <div style={{ width: 18, height: 18, borderRadius: 999, background: p.pink, marginRight: 14 }} />
              FAKT
            </div>
            <div style={{ display: "flex", fontSize: 44, lineHeight: 1.3 }}>{s.text ?? ""}</div>
          </div>
          <Footer n={n} total={total} color={p.teal} />
        </div>
      );
    case "tool":
      return (
        <div style={{ ...base, background: p.mint, color: p.dark, paddingTop: 110 }}>
          <Blob cx={960} cy={160} r={240} color={p.sage} seed={0.9} />
          <Eyebrow text={s.eyebrow || "Alltagstool"} color={p.teal} />
          <div style={{ display: "flex", width: 820 }}>
            <Title text={title} highlight={s.highlight} color={p.dark} accent={p.pink} size={76} font={heading} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 70 }}>
            {lines(s.text).slice(0, 5).map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", background: p.sage, borderRadius: 36, padding: "34px 40px", marginBottom: 30 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 90, height: 90, borderRadius: 999, background: p.teal, color: p.white, fontFamily: heading, fontSize: 44, marginRight: 40, flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div style={{ display: "flex", flex: 1 }}>{l.replace(/^\d+[.)]\s*/, "")}</div>
              </div>
            ))}
          </div>
          <Footer n={n} total={total} color={p.teal} />
        </div>
      );
    case "zitat":
      return (
        <div style={{ ...base, background: p.dark, color: p.white, justifyContent: "center" }}>
          <Blob cx={100} cy={1250} r={260} color={p.teal} seed={1.7} />
          <div style={{ display: "flex", fontFamily: heading, fontSize: 300, lineHeight: 0.8, color: p.pink, height: 200 }}>“</div>
          <Title text={title.replace(/^[„"“]|[“"”]$/g, "")} highlight={s.highlight} color={p.white} accent={p.pink} size={title.length > 90 ? 64 : 84} font={heading} />
          <div style={{ display: "flex", marginTop: 50, fontSize: 34, color: p.mint }}>{s.text?.trim() ? `— ${s.text.trim().replace(/^[—–-]\s*/, "")}` : "— Meike Schumann"}</div>
          <Footer n={n} total={total} color={p.mint} />
        </div>
      );
    case "cta":
      return (
        <div style={{ ...base, background: p.teal, color: p.white, justifyContent: "center" }}>
          <Blob cx={900} cy={260} r={300} color={p.dark} seed={2.3} />
          <Blob cx={980} cy={280} r={120} color={p.mint} seed={0.2} />
          <div style={{ display: "flex", flexDirection: "column", marginTop: 180 }}>
            <Title text={title || "Erkennst du dich wieder?"} highlight={s.highlight} color={p.white} accent={p.mint} size={92} font={heading} />
            <div style={{ display: "flex", marginTop: 40, fontSize: 42, color: p.sage, width: 860 }}>
              {s.text?.trim() || "Im kostenlosen 10-minütigen Kennenlerngespräch schauen wir gemeinsam, was du brauchst."}
            </div>
            <div style={{ display: "flex", marginTop: 60 }}>
              <div style={{ display: "flex", background: p.mint, color: p.dark, borderRadius: 999, padding: "30px 64px", fontSize: 36, fontWeight: 600 }}>{s.eyebrow?.trim() || "Link in der Bio"}</div>
            </div>
            <div style={{ display: "flex", marginTop: 60, fontSize: 30, color: p.mint }}>Speichern · Teilen · Folgen</div>
          </div>
          <Footer n={n} total={total} color={p.mint} />
        </div>
      );
    default:
      return (
        <div style={{ ...base, background: p.sage, color: p.dark, paddingTop: 120 }}>
          <Blob cx={1020} cy={1240} r={260} color={p.mint} seed={2.7} />
          <div style={{ display: "flex", fontFamily: heading, fontSize: 110, lineHeight: 1, color: p.mint, marginBottom: 50 }}>{String(n).padStart(2, "0")}</div>
          <Eyebrow text={s.eyebrow} color={p.teal} />
          <Title text={title} highlight={s.highlight} color={p.dark} accent={p.pink} size={title.length > 50 ? 60 : 72} font={heading} />
          <div style={{ display: "flex", width: 120, height: 8, background: p.pink, margin: "50px 0" }} />
          <div style={{ display: "flex", flexDirection: "column", width: 880 }}>
            {lines(s.text).map((l, i) => (
              <div key={i} style={{ display: "flex", marginBottom: 22 }}>{l}</div>
            ))}
          </div>
          <Footer n={n} total={total} color={p.teal} />
        </div>
      );
  }
}

/** One slide as a 1080×1350 PNG in the website's current colours and fonts. */
export async function renderSlide(req: PayloadRequest, slide: Slide, n: number, total: number): Promise<Uint8Array<ArrayBuffer>> {
  const t = await getTheme(req);
  const p = palette(t);
  const heading = FONTS[(t.fonts.heading in FONTS ? t.fonts.heading : defaultTheme.fonts.heading) as FontKey];
  const body = FONTS[(t.fonts.body in FONTS ? t.fonts.body : defaultTheme.fonts.body) as FontKey];
  const [h400, b400, b600] = await Promise.all([loadFont(heading, 400), loadFont(body, 400), loadFont(body, 600)]);
  const img = new ImageResponse(
    (
      <div style={{ display: "flex", fontFamily: body }}>
        <SlideView s={slide} n={n} total={total} p={p} heading={heading} />
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: heading, data: h400, weight: 400, style: "normal" },
        { name: body, data: b400, weight: 400, style: "normal" },
        { name: body, data: b600, weight: 600, style: "normal" },
      ],
    },
  );
  return new Uint8Array(await img.arrayBuffer());
}
