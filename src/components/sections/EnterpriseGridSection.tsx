"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

const CARDS = [
  {
    category: "News",
    title: "Scaling PoSA Past 4,000+ TPS",
    description:
      "Parlia consensus optimizations deliver three-second block finality and ~0.001 MSTC predictable fees for production enterprise rails.",
    image: "/images/section-enterprise.jpg",
    cta: "Read News",
    href: "/enterprise",
  },
  {
    category: "Engineering Blog",
    title: "Run Existing Logic On-Chain",
    description:
      "How teams anchor off-chain business computation onto MST Chain using Hardhat, Remix, MetaMask, and Truffle.",
    image: "/images/section-developers.jpg",
    cta: "Read Engineering",
    href: "/developerhub",
  },
  {
    category: "Product Blog",
    title: "Mobile & Social 1-Tap Onboarding",
    description:
      "Why mobile-number and social login onboarding removes wallet friction and unlocks mainstream consumer adoption.",
    image: "/images/blog-saral.jpg",
    cta: "Explore SARAL",
    href: "/developerhub",
  },
  {
    category: "Community",
    title: "Fractional Validator Economy",
    description:
      "Participate in transparent on-chain fractional node ownership and earn daily validation rewards without server overhead.",
    image: "/images/section-validators.jpg",
    cta: "Explore Validators",
    href: "/validators",
  },
  {
    category: "Grants",
    title: "Ship on MST With Ecosystem Grants",
    description:
      "Access technical mentorship and ecosystem grants for teams shipping RWA, payments, digital identity, and AI applications.",
    image: "/images/grant-scale.jpg",
    cta: "Explore Grants",
    href: "/grants",
  },
  {
    category: "Events",
    title: "Meet MST Builders Worldwide",
    description:
      "Join MST Chain builder summits, regional hackathons, and ambassador chapters across developer campuses.",
    image: "/images/event-ignite.jpg",
    cta: "Explore Events",
    href: "/validators",
  },
];

export function EnterpriseGridSection() {
  const { isLight } = useTheme();
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const updateVisible = () => {
      const next =
        window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 2 : 1;
      setVisibleCount(next);
      setStartIndex((prev) => Math.min(prev, Math.max(0, CARDS.length - next)));
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxStart = Math.max(0, CARDS.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxStart, prev + 1));
  };

  return (
    <section
      aria-label="Blog and Community"
      className="relative z-40 w-full py-20 sm:py-24 lg:py-28 overflow-hidden"
      style={{
        background: isLight
          ? "linear-gradient(180deg, #F7F6F2 0%, #FFFFFF 50%, #F7F6F2 100%)"
          : "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(30, 41, 59, 0.42) 0%, rgba(10, 12, 18, 0.85) 55%, #000000 100%)",
      }}
    >
      <div className="relative z-10 editorial-container flex flex-col gap-10">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2
              className={`text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.06] tracking-[-0.025em] ${
                isLight ? "text-[#111318]" : "text-[#ffffff]"
              }`}
            >
              Blog &amp; <span className="text-[#e22b35]">Community</span>
            </h2>
            <p
              className={`mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] max-w-[460px] ${
                isLight ? "text-[#4B5563]" : "text-[#9AA3A6]"
              }`}
            >
              News, Technical Deep-Dives, Grants, And Community Updates From MST
              Chain.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {/* Left & Right Swipe Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={startIndex === 0}
                aria-label="Previous cards"
                className={`w-10 h-10 rounded-full border disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer ${
                  isLight
                    ? "border-black/15 bg-white text-[#111318] hover:border-[#e22b35] hover:bg-[#e22b35] hover:text-white"
                    : "border-white/15 bg-[#141518] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff]"
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={startIndex >= maxStart}
                aria-label="Next cards"
                className={`w-10 h-10 rounded-full border disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer ${
                  isLight
                    ? "border-black/15 bg-white text-[#111318] hover:border-[#e22b35] hover:bg-[#e22b35] hover:text-white"
                    : "border-white/15 bg-[#141518] hover:border-[#e22b35] hover:bg-[#e22b35] text-[#ffffff]"
                }`}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <BrandButton href="/enterprise" tone="light" size="compact">
              View All
            </BrandButton>
          </div>
        </div>

        {/* 4.45-Card Carousel Viewport (4 Full Cards + Peeking Blurred 5th Card) */}
        <div className="relative overflow-hidden">
          <div
            className="flex gap-6 [--card-w:100%] sm:[--card-w:calc((100%-24px)/2)] lg:[--card-w:calc((100%-96px)/4.45)] [--step:calc(var(--card-w)+24px)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(-${startIndex} * var(--step)))`,
            }}
          >
            {CARDS.map((card, idx) => {
              const isPeekingRight = idx >= startIndex + visibleCount;

              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className={`group shrink-0 w-[var(--card-w)] rounded-[18px] border overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 ${
                    isPeekingRight
                      ? "lg:blur-[1.5px] lg:opacity-85 lg:pointer-events-none"
                      : ""
                  } ${
                    isLight
                      ? "bg-[#FFFFFF] border-black/10 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)] hover:border-[#e22b35]/40"
                      : "bg-[#111318] border-white/10 shadow-[0_14px_36px_rgba(0,0,0,0.45)] hover:border-[#e22b35]/50"
                  }`}
                >
                  {/* Top Clean Photo */}
                  <div className="relative h-[190px] w-full overflow-hidden bg-[#181B22]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Bottom Content Panel: Title + Summary + Pill CTA */}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div>
                      <span className="inline-block text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#e22b35] mb-1.5">
                        {card.category}
                      </span>
                      <h3
                        className={`text-[18px] font-bold leading-[1.25] tracking-[-0.015em] ${
                          isLight ? "text-[#111318]" : "text-[#ffffff]"
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-2 text-[13px] leading-[1.6] ${
                          isLight ? "text-[#4B5563]" : "text-[#9CA3AF]"
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>

                    {/* Bottom Pill CTA */}
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium transition-colors duration-300 ${
                          isLight
                            ? "bg-[#F3F4F6] text-[#111318] group-hover:bg-[#e22b35] group-hover:text-[#ffffff]"
                            : "bg-white/[0.08] text-[#ffffff] border border-white/10 group-hover:bg-[#e22b35] group-hover:border-[#e22b35]"
                        }`}
                      >
                        {card.cta}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right-Edge Subtle Blur & Fade Hint When More Cards Are Available */}
          {startIndex < maxStart && (
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[110px] z-20 backdrop-blur-[1.5px]"
              style={{
                background: isLight
                  ? "linear-gradient(90deg, rgba(247,246,242,0) 0%, rgba(247,246,242,0.42) 70%, rgba(247,246,242,0.75) 100%)"
                  : "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(5,6,9,0.42) 70%, rgba(5,6,9,0.75) 100%)",
                maskImage: "linear-gradient(to left, black 35%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to left, black 35%, transparent 100%)",
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
