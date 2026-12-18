import type { booking } from "@/lib/content/termin-buchen";
import { WEEKDAY_LONG, WEEKDAY_SHORT, formatSlot, shortDate, type CalDay } from "@/lib/schedule";

/** Day columns with free / taken / unavailable times (radio buttons named "slot"). Used by the booking form and /termin/[token]. */
export default function SlotGrid({ copy, days, slot, onChange }: { copy: typeof booking; days: CalDay[]; slot: string; onChange: (slot: string) => void }) {
  return (
    <fieldset id="slot-picker" tabIndex={-1} aria-describedby="slot-legend-note" className="outline-none">
      <legend className="text-lg font-semibold">{copy.slotsTitle}</legend>
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 xl:grid-flow-col xl:auto-cols-fr xl:grid-cols-none">
        {days.map((d) => (
          <div key={d.date} role="group" aria-label={`${WEEKDAY_LONG[d.weekday]}, ${shortDate(d.date)}${d.closed ? `, ${copy.closed}` : ""}`} className={d.closed ? "col-span-2 sm:col-span-1" : undefined}>
            <p className="border-b border-base-300 pb-2">
              <span className="block text-sm font-semibold uppercase tracking-wider">{WEEKDAY_SHORT[d.weekday]}</span>
              <span className="text-sm text-base-content/60">{shortDate(d.date)}</span>
            </p>
            {d.closed ? (
              <p className="mt-3 hyphens-auto rounded-field border border-dashed border-base-300 px-1 py-2.5 text-center text-sm text-base-content/50 xl:text-xs">{copy.closed}</p>
            ) : (
              <div className="mt-3 grid gap-2">
                {d.slots.map((s) =>
                  s.state === "free" ? (
                    <label
                      key={s.id}
                      className={`cursor-pointer rounded-field border border-base-300 bg-base-200 py-2.5 text-center text-sm tabular-nums transition-colors hover:border-base-content/40 has-[:checked]:border-neutral has-[:checked]:bg-neutral has-[:checked]:text-neutral-content has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${s.evening ? "border-b-4 border-b-base-content/50" : ""}`}
                    >
                      <input type="radio" name="slot" value={s.id} checked={slot === s.id} onChange={() => onChange(s.id)} className="sr-only" />
                      {s.time}
                      {s.evening && <span className="sr-only"> ({copy.evening})</span>}
                    </label>
                  ) : (
                    <p
                      key={s.id}
                      className={`rounded-field border py-2.5 text-center text-sm tabular-nums ${s.state === "booked" ? "border-base-300 bg-base-300/60 text-base-content/45 line-through" : "border-transparent text-base-content/25"}`}
                    >
                      {s.time}
                      <span className="sr-only"> ({copy.legend[s.state]})</span>
                    </p>
                  ),
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-base-content/70" aria-label="Legende">
        <li className="flex items-center gap-2"><span aria-hidden className="size-3.5 rounded-sm border border-base-300 bg-base-200" />{copy.legend.free}</li>
        <li className="flex items-center gap-2"><span aria-hidden className="size-3.5 rounded-sm border border-base-300 bg-base-300/60" /><span className="line-through">{copy.legend.booked}</span></li>
        <li className="flex items-center gap-2"><span aria-hidden className="size-3.5 rounded-sm border border-dashed border-base-300" />{copy.legend.unavailable}</li>
      </ul>
      <p id="slot-legend-note" className="mt-3 text-sm text-base-content/60">{copy.eveningNote}</p>
      <p className="mt-6 text-lg font-medium" aria-live="polite">{slot ? `${copy.chosen} ${formatSlot(slot)}` : copy.noneChosen}</p>
    </fieldset>
  );
}
