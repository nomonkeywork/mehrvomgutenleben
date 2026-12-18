// iCalendar feed (RFC 5545) of booking requests, for subscribing in Apple Calendar (Mac, iPhone) or any other calendar app.

export type FeedBooking = {
  id: number | string;
  status?: string | null;
  slot?: string | null; // Berlin wall clock, "2026-12-21T09:00"
  minutes?: number | null;
  service?: string | null;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  updatedAt?: string | null;
};

// Europe/Berlin rules, so calendar apps place the wall-clock times correctly in both summer and winter time
const VTIMEZONE = [
  "BEGIN:VTIMEZONE",
  "TZID:Europe/Berlin",
  "BEGIN:DAYLIGHT",
  "TZOFFSETFROM:+0100",
  "TZOFFSETTO:+0200",
  "TZNAME:CEST",
  "DTSTART:19700329T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "TZOFFSETFROM:+0200",
  "TZOFFSETTO:+0100",
  "TZNAME:CET",
  "DTSTART:19701025T030000",
  "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
  "END:STANDARD",
  "END:VTIMEZONE",
];

const text = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const pad = (n: number) => String(n).padStart(2, "0");

/** "2026-12-21T09:00" plus minutes → "20261221T100000" (wall clock; Date.UTC only does the calendar arithmetic). */
function local(slot: string, plusMin = 0): string {
  const [y, m, d, h, mi] = slot.split(/[-T:]/).map(Number);
  const t = new Date(Date.UTC(y, m - 1, d, h, mi + plusMin));
  return `${t.getUTCFullYear()}${pad(t.getUTCMonth() + 1)}${pad(t.getUTCDate())}T${pad(t.getUTCHours())}${pad(t.getUTCMinutes())}00`;
}

const utc = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d+/, "");

/** Lines longer than 75 bytes are folded (continuation lines start with a space); multi-byte characters are never split. */
function fold(line: string): string {
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > 75) {
      out.push(cur);
      cur = " ";
      bytes = 1;
    }
    cur += ch;
    bytes += b;
  }
  out.push(cur);
  return out.join("\r\n");
}

/** Open requests appear as tentative events ("Anfrage: …"), confirmed ones as normal events; declined ones are left out. */
export function bookingsIcs(bookings: FeedBooking[], adminUrl: (id: FeedBooking["id"]) => string, now = new Date()): string {
  const events = bookings
    .filter((b) => b.slot && (b.status === "bestaetigt" || b.status === "angefragt"))
    .flatMap((b) => {
      const confirmed = b.status === "bestaetigt";
      const who = [b.name, b.service].filter(Boolean).join(" · ");
      const url = adminUrl(b.id);
      return [
        "BEGIN:VEVENT",
        `UID:booking-${b.id}@mehrvomgutenleben.de`,
        `DTSTAMP:${utc(b.updatedAt ?? now.toISOString())}`,
        `DTSTART;TZID=Europe/Berlin:${local(b.slot!)}`,
        `DTEND;TZID=Europe/Berlin:${local(b.slot!, b.minutes || 60)}`,
        `SUMMARY:${text(confirmed ? who : `Anfrage: ${who}`)}`,
        `STATUS:${confirmed ? "CONFIRMED" : "TENTATIVE"}`,
        `TRANSP:${confirmed ? "OPAQUE" : "TRANSPARENT"}`,
        `DESCRIPTION:${text([b.phone && `Telefon: ${b.phone}`, b.email && `E-Mail: ${b.email}`, confirmed ? `Im Admin: ${url}` : `Annehmen oder ablehnen: ${url}`].filter(Boolean).join("\n"))}`,
        `URL:${url}`,
        "END:VEVENT",
      ];
    });
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mehr vom guten Leben//Termine//DE",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Mehr vom guten Leben – Termine",
    "X-WR-TIMEZONE:Europe/Berlin",
    "REFRESH-INTERVAL;VALUE=DURATION:PT15M",
    "X-PUBLISHED-TTL:PT15M",
    ...VTIMEZONE,
    ...events,
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("\r\n") + "\r\n";
}
