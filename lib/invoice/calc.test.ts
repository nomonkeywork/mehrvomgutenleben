import { test } from "node:test";
import assert from "node:assert/strict";
import { girocodePayload, nextNumber, parsePrice, totals } from "./calc.ts";

test("totals: net prices, VAT added per rate on the sum of its positions", () => {
  const l = (menge: number, preis: number, mwst: number) => ({ beschreibung: "x", menge, preis, mwst });
  assert.deepEqual(totals([l(2, 150, 19)]), { net: 30000, vat: 5700, gross: 35700, vats: [{ rate: 19, vat: 5700 }] });
  // mixed: therapy without VAT, coaching with 19 %, 7 % rounded on the group sum (2 × 0.10 € → 0.01 €)
  assert.deepEqual(totals([l(1, 225, 0), l(1, 100, 19), l(1, 0.1, 7), l(1, 0.1, 7)]), { net: 32520, vat: 1901, gross: 34421, vats: [{ rate: 19, vat: 1900 }, { rate: 7, vat: 1 }] });
  assert.deepEqual(totals([l(1, 225, 0)]), { net: 22500, vat: 0, gross: 22500, vats: [] });
  assert.deepEqual(totals([]), { net: 0, vat: 0, gross: 0, vats: [] });
});

test("prices from the services list", () => {
  assert.equal(parsePrice("1.260 €"), 1260);
  assert.equal(parsePrice("225 €"), 225);
  assert.equal(parsePrice("99,50 €"), 99.5);
  assert.equal(parsePrice("kostenlos"), null);
  assert.equal(parsePrice(undefined), null);
});

test("invoice numbers count per year", () => {
  assert.equal(nextNumber(2026, []), "2026-001");
  assert.equal(nextNumber(2026, ["2026-001", "2026-009", "2025-044"]), "2026-010");
  assert.equal(nextNumber(2027, ["2026-010"]), "2027-001");
});

test("GiroCode payload: EPC fields, spaces removed, amount with two decimals", () => {
  const p = girocodePayload({ name: "Meike Schumann", iban: "DE12 3456 7890 1234 5678 90", bic: "abcd defx", amountCents: 22500, reference: "2026-001" }).split("\n");
  assert.deepEqual(p.slice(0, 8), ["BCD", "002", "1", "SCT", "ABCDDEFX", "Meike Schumann", "DE12345678901234567890", "EUR225.00"]);
  assert.equal(p[10], "2026-001");
});
