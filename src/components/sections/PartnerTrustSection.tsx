"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TRUST_PILLARS = [
  { label: "24/7 Mainnet Support", href: "/enterprise#contact" },
  { label: "Enterprise RWA", href: "/enterprise" },
  { label: "Fractional Validator", href: "/validators" },
  { label: "Low Predictable Gas", href: "/developers" },
];

const METRICS = [
  { value: "4,000+", label: "TPS Throughput", accent: false },
  { value: "100%", label: "EVM Compatible", accent: false },
  { value: "< 2s", label: "QR Verification", accent: true },
];

const OUTER_ARC_LOGOS = [
  { angle: -65, name: "Ethereum EVM", src: "/logos/ethereum-dark.svg" },
  { angle: 0, name: "Chainlink", src: "/logos/chainlink-dark.svg" },
  { angle: 65, name: "WebAssembly", src: "/logos/webassembly-dark.svg" },
  { angle: 135, name: "Cloudflare", src: "/logos/cloudflare-dark.svg" },
  { angle: 215, name: "GitHub", src: "/logos/github-dark.svg" },
];

const MIDDLE_ARC_LOGOS = [
  { angle: -52, name: "Solidity", src: "/logos/solidity-dark.svg" },
  { angle: 20, name: "IPFS", src: "/logos/ipfs-dark.svg" },
  { angle: 110, name: "Docker", src: "/logos/docker-dark.svg" },
  { angle: 210, name: "Rust", src: "/logos/rust-dark.svg" },
];

export function PartnerTrustSection() {
  const [metricIndex, setMetricIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      const timeout = setTimeout(() => {
        setMetricIndex((prev) => (prev + 1) % METRICS.length);
        setVisible(true);
      }, 350);
      return () => clearTimeout(timeout);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const currentMetric = METRICS[metricIndex];

  return (
    <section
      aria-label="Trusted Ecosystem & Partners"
      className="relative w-full border-b border-[#262626] py-16 lg:py-0 lg:min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #111113 0%, #09090A 55%, #050506 100%)",
      }}
    >
      <div className="relative z-10 editorial-container flex flex-col items-center w-full">
        <div className="relative w-full max-w-[920px] flex flex-col items-center">
          {/* Concentric White Arcs Visual Stage with Light Circular Logo Medallions */}
          <div
            aria-hidden="true"
            className="hidden md:block relative w-[920px] h-[410px] overflow-hidden pointer-events-none select-none"
          >
            {/* Concentric White SVG Arcs (Center at 460, 410; Radii 345, 245, 155) */}
            <svg
              viewBox="0 0 920 410"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <path
                d="M 115 410 A 345 345 0 0 1 805 410"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <path
                d="M 215 410 A 245 245 0 0 1 705 410"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <path
                d="M 305 410 A 155 155 0 0 1 615 410"
                stroke="#D4D4D8"
                strokeWidth="1.5"
              />
            </svg>

            {/* Outer Arc Orbiting Light Circular Medallions (R = 345px, CW) */}
            <div
              className="absolute left-1/2 bottom-0 w-0 h-0"
              style={{ animation: "orbit-cw 52s linear infinite" }}
            >
              {OUTER_ARC_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="absolute left-0 top-0"
                  style={{
                    transform: `rotate(${logo.angle}deg) translateY(-345px) rotate(${-logo.angle}deg)`,
                  }}
                >
                  <div
                    className="-translate-x-1/2 -translate-y-1/2"
                    style={{ animation: "orbit-ccw 52s linear infinite" }}
                  >
                    <div
                      title={logo.name}
                      className="w-16 h-16 rounded-full bg-[#F3F4F6] p-3.5 flex items-center justify-center overflow-hidden shadow-sm"
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Middle Arc Orbiting Light Circular Medallions (R = 245px, CCW) */}
            <div
              className="absolute left-1/2 bottom-0 w-0 h-0"
              style={{ animation: "orbit-ccw 40s linear infinite" }}
            >
              {MIDDLE_ARC_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="absolute left-0 top-0"
                  style={{
                    transform: `rotate(${logo.angle}deg) translateY(-245px) rotate(${-logo.angle}deg)`,
                  }}
                >
                  <div
                    className="-translate-x-1/2 -translate-y-1/2"
                    style={{ animation: "orbit-cw 40s linear infinite" }}
                  >
                    <div
                      title={logo.name}
                      className="w-14 h-14 rounded-full bg-[#E5E7EB] p-3 flex items-center justify-center overflow-hidden shadow-sm"
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Single-Metric Crossfade Centerpiece (Inside the Inner Arc) */}
          <div className="md:-mt-28 relative z-10 h-[84px] flex items-center justify-center">
            <div
              className={`flex flex-col items-center gap-1 text-center transition-all duration-300 ease-out ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2"
              }`}
            >
              <span
                className={`text-[44px] sm:text-[52px] font-black tracking-tight leading-none ${
                  currentMetric.accent ? "text-[#e22b35]" : "text-[#ffffff]"
                }`}
              >
                {currentMetric.value}
              </span>
              <span className="text-[13px] font-normal text-[#c6cccd]">
                {currentMetric.label}
              </span>
            </div>
          </div>

          {/* Two-Line Stacked Headline */}
          <h2 className="mt-8 text-center text-[36px] sm:text-[48px] lg:text-[54px] font-black leading-[1.12] tracking-tight">
            <span className="block text-[#ffffff]">Trusted Infrastructure</span>
            <span className="block text-[#e22b35]">
              Enterprise &amp; Partners
            </span>
          </h2>

          {/* Bottom Hairline & 4 Clean Text-Only Links */}
          <div className="mt-8 pt-7 border-t border-[#374151] w-full max-w-3xl flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            {TRUST_PILLARS.map((pillar) => (
              <Link
                key={pillar.label}
                href={pillar.href}
                className="text-[14px] font-medium text-[#c6cccd] hover:text-[#ffffff] transition-colors"
              >
                {pillar.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
