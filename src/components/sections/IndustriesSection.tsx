"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type IndustryRow = {
  num: string;
  label: string;
  headline: string;
  description: string;
  href: string;
  nodes: [string, string, string];
  statusTag: string;
  subLabels: [string, string, string];
  alignTextLeft: boolean;
};

const INDUSTRY_ROWS: IndustryRow[] = [
  {
    num: "01",
    label: "Institutions",
    headline: "Tokenized assets with clear, auditable ownership",
    description:
      "Issue compliant real-world assets, fractional property shares, and institutional instruments on a PoSA network with deterministic finality and transparent on-chain settlement.",
    href: "/enterprise",
    nodes: ["RWA", "CUSTODY", "MST SCAN"],
    statusTag: "On-Chain Audit",
    subLabels: ["Asset Registry", "Fractional Share", "Live Settlement"],
    alignTextLeft: true,
  },
  {
    num: "02",
    label: "Enterprise",
    headline: "Production rails that integrate with existing systems",
    description:
      "Connect supply chains, automate insurance claims, and anchor existing application logic on-chain via WASMify without rebuilding core enterprise software.",
    href: "/enterprise",
    nodes: ["ERP", "WASMIFY", "EVM L1"],
    statusTag: "Zero Rebuild",
    subLabels: ["Solidity / Hardhat", "WASM Anchor", "Supply Chain"],
    alignTextLeft: false,
  },
  {
    num: "03",
    label: "Fintech & AI",
    headline: "Payments and agentic settlement in three seconds",
    description:
      "Power non-custodial atomic swaps with FortunaX, merchant settlement with ChainPay, and ~0.001 MSTC micro-transactions at 4,000+ TPS.",
    href: "/developers",
    nodes: ["3.0s", "0.001", "FORTUNAX"],
    statusTag: "Fast Finality",
    subLabels: ["Block Time", "MSTC Gas", "Atomic Swap"],
    alignTextLeft: true,
  },
  {
    num: "04",
    label: "Government & Public Sector",
    headline: "Certificates and public records anyone can verify",
    description:
      "Issue tamper-proof academic degrees, licenses, and civic registries that citizens and institutions can verify via QR code in under two seconds.",
    href: "/enterprise",
    nodes: ["ISSUER", "POSA", "QR < 2s"],
    statusTag: "Tamper-Proof",
    subLabels: ["Digital Degree", "Validator Proof", "Instant Verify"],
    alignTextLeft: false,
  },
];

function IsometricWireframeDiagram({
  nodes,
  statusTag,
  subLabels,
}: {
  nodes: [string, string, string];
  statusTag: string;
  subLabels: [string, string, string];
}) {
  return (
    <div className="relative w-full h-full min-h-[320px] flex items-center justify-center p-8 overflow-hidden select-none">
      {/* Subtle Blueprint Crosshair Axes */}
      <div
        aria-hidden="true"
        className="absolute inset-x-10 top-1/2 h-[1px] bg-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-8 left-1/2 w-[1px] bg-white/10"
      />

      {/* Top Status Tag */}
      <div className="absolute top-7 left-1/2 -translate-x-1/2 border border-[#374151] bg-[#0B0C0E] px-2.5 py-1 text-[10px] font-mono tracking-wider text-[#c6cccd]">
        {statusTag}
      </div>

      {/* Isometric 3-Cube Network SVG */}
      <svg
        viewBox="0 0 380 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[360px] h-auto relative z-10"
        aria-hidden="true"
      >
        <line
          x1="95"
          y1="145"
          x2="285"
          y2="68"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="95"
          y1="175"
          x2="275"
          y2="200"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="190"
          y1="138"
          x2="275"
          y2="200"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="285"
          y1="100"
          x2="285"
          y2="185"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Signal Red Connector Nodes */}
        <circle cx="142" cy="126" r="4" fill="#e22b35" />
        <circle cx="238" cy="87" r="4" fill="#e22b35" />

        {/* Cube 1 (Left) */}
        <g transform="translate(55, 112)">
          <polygon
            points="40,0 80,18 40,36 0,18"
            fill="rgba(255,255,255,0.10)"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
          />
          <polygon
            points="0,18 40,36 40,74 0,56"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <polygon
            points="40,36 80,18 80,56 40,74"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <text
            x="40"
            y="52"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="600"
          >
            {nodes[0]}
          </text>
        </g>

        {/* Cube 2 (Center) */}
        <g transform="translate(150, 74)">
          <polygon
            points="40,0 80,18 40,36 0,18"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
          />
          <polygon
            points="0,18 40,36 40,74 0,56"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <polygon
            points="40,36 80,18 80,56 40,74"
            fill="rgba(255,255,255,0.09)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <text
            x="40"
            y="52"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="600"
          >
            {nodes[1]}
          </text>
        </g>

        {/* Cube 3 (Right) */}
        <g transform="translate(245, 36)">
          <polygon
            points="40,0 80,18 40,36 0,18"
            fill="rgba(255,255,255,0.10)"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
          />
          <polygon
            points="0,18 40,36 40,74 0,56"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <polygon
            points="40,36 80,18 80,56 40,74"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          <text
            x="40"
            y="52"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="600"
          >
            {nodes[2]}
          </text>
        </g>
      </svg>

      {/* Bottom-Right Framed Sub-Labels Stack */}
      <div className="absolute bottom-5 right-6 border border-[#374151] bg-[#0B0C0E] px-3 py-2 flex flex-col gap-1.5">
        {subLabels.map((lbl) => (
          <span
            key={lbl}
            className="px-2 py-0.5 bg-[#F5F5F5] text-[#131314] text-[10px] font-mono font-semibold text-center"
          >
            {lbl}
          </span>
        ))}
      </div>
    </div>
  );
}

export function IndustriesSection() {
  return (
    <section
      aria-label="Technology Across Industries"
      className="relative w-full bg-[#000000] border-b border-[#262626] overflow-x-clip"
    >
      {/* Part 1: Complete Black Centered Editorial Header */}
      <div className="w-full py-24 lg:py-32 px-6 border-b border-white/10 flex flex-col items-center text-center bg-[#000000]">
        <span className="inline-block border border-[#374151] px-3 py-1 text-[11px] font-mono tracking-wider text-[#c6cccd]">
          Across Industries
        </span>

        <h2 className="mt-7 text-[36px] sm:text-[52px] lg:text-[64px] font-black leading-[1.06] tracking-[-0.025em] max-w-3xl">
          <span className="text-[#ffffff]">Technology put to work, </span>
          <span className="text-[#e22b35]">across industries.</span>
        </h2>

        <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.6] text-[#9AA3A6] max-w-2xl">
          Payments that settle in three seconds, certificates anyone can
          verify, and real-world assets with clear ownership—on a network built
          to stay fast, affordable, and simple as you grow.
        </p>
      </div>

      {/* Part 2: Smooth Sticky Stacking Industry Cards */}
      <div className="editorial-container py-16 lg:py-24">
        <div className="flex flex-col gap-10 lg:gap-16 pb-16">
          {INDUSTRY_ROWS.map((row, idx) => {
            const topOffset = 84 + idx * 18;

            const textCell = (
              <div className="p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-10 min-h-[380px]">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#9AA3A6]">
                    <span>→</span>
                    <span className="border border-[#374151] px-2 py-0.5 text-[#ffffff]">
                      {row.num}
                    </span>
                    <span className="ml-2 uppercase tracking-wider text-[#e22b35]">
                      {row.label}
                    </span>
                  </div>

                  <h3 className="text-[28px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#ffffff] max-w-[460px]">
                    {row.headline}
                  </h3>
                </div>

                <div className="flex flex-col gap-5 pt-6 border-t border-white/10 max-w-[460px]">
                  <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#c6cccd]">
                    {row.description}
                  </p>

                  <Link
                    href={row.href}
                    className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-wider text-[#ffffff] hover:text-[#e22b35] transition-colors w-fit"
                  >
                    <span>Explore {row.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );

            const diagramCell = (
              <div className="min-h-[360px] flex items-center justify-center bg-[#0B0C0E]">
                <IsometricWireframeDiagram
                  nodes={row.nodes}
                  statusTag={row.statusTag}
                  subLabels={row.subLabels}
                />
              </div>
            );

            return (
              <div
                key={row.num}
                className="lg:sticky transition-transform duration-300 ease-out"
                style={{
                  top: `${topOffset}px`,
                  zIndex: (idx + 1) * 10,
                }}
              >
                <div className="bg-[#121316] border border-[#2A2D35] rounded-[12px] overflow-hidden shadow-[0_-18px_48px_rgba(0,0,0,0.88)]">
                  <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#2A2D35]">
                    {row.alignTextLeft ? (
                      <>
                        {textCell}
                        {diagramCell}
                      </>
                    ) : (
                      <>
                        <div className="order-2 lg:order-1">{diagramCell}</div>
                        <div className="order-1 lg:order-2">{textCell}</div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
