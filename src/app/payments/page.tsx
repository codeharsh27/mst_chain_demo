"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Globe,
  Code2,
  CreditCard,
  Smartphone,
  Landmark,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

const HERO_CARDS = [
  {
    value: "~0.001",
    unit: "MSTC",
    description:
      "Predictable sub-cent fees for retail and enterprise settlement.",
    label: "NETWORK FEE",
  },
  {
    value: "~3.0 s",
    unit: "PoSA",
    description:
      "Deterministic block finality built for real-time commerce.",
    label: "BLOCK FINALITY",
  },
  {
    value: "4",
    unit: "CLASSES",
    description:
      "Real estate, gold, land records, and carbon credits on-chain.",
    label: "ASSETS, ON-CHAIN",
  },
  {
    value: "O USD",
    unit: "PLANNED",
    description:
      "Programmable stable value for cross-border merchant settlement.",
    label: "CHAINPAY RAIL",
  },
];

const RWA_ASSETS = [
  {
    num: "01",
    title: "Real estate.",
    tag: "Fractional Deeds",
    backHeadline: "Fractional property, settled on-chain.",
    backBody:
      "Record property deeds, fractional SPV ownership, and automated rental distributions on a transparent, audit-ready EVM ledger.",
  },
  {
    num: "02",
    title: "Gold & commodities.",
    tag: "Custody Proof",
    backHeadline: "Physical bullion, backed 1:1 on MST.",
    backBody:
      "Issue commodity-backed tokens tied to vaulted reserves with verifiable custody attestations and instant peer-to-peer settlement.",
  },
  {
    num: "03",
    title: "Land records.",
    tag: "Immutable Registry",
    backHeadline: "Tamper-proof registries for land titles.",
    backBody:
      "Eliminate duplicate-sale fraud with cryptographically signed land deeds, municipal verification, and immutable transfer histories.",
  },
  {
    num: "04",
    title: "Carbon credits.",
    tag: "Verified Lifecycle",
    backHeadline: "Transparent issuance and retirement.",
    backBody:
      "Track serialized environmental credits from issuance through public retirement to prevent double counting across ESG audits.",
  },
];

const PAYMENT_RAILS = [
  { label: "Checkout", icon: Globe, offset: "sm:translate-y-9" },
  { label: "API", icon: Code2, offset: "sm:translate-y-3" },
  { label: "ChainPay", icon: CreditCard, offset: "sm:translate-y-0" },
  { label: "SDK", icon: Smartphone, offset: "sm:translate-y-3" },
  { label: "Treasury", icon: Landmark, offset: "sm:translate-y-9" },
];

function RwaWireframe({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
        className="w-full max-w-[180px] h-auto mx-auto opacity-85"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <ellipse
            key={i}
            cx="110"
            cy="110"
            rx="74"
            ry="32"
            transform={`rotate(${i * 12.85} 110 110)`}
            stroke="rgba(255, 165, 170, 0.42)"
            strokeWidth="1"
          />
        ))}
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
        className="w-full max-w-[180px] h-auto mx-auto opacity-85"
      >
        {Array.from({ length: 9 }).map((_, i) => {
          const r = 24 + i * 7;
          return (
            <polygon
              key={i}
              points={`110,${110 - r} ${110 + r * 0.866},${110 - r * 0.5} ${110 + r * 0.866},${110 + r * 0.5} 110,${110 + r} ${110 - r * 0.866},${110 + r * 0.5} ${110 - r * 0.866},${110 - r * 0.5}`}
              transform={`rotate(${i * 8} 110 110)`}
              stroke="rgba(255, 165, 170, 0.42)"
              strokeWidth="1"
            />
          );
        })}
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
        className="w-full max-w-[180px] h-auto mx-auto opacity-85"
      >
        {Array.from({ length: 10 }).map((_, i) => {
          const s = 30 + i * 11;
          return (
            <rect
              key={i}
              x={110 - s / 2}
              y={110 - s / 2}
              width={s}
              height={s}
              rx="4"
              transform={`rotate(${i * 9} 110 110)`}
              stroke="rgba(255, 165, 170, 0.42)"
              strokeWidth="1"
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className="w-full max-w-[180px] h-auto mx-auto opacity-85"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <circle
          key={i}
          cx={110 + Math.cos((i * Math.PI) / 6) * 26}
          cy={110 + Math.sin((i * Math.PI) / 6) * 26}
          r="50"
          stroke="rgba(255, 165, 170, 0.38)"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

export default function PaymentsPage() {
  const { isLight } = useTheme();
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const rwaRef = useRef<HTMLElement>(null);
  const chainPayRef = useRef<HTMLElement>(null);
  const stablecoinRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets: Array<[string, HTMLElement | null]> = [
      ["rwa", rwaRef.current],
      ["chainpay", chainPayRef.current],
      ["stablecoin", stablecoinRef.current],
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = entry.target.getAttribute("data-section-key");
          if (key) {
            setRevealed((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach(([key, el]) => {
      if (!el) return;
      el.setAttribute("data-section-key", key);
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip">
        {/* 1. Hero — Clean payment_bg.jpg + Spacious Centered Headline + Bottom Hairline Strip */}
        <section
          aria-label="Real Assets and Real Payments"
          className="relative w-full min-h-screen flex flex-col justify-between pt-20 overflow-hidden"
        >
          {/* Hero Background: Clean payment_bg.png in Night mode, Crisp Crimson Halftone Dots in Light mode */}
          {isLight ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(226, 43, 53, 0.34) 2.2px, transparent 2.2px)",
                  backgroundSize: "18px 18px",
                  maskImage:
                    "radial-gradient(ellipse 42% 85% at 0% 42%, black 15%, transparent 78%), radial-gradient(ellipse 42% 85% at 100% 58%, black 15%, transparent 78%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 42% 85% at 0% 42%, black 15%, transparent 78%), radial-gradient(ellipse 42% 85% at 100% 58%, black 15%, transparent 78%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f7f6f2]"
              />
            </>
          ) : (
            <img
              src="/images/assets/payment_bg.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
            />
          )}

          {/* Spacious Centered Headline Stage */}
          <div className="relative z-10 editorial-container flex-1 flex flex-col items-center justify-center py-20 lg:py-28">
            <h1
              className="text-center text-[42px] sm:text-[60px] lg:text-[74px] font-black uppercase leading-[0.98] tracking-[-0.03em] max-w-[820px]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              <span className="block text-[#ffffff]">REAL ASSETS.</span>
              <span className="block text-[#e22b35]">REAL PAYMENTS.</span>
            </h1>

            <p className="mt-5 text-center text-[15px] sm:text-[16.5px] leading-[1.6] text-[#c6cccd] max-w-[540px]">
              Tokenise real-world assets, accept payments and settle value on a
              fast, low-fee Layer-1.
            </p>

            {/* Centered Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <BrandButton href="/enterprise#contact" tone="light" size="lg">
                Book a demo
              </BrandButton>
              <BrandButton href="/enterprise" tone="dark" size="lg">
                Enterprise
              </BrandButton>
            </div>
          </div>

          {/* Bottom Full-Width Hairline Telemetry Bar */}
          <div
            className={`relative z-10 w-full border-t backdrop-blur-md ${
              isLight
                ? "border-black/10 bg-white/80"
                : "border-white/15 bg-[#050608]/75"
            }`}
          >
            <div
              className={`grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 ${
                isLight ? "divide-black/10" : "divide-white/15"
              }`}
            >
              {HERO_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="flex flex-col justify-center px-6 py-4 sm:px-8 sm:py-5 lg:px-10"
                >
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#9AA3A6]">
                    {card.label}
                  </span>
                  <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                    <span className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#ffffff]">
                      {card.value}
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#e22b35]">
                      {card.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Tokenised Real-World Assets */}
        <section
          ref={rwaRef}
          aria-label="Tokenised Real-World Assets"
          className={`relative w-full py-20 lg:py-28 border-t overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-blueprint-ticks ${
              isLight ? "opacity-[0.2]" : "opacity-[0.24]"
            }`}
          />
          <div className="relative z-10 editorial-container flex flex-col gap-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h2
                  style={{
                    clipPath: revealed.rwa
                      ? "inset(0 0 0 0)"
                      : "inset(0 0 100% 0)",
                    transform: revealed.rwa
                      ? "translateY(0)"
                      : "translateY(16px)",
                    opacity: revealed.rwa ? 1 : 0,
                  }}
                  className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.06] tracking-[-0.025em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  Assets, <span className="text-[#e22b35]">on-chain.</span>
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#9AA3A6] max-w-[540px]">
                  Tokenise physical and financial instruments with verifiable
                  custody, fractional ownership, and audit-ready state.
                </p>
              </div>

              <a
                href="https://docs.mstblockchain.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#e22b35] hover:underline shrink-0"
              >
                <span>RWA template in the Vibe Kit</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card 3D Flip Grid Matching Crimson Wireframe Aesthetic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {RWA_ASSETS.map((asset, idx) => (
                <div
                  key={asset.num}
                  style={{
                    perspective: "1200px",
                    transitionDelay: `${idx * 80}ms`,
                  }}
                  className={`group h-[400px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed.rwa
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <div className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                    {/* Front Face: Crimson Wireframe Card */}
                    <div
                      className="theme-keep-dark absolute inset-0 rounded-[20px] border border-white/15 p-7 sm:p-8 flex flex-col justify-between overflow-hidden [backface-visibility:hidden]"
                      style={{
                        background:
                          "linear-gradient(160deg, #1b0609 0%, #5c0f17 48%, #9e1722 100%)",
                      }}
                    >
                      <div className="pt-2">
                        <RwaWireframe index={idx} />
                      </div>

                      <div className="relative z-10">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/65">
                          {asset.num} · {asset.tag}
                        </span>
                        <h3 className="mt-1.5 text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-white">
                          {asset.title}
                        </h3>
                      </div>
                    </div>

                    {/* Back Face: Clean Editorial Copy + BrandButton CTA */}
                    <div
                      className={`absolute inset-0 rounded-[20px] border p-7 sm:p-8 flex flex-col justify-between overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                        isLight
                          ? "bg-white border-black/15 shadow-[0_18px_42px_rgba(15,23,42,0.08)]"
                          : "bg-[#0B0D12] border-white/15 shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                          {asset.num} · {asset.tag}
                        </span>
                        <h3 className="mt-4 text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#ffffff]">
                          {asset.backHeadline}
                        </h3>
                        <p className="mt-4 text-[14.5px] leading-[1.65] text-[#9AA3A6]">
                          {asset.backBody}
                        </p>
                      </div>

                      <div className="pt-4">
                        <BrandButton
                          href="https://docs.mstblockchain.com/"
                          external
                          tone={isLight ? "dark" : "light"}
                          size="compact"
                        >
                          Learn more
                        </BrandButton>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Payments — ChainPay Convergence Funnel */}
        <section
          ref={chainPayRef}
          aria-label="Payments with ChainPay"
          className={`relative w-full py-20 lg:py-28 border-t overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-micro-dots ${
              isLight ? "opacity-[0.22]" : "opacity-[0.14]"
            }`}
          />

          <div className="relative z-10 editorial-container">
            <div className="relative max-w-[920px] mx-auto flex flex-col items-center">
              {/* Background Curved Convergence Lines (Connected from top tiles to bottom MST Hub) */}
              <svg
                viewBox="0 0 800 540"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-x-0 top-[48px] h-[calc(100%-136px)] w-full z-0"
              >
                <defs>
                  <linearGradient id="chainpay-flow" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={isLight ? "#64748b" : "#94a3b8"}
                      stopOpacity="0.6"
                    />
                    <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.55" />
                    <stop offset="75%" stopColor="#e22b35" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#ff4d57" stopOpacity="1" />
                  </linearGradient>
                </defs>
                {/* 5 Symmetrical Bezier Paths Converging from Rail Tiles into Central MST Hub */}
                <path
                  d="M 80 44 C 80 230, 386 330, 392 540"
                  stroke="url(#chainpay-flow)"
                  strokeWidth="1.75"
                />
                <path
                  d="M 240 20 C 240 210, 391 330, 396 540"
                  stroke="url(#chainpay-flow)"
                  strokeWidth="1.75"
                />
                <path
                  d="M 400 0 L 400 540"
                  stroke="url(#chainpay-flow)"
                  strokeWidth="1.75"
                />
                <path
                  d="M 560 20 C 560 210, 409 330, 404 540"
                  stroke="url(#chainpay-flow)"
                  strokeWidth="1.75"
                />
                <path
                  d="M 720 44 C 720 230, 414 330, 408 540"
                  stroke="url(#chainpay-flow)"
                  strokeWidth="1.75"
                />
              </svg>

              {/* Top Arc: 5 Payment Rail Tiles */}
              <div
                className={`relative z-10 w-full max-w-[780px] grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-5 justify-items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed.chainpay
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-6"
                }`}
              >
                {PAYMENT_RAILS.map((rail) => {
                  const Icon = rail.icon;
                  return (
                    <div
                      key={rail.label}
                      className={`w-[90px] h-[90px] sm:w-[98px] sm:h-[98px] rounded-[18px] border flex flex-col items-center justify-center gap-2 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 ${rail.offset} ${
                        isLight
                          ? "bg-white/95 border-black/10 shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
                          : "bg-[#0D1016]/90 border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
                      }`}
                    >
                      <Icon className="w-5 h-5 text-[#e22b35]" />
                      <span className="font-mono text-[11px] font-medium text-[#ffffff]">
                        {rail.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Center Stage: Headline, Copy, Telemetry & CTA */}
              <div
                className={`relative z-10 mt-16 sm:mt-20 px-8 py-6 rounded-full flex flex-col items-center text-center transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isLight
                    ? "bg-[radial-gradient(ellipse_at_center,rgba(247,246,242,0.94)_45%,transparent_100%)]"
                    : "bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.9)_45%,transparent_100%)]"
                } ${
                  revealed.chainpay
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[0.97]"
                }`}
              >
                <h2
                  style={{
                    clipPath: revealed.chainpay
                      ? "inset(0 0 0 0)"
                      : "inset(0 0 100% 0)",
                    transform: revealed.chainpay
                      ? "translateY(0)"
                      : "translateY(16px)",
                    opacity: revealed.chainpay ? 1 : 0,
                  }}
                  className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.04] tracking-[-0.025em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  Payments that{" "}
                  <span className="text-[#e22b35]">settle fast.</span>
                </h2>

                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#9AA3A6] max-w-[460px]">
                  ChainPay is a crypto payment gateway with ultra-low fees for
                  merchants and enterprises.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[12px] text-[#c6cccd]">
                  <span>
                    <strong className="text-[#ffffff] font-semibold">
                      ~0.001 MSTC
                    </strong>{" "}
                    average network fee
                  </span>
                  <span className="text-[#e22b35]">·</span>
                  <span>
                    <strong className="text-[#ffffff] font-semibold">
                      ~3 s
                    </strong>{" "}
                    block time
                  </span>
                </div>

                <div className="mt-7">
                  <BrandButton
                    href="https://product.mstblockchain.com/"
                    external
                    tone={isLight ? "dark" : "light"}
                    size="default"
                  >
                    Explore ChainPay
                  </BrandButton>
                </div>
              </div>

              {/* Bottom Central Settlement Hub */}
              <div
                className={`relative z-10 mt-14 sm:mt-16 flex flex-col items-center transition-all duration-700 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed.chainpay
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-5 rounded-full bg-[#e22b35]/35 blur-[28px]"
                />
                <div
                  className={`relative px-6 py-3.5 rounded-[16px] border flex items-center justify-center shadow-[0_14px_36px_rgba(226,43,53,0.32)] ${
                    isLight
                      ? "bg-white border-[#e22b35]/40"
                      : "bg-[#0B0D12] border-[#e22b35]/55"
                  }`}
                >
                  <img
                    src={
                      isLight
                        ? "/images/assets/mst_light_logo.png"
                        : "/images/assets/mst_logo.png"
                    }
                    alt="MST Chain"
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <span className="mt-3.5 text-[14px] font-bold tracking-[-0.01em] text-[#ffffff]">
                  MST Chain
                </span>
                <span className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9AA3A6]">
                  Layer-1 Settlement
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Stablecoin — 5-Card Asymmetric Bento Grid */}
        <section
          ref={stablecoinRef}
          aria-label="Stablecoin and Settlement"
          className={`relative w-full py-20 lg:py-28 border-t overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.28] bg-scanlines"
          />

          <div className="relative z-10 editorial-container flex flex-col gap-12">
            {/* Centered Editorial Header */}
            <div className="max-w-[620px] mx-auto text-center">
              <h2
                style={{
                  clipPath: revealed.stablecoin
                    ? "inset(0 0 0 0)"
                    : "inset(0 0 100% 0)",
                  transform: revealed.stablecoin
                    ? "translateY(0)"
                    : "translateY(16px)",
                  opacity: revealed.stablecoin ? 1 : 0,
                }}
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.06] tracking-[-0.025em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                Stable <span className="text-[#e22b35]">value.</span>
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#9AA3A6]">
                Programmable dollar-denominated settlement and treasury rails
                built on MST Layer-1.
              </p>
            </div>

            {/* 5-Card Asymmetric Bento Grid (Tighter spacing: gap-3.5) */}
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-3.5">
              {/* Card 1: O USD (Planned) — Top Left (2 cols) */}
              <div
                className={`lg:col-span-2 relative overflow-hidden rounded-[18px] border p-6 flex flex-col justify-between min-h-[260px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed.stablecoin
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_28px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/40"
                    : "bg-[#0A0C11] border-white/12 hover:border-[#e22b35]/45"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#ffffff]">
                      O USD
                    </h3>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                      Planned
                    </span>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#9AA3A6]">
                    Programmable stablecoin on MST for treasury and RWA payouts.
                  </p>
                </div>

                {/* Circuit Hub Emblem */}
                <div className="relative h-[140px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 130"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full"
                  >
                    <path
                      d="M20 65 H90 M170 65 H240 M130 12 V38 M130 92 V118"
                      stroke={
                        isLight
                          ? "rgba(17,19,24,0.14)"
                          : "rgba(255,255,255,0.14)"
                      }
                      strokeWidth="1.2"
                    />
                  </svg>
                  <div className="theme-keep-dark relative w-16 h-16 rounded-[16px] bg-gradient-to-br from-[#e22b35] to-[#7c111a] border border-[#ff6b74]/50 shadow-[0_0_34px_rgba(226,43,53,0.45)] flex items-center justify-center">
                    <span className="font-mono text-[14px] font-bold tracking-[0.04em] text-white">
                      O USD
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Cross-Border Settlement — Top Right Wide (4 cols) */}
              <div
                style={{ transitionDelay: "80ms" }}
                className={`lg:col-span-4 relative overflow-hidden rounded-[18px] border p-6 flex flex-col justify-between min-h-[260px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed.stablecoin
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_28px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/40"
                    : "bg-[#0A0C11] border-white/12 hover:border-[#e22b35]/45"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-12 w-[320px] h-[200px] rounded-full bg-[#e22b35]/15 blur-[60px]"
                />
                <div className="relative z-10 max-w-[460px]">
                  <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#ffffff]">
                    Cross-Border Settlement
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#9AA3A6]">
                    Stable value for cross-border and merchant settlement with
                    ~3s block finality and predictable ~0.001 MSTC fees.
                  </p>
                </div>

                {/* Settlement Velocity Line Chart */}
                <div className="relative z-10 h-[145px] w-full pt-4">
                  <div
                    className={`absolute right-[24%] top-1 rounded-[10px] border px-3 py-1.5 text-center ${
                      isLight
                        ? "bg-[#F7F6F2] border-black/10"
                        : "bg-[#141720] border-[#e22b35]/40"
                    }`}
                  >
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#9AA3A6]">
                      Finality
                    </span>
                    <span className="font-mono text-[13px] font-bold text-[#e22b35]">
                      ~3.0 s
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 600 130"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="w-full h-full"
                  >
                    <defs>
                      <linearGradient
                        id="settlement-area"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#e22b35"
                          stopOpacity="0.28"
                        />
                        <stop
                          offset="100%"
                          stopColor="#e22b35"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="0,108 75,78 135,102 200,102 265,78 335,88 415,52 475,72 545,42 600,18 600,130 0,130"
                      fill="url(#settlement-area)"
                    />
                    <polyline
                      points="0,108 75,78 135,102 200,102 265,78 335,88 415,52 475,72 545,42 600,18"
                      stroke="#e22b35"
                      strokeWidth="2.2"
                    />
                    {[
                      [75, 78],
                      [200, 102],
                      [335, 88],
                      [415, 52],
                      [545, 42],
                    ].map(([cx, cy]) => (
                      <circle
                        key={`${cx}-${cy}`}
                        cx={cx}
                        cy={cy}
                        r="4"
                        fill="#ffffff"
                        stroke="#e22b35"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Card 3: Ready-to-Use SDKs — Bottom Left (2 cols) */}
              <div
                style={{ transitionDelay: "140ms" }}
                className={`lg:col-span-2 relative overflow-hidden rounded-[18px] border p-6 flex flex-col justify-between min-h-[260px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed.stablecoin
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_28px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/40"
                    : "bg-[#0A0C11] border-white/12 hover:border-[#e22b35]/45"
                }`}
              >
                <div>
                  <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#ffffff]">
                    Ready-to-Use SDKs
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#9AA3A6]">
                    EVM-compatible tooling and Vibe Kit templates for rapid
                    integration.
                  </p>
                </div>

                {/* Isometric Stacked Protocol Layers */}
                <div className="h-[130px] flex items-center justify-center pt-2">
                  <svg
                    viewBox="0 0 180 120"
                    fill="none"
                    aria-hidden="true"
                    className="w-[156px] h-auto"
                  >
                    {[84, 68, 52, 36, 20].map((y, idx) => (
                      <polygon
                        key={y}
                        points={`90,${y} 142,${y + 20} 90,${y + 40} 38,${y + 20}`}
                        fill={
                          idx === 4
                            ? "#e22b35"
                            : isLight
                              ? "rgba(17,19,24,0.08)"
                              : "rgba(255,255,255,0.07)"
                        }
                        stroke={
                          idx === 4
                            ? "#ff6b74"
                            : isLight
                              ? "rgba(17,19,24,0.2)"
                              : "rgba(255,255,255,0.22)"
                        }
                        strokeWidth="1.2"
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Card 4: Global Validator Mesh — Bottom Center (2 cols) */}
              <div
                style={{ transitionDelay: "200ms" }}
                className={`lg:col-span-2 relative overflow-hidden rounded-[18px] border p-6 flex flex-col justify-between min-h-[260px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed.stablecoin
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_28px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/40"
                    : "bg-[#0A0C11] border-white/12 hover:border-[#e22b35]/45"
                }`}
              >
                <div>
                  <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#ffffff]">
                    Global Validator Mesh
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#9AA3A6]">
                    Decentralized PoSA consensus for transparent, tamper-proof
                    settlement.
                  </p>
                </div>

                {/* Dotted Mesh + Connected Nodes */}
                <div className="relative h-[130px] rounded-[12px] overflow-hidden">
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-micro-dots ${
                      isLight ? "opacity-[0.35]" : "opacity-[0.22]"
                    }`}
                  />
                  <svg
                    viewBox="0 0 240 120"
                    fill="none"
                    aria-hidden="true"
                    className="relative z-10 w-full h-full"
                  >
                    <path
                      d="M36 86 L92 34 L152 68 L206 38 M92 34 L118 92 L152 68 M36 86 L118 92"
                      stroke="#e22b35"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                    />
                    {[
                      [36, 86],
                      [92, 34],
                      [118, 92],
                      [152, 68],
                      [206, 38],
                    ].map(([cx, cy]) => (
                      <circle
                        key={`${cx}-${cy}`}
                        cx={cx}
                        cy={cy}
                        r="4.5"
                        fill="#ffffff"
                        stroke="#e22b35"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Card 5: Audit-Ready Reserves — Bottom Right (2 cols) */}
              <div
                style={{ transitionDelay: "260ms" }}
                className={`lg:col-span-2 relative overflow-hidden rounded-[18px] border p-6 flex flex-col justify-between min-h-[260px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed.stablecoin
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_28px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/40"
                    : "bg-[#0A0C11] border-white/12 hover:border-[#e22b35]/45"
                }`}
              >
                <div>
                  <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#ffffff]">
                    Audit-Ready Reserves
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#9AA3A6]">
                    Built for verifiable backing, predictable fees, and
                    enterprise compliance.
                  </p>
                </div>

                {/* 3 Vertical Pillars + Floating Attestation Diamond */}
                <div className="h-[130px] flex items-end justify-center gap-4 pt-2">
                  <div className="w-10 h-[72px] rounded-t-[10px] bg-gradient-to-b from-[#e22b35]/80 to-[#2a070b] border-t border-white/40" />
                  <div className="relative flex flex-col items-center">
                    <span className="mb-2 w-5 h-5 rotate-45 bg-[#e22b35] border border-white/60 shadow-[0_0_18px_rgba(226,43,53,0.65)]" />
                    <div className="w-10 h-[56px] rounded-t-[10px] bg-gradient-to-b from-[#e22b35]/70 to-[#2a070b] border-t border-white/40" />
                  </div>
                  <div className="w-10 h-[88px] rounded-t-[10px] bg-gradient-to-b from-[#e22b35]/90 to-[#2a070b] border-t border-white/40" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
