"use client";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { hero, site } from "@/lib/content";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.timeline()
        .fromTo("[data-hero=eyebrow]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
        .fromTo("[data-hero=headline]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 }, "-=0.15")
        .fromTo("[data-hero=sub]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.45")
        .fromTo("[data-hero=cta]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.35");
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="flex min-h-svh items-center bg-base-100" aria-labelledby="hero-title">
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <p data-hero="eyebrow" data-anim className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {hero.eyebrow}
        </p>
        <h1 id="hero-title" data-hero="headline" data-anim className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-balance md:text-7xl">
          {hero.headline}
        </h1>
        <p data-hero="sub" data-anim className="mt-6 text-2xl text-base-content/70 md:text-3xl">{hero.sub}</p>
        <div data-hero="cta" data-anim className="mt-12 flex flex-wrap items-center gap-4">
          <a href={hero.cta.href} className="btn btn-primary btn-lg rounded-full px-8">{hero.cta.label}</a>
          <a href={hero.secondary.href} className="btn btn-ghost btn-lg rounded-full">{hero.secondary.label}</a>
        </div>
        <p className="mt-4 text-sm text-base-content/50">{site.ctaNote.replace("*", "")}</p>
      </div>
    </section>
  );
}
