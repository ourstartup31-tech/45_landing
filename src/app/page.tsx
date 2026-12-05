import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DomainSection } from "@/components/DomainSection";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { IntersectionSection } from "@/components/IntersectionSection";
import { ApproachSection } from "@/components/ApproachSection";
import { EngagementSection } from "@/components/EngagementSection";
import { AboutSection } from "@/components/AboutSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export default function Home() {
  return (
    <AnimationProvider>
      <div className="relative min-h-screen w-full overflow-x-hidden">
        <Navbar />
        <main>
          <HeroSection />
          <DomainSection />
          <SelectedWorkSection />
          <IntersectionSection />
          <ApproachSection />
          <EngagementSection />
          <AboutSection />
          <FaqSection />
          <ContactSection />
        </main>
        <Footer />
        <InteractiveModals />
      </div>
    </AnimationProvider>
  );
}
