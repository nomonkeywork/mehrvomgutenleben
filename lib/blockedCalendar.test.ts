import { test } from "node:test";
import assert from "node:assert/strict";
import { calendarBlocks, icloudUrl } from "./blockedCalendar.ts";
import { isBlocked } from "./schedule.ts";

const TZ = `BEGIN:VTIMEZONE
TZID:Europe/Berlin
BEGIN:DAYLIGHT
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
DTSTART:19810329T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
DTSTART:19961027T030000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
END:STANDARD
END:VTIMEZONE`;

const ev = (uid: string, lines: string) => `BEGIN:VEVENT\nUID:${uid}\nDTSTAMP:20261201T000000Z\nSUMMARY:blockiert\n${lines}\nEND:VEVENT`;
const cal = (...events: string[]) => ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:test", TZ, ...events, "END:VCALENDAR"].join("\n").replace(/\n/g, "\r\n");
const now = new Date("2026-12-18T09:00:00Z");

test("calendarBlocks: single, UTC, all-day, overnight, free and past events", () => {
  const b = calendarBlocks(
    cal(
      ev("a", "DTSTART;TZID=Europe/Berlin:20261221T100000\nDTEND;TZID=Europe/Berlin:20261221T113000"),
      ev("b", "DTSTART:20261222T130000Z\nDTEND:20261222T140000Z"), // 14:00 Berlin (winter)
      ev("c", "DTSTART;VALUE=DATE:20261223\nDTEND;VALUE=DATE:20261224"),
      ev("d", "DTSTART;TZID=Europe/Berlin:20261228T220000\nDTEND;TZID=Europe/Berlin:20261229T020000"),
      ev("e", "DTSTART;TZID=Europe/Berlin:20261230T090000\nDTEND;TZID=Europe/Berlin:20261230T100000\nTRANSP:TRANSPARENT"),
      ev("f", "DTSTART;TZID=Europe/Berlin:20261201T090000\nDTEND;TZID=Europe/Berlin:20261201T100000"),
    ),
    now,
  );
  assert.deepEqual(b, [
    { slot: "2026-12-21T10:00", minutes: 90 },
    { slot: "2026-12-22T14:00", minutes: 60 },
    { slot: "2026-12-23T00:00", minutes: 1440 },
    { slot: "2026-12-28T22:00", minutes: 120 },
    { slot: "2026-12-29T00:00", minutes: 120 },
  ]);
  assert.ok(isBlocked("2026-12-21T11:00", b));
  assert.ok(!isBlocked("2026-12-21T12:00", b));
  assert.ok(isBlocked("2026-12-23T15:00", b));
});

test("calendarBlocks: weekly series with an excluded and a moved occurrence", () => {
  const b = calendarBlocks(
    cal(
      ev("w", "DTSTART;TZID=Europe/Berlin:20261103T140000\nDTEND;TZID=Europe/Berlin:20261103T160000\nRRULE:FREQ=WEEKLY;COUNT=30\nEXDATE;TZID=Europe/Berlin:20261229T140000"),
      ev("w", "RECURRENCE-ID;TZID=Europe/Berlin:20261222T140000\nDTSTART;TZID=Europe/Berlin:20261223T080000\nDTEND;TZID=Europe/Berlin:20261223T090000"),
    ),
    now,
  );
  assert.deepEqual(b.slice(0, 3), [
    { slot: "2026-12-23T08:00", minutes: 60 }, // moved from Tue 22nd
    { slot: "2027-01-05T14:00", minutes: 120 }, // 29th excluded
    { slot: "2027-01-12T14:00", minutes: 120 },
  ]);
  assert.equal(b.at(-1)?.slot, "2027-02-09T14:00"); // horizon: 60 days, until 16 Feb
  assert.equal(b.length, 7);
});

test("icloudUrl: only iCloud links, webcal turned into https", () => {
  assert.equal(icloudUrl(" webcal://p123-caldav.icloud.com/published/2/abc "), "https://p123-caldav.icloud.com/published/2/abc");
  assert.equal(icloudUrl("https://p01-calendarws.icloud.com/x"), "https://p01-calendarws.icloud.com/x");
  assert.equal(icloudUrl("https://evil.com/icloud.com"), null);
  assert.equal(icloudUrl("https://icloud.com.evil.com/x"), null);
  assert.equal(icloudUrl("http://p1-caldav.icloud.com/x"), null);
  assert.equal(icloudUrl(""), null);
});
