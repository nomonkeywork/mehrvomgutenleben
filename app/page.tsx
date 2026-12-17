import Navbar from "@/components/sections/Navbar";
import Welcome from "@/components/sections/Welcome";
import Hero from "@/components/sections/Hero";
import BenefitsGrid from "@/components/sections/BenefitsGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ApproachGrid from "@/components/sections/ApproachGrid";
import BusinessStats from "@/components/sections/BusinessStats";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <BenefitsGrid />
        <ServicesGrid />
        <ApproachGrid />
        <ProcessSteps />
        <BusinessStats />
        <Testimonials />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
