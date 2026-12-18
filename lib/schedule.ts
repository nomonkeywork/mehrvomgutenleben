// Booking config + slot generation, shared by the booking UI and the /api/booking route.
// Slots are wall-clock strings in Europe/Berlin ("2026-12-21T09:00"), so no timezone math is needed.

export const TIMEZONE = "Europe/Berlin";

// shortcut: PLACEHOLDER hours (chosen before launch was confirmed). Replace with Meike's real hours.
// Index = JS weekday (0 = Sonntag). null = no appointments that day.
export const weeklyHours: ([start: string, end: string] | null)[] = [
  null, // So
  ["09:00", "18:00"], // Mo
  ["09:00", "20:00"], // Di
  ["09:00", "18:00"], // Mi
  ["09:00", "20:00"], // Do
  ["09:00", "14:00"], // Fr
  null, // Sa
];

// Holidays / vacation (YYYY-MM-DD). Placeholder defaults; Meike maintains both in the CMS (Leistungen & Sprechzeiten).
export const closedDates = ["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-31", "2027-01-01"];

export type Hours = { weeklyHours: ([start: string, end: string] | null)[]; closedDates: string[] };
const defaultHours: Hours = { weeklyHours, closedDates };

export const SLOT_STEP_MIN = 60; // one request slot per hour
export const LAST_START_BEFORE_END_MIN = 60; // last slot starts an hour before closing
export const EVENING_FROM = "18:00";
export const DAYS_SHOWN = 6; // working days offered, starting tomorrow

export const WEEKDAY_SHORT = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
export const WEEKDAY_LONG = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

export type Service = {
  id: string;
  group: "privat" | "unternehmen";
  title: string;
  text: string;
  duration: string;
  price?: string;
  needsSlot: boolean; // business courses are planned together, not booked into a slot
};

// Titles/texts verbatim from mehrvomgutenleben.de/termin-buchen.
export const services: Service[] = [
  { id: "kennenlernen", group: "privat", title: "Kostenloses Kennenlerngespräch", text: "10 Minuten · unverbindlich · per Videocall", duration: "10 Min.", needsSlot: true },
  { id: "erstgespraech", group: "privat", title: "Erstgespräch / Erstanamnese", text: "90 Minuten · ausführliche Bestandsaufnahme", duration: "1 Std. 30 Min.", price: "225 €", needsSlot: true },
  { id: "einzelsitzung", group: "privat", title: "Einzelsitzung Therapie & Coaching", text: "50 Minuten · Therapie, Coaching oder ADHS-Begleitung", duration: "50 Min.", price: "150 €", needsSlot: true },
  { id: "paket-adhs-clarity-kickstart", group: "privat", title: "ADHS Clarity Kickstart", text: "5 Sitzungen (1×90 + 4×50 Min.)", duration: "5 Sitzungen", price: "820 €", needsSlot: true },
  { id: "paket-adhs-deep-dive", group: "privat", title: "ADHS Deep Dive", text: "8 Sitzungen (1×90 + 7×50 Min.)", duration: "8 Sitzungen", price: "1.260 €", needsSlot: true },
  { id: "paket-adhs-journey", group: "privat", title: "ADHS Journey", text: "12 Sitzungen (1×90 + 11×50 Min.)", duration: "12 Sitzungen", price: "1.860 €", needsSlot: true },
  { id: "paket-sanfter-start", group: "privat", title: "Sanfter Start", text: "5 Sitzungen (1×90 + 4×50 Min.)", duration: "5 Sitzungen", price: "820 €", needsSlot: true },
  { id: "paket-new-patterns", group: "privat", title: "New Patterns", text: "8 Sitzungen (1×90 + 7×50 Min.)", duration: "8 Sitzungen", price: "1.260 €", needsSlot: true },
  { id: "paket-life-reset", group: "privat", title: "Life Reset", text: "12 Sitzungen (1×90 + 11×50 Min.)", duration: "12 Sitzungen", price: "1.860 €", needsSlot: true },
  { id: "mfa-12h", group: "unternehmen", title: "Mental First Aid Kurs (12h)", text: "Bis 20 Teilnehmende · Präsenz oder online", duration: "12 Std.", needsSlot: false },
  { id: "mfa-16h", group: "unternehmen", title: "Mental First Aid Kurs (16h)", text: "Bis 20 Teilnehmende · Präsenz oder online · inkl. Übungen für zuhause", duration: "16 Std.", needsSlot: false },
  { id: "coaching-im-flow", group: "unternehmen", title: "Coaching im Flow — Zusatzmodul", text: "Workshop mit bekannten Musikern", duration: "1 Std. 30 Min.", needsSlot: false },
];

export const serviceById = (id: string, list: Service[] = services) => list.find((s) => s.id === id);

export type Slot = { id: string; time: string; evening: boolean };
export type Day = { date: string; weekday: number; slots: Slot[] };

const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Today's date in Berlin as YYYY-MM-DD. */
export function berlinDate(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** Request slots for the next DAYS_SHOWN working days, starting tomorrow (Berlin time). */
export function upcomingDays(now: Date, h: Hours = defaultHours): Day[] {
  const [y, m, d] = berlinDate(now).split("-").map(Number);
  const days: Day[] = [];
  // Noon UTC keeps the calendar date stable across DST changes.
  for (let i = 1; days.length < DAYS_SHOWN && i <= 21; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i, 12));
    const weekday = day.getUTCDay();
    const hours = h.weeklyHours[weekday];
    const date = day.toISOString().slice(0, 10);
    if (!hours || h.closedDates.includes(date)) continue;
    const slots: Slot[] = [];
    for (let t = toMin(hours[0]); t <= toMin(hours[1]) - LAST_START_BEFORE_END_MIN; t += SLOT_STEP_MIN) {
      const time = toTime(t);
      slots.push({ id: `${date}T${time}`, time, evening: t >= toMin(EVENING_FROM) });
    }
    days.push({ date, weekday, slots });
  }
  return days;
}

/** Server-side check. Also accepts yesterday's list so a request sent just after midnight still validates. */
export function isOfferedSlot(id: string, now: Date, h: Hours = defaultHours): boolean {
  const lists = [upcomingDays(now, h), upcomingDays(new Date(now.getTime() - 24 * 3600 * 1000), h)];
  return lists.some((days) => days.some((d) => d.slots.some((s) => s.id === id)));
}

/** "Montag, 21.12.2026, 09:00 Uhr" */
export function formatSlot(id: string): string {
  const [date, time] = id.split("T");
  const [y, m, d] = date.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
  return `${WEEKDAY_LONG[weekday]}, ${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}, ${time} Uhr`;
}

/** "21.12." */
export const shortDate = (date: string) => `${date.slice(8, 10)}.${date.slice(5, 7)}.`;

/** Weekly hours for display: [{ day: "Mo", hours: "09:00–18:00 Uhr" }, …], Monday first. */
export const hoursList = (hours: Hours = defaultHours) =>
  [1, 2, 3, 4, 5, 6, 0].map((wd) => {
    const h = hours.weeklyHours[wd];
    return { weekday: wd, day: WEEKDAY_SHORT[wd], hours: h ? `${h[0]}–${h[1]} Uhr` : "geschlossen", range: h };
  });

/** Weekday (0 = Sonntag) of today's date in Berlin. */
export function berlinWeekday(now: Date): number {
  const [y, m, d] = berlinDate(now).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
}

// ── Appointments ────────────────────────────────────────────────────────────
// A confirmed request (CMS "Terminanfragen", status "bestaetigt") blocks its time; only start + length reach the browser.
export type Block = { slot: string; minutes: number };
export type SlotState = "free" | "booked" | "unavailable";
export type CalSlot = { id: string; time: string; evening: boolean; state: SlotState };
export type CalDay = { date: string; weekday: number; closed: boolean; slots: CalSlot[] };

/** Minutes a service takes in the calendar, from its duration text ("1 Std. 30 Min." → 90). Packages and unknown: 60. */
export function serviceMinutes(s?: Pick<Service, "duration">): number {
  const t = s?.duration ?? "";
  return Number(t.match(/(\d+)\s*Std/)?.[1] ?? 0) * 60 + Number(t.match(/(\d+)\s*Min/)?.[1] ?? 0) || 60;
}

/** Whether a slot (one SLOT_STEP_MIN long) overlaps a confirmed appointment. */
export function isBlocked(id: string, blocks: Block[]): boolean {
  const [date, time] = id.split("T");
  const start = toMin(time);
  return blocks.some((b) => {
    const [d, t] = b.slot.split("T");
    return d === date && toMin(t) < start + SLOT_STEP_MIN && toMin(t) + b.minutes > start;
  });
}

/** The DAYS_SHOWN bookable days (as upcomingDays) plus closed dates in between, on one shared time grid:
 *  each cell free, booked, or unavailable (outside that day's hours / closed). Weekdays without hours are left out. */
export function calendarDays(now: Date, h: Hours = defaultHours, blocks: Block[] = []): CalDay[] {
  const open = upcomingDays(now, h);
  const last = open.at(-1)?.date ?? "";
  const grid = [...new Set(open.flatMap((day) => day.slots.map((s) => s.time)))].sort();
  const [y, m, d] = berlinDate(now).split("-").map(Number);
  const days: CalDay[] = [];
  for (let i = 1; i <= 21; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i, 12));
    const date = day.toISOString().slice(0, 10);
    if (date > last) break;
    const weekday = day.getUTCDay();
    if (!h.weeklyHours[weekday]) continue;
    const offered = open.find((o) => o.date === date);
    days.push({
      date,
      weekday,
      closed: !offered,
      slots: grid.map((time) => {
        const id = `${date}T${time}`;
        const state: SlotState = !offered?.slots.some((s) => s.id === id) ? "unavailable" : isBlocked(id, blocks) ? "booked" : "free";
        return { id, time, evening: time >= EVENING_FROM, state };
      }),
    });
  }
  return days;
}

/** Hero widget: four times spread over the day (ending with the latest), taken ones marked.
 *  If all four are taken but the day still has a free time, the latest free one replaces the last. */
export function pickerTimes(slots: Slot[], blocks: Block[]): (Slot & { taken: boolean })[] {
  const marked = slots.map((s) => ({ ...s, taken: isBlocked(s.id, blocks) }));
  const n = marked.length - 1;
  const shown = [...new Set([0, Math.round(n / 3), Math.round((2 * n) / 3), n])].map((i) => marked[i]);
  const free = marked.findLast((s) => !s.taken);
  if (!free || shown.some((s) => !s.taken)) return shown;
  return [...shown.slice(0, -1), free].sort((a, b) => a.time.localeCompare(b.time));
}
