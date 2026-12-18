import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import QuoteBand from "@/components/ui/QuoteBand";
import ItemGrid from "@/components/ui/ItemGrid";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { getContent } from "@/cms/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("ueber-mich")).meta;
}

// Template "team" page: header with photo, story, principal quote band on ink, team cards, access grid.
export default async function UeberMich() {
  const [{ hero, story, adhs, qualifications, workStyle, languages }, { ctaBand }, images] = await Promise.all([
    getContent("ueber-mich"), getContent("startseite"), getContent("bilder"),
  ]);
  return (
    <main>
      <PageHeader
        {...hero}
        aside={
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            placeholder="blur"
            preload
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-box object-cover"
          />
        }
      />

      <Section labelledBy="story-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <SectionHeading id="story-title" eyebrow={story.eyebrow} title={story.title} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-base-content/75">
            {story.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
      </Section>

      <QuoteBand image={images.portrait} eyebrow={adhs.eyebrow} quote={adhs.quote} name={adhs.name} sub={adhs.sub} facts={adhs.facts} />

      <Section labelledBy="adhs-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <SectionHeading id="adhs-title" title={adhs.title} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-base-content/75">
            {adhs.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
      </Section>

      <Section id="qualifikationen" tone="ground" labelledBy="qualifications-title">
        <SectionHeading id="qualifications-title" eyebrow={qualifications.eyebrow} title={qualifications.title} intro={qualifications.intro} />
        <ItemGrid items={qualifications.items} variant="card" />
      </Section>

      <Section labelledBy="work-title">
        <SectionHeading id="work-title" eyebrow={workStyle.eyebrow} title={workStyle.title} intro={workStyle.intro} />
        <ItemGrid items={workStyle.items} />
        <Reveal className="mt-16 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{languages.eyebrow}</p>
          <p className="mt-3 font-display text-2xl leading-snug text-balance">{languages.text}</p>
        </Reveal>
      </Section>

      <CtaBand ctaBand={ctaBand} image={images.cta} />
    </main>
  );
}
