"use client";

import { Button, useDocumentInfo, useFormFields, useFormModified } from "@payloadcms/ui";
import { eur, totals } from "@/lib/invoice/calc";
import { useRouter } from "next/navigation";
import { useState } from "react";

const box = { display: "flex", flexDirection: "column" as const, gap: 10, marginBottom: 24 };
const note = { fontSize: 13, margin: 0, opacity: 0.75 };

/** Invoice sidebar: open the PDF, send it by e-mail. Works on the saved version. */
export function InvoiceTools() {
  const { id, savedDocumentData } = useDocumentInfo();
  const modified = useFormModified();
  const email = String(useFormFields(([f]) => f.recipientEmail?.value) ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  if (!id) return <p style={{ ...note, marginBottom: 24 }}>Nach dem ersten Speichern: Rechnungsnummer, PDF und Versand.</p>;
  const api = `/api/invoices/${id}`;
  const version = encodeURIComponent(String(savedDocumentData?.updatedAt ?? ""));

  async function send() {
    if (modified) return setMsg("Bitte zuerst speichern.");
    if (!confirm(`Rechnung jetzt an ${email} senden (PDF im Anhang)?`)) return;
    setBusy(true);
    setMsg("Wird gesendet …");
    try {
      const res = await fetch(`${api}/send`, { method: "POST", credentials: "include" });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error || `Fehler ${res.status}`);
      window.location.reload(); // shows "Zuletzt verschickt" and the log
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Versand fehlgeschlagen");
      setBusy(false);
    }
  }

  return (
    <div style={box}>
      <Button el="anchor" url={`${api}/pdf?v=${version}`} newTab buttonStyle="secondary" size="medium" margin={false}>
        PDF ansehen {modified ? "(gespeicherter Stand)" : ""}
      </Button>
      <Button buttonStyle="primary" size="medium" margin={false} disabled={busy || !email} onClick={send}>
        {busy ? "Bitte warten …" : "Per E-Mail senden"}
      </Button>
      {!email && <p style={note}>Für den Versand eine E-Mail-Adresse beim Empfänger eintragen.</p>}
      {msg && <p style={{ ...note, opacity: 1 }}>{msg}</p>}
    </div>
  );
}

/** Invoice position, right of the VAT: gross of the row (Menge × Einzelpreis + MwSt.), updated while typing. */
export function LineGross({ path }: { path: string }) {
  const row = path.slice(0, path.lastIndexOf("."));
  const menge = useFormFields(([f]) => f[`${row}.menge`]?.value);
  const preis = useFormFields(([f]) => f[`${row}.preis`]?.value);
  const mwst = useFormFields(([f]) => f[`${row}.mwst`]?.value);
  const leistung = useFormFields(([f]) => f[`${row}.leistung`]?.value);
  const known = typeof preis === "number";
  const gross = totals([{ beschreibung: "", menge: Number(menge) || 0, preis: Number(preis) || 0, mwst: Number(mwst) || 0 }]).gross;
  return (
    // --field-width: Payload's row sizing (it subtracts the gap between fields), so it stays right of the VAT
    <div className="field-type" style={{ ["--field-width" as string]: "30%" }}>
      <span className="field-label">Gesamt (brutto)</span>
      <div style={{ fontSize: 26, fontWeight: 600, lineHeight: "40px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{known ? eur(gross) : "–"}</div>
      {!known && Boolean(leistung) && <p style={{ ...note, marginTop: 4 }}>Preis kommt beim Speichern aus der Leistung.</p>}
    </div>
  );
}

/** Rechnungseinstellungen, next to "Speichern": sample invoice PDF with the saved settings. */
export function SampleInvoiceButton() {
  const { savedDocumentData } = useDocumentInfo();
  const modified = useFormModified();
  const version = encodeURIComponent(String(savedDocumentData?.updatedAt ?? ""));
  return (
    <Button el="anchor" url={`/api/globals/invoice-settings/beispiel.pdf?v=${version}`} newTab buttonStyle="secondary" size="medium" margin={false}>
      Beispielrechnung ansehen {modified ? "(gespeicherter Stand)" : ""}
    </Button>
  );
}

/** Rechnungseinstellungen → Bankdaten: GiroCode with recipient, IBAN and BIC (no amount), as PNG to download. */
export function GiroCodePreview() {
  const { savedDocumentData } = useDocumentInfo();
  const iban = savedDocumentData?.iban;
  if (!iban) return <p style={{ ...note, margin: "8px 0 24px" }}>Nach dem Speichern einer IBAN erscheint hier der GiroCode.</p>;
  const src = `/api/globals/invoice-settings/girocode.png?v=${encodeURIComponent(String(savedDocumentData?.updatedAt ?? ""))}`;
  return (
    <div style={{ display: "flex", gap: 20, alignItems: "flex-start", margin: "8px 0 24px" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="GiroCode mit IBAN und BIC" width={140} height={140} style={{ border: "1px solid var(--theme-elevation-150)", borderRadius: 8 }} />
      <div style={{ fontSize: 13, maxWidth: 380 }}>
        <strong>GiroCode</strong>
        <p style={{ margin: "6px 0" }}>Auf jeder Rechnung steht ein eigener Code mit Betrag und Verwendungszweck. Dieser hier enthält nur Empfänger, IBAN und BIC und eignet sich für Material oder die Website.</p>
        <a href={src} download="girocode.png">PNG herunterladen</a>
      </div>
    </div>
  );
}

/** Terminanfrage sidebar: new invoice with name, e-mail, date and service of this booking. */
export function CreateInvoiceButton() {
  const { id } = useDocumentInfo();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  if (!id) return null;
  async function create() {
    setBusy(true);
    const res = await fetch(`/api/invoices/from-booking/${id}`, { method: "POST", credentials: "include" });
    const body = (await res.json().catch(() => ({}))) as { id?: string | number; error?: string };
    if (body.id) router.push(`/admin/collections/invoices/${body.id}`);
    else {
      alert(body.error || "Rechnung konnte nicht erstellt werden.");
      setBusy(false);
    }
  }
  return (
    <div style={{ marginBottom: 24 }}>
      <Button buttonStyle="secondary" size="medium" margin={false} disabled={busy} onClick={create}>
        {busy ? "Bitte warten …" : "Rechnung erstellen"}
      </Button>
    </div>
  );
}
