import Reveal from "./Reveal";

export type GridItem = { title: string; text: string; meta?: string };

const colClasses = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

type Props = { items: GridItem[]; cols?: keyof typeof colClasses; variant?: "card" | "rule"; onInk?: boolean; className?: string };

/** Cards (rounded, paper) or the template's "Access" style: hairline on top, serif title, text. */
export default function ItemGrid({ items, cols = 3, variant = "rule", onInk, className = "mt-14" }: Props) {
  const muted = onInk ? "text-neutral-content/75" : "text-base-content/70";
  return (
    <Reveal as="ul" stagger={0.08} className={`grid gap-x-8 gap-y-10 ${colClasses[cols]} ${className}`}>
      {items.map((it) => {
        const body = (
          <>
            {it.meta && <p className={`text-xs font-semibold uppercase tracking-[0.15em] ${onInk ? "text-neutral-content/60" : "text-primary"}`}>{it.meta}</p>}
            <h3 className={`text-2xl leading-snug ${it.meta ? "mt-2" : ""}`}>{it.title}</h3>
            <p className={`mt-3 leading-relaxed ${muted}`}>{it.text}</p>
          </>
        );
        return variant === "card" ? (
          // DaisyUI aura: spinning ring + glow in currentColor; transparent until hover, then the logo teal hue (deeper so it reads on light grounds).
          <li key={it.title} className="aura block text-transparent transition-colors duration-500 [--aura-padding:3px] hover:text-[oklch(68%_0.12_171)]">
            <div className="card h-full bg-base-100 p-7 text-base-content shadow-sm">{body}</div>
          </li>
        ) : (
          <li key={it.title} className={`border-t pt-6 ${onInk ? "border-neutral-content/30" : "border-base-300"}`}>
            {body}
          </li>
        );
      })}
    </Reveal>
  );
}
