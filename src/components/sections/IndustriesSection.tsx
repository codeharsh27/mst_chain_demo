"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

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
    image: "/images/section-architecture.jpg",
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
    href: "/developerhub",
    image: "/images/section-architecture.jpg",
  },
  {
    num: "04",
    label: "Government & Public Sector",
    headline: "Certificates and public records anyone can verify",
    description:
      "Issue tamper-proof academic degrees, licenses, and civic registries that citizens and institutions can verify via QR code in under two seconds.",
    href: "/enterprise",
    image: "/images/section-architecture.jpg",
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
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth reveal when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Clean scroll-linked card scale (50% -> 100% smoothly across full-screen sticky stage)
  useEffect(() => {
    let rafId = 0;
    let current = 1;
    let target = 1;

    const readProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const totalScrollable = Math.max(0, el.offsetHeight - vh);

      if (window.innerWidth >= 1024 && totalScrollable > 0) {
        // 0 when section top enters middle of viewport -> 1 halfway through sticky travel
        const startTop = vh * 0.55;
        const endTop = -totalScrollable * 0.55;
        const raw = (startTop - rect.top) / (startTop - endTop);
        target = Math.max(0, Math.min(1, raw));
      } else {
        const raw = (vh - rect.top) / (vh * 0.65);
        target = Math.max(0, Math.min(1, raw));
      }
    };

    const tick = () => {
      current += (target - current) * 0.12;
      setScrollProgress(current);
      if (Math.abs(target - current) > 0.0015) {
        rafId = requestAnimationFrame(tick);
      } else {
        setScrollProgress(target);
        rafId = 0;
      }
    };

    const onScroll = () => {
      readProgress();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    readProgress();
    current = target;
    setScrollProgress(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Auto-rotate cards smoothly every 4.5s (pauses on hover)
  useEffect(() => {
    if (!inView || isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INDUSTRY_ROWS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [inView, isHovered]);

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
      className="relative z-30 w-full bg-[#000000] lg:h-[175vh]"
    >
      {/* Feathered Top Curtain Edge for Imperceptible Section Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-44 h-44 z-10"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
            : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />

      {/* Sticky Full-Screen Desktop Stage (lg:pt-[118px] gives clean breathing room below navbar) */}
      <div className="lg:sticky lg:top-0 lg:h-screen relative w-full min-h-screen flex flex-col justify-start pt-28 pb-12 lg:pt-[120px] lg:pb-8 overflow-hidden">
        {/* Inner Top Edge Seamless Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 z-[1]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, #F7F6F2 0%, rgba(247, 246, 242, 0) 100%)"
              : "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0) 100%)",
          }}
        />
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

        {/* Architectural Perspective Grid & Flank Structural Illustration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{
            maskImage:
              "radial-gradient(ellipse 88% 80% at 50% 55%, black 35%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 88% 80% at 50% 55%, black 35%, transparent 90%)",
          }}
        >
          <svg
            viewBox="0 0 1440 820"
            className="w-full h-full object-cover opacity-80"
            fill="none"
          >
            {/* Subtle Architectural Perspective Lines Converging Behind the Card */}
            <g stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1">
              <line x1="0" y1="740" x2="540" y2="340" />
              <line x1="220" y1="820" x2="600" y2="340" />
              <line x1="1440" y1="740" x2="900" y2="340" />
              <line x1="1220" y1="820" x2="840" y2="340" />
              <line x1="0" y1="540" x2="1440" y2="540" strokeDasharray="4 10" />
              <line x1="0" y1="680" x2="1440" y2="680" />
            </g>

            {/* Crimson Industry Rail Accents Along Left & Right Flanks */}
            <path
              d="M70 250 V610 L130 670"
              stroke="rgba(226, 43, 53, 0.28)"
              strokeWidth="1.2"
            />
            <path
              d="M1370 250 V610 L1310 670"
              stroke="rgba(226, 43, 53, 0.28)"
              strokeWidth="1.2"
            />

            {/* Left & Right Flank Isometric Structural Diamonds */}
            {[
              { x: 70, y: 250, active: true },
              { x: 70, y: 450, active: false },
              { x: 1370, y: 250, active: true },
              { x: 1370, y: 450, active: false },
            ].map((node, idx) => (
              <g key={idx} transform={`translate(${node.x}, ${node.y})`}>
                <polygon
                  points="0,-12 12,0 0,12 -12,0"
                  fill={
                    node.active
                      ? "rgba(226, 43, 53, 0.22)"
                      : "rgba(255, 255, 255, 0.06)"
                  }
                  stroke={
                    node.active
                      ? "rgba(226, 43, 53, 0.65)"
                      : "rgba(255, 255, 255, 0.25)"
                  }
                  strokeWidth="1.2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="2.5"
                  fill={node.active ? "#e22b35" : "rgba(255,255,255,0.5)"}
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="relative z-10 editorial-container flex flex-col gap-3">
          {/* Fast Left-to-Right Faded Reveal Header */}
          <div className="flex flex-col items-center text-center">
            <h2
              aria-label="Technology put to work, across industries."
              className="text-[32px] sm:text-[40px] lg:text-[44px] font-black uppercase leading-[1.05] tracking-[-0.025em] max-w-4xl transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                clipPath: inView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateX(0)" : "translateX(-16px)",
              }}
            >
              <span className="block text-[#ffffff]">Technology put to work,</span>
              <span className="block text-[#e22b35]">across industries.</span>
            </h2>

            <p
              className={`mt-2.5 text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#9AA3A6] max-w-3xl transition-all duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              Blockchain has spent years promising what it could do. MST is
              built for what comes after the promise: payments that settle in
              three seconds, certificates anyone can verify, and real-world
              assets with clear ownership. Systems like these need a network
              that stays fast, affordable, and simple as they grow. That is why
              builders and businesses are putting blockchain to work on MST
              Chain.
            </p>
          </div>

          {/* Frosted-Glass 3D Folding Notebook Spread (Smooth Scroll Scale 50% -> 100%) */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="max-w-4xl mx-auto w-full will-change-transform origin-center"
            style={{
              transform: `scale(${0.5 + scrollProgress * 0.5})`,
              opacity: 0.55 + scrollProgress * 0.45,
            }}
          >
            <div
              className={`relative w-full rounded-[22px] backdrop-blur-2xl border overflow-hidden ${
                isLight
                  ? "bg-white/95 border-black/10 shadow-[0_6px_20px_rgba(15,23,42,0.05)]"
                  : "bg-[#12141A]/55 border-white/20 shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
              }`}
              style={{ perspective: "1800px" }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[290px] lg:min-h-[305px]">
                {/* Left Glass Notebook Page: Editorial Content + < > Page Controls */}
                <div
                  className={`relative p-6 sm:p-7 lg:p-7 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r backdrop-blur-xl ${
                    isLight
                      ? "border-black/10 bg-white/80"
                      : "border-white/15 bg-white/[0.03]"
                  }`}
                >
                  {/* Spine Shadow */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10"
                    style={{
                      background: isLight
                        ? "linear-gradient(270deg, rgba(15,23,42,0.05) 0%, transparent 100%)"
                        : "linear-gradient(270deg, rgba(0,0,0,0.45) 0%, transparent 100%)",
                    }}
                  />

                  <div
                    key={INDUSTRY_ROWS[activeIndex].num}
                    className="flex flex-col gap-4"
                    style={{ animation: "fade-emerge 380ms ease-out both" }}
                  >
                    <h3 className="text-[24px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#ffffff]">
                      {INDUSTRY_ROWS[activeIndex].headline}
                    </h3>

                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#C6CCCD] pt-2">
                      {INDUSTRY_ROWS[activeIndex].description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-5 border-t border-white/10">
                    <BrandButton
                      href={INDUSTRY_ROWS[activeIndex].href}
                      tone="light"
                      size="compact"
                    >
                      Explore {INDUSTRY_ROWS[activeIndex].label}
                    </BrandButton>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous industry page"
                        className="w-9 h-9 rounded-[9px] border border-white/15 bg-white/[0.06] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next industry page"
                        className="w-9 h-9 rounded-[9px] border border-white/15 bg-white/[0.06] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Glass Notebook Page: 3D Folding Pages Around Center Spine */}
                <div
                  className="relative min-h-[300px] lg:min-h-[360px] bg-[#0B0C10]/60 overflow-hidden"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {INDUSTRY_ROWS.map((row, idx) => {
                    const isFolded = idx < activeIndex;
                    const isCurrent = idx === activeIndex;
                    const zIndex = INDUSTRY_ROWS.length - idx;

                    return (
                      <div
                        key={row.num}
                        aria-hidden={!isCurrent}
                        className="absolute inset-0 origin-left will-change-transform transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          zIndex,
                          transform: isFolded
                            ? "rotateY(-118deg)"
                            : "rotateY(0deg)",
                          opacity: isFolded ? 0 : 1,
                          backfaceVisibility: "hidden",
                        }}
                      >
                        <img
                          src={row.image}
                          alt={row.label}
                          className="w-full h-full object-cover object-center"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/25 to-transparent"
                        />
                        {/* Spine Crease Shadow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-10"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 100%)",
                          }}
                        />
                        <div className="theme-keep-dark absolute bottom-6 left-6 right-6 flex items-center justify-between">
                          <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-[#ffffff]">
                            {row.label}
                          </span>
                          <div
                            className="flex items-center gap-1.5"
                            aria-label={`Page ${idx + 1} of ${INDUSTRY_ROWS.length}`}
                          >
                            {INDUSTRY_ROWS.map((dotRow, dotIdx) => (
                              <span
                                key={dotRow.num}
                                className={`h-1 rounded-full transition-all duration-300 ${
                                  dotIdx === activeIndex
                                    ? "w-6 bg-white"
                                    : "w-2 bg-white/30"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom Seamless Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
              : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          }}
        />
      </div>
    </section>
  );
}
