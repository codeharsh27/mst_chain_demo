"use client";

import React, { useEffect, useRef, useState } from "react";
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
  },
];

const HEADLINE_PART_1 = "Technology put to work, ";
const HEADLINE_PART_2 = "across industries.";
const TOTAL_CHARS = HEADLINE_PART_1.length + HEADLINE_PART_2.length;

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
    <div className="relative w-full h-full min-h-[440px] lg:min-h-[500px] flex items-center justify-center p-8 overflow-hidden select-none">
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
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Trigger typewriter when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || typedCount >= TOTAL_CHARS) return;
    const timer = setTimeout(() => {
      setTypedCount((c) => Math.min(TOTAL_CHARS, c + 1));
    }, 26);
    return () => clearTimeout(timer);
  }, [inView, typedCount]);

  useEffect(() => {
    if (!inView || revealed || typedCount < TOTAL_CHARS) return;
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 550);
    return () => clearTimeout(timer);
  }, [inView, revealed, typedCount]);

  // Continuous scroll progress for 3D notebook page-turning
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      setScrollProgress(scrolled / totalScrollable);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const jumpToPage = (idx: number) => {
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) {
      setScrollProgress(idx / (INDUSTRY_ROWS.length - 1));
      return;
    }
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetTop =
      el.offsetTop + (idx / (INDUSTRY_ROWS.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const pageFloat = scrollProgress * (INDUSTRY_ROWS.length - 1);
  const activeIndex = Math.min(
    INDUSTRY_ROWS.length - 1,
    Math.round(pageFloat)
  );
  const current = INDUSTRY_ROWS[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="Technology Across Industries"
      className="relative z-30 w-full bg-[#000000] lg:h-[340vh]"
    >
      {/* Feathered Top Curtain Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-24 h-24 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />

      {/* Sticky Full-Screen Notebook Spread Stage */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex flex-col justify-center py-20 lg:py-10 overflow-hidden">
        {/* Subtle Split Slate + Crimson Ambient Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 30% at 50% 14%, rgba(148, 163, 184, 0.10) 0%, transparent 72%), radial-gradient(ellipse 68% 48% at 50% 62%, rgba(226, 43, 53, 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Reduced-Visibility Blueprint Cross-Ticks (Slate + Red Ticks) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.36] bg-blueprint-ticks"
          style={{
            maskImage:
              "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
          }}
        />

        {/* Film-Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay bg-film-grain"
        />

        <div className="relative z-10 editorial-container flex flex-col gap-8">
          {/* Header: Types Out in Center, Then Glides Upward as Notebook Rises */}
          <div
            className={`flex flex-col items-center text-center transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? "translate-y-0 scale-100"
                : inView
                  ? "lg:translate-y-[220px] scale-105 opacity-100"
                  : "lg:translate-y-[220px] scale-95 opacity-0"
            }`}
          >
            <h2
              aria-label="Technology put to work, across industries."
              className="text-[34px] sm:text-[48px] lg:text-[56px] font-black leading-[1.06] tracking-[-0.025em] max-w-3xl min-h-[1.06em]"
            >
              <span className="text-[#ffffff]">
                {HEADLINE_PART_1.slice(
                  0,
                  Math.min(HEADLINE_PART_1.length, typedCount)
                )}
                {inView && !revealed && typedCount < HEADLINE_PART_1.length && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] h-[0.82em] bg-[#e22b35] ml-1 align-baseline animate-pulse"
                  />
                )}
              </span>
              <span className="text-[#e22b35]">
                {HEADLINE_PART_2.slice(
                  0,
                  Math.max(
                    0,
                    Math.min(
                      HEADLINE_PART_2.length,
                      typedCount - HEADLINE_PART_1.length
                    )
                  )
                )}
                {inView && !revealed && typedCount >= HEADLINE_PART_1.length && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] h-[0.82em] bg-[#ffffff] ml-1 align-baseline animate-pulse"
                  />
                )}
              </span>
            </h2>

            <p
              className={`mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#9AA3A6] max-w-2xl transition-all duration-700 delay-150 ${
                revealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              Payments that settle in three seconds, certificates anyone can
              verify, and real-world assets with clear ownership.
            </p>
          </div>

          {/* 3D Notebook Folding Spread Container */}
          <div
            className={`transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12 pointer-events-none"
            }`}
          >
            <div
              className="relative max-w-6xl mx-auto w-full bg-[#14171C]/85 backdrop-blur-xl border border-white/15 rounded-[16px] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
              style={{ perspective: "1800px" }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[460px] lg:min-h-[500px]">
                {/* Left Notebook Page: Editorial Content */}
                <div className="relative p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-10 border-b lg:border-b-0 lg:border-r border-white/15 bg-[#14171C]/90">
                  {/* Spine Shadow */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10"
                    style={{
                      background:
                        "linear-gradient(270deg, rgba(0,0,0,0.45) 0%, transparent 100%)",
                    }}
                  />

                  <div
                    key={current.num}
                    className="flex flex-col gap-5"
                    style={{ animation: "fade-emerge 360ms ease-out both" }}
                  >
                    <span className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#e22b35]">
                      {current.label}
                    </span>

                    <h3 className="text-[28px] sm:text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-[#ffffff] max-w-[460px]">
                      {current.headline}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-6 pt-6 border-t border-white/10 max-w-[460px]">
                    <p
                      key={`desc-${current.num}`}
                      className="text-[14px] sm:text-[15px] leading-[1.6] text-[#c6cccd]"
                      style={{ animation: "fade-emerge 360ms ease-out both" }}
                    >
                      {current.description}
                    </p>

                    <div className="flex items-center justify-between gap-6">
                      <Link
                        href={current.href}
                        className="inline-flex items-center gap-2 bg-[#e22b35] hover:bg-[#d6202b] text-[#ffffff] px-6 py-2.5 rounded-full text-[12px] font-semibold uppercase tracking-wider transition-colors w-fit shrink-0"
                      >
                        <span>Explore {current.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {/* Long Dotted Progress Line (No Numbers) */}
                      <div className="flex-1 flex items-center justify-end gap-2 max-w-[160px]">
                        {INDUSTRY_ROWS.map((row, idx) => (
                          <button
                            key={row.num}
                            type="button"
                            onClick={() => jumpToPage(idx)}
                            aria-label={`Turn to ${row.label}`}
                            className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                              idx === activeIndex
                                ? "w-10 bg-[#e22b35]"
                                : "w-3 bg-[#374151] hover:bg-[#64748B]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Notebook Page: 3D Folding / Turning Diagram Pages */}
                <div
                  className="relative min-h-[440px] lg:min-h-[500px] bg-[#0B0C0F] overflow-hidden"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {INDUSTRY_ROWS.map((row, idx) => {
                    // Continuous fold angle around the left spine as scroll passes this page
                    const foldRaw = Math.max(0, Math.min(1, pageFloat - idx));
                    const rotateY = -foldRaw * 115;
                    const pageOpacity = foldRaw >= 0.85 ? 0 : 1 - foldRaw * 0.4;
                    const zIndex = INDUSTRY_ROWS.length - idx;

                    return (
                      <div
                        key={row.num}
                        aria-hidden={idx !== activeIndex}
                        className="absolute inset-0 bg-[#0B0C0F] origin-left will-change-transform"
                        style={{
                          zIndex,
                          transform: `rotateY(${rotateY}deg)`,
                          opacity: pageOpacity,
                          backfaceVisibility: "hidden",
                          boxShadow:
                            foldRaw > 0.02
                              ? `inset 24px 0 48px rgba(0,0,0,${0.6 * foldRaw})`
                              : undefined,
                        }}
                      >
                        {/* Spine crease shadow on left edge of turning page */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-8 z-20"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 100%)",
                          }}
                        />
                        <IsometricWireframeDiagram
                          nodes={row.nodes}
                          statusTag={row.statusTag}
                          subLabels={row.subLabels}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
