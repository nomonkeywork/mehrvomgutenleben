import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import GlanceList from "@/components/ui/GlanceList";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ItemGrid from "@/components/ui/ItemGrid";
import NumberedList from "@/components/ui/NumberedList";
import PriceTable from "@/components/ui/PriceTable";
import Faq from "@/components/ui/Faq";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { getContent } from "@/cms/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("online-therapie")).meta;
}

export default async function OnlineTherapiePage() {
  const [{ header, features, hilfe, angebot, kosten, pakete, vorteile, start, faq }, { ctaBand }, images] = await Promise.all([
    getContent("online-therapie"), getContent("startseite"), getContent("bilder"),
  ]);
  return (
    <main>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        lede={header.lede}
        actions={header.actions}
        aside={<GlanceList title={header.glance.title} rows={header.glance.rows} />}
      />

      {/* Short facts strip under the header; a dl keeps the heading outline h1 → h2. */}
      <div className="bg-base-100 py-16 md:py-20">
        <Reveal as="dl" className="mx-auto grid max-w-6xl gap-x-8 gap-y-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="border-t border-base-300 pt-6">
              <dt className="font-display text-2xl leading-snug">
                <span aria-hidden className="mr-2 text-primary">{f.icon}</span>
                {f.title}
              </dt>
              <dd className="mt-3 leading-relaxed text-base-content/70">{f.text}</dd>
            </div>
          ))}
        </Reveal>
      </div>

      <Section tone="ground" labelledBy="hilfe-title">
        <SectionHeading id="hilfe-title" eyebrow={hilfe.eyebrow} title={hilfe.title} intro={hilfe.intro} />
        <ItemGrid items={hilfe.items} variant="card" />
      </Section>

      <Section labelledBy="angebot-title">
        <SectionHeading id="angebot-title" eyebrow={angebot.eyebrow} title={angebot.title} intro={angebot.intro} />
        <Reveal as="ul" stagger={0.1} className="mt-14 grid gap-12 md:grid-cols-2">
          {angebot.items.map((a) => (
            <li key={a.title} className="flex flex-col">
              <Image
                src={a.image.src}
                alt={a.image.alt}
                placeholder="blur"
                sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                className="aspect-[4/3] w-full rounded-box object-cover"
              />
              <h3 className="mt-8 text-3xl leading-snug">{a.title}</h3>
              <p className="mt-4 flex-1 leading-relaxed text-base-content/70">{a.text}</p>
              <NextLink href={a.link.href} className="btn btn-accent mt-6 self-start rounded-(--radius-button) px-7">
                {a.link.label}
              </NextLink>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section id="kosten" tone="ground" labelledBy="kosten-title">
        <SectionHeading id="kosten-title" eyebrow={kosten.eyebrow} title={kosten.title} intro={kosten.intro} />
        <PriceTable rows={kosten.rows} caption={kosten.title} />

        <div className="mt-24 md:mt-32">
          <SectionHeading id="pakete-title" eyebrow={pakete.eyebrow} title={pakete.title} intro={pakete.intro} />
          {pakete.groups.map((g) => (
            <div key={g.id} className="mt-16">
              <h3 id={g.id} className="scroll-mt-20 text-2xl text-primary">{g.title}</h3>
              <PriceTable rows={g.rows} caption={g.title} />
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ink" labelledBy="vorteile-title">
        <div className="grid gap-x-16 lg:grid-cols-[5fr_7fr]">
          <SectionHeading id="vorteile-title" eyebrow={vorteile.eyebrow} title={vorteile.title} intro={vorteile.intro} onInk />
          <ItemGrid items={vorteile.items} cols={2} onInk className="mt-14 lg:mt-0" />
        </div>
      </Section>

      <Section tone="ground" labelledBy="start-title">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[5fr_7fr]">
          <SectionHeading id="start-title" eyebrow={start.eyebrow} title={start.title} intro={start.intro} />
          <NumberedList items={start.steps} />
        </div>
      </Section>

      <Section id="faq" labelledBy="faq-title">
        <div className="grid gap-x-16 lg:grid-cols-[5fr_7fr]">
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
          <Faq items={faq.items} />
        </div>
      </Section>

      <CtaBand ctaBand={ctaBand} image={images.cta} />
    </main>
  );
}
