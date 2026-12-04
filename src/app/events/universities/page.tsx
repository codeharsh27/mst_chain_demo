"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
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
        {/* 1. University Hero with Campus / Developer Background */}
        <section
          aria-label="University Events Hero"
          className="theme-keep-dark relative w-full min-h-[calc(100vh-5rem)] flex items-end py-16 lg:py-24 border-b border-white/10 overflow-hidden bg-[#05070B]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <img
              src="/images/section-developers.jpg"
              alt=""
              className="h-full w-full object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/75 to-[#000000]/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/88 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 editorial-container w-full flex flex-col gap-6">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-white/75 hover:text-[#e22b35] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Events</span>
            </Link>

            <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#e22b35] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Colleges &amp; Universities</span>
            </div>

            <h1
              className="max-w-[780px] text-[38px] sm:text-[54px] lg:text-[66px] font-black uppercase leading-[0.98] tracking-[-0.03em] text-white"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              CampusVerse
              <span className="block text-[#e22b35]">University Editions.</span>
            </h1>

            <p className="max-w-[580px] text-[16px] leading-[1.65] text-[#C6CCCD]">
              Bringing blockchain concepts off the slides and onto the
              blackboard — sessions built around curiosity, discussion, and
              hands-on learning across colleges and universities.
            </p>
          </div>
        </section>

        {/* 2. University Events Only List */}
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
                  &ldquo;All&rdquo; or &ldquo;Past&rdquo; to view CampusVerse
                  DDU Edition.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filtered.map((ev) => (
                  <article
                    key={ev.slug}
                    className={`rounded-[20px] border p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-300 ${
                      isLight
                        ? "bg-white border-black/15 shadow-[0_10px_28px_rgba(15,23,42,0.05)] hover:border-[#e22b35]/60"
                        : "bg-[#0B0D12] border-white/15 hover:border-[#e22b35]/60"
                    }`}
                  >
                    <div className="lg:col-span-8 flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-[#9AA3A6]">
                        <span className="rounded bg-[#e22b35]/15 px-2.5 py-0.5 text-[#e22b35] font-semibold">
                          {ev.status}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#e22b35]" />
                          {ev.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#e22b35]" />
                          {ev.location}
                        </span>
                      </div>

                      <h3 className="text-[22px] sm:text-[26px] font-bold leading-[1.22] tracking-[-0.02em] text-[#ffffff]">
                        {ev.title}
                      </h3>

                      <p className="text-[14.5px] leading-[1.65] text-[#9AA3A6]">
                        {ev.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-4 flex lg:justify-end">
                      <BrandButton
                        href={`/events/${ev.slug}`}
                        tone={isLight ? "dark" : "light"}
                        size="compact"
                      >
                        Explore Event Details
                      </BrandButton>
                    </div>
                  </article>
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
