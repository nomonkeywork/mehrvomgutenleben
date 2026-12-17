// Copy verbatim from mehrvomgutenleben.de/online-therapie; prices and packages from /termin-buchen.
import { BOOKING, images, type Img, type Item, type Link } from "@/lib/content";
import type { PriceRow } from "@/components/ui/PriceTable";

const lede =
  "Schnelle Hilfe ohne Wartezeit. Kognitive Verhaltenstherapie, Systemisches Coaching und ADHS Diagnostik als Online-Psychotherapie. Auf Deutsch und Englisch, per Videocall.";

export const onlineTherapie = {
  meta: { title: "Online Therapie bei ADHS, Depression, Angst und Burnout", description: lede },

  header: {
    eyebrow: "PSYCHOTHERAPIE ALS SELBSTZAHLER",
    title: "Online-Therapie bei ADHS, Depression, Angst und Burnout",
    lede,
    actions: [
      { label: "Kostenloses Erstgespräch", href: BOOKING },
      { label: "Zu den ADHS Paketen", href: "#adhs-pakete" },
    ] satisfies Link[],
    glance: {
      title: "Preise",
      rows: [
        { label: "Kennenlerngespräch", value: "kostenlos" },
        { label: "Erstgespräch / Erstanamnese", value: "225\u00a0€" },
        { label: "Einzelsitzung Therapie & Coaching", value: "150\u00a0€" },
      ],
    },
  },

  features: [
    { icon: "◷", title: "Keine Wartezeit", text: "Schneller Start ohne Kassengenehmigung" },
    { icon: "◉", title: "100% Online", text: "Bequem per Videocall von zuhause" },
    { icon: "◉", title: "Voller Datenschutz", text: "Keine Diagnose an die Krankenkasse" },
    { icon: "◐", title: "Flexibel & individuell", text: "Dauer, Häufigkeit und Methoden nach deinen Bedürfnissen" },
  ],

  hilfe: {
    eyebrow: "ONLINE PSYCHOTHERAPIE",
    title: "Wobei ich dir helfen kann",
    intro:
      "Ich begleite dich online bei ADHS, Ängsten, Depression, Burnout und in Lebenskrisen. Klar, strukturiert und mit Methoden, die in deinem Alltag funktionieren.",
    items: [
      { title: "ADHS im Erwachsenenalter", text: "Diagnostik, Therapie und Coaching bei ADHS für Erwachsene und junge Erwachsene." },
      { title: "Depression und Erschöpfung", text: "Kognitive Verhaltenstherapie bei Niedergeschlagenheit, Antriebslosigkeit und innerer Leere." },
      { title: "Angst und Panikattacken", text: "Kognitive Verhaltenstherapie bei Ängsten, Sorgen und Panik." },
      { title: "Burnout und Überforderung", text: "Stressmanagement und Coaching bei emotionaler Erschöpfung und Überlastung." },
      { title: "Lebenskrisen und Neuorientierung", text: "Systemisches Coaching und Life Coaching bei Umbrüchen, Sinnkrisen und Entscheidungen." },
      { title: "Selbstwert und innere Kritiker", text: "Selbstbewusstsein stärken und ein stimmigeres Bild von dir selbst entwickeln." },
    ] satisfies Item[],
  },

  angebot: {
    eyebrow: "MEIN ANGEBOT",
    title: "Online-Therapie und Coaching",
    intro: "Zwei Schwerpunkte, ein Ziel: dass du dich verstehst, neue Wege findest und konkrete Veränderung in deinem Alltag erlebst.",
    items: [
      {
        title: "ADHS Therapie online",
        text: "Strukturierte ADHS Diagnostik, kognitive Verhaltenstherapie und alltagstaugliche Strategien für Erwachsene und junge Erwachsene. Von der Verdachtsdiagnostik bis zur langfristigen Begleitung.",
        link: { label: "ADHS Therapie entdecken", href: "/online-therapie/adhs-therapie" },
        image: images.portrait,
      },
      {
        title: "Verhaltenstherapie und Coaching online",
        text: "Kognitive Verhaltenstherapie, Systemisches Coaching und Life Coaching bei Depression, Angst, Burnout, Krisen und Veränderungsprozessen. Evidenzbasiert und alltagstauglich.",
        link: { label: "Verhaltenstherapie entdecken", href: "/online-therapie/verhaltenstherapie" },
        image: images.hero,
      },
    ] satisfies (Item & { link: Link; image: Img })[],
  },

  // From /termin-buchen. Package "duration" + "sessions" split the source line "5 Sitzungen (1×90 + 4×50 Min.)".
  kosten: {
    eyebrow: "FÜR PRIVATPERSONEN",
    title: "Psychotherapie online buchen",
    intro: "Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.",
    rows: [
      { name: "Kostenloses Kennenlerngespräch", book: "kennenlernen", note: "10 Minuten · unverbindlich · per Videocall", price: "kostenlos", duration: "10 Min." },
      { name: "Erstgespräch / Erstanamnese", book: "erstgespraech", note: "90 Minuten · ausführliche Bestandsaufnahme", price: "225\u00a0€", duration: "1 Std. 30 Min." },
      { name: "Einzelsitzung Therapie & Coaching", book: "einzelsitzung", note: "50 Minuten · Therapie, Coaching oder ADHS-Begleitung", price: "150\u00a0€", duration: "50 Min." },
    ] satisfies PriceRow[],
  },

  pakete: {
    eyebrow: "PAKETE FÜR PRIVATPERSONEN",
    title: "Online Therapie Pakete für ADHS, Coaching und Verhaltenstherapie",
    intro: "Strukturierte Begleitung in Paketen mit 5, 8 oder 12 Sitzungen. Alle Pakete starten mit einer 90 Minuten Erstanamnese.",
    groups: [
      {
        id: "adhs-pakete",
        title: "ADHS Pakete",
        rows: [
          { name: "ADHS Clarity Kickstart", book: "paket-adhs-clarity-kickstart", price: "820 €", duration: "1×90 + 4×50 Min.", sessions: "5" },
          { name: "ADHS Deep Dive", book: "paket-adhs-deep-dive", price: "1.260 €", duration: "1×90 + 7×50 Min.", sessions: "8" },
          { name: "ADHS Journey", book: "paket-adhs-journey", price: "1.860 €", duration: "1×90 + 11×50 Min.", sessions: "12" },
        ] satisfies PriceRow[],
      },
      {
        id: "therapie-pakete",
        title: "Therapie und Coaching Pakete",
        rows: [
          { name: "Sanfter Start", book: "paket-sanfter-start", price: "820 €", duration: "1×90 + 4×50 Min.", sessions: "5" },
          { name: "New Patterns", book: "paket-new-patterns", price: "1.260 €", duration: "1×90 + 7×50 Min.", sessions: "8" },
          { name: "Life Reset", book: "paket-life-reset", price: "1.860 €", duration: "1×90 + 11×50 Min.", sessions: "12" },
        ] satisfies PriceRow[],
      },
    ],
  },

  vorteile: {
    eyebrow: "PSYCHOTHERAPIE ALS SELBSTZAHLER",
    title: "Deine Vorteile als Selbstzahlerin",
    intro:
      "Ich arbeite in einer Privatpraxis ohne Kassenzulassung. Die Kosten sind von dir selbst zu tragen. Einige private Versicherungen erstatten Heilpraktikerleistungen ganz oder teilweise.",
    items: [
      { title: "Schneller Therapiebeginn", text: "Keine Wartezeit, keine Anträge, keine Gutachten. Du kannst sofort starten." },
      {
        title: "Maximaler Datenschutz",
        text: "Keine Diagnose an die Krankenkasse, kein Eintrag in die elektronische Patientenakte. Besonders wichtig für Beamte, Selbstständige und bei Versicherungswechsel.",
      },
      { title: "Individuelle Gestaltung", text: "Dauer, Häufigkeit und Methoden der Behandlung gestalten wir gemeinsam, ohne Kassenvorgaben." },
      { title: "Flexible Termine", text: "Online per Videocall, passend zu deinem Alltag. Auf Anfrage auch Präsenz in Hannover oder an der Algarve." },
    ] satisfies Item[],
  },

  start: {
    eyebrow: "SO STARTEN WIR",
    title: "Dein Weg zur Online-Therapie",
    intro: "Vom Erstgespräch bis zur Begleitung. Einfach, transparent und auf dich abgestimmt.",
    steps: [
      { title: "Erstgespräch buchen", text: "10 Minuten per Videocall, kostenlos und unverbindlich." },
      { title: "Passung prüfen", text: "Wir schauen gemeinsam, ob die Zusammenarbeit für dich stimmig ist." },
      { title: "Termin vereinbaren", text: "Erstanamnese (90 Min.) und Klärung deiner Ziele und Themen." },
      { title: "Online-Therapie starten", text: "Regelmäßige Sitzungen per Videocall, als Einzeltermine oder im Paket." },
    ] satisfies Item[],
  },

  faq: {
    eyebrow: "HÄUFIGE FRAGEN",
    title: "Fragen zur Online-Therapie",
    items: [
      {
        q: "Was kostet eine Sitzung?",
        a: "Das Erstgespräch (90 Minuten) kostet 225 Euro. Einzelsitzungen (50 Minuten) kosten 150 Euro. Zusätzlich biete ich strukturierte Pakete mit 5, 8 oder 12 Sitzungen an. Alle Preise und Pakete findest du auf der Seite Ablauf und Kosten.",
      },
      {
        q: "Übernimmt die Krankenkasse die Kosten?",
        a: "Ich arbeite als Heilpraktikerin für Psychotherapie in eigener Privatpraxis. Die gesetzlichen Krankenkassen übernehmen die Kosten in der Regel nicht. Einige private Versicherungen und Zusatzversicherungen erstatten Heilpraktikerleistungen ganz oder teilweise. Bitte kläre das vorab mit deiner Versicherung.",
      },
      {
        q: "Wie funktioniert Online-Therapie?",
        a: "Alle Sitzungen finden per Videocall über Doctolib statt. Du brauchst eine stabile Internetverbindung und einen ruhigen Ort. Online-Therapie ist genauso wirksam wie Präsenztherapie und lässt sich flexibel in deinen Alltag integrieren.",
      },
      {
        q: "Bietest du auch Präsenztermine an?",
        a: "Ja, auf Anfrage sind persönliche Sitzungen in Hannover/Wedemark möglich. Zeitweise auch an der Algarve in Portugal. Der Großteil meiner Arbeit findet jedoch online statt.",
      },
      { q: "In welchen Sprachen arbeitest du?", a: "Ich arbeite auf Deutsch und Englisch." },
      {
        q: "Wie schnell bekomme ich einen Termin?",
        a: "Da ich ohne Kassenzulassung arbeite, gibt es keine langen Wartezeiten. In der Regel können wir innerhalb weniger Tage mit dem Kennenlerngespräch starten.",
      },
    ],
  },
};
