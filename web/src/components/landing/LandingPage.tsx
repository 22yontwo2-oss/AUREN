"use client";

import { LandingNav } from "@/components/landing/LandingNav";
import { Hero } from "@/components/landing/Hero";
<<<<<<< HEAD
import { CapabilitiesSection } from "@/components/landing/CapabilitiesSection";
=======
import ArchitectureStory from "@/components/landing/ArchitectureStory";
import { CapabilitiesSection } from "@/components/landing/CapabilitiesSection";
import { ProductPreview } from "@/components/landing/ProductPreview";
>>>>>>> origin/feat/base-mainnet-b20-o1
import { TechnologySection } from "@/components/landing/TechnologySection";
import { FinalCta } from "@/components/landing/FinalCta";
import { SiteFooter } from "@/components/landing/SiteFooter";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-obsidian text-primary">
      <LandingNav />
      <main id="main">
        <Hero />
<<<<<<< HEAD
        <CapabilitiesSection />
=======
        <ArchitectureStory />
        <CapabilitiesSection />
        <ProductPreview />
>>>>>>> origin/feat/base-mainnet-b20-o1
        <TechnologySection />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

export default LandingPage;
