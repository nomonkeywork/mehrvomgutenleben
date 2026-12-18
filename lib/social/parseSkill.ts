// Reads the answer of the Claude skill "meike-social-posts" (its "Ausgabeformat") into the fields of a Social Post.
// Tolerates Markdown (**bold**, ## headings) or plain text, as pasted from the Claude app.

export type SkillSlide = { template: string; eyebrow: string; title: string; highlight: string; text: string; alt: string };
export type SkillPost = {
  title?: string;
  pillar?: string;
  format?: string;
  slides?: SkillSlide[];
  caption?: string;
  hashtags?: string;
  reelScript?: string;
  reviewNote?: string;
};

const PILLARS: [string, string][] = [
  ["mythos & fakt", "mythos"],
  ["so fühlt sich das an", "gefuehl"],
  ["alltagstool", "tool"],
  ["ablauf & vertrauen", "ablauf"],
  ["persönlich", "persoenlich"],
];
const FORMATS = ["karussell", "reel", "einzelbild"];
type Section = "slides" | "caption" | "hashtags" | "alt-texte" | "reel-skript";

const clean = (l: string) => l.replace(/\*\*/g, "").replace(/^#+\s*/, "").trim();
// "Säule: Mythos & Fakt | So fühlt …" (template left unfilled) → first option mentioned
const pick = <T>(value: string, options: [string, T][]) => options.find(([label]) => value.toLowerCase().includes(label))?.[1];

/** Template per slide: hook first, CTA last (from 3 slides), the post's "Vorlage" in between. From 5 slides the
 *  second-to-last is the skill's summary / "try this today" slide: the tool there, plain content for the rest. */
function templateFor(i: number, total: number, format: string | undefined, vorlage: string): string {
  if (format === "einzelbild" || total === 1) return vorlage.includes("zitat") ? "zitat" : "hook";
  if (i === 0) return "hook";
  if (i === total - 1 && total >= 3) return "cta";
  const tool = vorlage.includes("tool");
  if (total >= 5 && i === total - 2) return tool ? "tool" : "inhalt";
  return vorlage.includes("mythos") ? "mythos" : tool && total < 5 ? "tool" : "inhalt";
}

export function parseSkillOutput(raw: string): SkillPost {
  const out: SkillPost = {};
  const body: Record<Section, string[]> = { slides: [], caption: [], hashtags: [], "alt-texte": [], "reel-skript": [] };
  let vorlage = "";
  let section: Section | null = null;

  for (const line of raw.replace(/\r\n?/g, "\n").split("\n")) {
    const c = clean(line);
    const field = c.match(/^(Thema|Säule|Format|Vorlage|Bitte vor dem Posten prüfen):\s*(.*)$/i);
    if (field) {
      const [, key, value] = field;
      const k = key.toLowerCase();
      if (k === "thema") out.title = value.trim();
      else if (k === "säule") out.pillar = pick(value, PILLARS);
      else if (k === "format") out.format = pick(value, FORMATS.map((f) => [f, f]));
      else if (k === "vorlage") vorlage = value.toLowerCase();
      else out.reviewNote = value.trim();
      section = null;
      continue;
    }
    const heading = c.match(/^(Slides|Caption|Hashtags|Alt-Texte|Reel-Skript)\b\s*(\(.*\))?:?$/i);
    if (heading) {
      section = heading[1].toLowerCase() as Section;
      continue;
    }
    // body lines keep a leading "#" (hashtags); only bold markers go
    if (section) body[section].push(section === "caption" || section === "reel-skript" ? line.trimEnd() : line.replace(/\*\*/g, "").trim());
  }

  // Slides: "1. Titel: … | Text: …"; lines without a number continue the previous slide's text
  const slides: { title: string; text: string }[] = [];
  for (const l of body.slides) {
    const m = l.match(/^\d+[.)]\s*(.*)$/);
    if (m) {
      const [t, ...rest] = m[1].split(/\s*\|\s*(?=Text:)/i);
      slides.push({ title: t.replace(/^Titel:\s*/i, "").trim(), text: rest.join(" ").replace(/^Text:\s*/i, "").trim() });
    } else if (l && slides.length) {
      const s = slides[slides.length - 1];
      s.text = [s.text, l.replace(/^Text:\s*/i, "")].filter(Boolean).join("\n");
    }
  }
  const alts = body["alt-texte"].map((l) => l.match(/^\d+[.)]\s*(.*)$/)?.[1]?.trim()).filter((a): a is string => a !== undefined);
  if (slides.length)
    out.slides = slides.map((s, i) => ({ template: templateFor(i, slides.length, out.format, vorlage), eyebrow: "", title: s.title, highlight: "", text: s.text, alt: alts[i] ?? "" }));

  const text = (lines: string[]) => lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (text(body.caption)) out.caption = text(body.caption);
  if (text(body.hashtags)) out.hashtags = body.hashtags.join(" ").replace(/\s+/g, " ").trim();
  if (text(body["reel-skript"])) out.reelScript = text(body["reel-skript"]);
  return out;
}
