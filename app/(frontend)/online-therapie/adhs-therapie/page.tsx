import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StepsTimeline from "@/components/ui/StepsTimeline";
import PackageCards from "@/components/ui/PackageCards";
import Faq from "@/components/ui/Faq";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { getContent } from "@/cms/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("adhs-therapie")).meta;
}

export default async function AdhsTherapiePage() {
  const [{ header, verstehen, ablauf, pakete, geschichte, faq }, { hero, ctaBand }, images] = await Promise.all([
    getContent("adhs-therapie"), getContent("startseite"), getContent("bilder"),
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
            src={images.testimonials.src}
            alt={images.testimonials.alt}
            placeholder="blur"
            preload
            sizes="(min-width: 1152px) 440px, (min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-box object-cover"
          />
        }
      />

      <Section labelledBy="verstehen-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <SectionHeading id="verstehen-title" eyebrow={verstehen.eyebrow} title={verstehen.title} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-base-content/75">
            {verstehen.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
      </Section>

      <Section id="ablauf" tone="ink" labelledBy="ablauf-title">
        <SectionHeading id="ablauf-title" eyebrow={ablauf.eyebrow} title={ablauf.title} intro={ablauf.intro} onInk />
        <StepsTimeline steps={ablauf.steps} />
      </Section>

      <Section id="pakete" tone="ground" labelledBy="pakete-title">
        <SectionHeading id="pakete-title" eyebrow={pakete.eyebrow} title={pakete.title} intro={pakete.intro} />
        <PackageCards packages={pakete.items} />
      </Section>

      {/* Personal story on ink, like the template's principal quote band. */}
      <Section tone="ink" labelledBy="geschichte-title">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Reveal>
            <Image
              src={images.portrait.src}
              alt={images.portrait.alt}
              placeholder="blur"
              sizes="(min-width: 1152px) 420px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-box object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading id="geschichte-title" eyebrow={geschichte.eyebrow} title={geschichte.title} onInk />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-content/75">
              {geschichte.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p className="pt-3">
                <NextLink href={hero.secondary.href} className="btn rounded-(--radius-button) border-0 bg-base-100 px-7 text-base-content hover:bg-base-200">
                  {hero.secondary.label}
                </NextLink>
              </p>
            </Reveal>
          </div>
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
