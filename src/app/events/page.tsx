"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Calendar,
  Globe,
  GraduationCap,
  MapPin,
  Rocket,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  COLLEGE_EVENTS,
  CORPORATE_EVENTS,
  MST_EVENTS,
} from "@/data/events";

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
  const [corpFilter, setCorpFilter] = useState<"All" | "Upcoming" | "Past">(
    "All",
  );
  const [directoryFilter, setDirectoryFilter] = useState<
    "all" | "college" | "corporate"
  >("all");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const allEventsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = allEventsRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const next = Math.max(0, Math.min(1, -rect.top / scrollable));
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const filteredCorporate =
    corpFilter === "All"
      ? CORPORATE_EVENTS
      : CORPORATE_EVENTS.filter((ev) => ev.status === corpFilter);

  const directoryEvents =
    directoryFilter === "all"
      ? MST_EVENTS
      : MST_EVENTS.filter((ev) => ev.track === directoryFilter);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* 1. Full-Desktop Crimson Hero with Pixel & Box-Line Corner Patterns */}
        <section
          aria-label="Events Hero"
          className="theme-keep-dark relative w-full min-h-[calc(100vh-5rem)] bg-gradient-to-br from-[#E22B35] via-[#C81E28] to-[#94141C] text-white flex flex-col justify-between overflow-hidden"
        >
          {/* Subtle Grain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.06]"
          />

          {/* Pixelated + Box-Line Corner Patterns (Top-Left, Top-Right, Bottom-Left, Bottom-Right) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute top-0 left-0 w-40 h-40 sm:w-56 sm:h-56 text-white/18"
            fill="none"
          >
            <path
              d="M0 44H220M0 88H176M0 132H132M0 176H88M44 0V220M88 0V176M132 0V132M176 0V88"
              stroke="currentColor"
              strokeWidth="1"
            />
            <rect x="0" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.35" />
            <rect x="44" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.25" />
            <rect x="88" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
            <rect x="0" y="88" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
            <rect x="132" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.12" />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute top-0 right-0 w-40 h-40 sm:w-56 sm:h-56 text-white/18"
            fill="none"
          >
            <path
              d="M0 44H220M44 88H220M88 132H220M132 176H220M44 0V88M88 0V132M132 0V176M176 0V220"
              stroke="currentColor"
              strokeWidth="1"
            />
            <rect x="176" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.35" />
            <rect x="132" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.25" />
            <rect x="88" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
            <rect x="176" y="88" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
            <rect x="44" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.12" />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="hidden sm:block pointer-events-none absolute bottom-0 left-0 w-44 h-44 lg:w-52 lg:h-52 text-white/14"
            fill="none"
          >
            <path
              d="M0 44H88M0 88H132M0 132H176M0 176H220M44 0V220M88 44V220M132 88V220M176 132V220"
              stroke="currentColor"
              strokeWidth="1"
            />
            <rect x="0" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.3" />
            <rect x="44" y="132" width="44" height="44" fill="currentColor" fillOpacity="0.2" />
            <rect x="88" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.14" />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="hidden sm:block pointer-events-none absolute bottom-0 right-0 w-44 h-44 lg:w-52 lg:h-52 text-white/14"
            fill="none"
          >
            <path
              d="M132 44H220M88 88H220M44 132H220M0 176H220M44 132V220M88 88V220M132 44V220M176 0V220"
              stroke="currentColor"
              strokeWidth="1"
            />
            <rect x="176" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.3" />
            <rect x="132" y="132" width="44" height="44" fill="currentColor" fillOpacity="0.2" />
            <rect x="88" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.14" />
          </svg>

          <div className="relative z-10 editorial-container flex-1 flex flex-col justify-between py-12 lg:py-16">
            {/* Top Spacer */}
            <div className="h-2" />

            {/* Center Bold Display Headline (100% consistent brand Aeonik font) */}
            <div className="mx-auto max-w-[860px] text-center py-8">
              <span className="inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white mb-6">
                ALL EVENTS
              </span>

              <h1
                className="text-[42px] sm:text-[64px] lg:text-[80px] font-black uppercase leading-[0.98] tracking-[-0.03em] text-white"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              >
                JOIN US AT MST
                <span className="block mt-1">ECOSYSTEM EVENTS</span>
              </h1>

              <p className="mt-6 mx-auto max-w-[580px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-white/88">
                Track what&apos;s next and revisit what shipped across
                corporate summits, developer conferences, and university
                editions.
              </p>
            </div>

            {/* Bottom Anchor Bar: Metadata Left + CTAs Right */}
            <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-wrap items-center gap-8 sm:gap-12">
                <div className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/75">
                    <MapPin className="w-3.5 h-3.5" />
                    EVENT TRACKS
                  </span>
                  <span className="text-[15px] font-bold text-white">
                    Corporate &amp; CampusVerse
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/75">
                    <Calendar className="w-3.5 h-3.5" />
                    ALL EVENTS
                  </span>
                  <span className="text-[15px] font-bold text-white">
                    {MST_EVENTS.length} Shipped Editions
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <BrandButton href="#all-events" tone="light" size="compact">
                  EXPLORE ALL EVENTS
                </BrandButton>
                <a
                  href="https://mstblockchain.com/corporate-events"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-[40px] rounded-[10px] border border-white/40 bg-white/10 px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-white/20 transition-colors"
                >
                  CORPORATE ARCHIVE
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Two Main Event Track Blocks (Exact Replica of Collection Card Reference) */}
        <section
          id="event-tracks"
          aria-label="Corporate and University Event Tracks"
          className={`relative w-full py-16 lg:py-24 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="ticks" isLight={isLight} />

          <div className="relative z-10 editorial-container flex flex-col gap-12">
            {/* Centered Section Headline */}
            <div className="text-center max-w-[680px] mx-auto">
              <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.08] tracking-[-0.025em] text-[#ffffff]">
                Two Tracks. One Ecosystem.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#9AA3A6]">
                Explore flagship corporate summits and hands-on university
                editions across the MST Blockchain network.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1060px] mx-auto w-full">
              {[
                {
                  pill: "corporate",
                  title: "Corporate Events",
                  description:
                    "explore global summits, developer conferences, and enterprise keynotes from smart tech asia to token2049.",
                  cta: "Explore Corporate Events",
                  href: "/events/corporate",
                  image: "/images/resource-hub-burst.jpg",
                },
                {
                  pill: "university",
                  title: "Colleges & Universities",
                  description:
                    "explore campusverse sessions bringing blockchain concepts off the slides and onto the blackboard.",
                  cta: "Explore University Events",
                  href: "/events/universities",
                  image: "/images/grant-scale.jpg",
                },
              ].map((block) => (
                <div
                  key={block.pill}
                  className="theme-keep-dark group relative rounded-[28px] bg-[#161618] border border-white/10 overflow-hidden flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
                >
                  {/* Top Content Area */}
                  <div className="relative z-10 p-8 sm:p-10 pb-4 flex flex-col items-start">
                    <span className="inline-block rounded-full bg-white text-[#111315] px-4 py-1 text-[11.5px] font-semibold tracking-[-0.01em]">
                      {block.pill}
                    </span>

                    <h3 className="mt-5 text-[30px] sm:text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                      {block.title}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#9AA3A6] max-w-[400px]">
                      {block.description}
                    </p>

                    <div className="mt-6">
                      <BrandButton href={block.href} tone="light" size="compact">
                        {block.cta}
                      </BrandButton>
                    </div>
                  </div>

                  {/* Bottom Sculptural Visual Area */}
                  <div className="relative h-[220px] sm:h-[250px] w-full overflow-hidden">
                    <img
                      src={block.image}
                      alt=""
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {/* Seamless Top Blend into #161618 Card Body */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#161618] via-[#161618]/20 to-transparent"
                    />
                    {/* Subtle 4-Point Sparkle Accents */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="pointer-events-none absolute top-8 left-10 w-5 h-5 text-[#e22b35]/80"
                      fill="currentColor"
                    >
                      <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
                    </svg>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="pointer-events-none absolute top-14 right-12 w-3.5 h-3.5 text-white/55"
                      fill="currentColor"
                    >
                      <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Best Highlights & Upcoming Events */}
        <section
          id="corporate-events"
          aria-label="Best and Upcoming Events"
          className={`relative w-full py-16 lg:py-24 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="dots" isLight={isLight} />

          <div className="relative z-10 editorial-container flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                  Featured Highlights &amp; Upcoming
                </span>
                <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-[#ffffff]">
                  Best &amp; Upcoming Events
                </h2>
                <p className="mt-2 text-[14.5px] text-[#9AA3A6] max-w-[600px]">
                  Explore our flagship summit presentations, developer
                  conferences, and upcoming ecosystem gatherings.
                </p>
              </div>

              <div
                className={`inline-flex items-center rounded-full border p-1 whitespace-nowrap shrink-0 self-start md:self-auto ${
                  isLight
                    ? "bg-white border-black/12"
                    : "bg-[#0B0D12] border-white/12"
                }`}
              >
                {[
                  { label: "All", count: CORPORATE_EVENTS.length },
                  { label: "Upcoming", count: 0 },
                  { label: "Past", count: CORPORATE_EVENTS.length },
                ].map((tab) => {
                  const active = corpFilter === tab.label;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() =>
                        setCorpFilter(
                          tab.label as "All" | "Upcoming" | "Past",
                        )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-[#e22b35] text-white shadow-xs"
                          : isLight
                            ? "text-[#4B5563] hover:text-[#111315]"
                            : "text-[#9AA3A6] hover:text-white"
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
                  No upcoming corporate summits scheduled yet. Switch to
                  &ldquo;All&rdquo; or &ldquo;Past&rdquo; to inspect our
                  previous events.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredCorporate.map((ev) => {
                  const passBg =
                    ev.accent === "crimson"
                      ? "bg-gradient-to-br from-[#F03842] via-[#E22B35] to-[#9E1620]"
                      : ev.accent === "obsidian"
                        ? "bg-gradient-to-br from-[#3B4761] via-[#273044] to-[#141824]"
                        : ev.accent === "slate"
                          ? "bg-gradient-to-br from-[#5B4B73] via-[#3E3252] to-[#1D1729]"
                          : "bg-gradient-to-br from-[#E25435] via-[#C63822] to-[#7F1916]";

                  const watermark =
                    ev.slug === "token2049-singapore"
                      ? "2049"
                      : ev.slug === "unchain-2026"
                        ? "MST"
                        : ev.slug === "ignite-2026"
                          ? "Ignite"
                          : "Asia";

                  return (
                    <div
                      key={ev.slug}
                      className={`group rounded-[18px] border p-4 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 ${
                        isLight
                          ? "bg-white border-black/15 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:border-[#e22b35]/60"
                          : "bg-[#0B0D12] border-white/15 hover:border-[#e22b35]/60"
                      }`}
                    >
                      <div className="flex flex-col gap-4">
                        {/* Top Embossed Pass Card */}
                        <Link
                          href={`/events/${ev.slug}`}
                          className={`theme-keep-dark relative h-[170px] rounded-[12px] border border-white/20 p-4 flex flex-col justify-between overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.35)] ${passBg}`}
                        >
                          <div className="relative z-10 flex items-center justify-between text-[11.5px] font-semibold text-white/90">
                            <span className="truncate pr-2">{ev.category}</span>
                            <span className="shrink-0">{ev.status}</span>
                          </div>

                          <div
                            aria-hidden="true"
                            className="pointer-events-none select-none -mb-3 -ml-1 text-[58px] font-black leading-[0.85] tracking-[-0.04em] text-black/22 drop-shadow-[0_1px_1px_rgba(255,255,255,0.22)]"
                          >
                            {watermark}
                          </div>
                        </Link>

                        {/* Middle Metadata */}
                        <div className="flex flex-col items-start gap-1.5 px-1">
                          <span className="text-[12.5px] font-semibold text-[#e22b35]">
                            {ev.date}
                          </span>

                          <Link
                            href={`/events/${ev.slug}`}
                            className="text-[16px] font-bold leading-[1.3] tracking-[-0.015em] text-[#ffffff] line-clamp-2 group-hover:text-[#e22b35] transition-colors"
                          >
                            {ev.title}
                          </Link>

                          <span className="text-[12.5px] text-[#9AA3A6]">
                            {ev.location}
                          </span>
                        </div>
                      </div>

                      {/* Signature Brand CTA Button */}
                      <div className="pt-1">
                        <BrandButton
                          href={`/events/${ev.slug}`}
                          tone={isLight ? "dark" : "light"}
                          size="compact"
                          className="w-full"
                        >
                          View Details
                        </BrandButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 4. Section 3: Full-Screen Sticky Scroll-Driven All Events Grid (Fancy.Design Style) */}
        <section
          ref={allEventsRef}
          id="all-events"
          aria-label="All Events List"
          className="relative w-full h-[200vh] overflow-clip"
        >
          <div
            className={`sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between ${
              isLight ? "bg-[#F7F6F2]" : "bg-[#000000]"
            }`}
          >
            <SectionTexture variant="lines" isLight={isLight} />

            {/* Sticky Top Header Bar */}
            <div
              className={`relative z-20 w-full border-b backdrop-blur-md ${
                isLight
                  ? "border-black/10 bg-[#F7F6F2]/90"
                  : "border-white/10 bg-[#000000]/85"
              }`}
            >
              <div className="editorial-container py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                    All Events Directory
                  </span>
                  <h2 className="text-[24px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#ffffff]">
                    All MST Events
                  </h2>
                </div>

                <div
                  className={`inline-flex items-center rounded-full border p-1 whitespace-nowrap self-start sm:self-auto ${
                    isLight
                      ? "bg-white border-black/12"
                      : "bg-[#0B0D12] border-white/12"
                  }`}
                >
                  {[
                    { id: "all", label: `All (${MST_EVENTS.length})` },
                    {
                      id: "college",
                      label: `Universities (${COLLEGE_EVENTS.length})`,
                    },
                    {
                      id: "corporate",
                      label: `Corporate (${CORPORATE_EVENTS.length})`,
                    },
                  ].map((f) => {
                    const active = directoryFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() =>
                          setDirectoryFilter(
                            f.id as "all" | "college" | "corporate",
                          )
                        }
                        className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? "bg-[#e22b35] text-white"
                            : isLight
                              ? "text-[#4B5563] hover:text-[#111315]"
                              : "text-[#9AA3A6] hover:text-white"
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Staggered 4-Column Rising Visual Card Grid */}
            <div className="relative z-10 flex-1 overflow-hidden px-4 sm:px-8 max-w-[1400px] mx-auto w-full pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
                {[0, 1, 2, 3].map((colIdx) => {
                  // Distribute filtered events across 4 staggered columns (repeating cleanly when "All" so every column feels rich & balanced)
                  const colEvents =
                    directoryEvents.length >= 4
                      ? [
                          directoryEvents[colIdx % directoryEvents.length],
                          directoryEvents[
                            (colIdx + 2) % directoryEvents.length
                          ],
                        ]
                      : colIdx < directoryEvents.length
                        ? [directoryEvents[colIdx]]
                        : [];

                  const colOffsetStart = [40, 0, 70, 20][colIdx];
                  const colSpeed = [180, 120, 210, 150][colIdx];
                  const translateY =
                    colOffsetStart - scrollProgress * colSpeed;

                  return (
                    <div
                      key={colIdx}
                      style={{
                        transform: `translate3d(0, ${translateY}px, 0)`,
                      }}
                      className="flex flex-col gap-4 will-change-transform"
                    >
                      {colEvents.map((ev, rowIdx) => {
                        const cardBg =
                          ev.slug === "campusverse-ddu"
                            ? "bg-gradient-to-br from-[#2B3354] via-[#1C2340] to-[#0E1326]"
                            : ev.slug === "token2049-singapore"
                              ? "bg-gradient-to-br from-[#F03A44] via-[#D8222C] to-[#8C1119]"
                              : ev.slug === "unchain-2026"
                                ? "bg-gradient-to-br from-[#2C3E50] via-[#1B2838] to-[#0D1520]"
                                : ev.slug === "ignite-2026"
                                  ? "bg-gradient-to-br from-[#5B3B6B] via-[#3A2348] to-[#1D1126]"
                                  : "bg-gradient-to-br from-[#B84A27] via-[#8F2F19] to-[#4A140D]";

                        const CardIcon =
                          ev.slug === "campusverse-ddu"
                            ? GraduationCap
                            : ev.slug === "token2049-singapore"
                              ? Globe
                              : ev.slug === "unchain-2026"
                                ? Sparkles
                                : ev.slug === "ignite-2026"
                                  ? Rocket
                                  : Building2;

                        return (
                          <Link
                            key={`${ev.slug}-${colIdx}-${rowIdx}`}
                            href={`/events/${ev.slug}`}
                            className={`theme-keep-dark group relative h-[280px] sm:h-[310px] rounded-[22px] border border-white/15 p-5 flex flex-col justify-between overflow-hidden text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.02] hover:border-white/35 ${cardBg}`}
                          >
                            {/* Top Visual Icon Stage */}
                            <div className="flex-1 flex items-center justify-center">
                              <div className="w-20 h-20 rounded-[20px] bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                                <CardIcon className="w-10 h-10 text-white" />
                              </div>
                            </div>

                            {/* Bottom Title + White Pill Button */}
                            <div className="flex flex-col gap-2.5">
                              <div>
                                <span className="block text-[11px] font-medium text-white/75">
                                  {ev.category} · {ev.date}
                                </span>
                                <h3 className="mt-0.5 text-[18px] sm:text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-white line-clamp-2">
                                  {ev.title}
                                </h3>
                              </div>

                              <span className="w-full rounded-full bg-white text-[#111315] py-2 px-4 text-center text-[12px] font-bold tracking-[-0.01em] group-hover:bg-[#e22b35] group-hover:text-white transition-colors">
                                See details
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
