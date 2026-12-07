"use client";

import React from "react";
import {
  ArrowRight,
  Cpu,
  Dices,
  KeyRound,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ProtocolSpec {
  id: string;
  index: string;
  eyebrow: string;
  name: string;
  tagline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  steps: { label: string; detail: string }[];
  highlights: string[];
}

const PROTOCOLS: ProtocolSpec[] = [
  {
    id: "saral",
    index: "01",
    eyebrow: "Non-Custodial Onboarding",
    name: "SARAL Protocol",
    tagline: "Simplifying Web3 Access with Non-Custodial Key Infrastructure",
    description:
      "SARAL Protocol is a simplified SDK and Web Protocol designed for fast and rich user onboarding on-chain. It enables users to access blockchain applications using mobile numbers and Single Sign-On (SSO) providers such as Google, Facebook, and Twitter, reducing onboarding friction for Web3 applications.",
    ctaLabel: "Read SARAL Docs",
    ctaHref: "https://docs.mstblockchain.com/",
    external: true,
    icon: Smartphone,
    steps: [
      {
        label: "01 · Identity Sign-In",
        detail: "Mobile number or Google, Facebook & Twitter SSO",
      },
      {
        label: "02 · Non-Custodial Keys",
        detail: "Seedless key derivation without custody trade-offs",
      },
      {
        label: "03 · Instant On-Chain",
        detail: "Frictionless transaction signing on MST Layer-1",
      },
    ],
    highlights: ["Mobile & SSO Login", "Zero Seed Phrases", "SDK + Web Protocol"],
  },
  {
    id: "wasmify",
    index: "02",
    eyebrow: "ZK-Powered Execution Bridge",
    name: "WASMify",
    tagline:
      "Securely Connecting Blockchains to the Real World with ZK-Powered Trust",
    description:
      "WASMify is a protocol designed to bridge Web2 and Web3 logical processing while securing execution through blockchain transparency and finality. It enables applications to combine traditional system logic with decentralized verification for reliable and transparent operations.",
    ctaLabel: "Build with WASMify",
    ctaHref: "/developerhub",
    icon: Cpu,
    steps: [
      {
        label: "01 · Web2 Logic",
        detail: "Execute familiar system & business workloads",
      },
      {
        label: "02 · ZK Verification",
        detail: "Cryptographic proof of off-chain & WASM execution",
      },
      {
        label: "03 · On-Chain Finality",
        detail: "Anchored transparently on MST Layer-1",
      },
    ],
    highlights: ["Web2 ↔ Web3 Bridge", "ZK-Powered Trust", "Deterministic Finality"],
  },
  {
    id: "fortunx",
    index: "03",
    eyebrow: "Verifiable Randomness",
    name: "FortunX",
    tagline: "Commit. Reveal. Trust.",
    description:
      "FortunX is a decentralized randomness protocol that leverages cryptographic commit-reveal mechanisms to generate secure, tamper-resistant outcomes. By ensuring that values are committed before they are revealed, FortunX prevents participants and operators from influencing results, enabling transparent, verifiable, and trustworthy randomness for blockchain games, lotteries, raffles, and other applications powered by chance.",
    ctaLabel: "Integrate FortunX",
    ctaHref: "/developerhub",
    icon: Dices,
    steps: [
      {
        label: "01 · Commit",
        detail: "Participants lock cryptographic commitments on-chain",
      },
      {
        label: "02 · Reveal",
        detail: "Pre-committed values are revealed & verified",
      },
      {
        label: "03 · Trust",
        detail: "Tamper-resistant randomness for games, raffles & lotteries",
      },
    ],
    highlights: ["Commit-Reveal", "Tamper-Resistant", "Verifiable Outcomes"],
  },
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

export default function ProtocolsPage() {
  const { isLight } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* 1. Full-Viewport Protocols Hero */}
        <section
          aria-label="Protocols Hero"
          className={`relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-between py-14 lg:py-20 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="ticks" isLight={isLight} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(226,43,53,0.12),transparent_70%)]"
          />

          <div className="relative z-10 editorial-container my-auto flex flex-col items-center text-center max-w-[820px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e22b35]/35 bg-[#e22b35]/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              MST Protocol Stack
            </span>

            <h1
              className="mt-6 text-[48px] sm:text-[68px] lg:text-[84px] font-black uppercase leading-[0.95] tracking-[-0.03em] text-[#ffffff]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              PROTOCOLS<span className="text-[#e22b35]">.</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-[20px] leading-[1.6] text-[#9AA3A6] max-w-[580px]">
              Core technologies powering secure Web3 ecosystem.
            </p>
          </div>

          {/* Bottom 3 Protocol Quick-Jump Cards */}
          <div className="relative z-10 editorial-container w-full pt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PROTOCOLS.map((proto) => {
                const Icon = proto.icon;
                return (
                  <a
                    key={proto.id}
                    href={`/protocols/${proto.id}`}
                    className={`group rounded-[16px] border p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 ${
                      isLight
                        ? "bg-white border-black/12 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/60"
                        : "bg-[#0B0D12]/90 border-white/12 hover:border-[#e22b35]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#e22b35]">
                        {proto.index} · {proto.eyebrow}
                      </span>
                      <Icon className="w-4 h-4 text-[#9AA3A6] group-hover:text-[#e22b35] transition-colors" />
                    </div>

                    <div>
                      <h2 className="text-[20px] font-bold tracking-[-0.015em] text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                        {proto.name}
                      </h2>
                      <p className="mt-1.5 text-[13px] leading-[1.5] text-[#9AA3A6] line-clamp-2">
                        {proto.tagline}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Dedicated Protocol Deep-Dives: SARAL Protocol, WASMify, FortunX */}
        {PROTOCOLS.map((proto, idx) => {
          const Icon = proto.icon;
          const isReversed = idx % 2 === 1;
          const textureVariant =
            idx === 0 ? "dots" : idx === 1 ? "lines" : "ticks";

          return (
            <section
              key={proto.id}
              id={proto.id}
              aria-label={proto.name}
              className={`relative w-full py-20 lg:py-28 overflow-hidden ${
                idx < PROTOCOLS.length - 1
                  ? isLight
                    ? "border-b border-black/10"
                    : "border-b border-white/10"
                  : ""
              }`}
            >
              <SectionTexture variant={textureVariant} isLight={isLight} />

              <div className="relative z-10 editorial-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Editorial Copy Column */}
                  <div
                    className={`lg:col-span-6 flex flex-col gap-5 ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 self-start text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                      <span>{proto.index}</span>
                      <span>·</span>
                      <span>{proto.eyebrow}</span>
                    </div>

                    <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                      {proto.name}
                    </h2>

                    <p className="text-[17px] sm:text-[18.5px] font-semibold leading-[1.4] text-[#ffffff]">
                      {proto.tagline}
                    </p>

                    <p className="text-[15px] leading-[1.7] text-[#9AA3A6]">
                      {proto.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {proto.highlights.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-3.5 py-1 text-[12px] font-semibold ${
                            isLight
                              ? "bg-white border-black/12 text-[#111315]"
                              : "bg-[#0B0D12] border-white/12 text-[#C6CCCD]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3">
                      <BrandButton
                        href={proto.ctaHref}
                        external={proto.external}
                        tone={isLight ? "dark" : "light"}
                        size="compact"
                      >
                        {proto.ctaLabel}
                      </BrandButton>
                    </div>
                  </div>

                  {/* Architecture Flow Card Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div
                      className={`rounded-[22px] border p-7 sm:p-9 flex flex-col gap-6 ${
                        isLight
                          ? "bg-white border-black/12 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
                          : "bg-[#0B0D12] border-white/12 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-5 border-b border-white/10">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-[12px] bg-[#e22b35]/12 border border-[#e22b35]/30 flex items-center justify-center text-[#e22b35]">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e22b35]">
                              Protocol Flow
                            </span>
                            <span className="text-[17px] font-bold text-[#ffffff]">
                              {proto.name}
                            </span>
                          </div>
                        </div>
                        <span className="text-[12px] font-bold text-[#9AA3A6]">
                          MST Layer-1
                        </span>
                      </div>

                      <div className="flex flex-col gap-4">
                        {proto.steps.map((step, sIdx) => (
                          <div
                            key={step.label}
                            className={`rounded-[14px] border p-4 sm:p-5 flex items-start justify-between gap-4 ${
                              isLight
                                ? "bg-[#F7F6F2] border-black/8"
                                : "bg-[#07090D] border-white/10"
                            }`}
                          >
                            <div className="flex flex-col gap-1">
                              <span className="text-[13px] font-bold text-[#e22b35]">
                                {step.label}
                              </span>
                              <span className="text-[13.5px] leading-[1.5] text-[#9AA3A6]">
                                {step.detail}
                              </span>
                            </div>
                            {sIdx === 0 ? (
                              <KeyRound className="w-4 h-4 text-[#9AA3A6] shrink-0 mt-1" />
                            ) : sIdx === 1 ? (
                              <Lock className="w-4 h-4 text-[#9AA3A6] shrink-0 mt-1" />
                            ) : (
                              <ShieldCheck className="w-4 h-4 text-[#e22b35] shrink-0 mt-1" />
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex items-center justify-between text-[12px] text-[#9AA3A6]">
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#e22b35]" />
                          Production-ready on MST Mainnet
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#e22b35]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      <Footer />
    </div>
  );
}
