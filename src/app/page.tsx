import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnerTrustSection } from "@/components/sections/PartnerTrustSection";
import { EnterpriseStackSection } from "@/components/sections/EnterpriseStackSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ResourceHubSection } from "@/components/sections/ResourceHubSection";
import { EcosystemProductsSection } from "@/components/sections/EcosystemProductsSection";
import { EnterpriseGridSection } from "@/components/sections/EnterpriseGridSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PartnerTrustSection />
        <EnterpriseStackSection />
        <IndustriesSection />
        <ResourceHubSection />
        <EcosystemProductsSection />
        <EnterpriseGridSection />
        <ClosingCtaSection />
      </main>
      <Footer />
    </div>
  );
}
