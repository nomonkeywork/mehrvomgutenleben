// Builds Payload admin fields from the site's default content objects (lib/content), so every section,
// text, list and image gets an edit field without a second hand-written schema, and converts between
// the CMS document and the content shape the components already use.
import type { Field, Tab } from "payload";

type Obj = Record<string, unknown>;
export type Overrides = Record<string, Record<string, unknown>>; // dotted key path → extra field props

const LABELS: Record<string, string> = {
  eyebrow: "Überzeile", title: "Titel", headline: "Überschrift", h1: "Überschrift (H1)", sub: "Unterzeile",
  intro: "Einleitung", lede: "Einleitungstext", lead: "Lead-Text", text: "Text", paragraphs: "Absätze",
  bullets: "Aufzählungspunkte", items: "Einträge", steps: "Schritte", stats: "Kennzahlen", facts: "Fakten",
  rows: "Zeilen", groups: "Gruppen", columns: "Spalten", links: "Links", link: "Link", cta: "Button",
  secondary: "Zweiter Button", actions: "Buttons", label: "Beschriftung", href: "Ziel (URL, /seite oder #anker)",
  value: "Wert", name: "Name", quote: "Zitat", note: "Hinweis", q: "Frage", a: "Antwort", meta: "SEO",
  description: "Beschreibung", image: "Bild", alt: "Alternativtext", src: "Bild", icon: "Symbol", price: "Preis",
  duration: "Dauer", sessions: "Sitzungen", book: "Buchungs-ID", anchorId: "Anker-ID", copyright: "Copyright",
  legal: "Rechtliche Links", glance: "Auf einen Blick", badge: "Badge", bullet: "Aufzählungspunkt",
};

/** "pricesLink" → "Prices link" when no German label is known. */
const human = (k: string) => LABELS[k] ?? (k.charAt(0).toUpperCase() + k.slice(1).replace(/([A-Z])/g, " $1").toLowerCase());
// Payload reserves "id" inside arrays for the row id.
const toField = (k: string) => (k === "id" ? "anchorId" : k);

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
/** A content image: { src: StaticImageData, alt }. */
export const isImg = (v: unknown): v is { src: Obj; alt: string } => isObj(v) && "alt" in v && isObj(v.src) && "src" in v.src;
/** Union of keys across array elements, so optional keys (e.g. Stat.sub) get a field too. */
const shapeOf = (arr: unknown[]): unknown => (arr.every(isObj) ? Object.assign({}, ...[...arr].reverse()) : arr[0]);

/** Content value → CMS data (string lists become rows, images become { src: media id, alt }). */
export function toCms(v: unknown, mediaId?: (img: { src: Obj; alt: string }) => unknown): unknown {
  if (isImg(v)) return { src: mediaId?.(v) ?? null, alt: v.alt };
  if (Array.isArray(v)) return v.map((x) => (isObj(x) ? toCms(x, mediaId) : { value: x }));
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [toField(k), toCms(x, mediaId)]));
  return v;
}

const BLUR = "data:image/gif;base64,R0lGODlhAQABAIAAAN/q5QAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw=="; // base-200 pixel

/** CMS data → content value, using the default value as the shape. Images without an upload keep the default photo. */
export function fromCms<T>(v: unknown, def: T): T {
  if (isImg(def)) {
    const img = isObj(v) ? v : {};
    const m = isObj(img.src) && typeof img.src.url === "string" ? img.src : null;
    const src = m ? { src: m.url, width: m.width, height: m.height, blurDataURL: m.blurDataURL || BLUR } : def.src;
    return { src, alt: typeof img.alt === "string" ? img.alt : def.alt } as T;
  }
  if (Array.isArray(def)) {
    if (!Array.isArray(v)) return def;
    const shape = shapeOf(def);
    // Keys come from the union shape (optional fields), fallback photos from the default row at that index.
    return v.map((row, i) => (isObj(shape) ? fromCms(row, { ...shape, ...def[i] }) : fromCms(isObj(row) ? row.value : row, shape))) as T;
  }
  if (isObj(def)) {
    const src = isObj(v) ? v : {};
    return Object.fromEntries(Object.keys(def).map((k) => [k, fromCms(src[toField(k)], def[k])])) as T;
  }
  return (v ?? undefined) as T;
}

/** One admin field for a content value. Defaults go on top-level values only, so new list rows start empty. */
function fieldFor(key: string, v: unknown, path: string, ov: Overrides, inArray: boolean): Field | null {
  const name = toField(key);
  const extra = ov[path] ?? {};
  const base = { name, label: human(name), ...extra };
  const dv = inArray ? {} : { defaultValue: toCms(v) };
  let f: Obj | null = null;
  if (isImg(v)) {
    f = { ...base, type: "group", fields: [
      { name: "src", label: "Bild", type: "upload", relationTo: "media", admin: { components: { afterInput: ["/cms/fields/ImageActions#ImageActions"] } } },
      { name: "alt", label: "Alternativtext", type: "text", ...(inArray ? {} : { defaultValue: v.alt }), admin: { description: "Beschreibt das Bild für Screenreader; leer lassen, wenn es nur Dekoration ist." } },
    ] };
  } else if (Array.isArray(v)) {
    const shape = shapeOf(v);
    const fields = isObj(shape) ? fieldsFrom(shape, path, ov, true) : [fieldFor("value", shape, `${path}.value`, ov, true)].filter(Boolean);
    f = { ...base, type: "array", ...dv, fields };
  } else if (isObj(v)) {
    f = { ...base, type: "group", fields: fieldsFrom(v, path, ov, inArray) };
  } else if (typeof v === "string") {
    f = { type: v.length > 80 ? "textarea" : "text", ...base, ...dv };
  } else if (typeof v === "number") {
    f = { type: "number", ...base, ...dv };
  } else if (typeof v === "boolean") {
    f = { type: "checkbox", ...base, ...dv };
  }
  return f as Field | null;
}

export function fieldsFrom(obj: Obj, prefix: string, ov: Overrides, inArray = false): Field[] {
  return Object.entries(obj)
    .map(([k, v]) => fieldFor(k, v, prefix ? `${prefix}.${k}` : k, ov, inArray))
    .filter((f): f is Field => f !== null);
}

/** One tab per page section (top-level key). Objects become named tabs; lists sit in an unnamed tab. */
export function tabsFrom(defaults: Obj, tabLabels: Record<string, string>, ov: Overrides): Tab[] {
  return Object.entries(defaults).map(([k, v]) => {
    const label = tabLabels[k] ?? human(k);
    return isObj(v) && !isImg(v)
      ? { name: toField(k), label, fields: fieldsFrom(v, k, ov) }
      : { label, fields: [fieldFor(k, v, k, ov, false)].filter((f): f is Field => f !== null) };
  });
}
