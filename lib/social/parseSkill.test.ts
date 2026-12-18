import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSkillOutput } from "./parseSkill.ts";

const markdown = `**Thema:** ADHS bei Frauen: spät erkannt
**Säule:** Mythos & Fakt
**Format:** Karussell
**Vorlage:** Mythos-Fakt

**Slides**
1. Titel: ADHS haben nur zappelige Jungs. | Text:
2. Titel: Mädchen fallen seltener auf | Text: Viele sind still, verträumt, angepasst.
Oft erst mit 40 oder 50 erkannt.
3. Titel: Was jetzt hilft | Text: Eine sorgfältige Abklärung schafft Klarheit.
4. Titel: Erkennst du dich wieder? | Text: Im kostenlosen Kennenlerngespräch schauen wir gemeinsam.

**Caption**
ADHS haben nur zappelige Jungs. Wirklich?

Viele Frauen erfahren erst spät davon.

Speicher dir den Post.

**Hashtags**
#ADHS #ADHSFrauen
#ADHSspätdiagnose

**Alt-Texte**
1. Grüne Fläche mit dem Satz „ADHS haben nur zappelige Jungs.“
2. Text über Mädchen mit ADHS.
3. Text zur Abklärung.
4. Einladung zum Kennenlerngespräch.

**Bitte vor dem Posten prüfen:** Zahl im Slide 2 [prüfen]`;

test("parseSkillOutput: Markdown answer of the skill", () => {
  const p = parseSkillOutput(markdown);
  assert.equal(p.title, "ADHS bei Frauen: spät erkannt");
  assert.equal(p.pillar, "mythos");
  assert.equal(p.format, "karussell");
  assert.deepEqual(p.slides?.map((s) => s.template), ["hook", "mythos", "mythos", "cta"]);
  assert.equal(p.slides?.[0].title, "ADHS haben nur zappelige Jungs.");
  assert.equal(p.slides?.[0].text, "");
  assert.equal(p.slides?.[1].text, "Viele sind still, verträumt, angepasst.\nOft erst mit 40 oder 50 erkannt.");
  assert.equal(p.slides?.[3].alt, "Einladung zum Kennenlerngespräch.");
  assert.equal(p.caption, "ADHS haben nur zappelige Jungs. Wirklich?\n\nViele Frauen erfahren erst spät davon.\n\nSpeicher dir den Post.");
  assert.equal(p.hashtags, "#ADHS #ADHSFrauen #ADHSspätdiagnose");
  assert.equal(p.reviewNote, "Zahl im Slide 2 [prüfen]");
});

test("parseSkillOutput: plain text, reel, unfilled options, nothing found", () => {
  const p = parseSkillOutput("Thema: Angst im Supermarkt\nSäule: So fühlt sich das an | Alltagstool\nFormat: Reel\n\n## Slides\n1. Titel: Herzrasen an der Kasse\n\n## Reel-Skript (nur bei Format Reel)\nHook (gesprochen + Overlay): Kennst du das?\nB-Roll-Idee: Tee");
  assert.equal(p.pillar, "gefuehl");
  assert.equal(p.format, "reel");
  assert.deepEqual(p.slides, [{ template: "hook", eyebrow: "", title: "Herzrasen an der Kasse", highlight: "", text: "", alt: "" }]);
  assert.equal(p.reelScript, "Hook (gesprochen + Overlay): Kennst du das?\nB-Roll-Idee: Tee");
  assert.equal(p.caption, undefined);
  assert.deepEqual(parseSkillOutput("Hallo, wie geht's?"), {});
});

test("parseSkillOutput: second-to-last slide from 5 slides", () => {
  const slides = (v: string, n: number) => parseSkillOutput(`Vorlage: ${v}\nSlides\n${Array.from({ length: n }, (_, i) => `${i + 1}. Titel: S${i + 1}`).join("\n")}`).slides?.map((s) => s.template);
  assert.deepEqual(slides("Mythos-Fakt", 6), ["hook", "mythos", "mythos", "mythos", "inhalt", "cta"]);
  assert.deepEqual(slides("Tool", 6), ["hook", "inhalt", "inhalt", "inhalt", "tool", "cta"]);
  assert.deepEqual(slides("Tool", 3), ["hook", "tool", "cta"]);
});

test("parseSkillOutput: Einzelbild mit Zitat", () => {
  const p = parseSkillOutput("Format: Einzelbild\nVorlage: Zitat\nSlides\n1. Titel: Du bist nicht zu viel. | Text: Meike Schumann");
  assert.equal(p.slides?.[0].template, "zitat");
  assert.equal(p.slides?.[0].text, "Meike Schumann");
});
