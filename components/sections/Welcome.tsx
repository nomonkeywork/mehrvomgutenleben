import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/cms/content";

export default async function Welcome() {
  const [{ welcome }, images, { site }] = await Promise.all([getContent("startseite"), getContent("bilder"), getContent("website")]);
  return (
    <section id="ueber-mich" className="bg-base-100 pb-24 pt-12 md:pb-32" aria-labelledby="welcome-title">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
        <Reveal>
          <Image
            src={images.portrait.src}
            alt={images.portrait.alt}
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3] w-full rounded-box object-cover"
          />
        </Reveal>
        <div>
          <SectionHeading id="welcome-title" eyebrow={welcome.eyebrow} title={welcome.title} intro={welcome.lead} />
          <Reveal className="mt-5 space-y-4 leading-relaxed text-base-content/70">
            {welcome.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <a href={site.cta.href} className="btn btn-accent mt-4 rounded-(--radius-button) px-8">{site.cta.label}</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
