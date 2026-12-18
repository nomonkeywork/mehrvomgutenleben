import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ItemGrid from "@/components/ui/ItemGrid";
import GlanceList from "@/components/ui/GlanceList";
import ServiceCards from "@/components/booking/ServiceCards";
import HoursChart from "@/components/booking/HoursChart";
import BookingForm from "@/components/booking/BookingForm";
import { getContent, getBookingSchedule } from "@/cms/content";

export async function generateMetadata(): Promise<Metadata> {
  const { page } = await getContent("termin-buchen");
  return { title: page.title, description: page.lede };
}

const singleServices = ["kennenlernen", "erstgespraech", "einzelsitzung"];

export default async function TerminBuchen() {
  const [{ page, booking }, { phone, email }, { services, hours, blocks }] = await Promise.all([
    getContent("termin-buchen"), getContent("website"), getBookingSchedule(),
  ]);
  return (
    <main>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.h1}
        lede={page.lede}
        actions={page.actions}
        aside={
          <GlanceList
            title={page.privat.eyebrow}
            rows={services.filter((s) => singleServices.includes(s.id)).map((s) => ({ label: s.title, value: s.price ?? s.duration }))}
          />
        }
      />

      <Section id="privat" labelledBy="privat-title">
        <SectionHeading id="privat-title" eyebrow={page.privat.eyebrow} title={page.privat.title} intro={page.privat.intro} />
        <ServiceCards group="privat" ids={singleServices} pricesLink={page.privat.pricesLink} />
      </Section>

      <Section id="firmen" tone="ground" labelledBy="firmen-title">
        <SectionHeading id="firmen-title" eyebrow={page.firmen.eyebrow} title={page.firmen.title} intro={page.firmen.intro} />
        <ServiceCards group="unternehmen" />
      </Section>

      <Section id="sprechzeiten" tone="ink" labelledBy="hours-title">
        <div className="grid gap-14 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <div>
            <h2 id="hours-title" className="text-4xl tracking-tight md:text-6xl">{page.hours.title}</h2>
            <p className="mt-5 max-w-xl text-lg text-neutral-content/75">{page.hours.note}</p>
            <div className="mt-12">
              <HoursChart todayLabel={page.hours.today} hours={hours} />
            </div>
          </div>
          {/* Template "Dental emergency" side card, used for the phone line. */}
          <aside className="self-start rounded-box border border-neutral-content/20 bg-neutral-content/5 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-content/70">{page.hours.phoneLabel}</p>
            <a href={phone.href} className="mt-3 block font-display text-3xl tabular-nums">{phone.label}</a>
            <p className="mt-4 leading-relaxed text-neutral-content/75">{page.hours.phoneNote}</p>
          </aside>
        </div>
      </Section>

      <Section id="buchen" labelledBy="book-title">
        <SectionHeading id="book-title" eyebrow={page.book.eyebrow} title={page.book.title} intro={page.book.intro} />
        <BookingForm copy={booking} emailLink={email} phoneLink={phone} services={services} hours={hours} blocks={blocks} />
      </Section>

      <Section tone="ground" labelledBy="start-title">
        <SectionHeading id="start-title" eyebrow={page.start.eyebrow} title={page.start.title} intro={page.start.intro} />
        <ItemGrid items={page.start.steps.map((s, i) => ({ ...s, meta: String(i + 1).padStart(2, "0") }))} cols={3} />
      </Section>
    </main>
  );
}
