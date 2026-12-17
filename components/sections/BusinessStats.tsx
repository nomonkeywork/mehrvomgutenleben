"use client";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { business } from "@/lib/content";

// The template's financing band: 4 figures in a row, divider lines draw in on scroll.
export default function BusinessStats() {
  const ref = useRef<HTMLDListElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const st = { trigger: ref.current, start: "top 80%" };
      gsap.from("[data-line]", { scaleX: 0, transformOrigin: "left", duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: st });
      gsap.from("[data-stat]", { opacity: 0, y: 16, stagger: 0.12, delay: 0.2, scrollTrigger: st });
    },
    { scope: ref },
  );

  return (
    <section id="unternehmen" className="bg-base-200 py-24 md:py-32" aria-labelledby="business-title">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <SectionHeading id="business-title" eyebrow={business.eyebrow} title={business.title} intro={business.intro} />
          <Reveal as="ul" className="space-y-3">
            {business.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden className="text-primary">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </Reveal>
        </div>
        <dl ref={ref} className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {business.stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <div data-line aria-hidden className="h-px bg-primary/40" />
              <dt data-stat className="order-last mt-2 text-sm text-base-content/70">
                {s.label}
                {s.sub && <span className="block">{s.sub}</span>}
              </dt>
              <dd data-stat className="pt-5 text-4xl font-semibold tracking-tight md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        <a href={business.link.href} className="btn btn-primary mt-14 rounded-full px-8">{business.link.label}</a>
      </div>
    </section>
  );
}
