// German copy verbatim from mehrvomgutenleben.de/unternehmen and /unternehmen/mhfa-workshops (merged into one page).
import type { Package } from "@/components/ui/PackageCards";
import type { Item, Link } from "@/lib/content";

// Business CTAs preselect the course in the booking form; ids from lib/schedule.ts.
const book = (service: "mfa-12h" | "mfa-16h" | "coaching-im-flow") => `/termin-buchen?service=${service}#buchen`;

export const hero = {
  eyebrow: "FÜR UNTERNEHMEN",
  title: "Mental Health für Unternehmen",
  lede: "Mental Health Training, Workshops und Beratung für Ihr betriebliches Gesundheitsmanagement. Psychische Gesundheit am Arbeitsplatz stärken, Krisen früh erkennen und Ihre Mitarbeitenden wirksam unterstützen.",
  actions: [
    { label: "Unverbindlich anfragen", href: book("mfa-16h") },
    { label: "Zum Kursangebot", href: "#kursangebot" },
  ] satisfies Link[],
};

export const meta = { title: "Mental Health für Unternehmen: Workshops und Training", description: hero.lede };

export const challenges = {
  eyebrow: "HERAUSFORDERUNGEN",
  title: "Psychische Gesundheit am Arbeitsplatz",
  intro:
    "Psychische Erkrankungen gehören inzwischen zu den häufigsten Gründen für Arbeitsunfähigkeit. Als Unternehmen können Sie aktiv gegensteuern.",
  solutionLabel: "Lösung:",
  items: [
    {
      title: "Steigende psychische Belastung",
      text: "Das Arbeitsausfallvolumen durch psychische Diagnosen ist in den letzten Jahren deutlich gestiegen. Viele Mitarbeitende leiden still.",
      solution: "Früherkennung durch Mental Health Training und Sensibilisierung Ihrer Teams.",
    },
    {
      title: "Burnout Prävention im Unternehmen",
      text: "Überlastung, Fluktuation und emotionale Erschöpfung kosten Unternehmen Produktivität und wertvolle Fachkräfte.",
      solution: "Burnout Prävention durch Workshops, Stressmanagement und nachhaltige Veränderung der Arbeitskultur.",
    },
    {
      title: "Psychische Gefährdungsbeurteilung",
      text: "Seit 2013 sind Unternehmen gesetzlich verpflichtet, psychische Belastungen am Arbeitsplatz zu erfassen und Maßnahmen einzuleiten.",
      solution: "Beratung und Workshops zur Umsetzung der psychischen Gefährdungsbeurteilung in Ihrem Unternehmen.",
    },
    {
      title: "Stigmatisierung und Tabu",
      text: "Psychische Gesundheit ist in vielen Unternehmen noch ein Tabuthema. Betroffene schweigen aus Angst vor Konsequenzen.",
      solution: "Awareness und Entstigmatisierung durch offene Formate und Mental Health First Aid Kurse.",
    },
  ] satisfies (Item & { solution: string })[],
};

export const mhfa = {
  eyebrow: "MENTAL HEALTH WORKSHOP",
  title: "Mental Health First Aid Kurs für Unternehmen",
  intro:
    "Erste Hilfe für die psychische Gesundheit. Sensibilisierung, Früherkennung und sichere Handlungsschritte für Ihre Mitarbeitenden und Führungskräfte. Als Mental Health Training in Präsenz oder online.",
  bullets: [
    "Psychische Krisen erkennen und richtig handeln",
    "12 oder 16 Stunden Kursformate, flexibel anpassbar",
    "In Präsenz oder online, bis 20 Teilnehmende",
    "Teilnahmebestätigung als Mental First Aider",
  ],
  link: { label: "Zum Kursangebot", href: "#kursangebot" } satisfies Link,
};

export const audiences = {
  eyebrow: "ZIELGRUPPEN",
  title: "Für wen sind unsere Mental Health Angebote?",
  intro: "Unsere Workshops und Trainings richten sich an alle, die in ihrem Unternehmen Verantwortung für Menschen tragen.",
  items: [
    {
      title: "HR und Personalabteilungen",
      text: "Für Personaler, die betriebliches Gesundheitsmanagement aktiv gestalten und psychische Gesundheit in die Unternehmenskultur integrieren möchten.",
    },
    {
      title: "Führungskräfte",
      text: "Für Teamleiter und Manager, die psychische Belastungen bei Mitarbeitenden erkennen, ansprechen und an Fachstellen weiterleiten möchten.",
    },
    {
      title: "Teams und Mitarbeitende",
      text: "Für alle Mitarbeitenden, die Kolleg:innen in psychischen Krisen unterstützen möchten. Keine Vorbildung nötig.",
    },
  ] satisfies Item[],
};

export const collaboration = {
  eyebrow: "ZUSAMMENARBEIT",
  title: "So arbeiten wir zusammen",
  intro: "Von der ersten Anfrage bis zur Durchführung in drei Schritten.",
  steps: [
    {
      title: "Erstgespräch",
      text: "Sie schildern Ihre Situation und Ziele. Wir klären gemeinsam, welches Format und welcher Umfang zu Ihrem Unternehmen passt.",
    },
    {
      title: "Individuelles Konzept",
      text: "Ich erstelle ein passgenaues Konzept für Ihre Zielgruppe, ob Führungskräfte, Teams oder pädagogische Fachkräfte.",
    },
    {
      title: "Durchführung",
      text: "Der Workshop findet in Ihren Räumen, in externen Räumlichkeiten oder online statt. Flexible Zeiten nach Ihren Bedürfnissen.",
    },
  ] satisfies Item[],
};

// ---- MHFA course (formerly /unternehmen/mhfa-workshops) ----

export const course = {
  title: "Mental Health Workshops für Unternehmen",
  intro:
    "Mental First Aid Kurs, Burnout Prävention und Stress Management Training für Ihre Mitarbeitenden und Führungskräfte. In Präsenz oder online, flexibel anpassbar an Ihr Unternehmen.",
  actions: [
    { label: "Unverbindlich anfragen", href: book("mfa-16h") },
    { label: "Zu den MHFA Paketen", href: "#formate" },
  ] satisfies Link[],
};

export const courseGoal = {
  eyebrow: "ZIEL DES KURSES",
  title: "Mental Health Training: Psychische Krisen erkennen und handeln",
  intro:
    "Der Mental First Aid Kurs richtet sich an alle Mitarbeitenden, die in ihrem Alltag mit Menschen zu tun haben. Von Kolleg:innen über Führungskräfte bis hin zu Lehrenden, Sozialarbeitenden und weiteren Berufsgruppen. Keine Vorbildung nötig, Unterrichtssprache ist Deutsch, weitere Sprachen auf Anfrage.",
  bullets: [
    "Sensibilisierung für psychische Gesundheit und psychische Krisen",
    "Grundwissen zu Depressionen, Angststörungen, Sucht und Suizidgedanken",
    "Warnsignale und psychische Notlagen im Arbeitsalltag erkennen",
    "Empathischer, sicherer Umgang mit Menschen in Krisen",
    "Klare Handlungsschritte zum Stabilisieren und Weiterleiten an Fachstellen",
  ],
};

export const courseContents = {
  eyebrow: "KURSINHALTE",
  title: "Inhalte des Mental Health Workshops",
  intro:
    "Der Kurs verbindet Theorie und Praxis. Ihre Mitarbeitenden erhalten praktische Werkzeuge und das nötige Vertrauen, um in psychischen Notlagen angemessen und sicher handeln zu können.",
  items: [
    {
      title: "Psychische Gesundheit",
      text: "Einführung in psychische Gesundheit: Definition, Einflussfaktoren und häufige Störungsbilder im Überblick.",
    },
    {
      title: "Stigmatisierung abbauen",
      text: "Wie Vorurteile wirken und wie man sie aktiv abbauen kann. Offenheit und Awareness im Unternehmen fördern.",
    },
    {
      title: "Krisen erkennen",
      text: "Typische Symptome, Frühwarnzeichen und Fallbeispiele. Psychische Notlagen im Arbeitsalltag sicher einschätzen.",
    },
    {
      title: "Psychische Erste Hilfe",
      text: "Aktives Zuhören, Empathie, Beruhigung und Gesprächsführung. Was tun und was besser lassen in Krisensituationen.",
    },
    {
      title: "Handlungsstrategien",
      text: "Schritt für Schritt Plan, Notfallplan bei akuter Gefährdung und wichtige Anlaufstellen für Betroffene.",
    },
    {
      title: "Selbstfürsorge",
      text: "Eigene Grenzen erkennen und Selbstfürsorge praktizieren. Gut für andere da sein, ohne sich selbst zu überfordern.",
    },
  ] satisfies Item[],
};

export const formats = {
  eyebrow: "KURSFORMATE",
  title: "Mental First Aid Kurs: Formate und Preise",
  intro: "Flexibel anpassbar an die Bedürfnisse Ihres Unternehmens. In Präsenz oder online.",
  packages: [
    {
      badge: "KOMPAKT",
      name: "Mental First Aid Kurs 12h",
      text: "12 Stunden Mental Health Training. Zum Beispiel 1,5 Tage oder 3 × 4 Stunden. Theorie, Praxis und Rollenspiele.",
      bullets: ["12 Stunden Training", "Bis 20 Teilnehmende", "Inkl. Raummiete und Reisekosten", "Teilnahmebestätigung"],
      cta: { label: "Paket buchen", href: book("mfa-12h") },
      secondary: { label: "Kontakt aufnehmen", href: book("mfa-12h") },
    },
    {
      badge: "EMPFOHLEN",
      name: "Mental First Aid Kurs 16h",
      text: "16 Stunden Mental Health Training. 2 Tage oder 4 × 4 Stunden. Erweitert mit Entspannungs- und Bewegungsübungen für den Alltag.",
      bullets: [
        "16 Stunden Training",
        "Bis 20 Teilnehmende",
        "Inkl. Entspannungsübungen",
        "Inkl. Raummiete und Reisekosten",
        "Teilnahmebestätigung",
      ],
      cta: { label: "Paket buchen", href: book("mfa-16h") },
      secondary: { label: "Kontakt aufnehmen", href: book("mfa-16h") },
    },
    {
      badge: "ZUSATZMODUL",
      name: "Coaching im Flow",
      text: "Warm-up Einheit (1,5 Stunden) gemeinsam mit bekannten Musiker.",
      bullets: ["1,5 Stunden", "Nur mit Mental First Aid Kurs", "Mit Rainer Schumann"],
      cta: { label: "Paket buchen", href: book("coaching-im-flow") },
      secondary: { label: "Kontakt aufnehmen", href: book("coaching-im-flow") },
    },
  ] satisfies Package[],
};

export const organisation = {
  eyebrow: "ORGANISATION",
  title: "Ablauf und Durchführung",
  intro: "Die Kurszeiten sind flexibel an die Bedürfnisse Ihres Unternehmens anpassbar.",
  steps: [
    {
      title: "Flexible Formate",
      text: "Kompakt an 2 Tagen oder verteilt auf 3 bis 4 Halbtage à 4 Stunden. Angepasst an Ihren Zeitplan.",
    },
    {
      title: "Vor Ort oder online",
      text: "In Ihren Räumen, in externen Räumlichkeiten oder online per Videokonferenz. Sie entscheiden.",
    },
    {
      title: "Teilnahmebestätigung",
      text: "Nach dem Kurs erhalten alle Teilnehmenden eine Bestätigung als ausgebildete Mental First Aider.",
    },
  ] satisfies Item[],
};

export const faq = {
  eyebrow: "HÄUFIGE FRAGEN",
  title: "Fragen zum Mental Health Workshop",
  items: [
    {
      q: "Für wen ist der Mental First Aid Kurs geeignet?",
      a: "Der Kurs richtet sich an alle Mitarbeitenden, die beruflich oder privat mit Menschen in Kontakt stehen. Kolleg:innen, Führungskräfte, Lehrende, Sozialarbeitende und weitere Berufsgruppen. Es sind keine Vorkenntnisse nötig.",
    },
    {
      q: "Kann der Workshop an unser Unternehmen angepasst werden?",
      a: "Ja, auf Wunsch erstelle ich ein passgenaues Konzept für Ihre Zielgruppe, zum Beispiel für Führungskräfte, Teams oder pädagogische Fachkräfte. Auch Follow-up Termine zur Vertiefung sind möglich.",
    },
    {
      q: "Ist der Kurs auch online möglich?",
      a: "Ja, alle Formate sind sowohl in Präsenz als auch online durchführbar. Bei Online-Durchführung nutzen wir eine Videokonferenz-Plattform mit interaktiven Elementen.",
    },
    {
      q: "In welcher Sprache findet der Kurs statt?",
      a: "Die Unterrichtssprache ist Deutsch. Weitere Sprachen, insbesondere Englisch, sind auf Anfrage möglich.",
    },
    {
      q: "Was ist das Zusatzmodul Coaching im Flow?",
      a: "Eine 1,5 stündige Warm-up Einheit gemeinsam mit Rainer Schumann, Systemischer Business Coach und Musiker. Das Modul ist nur in Kombination mit einem Mental First Aid Kurs buchbar und kostet zusätzlich 999 Euro.",
    },
  ],
};
