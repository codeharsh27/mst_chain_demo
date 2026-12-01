import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnerTrustSection } from "@/components/sections/PartnerTrustSection";
import { EnterpriseStackSection } from "@/components/sections/EnterpriseStackSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { NewsCommunitySection } from "@/components/sections/NewsCommunitySection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { FractionalValidatorsSection } from "@/components/sections/FractionalValidatorsSection";
import { EnterpriseGridSection } from "@/components/sections/EnterpriseGridSection";
import { DevHubSection } from "@/components/sections/DevHubSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#131314] text-[#F5F5F5]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PartnerTrustSection />
        <EnterpriseStackSection />
        <IndustriesSection />
        <NewsCommunitySection />
        <ArchitectureSection />
        <FractionalValidatorsSection />
        <EnterpriseGridSection />
        <DevHubSection />
        <ClosingCtaSection />
      </main>
      <Footer />
    </div>
  );
}
