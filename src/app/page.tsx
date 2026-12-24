import Image from "next/image";
import { SiteHeader } from "@/components/layout/site-header";
export default function Home() {
  return (
   <>
     <SiteHeader />

      <main id="home" className="min-h-[calc(100vh-76px)] flex-1">
        {/* Portfolio sections will be added here. */}
      </main>
   </>
  );
}
