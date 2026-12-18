"use client";
import { useRef, useSyncExternalStore } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { WEEKDAY_LONG, berlinWeekday, hoursList, type Hours } from "@/lib/schedule";

const AXIS_FROM = 8;
const AXIS_TO = 20;
const pct = (t: string) => ((Number(t.slice(0, 2)) + Number(t.slice(3, 5)) / 60 - AXIS_FROM) / (AXIS_TO - AXIS_FROM)) * 100;
const noop = () => () => {};

/** Template "Open late three nights a week": one row per weekday, bar on an 8–20 Uhr scale. For ink sections. */
export default function HoursChart({ todayLabel, hours }: { todayLabel: string; hours: Hours }) {
  const ref = useRef<HTMLTableElement>(null);
  // -1 on the server; the real Berlin weekday after hydration (no mismatch).
  const today = useSyncExternalStore(noop, () => berlinWeekday(new Date()), () => -1);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo("[data-hours-bar]", { autoAlpha: 0, scaleX: 0, transformOrigin: "left" }, {
        autoAlpha: 1, scaleX: 1, duration: 0.8, stagger: 0.07, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    },
    { scope: ref },
  );

  return (
    <table ref={ref} className="w-full border-collapse text-left">
      <caption className="sr-only">Sprechzeiten pro Wochentag</caption>
      <thead>
        <tr className="text-xs text-neutral-content/60">
          <th scope="col" className="w-20 pb-3 font-normal"><span className="sr-only">Tag</span></th>
          <th scope="col" className="relative hidden pb-3 font-normal sm:table-cell" aria-hidden>
            {[8, 12, 16, 20].map((h) => (
              <span key={h} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${pct(`${h}:00`)}%` }}>{h} Uhr</span>
            ))}
          </th>
          <th scope="col" className="pb-3 text-right font-normal"><span className="sr-only">Zeiten</span></th>
        </tr>
      </thead>
      <tbody>
        {hoursList(hours).map((h) => {
          const isToday = h.weekday === today;
          return (
            <tr key={h.day} className="border-t border-neutral-content/15">
              <th scope="row" className="py-4 pr-4 align-middle font-semibold">
                <abbr title={WEEKDAY_LONG[h.weekday]} className="no-underline">{h.day}</abbr>
                {isToday && <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-content/70">{todayLabel}</span>}
              </th>
              <td className="hidden w-full py-4 align-middle sm:table-cell">
                {/* Hour gridlines drawn as a repeating gradient: 12 columns for 8–20 Uhr. */}
                <div
                  className="relative h-9"
                  style={{ backgroundImage: "repeating-linear-gradient(to right, rgb(244 248 246 / 0.1) 0 1px, transparent 1px calc(100% / 12))" }}
                >
                  {h.range && (
                    <div
                      data-hours-bar
                      data-anim
                      className={`absolute inset-y-1.5 rounded-sm ${isToday ? "bg-neutral-content" : "bg-neutral-content/35"}`}
                      style={{ left: `${pct(h.range[0])}%`, width: `${pct(h.range[1]) - pct(h.range[0])}%` }}
                    />
                  )}
                </div>
              </td>
              <td className={`whitespace-nowrap py-4 pl-6 text-right align-middle tabular-nums ${h.range ? "" : "text-neutral-content/60"}`}>{h.hours}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
