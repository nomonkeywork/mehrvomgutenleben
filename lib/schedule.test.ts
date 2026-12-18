// Run: npm test  (Node's built-in runner with native TypeScript type stripping)
import { test } from "node:test";
import assert from "node:assert/strict";
import { upcomingDays, isOfferedSlot, formatSlot, berlinDate } from "./schedule.ts";

// Thu 17 Dec 2026, 23:30 UTC = Fri 18 Dec 00:30 in Berlin.
const lateThursdayUtc = new Date("2026-12-17T23:30:00Z");

test("uses Berlin date, not UTC", () => {
  assert.equal(berlinDate(lateThursdayUtc), "2026-12-18");
});

test("starts tomorrow, skips days without hours and closed dates, shows 6 days", () => {
  const days = upcomingDays(lateThursdayUtc); // Berlin: Fri 18th
  assert.deepEqual(days.map((d) => d.date), ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-28", "2026-12-29", "2026-12-30"]);
  assert.ok(days.every((d) => d.weekday !== 0 && d.weekday !== 6));
});

test("hourly slots, last one an hour before closing, evening flag from 18:00", () => {
  const tue = upcomingDays(lateThursdayUtc)[1]; // Di 09:00–20:00
  assert.equal(tue.slots[0].time, "09:00");
  assert.equal(tue.slots.at(-1)!.time, "19:00");
  assert.equal(tue.slots.find((s) => s.time === "18:00")!.evening, true);
  assert.equal(tue.slots.find((s) => s.time === "17:00")!.evening, false);
});

test("DST change (29 Mar 2026) keeps calendar dates", () => {
  const days = upcomingDays(new Date("2026-03-27T10:00:00Z")); // Fri
  assert.equal(days[0].date, "2026-03-30");
});

test("server only accepts offered slots", () => {
  assert.equal(isOfferedSlot("2026-12-21T09:00", lateThursdayUtc), true);
  assert.equal(isOfferedSlot("2026-12-21T09:30", lateThursdayUtc), false); // not on the grid
  assert.equal(isOfferedSlot("2026-12-20T10:00", lateThursdayUtc), false); // Sunday
  assert.equal(isOfferedSlot("2026-12-17T10:00", lateThursdayUtc), false); // past
  assert.equal(isOfferedSlot("<script>", lateThursdayUtc), false);
});

test("formats slot in German", () => {
  assert.equal(formatSlot("2026-12-21T09:00"), "Montag, 21.12.2026, 09:00 Uhr");
});

import { calendarDays, isBlocked, pickerTimes, serviceMinutes } from "./schedule.ts";

test("service length from the duration text", () => {
  assert.equal(serviceMinutes({ duration: "1 Std. 30 Min." }), 90);
  assert.equal(serviceMinutes({ duration: "50 Min." }), 50);
  assert.equal(serviceMinutes({ duration: "5 Sitzungen" }), 60);
});

test("a confirmed 90-minute appointment blocks both hours it touches, nothing else", () => {
  const blocks = [{ slot: "2026-12-21T09:00", minutes: 90 }];
  assert.equal(isBlocked("2026-12-21T09:00", blocks), true);
  assert.equal(isBlocked("2026-12-21T10:00", blocks), true);
  assert.equal(isBlocked("2026-12-21T11:00", blocks), false);
  assert.equal(isBlocked("2026-12-22T09:00", blocks), false);
  assert.equal(isBlocked("2026-12-21T08:00", [{ slot: "2026-12-21T08:30", minutes: 30 }]), true); // off-grid start
});

test("calendar: six bookable days, holidays in between shown closed, weekends left out", () => {
  const days = calendarDays(lateThursdayUtc, undefined, [{ slot: "2026-12-21T10:00", minutes: 50 }]); // Berlin: Fri 18th
  assert.deepEqual(days.map((d) => d.date), ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-28", "2026-12-29", "2026-12-30"]);
  assert.equal(days.filter((d) => !d.closed).length, 6);
  assert.ok(days.every((d) => d.slots.length === days[0].slots.length));
  const [mon, tue, , christmasEve] = days;
  assert.ok(christmasEve.closed && christmasEve.slots.every((s) => s.state === "unavailable"));
  assert.equal(mon.slots.find((s) => s.time === "10:00")!.state, "booked");
  assert.equal(mon.slots.find((s) => s.time === "09:00")!.state, "free");
  assert.equal(mon.slots.find((s) => s.time === "18:00")!.state, "unavailable"); // Mo closes at 18:00
  assert.equal(tue.slots.find((s) => s.time === "19:00")!.state, "free"); // Di open until 20:00
});

test("hero widget: taken times stay visible, struck through; a free one is always offered", () => {
  const mon = upcomingDays(lateThursdayUtc).find((d) => d.date === "2026-12-21")!; // 09:00–17:00
  const at = (t: string, minutes = 60) => ({ slot: `2026-12-21T${t}`, minutes });
  assert.deepEqual(pickerTimes(mon.slots, [at("12:00")]).map((s) => `${s.time}${s.taken ? "x" : ""}`), ["09:00", "12:00x", "14:00", "17:00"]);
  const most = pickerTimes(mon.slots, [at("09:00"), at("12:00"), at("14:00"), at("17:00"), at("16:00")]); // 15:00 still free
  assert.deepEqual(most.map((s) => `${s.time}${s.taken ? "x" : ""}`), ["09:00x", "12:00x", "14:00x", "15:00"]);
  assert.ok(pickerTimes(mon.slots, [at("09:00", 9 * 60)]).every((s) => s.taken)); // fully booked
});
