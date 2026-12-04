"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

const ITEMS = [
  {
    num: "01",
    headline: ["Fast, Built for", "Enterprise Scale"],
    description:
      "Three-second blocks and fees around 0.001 MSTC mean your transactions confirm quickly, and your cost per transaction stays predictable as volume grows.",
    metrics: ["3s Blocks", "~0.001 MSTC", "4,000+ TPS"],
    image: "/images/assets/second_section_image/enterprise1.png",
    imageCaption: "High-Throughput Settlement",
    href: "/developerhub",
    external: false,
  },
  {
    num: "02",
    headline: ["Integrates With", "What You Run"],
    description:
      "MST is fully EVM-compatible, so your team can use Solidity, MetaMask, Remix, Hardhat, and Truffle as they areâ€”plus WASMify to anchor existing app logic.",
    metrics: ["Solidity & EVM", "Hardhat / Remix", "WASMify"],
    image: "/images/assets/second_section_image/integrate2.png",
    imageCaption: "Drop-In EVM + WASMify",
    href: "/developerhub",
    external: false,
  },
  {
    num: "03",
    headline: ["Onboards Like", "Any Other App"],
    description:
      "With the SARAL Protocol SDK, users join with a mobile number or a social login. No seed phrases or wallet setup, so adoption never stalls.",
    metrics: ["SARAL SDK", "Mobile & Social", "Zero Seed Phrase"],
    image: "/images/assets/second_section_image/saral3.png",
    imageCaption: "Frictionless Onboarding",
    href: "/#architecture",
    external: false,
  },
  {
    num: "04",
    headline: ["Trust You", "Can Verify"],
    description:
      "Proof of Staked Authority gives fast finality and validator-secured consensus with low energy use. Every result is transparent and tamper-proof.",
    metrics: ["PoSA Consensus", "Low Energy", "MST Scan Audit"],
    image: "/images/assets/second_section_image/trust4.png",
    imageCaption: "Publicly Auditable Consensus",
    href: "https://mstscan.com",
    external: true,
  },
];

export function EnterpriseStackSection() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [curtainOpacity, setCurtainOpacity] = useState(0);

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

  const jumpTo = (idx: number) => {
    setActiveIndex(idx);
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetTop =
      el.offsetTop + (idx / ITEMS.length) * totalScrollable + 24;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const dialStepDeg = 24;

  return (
    <section
      ref={sectionRef}
      aria-label="Built for Enterprise"
      className="relative z-20 w-full bg-[#000000] lg:h-[320vh]"
    >
      {/* Feathered Top Curtain Edge (opacity 0 at y=0 so Hero marquee stays 100% bright, ramps to 1 on scroll) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-44 h-44 z-10 transition-opacity duration-150"
        style={{
          opacity: curtainOpacity,
          background: isLight
            ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
            : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />
      {/* Top-Left Continuous Glow Receiving from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 820px 520px at 0% 0%, rgba(226, 43, 53, 0.08) 0%, rgba(226, 43, 53, 0.03) 38%, transparent 75%)"
            : "radial-gradient(ellipse 820px 520px at 0% 0%, rgba(226, 43, 53, 0.28) 0%, rgba(120, 16, 28, 0.16) 38%, transparent 75%)",
        }}
      />

      {/* Sticky Full-Screen Stage */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex flex-col justify-center gap-6 lg:gap-8 overflow-hidden py-16 lg:py-0">
        {/* Background Layer 1: Deep Dark Charcoal (or Warm Alabaster in Day Mode) + Lower-Right Brand Red Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isLight
              ? "radial-gradient(ellipse 68% 72% at 86% 74%, rgba(226, 43, 53, 0.14) 0%, rgba(226, 43, 53, 0.05) 45%, transparent 78%), linear-gradient(180deg, #F7F6F2 0%, #F5F2EC 50%, #F7F6F2 100%)"
              : "radial-gradient(ellipse 68% 72% at 86% 74%, rgba(226, 43, 53, 0.56) 0%, rgba(155, 20, 28, 0.34) 42%, rgba(55, 8, 12, 0.18) 72%, transparent 100%), linear-gradient(180deg, #000000 0%, #0C0506 48%, #080304 85%, #000000 100%)",
          }}
        />

        {/* Background Layer 2: Top-Right Corner Square Grid with Subtle Scroll Parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 w-[460px] h-[380px] opacity-[0.55] transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${activeIndex * -8}px)`,
            backgroundImage:
              "linear-gradient(to right, rgba(226, 43, 53, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 43, 53, 0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 100% 0%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 100% 0%, black 15%, transparent 75%)",
          }}
        />

        {/* Background Layer 3: Bottom-Left Corner Square Grid with Subtle Scroll Parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 bottom-0 w-[460px] h-[380px] opacity-[0.55] transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${activeIndex * 8}px)`,
            backgroundImage:
              "linear-gradient(to right, rgba(226, 43, 53, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 43, 53, 0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 0% 100%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 0% 100%, black 15%, transparent 75%)",
          }}
        />

        {/* Background Layer 4: Unified Film-Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-film-grain"
        />

        {/* Section Title */}
        <div className="relative z-10 editorial-container text-center">
          <h2 className="text-[24px] sm:text-[32px] lg:text-[38px] font-black uppercase leading-[1.12] tracking-[-0.025em] text-[#ffffff]">
            Built for the way enterprises{" "}
            <span className="text-[#e22b35]">actually work</span>
          </h2>
        </div>

        {/* Top Seamless Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 z-[1]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, #F7F6F2 0%, rgba(247, 246, 242, 0) 100%)"
              : "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0) 100%)",
          }}
        />

        {/* Bottom Seamless Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[1]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
              : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          }}
        />

        <div className="relative z-10 w-full flex items-center justify-between gap-8 pr-6 sm:pr-10 lg:pr-12">
          {/* Left: Smoothly Rotating Circular Dial (01 -> 02 -> 03 -> 04) */}
          <div className="hidden lg:flex items-center relative w-[220px] xl:w-[260px] h-[560px] shrink-0">
            <div
              className="absolute right-8 top-1/2 w-[520px] h-[520px] rounded-full border border-white/15 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateY(-50%) rotate(${-activeIndex * dialStepDeg}deg)`,
              }}
            >
              {ITEMS.map((item, idx) => {
                const angle = idx * dialStepDeg;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    aria-label={`Select step ${item.num}`}
                    className="absolute left-1/2 top-1/2 -translate-y-1/2 origin-left cursor-pointer flex items-center"
                    style={{
                      transform: `translateY(-50%) rotate(${angle}deg)`,
                      width: "340px",
                    }}
                  >
                    <div className="ml-[256px] flex items-center gap-3">
                      <span
                        className={`w-2 h-2 rounded-full transition-all duration-500 ${
                          isActive
                            ? "bg-[#e22b35] scale-100 opacity-100"
                            : "bg-[#374151] scale-75 opacity-0"
                        }`}
                      />
                      <span
                        className={`tracking-tight transition-all duration-500 ${
                          isActive
                            ? "text-[44px] xl:text-[52px] font-black text-[#ffffff] leading-none"
                            : "text-[18px] xl:text-[20px] font-light text-[#64748B] hover:text-[#cbd5e1] leading-none"
                        }`}
                      >
                        {item.num}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Clean Discrete Step Crossfade (Zero Ghost Text Overlap) */}
          <div className="flex-1 px-6 sm:px-10 lg:px-4 max-w-[580px]">
            {/* Mobile Step Switcher */}
            <div className="flex lg:hidden items-center gap-3 mb-6">
              {ITEMS.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`px-3 py-1 text-[12px] font-mono border rounded-full cursor-pointer ${
                    idx === activeIndex
                      ? "border-[#e22b35] text-[#ffffff] bg-[#e22b35]/20"
                      : "border-[#374151] text-[#9AA3A6]"
                  }`}
                >
                  {item.num}
                </button>
              ))}
            </div>

            <div className="relative min-h-[340px] sm:min-h-[360px]">
              {ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;

                return (
                  <div
                    key={item.num}
                    aria-hidden={!isActive}
                    className={`inset-0 flex flex-col justify-center gap-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      idx === 0 ? "relative" : "absolute"
                    } ${
                      isActive
                        ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                        : isPast
                          ? "opacity-0 -translate-y-6 scale-[0.98] pointer-events-none"
                          : "opacity-0 translate-y-6 scale-[0.98] pointer-events-none"
                    }`}
                  >
                    <h2 className="text-[36px] sm:text-[46px] lg:text-[54px] font-black leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                      <span className="block">{item.headline[0]}</span>
                      <span className="block text-[#e22b35]">
                        {item.headline[1]}
                      </span>
                    </h2>

                    <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#c6cccd] max-w-[460px]">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-6 gap-y-2 pt-2 border-t border-white/15">
                      {item.metrics.map((metric, i) => (
                        <React.Fragment key={metric}>
                          <span className="text-[13.5px] sm:text-[15px] font-bold tracking-tight text-[#ffffff] whitespace-nowrap">
                            {metric}
                          </span>
                          {i < item.metrics.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-[#64748B] font-light"
                            >
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="pt-1">
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#E5E7EB] hover:text-[#ffffff] transition-colors"
                        >
                          <span>Learn more</span>
                          <ArrowRight className="w-4 h-4 text-[#E5E7EB]" />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#E5E7EB] hover:text-[#ffffff] transition-colors"
                        >
                          <span>Learn more</span>
                          <ArrowRight className="w-4 h-4 text-[#E5E7EB]" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Smooth Cross-Dissolve Photo Frame with Aesthetic Line Pattern Behind */}
          <div className="hidden lg:block relative w-[320px] xl:w-[380px] shrink-0">
            {/* Aesthetic Diagonal Line Pattern + Framing Ticks Behind Image */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -inset-12 z-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, rgba(226, 43, 53, 0.24) 0px, rgba(226, 43, 53, 0.24) 1px, transparent 1px, transparent 14px)",
                maskImage:
                  "radial-gradient(ellipse 78% 78% at 50% 50%, black 28%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 78% 78% at 50% 50%, black 28%, transparent 78%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -left-3 w-6 h-6 border-t border-l border-[#e22b35]/60 z-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-[#e22b35]/60 z-0"
            />

            <div
              className="relative z-10 h-[480px] xl:h-[530px] w-full rounded-tl-[18px] rounded-tr-[18px] rounded-bl-[18px] overflow-hidden bg-[#14171C]/65 backdrop-blur-xl border border-white/20"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 48px), calc(100% - 48px) 100%, 0 100%)",
              }}
            >
              {ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={item.num}
                    className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageCaption}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#090A10]/90 via-transparent to-[#090A10]/20"
                    />
                    <div className="theme-keep-dark absolute bottom-5 left-5 right-14 flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#c6cccd]">
                        {item.imageCaption}
                      </span>
                      <span className="text-[11px] font-mono text-[#e22b35]">
                        {item.num}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Crisp Diagonal Accent Line Along the Cut Bottom-Right Corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 56 56"
                className="pointer-events-none absolute bottom-0 right-0 w-14 h-14 z-20"
              >
                <line
                  x1="6"
                  y1="56"
                  x2="56"
                  y2="6"
                  stroke="rgba(226, 43, 53, 0.7)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
