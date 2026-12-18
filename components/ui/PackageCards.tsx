import NextLink from "next/link";
import { aura } from "./aura";
import Reveal from "./Reveal";
import type { Link } from "@/lib/content";

export type Package = { badge: string; name: string; price?: string; text: string; bullets: string[]; cta: Link; secondary?: Link };

/** Three offer cards; the middle one (template "featured") sits on ink. */
export default function PackageCards({ packages }: { packages: Package[] }) {
  return (
    <Reveal as="ul" stagger={0.1} className="mt-14 grid gap-6 lg:grid-cols-3">
      {packages.map((p, i) => {
        const featured = packages.length === 3 && i === 1;
        return (
          <li key={p.name} className={aura}>
            <div className={`card h-full p-8 ${featured ? "bg-neutral text-neutral-content" : "bg-base-100 text-base-content shadow-sm"}`}>
              <span className={`badge badge-sm font-semibold tracking-wider ${featured ? "badge-primary" : "badge-ghost"}`}>{p.badge}</span>
              <h3 className="mt-5 text-3xl">{p.name}</h3>
              {p.price && <p className="mt-2 text-4xl tabular-nums">{p.price}</p>}
              <p className={`mt-4 leading-relaxed ${featured ? "text-neutral-content/80" : "text-base-content/70"}`}>{p.text}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span aria-hidden className={featured ? "text-neutral-content/70" : "text-primary"}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
                <NextLink href={p.cta.href} className="btn btn-accent rounded-(--radius-button) px-6">
                  {p.cta.label}
                </NextLink>
                {p.secondary && <NextLink href={p.secondary.href} className="link link-hover text-sm">{p.secondary.label}</NextLink>}
              </div>
            </div>
          </li>
        );
      })}
    </Reveal>
  );
}
