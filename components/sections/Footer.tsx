import NextLink from "next/link";
import Image from "next/image";
import logo from "@/public/images/logo-brain.png";
import { getContent, getSchedule } from "@/cms/content";
import { hoursList } from "@/lib/schedule";

export default async function Footer() {
  const [{ footer, site }, { hours }] = await Promise.all([getContent("website"), getSchedule()]);
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl"><Image src={logo} alt="" className="h-9 w-auto" />{site.brand}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-base-content/70">{site.description}</p>
        </div>
        {footer.columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{c.title}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <NextLink href={l.href} className="link link-hover">{l.label}</NextLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Sprechzeiten</p>
          <dl className="mt-4 grid grid-cols-[2rem_1fr] gap-y-1 text-sm">
            {hoursList(hours).map((h) => (
              <div key={h.day} className="contents">
                <dt>{h.day}</dt>
                <dd className={h.range ? "tabular-nums" : "text-base-content/60"}>{h.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-base-300">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-base-content/60">
          <p>{footer.copyright}</p>
          <ul className="flex gap-6">
            {footer.legal.map((l) => (
              <li key={l.label}>
                <NextLink href={l.href} className="link link-hover">{l.label}</NextLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
