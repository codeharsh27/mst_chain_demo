"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";
import { getEventBySlug, MST_EVENTS } from "@/data/events";

export default function EventDetailPage() {
  const { isLight } = useTheme();
  const params = useParams<{ slug: string }>();
  const event = getEventBySlug(params?.slug ?? "");

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
        <Header />
        <main className="flex-1 pt-32 pb-24 editorial-container flex flex-col items-start gap-6">
          <h1 className="text-[36px] font-bold text-[#ffffff]">
            Event not found
          </h1>
          <p className="text-[15px] text-[#9AA3A6]">
            The requested event could not be found. Browse all MST Blockchain
            events below.
          </p>
          <BrandButton href="/events" tone={isLight ? "dark" : "light"}>
            Back to All Events
          </BrandButton>
        </main>
        <Footer />
      </div>
    );
  }

  const otherEvents = MST_EVENTS.filter((e) => e.slug !== event.slug).slice(
    0,
    3,
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* Hero Header */}
        <section
          aria-label="Event Overview"
          className={`relative w-full py-16 lg:py-24 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-blueprint-ticks opacity-50"
          />

          <div className="relative z-10 editorial-container flex flex-col gap-6 max-w-[920px]">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-[#9AA3A6] hover:text-[#e22b35] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Events</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-[12px]">
              <span className="rounded-full bg-[#e22b35] px-3 py-1 font-semibold uppercase tracking-[0.08em] text-white">
                {event.track === "college"
                  ? "Colleges & Universities"
                  : "Corporate Event"}
              </span>
              <span className="rounded-full border border-[#e22b35]/35 bg-[#e22b35]/10 px-3 py-1 font-semibold text-[#e22b35]">
                {event.category}
              </span>
              <span className="text-[#9AA3A6] font-semibold">
                {event.status}
              </span>
            </div>

            <h1
              className="text-[32px] sm:text-[44px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#ffffff]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              {event.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#9AA3A6]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#e22b35]" />
                {event.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#e22b35]" />
                {event.location}
              </span>
            </div>

            <div className="pt-2">
              <BrandButton
                href={event.externalUrl}
                external
                tone={isLight ? "dark" : "light"}
                size="compact"
              >
                {event.externalCtaLabel}
              </BrandButton>
            </div>
          </div>
        </section>

        {/* About the Event + Key Topics & Outcomes */}
        <section
          aria-label="Event Details"
          className={`relative w-full py-16 lg:py-24 border-b ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div className="editorial-container flex flex-col gap-12 max-w-[920px]">
            <div>
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                About the Event
              </span>
              <p className="mt-3 text-[16px] sm:text-[17.5px] leading-[1.7] text-[#9AA3A6]">
                {event.about}
              </p>
            </div>

            <div>
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                Key Topics &amp; Outcomes
              </span>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {event.outcomes.map((outcome) => (
                  <div
                    key={outcome.heading}
                    className={`rounded-[16px] border p-7 flex flex-col gap-3 ${
                      isLight
                        ? "bg-white border-black/10 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                        : "bg-[#0B0D12] border-white/12"
                    }`}
                  >
                    <h2 className="text-[14px] font-bold uppercase tracking-[0.06em] text-[#ffffff]">
                      {outcome.heading}
                    </h2>
                    <p className="text-[14px] leading-[1.65] text-[#9AA3A6]">
                      {outcome.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* More Events */}
        <section aria-label="More Events" className="w-full py-16 lg:py-20">
          <div className="editorial-container flex flex-col gap-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#ffffff]">
                More MST Events
              </h2>
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#e22b35] hover:underline"
              >
                <span>All Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherEvents.map((item) => (
                <Link
                  key={item.slug}
                  href={`/events/${item.slug}`}
                  className={`group rounded-[16px] border p-6 flex flex-col justify-between gap-4 transition-colors ${
                    isLight
                      ? "bg-white border-black/10 hover:border-[#e22b35]"
                      : "bg-[#0B0D12] border-white/12 hover:border-[#e22b35]"
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                      {item.category} · {item.date}
                    </span>
                    <h3 className="mt-2 text-[17px] font-bold leading-[1.3] text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#9AA3A6] group-hover:text-[#ffffff]">
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
