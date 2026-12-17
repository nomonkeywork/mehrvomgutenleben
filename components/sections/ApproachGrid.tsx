import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { approach } from "@/lib/content";

export default function ApproachGrid() {
  return (
    <section id="ansatz" className="bg-base-100 py-24 md:py-32" aria-labelledby="approach-title">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="approach-title" eyebrow={approach.eyebrow} title={approach.title} intro={approach.intro} />
        <Reveal as="ul" stagger={0.1} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {approach.items.map((a, i) => (
            <li key={a.title} className="card border border-base-300 bg-base-100">
              <div className="card-body">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="card-title text-lg">{a.title}</h3>
                <p className="text-base-content/70">{a.text}</p>
              </div>
            </li>
          ))}
        </Reveal>
        <a href={approach.link.href} className="link link-primary mt-10 inline-block">{approach.link.label} →</a>
      </div>
    </section>
  );
}
