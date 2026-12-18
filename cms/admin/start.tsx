import Link from "next/link";
import type { Payload } from "payload";
import { berlinDate, TIMEZONE, WEEKDAY_SHORT } from "@/lib/schedule";
import { Chevron } from "./Chevron";

// Top of the admin start page (admin.components.beforeDashboard): what needs Meike's reply first, then the next
// confirmed appointments. Each row opens the booking. DaisyUI classes, all prefixed tw: (see app/(payload)/custom.css).

type Booking = { id: number | string; name?: string | null; service?: string | null; slot?: string | null; createdAt: string };

const BOOKINGS = "/admin/collections/bookings";
const MONTH = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."];


const rtf = new Intl.RelativeTimeFormat("de", { numeric: "auto", style: "short" });
/** "vor 5 Min.", "vor 3 Std.", "gestern" */
function ago(iso: string, now: number) {
  const min = Math.max(1, Math.round((now - Date.parse(iso)) / 60_000));
  if (min < 60) return rtf.format(-min, "minute");
  const h = Math.round(min / 60);
  return h < 24 ? rtf.format(-h, "hour") : rtf.format(-Math.round(h / 24), "day");
}

/** "2027-01-12T10:00" → parts for the date tile and the row text */
function slotParts(slot: string) {
  const [date, time] = slot.split("T");
  const [y, m, d] = date.split("-").map(Number);
  const weekday = WEEKDAY_SHORT[new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay()];
  return { weekday, day: d, month: MONTH[m - 1], time, short: `${weekday}, ${d}. ${MONTH[m - 1]}, ${time} Uhr` };
}

const initials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("") || "?";

export async function StartOverview({ payload }: { payload: Payload }) {
  const now = new Date();
  const today = berlinDate(now);
  const [open, next] = await Promise.all([
    payload.find({ collection: "bookings", where: { status: { equals: "angefragt" } }, sort: "createdAt", limit: 6, depth: 0 }),
    payload.find({
      collection: "bookings",
      where: { and: [{ status: { equals: "bestaetigt" } }, { slot: { greater_than_equal: today } }] },
      sort: "slot",
      limit: 5,
      depth: 0,
    }),
  ]);
  const requests = open.docs as unknown as Booking[];
  const upcoming = next.docs as unknown as Booking[];
  const n = open.totalDocs;
  const heading = new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long", timeZone: TIMEZONE }).format(now);
  const summary = n === 0 ? "Alle Anfragen sind beantwortet." : n === 1 ? "1 Anfrage wartet auf deine Antwort." : `${n} Anfragen warten auf deine Antwort.`;

  return (
    <section data-theme="therapy" className="tw:mb-8 tw:bg-transparent tw:px-1.5 tw:text-base-content">
      <header className="tw:mb-6">
        <h1 className="mvgl-title tw:m-0 tw:text-3xl">{heading}</h1>
        <p className="tw:m-0 tw:mt-1 tw:text-base tw:text-base-content/70">{summary}</p>
      </header>

      <div className="tw:grid tw:gap-3 tw:lg:grid-cols-[3fr_2fr]">
        <div className="tw:card tw:border tw:border-base-300 tw:bg-base-100">
          <div className="tw:flex tw:items-center tw:justify-between tw:gap-3 tw:px-5 tw:pt-5 tw:pb-2">
            <h2 className="mvgl-title tw:m-0 tw:flex tw:items-center tw:gap-2.5 tw:text-xl">
              Offene Anfragen
              {n > 0 && <span className="tw:badge tw:badge-warning tw:badge-sm tw:font-sans tw:text-xs tw:font-semibold tw:tabular-nums">{n}</span>}
            </h2>
            {n > requests.length && (
              <Link prefetch={false} href={`${BOOKINGS}?where[status][equals]=angefragt`} className="tw:link tw:link-hover tw:text-sm tw:text-primary">
                Alle {n} ansehen
              </Link>
            )}
          </div>
          {requests.length === 0 ? (
            <p className="tw:m-0 tw:px-5 tw:pb-6 tw:pt-1 tw:text-sm tw:text-base-content/70">
              Nichts offen. Neue Anfragen von der Website erscheinen hier, zusätzlich bekommst du eine E-Mail.
            </p>
          ) : (
            <ul className="tw:list tw:m-0 tw:list-none tw:px-2 tw:pb-2">
              {requests.map((b) => (
                <li key={b.id}>
                  <Link
                    prefetch={false}
                    href={`${BOOKINGS}/${b.id}`}
                    className="tw:list-row tw:items-center tw:gap-3.5 tw:rounded-field tw:px-3 tw:py-3 tw:text-inherit tw:no-underline tw:transition-colors tw:duration-150 tw:hover:bg-base-200 tw:focus-visible:bg-base-200 tw:focus-visible:outline-2 tw:focus-visible:outline-offset-2 tw:focus-visible:outline-primary"
                  >
                    <span className="tw:grid tw:size-10 tw:place-items-center tw:rounded-full tw:bg-secondary tw:text-sm tw:font-semibold tw:text-secondary-content" aria-hidden="true">
                      {initials(b.name ?? "")}
                    </span>
                    <span className="tw:min-w-0">
                      <span className="tw:block tw:truncate tw:text-base tw:font-semibold">{b.name || "Ohne Namen"}</span>
                      <span className="tw:line-clamp-2 tw:text-sm tw:text-base-content/70 tw:sm:block tw:sm:truncate">
                        {[b.slot ? slotParts(b.slot).short : "Termin nach Absprache", b.service].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                    <span className="tw:hidden tw:text-xs tw:whitespace-nowrap tw:text-base-content/60 tw:sm:block">{ago(b.createdAt, now.getTime())}</span>
                    <Chevron />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="tw:card tw:border tw:border-base-300 tw:bg-base-100">
          <div className="tw:flex tw:items-center tw:justify-between tw:gap-3 tw:px-5 tw:pt-5 tw:pb-2">
            <h2 className="mvgl-title tw:m-0 tw:text-xl">Nächste Termine</h2>
            <Link prefetch={false} href={BOOKINGS} className="tw:link tw:link-hover tw:text-sm tw:text-primary">
              Kalender
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="tw:m-0 tw:px-5 tw:pb-6 tw:pt-1 tw:text-sm tw:text-base-content/70">Keine bestätigten Termine. Sobald du eine Anfrage bestätigst, steht sie hier.</p>
          ) : (
            <ul className="tw:list tw:m-0 tw:list-none tw:px-2 tw:pb-2">
              {upcoming.map((b) => {
                const s = slotParts(b.slot ?? "");
                const isToday = b.slot?.startsWith(today);
                return (
                  <li key={b.id}>
                    <Link
                      prefetch={false}
                      href={`${BOOKINGS}/${b.id}`}
                      className="tw:list-row tw:items-center tw:gap-3.5 tw:rounded-field tw:px-3 tw:py-2.5 tw:text-inherit tw:no-underline tw:transition-colors tw:duration-150 tw:hover:bg-base-200 tw:focus-visible:bg-base-200 tw:focus-visible:outline-2 tw:focus-visible:outline-offset-2 tw:focus-visible:outline-primary"
                    >
                      <span
                        className={`tw:flex tw:w-12 tw:flex-col tw:items-center tw:rounded-field tw:py-1 tw:leading-none ${isToday ? "tw:bg-primary tw:text-primary-content" : "tw:bg-base-200"}`}
                        aria-hidden="true"
                      >
                        <span className="tw:text-xs tw:font-medium tw:opacity-80">{s.weekday}</span>
                        <span className="tw:font-display tw:text-xl tw:leading-7 tw:lining-nums">{s.day}</span>
                        <span className="tw:text-xs tw:opacity-80">{s.month}</span>
                      </span>
                      <span className="tw:min-w-0">
                        <span className="tw:block tw:truncate tw:text-base tw:font-semibold">{b.name || "Ohne Namen"}</span>
                        <span className="tw:block tw:truncate tw:text-sm tw:text-base-content/70">
                          <span className="tw:sr-only">{s.short}, </span>
                          {isToday ? "Heute, " : ""}
                          {s.time} Uhr{b.service ? ` · ${b.service}` : ""}
                        </span>
                      </span>
                      <Chevron />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
