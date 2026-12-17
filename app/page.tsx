import Hero from "@/components/sections/Hero";
import BenefitsGrid from "@/components/sections/BenefitsGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";

export default function Home() {
  return (
    <main>
      <Hero />
      <BenefitsGrid />
      <ProcessSteps />
      {/* Next: ServicesGrid, ApproachGrid, BusinessStats, Testimonials, CtaBand, Footer (copy ready in lib/content.ts) */}
    </main>
  );
}
