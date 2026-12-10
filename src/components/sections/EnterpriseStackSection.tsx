"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface EnterpriseVideoItem {
  num: string;
  label: string;
  headline: [string, string];
  subheading: string;
  description: string;
  metrics: string[];
  videoSrc: string;
  href: string;
  external: boolean;
}

const ITEMS: EnterpriseVideoItem[] = [
  {
    num: "01",
    label: "Scale",
    headline: ["Fast, Built for", "Enterprise Scale"],
    subheading:
      "Sub-3-second finality with predictable micro-fees at global throughput.",
    description:
      "Three-second blocks and fees around 0.001 MSTC mean your transactions confirm quickly, and your cost per transaction stays predictable as volume grows.",
    metrics: ["3s Blocks", "~0.001 MSTC", "4,000+ TPS"],
    videoSrc: "/videos/enterprise-scale.mp4",
    href: "/developerhub",
    external: false,
  },
  {
    num: "02",
    label: "EVM & WASMify",
    headline: ["Integrates With", "What You Run"],
    subheading:
      "Deploy existing Solidity toolchains alongside WASMify app logic.",
    description:
      "MST is fully EVM-compatible, so your team can use Solidity, MetaMask, Remix, Hardhat, and Truffle as they are — plus WASMify to anchor existing app logic.",
    metrics: ["Solidity & EVM", "Hardhat / Remix", "WASMify"],
    videoSrc: "/videos/evm-coding.mp4",
    href: "/developerhub",
    external: false,
  },
  {
    num: "03",
    label: "SARAL SDK",
    headline: ["Onboards Like", "Any Other App"],
    subheading:
      "Web2-simple mobile & social sign-in powered by the SARAL Protocol SDK.",
    description:
      "With the SARAL Protocol SDK, users join with a mobile number or a social login. No seed phrases or wallet setup, so adoption never stalls.",
    metrics: ["SARAL SDK", "Mobile & Social", "Zero Seed Phrase"],
    videoSrc: "/videos/saral-onboarding.mp4",
    href: "/#architecture",
    external: false,
  },
  {
    num: "04",
    label: "PoSA Audit",
    headline: ["Trust You", "Can Verify"],
    subheading:
      "Energy-efficient Proof of Staked Authority with real-time public auditability.",
    description:
      "Proof of Staked Authority gives fast finality and validator-secured consensus with low energy use. Every result is transparent and tamper-proof.",
    metrics: ["PoSA Consensus", "Low Energy", "MST Scan Audit"],
    videoSrc: "/videos/posa-network.mp4",
    href: "https://mstscan.com",
    external: true,
  },
];

const CLIP_DURATION_SEC = 11;

export function EnterpriseStackSection() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [curtainOpacity, setCurtainOpacity] = useState(0);

  // Scroll-driven slide and progress tracking
  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY || 0;
      setCurtainOpacity(Math.max(0, Math.min(1, (sy - 30) / 110)));

      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolled / totalScrollable;
      setScrollProgress(progress);

      const nextIndex = Math.min(
        ITEMS.length - 1,
        Math.floor(progress * ITEMS.length)
      );
      setActiveIndex(nextIndex);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Play only the active video (resetting to 0s on enter) and pause inactive ones
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  const jumpTo = (
    idx: number,
    e?: React.MouseEvent<HTMLButtonElement>
  ) => {
    // Prevent sticky focus ring/label after clicking a nav button
    e?.currentTarget.blur();
    setActiveIndex(idx);
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) {
      setScrollProgress(idx / (ITEMS.length - 1));
      return;
    }
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetTop =
      el.offsetTop + (idx / ITEMS.length) * totalScrollable + 24;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Built for Enterprise"
      className="theme-keep-dark relative z-20 w-full bg-[#050507] lg:h-[380vh]"
    >
      {/* Feathered Top Curtain Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-44 h-44 z-20 transition-opacity duration-150"
        style={{
          opacity: curtainOpacity,
          background: isLight
            ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #050507 100%)"
            : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #050507 100%)",
        }}
      />

      {/* Sticky Full-Screen Video Stage */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full relative overflow-hidden flex flex-col justify-between pt-20 pb-10 sm:pt-22 sm:pb-12 lg:pt-[88px] lg:pb-10 min-h-[640px]">
        {/* FULL-BLEED TOPIC-MATCHED 11s VIDEO LAYERS */}
        <div aria-hidden="true" className="absolute inset-0 z-0 bg-[#050507]">
          {ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isNext = idx === activeIndex + 1;

            return (
              <div
                key={item.num}
                className={`absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "opacity-100 scale-100 z-[1]"
                    : "opacity-0 scale-[1.04] z-0 pointer-events-none"
                }`}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={item.videoSrc}
                  autoPlay={isActive}
                  muted
                  loop
                  playsInline
                  preload={isActive || isNext ? "auto" : "metadata"}
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (v.currentTime >= CLIP_DURATION_SEC) {
                      v.currentTime = 0;
                    }
                  }}
                  className="w-full h-full object-cover opacity-90 contrast-[1.04] saturate-100"
                />
              </div>
            );
          })}

          {/* Subtle Brand Crimson Ambient Glow Behind Left Column */}
          <div
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                "radial-gradient(ellipse 55% 65% at 18% 60%, rgba(226, 43, 53, 0.12) 0%, transparent 70%)",
            }}
          />

          {/* Desktop Asymmetric Left-Focused Scrim: Crisp Text Left, Bright Clear Video Center/Right */}
          <div
            className="pointer-events-none hidden lg:block absolute inset-0 z-[2]"
            style={{
              background:
                "linear-gradient(90deg, rgba(5,5,7,0.86) 0%, rgba(5,5,7,0.50) 38%, rgba(5,5,7,0.08) 68%, rgba(5,5,7,0.12) 100%)",
            }}
          />

          {/* Mobile/Tablet Vertical Contrast Scrim */}
          <div
            className="pointer-events-none lg:hidden absolute inset-0 z-[2]"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,7,0.55) 0%, rgba(5,5,7,0.45) 45%, rgba(5,5,7,0.82) 100%)",
            }}
          />

          {/* Top & Bottom Edge Integration Fades */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 z-[2] bg-gradient-to-b from-[#050507]/85 to-transparent" />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-[2]"
            style={{
              background: isLight
                ? "linear-gradient(180deg, rgba(5,5,7,0) 0%, rgba(5,5,7,0.9) 100%)"
                : "linear-gradient(180deg, rgba(5,5,7,0) 0%, #050507 100%)",
            }}
          />
        </div>

        {/* TOP BAR: Clean Section Title */}
        <div className="relative z-10 editorial-container w-full text-center">
          <h2 className="text-[22px] sm:text-[30px] lg:text-[36px] font-black uppercase leading-[1.12] tracking-[-0.025em] text-[#ffffff] drop-shadow-[0_2px_18px_rgba(0,0,0,0.75)]">
            Built for the way enterprises{" "}
            <span className="text-[#e22b35]">actually work</span>
          </h2>
        </div>

        {/* MAIN STAGE: Seamless Feathered Aura Behind Text + Editorial Right Rail */}
        <div className="relative z-10 editorial-container w-full my-auto flex items-center justify-between gap-8">
          <div className="relative w-full max-w-[590px] min-h-[295px] sm:min-h-[320px]">
            {/* Seamless Borderless Feathered Aura (No Box Edges) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-16 sm:-inset-24 z-0 backdrop-blur-[8px]"
              style={{
                background:
                  "radial-gradient(ellipse 68% 62% at 45% 50%, rgba(5, 5, 7, 0.76) 0%, rgba(5, 5, 7, 0.44) 45%, rgba(5, 5, 7, 0) 78%)",
                maskImage:
                  "radial-gradient(ellipse 66% 60% at 45% 50%, black 22%, transparent 76%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 66% 60% at 45% 50%, black 22%, transparent 76%)",
              }}
            />

            {ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;

              return (
                <div
                  key={item.num}
                  aria-hidden={!isActive}
                  className={`z-10 inset-0 flex flex-col justify-center gap-3.5 sm:gap-4 ${
                    idx === 0 ? "relative" : "absolute"
                  } ${
                    isActive
                      ? "opacity-100 translate-y-0 transition-all duration-500 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-auto"
                      : isPast
                        ? "opacity-0 -translate-y-5 transition-all duration-300 ease-out pointer-events-none"
                        : "opacity-0 translate-y-5 transition-all duration-300 ease-out pointer-events-none"
                  }`}
                >
                  {/* Video-Specific Headline */}
                  <h3 className="text-[34px] sm:text-[48px] lg:text-[56px] font-black leading-[1.03] tracking-[-0.03em] text-[#ffffff] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                    <span className="block">{item.headline[0]}</span>
                    <span className="block text-[#e22b35]">
                      {item.headline[1]}
                    </span>
                  </h3>

                  {/* Video-Specific Subheading */}
                  <p className="text-[16px] sm:text-[19px] font-semibold leading-[1.42] text-[#ffffff]/95 max-w-[520px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
                    {item.subheading}
                  </p>

                  {/* Supporting Copy */}
                  <p className="text-[14px] sm:text-[15.5px] leading-[1.65] text-[#e5e7eb]/80 max-w-[495px]">
                    {item.description}
                  </p>

                  {/* Glassmorphic Stat Chips */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1">
                    {item.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.07] border border-white/12 backdrop-blur-md text-[12.5px] sm:text-[13.5px] font-semibold tracking-tight text-[#ffffff] whitespace-nowrap"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#e22b35]"
                        />
                        {metric}
                      </span>
                    ))}
                  </div>

                  {/* Primary CTA */}
                  <div className="pt-1.5">
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/15 hover:bg-[#e22b35] border border-white/25 hover:border-[#e22b35] backdrop-blur-md text-[13.5px] font-semibold text-[#ffffff] transition-all duration-300"
                      >
                        <span>Learn more</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/15 hover:bg-[#e22b35] border border-white/25 hover:border-[#e22b35] backdrop-blur-md text-[13.5px] font-semibold text-[#ffffff] transition-all duration-300"
                      >
                        <span>Learn more</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Minimal Right-Side Editorial Navigation Rail */}
          <nav
            aria-label="Enterprise highlights navigation"
            className="hidden lg:flex flex-col items-end gap-3.5 z-10"
          >
            {ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={(e) => jumpTo(idx, e)}
                  aria-label={`Jump to ${item.num} ${item.label}`}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex items-center gap-3 py-1 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`text-[11px] font-mono uppercase tracking-wider transition-all duration-300 ${
                      isActive
                        ? "opacity-100 text-[#ffffff] translate-x-0"
                        : "opacity-0 group-hover:opacity-80 text-[#e5e7eb] translate-x-1 group-hover:translate-x-0"
                    }`}
                  >
                    <span className="text-[#e22b35] mr-1.5">{item.num}</span>
                    {item.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-[3px] h-8 bg-[#e22b35]"
                        : "w-[3px] h-2.5 bg-white/30 group-hover:bg-white/70"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Dot Switcher */}
        <div className="relative z-10 flex lg:hidden items-center justify-center gap-2.5 pt-4">
          {ITEMS.map((item, idx) => (
            <button
              key={item.num}
              type="button"
              onClick={(e) => jumpTo(idx, e)}
              aria-label={`Select slide ${item.num}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? "w-7 bg-[#e22b35]" : "w-2 bg-white/35"
              }`}
            />
          ))}
        </div>

        {/* Razor-Thin Bottom Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 bottom-0 h-[2px] bg-white/10 z-20"
        >
          <div
            className="h-full bg-[#e22b35] transition-all duration-150 ease-out"
            style={{ width: `${Math.max(4, scrollProgress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
