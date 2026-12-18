import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ItemGrid from "@/components/ui/ItemGrid";
import PackageCards from "@/components/ui/PackageCards";
import Faq from "@/components/ui/Faq";
import CtaBand from "@/components/sections/CtaBand";
import { getContent } from "@/cms/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("verhaltenstherapie")).meta;
}

export default async function VerhaltenstherapiePage() {
  const [{ header, methoden, hilfe, pakete, faq }, { ctaBand }, images] = await Promise.all([
    getContent("verhaltenstherapie"), getContent("startseite"), getContent("bilder"),
  ]);
  return (
    <main>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        lede={header.lede}
        actions={header.actions}
        aside={
          <Image
            src={images.approach.src}
            alt={images.approach.alt}
            placeholder="blur"
            preload
            sizes="(min-width: 1152px) 440px, (min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-box object-cover"
          />
        }
      />

      <Section labelledBy="methoden-title">
        <SectionHeading id="methoden-title" eyebrow={methoden.eyebrow} title={methoden.title} intro={methoden.intro} />
        <ItemGrid items={methoden.items} />
      </Section>

      <Section tone="ink" labelledBy="hilfe-title">
        <div className="grid gap-x-16 lg:grid-cols-[5fr_7fr]">
          <SectionHeading id="hilfe-title" eyebrow={hilfe.eyebrow} title={hilfe.title} intro={hilfe.intro} onInk />
          <ItemGrid items={hilfe.items} cols={2} onInk className="mt-14 lg:mt-0" />
        </div>
      </Section>

      <Section id="pakete" tone="ground" labelledBy="pakete-title">
        <SectionHeading id="pakete-title" eyebrow={pakete.eyebrow} title={pakete.title} intro={pakete.intro} />
        <PackageCards packages={pakete.items} />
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
