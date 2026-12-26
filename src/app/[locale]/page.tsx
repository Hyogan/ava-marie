import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="home" className="flex-1">
        <HeroSection />
      </main>
    </>
  );
}