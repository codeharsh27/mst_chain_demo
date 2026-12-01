import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";

const STEPS = [
  {
    step: "01",
    title: "Select a Fractional Validator Allocation",
    detail:
      "Participate in PoSA consensus without dedicated server hardware, 24/7 DevOps monitoring, or heavy minimum capital lockups.",
  },
  {
    step: "02",
    title: "Verify Ownership On-Chain",
    detail:
      "Fractional node ownership and token transfers are recorded transparently and auditable on MST Scan.",
  },
  {
    step: "03",
    title: "Receive Daily Validation Rewards",
    detail:
      "Earn a proportional share of block validation rewards while supporting network security and decentralization.",
  },
];

export default function ValidatorsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#131314] text-[#F5F5F5]">
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#374151] py-20 lg:py-[126px]">
          <div className="editorial-container flex flex-col gap-8 max-w-4xl">
            <Chip className="w-fit">Fractional Validators</Chip>
            <h1 className="type-headline-lg text-[#FFFFFF]">
              Secure the Network.{" "}
              <span className="text-[#E22B35]">Zero Server Overhead.</span>
            </h1>
            <p className="type-body-lg text-[#C6CCCD] max-w-2xl">
              MST Blockchain’s Proof of Staked Authority (PoSA) model enables
              fractional validator participation—combining rapid block finality
              with accessible on-chain ownership.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="https://mstscan.com" external variant="primary">
                Audit on MST Scan
                <ArrowUpRight className="w-5 h-5" />
              </Button>
              <Button
                href="https://masterstroke.academy"
                external
                variant="secondary"
              >
                Validator Fellowship
                <ArrowUpRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-[#1A1B1C] py-20 lg:py-[96px]">
          <div className="editorial-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((item) => (
                <Card key={item.step} surface="neutral" className="p-8 flex flex-col gap-4">
                  <span className="type-headline-sm text-[#E22B35] font-black">
                    {item.step}
                  </span>
                  <h2 className="type-headline-sm text-[#FFFFFF]">
                    {item.title}
                  </h2>
                  <p className="type-body-md text-[#C6CCCD]">{item.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
