import { test } from "node:test";
import assert from "node:assert/strict";
import { renderEmail } from "./layout.ts";
import { bookingIdFrom, bookingToken } from "./bookingToken.ts";

process.env.PAYLOAD_SECRET = "test-secret";
const look = { from: "#bfeadb", to: "#2a7570", cta: "#e6007e", logoUrl: "https://x.de/logo.png", siteUrl: "https://x.de", brand: "Mehr vom guten Leben" };

test("placeholders, bold and line breaks; values are escaped", () => {
  const m = renderEmail(
    { betreff: "Termin: {termin}", ueberschrift: "Hallo", text: "Hallo {vorname},\n**{leistung}**", button: "Ändern" },
    { vorname: "<b>Eva</b>", leistung: "Erstgespräch", termin: "Mo, 21.12. 09:00" },
    look,
    { url: "https://x.de/termin/1-abc", hinweis: "Weil {vorname}" },
  );
  assert.equal(m.subject, "Termin: Mo, 21.12. 09:00");
  assert.ok(m.html.includes("Hallo &lt;b&gt;Eva&lt;/b&gt;,<br><strong>Erstgespräch</strong>"));
  assert.ok(!m.html.includes("<b>Eva"));
  assert.ok(m.html.includes('href="https://x.de/termin/1-abc"'));
  assert.ok(m.text.startsWith("Hallo <b>Eva</b>,\nErstgespräch"));
  assert.ok(m.text.includes("Ändern: https://x.de/termin/1-abc"));
});

test("no name: no stray space before the comma; no url: no button", () => {
  const m = renderEmail({ betreff: "x", ueberschrift: "x", text: "Hallo {vorname},", button: "Ändern" }, { vorname: "" }, look, { hinweis: "" });
  assert.ok(m.text.startsWith("Hallo,"));
  assert.ok(!m.html.includes("Ändern"));
});

test("booking token: round trip, tampering and other ids are rejected", () => {
  const t = bookingToken(42);
  assert.equal(bookingIdFrom(t), "42");
  assert.equal(bookingIdFrom(t.replace(/^42/, "43")), null);
  assert.equal(bookingIdFrom(`${t.slice(0, -1)}${t.endsWith("a") ? "b" : "a"}`), null);
  assert.equal(bookingIdFrom("42"), null);
  assert.equal(bookingIdFrom(""), null);
});
