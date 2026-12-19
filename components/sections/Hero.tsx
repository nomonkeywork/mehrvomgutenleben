"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import type { hero as Hero_, site as Site, Img } from "@/lib/content";
import type { picker as Picker } from "@/lib/content/termin-buchen";
import type { Block, Hours } from "@/lib/schedule";
import NextSlotsPicker from "@/components/booking/NextSlotsPicker";

export default function Hero({ hero, site, image, picker, hours, blocks }: { hero: typeof Hero_; site: typeof Site; image: Img; picker: typeof Picker; hours: Hours; blocks: Block[] }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.timeline()
        .fromTo("[data-hero=eyebrow]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
        .fromTo("[data-hero=headline]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 }, "-=0.15")
        .fromTo("[data-hero=sub]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.45")
        .fromTo("[data-hero=cta]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.35")
        .fromTo("[data-hero=image]", { autoAlpha: 0, scale: 1.03 }, { autoAlpha: 1, scale: 1, duration: 1.1 }, 0)
        .fromTo("[data-hero=picker]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.6);
    },
    { scope: ref },
  );

  return (
    // Template Team-page lead: full-bleed photo, copy over its empty left side. Below lg the photo stacks on top.
    // On lg the photo is at most one screen tall so the whole figure (feet in the sand) shows on load.
    <section ref={ref} className="relative overflow-hidden bg-base-100" aria-labelledby="hero-title">
      <div data-hero="image" data-anim className="relative aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-x-0 lg:top-0 lg:aspect-auto lg:h-[min(100%,100svh)]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[85%_center] sm:object-[80%_center] lg:object-[80%_85%]"
        />
        {/* Softens the sand behind the copy so body text keeps its contrast. */}
        <div aria-hidden className="absolute inset-0 hidden bg-linear-to-r from-base-100/75 via-base-100/30 to-transparent lg:block" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-6 py-14 lg:min-h-svh lg:pb-12 lg:pt-36">
        <div className="max-w-[36rem]">
          <p data-hero="eyebrow" data-anim className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" data-hero="headline" data-anim className="mt-6 text-5xl leading-[1.05] tracking-tight text-balance xl:text-7xl lg:text-6xl">
            {hero.headline}
          </h1>
          <p data-hero="sub" data-anim className="mt-5 text-2xl text-base-content/80 md:text-3xl">{hero.sub}</p>
          <div data-hero="cta" data-anim className="mt-10 flex flex-wrap items-center gap-4 lg:w-max lg:flex-nowrap">
            <a href={hero.cta.href} className="btn btn-accent h-auto min-h-(--size) w-full rounded-(--radius-button) px-8 py-2 sm:btn-lg sm:w-auto">{hero.cta.label}</a>
            <a href={hero.secondary.href} className="btn btn-ghost w-full rounded-(--radius-button) border-base-content/20 hover:border-secondary hover:bg-secondary sm:btn-lg sm:w-auto">{hero.secondary.label}</a>
          </div>
          {site.ctaNote ? <p className="mt-4 text-sm text-base-content/70">{site.ctaNote.replace("*", "")}</p> : null}
        </div>
        <div data-hero="picker" data-anim className="mt-10 w-full max-w-[25rem]">
          <NextSlotsPicker copy={picker} hours={hours} blocks={blocks} />
        </div>
      </div>
    </section>
  );
}
