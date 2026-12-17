import Reveal from "./Reveal";

type Props = { eyebrow?: string; title: string; intro?: string; id?: string; onInk?: boolean };

export default function SectionHeading({ eyebrow, title, intro, id, onInk }: Props) {
  return (
    <Reveal className="max-w-2xl">
      {eyebrow && (
        <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${onInk ? "text-neutral-content/70" : "text-primary"}`}>{eyebrow}</p>
      )}
      <h2 id={id} className="mt-3 text-3xl tracking-tight text-balance md:text-5xl">{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${onInk ? "text-neutral-content/75" : "text-base-content/70"}`}>{intro}</p>}
    </Reveal>
  );
}
