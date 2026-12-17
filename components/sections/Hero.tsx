"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { hero, site, images } from "@/lib/content";
import NextSlotsPicker from "@/components/booking/NextSlotsPicker";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.timeline()
        .fromTo("[data-hero=eyebrow]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
        .fromTo("[data-hero=headline]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 }, "-=0.15")
        .fromTo("[data-hero=sub]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.45")
        .fromTo("[data-hero=cta]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.35")
        .fromTo("[data-hero=image]", { autoAlpha: 0, scale: 1.03 }, { autoAlpha: 1, scale: 1, duration: 1.1 }, 0.1)
        .fromTo("[data-hero=picker]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.6);
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="flex min-h-[calc(100svh-4rem)] items-center bg-base-100" aria-labelledby="hero-title">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-[1.25fr_1fr] md:py-24">
        <div>
          <p data-hero="eyebrow" data-anim className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" data-hero="headline" data-anim className="mt-6 text-5xl leading-[1.05] tracking-tight text-balance lg:text-7xl">
            {hero.headline}
          </h1>
          <p data-hero="sub" data-anim className="mt-6 text-2xl text-base-content/70 md:text-3xl">{hero.sub}</p>
          <div data-hero="cta" data-anim className="mt-12 flex flex-wrap items-center gap-4">
            <a href={hero.cta.href} className="btn btn-primary w-full rounded-full px-8 sm:btn-lg sm:w-auto">{hero.cta.label}</a>
            <a href={hero.secondary.href} className="btn btn-ghost w-full rounded-full sm:btn-lg sm:w-auto">{hero.secondary.label}</a>
        </div>
        <p className="mt-4 text-sm text-base-content/50">{site.ctaNote.replace("*", "")}</p>
        </div>
        <div className="relative">
        <div data-hero="image" data-anim className="relative aspect-[4/5] max-h-[75svh] w-full overflow-hidden rounded-box md:aspect-[602/868]">
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
        {/* Template: booking widget overlaps the photo's lower left edge on wide screens. */}
        <div data-hero="picker" data-anim className="relative z-10 mt-4 lg:absolute lg:-bottom-10 lg:-left-16 lg:mt-0 lg:w-[25rem]">
          <NextSlotsPicker />
        </div>
        </div>
      </div>
    </section>
  );
}
