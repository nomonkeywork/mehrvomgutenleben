import { CopyToClipboard } from "@payloadcms/ui";
import { headers } from "next/headers";
import { feedToken } from "../calendarFeed";

/** Termine page: subscription link for Apple Calendar (Mac, iPhone). One-way: the website's requests and appointments show up there. */
export async function CalendarFeed() {
  const token = feedToken();
  if (!token) return null;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const https = `${h.get("x-forwarded-proto") ?? "https"}://${host}/api/kalender/${token}.ics`;
  const webcal = https.replace(/^https?:/, "webcal:");
  const muted = { color: "var(--theme-elevation-500)", fontSize: 13, lineHeight: 1.5 } as const;
  return (
    <div className="card" style={{ display: "block", margin: "24px 0", padding: 16 }}>
      <h3 style={{ margin: "0 0 6px" }}>Kalender-Abo (Apple Kalender, iPhone)</h3>
      <p style={{ ...muted, margin: "0 0 12px" }}>
        Bestätigte Termine und offene Anfragen (als „Anfrage: …“) erscheinen automatisch im Kalender. Annehmen und ablehnen weiterhin hier im Admin; der Link im Termin führt direkt dorthin.
      </p>
      <p style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", margin: "0 0 12px" }}>
        <a className="btn btn--style-primary btn--size-small" style={{ margin: 0 }} href={webcal}>Im Kalender abonnieren</a>
        <code style={{ fontSize: 12, wordBreak: "break-all" }}>{https}</code>
        <CopyToClipboard value={https} defaultMessage="Link kopieren" successMessage="Kopiert" />
      </p>
      <ul style={{ ...muted, margin: 0, paddingLeft: 18 }}>
        <li>Mac: Button klicken (oder Kalender → Ablage → Neues Kalenderabonnement, Link einfügen). Ort „iCloud“ wählen, dann ist das Abo auch auf dem iPhone; Aktualisieren „Alle 5 Minuten“.</li>
        <li>Nur iPhone: Einstellungen → Apps → Kalender → Kalender-Accounts → Account hinzufügen → Andere → Kalenderabo hinzufügen, Link einfügen.</li>
        <li>Der Link enthält Namen und Kontaktdaten der Klient:innen: nicht weitergeben.</li>
      </ul>
    </div>
  );
}
