import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { IntroSection } from "@/components/sections/intro-section";
import { SubtitleDemo } from "@/components/sections/subtitle-demo";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="home" className="flex-1">
        <HeroSection />
        <IntroSection />
        <SubtitleDemo />
      </main>
    </>
  );
}