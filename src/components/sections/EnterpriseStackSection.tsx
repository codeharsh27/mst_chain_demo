"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ITEMS = [
  {
    num: "01",
    headline: ["Fast, Built for", "Enterprise Scale"],
    description:
      "Three-second blocks and fees around 0.001 MSTC mean your transactions confirm quickly, and your cost per transaction stays predictable as volume grows.",
    metrics: ["3s Blocks", "~0.001 MSTC", "4,000+ TPS"],
    image: "/images/section-enterprise.jpg",
    imageCaption: "High-Throughput Settlement",
    href: "/developers",
    external: false,
  },
  {
    num: "02",
    headline: ["Integrates With", "What You Run"],
    description:
      "MST is fully EVM-compatible, so your team can use Solidity, MetaMask, Remix, Hardhat, and Truffle as they are—plus WASMify to anchor existing app logic.",
    metrics: ["Solidity & EVM", "Hardhat / Remix", "WASMify"],
    image: "/images/section-developers.jpg",
    imageCaption: "Drop-In EVM + WASMify",
    href: "/developers",
    external: false,
  },
  {
    num: "03",
    headline: ["Onboards Like", "Any Other App"],
    description:
      "With the SARAL Protocol SDK, users join with a mobile number or a social login. No seed phrases or wallet setup, so adoption never stalls.",
    metrics: ["SARAL SDK", "Mobile & Social", "Zero Seed Phrase"],
    image: "/images/section-validators.jpg",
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
    image: "/images/section-enterprise.jpg",
    imageCaption: "Publicly Auditable Consensus",
    href: "https://mstscan.com",
    external: true,
  },
];

export function EnterpriseStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const current = ITEMS[activeIndex];
  const dialStepDeg = 24;

  return (
    <section
      ref={sectionRef}
      aria-label="Built for Enterprise"
      className="relative w-full bg-[#0B0C0F] border-b border-[#262626] lg:h-[300vh]"
    >
      {/* Sticky Full-Screen Desktop Stage with Textured + Illustrated Backdrop */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex items-center overflow-hidden py-20 lg:py-0">
        {/* Background Layer 1: Subtle Crimson & Slate Radial Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 15% 50%, rgba(226, 43, 53, 0.08) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 85% 50%, rgba(30, 41, 59, 0.28) 0%, transparent 70%)",
          }}
        />
        {/* Background Layer 2: Subtle Architectural Dot-Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Background Layer 3: Film-Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />

        <div className="relative z-10 w-full flex items-center justify-between gap-8 pr-6 sm:pr-10 lg:pr-12">
          {/* Left: Giant Cropped Rotating Circular Dial */}
          <div className="hidden lg:flex items-center relative w-[220px] xl:w-[260px] h-[560px] shrink-0">
            <div
              className="absolute right-8 top-1/2 w-[520px] h-[520px] rounded-full border border-white/15 transition-transform duration-700 ease-out"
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
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "bg-[#e22b35] scale-100 opacity-100"
                            : "bg-[#374151] scale-75 opacity-0"
                        }`}
                      />
                      <span
                        className={`tracking-tight transition-all duration-300 ${
                          isActive
                            ? "text-[44px] xl:text-[52px] font-black text-[#ffffff] leading-none"
                            : "text-[18px] xl:text-[20px] font-light text-[#525866] hover:text-[#9AA3A6] leading-none"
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

          {/* Center: Editorial Headline, Description, Bold Borderless Metrics & Light CTA */}
          <div className="flex-1 px-6 sm:px-10 lg:px-4 max-w-[580px]">
            <div
              key={current.num}
              className="flex flex-col gap-6"
              style={{ animation: "fade-emerge 360ms ease-out both" }}
            >
              {/* Mobile Step Switcher */}
              <div className="flex lg:hidden items-center gap-3">
                {ITEMS.map((item, idx) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3 py-1 text-[12px] font-mono border rounded-full cursor-pointer ${
                      idx === activeIndex
                        ? "border-[#e22b35] text-[#ffffff] bg-[#e22b35]/15"
                        : "border-[#374151] text-[#9AA3A6]"
                    }`}
                  >
                    {item.num}
                  </button>
                ))}
              </div>

              <h2 className="text-[36px] sm:text-[46px] lg:text-[54px] font-black leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                <span className="block">{current.headline[0]}</span>
                <span className="block text-[#e22b35]">{current.headline[1]}</span>
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#c6cccd] max-w-[460px]">
                {current.description}
              </p>

              {/* Bold Borderless Metrics Strip (No Pill Boxes) */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-white/10">
                {current.metrics.map((metric, i) => (
                  <React.Fragment key={metric}>
                    <span className="text-[15px] font-bold tracking-tight text-[#ffffff]">
                      {metric}
                    </span>
                    {i < current.metrics.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-[#525866] font-light"
                      >
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Light Text Learn More Link */}
              <div className="pt-1">
                {current.external ? (
                  <a
                    href={current.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-[#E5E7EB] hover:text-[#ffffff] transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 text-[#E5E7EB]" />
                  </a>
                ) : (
                  <Link
                    href={current.href}
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-[#E5E7EB] hover:text-[#ffffff] transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 text-[#E5E7EB]" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right: Non-AI Editorial Photography Frame */}
          <div className="hidden lg:block w-[320px] xl:w-[380px] shrink-0">
            <div className="relative h-[400px] xl:h-[440px] w-full rounded-[12px] border border-white/15 overflow-hidden bg-[#131314]">
              <img
                key={current.num}
                src={current.image}
                alt={current.imageCaption}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                style={{ animation: "fade-emerge 400ms ease-out both" }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/90 via-transparent to-[#0B0C0F]/20"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#c6cccd]">
                  {current.imageCaption}
                </span>
                <span className="text-[11px] font-mono text-[#e22b35]">
                  {current.num}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
