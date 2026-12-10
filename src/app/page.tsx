import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { VetSection } from "@/components/sections/Vet";
import { Services } from "@/components/sections/Services";
import { GroomingHighlight } from "@/components/sections/GroomingHighlight";
import { LiveHours } from "@/components/sections/LiveHours";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { InstagramCta } from "@/components/sections/InstagramCta";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <VetSection />
      <Services showAllLink />
      <GroomingHighlight />
      <LiveHours />
      <HowItWorks />
      <Testimonials />
      <InstagramCta />
      <Faq />
      <Contact />
    </>
  );
}
