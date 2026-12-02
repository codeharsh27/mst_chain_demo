"use client";

import React, { useState } from "react";
import { Cpu, Layers, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";

const PILLARS = [
  {
    id: "posa",
    tag: "Consensus",
    title: "Proof of Staked Authority (PoSA)",
    headline: "Rapid Finality with Stake-Backed Governance",
    description:
      "Leveraging a Parlia consensus variant, MST combines the operational speed of Proof of Authority with the decentralized accountability of Delegated Proof of Stakeâ€”delivering predictable low fees and a minimal energy footprint.",
    specs: [
      { label: "Consensus Engine", value: "Parlia PoSA Hybrid" },
      { label: "Throughput Target", value: "4,000+ TPS" },
      { label: "Fee Model", value: "Low, Predictable Gas" },
    ],
    icon: ShieldCheck,
  },
  {
    id: "wasmify",
    tag: "Execution",
    title: "EVM + WASMify Engine",
    headline: "Multi-VM Smart Contract Execution",
    description:
      "Deploy standard Solidity contracts seamlessly across existing Ethereum tooling while unlocking WebAssembly (WASMify) performance for cross-asset token management across real estate, gaming, and commodities.",
    specs: [
      { label: "EVM Compatibility", value: "Full JSON-RPC & Solidity" },
      { label: "Next-Gen Runtime", value: "WASMify Integration" },
      { label: "Asset Support", value: "RWA, Gaming & Commodities" },
    ],
    icon: Cpu,
  },
  {
    id: "saral",
    tag: "Workflow",
    title: "SARAL Deployment Layer",
    headline: "Streamlined Enterprise & dApp Onboarding",
    description:
      "SARAL simplifies smart contract deployment and asset issuance workflows, enabling enterprises and builders to launch verifiable on-chain utilities without complex infrastructure overhead.",
    specs: [
      { label: "Explorer", value: "Blockscout-Powered MST Scan" },
      { label: "Environments", value: "Mainnet & Public Testnet" },
      { label: "Verification", value: "Instant Source Auditing" },
    ],
    icon: Layers,
  },
];

export function ArchitectureSection() {
  const [activeId, setActiveId] = useState(PILLARS[0].id);
  const active = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="architecture"
      className="w-full bg-[#000000] border-b border-[#262626] py-20 lg:py-[126px]"
    >
      <div className="editorial-container">
        <div className="flex flex-col gap-6 mb-14 max-w-4xl">
          <Chip className="w-fit">Core Architecture</Chip>
          <h2 className="type-headline-lg text-[#FFFFFF]">
            Engineered for <span className="text-[#E22B35]">Deterministic</span>{" "}
            Performance.
          </h2>
          <p className="type-body-lg text-[#C6CCCD] max-w-2xl">
            Every layer of MST Blockchain is built to balance enterprise
            reliability, EVM familiarity, and accessible network participation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Tab Selector */}
          <div className="lg:col-span-5 flex flex-col border border-[#374151]">
            {PILLARS.map((pillar) => {
              const isActive = pillar.id === active.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`text-left p-6 border-b last:border-b-0 border-[#374151] transition-colors cursor-pointer flex flex-col gap-2 ${
                    isActive
                      ? "bg-[#1A1B1C] border-l-4 border-l-[#E22B35]"
                      : "bg-[#131314] hover:bg-[#1A1B1C]/50"
                  }`}
                >
                  <span
                    className={`type-label-sm uppercase tracking-wider ${
                      isActive ? "text-[#E22B35]" : "text-[#C6CCCD]"
                    }`}
                  >
                    {pillar.tag}
                  </span>
                  <span className="type-headline-sm text-[#FFFFFF]">
                    {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-7">
            <Card surface="surface" className="h-full p-0 overflow-hidden flex flex-col justify-between">
              <div className="relative h-48 w-full border-b border-[#374151] overflow-hidden">
                <img
                  src="/images/section-architecture.jpg"
                  alt="MST Blockchain Core Architecture"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1B1D] via-[#1A1B1D]/30 to-transparent"
                />
              </div>

              <div className="p-8 lg:p-10 flex flex-col justify-between gap-8 flex-1">
                <div className="flex flex-col gap-6">
                  <div className="w-12 h-12 border border-[#374151] bg-[#131314] flex items-center justify-center text-[#e22b35]">
                    <ActiveIcon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="type-headline-md text-[#ffffff]">
                    {active.headline}
                  </h3>
                  <p className="type-body-lg text-[#c6cccd]">
                    {active.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#374151]">
                  {active.specs.map((spec) => (
                    <div key={spec.label} className="flex flex-col gap-1">
                      <span className="type-label-sm text-[#9AA3A6]">
                        {spec.label}
                      </span>
                      <span className="type-label-lg text-[#ffffff]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
