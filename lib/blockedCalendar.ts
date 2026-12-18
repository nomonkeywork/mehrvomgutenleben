// Blocked times from Meike's public iCloud calendar ("Praxis blockiert"): every event there blocks that time on the website.
import ICAL from "ical.js";
import { berlinDate, TIMEZONE, type Block } from "./schedule.ts";

const DAY_MIN = 24 * 60;
const HORIZON_DAYS = 60; // the booking form never looks further ahead (DAYS_SHOWN working days, plus closed days)
const MAX_OCCURRENCES = 10_000; // daily series running for years still fit; stops runaway rules

const pad = (n: number) => String(n).padStart(2, "0");
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const addDays = (date: string, n: number) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n, 12)).toISOString().slice(0, 10);
};

/** Public iCloud calendar link (webcal:// or https://) → https URL; anything else → null, so the server only ever fetches iCloud. */
export function icloudUrl(input: string | null | undefined): string | null {
  try {
    const u = new URL((input ?? "").trim().replace(/^webcals?:\/\//i, "https://"));
    return u.protocol === "https:" && (u.hostname === "icloud.com" || u.hostname.endsWith(".icloud.com")) ? u.href : null;
  } catch {
    return null;
  }
}

/** ICAL time → Berlin wall clock "YYYY-MM-DDTHH:MM". All-day dates start at 00:00; floating times are taken as Berlin time. */
function wall(t: ICAL.Time): string {
  if (t.isDate) return `${t.year}-${pad(t.month)}-${pad(t.day)}T00:00`;
  if (t.zone?.tzid === "floating") return `${t.year}-${pad(t.month)}-${pad(t.day)}T${pad(t.hour)}:${pad(t.minute)}`;
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(t.toJSDate())
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** [start, end) as wall-clock strings → one block per day, because isBlocked compares within a day. */
function perDay(start: string, end: string): Block[] {
  const out: Block[] = [];
  const [startDate, startTime] = start.split("T");
  let date = startDate;
  let from = toMin(startTime);
  const [endDate, endTime] = end.split("T");
  while (date < endDate) {
    if (from < DAY_MIN) out.push({ slot: `${date}T${pad(Math.floor(from / 60))}:${pad(from % 60)}`, minutes: DAY_MIN - from });
    date = addDays(date, 1);
    from = 0;
  }
  const minutes = toMin(endTime) - from;
  if (minutes > 0) out.push({ slot: `${date}T${pad(Math.floor(from / 60))}:${pad(from % 60)}`, minutes });
  return out;
}

/** Busy times from an .ics file between today and HORIZON_DAYS ahead (Berlin), recurring events expanded.
 *  Events marked "free" (TRANSP:TRANSPARENT) or cancelled don't block. */
export function calendarBlocks(ics: string, now: Date): Block[] {
  const cal = new ICAL.Component(ICAL.parse(ics));
  for (const tz of cal.getAllSubcomponents("vtimezone")) ICAL.TimezoneService.register(tz);
  const today = berlinDate(now);
  const from = `${today}T00:00`;
  const to = `${addDays(today, HORIZON_DAYS)}T00:00`;
  const vevents = cal.getAllSubcomponents("vevent");
  const blocks: Block[] = [];

  const add = (start: ICAL.Time, end: ICAL.Time, c: ICAL.Component) => {
    if (c.getFirstPropertyValue("transp") === "TRANSPARENT" || c.getFirstPropertyValue("status") === "CANCELLED") return;
    const s = wall(start);
    const e = wall(end);
    if (e <= from || s >= to) return;
    blocks.push(...perDay(s < from ? from : s, e > to ? to : e));
  };

  for (const v of vevents) {
    if (v.hasProperty("recurrence-id")) continue; // a moved or changed occurrence, handled with its series below
    const uid = v.getFirstPropertyValue("uid");
    const exceptions = vevents.filter((x) => x.hasProperty("recurrence-id") && x.getFirstPropertyValue("uid") === uid);
    const event = new ICAL.Event(v, { exceptions });
    if (!event.isRecurring()) {
      add(event.startDate, event.endDate, v);
      continue;
    }
    const it = event.iterator();
    for (let i = 0, next = it.next(); next && i < MAX_OCCURRENCES; i++, next = it.next()) {
      const o = event.getOccurrenceDetails(next);
      if (wall(o.startDate) >= to && wall(next) >= to) break;
      add(o.startDate, o.endDate, o.item.component);
    }
  }
  return blocks;
}
