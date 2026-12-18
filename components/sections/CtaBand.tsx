"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import type { ctaBand as CtaBandContent, Img } from "@/lib/content";

export default function CtaBand({ ctaBand, image }: { ctaBand: typeof CtaBandContent; image: Img }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(ref.current, { autoAlpha: 0, scale: 0.98 }, { autoAlpha: 1, scale: 1, duration: 0.8, scrollTrigger: { trigger: ref.current, start: "top 85%" } });
    },
    { scope: ref },
  );

  return (
    <section id="kontakt" className="bg-base-100 px-6 pb-24 md:pb-32" aria-labelledby="cta-title">
      <div ref={ref} data-anim className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-box bg-primary px-6 py-16 text-center text-primary-content md:py-24">
        <Image src={image.src} alt={image.alt} fill placeholder="blur" sizes="(min-width: 1152px) 1152px, 100vw" className="-z-20 object-cover" />
        {/* Strong overlay keeps white text readable on the bright sky. */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-(--color-cta-overlay)" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">{ctaBand.eyebrow}</p>
        <h2 id="cta-title" className="mt-3 text-3xl tracking-tight text-balance md:text-5xl">{ctaBand.title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg opacity-90">{ctaBand.intro}</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {ctaBand.facts.map((f) => (
            <li key={f.label} className="flex items-center gap-2">
              <span aria-hidden>{f.icon}</span>
              {f.label}
            </li>
          ))}
        </ul>
        <a href={ctaBand.cta.href} className="btn btn-accent btn-lg mt-10 rounded-(--radius-button) px-8">
          {ctaBand.cta.label}
        </a>
        <p className="mt-4 text-sm opacity-80">{ctaBand.note}</p>
      </div>
    </section>
  );
}
