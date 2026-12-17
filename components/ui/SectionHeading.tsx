import Reveal from "./Reveal";

type Props = { eyebrow: string; title: string; intro?: string; id?: string };

export default function SectionHeading({ eyebrow, title, intro, id }: Props) {
  return (
    <Reveal className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-base-content/70">{intro}</p>}
    </Reveal>
  );
}
