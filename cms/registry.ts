// Which content goes into which CMS global (one admin page per site page), with tab labels per section.
// The objects from lib/content are the defaults: they shape the admin fields and seed the database.
import { adhs, approach, benefits, business, ctaBand, email, footer, hero, images, nav, navCta, phone, process, services, site, testimonials, welcome } from "@/lib/content";
import { onlineTherapie } from "@/lib/content/online-therapie";
import { verhaltenstherapie } from "@/lib/content/verhaltenstherapie";
import { adhsTherapie } from "@/lib/content/adhs-therapie";
import * as u from "@/lib/content/unternehmen";
import * as m from "@/lib/content/ueber-mich";
import { booking, page, picker } from "@/lib/content/termin-buchen";
import { datenschutz, impressum } from "@/lib/content/legal";
import { EMAIL_INFO, emails, PLACEHOLDERS, type EmailKey } from "@/lib/content/emails";
import { closedDates, services as bookingServices, WEEKDAY_LONG, weeklyHours } from "@/lib/schedule";
import { icloudUrl } from "@/lib/blockedCalendar";
import { colors, FONTS, isColor, RADII, theme } from "@/lib/theme";
import type { Overrides } from "./schema";

const hhmm = (v: unknown) => (!v || /^([01]\d|2[0-3]):[0-5]\d$/.test(String(v)) ? true : "Bitte als HH:MM eingeben, z. B. 09:00");
const ymd = (v: unknown) => (/^\d{4}-\d{2}-\d{2}$/.test(String(v ?? "")) ? true : "Bitte als JJJJ-MM-TT eingeben, z. B. 2026-12-24");
const color = (label: string, description?: string) => ({
  label,
  validate: (v: unknown) => (isColor(v) ? true : "Bitte eine Farbe wie #133b38 oder oklch(50% 0.08 180) eingeben"),
  admin: { description, components: { Field: "/cms/fields/ColorField#ColorField" } },
});
const COLOR_LABELS: Record<keyof typeof colors, [string, string?]> = {
  primary: ["Hauptfarbe", "Akzente: Überzeilen, Nummern, Symbole, Abschluss-Banner"],
  primaryContent: ["Schrift auf Hauptfarbe"],
  secondary: ["Logo-Türkis", "Hell: als Fläche hinter dunkler Schrift, nicht als Schriftfarbe"],
  secondaryContent: ["Schrift auf Logo-Türkis"],
  accent: ["Call-to-Action", "„Termin buchen“-Buttons"],
  accentContent: ["Schrift auf Call-to-Action", "Weiß auf dem aktuellen Pink hat nur 3,8:1 Kontrast (empfohlen: mind. 4,5:1)"],
  neutral: ["Dunkle Flächen", "z. B. Zitat-Band und dunkle Abschnitte"],
  neutralContent: ["Schrift auf dunklen Flächen"],
  base100: ["Seitenhintergrund"],
  base200: ["Hintergrund Abschnitte"],
  base300: ["Linien & Rahmen"],
  baseContent: ["Schriftfarbe"],
  aura: ["Leuchtrahmen der Karten (Hover)", "Mit Transparenz, z. B. oklch(68% 0.12 171 / 0.6)"],
  ctaOverlay: ["Farbschleier über dem Foto im Abschluss-Banner", "Mit Transparenz, z. B. oklch(40% 0.07 180 / 0.85)"],
};
const fontOptions = Object.entries(FONTS).map(([value, label]) => ({ value, label }));
const radiusOptions = Object.entries(RADII).map(([value, label]) => ({ value, label: `${label} (${value})` }));

const EMAIL_KEYS = Object.keys(EMAIL_INFO) as EmailKey[];
const BUTTON_TARGET = { manage: "Führt zur Seite, auf der die Person den Termin ändern oder absagen kann (ohne Anmeldung).", rebook: "Führt zur Terminbuchung.", admin: "Führt zur Anfrage im Admin.", none: "Diese E-Mail hat keinen Link, das Feld bleibt ohne Wirkung." };

const COMMON = { "meta.title": { admin: { description: "Titel im Browser-Tab und bei Google" } } };

type Entry = { label: string; description: string; path: string; defaults: Record<string, unknown>; tabs?: Record<string, string>; tabPaths?: Record<string, string>; overrides?: Overrides; flat?: boolean };

export const registry = {
  website: {
    label: "Website & Navigation",
    description: "Seitentitel, Hauptmenü, Telefon, E-Mail und Footer – erscheint auf jeder Seite.",
    path: "/",
    defaults: { site, nav, navCta, phone, email, footer },
    tabs: { site: "Allgemein", nav: "Hauptmenü", navCta: "Menü-Button", phone: "Telefon", email: "E-Mail", footer: "Footer" },
  },
  startseite: {
    label: "Startseite",
    description: "Alle Abschnitte der Startseite, vom Kopfbereich bis zum Abschluss-Banner.",
    path: "/",
    defaults: { hero, welcome, adhs, benefits, services, approach, process, business, testimonials, ctaBand },
    tabs: { hero: "Kopfbereich", welcome: "Willkommen", adhs: "ADHS", benefits: "ADHS-Karten", services: "Therapie & Coaching", approach: "Mein Ansatz", process: "So funktioniert es", business: "Für Unternehmen", testimonials: "Stimmen", ctaBand: "Abschluss-Banner" },
    overrides: { "services.groups.items": { admin: { description: "Nummern der Einträge oben (0 = erster Eintrag)" } } },
  },
  "online-therapie": {
    label: "Online Therapie",
    description: "Seite „Online Therapie“: Angebot, Preise, Pakete und FAQ.",
    path: "/online-therapie",
    defaults: onlineTherapie,
    tabs: { meta: "SEO", header: "Kopfbereich", features: "Merkmale", hilfe: "Wobei ich helfe", angebot: "Angebot", kosten: "Preise", pakete: "Pakete", vorteile: "Vorteile", start: "So starten wir", faq: "FAQ" },
  },
  verhaltenstherapie: {
    label: "Verhaltenstherapie",
    description: "Seite „Verhaltenstherapie“: Methoden, Pakete und FAQ.",
    path: "/online-therapie/verhaltenstherapie",
    defaults: verhaltenstherapie,
    tabs: { meta: "SEO", header: "Kopfbereich", methoden: "Methoden", hilfe: "Wobei ich helfe", pakete: "Pakete", faq: "FAQ" },
  },
  "adhs-therapie": {
    label: "ADHS-Therapie",
    description: "Seite „ADHS-Therapie“: Ablauf, Pakete, meine Geschichte und FAQ.",
    path: "/online-therapie/adhs-therapie",
    defaults: adhsTherapie,
    tabs: { meta: "SEO", header: "Kopfbereich", verstehen: "ADHS verstehen", ablauf: "Ablauf", pakete: "Pakete", geschichte: "Meine Geschichte", faq: "FAQ" },
  },
  unternehmen: {
    label: "Für Unternehmen",
    description: "Seite „Für Unternehmen“: MHFA-Kurs, Formate und FAQ.",
    path: "/unternehmen",
    defaults: { meta: u.meta, hero: u.hero, challenges: u.challenges, mhfa: u.mhfa, audiences: u.audiences, collaboration: u.collaboration, course: u.course, courseGoal: u.courseGoal, courseContents: u.courseContents, formats: u.formats, organisation: u.organisation, faq: u.faq },
    tabs: { meta: "SEO", hero: "Kopfbereich", challenges: "Herausforderungen", mhfa: "MHFA", audiences: "Zielgruppen", collaboration: "Zusammenarbeit", course: "Kurs", courseGoal: "Kursziel", courseContents: "Kursinhalte", formats: "Formate", organisation: "Organisation", faq: "FAQ" },
  },
  "ueber-mich": {
    label: "Über mich",
    description: "Seite „Über mich“: Geschichte, Qualifikationen und Arbeitsweise.",
    path: "/ueber-mich",
    defaults: { meta: m.meta, hero: m.hero, story: m.story, adhs: m.adhs, qualifications: m.qualifications, workStyle: m.workStyle, languages: m.languages },
    tabs: { meta: "SEO", hero: "Kopfbereich", story: "Meine Geschichte", adhs: "ADHS", qualifications: "Qualifikationen", workStyle: "Arbeitsweise", languages: "Sprachen" },
  },
  "termin-buchen": {
    label: "Termin buchen",
    description: "Texte der Buchungsseite und des Termin-Widgets auf der Startseite.",
    path: "/termin-buchen",
    defaults: { page, booking, picker },
    tabs: { page: "Seite", booking: "Buchungsformular", picker: "Termin-Widget (Startseite)" },
    overrides: {
      "page.privat": { label: "Privatpersonen" },
      "page.privat.pricesLink": { label: "Link zu den Preisen" },
      "page.firmen": { label: "Unternehmen" },
      "page.hours": { label: "Sprechzeiten" },
      "page.hours.phoneLabel": { label: "Telefon-Überschrift" },
      "page.hours.phoneNote": { label: "Telefon-Hinweis" },
      "page.hours.today": { label: "Markierung „Heute“" },
      "page.book": { label: "Buchungsbereich" },
      "page.start": { label: "So starten wir" },
      "booking.legend": { label: "Legende" },
      "booking.legend.free": { label: "frei" },
      "booking.legend.booked": { label: "belegt" },
      "booking.legend.unavailable": { label: "nicht verfügbar" },
      "booking.closed": { label: "Tag geschlossen" },
      "picker.booked": { label: "belegt" },
    },
  },
  termine: {
    label: "Leistungen & Sprechzeiten",
    description: "Buchbare Leistungen mit Preisen, Sprechzeiten und geschlossene Tage.",
    path: "/termin-buchen",
    defaults: {
      services: bookingServices,
      hours: WEEKDAY_LONG.map((day, i) => ({ day, start: weeklyHours[i]?.[0] ?? "", end: weeklyHours[i]?.[1] ?? "" })),
      closedDates,
      blockedCalendar: "",
    },
    tabs: { services: "Leistungen", hours: "Sprechzeiten", closedDates: "Geschlossene Tage", blockedCalendar: "Blockierte Zeiten (iCloud)" },
    overrides: {
      "services.id": { label: "ID", admin: { description: "Wird in Links verwendet (?service=…); nur ändern, wenn alle Links angepasst werden." } },
      "services.group": { type: "select", label: "Gruppe", options: [{ label: "Privatpersonen", value: "privat" }, { label: "Unternehmen", value: "unternehmen" }] },
      "services.needsSlot": { label: "Wunschtermin wählbar" },
      hours: { minRows: 7, maxRows: 7, admin: { description: "Sonntag bis Samstag; Start und Ende leer lassen = keine Termine." } },
      "hours.day": { label: "Tag", admin: { readOnly: true } },
      "hours.start": { label: "Von", validate: hhmm },
      "hours.end": { label: "Bis", validate: hhmm },
      "closedDates.value": { label: "Datum", validate: ymd },
      blockedCalendar: {
        label: "Link zum öffentlichen iCloud-Kalender",
        validate: (v: unknown) => (!v || icloudUrl(String(v)) ? true : "Bitte den Link eines öffentlichen iCloud-Kalenders einfügen (beginnt mit webcal://…icloud.com)."),
        admin: {
          description:
            "Jeder Termin in diesem Kalender blockiert die Zeit auf der Website (Aktualisierung etwa alle 5 Minuten, nach „Veröffentlichen“). Einrichten: in der Kalender-App einen eigenen iCloud-Kalender, z. B. „Praxis blockiert“, anlegen; Mac: Rechtsklick auf den Kalender → Kalender teilen → „Öffentlicher Kalender“ anhaken, Link kopieren; iPhone: Kalender → (i) neben dem Kalender → „Öffentlicher Kalender“ → Link teilen. Der Link ist für jeden lesbar, der ihn kennt: dort nur „blockiert“ eintragen, keine Namen. Leer lassen = aus.",
        },
      },
    },
  },
  emails: {
    label: "E-Mail-Vorlagen",
    description:
      "Alle E-Mails rund um Terminanfragen, in der Reihenfolge des Ablaufs. Platzhalter in geschweiften Klammern werden beim Versand gefüllt, **fett** und Zeilenumbrüche gehen auch. Rechts die Vorschau mit Beispieldaten. Empfänger, Blindkopie und Testmodus: unter „E-Mail-Einstellungen“.",
    path: "/email-vorschau/anfrage",
    defaults: emails,
    tabs: { allgemein: "Allgemein", ...Object.fromEntries(EMAIL_KEYS.map((k) => [k, EMAIL_INFO[k].tab])) },
    tabPaths: Object.fromEntries(EMAIL_KEYS.map((k) => [k, `/email-vorschau/${k}`])),
    overrides: {
      "allgemein.signatur": { type: "textarea", label: "Gruß", admin: { rows: 3, description: "Unter jeder E-Mail an Personen (nicht an dich)." } },
      "allgemein.hinweis": { type: "textarea", label: "Hinweis ganz unten", admin: { rows: 2, description: "Kleingedruckt unter jeder E-Mail an Personen: warum sie diese E-Mail bekommen." } },
      ...Object.fromEntries(
        EMAIL_KEYS.flatMap((k) => [
          [`${k}.betreff`, { label: "Betreff", admin: { description: `Wann: ${EMAIL_INFO[k].when} Platzhalter: ${PLACEHOLDERS}.` } }],
          [`${k}.ueberschrift`, { label: "Überschrift" }],
          [`${k}.text`, { type: "textarea", label: "Text", admin: { rows: 10 } }],
          [`${k}.button`, { label: "Button", admin: { description: `${BUTTON_TARGET[EMAIL_INFO[k].link]} Leer = kein Button.` } }],
        ]),
      ),
    },
  },
  rechtliches: {
    label: "Impressum & Datenschutz",
    description: "Texte von Impressum und Datenschutzerklärung.",
    path: "/impressum",
    defaults: { impressum, datenschutz },
    tabs: { impressum: "Impressum", datenschutz: "Datenschutz" },
    tabPaths: { datenschutz: "/datenschutz" },
    overrides: {
      impressum: { labels: { singular: "Abschnitt", plural: "Abschnitte" }, admin: { description: "Jeder Abschnitt erscheint mit seiner Überschrift, auf großen Bildschirmen in zwei Spalten. Zeilen mit „:“ am Ende erscheinen als kleine Beschriftung; Links, E-Mail und Telefon werden anklickbar." } },
      "impressum.title": { label: "Überschrift" },
      "impressum.lines": { label: "Zeilen", labels: { singular: "Zeile", plural: "Zeilen" } },
      "impressum.lines.value": { label: "Zeile" },
      "datenschutz.value": { label: "Absatz" },
    },
  },
  design: {
    label: "Design (Farben & Schriften)",
    description: "Farben, Schriften und Ecken der ganzen Website.",
    path: "/",
    defaults: theme,
    tabs: { colors: "Farben", fonts: "Schriften", shape: "Ecken" },
    overrides: {
      ...Object.fromEntries(Object.entries(COLOR_LABELS).map(([k, [l, d]]) => [`colors.${k}`, color(l, d)])),
      "fonts.body": { type: "select", label: "Fließtext", options: fontOptions, required: true },
      "fonts.heading": { type: "select", label: "Überschriften", options: fontOptions, required: true },
      "shape.box": { type: "select", label: "Karten & Bilder", options: radiusOptions, required: true },
      "shape.button": { type: "select", label: "Buttons", options: radiusOptions, required: true },
      "shape.field": { type: "select", label: "Eingabefelder & kleine Buttons", options: radiusOptions, required: true },
    },
  },
  bilder: {
    label: "Bilder",
    description: "Welches Foto wo erscheint. Hier auch neue Fotos hochladen.",
    path: "/",
    defaults: images,
    flat: true,
    overrides: {
      lead: { label: "Titelbild Startseite" },
      hero: { label: "Foto am Felsen (Über mich)" },
      portrait: { label: "Porträt (Startseite: Willkommen · Über mich · ADHS-Therapie · Unternehmen)" },
      approach: { label: "Foto am Meer (Startseite: Mein Ansatz · Verhaltenstherapie · Unternehmen)" },
      testimonials: { label: "Foto mit Hunden (Startseite: Stimmen · ADHS-Therapie)" },
      business: { label: "Foto auf der Bank (Startseite: Für Unternehmen · Unternehmen)" },
      process: { label: "Foto am Felsen (Startseite: So funktioniert es)" },
      cta: { label: "Startseite: Abschluss-Banner (Hintergrund)" },
    },
  },
} satisfies Record<string, Entry>;

export type Slug = keyof typeof registry;
export const slugs = Object.keys(registry) as Slug[];
for (const e of Object.values(registry) as Entry[]) e.overrides = { ...COMMON, ...e.overrides };
