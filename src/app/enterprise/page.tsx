"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Server,
  Lock,
  FileCheck2,
  Check,
  ArrowUpRight,
  Compass,
  Terminal,
  Activity,
  Rocket,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useTheme } from "@/components/providers/ThemeProvider";

const HERO_METRICS = [
  { label: "Compliance", value: "4", unit: "ISO certifications" },
  { label: "People", value: "50+", unit: "team in Pune" },
  { label: "Cost", value: "~0.001", unit: "MSTC per transaction" },
  { label: "Governance", value: "24h", unit: "validator re-election" },
];

const CAPABILITIES = [
  {
    num: "01",
    title: "Role-based access",
    description:
      "Define who can read, write, deploy and administer. Permissions map cleanly to your org chart and treasury policies.",
    icon: ShieldCheck,
    image: "/images/section-enterprise.jpg",
    specLabel: "ACCESS CONTROL MATRIX",
    specRows: [
      { key: "Treasury Admin", val: "Deploy · Sign · Govern" },
      { key: "Compliance Auditor", val: "Read · Export Logs" },
      { key: "Partner Node", val: "Validate · Propose" },
    ],
  },
  {
    num: "02",
    title: "Node permissioning",
    description:
      "Approve which organisations run nodes and validate in your network with consortium-level allowlists.",
    icon: Server,
    image: "/images/section-validators.jpg",
    specLabel: "CONSORTIUM ALLOWLIST",
    specRows: [
      { key: "Org-01 · Core Bank", val: "Validator · Active" },
      { key: "Org-02 · Clearing", val: "Validator · Active" },
      { key: "Unverified Peer", val: "Handshake Rejected" },
    ],
  },
  {
    num: "03",
    title: "Privacy",
    description:
      "Keep business data private across consortium members with isolated channels, encrypted state, and selective anchoring.",
    icon: Lock,
    image: "/images/section-architecture.jpg",
    specLabel: "STATE ISOLATION",
    specRows: [
      { key: "Bilateral Channel", val: "AES-256 Encrypted" },
      { key: "Payload Visibility", val: "Authorized Members Only" },
      { key: "Public PoSA Anchor", val: "Zero-Knowledge Hash" },
    ],
  },
  {
    num: "04",
    title: "Audit logs",
    description:
      "Every change is cryptographically signed and timestamped, ready for internal governance and external audit.",
    icon: FileCheck2,
    image: "/images/section-developers.jpg",
    specLabel: "IMMUTABLE AUDIT TRAIL",
    specRows: [
      { key: "Policy Update #409", val: "Signed · Block #18,492,410" },
      { key: "Validator Rotation", val: "Timestamped · 24h Epoch" },
      { key: "Export Format", val: "JSON · CSV · Verifiable Proof" },
    ],
  },
];

const DEPLOYMENT_MODELS = [
  {
    id: "managed",
    badge: "Fastest",
    title: "Managed",
    boundary: "MST Operated",
    description:
      "We run and monitor the network for you. Fastest path to production.",
    features: ["MST operated nodes", "Monitoring & upgrades", "Enterprise SLA"],
    comparison: {
      ops: "MST Engineering (24/7)",
      settlement: "Managed PoSA Anchoring",
      isolation: "Dedicated VPC / Tenant",
      sla: "99.95% Enterprise SLA",
    },
  },
  {
    id: "hybrid",
    badge: "Popular",
    title: "Hybrid",
    boundary: "Shared Control",
    description:
      "Your nodes plus MST-managed infrastructure, with anchoring to the public chain.",
    features: ["Shared operations", "Public anchoring", "Flexible scaling"],
    comparison: {
      ops: "Joint Consortium + MST",
      settlement: "Public Layer-1 Finality",
      isolation: "Multi-Org Permissioned",
      sla: "Custom Consortium SLA",
    },
  },
  {
    id: "onprem",
    badge: "Max control",
    title: "On-prem",
    boundary: "Customer Infra",
    description: "Full control inside your own data centre or cloud.",
    features: [
      "Your infrastructure",
      "Air-gapped option",
      "Dedicated support plan",
    ],
    comparison: {
      ops: "Your Internal Infra Team",
      settlement: "Optional Public Anchor",
      isolation: "Air-Gapped / Sovereign",
      sla: "Dedicated Support Plan",
    },
  },
];

const CASE_STUDIES = [
  {
    eyebrow: "Case study · Document verification",
    title: "ProofEasy",
    description:
      "ProofEasy anchors documents on-chain and verifies them with a QR scan.",
    tags: ["Tamper-proof records", "QR verification"],
    image: "/images/section-validators.jpg",
    href: "https://product.mstblockchain.com/",
    cta: "Explore ProofEasy",
  },
  {
    eyebrow: "Case study · Payments",
    title: "ChainPay",
    description:
      "ChainPay accepts crypto payments with ultra-low fees for merchants.",
    tags: ["Merchant gateway", "Fast settlement"],
    image: "/images/section-enterprise.jpg",
    href: "https://product.mstblockchain.com/",
    cta: "Explore ChainPay",
  },
];

const CERTIFICATIONS = [
  {
    code: "ISO 9001",
    scope: "2015 · Quality Management Systems",
    status: "Certified",
  },
  {
    code: "ISO/IEC 27001",
    scope: "2022 · Information Security Management",
    status: "Certified",
  },
  {
    code: "ISO/IEC 20000-1",
    scope: "2018 · IT Service Management",
    status: "Certified",
  },
  {
    code: "ISO/IEC 42001",
    scope: "2023 · AI Management Systems",
    status: "Certified",
  },
  {
    code: "SOC 2",
    scope: "Enterprise Security & Availability Controls",
    status: "Aligned",
  },
  {
    code: "QuillAudits",
    scope: "Smart Contract & Protocol Security Audit · 07-2026",
    status: "Audited",
  },
];

const ENGAGEMENT_STEPS = [
  {
    num: "01",
    title: "Discovery",
    description:
      "Map your use case, data and stakeholders with our solutions team.",
    deliverable: "Architecture Blueprint",
  },
  {
    num: "02",
    title: "Proof of concept",
    description: "A working prototype on MST testnet in weeks.",
    deliverable: "Testnet Prototype",
  },
  {
    num: "03",
    title: "Pilot",
    description: "Run with real users and data under agreed success criteria.",
    deliverable: "Production Readiness Review",
  },
  {
    num: "04",
    title: "Production",
    description: "Go live with monitoring, support and a clear upgrade path.",
    deliverable: "Mainnet / Consortium Launch",
  },
];

function DeploymentDiagram({
  modelId,
  isLight,
}: {
  modelId: string;
  isLight: boolean;
}) {
  const stroke = isLight ? "rgba(17, 19, 21, 0.22)" : "rgba(255, 255, 255, 0.22)";
  const faceTop = isLight ? "#FFFFFF" : "#161922";
  const faceLeft = isLight ? "#ECEEF2" : "#101218";
  const faceRight = isLight ? "#E2E5EB" : "#0B0D12";
  const accentFill = "#e22b35";
  const accentSoft = isLight ? "rgba(226, 43, 53, 0.14)" : "rgba(226, 43, 53, 0.22)";
  const tickColor = isLight ? "rgba(17, 19, 21, 0.28)" : "rgba(255, 255, 255, 0.28)";

  if (modelId === "managed") {
    // Stacked isometric infrastructure layers on a crimson SLA base
    return (
      <svg
        viewBox="0 0 260 210"
        fill="none"
        aria-hidden="true"
        className="w-full max-w-[240px] h-auto"
      >
        <path d="M54 44l6 6m0-6l-6 6" stroke={tickColor} strokeWidth="1.2" />
        <path d="M206 112l6 6m0-6l-6 6" stroke={tickColor} strokeWidth="1.2" />

        {/* Crimson base plate */}
        <polygon points="130,134 196,162 130,190 64,162" fill={accentFill} fillOpacity="0.88" />
        <polygon points="64,162 130,190 130,197 64,169" fill="#9f1c24" />
        <polygon points="196,162 130,190 130,197 196,169" fill="#7c151b" />

        {/* Layer 1 */}
        <polygon points="130,108 186,132 130,156 74,132" fill={faceTop} stroke={stroke} />
        <polygon points="74,132 130,156 130,170 74,146" fill={faceLeft} stroke={stroke} />
        <polygon points="186,132 130,156 130,170 186,146" fill={faceRight} stroke={stroke} />

        {/* Floating dashed layer 2 */}
        <polygon
          points="130,80 182,102 130,124 78,102"
          fill={faceTop}
          fillOpacity="0.85"
          stroke={stroke}
          strokeDasharray="3 3"
        />

        {/* Floating dashed layer 3 */}
        <polygon
          points="130,54 182,76 130,98 78,76"
          fill={faceTop}
          fillOpacity="0.9"
          stroke={stroke}
          strokeDasharray="3 3"
        />

        {/* Top active node cap */}
        <polygon points="130,26 182,48 130,70 78,48" fill={faceTop} stroke={stroke} />
        <polygon
          points="123,44 134,49 123,54 112,49"
          fill={accentSoft}
          stroke={accentFill}
          strokeWidth="1.1"
        />
        <polygon
          points="138,44 149,49 138,54 127,49"
          fill={faceTop}
          stroke={stroke}
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  if (modelId === "hybrid") {
    // Dual coupled isometric nodes (Consortium + MST) anchored to public PoSA rail
    return (
      <svg
        viewBox="0 0 260 210"
        fill="none"
        aria-hidden="true"
        className="w-full max-w-[240px] h-auto"
      >
        <path d="M198 48l6 6m0-6l-6 6" stroke={tickColor} strokeWidth="1.2" />
        <path d="M52 156l6 6m0-6l-6 6" stroke={tickColor} strokeWidth="1.2" />

        {/* Shared crimson public anchor base */}
        <polygon points="130,84 212,120 130,178 48,142" fill={accentFill} fillOpacity="0.88" />
        <polygon points="48,142 130,178 130,185 48,149" fill="#9f1c24" />
        <polygon points="212,120 130,178 130,185 212,127" fill="#7c151b" />

        {/* Back/Right MST-managed ledger block */}
        <polygon points="148,54 196,75 148,96 100,75" fill={faceTop} stroke={stroke} />
        <polygon points="100,75 148,96 148,126 100,105" fill={faceLeft} stroke={stroke} />
        <polygon points="196,75 148,96 148,126 196,105" fill={faceRight} stroke={stroke} />
        <line x1="128" y1="69" x2="164" y2="84" stroke={stroke} strokeWidth="1.4" />
        <line x1="138" y1="64" x2="174" y2="79" stroke={stroke} strokeWidth="1.4" />

        {/* Front/Left Enterprise consortium node */}
        <polygon points="102,98 150,119 102,140 54,119" fill={faceTop} stroke={stroke} />
        <polygon points="54,119 102,140 102,154 54,133" fill={faceLeft} stroke={stroke} />
        <polygon points="150,119 102,140 102,154 150,133" fill={faceRight} stroke={stroke} />
        <circle cx="102" cy="119" r="7" fill={accentSoft} stroke={accentFill} strokeWidth="1.2" />
      </svg>
    );
  }

  // On-prem: Sovereign air-gapped enclave block inside perimeter frame
  return (
    <svg
      viewBox="0 0 260 210"
      fill="none"
      aria-hidden="true"
      className="w-full max-w-[240px] h-auto"
    >
      <path d="M56 54l6 6m0-6l-6 6" stroke={tickColor} strokeWidth="1.2" />
      <path d="M204 148l6 6m0-6l-6 6" stroke={tickColor} strokeWidth="1.2" />

      {/* Crimson sovereign perimeter */}
      <polygon points="130,116 202,148 130,180 58,148" fill={accentFill} fillOpacity="0.88" />
      <polygon points="58,148 130,180 130,187 58,155" fill="#9f1c24" />
      <polygon points="202,148 130,180 130,187 202,155" fill="#7c151b" />

      {/* Sovereign enclosure cube */}
      <polygon points="130,66 186,91 130,116 74,91" fill={faceTop} stroke={stroke} />
      <polygon points="74,91 130,116 130,152 74,127" fill={faceLeft} stroke={stroke} />
      <polygon points="186,91 130,116 130,152 186,127" fill={faceRight} stroke={stroke} />

      {/* Inner concentric security rings */}
      <ellipse
        cx="130"
        cy="91"
        rx="26"
        ry="12"
        fill={accentSoft}
        stroke={accentFill}
        strokeWidth="1.2"
      />
      <ellipse cx="130" cy="91" rx="12" ry="5.5" fill={faceTop} stroke={stroke} strokeWidth="1.2" />
    </svg>
  );
}

export default function EnterprisePage() {
  const { isLight } = useTheme();
  const [activeCapIndex, setActiveCapIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const capabilitiesRef = useRef<HTMLElement>(null);
  const deploymentSectionRef = useRef<HTMLElement>(null);
  const deploymentCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const casesSectionRef = useRef<HTMLElement>(null);
  const complianceSectionRef = useRef<HTMLElement>(null);
  const engageSectionRef = useRef<HTMLElement>(null);
  const engageBeamRef = useRef<HTMLDivElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const entries: Array<[string, HTMLElement | null]> = [
      ["capabilities", capabilitiesRef.current],
      ["deployment", deploymentSectionRef.current],
      ["cases", casesSectionRef.current],
      ["compliance", complianceSectionRef.current],
      ["engage", engageSectionRef.current],
      ["contact", contactSectionRef.current],
    ];

    const observer = new IntersectionObserver(
      (obsEntries) => {
        obsEntries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = entry.target.getAttribute("data-section-key");
          if (key) {
            setRevealed((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    entries.forEach(([key, el]) => {
      if (!el) return;
      el.setAttribute("data-section-key", key);
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId = 0;

    const syncScrollEffects = () => {
      frameId = 0;
      const isDesktop = window.innerWidth >= 1024;

      // 1. Capabilities scroll progression
      const capEl = capabilitiesRef.current;
      if (capEl && isDesktop) {
        const rect = capEl.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
          const progress = scrolled / scrollable;
          const nextIndex = Math.min(
            CAPABILITIES.length - 1,
            Math.floor(progress * CAPABILITIES.length),
          );
          setActiveCapIndex((prev) => (prev === nextIndex ? prev : nextIndex));
        }
      }

      // 2. Deployment Models full-screen sticky folding deck
      const depEl = deploymentSectionRef.current;
      if (depEl) {
        if (!isDesktop) {
          deploymentCardRefs.current.forEach((card) => {
            if (!card) return;
            card.style.transform = "";
            card.style.opacity = "";
          });
        } else {
          const rect = depEl.getBoundingClientRect();
          const scrollable = rect.height - window.innerHeight;
          const scrolled =
            scrollable > 0 ? Math.min(Math.max(-rect.top, 0), scrollable) : 0;
          const p =
            scrollable > 0
              ? (scrolled / scrollable) * (DEPLOYMENT_MODELS.length - 1)
              : 0;

          deploymentCardRefs.current.forEach((card, idx) => {
            if (!card) return;
            const enter =
              idx === 0 ? 1 : Math.min(Math.max(p - (idx - 1), 0), 1);
            const exit = Math.min(Math.max(p - idx, 0), 1);
            const translateY = (1 - enter) * 440 - exit * 18;
            const scale = 1 - exit * 0.06;
            const opacity =
              enter <= 0.01 ? 0 : Math.max(0, 1 - exit * 1.15);

            card.style.transformOrigin = "top center";
            card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
            card.style.opacity = opacity.toFixed(3);
            card.style.pointerEvents = enter > 0.5 && exit < 0.5 ? "auto" : "none";
          });
        }
      }

      // 3. How We Engage smooth scroll-driven progression & beam fill
      const engEl = engageSectionRef.current;
      if (engEl) {
        if (!isDesktop) {
          if (engageBeamRef.current) {
            engageBeamRef.current.style.transform = `scaleX(${activeStepIndex / (ENGAGEMENT_STEPS.length - 1)})`;
          }
        } else {
          const rect = engEl.getBoundingClientRect();
          const scrollable = rect.height - window.innerHeight;
          const scrolled =
            scrollable > 0 ? Math.min(Math.max(-rect.top, 0), scrollable) : 0;
          const ratio = scrollable > 0 ? scrolled / scrollable : 0;
          const nextStep = Math.min(
            ENGAGEMENT_STEPS.length - 1,
            Math.floor(ratio * ENGAGEMENT_STEPS.length),
          );

          setActiveStepIndex((prev) => (prev === nextStep ? prev : nextStep));
          if (engageBeamRef.current) {
            engageBeamRef.current.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1).toFixed(4)})`;
          }
        }
      }
    };

    const onScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(syncScrollEffects);
    };

    syncScrollEffects();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleSelectCapability = (idx: number) => {
    setActiveCapIndex(idx);
    const el = capabilitiesRef.current;
    if (!el || window.innerWidth < 1024) return;

    const rect = el.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const sectionTop = window.scrollY + rect.top;
    const targetY =
      sectionTop + ((idx + 0.5) / CAPABILITIES.length) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const handleSelectEngageStep = (idx: number) => {
    setActiveStepIndex(idx);
    const el = engageSectionRef.current;
    if (!el || window.innerWidth < 1024) return;

    const rect = el.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const sectionTop = window.scrollY + rect.top;
    const targetY =
      sectionTop + ((idx + 0.5) / ENGAGEMENT_STEPS.length) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip">
        {/* 1. Split Editorial Hero + Full-Bleed Architectural Photo & Overlaid Telemetry */}
        <section
          aria-label="Enterprise Overview"
          className="relative w-full min-h-[calc(100vh-0px)] flex flex-col justify-between pt-20 overflow-hidden"
        >
          {/* Subtle Film Grain + Top Radial Atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.035] bg-film-grain"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full blur-[120px] ${
              isLight ? "bg-[#e22b35]/[0.05]" : "bg-[#e22b35]/[0.09]"
            }`}
          />
          {/* Top Half: Asymmetric Split Headline (Left) + Subcopy & CTAs (Right) */}
          <div className="relative z-10 editorial-container flex-1 flex items-center py-12 lg:py-16">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Bold 2-Line Display Headline */}
              <div className="lg:col-span-7">
                <h1
                  className="text-[40px] sm:text-[56px] lg:text-[68px] font-black uppercase leading-[0.98] tracking-[-0.03em]"
                  style={{
                    fontFamily:
                      'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                  }}
                >
                  <span className="block">
                    <span className="text-[#ffffff]">PRIVATE </span>
                    <span className={isLight ? "text-black/30" : "text-white/35"}>
                      READY
                    </span>
                  </span>
                  <span className="block text-[#e22b35]">BLOCKCHAINS.</span>
                </h1>
              </div>

              {/* Right: Subheadline & CTAs */}
              <div className="lg:col-span-5 flex flex-col items-start lg:items-center lg:text-center gap-7">
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#c6cccd] max-w-[390px]">
                  And settle to a public PoSA Layer-1 whenever your workflows
                  require deterministic finality.
                </p>

                <div className="flex flex-wrap items-center justify-start lg:justify-center gap-3.5">
                  <BrandButton href="#contact" tone="dark" size="lg">
                    Contact sales
                  </BrandButton>
                  <BrandButton href="#compliance" tone="light" size="lg">
                    Security &amp; compliance
                  </BrandButton>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Half: Full-Bleed Architectural Photo With Overlaid 4-Cell Key Facts Strip */}
          <div className="theme-keep-dark relative w-full h-[360px] sm:h-[420px] lg:h-[460px] overflow-hidden">
            <img
              src="/images/section-enterprise.jpg"
              alt="Enterprise Blockchain Infrastructure Architecture"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-[#000000]/15 to-transparent"
            />

            {/* Overlaid 4-Cell Key Facts Strip */}
            <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-[#050608]/55 backdrop-blur-md">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/15">
                {HERO_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="flex flex-col justify-center px-6 py-4 lg:px-10 lg:py-5"
                  >
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white/60">
                      {m.label}
                    </span>
                    <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                      <span className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#ffffff]">
                        {m.value}
                      </span>
                      <span className="text-[12px] text-white/75">{m.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Capabilities — Scroll-Driven Sticky Showcase */}
        <section
          ref={capabilitiesRef}
          aria-label="Enterprise Capabilities"
          className="relative w-full lg:h-[300vh] py-20 lg:py-0"
        >
          <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex flex-col justify-center">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-blueprint-ticks ${
                isLight ? "opacity-[0.22]" : "opacity-[0.26]"
              }`}
            />
            <div
              className={`relative z-10 editorial-container w-full flex flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed.capabilities
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Top Header Row: Display Title (Left) + Active Step Count (Right) */}
              <div className="flex items-end justify-between gap-6 pb-6 sm:pb-8">
                <h2
                  style={{
                    clipPath: revealed.capabilities
                      ? "inset(0 0 0 0)"
                      : "inset(0 0 100% 0)",
                    transform: revealed.capabilities
                      ? "translateY(0)"
                      : "translateY(16px)",
                    opacity: revealed.capabilities ? 1 : 0,
                  }}
                  className="text-[34px] sm:text-[46px] lg:text-[56px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  Control without{" "}
                  <span className="text-[#e22b35]">compromise.</span>
                </h2>
                <span className="text-[32px] sm:text-[44px] lg:text-[52px] font-bold leading-none tracking-[-0.03em] tabular-nums text-[#ffffff] transition-all duration-300">
                  ({CAPABILITIES[activeCapIndex].num})
                </span>
              </div>

              {/* Divider + Smooth Step Progress Bar */}
              <div
                className={`relative h-[1px] w-full ${
                  isLight ? "bg-black/15" : "bg-white/15"
                }`}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: `${((activeCapIndex + 1) / CAPABILITIES.length) * 100}%`,
                  }}
                  className="absolute left-0 top-0 h-[2px] -translate-y-[0.5px] bg-[#e22b35] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>

              {/* Main 3-Column Editorial Stage */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-8 lg:pt-12">
                {/* Left + Middle: Synchronized Number + Title Rows */}
                <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
                  {CAPABILITIES.map((cap, idx) => {
                    const isActive = idx === activeCapIndex;
                    return (
                      <button
                        key={cap.num}
                        type="button"
                        onClick={() => handleSelectCapability(idx)}
                        className="group grid grid-cols-[56px_1fr] sm:grid-cols-[96px_1fr] items-baseline gap-4 text-left cursor-pointer focus:outline-none"
                      >
                        <span
                          className={`tracking-[-0.02em] tabular-nums transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? isLight
                                ? "text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#111315]"
                                : "text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#ffffff]"
                              : isLight
                                ? "text-[18px] sm:text-[21px] lg:text-[23px] font-normal text-[#111315]/30 group-hover:text-[#111315]/55"
                                : "text-[18px] sm:text-[21px] lg:text-[23px] font-normal text-white/30 group-hover:text-white/55"
                          }`}
                        >
                          {cap.num}
                        </span>
                        <span
                          className={`tracking-[-0.025em] leading-[1.15] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? isLight
                                ? "text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#111315] translate-x-1"
                                : "text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#ffffff] translate-x-1"
                              : isLight
                                ? "text-[19px] sm:text-[23px] lg:text-[26px] font-normal text-[#111315]/30 group-hover:text-[#111315]/55"
                                : "text-[19px] sm:text-[23px] lg:text-[26px] font-normal text-white/30 group-hover:text-white/55"
                          }`}
                        >
                          {cap.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right: Cross-Fading Visual + Description + CTA */}
                <div className="lg:col-span-5 grid grid-cols-1">
                  {CAPABILITIES.map((cap, idx) => {
                    const isActive = idx === activeCapIndex;
                    return (
                      <div
                        key={cap.num}
                        aria-hidden={!isActive}
                        className={`col-start-1 row-start-1 flex flex-col gap-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                            : "opacity-0 translate-y-3 scale-[0.985] pointer-events-none"
                        }`}
                      >
                        <div
                          className={`relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border ${
                            isLight ? "border-black/10" : "border-white/15"
                          }`}
                        >
                          <img
                            src={cap.image}
                            alt={cap.title}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#9AA3A6]">
                          {cap.description}
                        </p>

                        <div className="pt-1">
                          <BrandButton href="#contact">
                            <span>Explore {cap.title}</span>
                          </BrandButton>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Deployment Models — Full-Screen Sticky Folding Card Deck */}
        <section
          ref={deploymentSectionRef}
          aria-label="Deployment Models"
          className={`relative w-full lg:h-[280vh] py-20 lg:py-0 border-t ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden">
            {/* Micro-Dot Matrix + Centered Radial Depth */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-micro-dots ${
                isLight ? "opacity-[0.28]" : "opacity-[0.14]"
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] rounded-full blur-[130px] ${
                isLight ? "bg-[#e22b35]/[0.04]" : "bg-[#e22b35]/[0.08]"
              }`}
            />
            <div
              className={`relative z-10 editorial-container w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed.deployment
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-[0.97] translate-y-6"
              }`}
            >
              <div className="max-w-[920px] mx-auto w-full flex flex-col gap-10">
                <div className="max-w-[580px] mx-auto text-center">
                  <h2
                    style={{
                      clipPath: revealed.deployment
                        ? "inset(0 0 0 0)"
                        : "inset(0 0 100% 0)",
                      transform: revealed.deployment
                        ? "translateY(0)"
                        : "translateY(16px)",
                      opacity: revealed.deployment ? 1 : 0,
                    }}
                    className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.06] tracking-[-0.025em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    Deploy <span className="text-[#e22b35]">your way.</span>
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#9AA3A6]">
                    Run MST-managed infrastructure, share validation across a
                    hybrid consortium, or deploy inside your own sovereign data
                    center.
                  </p>
                </div>

                {/* Narrower Rounded Folding Card Stage */}
                <div className="relative flex flex-col gap-6 lg:block lg:h-[380px]">
                  {DEPLOYMENT_MODELS.map((model, idx) => (
                    <div
                      key={model.id}
                      ref={(el) => {
                        deploymentCardRefs.current[idx] = el;
                      }}
                      style={{ zIndex: idx + 1 }}
                      className={`lg:absolute lg:inset-0 rounded-[24px] border overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x ${
                        isLight
                          ? "border-black/12 divide-black/10 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.08)]"
                          : "border-white/15 divide-white/10 bg-[#0A0C10] shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
                      }`}
                    >
                      {/* Text Cell (Left) */}
                      <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                        <div>
                          <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#ffffff]">
                            {model.title}
                          </h3>
                          <p className="mt-4 text-[15px] leading-[1.65] text-[#9AA3A6] max-w-[360px]">
                            {model.description}
                          </p>
                        </div>

                        <p className="font-mono text-[11.5px] leading-[1.6] text-[#9AA3A6]">
                          {model.features.join("  ·  ")}
                        </p>
                      </div>

                      {/* Isometric Diagram Cell (Right) */}
                      <div
                        className={`lg:col-span-6 p-8 sm:p-10 flex items-center justify-center min-h-[220px] lg:min-h-0 ${
                          isLight ? "bg-[#F7F6F2]/75" : "bg-[#0F1117]"
                        }`}
                      >
                        <DeploymentDiagram modelId={model.id} isLight={isLight} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Case Studies — Glassmorphic Cards with Scanline Texture & Staggered Rise */}
        <section
          ref={casesSectionRef}
          aria-label="Case Studies"
          className={`relative w-full py-20 lg:py-28 border-t overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.32] bg-scanlines"
          />
          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div
              className={`flex flex-col items-start max-w-[640px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed.cases
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <h2
                style={{
                  clipPath: revealed.cases
                    ? "inset(0 0 0 0)"
                    : "inset(0 0 100% 0)",
                  transform: revealed.cases
                    ? "translateY(0)"
                    : "translateY(16px)",
                  opacity: revealed.cases ? 1 : 0,
                }}
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.06] tracking-[-0.025em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                Already in <span className="text-[#e22b35]">production.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                ...CASE_STUDIES,
                {
                  eyebrow: "Use case · Credentials",
                  title: "Education credentials",
                  description:
                    "On-chain certificates that employers and institutions can verify in seconds.",
                  tags: ["Issuer-signed", "Instant checks"],
                  image: "/images/section-architecture.jpg",
                  href: "#contact",
                  cta: "Request Demo",
                  external: false,
                },
              ].map((cs, idx) => {
                const isExternal = "external" in cs ? Boolean(cs.external) : true;
                return (
                  <div
                    key={cs.title}
                    style={{ transitionDelay: `${idx * 110}ms` }}
                    className={`group relative overflow-hidden rounded-[22px] border p-6 sm:p-7 flex flex-col justify-between gap-6 backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      revealed.cases
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                    } ${
                      isLight
                        ? "bg-white/75 border-black/10 shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:border-[#e22b35]/45"
                        : "bg-white/[0.04] border-white/15 shadow-[0_16px_44px_rgba(0,0,0,0.45)] hover:border-[#e22b35]/55"
                    }`}
                  >
                    {/* Bottom-to-Top Hover Gradient Glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#e22b35]/22 via-[#e22b35]/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    <div className="relative z-10 flex flex-col gap-5">
                      <div
                        className="theme-keep-dark relative h-[200px] w-full rounded-tl-[16px] rounded-tr-[16px] rounded-bl-[16px] overflow-hidden bg-[#14171C]"
                        style={{
                          clipPath:
                            "polygon(0 0, 100% 0, 100% calc(100% - 36px), calc(100% - 36px) 100%, 0 100%)",
                        }}
                      >
                        <img
                          src={cs.image}
                          alt={cs.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/85 via-transparent to-transparent"
                        />
                        <span className="absolute bottom-3.5 left-4 right-10 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#ffffff]">
                          {cs.eyebrow}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-[22px] font-bold tracking-[-0.015em] text-[#ffffff]">
                          {cs.title}
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-[1.6] text-[#9AA3A6]">
                          {cs.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-4">
                          {cs.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                                isLight
                                  ? "border-black/10 bg-black/[0.03] text-[#3F4652]"
                                  : "border-white/12 bg-white/[0.05] text-[#c6cccd]"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 pt-2">
                      <BrandButton
                        href={cs.href}
                        external={isExternal}
                        tone={isLight ? "dark" : "light"}
                        size="compact"
                      >
                        {cs.cta}
                      </BrandButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Compliance — Institutional Audit Registry Grid with Horizontal Glide */}
        <section
          ref={complianceSectionRef}
          id="compliance"
          aria-label="Compliance and Audits"
          className={`relative w-full py-20 lg:py-28 border-t overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          {/* Architectural 64px Ledger Grid */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-[size:64px_64px] ${
              isLight
                ? "bg-[linear-gradient(to_right,rgba(17,19,24,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,19,24,0.04)_1px,transparent_1px)]"
                : "bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)]"
            }`}
          />
          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div
              className={`flex flex-col lg:flex-row lg:items-end justify-between gap-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed.compliance
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <h2
                style={{
                  clipPath: revealed.compliance
                    ? "inset(0 0 0 0)"
                    : "inset(0 0 100% 0)",
                  transform: revealed.compliance
                    ? "translateY(0)"
                    : "translateY(16px)",
                  opacity: revealed.compliance ? 1 : 0,
                }}
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.06] tracking-[-0.025em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                Certified <span className="text-[#e22b35]">and audited.</span>
              </h2>
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#9AA3A6]">
                Independent standards &amp; protocol verification
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={cert.code}
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className={`rounded-[16px] border p-6 flex flex-col justify-between gap-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed.compliance
                      ? "opacity-100 translate-x-0"
                      : idx % 2 === 0
                        ? "opacity-0 -translate-x-5"
                        : "opacity-0 translate-x-5"
                  } ${
                    isLight
                      ? "bg-white/95 border-black/10 shadow-[0_6px_20px_rgba(15,23,42,0.04)] hover:border-black/25"
                      : "bg-[#0B0D12]/90 border-white/12 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[16px] font-bold tracking-[-0.01em] text-[#ffffff]">
                      {cert.code}
                    </span>
                    <span
                      className={`rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
                        isLight
                          ? "border-black/12 bg-[#F7F6F2] text-[#3F4652]"
                          : "border-white/15 bg-white/[0.04] text-[#c6cccd]"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>

                  <p className="text-[13.5px] leading-[1.55] text-[#9AA3A6]">
                    {cert.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How We Engage — Scroll-Driven 4-Phase Progression */}
        <section
          ref={engageSectionRef}
          aria-label="How We Engage"
          className={`relative w-full lg:h-[220vh] py-20 lg:py-0 border-t ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden">
            {/* Blueprint Ticks + Subtle Bottom Glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-blueprint-ticks ${
                isLight ? "opacity-[0.15]" : "opacity-[0.18]"
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[260px] rounded-full blur-[120px] ${
                isLight ? "bg-[#e22b35]/[0.04]" : "bg-[#e22b35]/[0.08]"
              }`}
            />

            <div
              className={`relative z-10 editorial-container w-full flex flex-col gap-10 lg:gap-12 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed.engage
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <h2
                  style={{
                    clipPath: revealed.engage
                      ? "inset(0 0 0 0)"
                      : "inset(0 0 100% 0)",
                    transform: revealed.engage
                      ? "translateY(0)"
                      : "translateY(16px)",
                    opacity: revealed.engage ? 1 : 0,
                  }}
                  className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.04] tracking-[-0.025em] text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  From idea to{" "}
                  <span className="block text-[#e22b35]">production.</span>
                </h2>
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#9AA3A6]">
                  Phase 0{activeStepIndex + 1} · {ENGAGEMENT_STEPS[activeStepIndex].title}
                </p>
              </div>

              {/* Clean Non-Overlapping 4-Column Stage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {ENGAGEMENT_STEPS.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  const isCompleted = idx < activeStepIndex;
                  const StepIcon =
                    idx === 0
                      ? Compass
                      : idx === 1
                        ? Terminal
                        : idx === 2
                          ? Activity
                          : Rocket;

                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => handleSelectEngageStep(idx)}
                      className={`group relative overflow-hidden rounded-[20px] border p-7 flex flex-col justify-between gap-10 text-left min-h-[250px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                        isActive
                          ? isLight
                            ? "bg-white border-[#e22b35]/70 -translate-y-2 shadow-[0_20px_44px_rgba(15,23,42,0.09)]"
                            : "bg-[#12151D] border-[#e22b35]/75 -translate-y-2 shadow-[0_24px_52px_rgba(0,0,0,0.65)]"
                          : isCompleted
                            ? isLight
                              ? "bg-white/95 border-black/15 opacity-90 hover:border-black/30"
                              : "bg-[#0D1016] border-white/15 opacity-90 hover:border-white/30"
                            : isLight
                              ? "bg-white/70 border-black/10 opacity-70 hover:opacity-100 hover:border-black/25"
                              : "bg-[#090B0F]/85 border-white/10 opacity-70 hover:opacity-100 hover:border-white/25"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#e22b35]/16 via-transparent to-transparent transition-opacity duration-500 ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                      />

                      <div className="relative z-10">
                        <h3 className="text-[20px] font-bold tracking-[-0.015em] text-[#ffffff]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#9AA3A6]">
                          {step.description}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <span
                          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center transition-colors duration-300 ${
                            isActive
                              ? "border-[#e22b35]/45 bg-[#e22b35]/15 text-[#e22b35]"
                              : isLight
                                ? "border-black/10 bg-[#F7F6F2] text-[#3F4652] group-hover:text-[#e22b35]"
                                : "border-white/12 bg-white/[0.04] text-[#9AA3A6] group-hover:text-[#e22b35]"
                          }`}
                        >
                          <StepIcon className="w-4 h-4" />
                        </span>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#9AA3A6]">
                          {step.deliverable}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Smooth Scroll-Progress Rail + Stepper Pills */}
              <div className="relative flex items-center justify-between pt-2">
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] ${
                    isLight ? "bg-black/10" : "bg-white/10"
                  }`}
                />
                <div
                  ref={engageBeamRef}
                  aria-hidden="true"
                  style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#e22b35]"
                />
                {ENGAGEMENT_STEPS.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  const isReached = idx <= activeStepIndex;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => handleSelectEngageStep(idx)}
                      className={`relative z-10 rounded-[10px] w-[52px] py-2 font-mono text-[12px] font-semibold tabular-nums border text-center cursor-pointer transition-all duration-300 ${
                        isActive
                          ? "theme-keep-dark bg-[#e22b35] border-[#e22b35] text-white scale-105 shadow-[0_6px_18px_rgba(226,43,53,0.35)]"
                          : isReached
                            ? isLight
                              ? "bg-white border-[#e22b35]/50 text-[#111315]"
                              : "bg-[#12151D] border-[#e22b35]/50 text-white"
                            : isLight
                              ? "bg-white border-black/12 text-[#3F4652] hover:border-black/30"
                              : "bg-[#0B0D12] border-white/15 text-[#9AA3A6] hover:border-white/35"
                      }`}
                    >
                      {step.num}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Enterprise Contact Form — Micro-Dot Texture & Split Convergence */}
        <section
          ref={contactSectionRef}
          id="contact"
          aria-label="Contact Enterprise Team"
          className={`relative w-full py-20 lg:py-28 border-t overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-micro-dots ${
              isLight ? "opacity-[0.22]" : "opacity-[0.12]"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[560px] h-[380px] rounded-full blur-[130px] ${
              isLight ? "bg-[#e22b35]/[0.04]" : "bg-[#e22b35]/[0.08]"
            }`}
          />
          <div className="relative z-10 editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div
              className={`lg:col-span-5 flex flex-col gap-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed.contact
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
            >
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em] text-[#ffffff]">
                Deploy your{" "}
                <span className="text-[#e22b35]">enterprise use case.</span>
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#9AA3A6] max-w-[420px]">
                Connect with the Masterstroke Technosoft engineering team in
                Pune to scope private, consortium, or hybrid Layer-1 pilots.
              </p>

              <div
                className={`pt-4 mt-2 border-t flex flex-wrap items-center justify-between gap-4 ${
                  isLight ? "border-black/10" : "border-white/10"
                }`}
              >
                <span className="font-mono text-[11.5px] text-[#9AA3A6]">
                  Pune, India · Enterprise Architecture
                </span>
                <a
                  href="https://product.mstblockchain.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e22b35] hover:underline"
                >
                  <span>Explore Live Products</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div
              className={`lg:col-span-7 transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed.contact
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              }`}
            >
              {submitted ? (
                <div
                  className={`rounded-[22px] border p-8 sm:p-10 backdrop-blur-xl ${
                    isLight
                      ? "bg-white/85 border-black/10 shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
                      : "bg-white/[0.04] border-white/15"
                  }`}
                >
                  <h3 className="text-[22px] font-bold text-[#ffffff] mb-2">
                    Inquiry Received
                  </h3>
                  <p className="text-[15px] text-[#9AA3A6]">
                    Thank you. Our enterprise architecture team will follow up
                    shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className={`rounded-[22px] border p-8 sm:p-10 backdrop-blur-xl flex flex-col gap-6 ${
                    isLight
                      ? "bg-white/85 border-black/10 shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
                      : "bg-white/[0.04] border-white/15"
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      id="name"
                      label="Full Name"
                      placeholder="Mahendra Dhomase"
                      required
                    />
                    <Input
                      id="email"
                      type="email"
                      label="Work Email"
                      placeholder="team@company.com"
                      required
                    />
                  </div>
                  <Input
                    id="usecase"
                    label="Primary Use Case"
                    placeholder="Private Consortium, RWA Tokenization, On-Chain Certificates..."
                    required
                  />
                  <div className="pt-2">
                    <BrandButton
                      type="submit"
                      tone={isLight ? "dark" : "light"}
                      size="default"
                    >
                      Submit Enterprise Inquiry
                    </BrandButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
