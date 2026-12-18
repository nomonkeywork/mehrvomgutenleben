import SectionHeading from "@/components/ui/SectionHeading";
import { aura } from "@/components/ui/aura";
import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/cms/content";

export default async function BenefitsGrid() {
  const { benefits, adhs } = await getContent("startseite");
  return (
    <section className="bg-base-200 py-24 md:py-32" aria-labelledby="benefits-title">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="benefits-title" eyebrow={benefits.eyebrow} title={benefits.title} intro={benefits.intro} />
        <Reveal as="ul" stagger={0.1} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.items.map((b) => (
            <li key={b.title} className={aura}>
              <div className="card h-full bg-base-100 shadow-sm text-base-content">
                <div className="card-body">
                  <span aria-hidden className="text-primary">✓</span>
                  <h3 className="card-title text-lg">{b.title}</h3>
                  <p className="text-base-content/70">{b.text}</p>
                </div>
              </div>
            </li>
          ))}
        </Reveal>
        <a href={adhs.link.href} className="link link-primary mt-10 inline-block">{adhs.link.label} →</a>
      </div>
    </section>
  );
}
