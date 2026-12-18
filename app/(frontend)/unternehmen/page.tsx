import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ItemGrid from "@/components/ui/ItemGrid";
import StepsTimeline from "@/components/ui/StepsTimeline";
import PackageCards from "@/components/ui/PackageCards";
import Faq from "@/components/ui/Faq";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { getContent } from "@/cms/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("unternehmen")).meta;
}

function CheckList({ items, className }: { items: string[]; className: string }) {
  return (
    <Reveal as="ul" className={className}>
      {items.map((b) => (
        <li key={b} className="flex gap-3">
          <span aria-hidden className="text-primary">✓</span>
          <span>{b}</span>
        </li>
      ))}
    </Reveal>
  );
}

// Template treatment-detail page; the MHFA course (formerly its own page) starts at #kursangebot.
export default async function Unternehmen() {
  const [
    { hero, challenges, mhfa, audiences, collaboration, course, courseGoal, courseContents, formats, organisation, faq },
    { ctaBand },
    images,
  ] = await Promise.all([getContent("unternehmen"), getContent("startseite"), getContent("bilder")]);
  return (
    <main>
      <PageHeader
        {...hero}
        aside={
          <Image
            src={images.business.src}
            alt={images.business.alt}
            placeholder="blur"
            preload
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-box object-cover"
          />
        }
      />

      <Section labelledBy="challenges-title">
        <SectionHeading id="challenges-title" eyebrow={challenges.eyebrow} title={challenges.title} intro={challenges.intro} />
        {/* ItemGrid "rule" markup plus the "Lösung:" line ItemGrid has no slot for. */}
        <Reveal as="ul" className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {challenges.items.map((c) => (
            <li key={c.title} className="border-t border-base-300 pt-6">
              <h3 className="text-2xl leading-snug">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-base-content/70">{c.text}</p>
              <p className="mt-4 leading-relaxed">
                <span className="font-semibold text-primary">{challenges.solutionLabel}</span> {c.solution}
              </p>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section tone="ground" labelledBy="mhfa-title">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <Image
              src={images.approach.src}
              alt={images.approach.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full rounded-box object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading id="mhfa-title" eyebrow={mhfa.eyebrow} title={mhfa.title} intro={mhfa.intro} />
            <CheckList items={mhfa.bullets} className="mt-8 space-y-3" />
            <NextLink href={mhfa.link.href} className="btn btn-accent mt-10 rounded-(--radius-button) px-8">{mhfa.link.label}</NextLink>
          </div>
        </div>
      </Section>

      <Section labelledBy="audiences-title">
        <SectionHeading id="audiences-title" eyebrow={audiences.eyebrow} title={audiences.title} intro={audiences.intro} />
        <ItemGrid items={audiences.items} />
      </Section>

      <Section tone="ink" labelledBy="collaboration-title">
        <SectionHeading id="collaboration-title" eyebrow={collaboration.eyebrow} title={collaboration.title} intro={collaboration.intro} onInk />
        <StepsTimeline steps={collaboration.steps} />
      </Section>

      <Section id="kursangebot" labelledBy="course-title">
        <div className="grid items-end gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <SectionHeading id="course-title" title={course.title} intro={course.intro} />
            <Reveal className="mt-10 flex flex-wrap items-center gap-3">
              {course.actions.map((a, i) => (
                <NextLink key={a.href} href={a.href} className={`btn rounded-(--radius-button) px-7 ${i === 0 ? "btn-accent" : "btn-ghost border-base-content/20 hover:border-secondary hover:bg-secondary"}`}>
                  {a.label}
                </NextLink>
              ))}
            </Reveal>
          </div>
          <Reveal>
            <Image
              src={images.portrait.src}
              alt={images.portrait.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-box object-cover"
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="ground" labelledBy="goal-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <SectionHeading id="goal-title" eyebrow={courseGoal.eyebrow} title={courseGoal.title} intro={courseGoal.intro} />
          <CheckList items={courseGoal.bullets} className="self-end divide-y divide-base-300 border-y border-base-300 text-lg [&>li]:py-4" />
        </div>
      </Section>

      <Section labelledBy="contents-title">
        <SectionHeading id="contents-title" eyebrow={courseContents.eyebrow} title={courseContents.title} intro={courseContents.intro} />
        <ItemGrid items={courseContents.items} />
      </Section>

      <Section id="formate" tone="ground" labelledBy="formats-title">
        <SectionHeading id="formats-title" eyebrow={formats.eyebrow} title={formats.title} intro={formats.intro} />
        <PackageCards packages={formats.packages} />
      </Section>

      <Section tone="ink" labelledBy="organisation-title">
        <SectionHeading id="organisation-title" eyebrow={organisation.eyebrow} title={organisation.title} intro={organisation.intro} onInk />
        <StepsTimeline steps={organisation.steps} />
      </Section>

      <Section labelledBy="faq-title">
        <div className="grid gap-x-16 lg:grid-cols-[5fr_7fr]">
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
          <Faq items={faq.items} />
        </div>
      </Section>

      <CtaBand ctaBand={ctaBand} image={images.cta} />
    </main>
  );
}
