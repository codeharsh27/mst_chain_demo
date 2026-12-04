"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTheme } from "@/components/providers/ThemeProvider";
import { COLLEGE_EVENTS } from "@/data/events";

export default function UniversityEventsPage() {
  const { isLight } = useTheme();
  const [filter, setFilter] = useState<"All" | "Upcoming" | "Past">("All");

  const filtered =
    filter === "All"
      ? COLLEGE_EVENTS
      : COLLEGE_EVENTS.filter((ev) => ev.status === filter);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* 1. University Hero with Live Campus Workshop Background (Light & Dark Mode) */}
        <section
          aria-label="University Events Hero"
          className={`relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-between py-10 lg:py-16 border-b overflow-hidden ${
            isLight
              ? "border-black/10 bg-[#F7F6F2]"
              : "border-white/10 bg-[#05070B]"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <img
              src="/images/university-live-hero.jpg"
              alt=""
              className="h-full w-full object-cover object-center opacity-100"
            />
            <div
              className={`absolute inset-0 ${
                isLight
                  ? "bg-gradient-to-tr from-[#F7F6F2]/92 via-[#F7F6F2]/42 to-transparent"
                  : "bg-gradient-to-tr from-[#000000]/88 via-[#000000]/32 to-transparent"
              }`}
            />
          </div>

          <div className="relative z-10 editorial-container w-full">
            <Link
              href="/events"
              className={`inline-flex items-center gap-2 self-start text-[13px] font-semibold transition-colors hover:text-[#e22b35] ${
                isLight ? "text-[#374151]" : "text-white/80"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Events</span>
            </Link>
          </div>

          <div className="relative z-10 editorial-container w-full flex flex-col gap-5 mt-auto pt-16">
            <h1
              className="max-w-[780px] text-[38px] sm:text-[54px] lg:text-[66px] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[#ffffff]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              Colleges &amp;
              <span className="block text-[#e22b35]">Universities.</span>
            </h1>

            <p
              className={`max-w-[580px] text-[16px] leading-[1.65] ${
                isLight ? "text-[#374151]" : "text-[#C6CCCD]"
              }`}
            >
              Bringing blockchain concepts off the slides and onto the
              blackboard — CampusVerse sessions built around curiosity,
              discussion, and hands-on learning.
            </p>
          </div>
        </section>

        {/* 2. University Events Only Grid (Exact Replica of Corporate 2-Col Landscape Cards) */}
        <section
          aria-label="University Events List"
          className="relative w-full py-16 lg:py-24 overflow-hidden"
        >
          <div className="editorial-container flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[26px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#ffffff]">
                  All CampusVerse Editions
                </h2>
                <p className="mt-1 text-[14px] text-[#9AA3A6]">
                  Showing college and university events only.
                </p>
              </div>

              <div
                className={`inline-flex items-center rounded-full border p-1 whitespace-nowrap self-start sm:self-auto ${
                  isLight
                    ? "bg-white border-black/12"
                    : "bg-[#0B0D12] border-white/12"
                }`}
              >
                {[
                  { label: "All", count: COLLEGE_EVENTS.length },
                  { label: "Upcoming", count: 0 },
                  { label: "Past", count: COLLEGE_EVENTS.length },
                ].map((tab) => {
                  const active = filter === tab.label;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() =>
                        setFilter(tab.label as "All" | "Upcoming" | "Past")
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-[#e22b35] text-white"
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

            {filtered.length === 0 ? (
              <div
                className={`rounded-[18px] border p-12 text-center ${
                  isLight
                    ? "bg-white border-black/10"
                    : "bg-[#0B0D12] border-white/12"
                }`}
              >
                <p className="text-[15px] text-[#9AA3A6]">
                  No upcoming university editions scheduled yet. Switch to
                  &ldquo;All&rdquo; or &ldquo;Past&rdquo; to explore CampusVerse
                  DDU Edition.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filtered.map((ev) => (
                  <Link
                    key={ev.slug}
                    href={`/events/${ev.slug}`}
                    className={`group relative min-h-[290px] sm:min-h-[320px] rounded-[20px] border p-7 sm:p-9 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#e22b35]/65 ${
                      isLight
                        ? "bg-white border-black/12 text-[#111315] shadow-[0_14px_40px_rgba(15,23,42,0.08)]"
                        : "bg-[#070A12] border-white/15 text-white shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    {/* Full-Bleed Right-Weighted Visual Background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                    >
                      <img
                        src="/images/event-campusverse.jpg"
                        alt=""
                        className={`h-full w-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.04] ${
                          isLight ? "opacity-90" : "opacity-85"
                        }`}
                      />
                      <div
                        className={`absolute inset-0 ${
                          isLight
                            ? "bg-gradient-to-r from-white via-white/88 to-white/15"
                            : "bg-gradient-to-r from-[#070A12]/96 via-[#070A12]/80 to-[#070A12]/20"
                        }`}
                      />
                      <div
                        className={`absolute inset-0 ${
                          isLight
                            ? "bg-gradient-to-t from-white/85 via-transparent to-white/35"
                            : "bg-gradient-to-t from-[#070A12]/85 via-transparent to-[#070A12]/35"
                        }`}
                      />
                    </div>

                    {/* Top Brand / Category Row */}
                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-2 text-[12px] font-semibold tracking-[-0.01em] ${
                          isLight ? "text-[#111315]" : "text-white/90"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-[#e22b35]" />
                        {ev.category}
                      </span>
                      <span
                        className={`rounded-full border backdrop-blur-sm px-3 py-0.5 text-[11px] font-semibold ${
                          isLight
                            ? "border-black/15 bg-white/85 text-[#111315]"
                            : "border-white/20 bg-white/10 text-white/90"
                        }`}
                      >
                        {ev.status}
                      </span>
                    </div>

                    {/* Left-Aligned Display Title + Summary + Bottom Pills */}
                    <div className="relative z-10 max-w-[380px] flex flex-col gap-3 mt-8">
                      <h3
                        className={`text-[22px] sm:text-[26px] font-bold leading-[1.15] tracking-[-0.02em] transition-colors group-hover:text-[#e22b35] ${
                          isLight ? "text-[#111315]" : "text-white"
                        }`}
                      >
                        {ev.title}
                      </h3>

                      <p
                        className={`text-[13.5px] leading-[1.55] line-clamp-2 ${
                          isLight ? "text-[#4B5563]" : "text-[#C6CCCD]"
                        }`}
                      >
                        {ev.summary}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm px-3 py-1 text-[11px] font-medium ${
                            isLight
                              ? "border-black/12 bg-white/90 text-[#111315]"
                              : "border-white/20 bg-white/10 text-white/90"
                          }`}
                        >
                          <Calendar className="w-3 h-3 text-[#e22b35]" />
                          {ev.date}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm px-3 py-1 text-[11px] font-medium ${
                            isLight
                              ? "border-black/12 bg-white/90 text-[#111315]"
                              : "border-white/20 bg-white/10 text-white/90"
                          }`}
                        >
                          <MapPin className="w-3 h-3 text-[#e22b35]" />
                          {ev.location}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
