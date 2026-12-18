import Image from "next/image";
import { aura } from "@/components/ui/aura";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/cms/content";

export default async function ApproachGrid() {
  const [{ approach }, images] = await Promise.all([getContent("startseite"), getContent("bilder")]);
  return (
    <section id="ansatz" className="bg-base-100 py-24 md:py-32" aria-labelledby="approach-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <Image
            src={images.approach.src}
            alt={images.approach.alt}
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-box object-cover lg:aspect-[2/3]"
          />
        </Reveal>
        <div>
          <SectionHeading id="approach-title" eyebrow={approach.eyebrow} title={approach.title} intro={approach.intro} />
          <Reveal as="ul" stagger={0.1} className="mt-12 grid gap-6 sm:grid-cols-2">
            {approach.items.map((a, i) => (
              <li key={a.title} className={aura}>
                <div className="card h-full border border-base-300 bg-base-100 text-base-content">
                  <div className="card-body">
                    <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="card-title text-lg">{a.title}</h3>
                    <p className="text-base-content/70">{a.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </Reveal>
          <a href={approach.link.href} className="link link-primary mt-10 inline-block">{approach.link.label} →</a>
        </div>
      </div>
    </section>
  );
}
