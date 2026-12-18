import { test } from "node:test";
import assert from "node:assert/strict";
import { girocodePayload, nextNumber, parsePrice, totals } from "./calc.ts";

test("totals split VAT off the gross price; 0 % keeps it as is", () => {
  assert.deepEqual(totals([{ beschreibung: "Einzelsitzung", menge: 2, preis: 150 }], 19), { gross: 30000, net: 25210, vat: 4790 });
  assert.deepEqual(totals([{ beschreibung: "x", menge: 1, preis: 225 }, { beschreibung: "y", menge: 1, preis: 0.1 }], 0), { gross: 22510, net: 22510, vat: 0 });
  assert.deepEqual(totals([], 19), { gross: 0, net: 0, vat: 0 });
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
