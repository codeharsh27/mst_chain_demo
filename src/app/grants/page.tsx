"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Terminal,
  ShieldCheck,
  Rocket,
  X,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

const APPLY_URL = "https://forms.gle/4iZst79GuCS8zs6YA";

interface GrantTrack {
  id: "init" | "build" | "scale";
  eyebrow: string;
  fnName: string;
  amount: string;
  stage: string;
  description: string;
  activities: string[];
  deliverables: string[];
  cta: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
}

const GRANT_TRACKS: GrantTrack[] = [
  {
    id: "init",
    eyebrow: "MST BLOCKCHAIN",
    fnName: "initGrant()",
    amount: "UP TO $1,000",
    stage: "01 · Prototype",
    description:
      "Ideal for developers exploring new ideas, conducting experiments, or building early-stage prototypes on the MST Blockchain.",
    activities: [
      "MST Blockchain onboarding & academy sessions",
      "Technical mentorship (group & 1:1)",
      "Architecture review by MST engineering",
      "Testnet optimization and debugging",
      "Integration with ecosystem tools",
      "Weekly progress tracking via Google Meet",
    ],
    deliverables: [
      "Working prototype (dApp or smart contract)",
      "GitHub repository with structured codebase",
      "Testnet deployment on MST Blockchain",
      "Basic technical documentation",
    ],
    cta: "APPLY FOR INIT GRANT",
    image: "/images/section-developers.jpg",
    icon: Terminal,
  },
  {
    id: "build",
    eyebrow: "MST BLOCKCHAIN",
    fnName: "buildGrant()",
    amount: "UP TO $10,000",
    stage: "02 · Testnet & Audit",
    description:
      "Designed for testnet-ready projects with functional prototypes and a comprehensive technical execution roadmap.",
    activities: [
      "Deep technical architecture refinement",
      "Code refactoring and performance optimization",
      "Security review & vulnerability assessment",
      "Product usability and UX flow improvements",
      "Controlled user pilot testing (Closed Beta)",
      "Feedback-driven iteration based on real data",
    ],
    deliverables: [
      "Stable, production-quality testnet application",
      "Finalized system architecture documentation",
      "Security assessment report & fixes",
      "User pilot results and insights report",
      "Mainnet readiness approval checklist",
    ],
    cta: "APPLY FOR BUILD GRANT",
    image: "/images/section-architecture.jpg",
    icon: ShieldCheck,
  },
  {
    id: "scale",
    eyebrow: "MST BLOCKCHAIN",
    fnName: "scaleGrant()",
    amount: "UP TO $50,000",
    stage: "03 · Mainnet & Scale",
    description:
      "Targeting production-ready applications with established teams and infrastructure ready for global scaling.",
    activities: [
      "Mainnet deployment and live system launch",
      "Governance and engineering final approval",
      "Scalability monitoring and infra tuning",
      "Go-To-Market (GTM) strategy execution",
      "Community building and user acquisition",
      "Ecosystem partnership integrations",
    ],
    deliverables: [
      "Fully deployed Mainnet application",
      "Verified real-user traction metrics",
      "Live community and growth channels",
      "GTM execution report with results",
      "Long-term scaling roadmap",
    ],
    cta: "APPLY FOR SCALE GRANT",
    image: "/images/grant-scale.jpg",
    icon: Rocket,
  },
];

const ECOSYSTEM_PILLARS = [
  "initGrant()",
  "buildGrant()",
  "scaleGrant()",
  "Engineering Review",
  "Security Audit",
  "GTM Launch",
];

function SectionTexture({
  variant,
  isLight,
}: {
  variant: "dots" | "ticks" | "lines";
  isLight: boolean;
}) {
  const patternClass =
    variant === "dots"
      ? `bg-micro-dots ${isLight ? "invert opacity-[0.16]" : "opacity-[0.20]"}`
      : variant === "ticks"
        ? `bg-blueprint-ticks ${isLight ? "opacity-[0.5]" : "opacity-[0.6]"}`
        : `bg-scanlines ${isLight ? "invert opacity-[0.18]" : "opacity-[0.24]"}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className={`absolute inset-0 ${patternClass}`} />
      <div
        className={`absolute inset-0 bg-film-grain ${
          isLight ? "opacity-[0.03]" : "opacity-[0.04]"
        }`}
      />
    </div>
  );
}

export default function GrantsPage() {
  const { isLight } = useTheme();
  const [selectedTrack, setSelectedTrack] = useState<"init" | "build" | "scale">(
    "build",
  );
  const [detailTrack, setDetailTrack] = useState<GrantTrack | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number>(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20 pb-0">
        {/* 1. Full-Viewport Asymmetric Bento Hero Grid */}
        <section
          aria-label="Grants Hero"
          className="relative w-full min-h-[calc(100vh-5rem)] flex items-stretch py-4 lg:py-6"
        >
          <SectionTexture variant="ticks" isLight={isLight} />

          <div className="relative z-10 editorial-container w-full flex-1 flex">
            <div className="w-full min-h-[calc(100vh-8rem)] grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Left Main Hero Card with Full-Bleed Architectural Background */}
              <div className="theme-keep-dark lg:col-span-8 relative min-h-[460px] rounded-[14px] overflow-hidden border border-white/15 bg-[#05070B] p-8 sm:p-10 lg:p-12 flex flex-col justify-end shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
                {/* Full-Bleed Generated Background Image */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <img
                    src="/images/grants-hero-bg.jpg"
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#05070B]/90 via-[#05070B]/55 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/92 via-[#05070B]/25 to-transparent" />
                </div>

                {/* Bottom-Left Display Headline + CTA */}
                <div className="relative z-10 max-w-[540px]">
                  <h1
                    className="text-[40px] sm:text-[54px] lg:text-[64px] font-bold leading-[1.02] tracking-[-0.03em] text-white"
                    style={{
                      fontFamily:
                        'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                    }}
                  >
                    <span className="block text-white/60 font-medium">
                      Grant Tracks
                    </span>
                    <span className="block">Fuel Your Vision.</span>
                  </h1>

                  <p className="mt-4 text-[15px] sm:text-[16.5px] leading-[1.6] text-[#C6CCCD]">
                    We provide the fuel for your decentralized vision. From
                    initial prototype to global scale, MST supports you at every
                    milestone.
                  </p>

                  <div className="mt-7">
                    <BrandButton
                      href={APPLY_URL}
                      external
                      tone="light"
                      size="default"
                    >
                      APPLY FOR GRANTS
                    </BrandButton>
                  </div>
                </div>
              </div>

              {/* Right Stacked Bento Column */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                {/* Top Crimson Metric Tile */}
                <a
                  href="#tracks"
                  className="theme-keep-dark group relative rounded-[14px] bg-[#e22b35] p-6 flex-1 min-h-[210px] flex flex-col justify-between overflow-hidden text-white shadow-[0_18px_45px_rgba(226,43,53,0.28)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {/* Subtle Dot Matrix Pattern */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 opacity-25"
                    style={{
                      backgroundImage:
                        "radial-gradient(#000000 3.5px, transparent 3.5px)",
                      backgroundSize: "16px 16px",
                    }}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <span className="text-[16px] font-semibold leading-[1.25]">
                      Funding Up To
                      <br />
                      Per Team
                    </span>
                    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <div className="relative z-10 text-right">
                    <span className="text-[52px] sm:text-[60px] font-black leading-none tracking-[-0.03em]">
                      $50<span className="text-[28px] font-bold">K</span>
                    </span>
                  </div>
                </a>

                {/* Bottom Visual + Tracks Summary Tile */}
                <a
                  href="#tracks"
                  className="theme-keep-dark group relative flex-[1.25] min-h-[260px] rounded-[14px] border border-white/15 overflow-hidden p-4 flex flex-col justify-end bg-[#071124] transition-colors hover:border-[#e22b35]/60"
                >
                  {/* Visual Background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                  >
                    <img
                      src="/images/grants-hero.png"
                      alt=""
                      className="h-full w-full object-cover object-left-bottom opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/45 to-transparent" />
                  </div>

                  {/* Floating Glass Inset Card */}
                  <div className="relative z-10 rounded-[10px] border border-white/15 bg-[#0B0E16]/90 backdrop-blur-md p-4 flex flex-col gap-3">
                    <div className="grid grid-cols-3 gap-2 text-left">
                      <div>
                        <span className="block font-sans text-[10px] text-[#e22b35]">
                          initGrant()
                        </span>
                        <span className="font-sans text-[13px] font-bold text-white">
                          $1,000
                        </span>
                      </div>
                      <div>
                        <span className="block font-sans text-[10px] text-[#e22b35]">
                          buildGrant()
                        </span>
                        <span className="font-sans text-[13px] font-bold text-white">
                          $10,000
                        </span>
                      </div>
                      <div>
                        <span className="block font-sans text-[10px] text-[#e22b35]">
                          scaleGrant()
                        </span>
                        <span className="font-sans text-[13px] font-bold text-white">
                          $50,000
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white/90">
                        Explore 3 Grant Tracks
                      </span>
                      <span className="w-7 h-7 rounded-[6px] bg-[#e22b35] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Grant Tracks Section — Architectural 3-Card Showcase */}
        <section
          id="tracks"
          aria-label="Grant Tracks"
          className={`relative w-full py-20 lg:py-28 border-t border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="dots" isLight={isLight} />

          <div className="relative z-10 editorial-container flex flex-col gap-12">
            {/* Split Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 flex flex-col items-start gap-5">
                <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-bold leading-[1.08] tracking-[-0.025em] text-[#ffffff]">
                  GRANT TRACKS.
                  <span className="block text-[#9AA3A6] font-medium">
                    Built for every milestone.
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-5 flex flex-col items-start gap-4">
                <p className="text-[14.5px] leading-[1.6] text-[#9AA3A6]">
                  We provide the fuel for your decentralized vision. From
                  initial prototype to global scale, MST supports you at every
                  milestone.
                </p>
              </div>
            </div>

            {/* 3 Pricing-Style Grant Track Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {GRANT_TRACKS.map((track) => {
                const isActive = selectedTrack === track.id;
                const dollarAmount = track.amount.replace("UP TO ", "");

                const topPanelBg = isLight
                  ? isActive
                    ? "bg-[radial-gradient(120%_90%_at_85%_10%,rgba(226,43,53,0.22),transparent_60%),radial-gradient(80%_70%_at_15%_90%,rgba(226,43,53,0.10),transparent_60%),linear-gradient(160deg,#FFF5F5_0%,#F4F2F7_100%)] border border-black/[0.06]"
                    : "bg-[linear-gradient(160deg,#F7F7F9_0%,#EFEFEF_100%)] border border-black/[0.05]"
                  : isActive
                    ? "bg-[radial-gradient(120%_90%_at_85%_10%,rgba(226,43,53,0.34),transparent_62%),radial-gradient(80%_70%_at_15%_90%,rgba(226,43,53,0.14),transparent_60%),linear-gradient(160deg,#1A1215_0%,#10131A_100%)] border border-white/[0.08]"
                    : "bg-[radial-gradient(100%_80%_at_85%_10%,rgba(255,255,255,0.06),transparent_60%),linear-gradient(160deg,#151820_0%,#0E1117_100%)] border border-white/[0.06]";

                return (
                  <article
                    key={track.id}
                    id={track.id}
                    onClick={() => setSelectedTrack(track.id)}
                    className={`group relative rounded-[24px] border p-2.5 flex flex-col cursor-pointer transition-all duration-300 ${
                      isLight
                        ? isActive
                          ? "bg-white border-black/15 shadow-[0_24px_60px_rgba(15,23,42,0.10)]"
                          : "bg-white border-black/10 shadow-[0_10px_30px_rgba(15,23,42,0.05)] hover:border-black/20"
                        : isActive
                          ? "bg-[#0B0D12] border-[#e22b35]/50 shadow-[0_28px_75px_rgba(0,0,0,0.65)]"
                          : "bg-[#080A0E] border-white/12 hover:border-white/25"
                    }`}
                  >
                    {/* Top Illustrated Pricing Box */}
                    <div className="theme-keep-dark relative overflow-hidden rounded-[18px] border border-white/10 bg-[#07090F] p-6 flex flex-col gap-5">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                      >
                        <img
                          src={track.image}
                          alt=""
                          className="h-full w-full object-cover object-center opacity-75 transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-[#06080D]/92 via-[#06080D]/74 to-[#06080D]/38" />
                      </div>

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <h3 className="font-sans text-[17px] font-semibold tracking-[-0.01em] text-white">
                          {track.fnName}
                        </h3>
                        <span className="font-sans text-[10.5px] uppercase tracking-[0.08em] text-[#e22b35] font-semibold">
                          {track.stage}
                        </span>
                      </div>

                      <div className="relative z-10 flex items-baseline gap-2">
                        <span className="text-[42px] sm:text-[46px] font-bold leading-none tracking-[-0.03em] text-white">
                          {dollarAmount}
                        </span>
                        <span className="text-[13px] font-medium text-white/65">
                          / up to
                        </span>
                      </div>

                      <p className="relative z-10 text-[13.5px] leading-[1.55] min-h-[63px] text-[#D1D5DB]">
                        {track.description}
                      </p>

                      <div
                        className="relative z-10 mt-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <BrandButton
                          href={APPLY_URL}
                          external
                          tone="light"
                          size="compact"
                          className="w-full"
                        >
                          {track.cta}
                        </BrandButton>
                      </div>
                    </div>

                    {/* Bottom Clean Circled-Check Feature List */}
                    <div className="px-4 pt-5 pb-3 flex flex-col gap-4">
                      <ul className="flex flex-col gap-3">
                        {track.deliverables.slice(0, 4).map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 text-[13px] leading-[1.45] ${
                              isLight ? "text-[#374151]" : "text-[#D1D5DB]"
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isActive ? "text-[#e22b35]" : "text-[#9AA3A6]"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Learn More Button */}
                      <div
                        className={`pt-3 border-t ${
                          isLight ? "border-black/8" : "border-white/10"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDetailTrack(track);
                          }}
                          className="w-full flex items-center justify-between font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9AA3A6] hover:text-[#e22b35] transition-colors cursor-pointer"
                        >
                          <span>Learn more</span>
                          <ArrowRight className="w-4 h-4 text-[#e22b35]" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Thin Progress Bar under Cards */}
            <div
              className={`w-full h-[2px] rounded-full overflow-hidden ${
                isLight ? "bg-black/10" : "bg-white/10"
              }`}
            >
              <div
                className="h-full bg-[#e22b35] transition-all duration-500"
                style={{
                  width:
                    selectedTrack === "init"
                      ? "33.33%"
                      : selectedTrack === "build"
                        ? "66.66%"
                        : "100%",
                }}
              />
            </div>
          </div>
        </section>

        {/* 3. Full-Viewport Ecosystem Statement + Stepped Interactive Cards */}
        <section
          aria-label="Ecosystem Support"
          className="relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-between pt-20 lg:pt-24 pb-0 overflow-hidden"
        >
          <SectionTexture variant="lines" isLight={isLight} />

          {/* Upper Editorial Statement + Bracketed Pillars */}
          <div className="relative z-10 editorial-container flex flex-col items-center text-center gap-10 my-auto py-8">
            <p className="max-w-[780px] text-[22px] sm:text-[28px] lg:text-[32px] font-medium leading-[1.3] tracking-[-0.02em] text-[#ffffff]">
              From early experiments on testnet to{" "}
              <span className="text-[#9AA3A6]">
                global mainnet launches, MST empowers Web3 builders to ship
                products that are
              </span>{" "}
              scalable, secure, and real-world ready.
            </p>

            <div className="flex flex-col items-center gap-5 w-full">
              <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9AA3A6]">
                SUPPORTED ACROSS EVERY STAGE
              </span>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {ECOSYSTEM_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="font-sans text-[13px] font-semibold text-[#ffffff] inline-flex items-center gap-2"
                  >
                    <span className="text-[#e22b35]">[</span>
                    <span>{pillar}</span>
                    <span className="text-[#e22b35]">]</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Stepped Cards (1st card red by default; hovered card turns red + lifts) */}
          <div className="relative z-10 editorial-container w-full pt-8">
            <div
              onMouseLeave={() => setHoveredStep(0)}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
            >
              {[
                {
                  href: APPLY_URL,
                  external: true,
                  tag: "Open Application",
                  title: "Apply for MST Grants",
                  subtitle: "Up to $50,000 per team",
                  restHeight: "h-[205px]",
                  activeHeight: "h-[245px]",
                },
                {
                  href: "#init",
                  external: false,
                  tag: "initGrant()",
                  title: "01 · Prototype",
                  subtitle: "Working dApp & testnet deployment",
                  restHeight: "h-[125px]",
                  activeHeight: "h-[220px]",
                },
                {
                  href: "#build",
                  external: false,
                  tag: "buildGrant()",
                  title: "02 · Audit & Beta",
                  subtitle: "Security review & closed user pilot",
                  restHeight: "h-[155px]",
                  activeHeight: "h-[235px]",
                },
                {
                  href: "#scale",
                  external: false,
                  tag: "scaleGrant()",
                  title: "03 · Mainnet Scale",
                  subtitle: "Live launch, traction & GTM growth",
                  restHeight: "h-[185px]",
                  activeHeight: "h-[250px]",
                },
              ].map((card, idx) => {
                const isRed = hoveredStep === idx;
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    onMouseEnter={() => setHoveredStep(idx)}
                    onFocus={() => setHoveredStep(idx)}
                    className={`rounded-t-[10px] border border-b-0 p-6 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isRed
                        ? `theme-keep-dark bg-[#e22b35] border-[#e22b35] text-white ${card.activeHeight}`
                        : isLight
                          ? `bg-white border-black/10 ${card.restHeight}`
                          : `bg-[#0B0D12] border-white/12 ${card.restHeight}`
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between transition-opacity duration-300 ${
                        isRed ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <span className="font-sans text-[10px] uppercase tracking-[0.12em] text-white/80">
                        {card.tag}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <h3
                        className={`text-[16px] font-bold tracking-[-0.01em] ${
                          isRed ? "text-white" : "text-[#ffffff]"
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`font-sans text-[11px] uppercase tracking-[0.06em] ${
                          isRed ? "text-white/80" : "text-[#9AA3A6]"
                        }`}
                      >
                        {card.subtitle}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Grant Specification Modal */}
      {detailTrack && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${detailTrack.fnName} details`}
          onClick={() => setDetailTrack(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-[2px] p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-[760px] max-h-[90vh] overflow-y-auto rounded-[14px] border shadow-[0_32px_90px_rgba(0,0,0,0.55)] ${
              isLight
                ? "bg-[#FAF9F6] border-black/12 text-[#111315]"
                : "bg-[#090B10] border-white/14 text-white"
            }`}
          >
            {/* Header */}
            <div
              className={`px-6 sm:px-8 py-6 border-b flex items-start justify-between gap-4 ${
                isLight ? "border-black/10" : "border-white/10"
              }`}
            >
              <div>
                <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-[#9AA3A6]">
                  {detailTrack.stage} · {detailTrack.amount}
                </span>
                <h3 className="mt-1.5 font-sans text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#ffffff]">
                  {detailTrack.fnName}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#9AA3A6] max-w-[560px]">
                  {detailTrack.description}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close details"
                onClick={() => setDetailTrack(null)}
                className={`w-8 h-8 rounded-[8px] border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  isLight
                    ? "border-black/12 text-[#111315] hover:bg-black/5"
                    : "border-white/12 text-[#9AA3A6] hover:text-white hover:border-white/25"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Clean Hairline-Divided 2-Column Spec */}
            <div
              className={`grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x ${
                isLight ? "divide-black/10" : "divide-white/10"
              }`}
            >
              <div className="p-6 sm:p-8">
                <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9AA3A6] mb-4">
                  Key Activities
                </h4>
                <ol className="flex flex-col gap-3">
                  {detailTrack.activities.map((activity, i) => (
                    <li
                      key={activity}
                      className={`flex items-baseline gap-3 text-[13.5px] leading-[1.5] ${
                        isLight ? "text-[#374151]" : "text-[#D1D5DB]"
                      }`}
                    >
                      <span className="font-sans text-[11px] text-[#9AA3A6] shrink-0">
                        0{i + 1}
                      </span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-6 sm:p-8">
                <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9AA3A6] mb-4">
                  Deliverables
                </h4>
                <ul className="flex flex-col gap-3">
                  {detailTrack.deliverables.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-[13.5px] leading-[1.5] ${
                        isLight ? "text-[#374151]" : "text-[#D1D5DB]"
                      }`}
                    >
                      <Check className="w-4 h-4 text-[#e22b35] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Minimal Footer Bar */}
            <div
              className={`px-6 sm:px-8 py-4 border-t flex flex-wrap items-center justify-between gap-4 ${
                isLight
                  ? "border-black/10 bg-black/[0.02]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <span className="font-sans text-[11.5px] text-[#9AA3A6]">
                {detailTrack.eyebrow} · {detailTrack.amount}
              </span>
              <BrandButton
                href={APPLY_URL}
                external
                tone={isLight ? "dark" : "light"}
                size="compact"
              >
                {detailTrack.cta}
              </BrandButton>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
