"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";

type IndustryRow = {
  num: string;
  label: string;
  headline: string;
  description: string;
  href: string;
  image: string;
};

const INDUSTRY_ROWS: IndustryRow[] = [
  {
    num: "01",
    label: "Institutions",
    headline: "Tokenized assets with clear, auditable ownership",
    description:
      "Issue compliant real-world assets, fractional property shares, and institutional instruments on a PoSA network with deterministic finality.",
    href: "/enterprise",
    image: "/images/section-enterprise.jpg",
  },
  {
    num: "02",
    label: "Enterprise",
    headline: "Production rails that integrate with existing systems",
    description:
      "Connect supply chains, automate insurance claims, and anchor existing application logic on-chain via WASMify without rebuilding core software.",
    href: "/enterprise",
    image: "/images/section-architecture.jpg",
  },
  {
    num: "03",
    label: "Fintech & AI",
    headline: "Payments and agentic settlement in three seconds",
    description:
      "Power non-custodial atomic swaps with FortunaX, merchant settlement with ChainPay, and ~0.001 MSTC micro-transactions at 4,000+ TPS.",
    href: "/developers",
    image: "/images/section-developers.jpg",
  },
  {
    num: "04",
    label: "Government & Public Sector",
    headline: "Certificates and public records anyone can verify",
    description:
      "Issue tamper-proof academic degrees, licenses, and civic registries that citizens and institutions can verify via QR code in under two seconds.",
    href: "/enterprise",
    image: "/images/section-validators.jpg",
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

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

  // Auto-rotate cards smoothly every 4.5s (pauses on hover)
  useEffect(() => {
    if (!revealed || isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INDUSTRY_ROWS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [revealed, isHovered]);

  const jumpToPage = (idx: number) => {
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + INDUSTRY_ROWS.length) % INDUSTRY_ROWS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % INDUSTRY_ROWS.length);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Technology Across Industries"
      className="relative z-30 w-full bg-[#000000]"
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

      {/* Full-Screen Fanned Card Stage */}
      <div className="relative w-full min-h-screen flex flex-col justify-center py-20 lg:py-24 overflow-hidden">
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

          {/* Symmetric 3D Fanned Card Deck (1 Left | Center Active | 1 Right) */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12 pointer-events-none"
            }`}
          >
            <div
              className="relative w-full max-w-[1100px] mx-auto h-[420px] sm:h-[440px] flex items-center justify-center overflow-visible"
              style={{ perspective: "1500px" }}
            >
              {INDUSTRY_ROWS.map((row, idx) => {
                // Symmetric circular offset: -1 (left), 0 (center), +1 (right), 2 (hidden behind center)
                const raw = (idx - activeIndex + INDUSTRY_ROWS.length) % INDUSTRY_ROWS.length;
                const offset = raw === 3 ? -1 : raw;
                const isCenter = offset === 0;
                const isHiddenBack = offset === 2;

                const translateX =
                  offset === -1 ? -320 : offset === 1 ? 320 : 0;
                const scale = isCenter ? 1 : isHiddenBack ? 0.72 : 0.86;
                const rotateY =
                  offset === -1 ? 14 : offset === 1 ? -14 : 0;
                const zIndex = isCenter ? 30 : isHiddenBack ? 5 : 20;
                const opacity = isCenter ? 1 : isHiddenBack ? 0 : 0.88;

                return (
                  <div
                    key={row.num}
                    onClick={() => {
                      if (!isCenter && !isHiddenBack) jumpToPage(idx);
                    }}
                    role={isCenter || isHiddenBack ? undefined : "button"}
                    tabIndex={isCenter || isHiddenBack ? undefined : 0}
                    onKeyDown={(e) => {
                      if (!isCenter && !isHiddenBack && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        jumpToPage(idx);
                      }
                    }}
                    aria-label={isCenter ? undefined : `Focus ${row.label}`}
                    className={`absolute w-[320px] sm:w-[440px] h-[390px] sm:h-[410px] rounded-[18px] overflow-hidden flex flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCenter
                        ? "bg-[#ffffff] text-[#131314] border border-white shadow-[0_28px_72px_rgba(0,0,0,0.85)]"
                        : isHiddenBack
                          ? "pointer-events-none hidden md:flex"
                          : "cursor-pointer text-[#ffffff] border border-white/15 shadow-[0_18px_48px_rgba(0,0,0,0.65)] hover:border-[#e22b35]/60 hidden md:flex"
                    }`}
                    style={{
                      zIndex,
                      opacity,
                      transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                      background: isCenter
                        ? "#ffffff"
                        : "linear-gradient(135deg, #2A080C 0%, #8A111D 52%, #120507 100%)",
                    }}
                  >
                    {/* Distinct Industry Image */}
                    <div className="relative h-[132px] w-full shrink-0 overflow-hidden bg-[#131417]">
                      <img
                        src={row.image}
                        alt={row.label}
                        className={`h-full w-full object-cover object-center transition-transform duration-700 ${
                          isCenter ? "scale-100" : "scale-105 opacity-60"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 ${
                          isCenter
                            ? "bg-gradient-to-t from-black/20 via-transparent to-transparent"
                            : "bg-gradient-to-t from-[#2A080C] via-[#2A080C]/40 to-transparent"
                        }`}
                      />
                    </div>

                    {/* Clean Editorial Body + Embedded CTA Button */}
                    <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                            isCenter ? "text-[#e22b35]" : "text-white/75"
                          }`}
                        >
                          {row.label}
                        </span>

                        <h3
                          className={`text-[19px] sm:text-[21px] font-bold leading-[1.2] tracking-[-0.02em] ${
                            isCenter ? "text-[#131314]" : "text-[#ffffff]"
                          }`}
                        >
                          {row.headline}
                        </h3>

                        <p
                          className={`text-[12.5px] sm:text-[13px] leading-[1.5] line-clamp-3 ${
                            isCenter ? "text-[#4B5563]" : "text-white/75"
                          }`}
                        >
                          {row.description}
                        </p>
                      </div>

                      {isCenter && (
                        <div className="pt-1">
                          <BrandButton href={row.href} tone="light" size="compact">
                            Explore {row.label}
                          </BrandButton>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Left / Right Card Navigation Controls */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous industry card"
                className="w-10 h-10 rounded-[10px] border border-white/15 bg-[#141518] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next industry card"
                className="w-10 h-10 rounded-[10px] border border-white/15 bg-[#141518] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
