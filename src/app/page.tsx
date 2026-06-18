import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Services } from "@/components/Services";
import { WhyBrandora } from "@/components/WhyBrandora";
import { Process } from "@/components/Process";
import { Portfolio } from "@/components/Portfolio";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { AuditForm } from "@/components/AuditForm";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { StickyBar } from "@/components/StickyBar";
import { CustomCursor } from "@/components/CustomCursor";

export default function HomePage() {
  return (
    <div className="font-sans bg-[#0C0C0C] text-[#F0EDE6] overflow-x-hidden">
      <CustomCursor />
      <Navigation />
      <Hero />
      <Marquee />
      <Services />
      <WhyBrandora />
      <Process />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <FAQ />
      <AuditForm />
      <FinalCTA />
      <Footer />
      <StickyBar />
    </div>
  );
}
