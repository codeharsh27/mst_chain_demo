"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Newspaper,
  Cpu,
  Smartphone,
  ShieldCheck,
  Coins,
  Calendar,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";

const CARDS = [
  {
    title: "Mainnet Scales Past 4,000+ TPS",
    overlayTitle: "Scaling PoSA\nPast 4,000+ TPS",
    description:
      "News · Parlia consensus optimizations deliver three-second block finality and ~0.001 MSTC predictable fees for production enterprise rails.",
    image: "/images/section-architecture.jpg",
    icon: Newspaper,
    href: "/enterprise",
  },
  {
    title: "Inside WASMify: EVM + WebAssembly",
    overlayTitle: "Run Existing\nLogic On-Chain",
    description:
      "Engineering Blog · How teams anchor off-chain business computation onto MST Chain using Hardhat, Remix, MetaMask, and Truffle.",
    image: "/images/section-developers.jpg",
    icon: Cpu,
    href: "/developers",
  },
  {
    title: "SARAL SDK: Zero-Seed Onboarding",
    overlayTitle: "Mobile & Social\n1-Tap Onboarding",
    description:
      "Product Blog · Why mobile-number and social login onboarding removes wallet friction and unlocks mainstream consumer adoption.",
    image: "/images/section-enterprise.jpg",
    icon: Smartphone,
    href: "/developers",
  },
  {
    title: "MST Validator Fellowship Program",
    overlayTitle: "Fractional\nValidator Economy",
    description:
      "Community · Participate in transparent on-chain fractional node ownership and earn daily validation rewards without server overhead.",
    image: "/images/section-validators.jpg",
    icon: ShieldCheck,
    href: "/validators",
  },
  {
    title: "Builder Grants & Ecosystem Fund",
    overlayTitle: "Ship on MST\nWith Ecosystem Grants",
    description:
      "Community · Access technical mentorship and ecosystem grants for teams shipping RWA, payments, digital identity, and AI applications.",
    image: "/images/section-developers.jpg",
    icon: Coins,
    href: "/developers",
  },
  {
    title: "Global Events & Ambassador Hubs",
    overlayTitle: "Meet MST\nBuilders Worldwide",
    description:
      "Community · Join MST Chain builder summits, regional hackathons, and ambassador chapters across developer campuses.",
    image: "/images/section-enterprise.jpg",
    icon: Calendar,
    href: "/validators",
  },
];

export function EnterpriseGridSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(900);

  useEffect(() => {
    const updateBounds = () => {
      const vp = viewportRef.current;
      const tr = trackRef.current;
      if (!vp || !tr) return;
      setMaxTranslate(Math.max(0, tr.scrollWidth - vp.clientWidth));
    };
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  const translateX = Math.min(activeIndex * 290, maxTranslate);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolled / totalScrollable;
      const nextIndex = Math.min(
        CARDS.length - 1,
        Math.floor(progress * CARDS.length)
      );
      setActiveIndex(nextIndex);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectCard = (idx: number) => {
    const clamped = Math.max(0, Math.min(CARDS.length - 1, idx));
    setActiveIndex(clamped);

    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetTop =
      el.offsetTop + (clamped / CARDS.length) * totalScrollable + 24;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Blog and Community"
      className="relative z-40 w-full bg-[#000000] lg:h-[260vh]"
    >
      {/* Feathered Top Curtain Edge for Smooth Video-Like Overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-24 h-24 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />
      {/* Sticky Full-Screen Desktop Stage */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex flex-col justify-center py-20 lg:py-12 overflow-hidden">
        {/* Calm Midnight-Slate Ambient Wash Behind Glass Cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 58% 55%, rgba(30, 41, 59, 0.72) 0%, rgba(15, 23, 42, 0.45) 50%, transparent 82%)",
          }}
        />

        {/* Subtle Horizontal Perspective Scan-Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-scanlines"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 50%, black 20%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 50%, black 20%, transparent 80%)",
          }}
        />

        {/* Film-Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-film-grain"
        />

        {/* Subtle Top-Right Dotted Sphere Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="pointer-events-none select-none hidden lg:block absolute -top-8 right-24 w-[280px] h-[280px] opacity-[0.28]"
        >
          {Array.from({ length: 12 }).map((_, ring) => (
            <circle
              key={ring}
              cx="120"
              cy="120"
              r={18 + ring * 9}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
          ))}
        </svg>

        <div className="relative z-10 editorial-container flex flex-col gap-10">
          {/* Top Header Row: "Blog & Community" Left | "View All" BrandButton Right */}
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="text-[40px] sm:text-[52px] lg:text-[62px] font-medium leading-none tracking-[-0.025em] text-[#ffffff]">
              Blog &amp; Community
            </h2>

            <BrandButton href="/enterprise" tone="light" size="compact">
              View All
            </BrandButton>
          </div>

          {/* Main Split: Left Sidebar Description + Right Horizontal Card Track */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Sidebar: Description Moved to Top */}
            <div className="lg:col-span-3 flex flex-col justify-start py-1">
              <p className="text-[13px] leading-[1.6] text-[#9AA3A6] max-w-[220px]">
                News, Technical Deep-Dives, Grants, And Community Updates From
                MST Chain.
              </p>
            </div>

            {/* Right Horizontal Sliding Card Track */}
            <div
              ref={viewportRef}
              className="lg:col-span-9 flex flex-col gap-5 overflow-hidden"
            >
              {/* Top-Right Card Navigation Arrows */}
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => selectCard(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous card"
                  className="w-9 h-9 rounded-[9px] border border-white/15 bg-[#141518] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectCard(activeIndex + 1)}
                  disabled={activeIndex === CARDS.length - 1}
                  aria-label="Next card"
                  className="w-9 h-9 rounded-[9px] border border-white/15 bg-[#141518] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div
                ref={trackRef}
                className="flex items-stretch gap-4 transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${translateX}px)`,
                }}
              >
                {CARDS.map((card, idx) => {
                  const isActive = idx === activeIndex;
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.title}
                      onClick={() => selectCard(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectCard(idx);
                        }
                      }}
                      className={`group relative w-[280px] sm:w-[300px] h-[390px] shrink-0 rounded-[16px] border backdrop-blur-xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between p-5 ${
                        isActive
                          ? "bg-[#191D24]/75 border-white/25"
                          : "bg-[#14171C]/60 border-white/15 hover:border-[#e22b35]/60"
                      }`}
                    >
                      {/* Subtle Bottom-Up Hover Gradient */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(16,17,20,0) 35%, rgba(226,43,53,0.22) 75%, rgba(226,43,53,0.55) 100%)",
                        }}
                      />

                      {isActive ? (
                        /* Active Card Layout (Top Cutout Icon + Photo Banner + Divider + Copy) */
                        <>
                          <div className="relative z-10 flex flex-col gap-5">
                            <div className="relative h-[165px] w-full rounded-[12px] overflow-hidden bg-[#1D2432]">
                              <img
                                src={card.image}
                                alt={card.title}
                                className="w-full h-full object-cover"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/85 via-[#0D1117]/35 to-transparent"
                              />
                              {/* Top-Left Cutout Icon Badge */}
                              <div className="absolute top-0 left-0 bg-[#15161A] pr-3 pb-3 rounded-br-[12px]">
                                <span className="w-8 h-8 rounded-[6px] border border-[#374151] bg-[#101114] flex items-center justify-center text-[#ffffff]">
                                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                                </span>
                              </div>
                              {/* Overlay Photo Headline */}
                              <p className="absolute bottom-3.5 left-4 right-4 text-[16px] font-semibold leading-tight text-[#ffffff] whitespace-pre-line">
                                {card.overlayTitle}
                              </p>
                            </div>
                          </div>

                          <div className="relative z-10 flex flex-col gap-3 pt-4">
                            <span className="w-5 h-[1px] bg-[#525866]" />
                            <p className="text-[12px] leading-[1.55] text-[#c6cccd]">
                              {card.description}
                            </p>
                          </div>
                        </>
                      ) : (
                        /* Inactive Card Layout (Title Top + Divider + Copy + Bottom-Left Circle Icon) */
                        <>
                          <div className="relative z-10">
                            <h3 className="text-[18px] font-medium leading-snug text-[#ffffff] max-w-[200px]">
                              {card.title}
                            </h3>
                          </div>

                          <div className="relative z-10 flex flex-col gap-4 mt-auto">
                            <span className="w-5 h-[1px] bg-[#525866]" />
                            <p className="text-[12px] leading-[1.55] text-[#9AA3A6]">
                              {card.description}
                            </p>
                            <div className="pt-1">
                              <span className="w-8 h-8 rounded-full bg-[#1A1B1E] border border-[#2D3139] flex items-center justify-center text-[#c6cccd] group-hover:border-[#e22b35] group-hover:text-[#ffffff] transition-colors">
                                <Icon className="w-4 h-4" strokeWidth={1.5} />
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Progress Dashes */}
              <div className="flex items-center justify-end pt-2">
                <div className="flex items-center gap-2">
                  {CARDS.map((card, idx) => (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => selectCard(idx)}
                      aria-label={`Go to ${card.title}`}
                      className={`h-[2px] transition-all cursor-pointer ${
                        idx === activeIndex
                          ? "w-10 bg-[#e22b35]"
                          : "w-4 bg-[#374151] hover:bg-[#525866]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom Seamless Fade Into Pure Black */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          }}
        />
      </div>
    </section>
  );
}
