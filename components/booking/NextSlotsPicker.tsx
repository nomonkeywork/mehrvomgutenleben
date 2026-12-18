"use client";
import { Suspense, use, useState } from "react";
import { browser } from "react-dom";
import NextLink from "next/link";
import type { picker } from "@/lib/content/termin-buchen";
import { WEEKDAY_SHORT, formatSlot, pickerTimes, shortDate, upcomingDays, type Block, type Hours } from "@/lib/schedule";

type Props = { copy: typeof picker; hours: Hours; blocks: Block[] };

/** Template hero widget "Next free appointments", pre-filling the booking form. */
export default function NextSlotsPicker({ copy, hours, blocks }: Props) {
  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-6 shadow-xl">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl">{copy.title}</h2>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-base-content/60">{copy.label}</p>
      </div>
      <Suspense fallback={<div className="h-56" />}>
        <Picker copy={copy} hours={hours} blocks={blocks} />
      </Suspense>
    </div>
  );
}

function Picker({ copy, hours, blocks }: Props) {
  use(browser("Termine hängen vom heutigen Datum ab."));
  // a fully booked day is left out; on the others taken times show struck through
  const [days] = useState(() =>
    upcomingDays(new Date(), hours)
      .map((d) => ({ ...d, times: pickerTimes(d.slots, blocks) }))
      .filter((d) => d.times.some((s) => !s.taken))
      .slice(0, 5),
  );
  const lastFree = (i: number) => days[i]?.times.findLast((s) => !s.taken)?.id ?? "";
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState(() => lastFree(0));
  if (!slot) return <NextLink href="/termin-buchen#buchen" className="link mt-5 block">{copy.all} —</NextLink>;
  const times = days[dayIdx].times;

  const pickDay = (i: number) => {
    setDayIdx(i);
    setSlot(lastFree(i));
  };

  return (
    <>
      <div role="group" aria-label="Tag" className="mt-5 grid grid-cols-5 gap-2 border-b border-base-300 pb-5">
        {days.map((d, i) => (
          <button
            key={d.date}
            type="button"
            aria-pressed={i === dayIdx}
            onClick={() => pickDay(i)}
            className="rounded-field border border-base-300 py-2 text-center transition-colors aria-pressed:border-neutral aria-pressed:bg-neutral aria-pressed:text-neutral-content"
          >
            <span className="block font-semibold">{WEEKDAY_SHORT[d.weekday]}</span>
            <span className="block text-xs opacity-70">{shortDate(d.date)}</span>
          </button>
        ))}
      </div>
      <div role="group" aria-label="Uhrzeit" className="mt-5 grid grid-cols-4 gap-2">
        {times.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === slot}
            disabled={s.taken}
            onClick={() => setSlot(s.id)}
            className={`rounded-field border border-base-300 bg-base-200 py-3 text-sm tabular-nums transition-colors aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-content disabled:cursor-not-allowed disabled:bg-base-300/60 disabled:text-base-content/45 disabled:line-through ${s.evening ? "border-b-4 border-b-base-content/50" : ""}`}
          >
            {s.time}
            {s.taken && <span className="sr-only"> ({copy.booked})</span>}
          </button>
        ))}
      </div>
      <p className="mt-5 font-display text-lg leading-snug" aria-live="polite">
        {formatSlot(slot)} – {copy.summary}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <NextLink href={`/termin-buchen?service=kennenlernen&slot=${slot}#buchen`} className="btn btn-accent rounded-(--radius-button) px-6">{copy.cta}</NextLink>
        <NextLink href="/termin-buchen#buchen" className="link link-hover text-sm">{copy.all} —</NextLink>
      </div>
    </>
  );
}
