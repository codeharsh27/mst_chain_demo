import React from "react";
import {
  Building2,
  QrCode,
  Truck,
  Shield,
  Ticket,
  ArrowLeftRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";

const USE_CASES = [
  {
    tag: "RWA",
    title: "Real Estate Tokenization",
    description:
      "Fractionalize property ownership and automate compliant asset transfers on a high-speed EVM ledger.",
    icon: Building2,
  },
  {
    tag: "Verification",
    title: "On-Chain Certificates",
    description:
      "Issue tamper-proof academic degrees and professional licenses with instant QR verification under 2 seconds.",
    icon: QrCode,
  },
  {
    tag: "Logistics",
    title: "Supply Chain Transparency",
    description:
      "Track provenance, custody handoffs, and batch authenticity across global enterprise supply networks.",
    icon: Truck,
  },
  {
    tag: "FinTech",
    title: "Insurance Automation",
    description:
      "Execute deterministic claims workflows and policy settlements with verifiable on-chain audit trails.",
    icon: Shield,
  },
  {
    tag: "Retail & Events",
    title: "NFT Event Ticketing",
    description:
      "Eliminate counterfeit ticketing and enable programmable secondary-market royalties at low gas cost.",
    icon: Ticket,
  },
  {
    tag: "DeFi",
    title: "FortunaX Settlement",
    description:
      "Non-custodial infrastructure engineered for instant trade settlements and atomic swaps without counterparty risk.",
    icon: ArrowLeftRight,
  },
];

export function EnterpriseGridSection() {
  return (
    <section className="w-full bg-[#131314] border-b border-[#374151] py-20 lg:py-[126px]">
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="flex flex-col gap-6 max-w-3xl">
            <Chip className="w-fit">Enterprise</Chip>
            <h2 className="type-headline-lg text-[#FFFFFF]">
              Real-World <span className="text-[#E22B35]">Infrastructure.</span>
            </h2>
          </div>
          <Button href="/enterprise" variant="secondary">
            View All Solutions
          </Button>
        </div>

        <div className="relative w-full h-56 lg:h-72 mb-8 border border-[#374151] rounded-[4px] overflow-hidden">
          <img
            src="/images/section-enterprise.jpg"
            alt="Enterprise Infrastructure Architecture"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#131314]/85 via-[#131314]/40 to-transparent"
          />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <span className="type-label-sm uppercase tracking-wider text-[#c6cccd]">
              Institutional Grade · Production Ready
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                surface="surface"
                className="p-8 flex flex-col justify-between gap-8 hover:border-[#E22B35] transition-colors"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span className="type-label-sm uppercase tracking-wider text-[#E22B35]">
                      {item.tag}
                    </span>
                    <Icon className="w-5 h-5 text-[#C6CCCD]" strokeWidth={1.5} />
                  </div>
                  <h3 className="type-headline-sm text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="type-body-md text-[#C6CCCD]">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#374151]">
                  <Button href="/enterprise" variant="link">
                    Explore Use Case →
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
