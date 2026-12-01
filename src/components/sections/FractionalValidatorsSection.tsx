import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";

const VALIDATOR_FEATURES = [
  {
    index: "01",
    title: "Zero CLI or Server Setup",
    description:
      "Traditional Layer-1 validators demand 24/7 uptime monitoring and heavy capital. Fractional nodes remove hardware and command-line barriers.",
  },
  {
    index: "02",
    title: "Transparent On-Chain Ownership",
    description:
      "Every fractional node stake and token transfer is recorded on-chain and publicly auditable in real time through MST Scan.",
  },
  {
    index: "03",
    title: "Daily Block Rewards & Fellowship",
    description:
      "Participants earn a direct share of daily validation rewards while builders can join the MST Validator Fellowship via Masterstroke Academy.",
  },
];

export function FractionalValidatorsSection() {
  return (
    <section className="w-full bg-[#000000] border-b border-[#262626] py-20 lg:py-[126px]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Callout */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Chip className="w-fit">Validators</Chip>
            <h2 className="type-headline-md text-[#FFFFFF]">
              Validator Ownership Without Infrastructure Barriers.
            </h2>
            <p className="type-body-lg text-[#C6CCCD]">
              MST Blockchain introduces a fractional validator economy—opening
              network security and consensus rewards to a broader set of
              participants.
            </p>
            <div className="pt-2">
              <Button href="/validators" variant="primary">
                Explore Validator Portal
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </Button>
            </div>
            <div className="mt-4 relative aspect-[16/9] w-full border border-[#374151] rounded-[4px] overflow-hidden">
              <img
                src="/images/section-validators.jpg"
                alt="MST Validator Network Infrastructure"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#131314]/80 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {VALIDATOR_FEATURES.map((item) => (
              <Card key={item.index} surface="neutral" className="p-8">
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  <span className="type-headline-sm text-[#E22B35] font-black shrink-0">
                    {item.index}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="type-headline-sm text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="type-body-md text-[#C6CCCD]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
