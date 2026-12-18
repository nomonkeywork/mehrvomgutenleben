"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { process, Img } from "@/lib/content";

// Replaces the template's hours table: one row per step, with a bar that fills on scroll.
export default function ProcessSteps({ steps, image }: { steps: typeof process; image: Img }) {
  const ref = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const st = { trigger: ref.current, start: "top 75%" };
      gsap.fromTo("[data-step]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.15, scrollTrigger: st });
      gsap.fromTo("[data-bar]", { autoAlpha: 0, scaleX: 0, transformOrigin: "left" }, { autoAlpha: 1, scaleX: 1, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: st });
    },
    { scope: ref },
  );

  const n = steps.steps.length;
  return (
    <section id="ablauf" className="bg-base-100 py-24 md:py-32" aria-labelledby="process-title">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-end gap-12 md:grid-cols-[7fr_5fr] md:gap-16">
          <SectionHeading id="process-title" eyebrow={steps.eyebrow} title={steps.title} intro={steps.intro} />
          <Reveal>
            <Image
              src={image.src}
              alt={image.alt}
              placeholder="blur"
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-box object-cover object-[center_25%]"
            />
          </Reveal>
        </div>
        <ol ref={ref} className="mt-14 divide-y divide-base-300 border-y border-base-300">
          {steps.steps.map((s, i) => (
            <li key={s.title} data-step data-anim className="grid gap-3 py-6 md:grid-cols-[3rem_14rem_1fr_16rem] md:items-center md:gap-6">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg">{s.title}</h3>
              <p className="text-base-content/70">{s.text}</p>
              <div className="h-2 rounded-full bg-base-200" aria-hidden>
                <div data-bar data-anim className="h-full rounded-full bg-primary" style={{ width: `${((i + 1) / n) * 100}%` }} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
