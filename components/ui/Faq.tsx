import Reveal from "./Reveal";

/** Native disclosure list (works without JS), template hairline style. */
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Reveal className="mt-12 border-b border-base-300">
      {items.map((it) => (
        <details key={it.q} className="group border-t border-base-300 py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl leading-snug [&::-webkit-details-marker]:hidden">
            {it.q}
            <span aria-hidden className="mt-1 text-2xl leading-none text-primary transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-base-content/75">{it.a}</p>
        </details>
      ))}
    </Reveal>
  );
}
