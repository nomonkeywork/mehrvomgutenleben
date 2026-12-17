import Reveal from "./Reveal";

export type Step = { title: string; text: string; meta?: string };

const colClasses = { 3: "md:grid-cols-3", 4: "md:grid-cols-4" } as const;

/** Template "Visit by visit": dots on a horizontal line, one column per step. Use inside an ink Section. */
export default function StepsTimeline({ steps }: { steps: Step[] }) {
  const cols = colClasses[steps.length as 3 | 4] ?? "md:grid-cols-4";
  return (
    <div className="relative mt-14">
      <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-neutral-content/30 md:block" />
      <Reveal as="ol" stagger={0.12} className={`relative grid gap-10 ${cols}`}>
        {steps.map((s, i) => (
          <li key={s.title}>
            <span aria-hidden className={`block h-4 w-4 rounded-full border-2 border-neutral-content ${i === steps.length - 1 ? "bg-neutral-content" : "bg-neutral"}`} />
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-content/60">{s.meta ?? `Schritt ${i + 1}`}</p>
            <h3 className="mt-2 text-2xl leading-snug">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-neutral-content/75">{s.text}</p>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
