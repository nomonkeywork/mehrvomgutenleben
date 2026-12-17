import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="bg-base-100 py-24 md:py-32" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <Reveal stagger={0.12} className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.items.map((t) => (
            <figure key={t.name} className="card bg-base-200">
              <div className="card-body gap-6">
                <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
                <figcaption className="text-sm font-medium text-base-content/70">— {t.name}</figcaption>
              </div>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
