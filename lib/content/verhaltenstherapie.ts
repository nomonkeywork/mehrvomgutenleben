// Copy verbatim from mehrvomgutenleben.de/online-therapie/verhaltenstherapie.
import { BOOKING, type Item, type Link } from "@/lib/content";
import type { Package } from "@/components/ui/PackageCards";

const lede =
  "Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching bei Depression, Angst, Burnout und Lebenskrisen. Evidenzbasiert, alltagstauglich und individuell auf dich abgestimmt. Online per Videocall, auf Deutsch und Englisch.";

// Service ids from lib/schedule.ts preselect the package in the booking form.
const anfragen = (id: string): Link => ({ label: "Paket anfragen", href: `/termin-buchen?service=${id}#buchen` });

export const verhaltenstherapie = {
  meta: { title: "Verhaltenstherapie online: KVT, Systemisches Coaching, Life Coaching", description: lede },

  header: {
    eyebrow: "ONLINE PSYCHOTHERAPIE",
    title: "Verhaltenstherapie und Coaching online",
    lede,
    actions: [
      { label: "Kostenloses Erstgespräch", href: BOOKING },
      { label: "Zu den Paketen", href: "#pakete" },
    ] satisfies Link[],
  },

  methoden: {
    eyebrow: "MEINE METHODEN",
    title: "Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching",
    intro:
      "Drei Ansätze, die ich individuell auf dich abstimme. Je nachdem, was du gerade brauchst, verbinden wir therapeutische Tiefe mit praktischem Coaching.",
    items: [
      {
        title: "Kognitive Verhaltenstherapie online",
        text: "KVT ist eine der am besten erforschten Therapieformen weltweit. Wir arbeiten an deinen Gedanken, Gefühlen und Verhaltensmustern und entwickeln konkrete Strategien, die du in deinem Alltag umsetzen kannst. Besonders wirksam bei ADHS, Depression, Angst und Burnout.",
      },
      {
        title: "Systemisches Coaching online",
        text: "Im Systemischen Coaching schauen wir auf deine Beziehungen, Rollen und Muster in beruflichen und privaten Zusammenhängen. Gemeinsam finden wir neue Perspektiven und lösen Blockaden, die dich am Weiterkommen hindern.",
      },
      {
        title: "Life Coaching online",
        text: "Life Coaching begleitet dich in Lebenskrisen, Umbrüchen und bei dem Wunsch nach Neuorientierung. Wir arbeiten an Klarheit, Entscheidungen und konkreten nächsten Schritten für ein Leben, das zu dir passt.",
      },
    ] satisfies Item[],
  },

  hilfe: {
    eyebrow: "WOBEI ICH DIR HELFE",
    title: "Online Therapie bei Depression, Angst, Burnout und Selbstzweifeln",
    intro: "Mit Kognitiver Verhaltenstherapie online und Coaching begleite ich dich bei den Themen, die dein Leben gerade belasten.",
    items: [
      { title: "Depression Therapie online", text: "KVT als Goldstandard: Aktivitätsaufbau, negative Denkmuster erkennen, zurück zu Antrieb und Lebensfreude." },
      { title: "Burnout und Stressmanagement", text: "Stressbewältigung, Grenzen setzen und nachhaltige Veränderung mit Online Coaching." },
      { title: "Angst Therapie online", text: "Ängste und Panikattacken wirksam behandeln mit KVT online und Expositionstechniken." },
      { title: "Selbstwert und Selbstakzeptanz", text: "Innere Kritiker verstehen, Selbstzweifel auflösen und ein stimmigeres Selbstbild entwickeln." },
    ] satisfies Item[],
  },

  pakete: {
    eyebrow: "KVT Pakete",
    title: "Verhaltenstherapie online: Pakete für Therapie und Coaching",
    intro: "Wähle das Paket, das zu deiner Situation passt. Alle Pakete beginnen mit einer ausführlichen Erstanamnese.",
    items: [
      {
        badge: "EINSTIEG",
        name: "Sanfter Start",
        price: "820 €",
        text: "Für dich, wenn du erst einmal ankommen, sortieren und verstehen möchtest, was gerade los ist. Ängste, Krisen, Erschöpfung oder eine konkrete Entscheidungssituation.",
        bullets: ["1 × 90 Min. Erstgespräch / Anamnese", "4 × 50 Min. Sitzungen", "5 Sitzungen insgesamt"],
        cta: anfragen("paket-sanfter-start"),
      },
      {
        badge: "BELIEBT",
        name: "New Patterns",
        price: "1.260 €",
        text: "Nicht nur verstehen, sondern aktiv neue Muster leben. Wir arbeiten an Gedanken, Gefühlen und Verhalten und verankern neue Strategien in deinem Alltag.",
        bullets: ["1 × 90 Min. Erstgespräch / Anamnese", "7 × 50 Min. Sitzungen", "8 Sitzungen insgesamt"],
        cta: anfragen("paket-new-patterns"),
      },
      {
        badge: "INTENSIV",
        name: "Life Reset",
        price: "1.860 €",
        text: "Dein Rahmen für eine größere Neuausrichtung. Von Krisen über Klarheit hin zu konkreten Entscheidungen und neuen Wegen, im Beruf und im Privatleben.",
        bullets: ["1 × 90 Min. Erstgespräch / Anamnese", "11 × 50 Min. Sitzungen", "12 Sitzungen insgesamt"],
        cta: anfragen("paket-life-reset"),
      },
    ] satisfies Package[],
  },

  faq: {
    eyebrow: "HÄUFIGE FRAGEN",
    title: "Fragen zur Online-Therapie",
    items: [
      {
        q: "Was ist der Unterschied zwischen Therapie und Coaching?",
        a: "Therapie richtet sich an Menschen mit psychischen Belastungen wie Depression, Angst oder Burnout. Coaching fokussiert auf Entwicklung, Entscheidungen und Veränderungsprozesse. In meiner Arbeit verbinde ich beides, je nachdem was du gerade brauchst.",
      },
      {
        q: "Wie lange dauert eine Verhaltenstherapie online?",
        a: "Das hängt von deiner Situation ab. Manche Klienten arbeiten 5 Sitzungen mit mir, andere über mehrere Monate. Wir klären das gemeinsam im Erstgespräch und passen den Umfang flexibel an.",
      },
      {
        q: "Ist Online Therapie genauso wirksam wie Präsenztherapie?",
        a: "Ja. Zahlreiche Studien belegen, dass Online Psychotherapie bei Depression, Angst und anderen Belastungen ebenso wirksam ist wie Therapie vor Ort. Kognitive Verhaltenstherapie online ist besonders gut erforscht.",
      },
      {
        q: "Kann ich auch Einzelsitzungen buchen statt einem Paket?",
        a: "Ja, Einzelsitzungen (50 Minuten, 150 Euro) sind jederzeit möglich. Die Pakete bieten einen strukturierten Rahmen und sind preislich etwas günstiger pro Sitzung.",
      },
      {
        q: "Was ist Kognitive Verhaltenstherapie genau?",
        a: "Kognitive Verhaltenstherapie (KVT) ist eine der am besten erforschten Therapieformen. Sie basiert auf dem Zusammenhang von Gedanken, Gefühlen und Verhalten. Wir identifizieren belastende Denkmuster und entwickeln gemeinsam neue, hilfreiche Strategien für deinen Alltag.",
      },
    ],
  },
};
