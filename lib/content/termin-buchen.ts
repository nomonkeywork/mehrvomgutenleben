// /termin-buchen copy. Section texts verbatim from mehrvomgutenleben.de/termin-buchen and its Wix booking
// calendar ("Datum und Uhrzeit wählen", "Buchung anfragen"). Strings marked NEW are UI text the source doesn't have.

export const page = {
  title: "Termin buchen: Kostenloses Erstgespräch Psychotherapie online",
  eyebrow: "TERMIN BUCHEN",
  h1: "Termin für Online Therapie & Coaching buchen",
  lede: "Therapie und Coaching für Privatpersonen. Mental Health Training für Unternehmen. Schnelle Termine, keine Wartezeit.",
  actions: [
    { label: "Privat Termin buchen", href: "#privat" },
    { label: "Anfrage für Unternehmen", href: "#firmen" },
  ],
  privat: {
    eyebrow: "FÜR PRIVATPERSONEN",
    title: "Psychotherapie online buchen",
    intro: "Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.",
    pricesLink: { label: "Preispläne ansehen", href: "/online-therapie#kosten" },
  },
  firmen: {
    eyebrow: "FÜR UNTERNEHMEN UND INSTITUTIONEN",
    title: "Mental Health Training buchen",
    intro: "Mental First Aid Kurse und Coaching für Ihr Unternehmen und Institutionen. Für ein individuelles Angebot nehmen Sie gerne Kontakt auf.",
  },
  start: {
    eyebrow: "SO STARTEN WIR",
    title: "Was passiert im Erstgespräch für Psychotherapie online",
    intro: "Vom ersten Kontakt bis zum Start der Zusammenarbeit.",
    steps: [
      { title: "Kennenlernen", text: "10 Minuten per Videocall. Wir prüfen, ob die Zusammenarbeit für dich stimmig ist." },
      { title: "Anliegen besprechen", text: "Du schilderst deine Situation und Ziele. Ich erkläre meinen Ansatz und wir klären offene Fragen." },
      { title: "Nächste Schritte", text: "Wir vereinbaren den weiteren Ablauf, ob Einzelsitzungen, Diagnostik oder ein strukturiertes Paket." },
    ],
  },
  hours: {
    title: "Sprechzeiten", // NEW (template "Open late three nights a week")
    note: "Flexible Termine: Online per Videocall, passend zu deinem Alltag.", // verbatim, "Flexible Termine" card
    phoneLabel: "Telefon", // NEW
    phoneNote: "Bequem von zuhause, über Doctolib. Auf Anfrage auch Präsenz in Hannover/Wedemark oder zeitweise an der Algarve (Portugal).", // verbatim (Über mich)
    today: "Heute", // NEW
  },
  book: {
    eyebrow: "SERVICE BUCHEN", // Wix "Service buchen"
    title: "Datum und Uhrzeit wählen",
    intro: "Wähle den passenden Termin und buche direkt online. Dein Erstgespräch ist kostenlos und unverbindlich.",
  },
};

export const booking = {
  loading: "Termine werden geladen …", // NEW
  slotsTitle: "Wunschtermine der nächsten Tage", // NEW
  evening: "Abendtermin", // NEW
  eveningNote: "Termine mit dunkler Unterkante sind Abendtermine ab 18 Uhr.", // NEW
  legend: { free: "frei", booked: "belegt", unavailable: "nicht verfügbar" }, // NEW
  closed: "geschlossen", // NEW
  chosen: "Gewählt:", // NEW
  noneChosen: "Noch kein Termin gewählt.", // NEW
  noSlotNeeded: "Für Kurse und Workshops stimmen wir Termin, Format und Umfang gemeinsam ab. Schicken Sie einfach Ihre Anfrage.", // NEW
  groups: { privat: "Für Privatpersonen", unternehmen: "Für Unternehmen" },
  fields: { service: "Leistung", name: "Name", email: "E-Mail", phone: "Telefon" },
  optional: "(optional)",
  consent: "Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Terminanfrage verwendet werden.", // NEW
  privacyLink: "Datenschutzerklärung",
  submit: "Buchung anfragen", // Wix button
  sending: "Wird gesendet …",
  confirmNote: "Deine Anfrage ist noch keine feste Buchung: Ich bestätige den Termin innerhalb eines Werktags per E-Mail oder Telefon.", // NEW
  sentTitle: "Danke, deine Anfrage ist angekommen.", // NEW
  sentText: "Ich melde mich innerhalb eines Werktags per E-Mail oder Telefon und bestätige deinen Termin.", // NEW
  errors: {
    slot_missing: "Bitte wähle zuerst einen Wunschtermin.",
    slot: "Dieser Termin ist leider nicht mehr verfügbar. Bitte wähle einen anderen.",
    name: "Bitte gib deinen Namen an.",
    email: "Bitte prüfe deine E-Mail-Adresse.",
    phone: "Bitte prüfe deine Telefonnummer.",
    consent: "Bitte bestätige die Einwilligung.",
    service: "Bitte wähle eine Leistung.",
    too_many: "Du hast schon mehrere offene Anfragen. Ich melde mich bald, oder schreib mir direkt:", // NEW
    not_configured: "Die Anfrage konnte gerade nicht gesendet werden. Bitte schreib mir direkt:",
    send_failed: "Die Anfrage konnte gerade nicht gesendet werden. Bitte schreib mir direkt:",
    network: "Keine Verbindung. Bitte versuche es erneut oder schreib mir direkt:",
  },
};

// Hero widget on the home page (template "Next free appointments").
export const picker = {
  title: "Nächste Termine", // NEW
  label: "Kennenlerngespräch", // NEW
  times: "Zeiten", // NEW, "4 Zeiten"
  booked: "belegt", // NEW
  summary: "Kostenloses Kennenlerngespräch per Videocall.",
  cta: "Termin anfragen", // NEW
  all: "Alle Termine", // NEW
};
