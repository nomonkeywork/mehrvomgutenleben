// Invoice maths and formats, shared by the Rechnungen collection, the admin, the PDF and the mail.
// Prices are net; every position has its own VAT rate, VAT is added per rate on the sum of its positions.

export type InvoiceLine = { beschreibung: string; menge: number; preis: number; mwst: number };
export const VAT_RATES = [19, 7, 0];

const cents = (eur: number) => Math.round(eur * 100);
const lineNet = (l: InvoiceLine) => cents((Number(l.menge) || 0) * (Number(l.preis) || 0));

/** Totals in cents: net, VAT per rate (rates above 0, highest first), gross = net + VAT. */
export function totals(lines: InvoiceLine[]) {
  const netByRate = new Map<number, number>();
  for (const l of lines) netByRate.set(Number(l.mwst) || 0, (netByRate.get(Number(l.mwst) || 0) ?? 0) + lineNet(l));
  const vats = [...netByRate].filter(([rate]) => rate > 0).sort(([a], [b]) => b - a).map(([rate, net]) => ({ rate, vat: Math.round((net * rate) / 100) }));
  const net = [...netByRate.values()].reduce((s, n) => s + n, 0);
  const vat = vats.reduce((s, v) => s + v.vat, 0);
  return { net, vat, gross: net + vat, vats };
}

export const eur = (c: number) => (c / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
export const percent = (r: number) => `${String(r).replace(".", ",")} %`;
/** "2026-12-18" or an ISO timestamp → "18.12.2026" */
export const deDate = (iso: string) => new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Berlin" });

/** "1.260 €" → 1260; null when there is no number (e.g. "kostenlos"). */
export function parsePrice(price?: string | null): number | null {
  const m = (price ?? "").replace(/\./g, "").match(/\d+(,\d{1,2})?/);
  return m ? Number(m[0].replace(",", ".")) : null;
}

/** Next number of the year: 2026-001, 2026-002 … (gaps from deleted drafts are not refilled). */
export function nextNumber(year: number, existing: string[]): string {
  const max = existing.reduce((m, n) => (n.startsWith(`${year}-`) ? Math.max(m, Number(n.slice(5)) || 0) : m), 0);
  return `${year}-${String(max + 1).padStart(3, "0")}`;
}

/** {rechnungsnummer}, {name} … in the Verwendungszweck. */
export const fillVars = (s: string, vars: Record<string, string>) => s.replace(/\{([a-z_]+)\}/g, (m, k: string) => vars[k] ?? m);

/** GiroCode / EPC-QR (BCD 002): banking apps read recipient, IBAN, BIC, amount and Verwendungszweck from it. */
export function girocodePayload({ name, iban, bic, amountCents, reference }: { name: string; iban: string; bic: string; amountCents?: number; reference?: string }) {
  return [
    "BCD",
    "002",
    "1",
    "SCT",
    bic.replace(/\s+/g, "").toUpperCase(),
    name.trim().slice(0, 70),
    iban.replace(/\s+/g, "").toUpperCase(),
    amountCents ? `EUR${(amountCents / 100).toFixed(2)}` : "",
    "",
    "",
    (reference ?? "").trim().slice(0, 140),
    "",
  ].join("\n");
}
