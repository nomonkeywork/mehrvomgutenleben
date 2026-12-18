import type { ReactNode } from "react";
import NextLink from "next/link";
import Reveal from "./Reveal";
import type { Link } from "@/lib/content";

type Props = { eyebrow: string; title: string; lede?: string; actions?: Link[]; aside?: ReactNode };

/** Template page header: large serif h1 on the sage ground, optional aside (prices, glance list, photo). */
export default function PageHeader({ eyebrow, title, lede, actions = [], aside }: Props) {
  return (
    <section className="bg-base-200 pb-20 pt-32 md:pb-28 md:pt-40" aria-labelledby="page-title">
      <div className="mx-auto grid max-w-6xl items-end gap-12 px-6 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h1 id="page-title" className="mt-5 text-5xl leading-[1.04] tracking-tight text-balance md:text-6xl">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/75 md:text-xl">{lede}</p>}
          {actions.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {actions.map((a, i) => (
                <NextLink key={a.href} href={a.href} className={`btn rounded-(--radius-button) px-7 ${i === 0 ? "btn-accent" : "btn-ghost border-base-content/20 hover:border-secondary hover:bg-secondary"}`}>
                  {a.label}
                </NextLink>
              ))}
            </div>
          )}
        </Reveal>
        {aside && <Reveal>{aside}</Reveal>}
      </div>
    </section>
  );
}
