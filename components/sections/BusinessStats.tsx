"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { business as Business, Img } from "@/lib/content";

// The template's financing band: 4 figures in a row, divider lines draw in on scroll.
export default function BusinessStats({ business, image }: { business: typeof Business; image: Img }) {
  const ref = useRef<HTMLDListElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const st = { trigger: ref.current, start: "top 80%" };
      gsap.fromTo("[data-line]", { autoAlpha: 0, scaleX: 0, transformOrigin: "left" }, { autoAlpha: 1, scaleX: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: st });
      gsap.fromTo("[data-stat]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.12, delay: 0.2, scrollTrigger: st });
    },
    { scope: ref },
  );

  return (
    <section id="unternehmen" className="bg-base-200 py-24 md:py-32" aria-labelledby="business-title">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <Image
              src={image.src}
              alt={image.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full rounded-box object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading id="business-title" eyebrow={business.eyebrow} title={business.title} intro={business.intro} />
            <Reveal as="ul" className="mt-8 space-y-3">
              {business.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden className="text-primary">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </Reveal>
            <a href={business.link.href} className="btn btn-accent mt-10 rounded-(--radius-button) px-8">{business.link.label}</a>
          </div>
        </div>
        <dl ref={ref} className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {business.stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <div data-line data-anim aria-hidden className="h-px bg-primary/40" />
              <dt data-stat data-anim className="order-last mt-2 text-sm text-base-content/70">
                {s.label}
                {s.sub && <span className="block">{s.sub}</span>}
              </dt>
              <dd data-stat data-anim className="pt-5 text-4xl font-semibold tracking-tight md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
