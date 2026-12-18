import Welcome from "@/components/sections/Welcome";
import Hero from "@/components/sections/Hero";
import BenefitsGrid from "@/components/sections/BenefitsGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ApproachGrid from "@/components/sections/ApproachGrid";
import BusinessStats from "@/components/sections/BusinessStats";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";
import { getContent, getBookingSchedule } from "@/cms/content";

export default async function Home() {
  const [{ hero, process, business, ctaBand }, { site }, images, { picker }, { hours, blocks }] = await Promise.all([
    getContent("startseite"), getContent("website"), getContent("bilder"), getContent("termin-buchen"), getBookingSchedule(),
  ]);
  return (
    <main>
        <Hero hero={hero} site={site} image={images.lead} picker={picker} hours={hours} blocks={blocks} />
        <Welcome />
        <BenefitsGrid />
        <ServicesGrid />
        <ApproachGrid />
        <ProcessSteps steps={process} image={images.process} />
        <BusinessStats business={business} image={images.business} />
        <Testimonials />
        <CtaBand ctaBand={ctaBand} image={images.cta} />
    </main>
  );
}
