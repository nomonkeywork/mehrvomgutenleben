import type { ReactNode } from "react";

const tones = {
  paper: "bg-base-100",
  ground: "bg-base-200",
  ink: "bg-neutral text-neutral-content",
};

type Props = { id?: string; labelledBy?: string; tone?: keyof typeof tones; className?: string; children: ReactNode };

/** Full-width band with the page container; "ink" is the template's dark section. */
export default function Section({ id, labelledBy, tone = "paper", className = "", children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}
