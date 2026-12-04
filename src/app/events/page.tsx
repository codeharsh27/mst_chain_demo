"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

interface CorporateEvent {
  id: string;
  category: string;
  status: "Past" | "Upcoming";
  date: string;
  location?: string;
  title: string;
  summary: string;
  href: string;
  accent: "crimson" | "obsidian" | "slate" | "amber";
}

const CORPORATE_EVENTS: CorporateEvent[] = [
  {
    id: "token2049",
    category: "TOKEN2049 Singapore",
    status: "Past",
    date: "Oct 7, 2026",
    location: "Marina Bay Sands, Singapore",
    title:
      "TOKEN2049 Singapore: Web3 Innovation, Global Collaboration & Industry Connect",
    summary:
      "TOKEN2049 Singapore 2026, held on 7–8 October at Marina Bay Sands, ranked among the biggest crypto and Web3 gatherings globally.",
    href: "https://mstblockchain.com/corporate-events/token2049-singapore",
    accent: "crimson",
  },
  {
    id: "unchain-2026",
    category: "Developer Conference",
    status: "Past",
    date: "Mar 1, 2026",
    location: "Bangalore, Karnataka",
    title: "Unchained Summit: Connecting Web3 Builders",
    summary:
      "Unchained Summit brought together visionary builders, protocol leaders, investors, and ecosystem partners to explore the future of blockchain.",
    href: "https://mstblockchain.com/corporate-events/unchain-2026",
    accent: "obsidian",
  },
  {
    id: "ignite-2026",
    category: "Ecosystem Summit",
    status: "Past",
    date: "Jan 1, 2026",
    location: "Mahabaleshwar, Maharashtra",
    title: "Ignite 2026: Mahabaleshwar Summit",
    summary:
      "Ignite 2026 served as a pivotal strategic gathering focused on the technical evolution and operational scale of MST Blockchain.",
    href: "https://mstblockchain.com/corporate-events/ignite-2026",
    accent: "slate",
  },
  {
    id: "smart-tech-asia",
    category: "Tech Exhibition",
    status: "Past",
    date: "Oct 1, 2025",
    location: "Mumbai, India",
    title: "Smart Tech Asia: TECHNOLOGY, INNOVATION & INDUSTRY CONNECT",
    summary:
      "Smart Tech Asia brought together technology innovators, industry leaders, solution providers, and enterprise decision-makers.",
    href: "https://mstblockchain.com/corporate-events/smart-tech-asia",
    accent: "amber",
  },
];

interface SpotlightTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  panelTag: string;
  title: string;
  date: string;
  location: string;
  about: string;
  ctaLabel: string;
  ctaHref: string;
  outcomes: {
    heading: string;
    body: string;
  }[];
}

const SPOTLIGHT_TABS: SpotlightTab[] = [
  {
    id: "unchained",
    label: "Unchained Summit",
    icon: Sparkles,
    panelTag: "Featured Summit",
    title: "Unchained Summit : Connecting Web3 Builders",
    date: "Sunday, March 1, 2026",
    location: "Bangalore, Karnataka",
    about:
      "Unchained Summit brought together visionary builders, protocol leaders, investors, and ecosystem partners to explore the future of blockchain technology. The summit served as a melting pot of ideas, technical keynotes, and strategic panels, pushing the boundaries of decentralization.",
    ctaLabel: "Explore More Corporate Events",
    ctaHref: "https://mstblockchain.com/corporate-events",
    outcomes: [
      {
        heading: "INNOVATION SHOWCASE & ECOSYSTEM COLLABORATION",
        body: "The Unchained Summit served as a dynamic platform for showcasing cutting-edge blockchain innovations, breakthrough Web3 solutions, and emerging decentralized technologies. Industry-leading projects, startups, and ecosystem partners demonstrated real-world applications while fostering strategic collaborations among developers, enterprises, investors, and community leaders.",
      },
      {
        heading: "VISIONARY TALKS & FUTURE PERSPECTIVES",
        body: "Industry experts, founders, and thought leaders shared insights on emerging trends in Web3, decentralized governance, digital assets, and blockchain adoption. Discussions focused on the future of scalable infrastructure, interoperability, and the role of decentralized technologies in driving global transformation.",
      },
    ],
  },
  {
    id: "corporate",
    label: "Summits & Corporate",
    icon: Building2,
    panelTag: "Corporate Track",
    title: "Smart Tech Asia: TECHNOLOGY, INNOVATION & INDUSTRY CONNECT",
    date: "Oct 1, 2025",
    location: "Mumbai, India",
    about:
      "Smart Tech Asia brought together technology innovators, industry leaders, solution providers, and enterprise decision-makers to explore the latest advancements in smart technologies, digital transformation, and emerging innovations.",
    ctaLabel: "Explore Smart Tech Asia",
    ctaHref: "https://mstblockchain.com/corporate-events/smart-tech-asia",
    outcomes: [
      {
        heading: "ENTERPRISE DIGITAL TRANSFORMATION",
        body: "Decision-makers and solution architects explored real-world Layer-1 infrastructure for payments, digital identity, and verifiable enterprise workflows.",
      },
      {
        heading: "INDUSTRY COLLABORATION PLATFORM",
        body: "The event provided a collaborative platform for networking, knowledge exchange, and discovering solutions driving the future of intelligent industries.",
      },
    ],
  },
  {
    id: "campus",
    label: "Colleges & Universities",
    icon: GraduationCap,
    panelTag: "CampusVerse",
    title:
      "CampusVerse (DDU Edition): Dharmsinh Desai University, Nadiad, Gujarat",
    date: "Dec 1, 2025",
    location: "Nadiad, Gujarat",
    about:
      "Held on 12th December, the DDU Edition of CampusVerse brought blockchain concepts off the slides and onto the blackboard at Dharmsinh Desai University in Nadiad, Gujarat — a session built around curiosity, discussion, and hands-on learning rather than a straight lecture format.",
    ctaLabel: "Explore CampusVerse DDU",
    ctaHref: "https://mstblockchain.com/college-events/ddu",
    outcomes: [
      {
        heading: "HANDS-ON BLACKBOARD LEARNING",
        body: "Students explored core blockchain mechanics, EVM smart contracts, and real-world decentralized applications through interactive problem solving.",
      },
      {
        heading: "NEXT-GEN BUILDER ONBOARDING",
        body: "Built around open discussion and developer curiosity, empowering university builders to ship their first projects on MST Testnet.",
      },
    ],
  },
  {
    id: "global",
    label: "Global Summits",
    icon: Globe,
    panelTag: "Global Connect",
    title:
      "TOKEN2049 Singapore: Web3 Innovation, Global Collaboration & Industry Connect",
    date: "Oct 7, 2026",
    location: "Marina Bay Sands, Singapore",
    about:
      "TOKEN2049 Singapore 2026, held on 7–8 October at Marina Bay Sands, ranked among the biggest crypto and Web3 conferences worldwide, connecting MST Blockchain with global founders, liquidity partners, and institutional ecosystems.",
    ctaLabel: "View TOKEN2049 Gallery",
    ctaHref: "https://mstblockchain.com/corporate-events/token2049-singapore",
    outcomes: [
      {
        heading: "GLOBAL ECOSYSTEM PARTNERSHIPS",
        body: "Connected MST Layer-1 infrastructure with international Web3 founders, institutional partners, and developer tooling teams.",
      },
      {
        heading: "INTERNATIONAL PROTOCOL VISIBILITY",
        body: "Showcased MST Blockchain's high-throughput EVM architecture and enterprise suite on one of Web3's largest global stages.",
      },
    ],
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

export default function EventsPage() {
  const { isLight } = useTheme();
  const [filterStatus, setFilterStatus] = useState<"All" | "Upcoming" | "Past">(
    "All",
  );
  const [activeTabId, setActiveTabId] = useState<string>("unchained");
  const [activeHeroPill, setActiveHeroPill] = useState<number>(0);

  const filteredCorporate =
    filterStatus === "All"
      ? CORPORATE_EVENTS
      : CORPORATE_EVENTS.filter((ev) => ev.status === filterStatus);

  const activeSpotlight =
    SPOTLIGHT_TABS.find((t) => t.id === activeTabId) ?? SPOTLIGHT_TABS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* 1. Centered Dark Atmospheric Hero (Naver Cloud Studio Style) */}
        <section
          aria-label="Events Hero"
          className="theme-keep-dark relative w-full bg-[#04060A] text-white pt-16 pb-12 lg:pt-24 lg:pb-14 overflow-hidden border-b border-white/10"
        >
          {/* Ambient Glows + Architectural Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-blueprint-ticks opacity-45" />
            <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#e22b35]/18 blur-[120px]" />
            <div className="absolute top-12 right-1/5 w-[320px] h-[320px] rounded-full bg-[#e22b35]/12 blur-[110px]" />
          </div>

          <div className="relative z-10 editorial-container flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e22b35]/40 bg-[#e22b35]/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              ALL EVENTS
            </span>

            <h1
              className="mt-5 max-w-[780px] text-[38px] sm:text-[54px] lg:text-[64px] font-bold leading-[1.04] tracking-[-0.03em] text-white"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              Track what&apos;s next,
              <span className="block text-white/65">revisit what shipped.</span>
            </h1>

            <p className="mt-4 max-w-[600px] text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#B8C0CC]">
              Explore our summit presentations, developer conferences, validator
              bootcamps, and industrial collaborations.
            </p>

            <div className="mt-7">
              <BrandButton
                href="https://mstblockchain.com/corporate-events"
                external
                tone="light"
                size="compact"
              >
                Explore Corporate Events
              </BrandButton>
            </div>

            {/* Bottom 3 Floating Preview Pills */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-[780px]">
              {[
                {
                  title: "Summits & Corporate",
                  sub: "4 Past Global Events",
                  href: "#corporate-summits",
                },
                {
                  title: "Unchained Summit",
                  sub: "Mar 1, 2026 · Bangalore",
                  href: "#spotlight",
                },
                {
                  title: "Colleges & Universities",
                  sub: "CampusVerse DDU Edition",
                  href: "#tracks-overview",
                },
              ].map((pill, idx) => (
                <a
                  key={pill.title}
                  href={pill.href}
                  onMouseEnter={() => setActiveHeroPill(idx)}
                  className={`rounded-[12px] border px-4 py-3 text-left transition-all duration-300 ${
                    activeHeroPill === idx
                      ? "bg-[#12161F] border-[#e22b35]/65 shadow-[0_12px_32px_rgba(226,43,53,0.18)]"
                      : "bg-[#0B0E14]/90 border-white/12 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-bold text-white truncate">
                      {pill.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#e22b35] shrink-0" />
                  </div>
                  <span className="mt-0.5 block text-[11.5px] text-[#9AA3A6]">
                    {pill.sub}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Ecosystem Summits & Corporate — 4-Card Gradient Showcase */}
        <section
          id="corporate-summits"
          aria-label="Ecosystem Summits and Corporate"
          className={`relative w-full py-16 lg:py-24 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="dots" isLight={isLight} />

          <div className="relative z-10 editorial-container flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-[#ffffff]">
                  Ecosystem Summits &amp; Corporate
                </h2>
                <p className="mt-2 text-[14.5px] text-[#9AA3A6] max-w-[600px]">
                  Explore our summit presentations, developer conferences,
                  validator bootcamps, and industrial collaborations.
                </p>
              </div>

              {/* Filter Pills: All 4 | Upcoming 0 | Past 4 */}
              <div className="flex items-center gap-2">
                {[
                  { label: "All", count: 4 },
                  { label: "Upcoming", count: 0 },
                  { label: "Past", count: 4 },
                ].map((tab) => {
                  const active = filterStatus === tab.label;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() =>
                        setFilterStatus(
                          tab.label as "All" | "Upcoming" | "Past",
                        )
                      }
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#e22b35] border-[#e22b35] text-white"
                          : isLight
                            ? "bg-white border-black/12 text-[#111315] hover:border-[#e22b35]"
                            : "bg-[#0B0D12] border-white/12 text-[#9AA3A6] hover:text-white"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`text-[11px] ${
                          active ? "text-white/85" : "text-[#9AA3A6]"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredCorporate.length === 0 ? (
              <div
                className={`rounded-[16px] border p-12 text-center ${
                  isLight
                    ? "bg-white border-black/10"
                    : "bg-[#0B0D12] border-white/12"
                }`}
              >
                <p className="text-[15px] text-[#9AA3A6]">
                  No upcoming corporate summits scheduled yet. Check back soon
                  or browse our past events.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredCorporate.map((ev) => {
                  const gradientStyle =
                    ev.accent === "crimson"
                      ? "bg-[radial-gradient(circle_at_85%_85%,rgba(226,43,53,0.45),transparent_55%),linear-gradient(155deg,#1A0B0E_0%,#0B0D12_100%)]"
                      : ev.accent === "obsidian"
                        ? "bg-[radial-gradient(circle_at_85%_85%,rgba(226,43,53,0.28),transparent_55%),linear-gradient(155deg,#121620_0%,#080A0E_100%)]"
                        : ev.accent === "slate"
                          ? "bg-[radial-gradient(circle_at_85%_85%,rgba(148,163,184,0.22),transparent_55%),linear-gradient(155deg,#141821_0%,#090B10_100%)]"
                          : "bg-[radial-gradient(circle_at_85%_85%,rgba(226,43,53,0.35),transparent_55%),linear-gradient(155deg,#191214_0%,#090B10_100%)]";

                  return (
                    <a
                      key={ev.id}
                      href={ev.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`theme-keep-dark group relative min-h-[320px] rounded-[16px] border border-white/12 p-6 flex flex-col justify-between overflow-hidden text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#e22b35]/60 ${gradientStyle}`}
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-[5px] bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-white/90">
                            {ev.category}
                          </span>
                          <span className="text-[11px] font-semibold text-[#e22b35]">
                            {ev.status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-white/60">
                          <span>{ev.date}</span>
                          {ev.location && (
                            <>
                              <span>·</span>
                              <span>{ev.location}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-1 text-[17px] font-bold leading-[1.3] tracking-[-0.015em] text-white group-hover:text-[#ffccd0] transition-colors">
                          {ev.title}
                        </h3>

                        <p className="text-[12.5px] leading-[1.55] text-white/70 line-clamp-3">
                          {ev.summary}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white">
                        <span>VIEW GALLERY</span>
                        <ArrowRight className="w-4 h-4 text-[#e22b35] transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 3. Tabbed Featured Event Spotlight (Naver Cloud Service-Tab Style) */}
        <section
          id="spotlight"
          aria-label="Event Spotlight"
          className={`relative w-full py-16 lg:py-24 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="ticks" isLight={isLight} />

          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-[#ffffff]">
                  Featured Event Deep-Dive
                </h2>
                <p className="mt-2 text-[14.5px] text-[#9AA3A6]">
                  Keynotes, technical workshops, and ecosystem outcomes across
                  every track.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous spotlight"
                  onClick={() => {
                    const idx = SPOTLIGHT_TABS.findIndex(
                      (t) => t.id === activeTabId,
                    );
                    const prev =
                      SPOTLIGHT_TABS[
                        (idx - 1 + SPOTLIGHT_TABS.length) %
                          SPOTLIGHT_TABS.length
                      ];
                    setActiveTabId(prev.id);
                  }}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                    isLight
                      ? "bg-white border-black/12 text-[#111315] hover:border-[#e22b35]"
                      : "bg-[#0B0D12] border-white/15 text-white hover:border-[#e22b35]"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next spotlight"
                  onClick={() => {
                    const idx = SPOTLIGHT_TABS.findIndex(
                      (t) => t.id === activeTabId,
                    );
                    const next =
                      SPOTLIGHT_TABS[(idx + 1) % SPOTLIGHT_TABS.length];
                    setActiveTabId(next.id);
                  }}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                    isLight
                      ? "bg-white border-black/12 text-[#111315] hover:border-[#e22b35]"
                      : "bg-[#0B0D12] border-white/15 text-white hover:border-[#e22b35]"
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Category Icon Tabs */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-3 border-b pb-4 ${
                isLight ? "border-black/10" : "border-white/10"
              }`}
            >
              {SPOTLIGHT_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`flex flex-col items-center gap-2 rounded-[12px] p-3.5 transition-all cursor-pointer border ${
                      active
                        ? isLight
                          ? "bg-white border-[#e22b35]/50 shadow-xs text-[#111315]"
                          : "bg-[#11151E] border-[#e22b35]/60 text-white"
                        : isLight
                          ? "border-transparent text-[#6B7280] hover:text-[#111315]"
                          : "border-transparent text-[#9AA3A6] hover:text-white"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-[9px] flex items-center justify-center ${
                        active
                          ? "bg-[#e22b35] text-white"
                          : isLight
                            ? "bg-black/5 text-[#111315]"
                            : "bg-white/5 text-[#9AA3A6]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[12.5px] font-semibold text-center">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Split Featured Panel: Left Tall Crimson/Obsidian Card + Right 2-Col Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="theme-keep-dark lg:col-span-4 rounded-[18px] bg-[radial-gradient(circle_at_85%_15%,rgba(226,43,53,0.42),transparent_60%),linear-gradient(160deg,#151821_0%,#080A0E_100%)] border border-white/15 p-7 flex flex-col justify-between gap-8 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#e22b35] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white">
                    {activeSpotlight.panelTag}
                  </span>

                  <h3 className="mt-5 text-[24px] sm:text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                    {activeSpotlight.title}
                  </h3>

                  <div className="mt-4 flex flex-col gap-2 text-[13px] text-white/75">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#e22b35]" />
                      {activeSpotlight.date}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#e22b35]" />
                      {activeSpotlight.location}
                    </span>
                  </div>
                </div>

                <div>
                  <BrandButton
                    href={activeSpotlight.ctaHref}
                    external
                    tone="light"
                    size="compact"
                    className="w-full"
                  >
                    {activeSpotlight.ctaLabel}
                  </BrandButton>
                </div>
              </div>

              <div
                className={`lg:col-span-8 rounded-[18px] border p-7 sm:p-8 flex flex-col justify-between gap-6 ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                    : "bg-[#0B0D12] border-white/12"
                }`}
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                    About the Event
                  </span>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#9AA3A6]">
                    {activeSpotlight.about}
                  </p>
                </div>

                <div
                  className={`pt-6 border-t grid grid-cols-1 md:grid-cols-2 gap-6 ${
                    isLight ? "border-black/10" : "border-white/10"
                  }`}
                >
                  {activeSpotlight.outcomes.map((outcome) => (
                    <div key={outcome.heading} className="flex flex-col gap-2">
                      <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#ffffff]">
                        {outcome.heading}
                      </h4>
                      <p className="text-[13px] leading-[1.6] text-[#9AA3A6]">
                        {outcome.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Summits & Corporate + Colleges & Universities Overview */}
        <section
          id="tracks-overview"
          aria-label="Event Categories"
          className="relative w-full py-16 lg:py-24 overflow-hidden"
        >
          <SectionTexture variant="lines" isLight={isLight} />

          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Summits & Corporate Card */}
              <div
                className={`rounded-[18px] border p-7 sm:p-8 flex flex-col justify-between gap-6 ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                    : "bg-[#0B0D12] border-white/12"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#e22b35]">
                      Summits &amp; Corporate
                    </span>
                    <a
                      href="https://mstblockchain.com/corporate-events"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#ffffff] hover:text-[#e22b35] transition-colors"
                    >
                      <span>View All</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[12px] text-[#9AA3A6]">
                    <span className="rounded bg-[#e22b35]/15 px-2 py-0.5 text-[#e22b35] font-semibold">
                      Past
                    </span>
                    <span>Oct 1, 2025</span>
                  </div>

                  <h3 className="mt-3 text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#ffffff]">
                    Smart Tech Asia: TECHNOLOGY, INNOVATION &amp; INDUSTRY
                    CONNECT
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.65] text-[#9AA3A6]">
                    Smart Tech Asia brought together technology innovators,
                    industry leaders, solution providers, and enterprise
                    decision-makers to explore the latest advancements in smart
                    technologies, digital transformation, and emerging
                    innovations. The event provided a collaborative platform for
                    networking, knowledge exchange, and discovering solutions
                    driving the future of intelligent industries.
                  </p>
                </div>

                <div>
                  <BrandButton
                    href="https://mstblockchain.com/corporate-events/smart-tech-asia"
                    external
                    tone={isLight ? "dark" : "light"}
                    size="compact"
                  >
                    Explore
                  </BrandButton>
                </div>
              </div>

              {/* Colleges & Universities Card */}
              <div
                className={`rounded-[18px] border p-7 sm:p-8 flex flex-col justify-between gap-6 ${
                  isLight
                    ? "bg-white border-black/10 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                    : "bg-[#0B0D12] border-white/12"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#e22b35]">
                      Colleges &amp; Universities
                    </span>
                    <a
                      href="https://mstblockchain.com/college-events"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#ffffff] hover:text-[#e22b35] transition-colors"
                    >
                      <span>View All</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[12px] text-[#9AA3A6]">
                    <span className="rounded bg-[#e22b35]/15 px-2 py-0.5 text-[#e22b35] font-semibold">
                      Past
                    </span>
                    <span>Dec 1, 2025</span>
                  </div>

                  <h3 className="mt-3 text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#ffffff]">
                    CampusVerse (DDU Edition): Dharmsinh Desai University,
                    Nadiad, Gujarat
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.65] text-[#9AA3A6]">
                    Held on 12th December, the DDU Edition of CampusVerse
                    brought blockchain concepts off the slides and onto the
                    blackboard at Dharmsinh Desai University in Nadiad, Gujarat
                    — a session built around curiosity, discussion, and hands-on
                    learning rather than a straight lecture format.
                  </p>
                </div>

                <div>
                  <BrandButton
                    href="https://mstblockchain.com/college-events/ddu"
                    external
                    tone={isLight ? "dark" : "light"}
                    size="compact"
                  >
                    Explore
                  </BrandButton>
                </div>
              </div>
            </div>

            {/* Bottom 3-Card Quick-Link Strip (Naver Cloud Promo Strip Style) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="https://mstblockchain.com/corporate-events"
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-[14px] border p-5 flex items-center justify-between gap-4 transition-colors ${
                  isLight
                    ? "bg-white border-black/10 hover:border-[#e22b35]"
                    : "bg-[#0B0D12] border-white/12 hover:border-[#e22b35]"
                }`}
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                    Corporate
                  </span>
                  <p className="mt-1 text-[14.5px] font-bold text-[#ffffff]">
                    All Corporate Events &amp; Summits
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#9AA3A6] group-hover:text-[#e22b35] shrink-0" />
              </a>

              <a
                href="https://mstblockchain.com/college-events"
                target="_blank"
                rel="noopener noreferrer"
                className="theme-keep-dark group rounded-[14px] bg-[#e22b35] p-5 flex items-center justify-between gap-4 text-white transition-opacity hover:opacity-95"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/80">
                    CampusVerse
                  </span>
                  <p className="mt-1 text-[14.5px] font-bold text-white">
                    Explore College &amp; University Events
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-white shrink-0" />
              </a>

              <a
                href="/grants"
                className={`group rounded-[14px] border p-5 flex items-center justify-between gap-4 transition-colors ${
                  isLight
                    ? "bg-white border-black/10 hover:border-[#e22b35]"
                    : "bg-[#0B0D12] border-white/12 hover:border-[#e22b35]"
                }`}
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                    Build &amp; Fund
                  </span>
                  <p className="mt-1 text-[14.5px] font-bold text-[#ffffff]">
                    Apply for MST Ecosystem Grants
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#9AA3A6] group-hover:text-[#e22b35] shrink-0" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
