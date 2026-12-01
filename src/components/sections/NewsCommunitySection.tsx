"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type TabId = "news" | "blog" | "community";

const NEWS_CARDS = [
  {
    tag: "Announcement",
    date: "Mainnet Update",
    title: "MST Chain Scales PoSA Throughput Past 4,000+ TPS for Enterprise Rails",
    summary:
      "Parlia consensus optimizations deliver three-second block finality and ~0.001 MSTC predictable fees for production workloads.",
    image: "/images/section-architecture.jpg",
    href: "/#architecture",
  },
  {
    tag: "Partnership",
    date: "Ecosystem",
    title: "Blockscout-Powered MST Scan Expands Real-Time Contract Verification",
    summary:
      "Builders and institutions gain full source-code auditing and transparent fractional validator tracking across Mainnet and Testnet.",
    image: "/images/section-validators.jpg",
    href: "https://mstscan.com",
    external: true,
  },
  {
    tag: "Enterprise",
    date: "Credentials",
    title: "On-Chain Certificate Verification Achieves Sub-2-Second QR Validation",
    summary:
      "Universities and enterprise issuers deploy tamper-proof digital credentials with instant public verification.",
    image: "/images/section-enterprise.jpg",
    href: "/enterprise",
  },
];

const BLOG_CARDS = [
  {
    tag: "Engineering",
    date: "5 min read",
    title: "Inside WASMify: Running Existing App Logic Alongside Solidity EVM",
    summary:
      "How teams anchor off-chain business computation onto MST Chain using standard Hardhat, Remix, and Truffle workflows.",
    image: "/images/section-developers.jpg",
    href: "/developers",
  },
  {
    tag: "UX & Onboarding",
    date: "4 min read",
    title: "Removing Seed-Phrase Friction with the SARAL Protocol SDK",
    summary:
      "Why mobile-number and social login onboarding unlocks mainstream consumer adoption for enterprise dApps.",
    image: "/images/section-enterprise.jpg",
    href: "/developers",
  },
  {
    tag: "Consensus",
    date: "6 min read",
    title: "Designing the Fractional Validator Economy on Proof of Staked Authority",
    summary:
      "Lowering infrastructure barriers so participants can share network validation rewards without managing dedicated servers.",
    image: "/images/section-validators.jpg",
    href: "/validators",
  },
];

const COMMUNITY_LINKS = [
  {
    tag: "Gatherings",
    title: "Events",
    description:
      "Join MST Chain builder summits, regional meetups, and enterprise workshops.",
    href: "/enterprise",
    cta: "Explore Events",
  },
  {
    tag: "Consensus",
    title: "Validator Program",
    description:
      "Participate in fractional node ownership or complete the MST Validator Fellowship.",
    href: "/validators",
    cta: "Join Validator Program",
  },
  {
    tag: "Leadership",
    title: "Ambassadors",
    description:
      "Represent MST Blockchain across developer communities, campuses, and local hubs.",
    href: "/validators",
    cta: "Become an Ambassador",
  },
  {
    tag: "Funding",
    title: "Grants",
    description:
      "Access technical mentorship and ecosystem grants for teams shipping on MST Mainnet.",
    href: "/developers",
    cta: "Apply for Grants",
  },
];

export function NewsCommunitySection() {
  const [activeTab, setActiveTab] = useState<TabId>("news");

  const activeCards = activeTab === "news" ? NEWS_CARDS : BLOG_CARDS;

  return (
    <section
      aria-label="News, Blog, and Community"
      className="w-full bg-[#1A1B1D] border-b border-[#374151] py-20 lg:py-[126px]"
    >
      <div className="editorial-container flex flex-col gap-12">
        {/* Top Row: Headline + Tab Switcher + View All CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#374151] pb-8">
          <div className="flex flex-col gap-6">
            <h2 className="type-headline-lg text-[#ffffff]">
              What&apos;s happening{" "}
              <span className="text-[#e22b35]">on MST.</span>
            </h2>

            {/* Three Tabs: News · Blog · Community */}
            <div className="flex items-center gap-8" role="tablist">
              {(
                [
                  { id: "news", label: "News" },
                  { id: "blog", label: "Blog" },
                  { id: "community", label: "Community" },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-2 text-[16px] font-bold transition-colors cursor-pointer border-b-2 ${
                      isActive
                        ? "text-[#ffffff] border-[#e22b35]"
                        : "text-[#9AA3A6] border-transparent hover:text-[#ffffff]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <Link
            href={activeTab === "community" ? "/validators" : "/enterprise"}
            className="inline-flex items-center gap-3 text-[14px] font-medium text-[#e22b35] hover:opacity-80 transition-opacity shrink-0"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Tab Content */}
        {activeTab === "community" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMUNITY_LINKS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group bg-[#131314] border border-[#374151] hover:border-[#e22b35] rounded-[4px] p-7 flex flex-col justify-between gap-8 transition-colors"
              >
                <div className="flex flex-col gap-3">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#e22b35]">
                    {item.tag}
                  </span>
                  <h3 className="text-[24px] xl:text-[28px] font-bold leading-tight text-[#ffffff]">
                    {item.title}
                  </h3>
                  <p className="type-body-sm text-[#c6cccd]">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeCards.map((card) => (
              <article
                key={card.title}
                className="bg-[#131314] border border-[#374151] rounded-[4px] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full border-b border-[#374151] overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#131314]/80 via-transparent to-transparent"
                    />
                  </div>

                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-medium uppercase tracking-wider text-[#e22b35]">
                        {card.tag}
                      </span>
                      <span className="text-[#9AA3A6]">{card.date}</span>
                    </div>

                    <h3 className="text-[20px] font-bold leading-snug text-[#ffffff]">
                      {card.title}
                    </h3>

                    <p className="type-body-sm text-[#c6cccd]">
                      {card.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#374151]/60">
                  {"external" in card && card.external ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#e22b35] hover:opacity-80 transition-opacity"
                    >
                      <span>Read more</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#e22b35] hover:opacity-80 transition-opacity"
                    >
                      <span>Read more</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
