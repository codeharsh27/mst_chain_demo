"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

export type ProtocolSlug = "saral" | "wasmify" | "fortunx";

interface BreakpointItem {
  id: string;
  pillLabel: string;
  title: string;
  detail: string;
  icon: "auth" | "verify" | "keygen" | "bridge" | "proof" | "launch";
  artVariant: 1 | 2 | 3 | 4 | 5 | 6;
}

interface ProtocolSpec {
  id: ProtocolSlug;
  index: string;
  eyebrow: string;
  name: string;
  tagline: string;
  description: string;
  floatingStatus: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  metrics: { value: string; label: string }[];
  breakpoints: BreakpointItem[];
  highlights: string[];
}

const PROTOCOL_MAP: Record<ProtocolSlug, ProtocolSpec> = {
  saral: {
    id: "saral",
    index: "01",
    eyebrow: "Non-Custodial Onboarding",
    name: "SARAL Protocol",
    tagline: "Simplifying Web3 Access with Non-Custodial Key Infrastructure",
    description:
      "SARAL Protocol is a simplified SDK and Web Protocol designed for fast and rich user onboarding on-chain. It enables users to access blockchain applications using mobile numbers and Single Sign-On (SSO) providers such as Google, Facebook, and Twitter, reducing onboarding friction for Web3 applications.",
    floatingStatus: "Seedless & Non-Custodial",
    ctaLabel: "Read SARAL Docs",
    ctaHref: "https://docs.mstblockchain.com/",
    external: true,
    metrics: [
      { value: "3s", label: "User Onboarding" },
      { value: "4+", label: "Mobile & SSO Providers" },
      { value: "100%", label: "Non-Custodial Keys" },
    ],
    highlights: ["Mobile & SSO Login", "Zero Seed Phrases", "SDK + Web Protocol"],
    breakpoints: [
      {
        id: "login",
        pillLabel: "01 · Identity",
        title: "Mobile & SSO Login",
        detail:
          "Users sign in with mobile numbers or Google, Facebook, and Twitter SSO.",
        icon: "auth",
        artVariant: 1,
      },
      {
        id: "verify",
        pillLabel: "02 · Auth Token",
        title: "Session Verification",
        detail:
          "Identity assertions are verified securely without exposing user credentials.",
        icon: "verify",
        artVariant: 2,
      },
      {
        id: "keygen",
        pillLabel: "03 · Key Infra",
        title: "Non-Custodial Keys",
        detail:
          "Cryptographic keypairs are derived non-custodially with zero seed phrases.",
        icon: "keygen",
        artVariant: 3,
      },
      {
        id: "sdk",
        pillLabel: "04 · SDK Bridge",
        title: "Web Protocol & SDK",
        detail:
          "Lightweight SDK connects the user session directly to Web3 dApp logic.",
        icon: "bridge",
        artVariant: 4,
      },
      {
        id: "sign",
        pillLabel: "05 · Sign",
        title: "One-Tap Signing",
        detail:
          "Users approve on-chain transactions smoothly without wallet friction.",
        icon: "proof",
        artVariant: 5,
      },
      {
        id: "onchain",
        pillLabel: "06 · On-Chain",
        title: "Instant MST Access",
        detail:
          "Verified transactions settle immediately on MST Layer-1 Mainnet.",
        icon: "launch",
        artVariant: 6,
      },
    ],
  },
  wasmify: {
    id: "wasmify",
    index: "02",
    eyebrow: "ZK-Powered Execution Bridge",
    name: "WASMify",
    tagline:
      "Securely Connecting Blockchains to the Real World with ZK-Powered Trust",
    description:
      "WASMify is a protocol designed to bridge Web2 and Web3 logical processing while securing execution through blockchain transparency and finality. It enables applications to combine traditional system logic with decentralized verification for reliable and transparent operations.",
    floatingStatus: "ZK-Verified Execution",
    ctaLabel: "Build with WASMify",
    ctaHref: "/developerhub",
    metrics: [
      { value: "Web2 ↔ Web3", label: "Unified Logic Bridge" },
      { value: "ZK-Proof", label: "Cryptographic Trust" },
      { value: "100%", label: "On-Chain Finality" },
    ],
    highlights: [
      "Web2 ↔ Web3 Bridge",
      "ZK-Powered Trust",
      "Deterministic Finality",
    ],
    breakpoints: [
      {
        id: "web2",
        pillLabel: "01 · Web2 Input",
        title: "Traditional Logic",
        detail:
          "Existing Web2 services and off-chain workflows prepare application data.",
        icon: "auth",
        artVariant: 1,
      },
      {
        id: "wasm",
        pillLabel: "02 · WASM Core",
        title: "Deterministic Compute",
        detail:
          "Logical processing runs inside a portable, verifiable WASM runtime.",
        icon: "keygen",
        artVariant: 2,
      },
      {
        id: "zkproof",
        pillLabel: "03 · ZK Proof",
        title: "Proof Generation",
        detail:
          "Zero-knowledge proofs attest to the integrity of every executed step.",
        icon: "proof",
        artVariant: 3,
      },
      {
        id: "relay",
        pillLabel: "04 · Bridge",
        title: "Web2-to-Web3 Relay",
        detail:
          "State commitments and ZK proofs are bridged securely to MST Chain.",
        icon: "bridge",
        artVariant: 4,
      },
      {
        id: "verify",
        pillLabel: "05 · Verify",
        title: "Decentralized Check",
        detail:
          "On-chain verifier contracts validate proofs without trusting intermediaries.",
        icon: "verify",
        artVariant: 5,
      },
      {
        id: "finality",
        pillLabel: "06 · Finality",
        title: "Transparent Settlement",
        detail:
          "Verified outcomes are permanently anchored with blockchain finality.",
        icon: "launch",
        artVariant: 6,
      },
    ],
  },
  fortunx: {
    id: "fortunx",
    index: "03",
    eyebrow: "Verifiable Randomness",
    name: "FortunX",
    tagline: "Commit. Reveal. Trust.",
    description:
      "FortunX is a decentralized randomness protocol that leverages cryptographic commit-reveal mechanisms to generate secure, tamper-resistant outcomes. By ensuring that values are committed before they are revealed, FortunX prevents participants and operators from influencing results, enabling transparent, verifiable, and trustworthy randomness for blockchain games, lotteries, raffles, and other applications powered by chance.",
    floatingStatus: "Tamper-Resistant RNG",
    ctaLabel: "Integrate FortunX",
    ctaHref: "/developerhub",
    metrics: [
      { value: "2-Phase", label: "Commit & Reveal" },
      { value: "0%", label: "Operator Bias" },
      { value: "100%", label: "Verifiable Outcomes" },
    ],
    highlights: ["Commit-Reveal", "Tamper-Resistant", "Verifiable Outcomes"],
    breakpoints: [
      {
        id: "entropy",
        pillLabel: "01 · Entropy",
        title: "Secret Generation",
        detail:
          "Participants and providers generate private, high-entropy random seeds.",
        icon: "keygen",
        artVariant: 1,
      },
      {
        id: "commit",
        pillLabel: "02 · Commit",
        title: "Cryptographic Commit",
        detail:
          "Hashed commitments are locked on-chain before any values are disclosed.",
        icon: "verify",
        artVariant: 2,
      },
      {
        id: "lock",
        pillLabel: "03 · Lock",
        title: "Tamper Lock Window",
        detail:
          "Commitments freeze so neither players nor operators can alter outcomes.",
        icon: "proof",
        artVariant: 3,
      },
      {
        id: "reveal",
        pillLabel: "04 · Reveal",
        title: "Pre-Image Reveal",
        detail:
          "Original values are revealed and matched against their on-chain hashes.",
        icon: "bridge",
        artVariant: 4,
      },
      {
        id: "mix",
        pillLabel: "05 · Verify",
        title: "Verifiable Mixing",
        detail:
          "Committed values combine deterministically into an auditable random seed.",
        icon: "auth",
        artVariant: 5,
      },
      {
        id: "trust",
        pillLabel: "06 · Trust",
        title: "Provably Fair Apps",
        detail:
          "Powers transparent blockchain games, lotteries, raffles, and drops.",
        icon: "launch",
        artVariant: 6,
      },
    ],
  },
};

/**
 * Isometric 3D wireframe SVG illustrations matching the architectural
 * monochrome + glowing crimson-red accent aesthetic.
 */
function IsometricBreakpointArt({
  variant,
  isLight,
}: {
  variant: 1 | 2 | 3 | 4 | 5 | 6;
  isLight: boolean;
}) {
  const strokeMain = isLight ? "rgba(17,19,21,0.42)" : "rgba(255,255,255,0.34)";
  const strokeSoft = isLight ? "rgba(17,19,21,0.16)" : "rgba(255,255,255,0.12)";
  const fillPad = isLight ? "rgba(17,19,21,0.03)" : "rgba(255,255,255,0.025)";
  const accent = "#e22b35";
  const accentGlow = "rgba(226,43,53,0.22)";

  return (
    <svg
      viewBox="0 0 220 190"
      className="w-full max-w-[205px] h-auto mx-auto select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Subtle Isometric Floor Grid */}
      <g stroke={strokeSoft} strokeWidth="0.75">
        <path d="M35 148 L110 110 L185 148 L110 186 Z" />
        <path d="M53.75 138.5 L128.75 176.5" />
        <path d="M72.5 129 L147.5 167" />
        <path d="M91.25 119.5 L166.25 157.5" />
        <path d="M166.25 138.5 L91.25 176.5" />
        <path d="M147.5 129 L72.5 167" />
        <path d="M128.75 119.5 L53.75 157.5" />
      </g>

      {/* Base Isometric Platform */}
      <g>
        <path
          d="M52 135 L110 106 L168 135 L110 164 Z"
          fill={fillPad}
          stroke={strokeMain}
          strokeWidth="1.2"
        />
        <path
          d="M52 135 L110 164 L110 172 L52 143 Z"
          fill={fillPad}
          stroke={strokeMain}
          strokeWidth="1.1"
        />
        <path
          d="M168 135 L110 164 L110 172 L168 143 Z"
          fill={fillPad}
          stroke={strokeMain}
          strokeWidth="1.1"
        />
        <ellipse
          cx="110"
          cy="135"
          rx="18"
          ry="9"
          stroke={accent}
          strokeWidth="1.3"
          fill={accentGlow}
        />
      </g>

      {/* Variant 1: Identity / Input Core + Orbiting Nodes */}
      {variant === 1 && (
        <g>
          <path
            d="M110 42 C92 42 82 56 82 70 C82 81 90 90 96 98 L124 98 C130 90 138 81 138 70 C138 56 128 42 110 42 Z"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillPad}
          />
          <path
            d="M98 98 H122 V108 C122 112 117 115 110 115 C103 115 98 112 98 108 V98 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
          />
          <path
            d="M102 74 L106 66 L110 74 L114 66 L118 74"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Orbiting user badges */}
          <circle
            cx="62"
            cy="72"
            r="11"
            stroke={accent}
            strokeWidth="1.2"
            fill={accentGlow}
          />
          <circle cx="62" cy="70" r="3.2" stroke={accent} strokeWidth="1.2" />
          <circle
            cx="158"
            cy="88"
            r="10"
            stroke={accent}
            strokeWidth="1.2"
            fill={accentGlow}
          />
          <circle cx="158" cy="86" r="3" stroke={accent} strokeWidth="1.2" />
        </g>
      )}

      {/* Variant 2: Verification / Token Stylus & Module */}
      {variant === 2 && (
        <g>
          <path
            d="M72 126 L110 108 L148 126 L110 144 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
            fill={fillPad}
          />
          {/* Floating red chip */}
          <path
            d="M94 90 L112 81 L130 90 L112 99 Z"
            fill={accent}
            stroke={accent}
            strokeWidth="1"
          />
          <path
            d="M94 90 L112 99 L112 105 L94 96 Z"
            fill="#b91c25"
          />
          <path
            d="M130 90 L112 99 L112 105 L130 96 Z"
            fill="#991b22"
          />
          {/* Angled verification stylus */}
          <path
            d="M138 44 L152 52 L126 106 L118 112 L117 101 Z"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillPad}
          />
          <path
            d="M94 128 C102 124 108 134 118 128"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Variant 3: Cryptographic Layers / Blueprint Stack */}
      {variant === 3 && (
        <g>
          {/* Floating top planes */}
          <path
            d="M66 64 L92 52 L116 64 L90 76 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
            fill={fillPad}
          />
          <path
            d="M120 56 L146 44 L170 56 L144 68 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
            fill={fillPad}
          />
          <path d="M90 76 V100" stroke={strokeSoft} strokeDasharray="3 3" />
          <path d="M144 68 V96" stroke={strokeSoft} strokeDasharray="3 3" />
          {/* Main ledger pad */}
          <path
            d="M72 116 L114 96 L152 115 L110 135 Z"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillPad}
          />
          <path
            d="M84 116 L112 103 L122 108 L94 121 Z"
            fill={accent}
          />
          <path d="M100 124 L132 109" stroke={strokeMain} strokeWidth="1.2" />
          <path d="M108 128 L138 114" stroke={strokeSoft} strokeWidth="1.2" />
        </g>
      )}

      {/* Variant 4: Bridge / Two-Way Protocol Nodes */}
      {variant === 4 && (
        <g>
          {/* Left Panel */}
          <path
            d="M54 58 L96 42 V78 L54 94 Z"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillPad}
          />
          <path d="M62 66 L88 56" stroke={accent} strokeWidth="1.5" />
          <path d="M62 74 L84 65" stroke={strokeMain} strokeWidth="1.2" />
          <path d="M62 82 L80 75" stroke={strokeSoft} strokeWidth="1.2" />

          {/* Right Panel */}
          <path
            d="M114 70 L162 52 V88 L114 106 Z"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillPad}
          />
          <circle cx="128" cy="83" r="3" fill={accent} />
          <circle cx="138" cy="79" r="3" stroke={accent} strokeWidth="1.2" />
          <circle cx="148" cy="75" r="3" stroke={strokeMain} strokeWidth="1.2" />

          {/* Connector */}
          <path
            d="M96 76 L114 84"
            stroke={accent}
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
        </g>
      )}

      {/* Variant 5: Verification Pillars / Audit Bars */}
      {variant === 5 && (
        <g>
          {/* Pillar 1 */}
          <path
            d="M78 124 V92 L92 85 V117 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
            fill={fillPad}
          />
          <path
            d="M78 92 L92 85 L104 91 L90 98 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
            fill={fillPad}
          />
          {/* Pillar 2 */}
          <path
            d="M100 118 V72 L114 65 V111 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
            fill={fillPad}
          />
          <path
            d="M100 72 L114 65 L126 71 L112 78 Z"
            stroke={strokeMain}
            strokeWidth="1.2"
            fill={fillPad}
          />
          {/* Tall Accent Pillar 3 */}
          <path
            d="M122 112 V54 L136 47 V105 Z"
            stroke={accent}
            strokeWidth="1.3"
            fill={accentGlow}
          />
          <path
            d="M122 54 L136 47 L148 53 L134 60 Z"
            fill={accent}
          />
          <path
            d="M134 60 L148 53 V105 L134 112 Z"
            stroke={accent}
            strokeWidth="1.2"
            fill={accentGlow}
          />
        </g>
      )}

      {/* Variant 6: Launch / On-Chain Finality Key */}
      {variant === 6 && (
        <g>
          {/* Hardware Module */}
          <path
            d="M98 42 L124 30 L138 38 V92 L112 104 L98 96 Z"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillPad}
          />
          <path d="M98 42 L112 50 L138 38" stroke={strokeMain} strokeWidth="1.2" />
          <path d="M112 50 V104" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="118" cy="68" r="5" stroke={accent} strokeWidth="1.3" />
          {/* Launch Button */}
          <path
            d="M84 134 L110 121 L126 129 L100 142 Z"
            fill={accent}
          />
          <path
            d="M112 104 V120"
            stroke={accent}
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
        </g>
      )}
    </svg>
  );
}

export function ProtocolDetailPage({ slug }: { slug: ProtocolSlug }) {
  const { isLight } = useTheme();
  const proto = PROTOCOL_MAP[slug];

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* Top Architectural Hero + Bottom 6-Stage Breakpoint Grid */}
        <section
          aria-label={`${proto.name} Overview and Protocol Flow`}
          className="relative w-full overflow-hidden"
        >
          {/* Atmospheric Background (subtle diagonal light & dot grain) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className={`absolute inset-0 bg-micro-dots ${
                isLight ? "invert opacity-[0.14]" : "opacity-[0.22]"
              }`}
            />
            <div
              className={`absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full blur-[120px] ${
                isLight ? "bg-black/[0.04]" : "bg-white/[0.04]"
              }`}
            />
            <div className="absolute -top-20 right-0 w-[460px] h-[460px] rounded-full blur-[130px] bg-[#e22b35]/[0.09]" />
          </div>

          {/* 1. Hero Header Block */}
          <div className="relative z-10 editorial-container pt-14 pb-12 lg:pt-20 lg:pb-16">
            <div className="flex flex-col gap-8">
              {/* Headline + Description */}
              <div className="max-w-[780px]">
                <h1
                  className="text-[40px] sm:text-[56px] lg:text-[66px] font-bold leading-[1.03] tracking-[-0.03em] text-[#ffffff]"
                  style={{
                    fontFamily:
                      'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                  }}
                >
                  {proto.name}
                  <span className="text-[#e22b35]">.</span>
                </h1>

                <p className="mt-4 text-[18px] sm:text-[22px] font-semibold leading-[1.35] text-[#ffffff]">
                  {proto.tagline}
                </p>

                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.68] text-[#9AA3A6] max-w-[680px]">
                  {proto.description}
                </p>
              </div>

              {/* CTA Left + 3 Metrics Right (aligned to baseline like reference) */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-2">
                <div className="flex flex-wrap items-center gap-6">
                  <BrandButton
                    href={proto.ctaHref}
                    external={proto.external}
                    tone={isLight ? "dark" : "light"}
                    size="compact"
                  >
                    {proto.ctaLabel}
                  </BrandButton>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {proto.highlights.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[13px] font-medium ${
                          isLight ? "text-[#4B5563]" : "text-[#9AA3A6]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 3 Stat Columns */}
                <div className="grid grid-cols-3 gap-6 sm:gap-10 lg:gap-12">
                  {proto.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col">
                      <span className="text-[24px] sm:text-[32px] lg:text-[36px] font-bold tracking-[-0.02em] leading-none text-[#ffffff]">
                        {metric.value}
                      </span>
                      <span className="mt-1.5 text-[11.5px] sm:text-[12.5px] text-[#9AA3A6]">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Full-Width 6-Breakpoint Architectural Flow Grid */}
          <div
            className={`relative z-10 w-full border-t border-b ${
              isLight ? "border-black/12" : "border-white/12"
            }`}
          >
            <div className="editorial-container !px-0 sm:!px-6 lg:!px-8">
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x ${
                  isLight ? "divide-black/10" : "divide-white/10"
                }`}
              >
                {proto.breakpoints.map((bp) => (
                  <div
                    key={bp.id}
                    className={`group relative flex flex-col justify-between p-6 lg:p-5 min-h-[350px] transition-colors duration-300 ${
                      isLight
                        ? "hover:bg-black/[0.02]"
                        : "hover:bg-white/[0.025]"
                    }`}
                  >
                    {/* Top Label (left-aligned plain text, no container or icon) */}
                    <div className="text-left">
                      <span
                        className={`block text-left text-[11.5px] font-semibold uppercase tracking-[0.08em] ${
                          isLight ? "text-[#4B5563]" : "text-[#9AA3A6]"
                        }`}
                      >
                        {bp.pillLabel}
                      </span>
                    </div>

                    {/* Center Isometric Wireframe Art */}
                    <div className="my-5 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
                      <IsometricBreakpointArt
                        variant={bp.artVariant}
                        isLight={isLight}
                      />
                    </div>

                    {/* Bottom Breakpoint Explanation */}
                    <div className="flex flex-col gap-1.5">
                      <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                        {bp.title}
                      </h2>
                      <p className="text-[12.5px] leading-[1.5] text-[#9AA3A6]">
                        {bp.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
