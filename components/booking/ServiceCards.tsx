import NextLink from "next/link";
import { aura } from "@/components/ui/aura";
import Reveal from "@/components/ui/Reveal";
import { getSchedule } from "@/cms/content";
import type { Service } from "@/lib/schedule";
import type { Link } from "@/lib/content";

const bookHref = (s: Service) => `/termin-buchen?service=${s.id}#buchen`;
// Wix wording: paid single sessions say "Buchen", free/request-only ones "Buchung anfragen".
const ctaLabel = (s: Service) => (s.price ? "Buchen" : "Buchung anfragen");

/** Booking cards from the Wix booking page: title, short text, duration, price, CTA. */
export default async function ServiceCards({ group, ids, pricesLink }: { group: Service["group"]; ids?: string[]; pricesLink?: Link }) {
  const { services } = await getSchedule();
  const list = services.filter((s) => s.group === group && (!ids || ids.includes(s.id)));
  return (
    <Reveal as="ul" stagger={0.1} className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.id} className={aura}>
          <div className="card h-full border border-base-300 bg-base-100 p-8 text-base-content">
            {/* 7+ letters after the break gives "Kennenlern-gespräch", not "Kennenlernge-spräch"; ! beats the mobile heading rule in globals.css. */}
            <h3 className="text-3xl leading-tight hyphens-auto [hyphenate-limit-chars:14_6_7]!">{s.title}</h3>
            <p className="mt-4 text-base-content/75">{s.text}</p>
            <dl className="mt-6 space-y-2 border-t border-base-300 pt-6">
              <div className="flex justify-between gap-4"><dt className="text-base-content/60">Dauer</dt><dd className="tabular-nums">{s.duration}</dd></div>
              {s.price && <div className="flex justify-between gap-4"><dt className="text-base-content/60">Preis</dt><dd className="text-lg tabular-nums">{s.price}</dd></div>}
            </dl>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
              <NextLink href={bookHref(s)} className="btn btn-accent rounded-(--radius-button) px-6">{ctaLabel(s)}</NextLink>
              {pricesLink && s.price && <NextLink href={pricesLink.href} className="link link-hover text-sm">{pricesLink.label}</NextLink>}
            </div>
          </div>
        </li>
      ))}
    </Reveal>
  );
}
