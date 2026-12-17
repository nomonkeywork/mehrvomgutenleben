import Image from "next/image";
import Reveal from "./Reveal";
import type { Img } from "@/lib/content";

type Props = { image: Img; eyebrow: string; quote: string; name: string; sub?: string; facts?: { label: string; value: string }[]; id?: string };

/** Template "From the principal dentist": portrait + large serif quote + facts, on ink. */
export default function QuoteBand({ image, eyebrow, quote, name, sub, facts = [], id }: Props) {
  return (
    <section id={id} className="bg-neutral py-24 text-neutral-content md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal>
          <Image src={image.src} alt={image.alt} placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] w-full rounded-box object-cover" />
        </Reveal>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-content/70">{eyebrow}</p>
          <blockquote className="mt-5 font-display text-3xl leading-snug text-balance md:text-4xl">{quote}</blockquote>
          <p className="mt-8 font-semibold">{name}</p>
          {sub && <p className="text-neutral-content/70">{sub}</p>}
          {facts.length > 0 && (
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="border-t border-neutral-content/30 pt-4">
                  <dt className="text-sm text-neutral-content/60">{f.label}</dt>
                  <dd className="mt-1 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </section>
  );
}
