import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { HeroSection } from "@/components/sections/hero-section";
import { IntroSection } from "@/components/sections/intro-section";
import { SubtitleDemo } from "@/components/sections/subtitle-demo";
import { ServicesSection } from "@/components/sections/services-section";
import { ProcessSection } from "@/components/sections/process-section";
import SelectedWorkSection from "@/components/sections/selected-work-section";
import ComicsSection from "@/components/sections/comics-section";
import ExperienceSection from "@/components/sections/experience-section";

export default function HomePage() {
  
  return (
    <>
      <SiteHeader />
      <main id="home" className="flex-1">
        <HeroSection />
        <IntroSection />
        <SubtitleDemo />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <SelectedWorkSection />
        <ComicsSection />
        <ExperienceSection />
        
      </main>
    </>
  );
}