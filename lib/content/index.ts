// All German copy, verbatim from mehrvomgutenleben.de (fetched 2026-12-17).
import type { StaticImageData } from "next/image";
import imgHero from "@/public/images/meike-hero.jpg";
import imgPortrait from "@/public/images/meike-portrait.jpg";
import imgAnsatz from "@/public/images/meike-ansatz.jpg";
import imgHunde from "@/public/images/meike-hunde.jpg";
import imgBank from "@/public/images/meike-bank.jpg";
import imgArme from "@/public/images/meike-arme.jpg";
import imgLead from "@/public/images/meike-lead.jpg";

export type Link = { label: string; href: string };
export type Item = { title: string; text: string };
export type Stat = { value: string; label: string; sub?: string };
export type Testimonial = { quote: string; name: string };
export type Img = { src: StaticImageData; alt: string };

// Photos from mehrvomgutenleben.de, used with the client's permission.
export const images = {
  lead: { src: imgLead, alt: "Meike Schumann reißt am Strand die Arme in die Höhe" },
  hero: { src: imgHero, alt: "Meike Schumann sitzt lächelnd auf einem Felsen am Strand" },
  portrait: { src: imgPortrait, alt: "Porträt von Meike Schumann vor einer hellen Wand" },
  approach: { src: imgAnsatz, alt: "Meike Schumann steht auf einem Felsen am Meer und blickt in die Ferne" },
  testimonials: { src: imgHunde, alt: "Meike Schumann mit zwei Hunden am Strand" },
  business: { src: imgBank, alt: "Meike Schumann sitzt auf einer Holzbank" },
  process: { src: imgHero, alt: "Meike Schumann sitzt lächelnd auf einem Felsen am Strand" },
  cta: { src: imgArme, alt: "" }, // decorative background
} satisfies Record<string, Img>;

export const BOOKING = "/termin-buchen#buchen";

export const site = {
  title: "Heilpraktikerin für Psychotherapie, ADHS-Diagnostik und Coaching",
  brand: "Mehr vom guten Leben",
  person: "Meike Schumann",
  tagline: "Online Psychotherapie für Privatpersonen und Unternehmen",
  description:
    "Meike Schumann – Heilpraktikerin für Psychotherapie, ADHS-Diagnostik & Coaching. Online und in Präsenz, auf Deutsch und Englisch.",
  cta: { label: "Kostenloses Erstgespräch*", href: BOOKING } satisfies Link,
  ctaNote: "", // optional line under the hero buttons; the 10 minutes are in the button label now
};

// In-page anchors; ids live on the section components.
export const nav: Link[] = [
  { label: "Online Therapie", href: "/online-therapie" },
  { label: "Verhaltenstherapie", href: "/online-therapie/verhaltenstherapie" },
  { label: "ADHS-Therapie", href: "/online-therapie/adhs-therapie" },
  { label: "Für Unternehmen", href: "/unternehmen" },
  { label: "Über mich", href: "/ueber-mich" },
];
export const phone: Link = { label: "+49(0) 151 287 798 01", href: "tel:+4915128779801" };
export const email: Link = { label: "E-Mail schreiben", href: "mailto:meike.schumann@mehrvomgutenleben.de" };
export const navCta: Link = { label: "Termin buchen", href: BOOKING };

export const hero = {
  eyebrow: "ADHS im Erwachsenenalter",
  headline: "„Zu sensibel, zu viel, zu bunt, zu anders\"",
  sub: "- und endlich verstehen, warum.",
  cta: { label: "Kostenloses Kennenlerngespräch (10\u00a0min)", href: BOOKING } satisfies Link,
  secondary: { label: "Mehr über mich", href: "/ueber-mich" } satisfies Link,
};

export const welcome = {
  eyebrow: "WILLKOMMEN",
  title: "Ich bin Meike Schumann",
  lead: "Heilpraktikerin für Psychotherapie, systemischer Coach, ADHS-Expertin und selbst betroffen.",
  paragraphs: [
    "Ich unterstütze Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders\" fühlen – und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.",
    "Ich arbeite auf Deutsch und Englisch, hauptsächlich online per Videocall und auf Anfrage auch in Präsenz in Hannover/Wedemark oder zeitweise an der Algarve (Portugal).",
  ],
};

export const adhs = {
  eyebrow: "ADHS im Erwachsenenalter",
  title: "ADHS Diagnostik und Therapie online",
  intro:
    "Viele Erwachsene und junge Erwachsene erleben seit Jahren innere Unruhe, Konzentrationsprobleme oder emotionale Achterbahnfahrten ohne zu wissen, dass dahinter eine ADHS stehen kann. Besonders Frauen werden oft erst spät diagnostiziert.",
  bullets: [
    "Strukturierte ADHS-Diagnostik mit Anamnese, Fragebögen und differenzialdiagnostischer Einschätzung",
    "Überweisung an kooperierende Fachärzt:innen für körperliche Untersuchung und ggf. Medikation",
    "Therapeutische Begleitung und Coaching für alltagstaugliche Strategien",
  ],
  link: { label: "Mehr erfahren", href: "/online-therapie/adhs-therapie" } satisfies Link,
};

// "Why people switch" equivalent: the 3 ✓ bullets (verbatim) + the "Mein Ansatz" intro as 4th card.
export const benefits: { eyebrow: string; title: string; intro: string; items: Item[] } = {
  eyebrow: adhs.eyebrow,
  title: adhs.title,
  intro: adhs.intro,
  items: [
    { title: "Strukturierte Diagnostik", text: adhs.bullets[0] },
    { title: "Fachärztliche Kooperation", text: adhs.bullets[1] },
    { title: "Begleitung & Coaching", text: adhs.bullets[2] },
    {
      title: "Individueller Ansatz",
      text: "Mein Ansatz verbindet verschiedene Methoden, die ich individuell auf dich abstimme.",
    },
  ],
};

export const services = {
  eyebrow: "THERAPIE & COACHING",
  title: "Online Therapie bei ADHS, Angst, Depression und Burnout",
  intro:
    "Ich begleite dich bei ADHS, Ängsten, Depressionen, innerer Unruhe, Krisen oder wenn du dich neu sortieren möchtest.",
  items: [
    {
      title: "ADHS bei Erwachsenen & jungen Erwachsenen",
      text: "Diagnostik, Psychoedukation und alltagstaugliche Strategien für ein Leben, das zu deinem Gehirn passt.",
    },
    {
      title: "Ängste & Panikattacken",
      text: "Verstehen, was die Angst antreibt, und konkrete Werkzeuge entwickeln, um wieder handlungsfähig zu werden.",
    },
    {
      title: "Depression & Erschöpfung",
      text: "Wege aus der inneren Leere, Gefühllosigkeit und Erschöpfung – Schritt für Schritt zurück ins Spüren.",
    },
    {
      title: "Krisen & Umbrüche",
      text: "Begleitung in Lebenskrisen, beruflichen Veränderungen und bei dem Gefühl, dass das bisherige Leben nicht mehr passt.",
    },
    {
      title: "Selbstwert & Identität",
      text: "Selbstbewusstsein stärken, innere Kritiker verstehen und ein stimmigeres Bild von dir selbst entwickeln.",
    },
    {
      title: "Schlaf & innere Unruhe",
      text: "Schlafstörungen, kreisende Gedanken und das Gedankenkarussell zur Ruhe bringen – mit bewährten Methoden.",
    },
  ] satisfies Item[],
  // 3 grouped cards for the "Three kinds of care" layout; indexes into items.
  groups: [
    { title: "ADHS & Diagnostik", items: [0] },
    { title: "Angst, Depression & Krisen", items: [1, 2, 3] },
    { title: "Selbstwert, Schlaf & Coaching", items: [4, 5] },
  ],
  link: { label: "Alle Therapie Angebote ansehen", href: "/online-therapie" } satisfies Link,
};

export const approach = {
  eyebrow: "MEIN ANSATZ",
  title: "Verhaltenstherapie online und Systemisches Coaching",
  intro:
    "Mein Ansatz verbindet verschiedene Methoden, die ich individuell auf dich abstimme. Mir ist wichtig, dass du nicht nur verstehst, warum es dir so geht, sondern konkrete, alltagstaugliche Schritte findest.",
  items: [
    {
      title: "Kognitive Verhaltenstherapie",
      text: "Gedanken, Gefühle und Verhalten verstehen und gezielt verändern – evidenzbasiert und alltagstauglich.",
    },
    {
      title: "Körperorientierte Elemente",
      text: "Atem, Yin Yoga und Nervensystemarbeit als ergänzende Werkzeuge für Regulation und Entspannung.",
    },
    {
      title: "Systemisches Coaching",
      text: "Klarheit in komplexen Situationen, Beziehungen und Entscheidungsprozessen – beruflich wie privat.",
    },
    {
      title: "Human Design",
      text: "Optional als Reflexions-Tool für Entscheidungen und Selbstverständnis – wenn du möchtest.",
    },
  ] satisfies Item[],
  link: { label: "Mehr erfahren", href: "/online-therapie/verhaltenstherapie" } satisfies Link,
};

export const process = {
  eyebrow: "SO FUNKTIONIERT ES",
  title: "Psychotherapie online: So starten wir",
  intro: "Vom ersten Kontakt bis zur Zusammenarbeit, einfach und unkompliziert.",
  steps: [
    { title: "Kontakt aufnehmen", text: "Schreib mir über das Kontaktformular oder buche direkt einen Termin." },
    { title: "Kennenlerngespräch", text: "10 Minuten per Videocall kostenlos und unverbindlich." },
    { title: "Erstgespräch", text: "90 Minuten ausführliche Anamnese, in der wir deine Situation und Ziele klären." },
    { title: "Begleitung", text: "Individuelle Therapie & Coaching als Einzelsitzungen oder im Paket." },
  ] satisfies Item[],
};

export const business = {
  eyebrow: "FÜR UNTERNEHMEN",
  title: "Mental Health First Aid",
  intro:
    "Erste Hilfe für die psychische Gesundheit im Unternehmen. Sensibilisierung, Früherkennung und sichere Handlungsschritte für Ihre Mitarbeitenden und Führungskräfte.",
  bullets: [
    "Psychische Krisen erkennen und richtig handeln",
    "12 oder 16 Stunden Kursformate, flexibel anpassbar",
    "In Präsenz oder online, bis 20 Teilnehmende",
    "Teilnahmebestätigung als Mental First Aider",
  ],
  stats: [
    { value: "12–16h", label: "Kursformate", sub: "flexibel anpassbar" },
    { value: "≤ 20", label: "Teilnehmende", sub: "pro Kurs" },
    { value: "DE / EN", label: "Englische und deutsche", sub: "Kurssprachen" },
    { value: "✓", label: "Teilnahmebestätigung" },
  ] satisfies Stat[],
  link: { label: "Zum Kursangebot", href: "/unternehmen#kursangebot" } satisfies Link,
};

export const testimonials = {
  eyebrow: "STIMMEN",
  title: "Was Klient:innen sagen",
  items: [
    {
      quote:
        "„Die Techniken, die vor, während oder nach einer belastenden Situation eingesetzt werden können, sind verblüffend einfach zu erlernen und sehr effektiv! Ich bin nun viel gelassener und empfinde viel mehr Freude an meinem Leben.\"",
      name: "Claudia S.",
    },
    {
      quote:
        "„Sie hat es geschafft, dass ich mich wieder wahrnehmen und fühlen kann. Frau Schumann öffnete wieder meinen Blick für die schönen Dinge und gibt mir Methoden an die Hand, mit den anderen Dingen besser umzugehen.\"",
      name: "Ramona S.",
    },
  ] satisfies Testimonial[],
};

export const ctaBand = {
  eyebrow: "BEREIT?",
  title: "Kostenloses Kennenlerngespräch",
  intro:
    "Bevor wir miteinander arbeiten, biete ich dir ein kurzes, unverbindliches Kennenlerngespräch per Videocall an.",
  facts: [
    { icon: "◷", label: "10 Minuten" },
    { icon: "◉", label: "Per Videocall" },
    { icon: "◈", label: "Per Telefongespräch" },
  ],
  cta: site.cta,
  note: site.ctaNote,
};

export const footer = {
  columns: [
    {
      title: "FÜR PRIVATPERSONEN",
      links: [
        { label: "Online Therapie", href: "/online-therapie" },
        { label: "Verhaltenstherapie", href: "/online-therapie/verhaltenstherapie" },
        { label: "ADHS Therapie", href: "/online-therapie/adhs-therapie" },
        { label: "Ablauf & Kosten", href: "/online-therapie#kosten" },
      ],
    },
    {
      title: "FÜR UNTERNEHMEN",
      links: [
        { label: "Übersicht", href: "/unternehmen" },
        { label: "Mental Health Workshops", href: "/unternehmen#kursangebot" },
        { label: "Ablauf & Kosten", href: "/unternehmen#formate" },
      ],
    },
    {
      title: "KONTAKT",
      links: [
        { label: "E-Mail schreiben", href: "mailto:meike.schumann@mehrvomgutenleben.de" },
        { label: "+49(0) 151 287 798 01", href: "tel:+4915128779801" },
        { label: "Über mich", href: "/ueber-mich" },
        { label: "Termin buchen", href: BOOKING },
      ],
    },
  ] satisfies { title: string; links: Link[] }[],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ] satisfies Link[],
  copyright: "© 2026 Meike Schumann",
};
