import { test } from "node:test";
import assert from "node:assert/strict";
import { bookingsIcs } from "./ics.ts";

const url = (id: number | string) => `https://x.test/admin/collections/bookings/${id}`;

test("bookingsIcs: confirmed, tentative, declined left out", () => {
  const ics = bookingsIcs(
    [
      { id: 1, status: "bestaetigt", slot: "2026-12-21T09:00", minutes: 90, name: "Anna; B", service: "Einzelsitzung", phone: "0170 1", updatedAt: "2026-12-18T10:11:12.345Z" },
      { id: 2, status: "angefragt", slot: "2026-12-21T23:30", minutes: 60, name: "Cem" },
      { id: 3, status: "abgelehnt", slot: "2026-12-22T09:00", name: "Dora" },
      { id: 4, status: "bestaetigt", slot: null, name: "Kurs" },
    ],
    url,
  );
  assert.equal((ics.match(/BEGIN:VEVENT/g) ?? []).length, 2);
  assert.match(ics, /DTSTART;TZID=Europe\/Berlin:20261221T090000\r\nDTEND;TZID=Europe\/Berlin:20261221T103000/);
  assert.match(ics, /DTSTAMP:20261218T101112Z/);
  assert.match(ics, /SUMMARY:Anna\\; B · Einzelsitzung/);
  assert.match(ics, /SUMMARY:Anfrage: Cem\r\nSTATUS:TENTATIVE/);
  // crosses midnight
  assert.match(ics, /DTEND;TZID=Europe\/Berlin:20261222T003000/);
  assert.doesNotMatch(ics, /Dora|Kurs/);
});

test("bookingsIcs: lines folded at 75 bytes without splitting umlauts", () => {
  const ics = bookingsIcs([{ id: 1, status: "bestaetigt", slot: "2026-12-21T09:00", name: "ä".repeat(60) }], url);
  for (const line of ics.split("\r\n")) assert.ok(Buffer.byteLength(line) <= 75, line);
  assert.ok(ics.replace(/\r\n /g, "").includes("ä".repeat(60)));
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
});
