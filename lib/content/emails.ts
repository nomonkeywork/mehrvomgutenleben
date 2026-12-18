// Default wording of every booking e-mail, editable in the CMS (Termine → E-Mail-Vorlagen). Plain text with
// {platzhalter} and two bits of markup: **fett** and line breaks. Sent by cms/mail.ts, laid out by lib/email/layout.ts.

const tpl = (betreff: string, ueberschrift: string, text: string, button: string) => ({ betreff, ueberschrift, text, button });

export const emails = {
  allgemein: {
    signatur: "Herzliche Grüße\nMeike Schumann",
    hinweis: "Du bekommst diese E-Mail, weil auf mehrvomgutenleben.de mit dieser Adresse ein Termin angefragt wurde.",
  },
  anfrage: tpl(
    "Deine Terminanfrage bei Mehr vom guten Leben",
    "Deine Anfrage ist angekommen",
    "Hallo {vorname},\n\nvielen Dank für deine Anfrage. Ich habe sie erhalten und melde mich innerhalb eines Werktags bei dir.\n\n**{leistung}**\n{termin}\n\nDer Termin ist fest, sobald ich ihn bestätige. Dazu bekommst du eine weitere E-Mail.",
    "Anfrage ändern oder absagen",
  ),
  anfrageAdmin: tpl(
    "Neue Terminanfrage: {leistung} – {termin}",
    "Neue Terminanfrage",
    "**{name}** hat einen Termin angefragt.\n\n**Leistung:** {leistung}\n**Wunschtermin:** {termin}\n**E-Mail:** {email}\n**Telefon:** {telefon}\n\nMit „Antworten“ schreibst du direkt an {vorname}. Bestätigen oder ablehnen im Admin, die Person bekommt dann automatisch eine E-Mail.",
    "Anfrage im Admin öffnen",
  ),
  bestaetigt: tpl(
    "Termin bestätigt: {termin}",
    "Dein Termin steht",
    "Hallo {vorname},\n\ndein Termin ist bestätigt:\n\n**{leistung}**\n{termin}\n\nIch freue mich auf unser Gespräch. Falls etwas dazwischenkommt, kannst du den Termin über den Button ändern oder absagen.",
    "Termin ändern oder absagen",
  ),
  verschoben: tpl(
    "Neuer Termin: {termin}",
    "Dein Termin wurde verschoben",
    "Hallo {vorname},\n\ndein Termin hat sich geändert. Neu:\n\n**{leistung}**\n{termin}\n\nBisher: {alter_termin}\n\nWenn der neue Termin nicht passt, kannst du ihn über den Button ändern oder absagen.",
    "Termin ändern oder absagen",
  ),
  abgesagt: tpl(
    "Absage: {leistung} – {termin}",
    "Der Termin ist leider nicht möglich",
    "Hallo {vorname},\n\nleider kann der Termin **{termin}** ({leistung}) nicht stattfinden. Bitte entschuldige.\n\nÜber den Button kannst du dir gerne einen neuen Termin aussuchen.",
    "Neuen Termin wählen",
  ),
  aenderung: tpl(
    "Deine Terminänderung ist angekommen",
    "Dein Änderungswunsch ist angekommen",
    "Hallo {vorname},\n\ndu möchtest deinen Termin verlegen:\n\n**{leistung}**\nNeu: {termin}\nBisher: {alter_termin}\n\nIch prüfe den neuen Termin und bestätige ihn dir per E-Mail.",
    "Anfrage ändern oder absagen",
  ),
  aenderungAdmin: tpl(
    "Terminänderung: {name} – {termin}",
    "Terminänderung",
    "**{name}** möchte den Termin verlegen.\n\n**Leistung:** {leistung}\n**Neu:** {termin}\n**Bisher:** {alter_termin}\n**E-Mail:** {email}\n**Telefon:** {telefon}\n\nDie Anfrage steht wieder auf „Angefragt“ und muss neu bestätigt werden.",
    "Anfrage im Admin öffnen",
  ),
  storniert: tpl(
    "Termin abgesagt: {termin}",
    "Dein Termin ist abgesagt",
    "Hallo {vorname},\n\ndu hast diesen Termin abgesagt:\n\n**{leistung}**\n{termin}\n\nWenn du einen neuen Termin möchtest, findest du freie Zeiten über den Button.",
    "Neuen Termin wählen",
  ),
  storniertAdmin: tpl(
    "Absage: {name} – {termin}",
    "Termin abgesagt",
    "**{name}** hat den Termin abgesagt.\n\n**Leistung:** {leistung}\n**Termin:** {termin}\n**E-Mail:** {email}\n**Telefon:** {telefon}\n\nDie Zeit ist auf der Website frei.",
    "Anfrage im Admin öffnen",
  ),
  rechnung: tpl(
    "Deine Rechnung {rechnungsnummer}",
    "Deine Rechnung",
    "Hallo {vorname},\n\nanbei erhältst du die Rechnung **{rechnungsnummer}** über **{betrag}** als PDF.\n\nBitte überweise den Betrag bis zum **{faellig}** auf das in der Rechnung angegebene Konto. Am einfachsten scannst du den GiroCode auf der Rechnung mit deiner Banking-App.",
    "",
  ),
};

export type EmailKey = Exclude<keyof typeof emails, "allgemein">;
export type EmailCopy = (typeof emails)[EmailKey];

/** When each mail goes out, who gets it, and where its button leads. Shown in the admin above each template. */
export const EMAIL_INFO: Record<EmailKey, { tab: string; to: "kunde" | "admin"; link: "manage" | "rebook" | "admin" | "none"; when: string }> = {
  anfrage: { tab: "Anfrage", to: "kunde", link: "manage", when: "Direkt nach dem Buchungsformular auf der Website, an die anfragende Person." },
  anfrageAdmin: { tab: "Anfrage (an dich)", to: "admin", link: "admin", when: "Direkt nach dem Buchungsformular, an dich. „Antworten“ geht an die anfragende Person." },
  bestaetigt: { tab: "Bestätigt", to: "kunde", link: "manage", when: "Wenn du eine Anfrage im Admin auf „Bestätigt“ setzt." },
  verschoben: { tab: "Verschoben", to: "kunde", link: "manage", when: "Wenn du bei einem bestätigten Termin im Admin Datum oder Uhrzeit änderst." },
  abgesagt: { tab: "Abgelehnt", to: "kunde", link: "rebook", when: "Wenn du eine Anfrage oder einen Termin im Admin auf „Abgelehnt“ setzt." },
  aenderung: { tab: "Änderung", to: "kunde", link: "manage", when: "Wenn die Person über den Link in ihrer E-Mail einen anderen Termin wählt." },
  aenderungAdmin: { tab: "Änderung (an dich)", to: "admin", link: "admin", when: "Wenn die Person über ihren Link einen anderen Termin wählt, an dich." },
  storniert: { tab: "Storniert", to: "kunde", link: "rebook", when: "Wenn die Person über den Link in ihrer E-Mail absagt." },
  storniertAdmin: { tab: "Storniert (an dich)", to: "admin", link: "admin", when: "Wenn die Person über ihren Link absagt, an dich." },
  rechnung: { tab: "Rechnung", to: "kunde", link: "none", when: "Wenn du unter Rechnungen „Per E-Mail senden“ klickst; die Rechnung hängt als PDF an." },
};

export const PLACEHOLDERS = "{vorname}, {name}, {leistung}, {termin}, {alter_termin} (nur Verschoben/Änderung), {email}, {telefon}; bei Rechnung: {rechnungsnummer}, {betrag}, {faellig}";
