import Image from "next/image";
import { aura } from "@/components/ui/aura";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/cms/content";

export default async function Testimonials() {
  const [{ testimonials }, images] = await Promise.all([getContent("startseite"), getContent("bilder")]);
  return (
    <section className="bg-base-100 py-24 md:py-32" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <div className="mt-14 grid items-center gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <Image
              src={images.testimonials.src}
              alt={images.testimonials.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full rounded-box object-cover"
            />
          </Reveal>
          <Reveal stagger={0.12} className="grid gap-6">
            {testimonials.items.map((t) => (
              <div key={t.name} className={aura}>
                <figure className="card h-full bg-base-200 text-base-content">
                  <div className="card-body gap-6">
                    <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
                    <figcaption className="text-sm font-medium text-base-content/70">— {t.name}</figcaption>
                  </div>
                </figure>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
