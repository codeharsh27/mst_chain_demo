"use client";

import React, { useMemo, useState } from "react";
import {
  X,
  Calendar,
  Clock,
  ArrowUpRight,
  Check,
  Search,
  RotateCcw,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTheme } from "@/components/providers/ThemeProvider";

interface BlogPost {
  id: string;
  category: string;
  industry: string;
  tags: string[];
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  artVariant: "featured" | 1 | 2 | 3 | 4 | 5 | 6;
  body: string[];
}

const INDUSTRIES = [
  "All Industries",
  "Enterprise",
  "Identity & Onboarding",
  "ZK & Middleware",
  "Gaming & RNG",
  "Infrastructure",
  "Developer Tooling",
] as const;

const ALL_TAGS = [
  "All Tags",
  "Layer-1",
  "SARAL",
  "WASMify",
  "FortunX",
  "Validators",
  "EVM",
  "Ecosystem",
] as const;

const BLOG_POSTS: BlogPost[] = [
  {
    id: "scaling-enterprise-layer1",
    category: "Insight",
    industry: "Enterprise",
    tags: ["Layer-1", "EVM"],
    title: "Scaling Enterprise Layer-1 Throughput Without Compromise",
    excerpt:
      "MST Blockchain delivers deterministic 4,000+ TPS finality, near-zero gas fees, and full EVM compatibility for production-grade deployments.",
    date: "Dec 04, 2026",
    readTime: "5 min read",
    author: "MST Core Engineering",
    featured: true,
    artVariant: "featured",
    body: [
      "Enterprise teams adopting decentralized infrastructure rarely fail on smart contract logic—they hit bottlenecks on unpredictable gas spikes, slow confirmation windows, and fragmented tooling.",
      "MST Blockchain was engineered from the ground up in Pune to deliver deterministic Layer-1 execution at 4,000+ TPS with near-zero predictable fees, while preserving 100% EVM equivalence for Solidity developers.",
      "By combining consensus finality with modular protocols like SARAL, WASMify, and FortunX, organizations can deploy compliant, auditable applications that feel as responsive as modern Web2 systems.",
    ],
  },
  {
    id: "saral-non-custodial-onboarding",
    category: "Insight",
    industry: "Identity & Onboarding",
    tags: ["SARAL", "Layer-1"],
    title: "SARAL Protocol: Seedless Onboarding with Mobile & SSO",
    excerpt:
      "Eliminating seed-phrase drop-off with non-custodial key infrastructure that lets users sign in via mobile numbers and social SSO.",
    date: "Nov 28, 2026",
    readTime: "4 min read",
    author: "Protocol Research",
    artVariant: 1,
    body: [
      "Traditional Web3 wallets force new users to manage 12-word recovery phrases before ever sending a single transaction. For consumer and enterprise apps, that creates massive onboarding friction.",
      "SARAL Protocol introduces a simplified SDK and Web Protocol where users authenticate using familiar mobile numbers or Single Sign-On providers like Google, Facebook, and Twitter—while retaining non-custodial cryptographic control.",
    ],
  },
  {
    id: "wasmify-zk-web2-web3-bridge",
    category: "Insight",
    industry: "ZK & Middleware",
    tags: ["WASMify", "Layer-1"],
    title: "Bridging Web2 Logic and Web3 Finality with WASMify",
    excerpt:
      "Combining traditional off-chain system logic with zero-knowledge verification for transparent, deterministic operations.",
    date: "Nov 19, 2026",
    readTime: "6 min read",
    author: "ZK Systems Team",
    artVariant: 2,
    body: [
      "Real-world applications depend on existing Web2 APIs, ERP workflows, and high-throughput compute that shouldn't all live inside raw EVM opcodes.",
      "WASMify bridges Web2 and Web3 logical processing using ZK-powered trust—proving off-chain WASM execution integrity and anchoring verifiable state transitions directly onto MST Layer-1.",
    ],
  },
  {
    id: "fortunx-commit-reveal-randomness",
    category: "Insight",
    industry: "Gaming & RNG",
    tags: ["FortunX", "EVM"],
    title: "FortunX: Commit. Reveal. Trust. Verifiable Randomness",
    excerpt:
      "Generating tamper-resistant on-chain randomness for blockchain games, lotteries, and raffles using cryptographic commit-reveal.",
    date: "Nov 11, 2026",
    readTime: "4 min read",
    author: "Cryptography Group",
    artVariant: 3,
    body: [
      "On-chain games, raffles, and fair-drop allocations collapse if operators or validators can bias random outcomes.",
      "FortunX solves this with a two-phase cryptographic commit-reveal mechanism: all entropy values are committed on-chain before any party reveals, making manipulation mathematically provable and impossible to front-run.",
    ],
  },
  {
    id: "validator-economics-and-staking",
    category: "Insight",
    industry: "Infrastructure",
    tags: ["Validators", "Layer-1"],
    title: "Validator Decentralization & High-Availability Nodes",
    excerpt:
      "Inside the validator architecture securing MST Mainnet across distributed infrastructure providers and enterprise operators.",
    date: "Oct 30, 2026",
    readTime: "5 min read",
    author: "Infrastructure Team",
    artVariant: 4,
    body: [
      "A resilient Layer-1 relies on predictable node telemetry, low-latency peer discovery, and transparent staking incentives.",
      "Our validator blueprint outlines hardware sizing, automated failover, and slash-protection configurations for teams securing MST Mainnet.",
    ],
  },
  {
    id: "token2049-and-global-summits",
    category: "Insight",
    industry: "Enterprise",
    tags: ["Ecosystem", "Layer-1"],
    title: "MST Global Builder Tour: From Pune to TOKEN2049",
    excerpt:
      "Highlights from developer workshops, CampusVerse fellowships, and enterprise Web3 roundtables across Asia.",
    date: "Oct 16, 2026",
    readTime: "3 min read",
    author: "Ecosystem & Community",
    artVariant: 5,
    body: [
      "Over the past quarter, the MST team hosted hands-on developer workshops across universities and connected with enterprise partners at TOKEN2049, Smart Tech Asia, and Unchained Summit.",
      "Builders shipping on MST Grants are already deploying payments, digital identity, and verifiable supply-chain solutions to Mainnet.",
    ],
  },
  {
    id: "evm-tooling-and-developer-hub",
    category: "Insight",
    industry: "Developer Tooling",
    tags: ["EVM", "Ecosystem"],
    title: "Zero-Friction EVM Migration on MST Developer Hub",
    excerpt:
      "Deploy existing Hardhat, Foundry, and ethers.js workflows to MST Testnet and Mainnet in under five minutes.",
    date: "Oct 04, 2026",
    readTime: "4 min read",
    author: "Developer Relations",
    artVariant: 6,
    body: [
      "Because MST is fully EVM-compatible, teams don't need to rewrite audited Solidity contracts or learn a new VM.",
      "Configure your RPC endpoint, claim Testnet MST from the faucet, and verify contracts directly on MSTScan.",
    ],
  },
];

/**
 * Crisp geometric vector editorial artworks styled for MST Chain's
 * crimson-red (#e22b35), obsidian, slate, and warm cream palette.
 */
function EditorialArtwork({
  variant,
}: {
  variant: BlogPost["artVariant"];
}) {
  if (variant === "featured") {
    return (
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="640" height="360" fill="#1C2541" />
        <rect x="34" y="28" width="120" height="120" rx="16" fill="#E22B35" opacity="0.92" />
        <circle cx="245" cy="110" r="78" fill="#FF6B57" opacity="0.88" />
        <polygon points="360,260 450,70 545,260" fill="#3A506B" />
        <polygon points="465,30 610,120 530,275 395,180" fill="#E22B35" opacity="0.82" />
        <circle cx="145" cy="255" r="74" fill="#F4A261" opacity="0.9" />
        <rect x="260" y="210" width="140" height="110" rx="14" transform="rotate(-12 260 210)" fill="#5BC0BE" opacity="0.85" />
        <path d="M90 95 L220 220 M420 95 L550 225 M140 290 L310 140" stroke="#F7F6F2" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <circle cx="520" cy="85" r="22" fill="#F7F6F2" opacity="0.9" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#2B3A67" />
        <rect x="0" y="68" width="400" height="104" fill="#111318" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i}>
            <rect x={14 + i * 48} y="78" width="38" height="18" rx="3" fill={i % 3 === 0 ? "#E22B35" : i % 2 === 0 ? "#F7F6F2" : "#6C8EAD"} />
            <rect x={24 + i * 48} y="104" width="42" height="18" rx="3" fill={i % 2 === 0 ? "#FF7B72" : "#3A506B"} />
            <rect x={8 + i * 48} y="130" width="36" height="18" rx="3" fill={i % 3 === 1 ? "#E22B35" : "#F7F6F2"} />
          </g>
        ))}
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#F2E9E4" />
        <polygon points="0,0 190,0 110,240 0,240" fill="#111318" />
        <polygon points="155,0 320,0 240,185 95,120" fill="#E22B35" />
        <circle cx="315" cy="175" r="78" fill="#4A4E69" />
        <rect x="45" y="135" width="145" height="75" rx="8" fill="#F4A261" opacity="0.92" />
        <path d="M120 35 L285 200" stroke="#F7F6F2" strokeWidth="10" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#0B0D12" />
        {[0, 1, 2, 3].map((col) =>
          [0, 1, 2].map((row) => (
            <circle
              key={`${col}-${row}`}
              cx={55 + col * 96}
              cy={45 + row * 74}
              r="34"
              fill={
                (col + row) % 3 === 0
                  ? "#E22B35"
                  : (col + row) % 3 === 1
                    ? "#9CA3AF"
                    : "#F4A261"
              }
              opacity="0.92"
            />
          ))
        )}
      </svg>
    );
  }

  if (variant === 4) {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#EAE6DF" />
        <rect x="28" y="34" width="220" height="44" rx="22" fill="#FFFFFF" stroke="#111318" strokeWidth="2" />
        <rect x="135" y="88" width="235" height="44" rx="22" fill="#FFFFFF" stroke="#111318" strokeWidth="2" />
        <rect x="42" y="142" width="265" height="44" rx="22" fill="#FFFFFF" stroke="#111318" strokeWidth="2" />
        <circle cx="226" cy="56" r="16" fill="#E22B35" />
        <circle cx="157" cy="110" r="16" fill="#2B3A67" />
        <circle cx="64" cy="164" r="18" fill="#1F7A6E" />
        <circle cx="285" cy="164" r="16" fill="#F4A261" />
      </svg>
    );
  }

  if (variant === 5) {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mstBlogGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E22B35" />
            <stop offset="100%" stopColor="#FF7B54" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#mstBlogGrad)" />
        <polygon points="0,0 200,0 0,150" fill="#FF9F7F" opacity="0.55" />
        <rect x="115" y="40" width="160" height="160" fill="#C81E2B" opacity="0.55" />
        <polygon points="240,240 400,85 400,240" fill="#8B111B" opacity="0.6" />
        <circle cx="290" cy="70" r="46" fill="#F7F6F2" opacity="0.25" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 240"
      className="w-full h-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="400" height="240" fill="#0B0D12" />
      <path d="M20 200 L85 40 L145 145 L210 35 L275 180 L355 55" stroke="#E22B35" strokeWidth="2.5" fill="none" />
      <path d="M40 40 L125 205 L195 75 L290 215 L375 95" stroke="#5BC0BE" strokeWidth="2" fill="none" opacity="0.75" />
      <path d="M0 120 L105 95 L175 190 L265 85 L390 155" stroke="#F7F6F2" strokeWidth="1.5" fill="none" opacity="0.5" />
      <polygon points="150,70 230,115 170,185" fill="#181C26" stroke="#E22B35" strokeWidth="2" />
    </svg>
  );
}

export default function BlogPage() {
  const { isLight } = useTheme();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] =
    useState<(typeof INDUSTRIES)[number]>("All Industries");
  const [selectedTag, setSelectedTag] =
    useState<(typeof ALL_TAGS)[number]>("All Tags");

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const baseGridPosts = BLOG_POSTS.filter((p) => p.id !== featuredPost.id);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedIndustry !== "All Industries" ||
    selectedTag !== "All Tags";

  const gridPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const pool = hasActiveFilters ? BLOG_POSTS : baseGridPosts;
    return pool.filter((post) => {
      const matchesIndustry =
        selectedIndustry === "All Industries" ||
        post.industry === selectedIndustry;
      const matchesTag =
        selectedTag === "All Tags" || post.tags.includes(selectedTag);
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.industry.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));
      return matchesIndustry && matchesTag && matchesQuery;
    });
  }, [searchQuery, selectedIndustry, selectedTag, hasActiveFilters, baseGridPosts]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedIndustry("All Industries");
    setSelectedTag("All Tags");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="relative flex-1 overflow-x-clip pt-20">
        {/* Full-Page Architectural Background Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className={`absolute inset-0 bg-blueprint-ticks ${
              isLight ? "opacity-[0.55]" : "opacity-[0.65]"
            }`}
          />
          <div
            className={`absolute inset-0 bg-micro-dots ${
              isLight ? "invert opacity-[0.14]" : "opacity-[0.20]"
            }`}
          />
          <div
            className={`absolute inset-0 bg-film-grain ${
              isLight ? "opacity-[0.03]" : "opacity-[0.04]"
            }`}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_40%_at_50%_0%,rgba(226,43,53,0.12),transparent_70%)]" />
        </div>

        {/* 1. Centered Newsroom / Blog Hero with Subtle Concentric Rings */}
        <section
          aria-label="MST Blog Hero"
          className="relative z-10 w-full pt-16 pb-12 lg:pt-24 lg:pb-16 overflow-hidden"
        >
          {/* Subtle Concentric Radial Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div
              className={`w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full border ${
                isLight
                  ? "border-black/[0.05] bg-black/[0.015]"
                  : "border-white/[0.04] bg-white/[0.015]"
              }`}
            />
            <div
              className={`absolute w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full border ${
                isLight ? "border-black/[0.035]" : "border-white/[0.025]"
              }`}
            />
          </div>

          <div className="relative z-10 editorial-container text-center flex flex-col items-center">
            <h1
              className="text-[42px] sm:text-[56px] lg:text-[64px] font-bold leading-[1.05] tracking-[-0.03em] text-[#ffffff]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              Newsroom
            </h1>
            <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#9AA3A6] max-w-[440px]">
              News, protocol notes, and engineering insights from the frontiers
              of MST Blockchain.
            </p>
          </div>
        </section>

        {/* 2. Featured Split Card */}
        <section aria-label="Featured Article" className="relative z-10 w-full pb-12">
          <div className="editorial-container">
            <article
              onClick={() => setSelectedPost(featuredPost)}
              className={`group grid grid-cols-1 lg:grid-cols-12 rounded-[14px] overflow-hidden border cursor-pointer transition-colors ${
                isLight
                  ? "bg-[#FFFFFF] border-black/10 shadow-[0_12px_36px_rgba(15,23,42,0.05)] hover:border-[#e22b35]/40"
                  : "bg-[#12141A] border-white/10 hover:border-white/20"
              }`}
            >
              {/* Left Text Half */}
              <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-8">
                <div className="flex flex-col gap-3.5">
                  <span className="text-[12px] font-medium text-[#9AA3A6]">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-[24px] sm:text-[28px] lg:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#9AA3A6]">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <span className="text-[12px] font-medium text-[#9AA3A6]">
                  {featuredPost.date}
                </span>
              </div>

              {/* Right Artwork Half */}
              <div className="lg:col-span-7 min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] overflow-hidden">
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]">
                  <EditorialArtwork variant={featuredPost.artVariant} />
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 3. Newsletter Subscribe + Follow Us Bar */}
        <section aria-label="Newsletter and Socials" className="relative z-10 w-full pb-12">
          <div className="editorial-container">
            <div
              className={`grid grid-cols-1 lg:grid-cols-12 border-t border-b py-8 gap-8 lg:gap-0 ${
                isLight ? "border-black/10" : "border-white/10"
              }`}
            >
              {/* Left: Newsletter */}
              <div className="lg:col-span-8 lg:pr-10 flex flex-col justify-center gap-4">
                <h2 className="text-[15px] sm:text-[16px] font-semibold text-[#ffffff]">
                  Subscribe to our newsletter for daily industry insights
                </h2>

                {subscribed ? (
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#e22b35]">
                    <Check className="w-4 h-4" />
                    Subscribed to MST Newsroom updates.
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className={`flex items-center w-full max-w-[440px] rounded-full border p-1 ${
                      isLight
                        ? "bg-[#FFFFFF] border-black/12"
                        : "bg-[#0B0D12] border-white/12"
                    }`}
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter Your Email"
                      aria-label="Email address"
                      className={`flex-1 min-w-0 bg-transparent px-4 py-2 text-[13px] outline-none ${
                        isLight
                          ? "text-[#111315] placeholder:text-[#6B7280]"
                          : "text-[#F5F5F5] placeholder:text-[#6B7280]"
                      }`}
                    />
                    <button
                      type="submit"
                      style={{ color: isLight ? "#FFFFFF" : "#111315" }}
                      className={`shrink-0 rounded-full px-5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                        isLight
                          ? "bg-[#111315] hover:bg-[#e22b35]"
                          : "bg-[#FFFFFF] hover:bg-[#e22b35] hover:!text-white"
                      }`}
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>

              {/* Right: Follow Us */}
              <div
                className={`lg:col-span-4 lg:pl-10 lg:border-l flex flex-col justify-center gap-3 ${
                  isLight ? "lg:border-black/10" : "lg:border-white/10"
                }`}
              >
                <h3 className="text-[14.5px] font-semibold text-[#ffffff]">
                  Follow us
                </h3>
                <p className="text-[12.5px] leading-[1.5] text-[#9AA3A6] max-w-[230px]">
                  Get the latest news and ecosystem updates.
                </p>
                <div className="flex items-center gap-4 pt-1 text-[#9AA3A6]">
                  <a
                    href="https://x.com/mstblockchain"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="MST Blockchain on X"
                    className="hover:text-[#e22b35] transition-colors text-[13px] font-semibold"
                  >
                    𝕏
                  </a>
                  <a
                    href="https://t.me/mstblockchain"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="MST Blockchain on Telegram"
                    className="hover:text-[#e22b35] transition-colors text-[12.5px] font-semibold"
                  >
                    Telegram
                  </a>
                  <a
                    href="https://www.linkedin.com/company/mstblockchain/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="MST Blockchain on LinkedIn"
                    className="hover:text-[#e22b35] transition-colors text-[12.5px] font-semibold"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Article Cards Grid (Left) + Sticky Filter Sidebar (Right) */}
        <section aria-label="All Blog Articles" className="relative z-10 w-full pb-24">
          <div className="editorial-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: 2-Column Article Cards */}
              <div className="lg:col-span-8 order-2 lg:order-1">
                {gridPosts.length === 0 ? (
                  <div
                    className={`rounded-[14px] border p-12 text-center flex flex-col items-center gap-4 ${
                      isLight
                        ? "bg-[#FFFFFF] border-black/10"
                        : "bg-[#12141A] border-white/10"
                    }`}
                  >
                    <p className="text-[16px] font-semibold text-[#ffffff]">
                      No articles match your current filter.
                    </p>
                    <p className="text-[13.5px] text-[#9AA3A6] max-w-[400px]">
                      Try clearing your search query or resetting the industry
                      and tag filters.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-2 rounded-full bg-[#e22b35] px-5 py-2 text-[13px] font-semibold text-[#FFFFFF] hover:bg-[#c81e2b] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset all filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {gridPosts.map((post) => (
                      <article
                        key={post.id}
                        onClick={() => setSelectedPost(post)}
                        className={`group flex flex-col rounded-[12px] overflow-hidden border cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                          isLight
                            ? "bg-[#FFFFFF] border-black/10 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/40"
                            : "bg-[#12141A] border-white/10 hover:border-white/25"
                        }`}
                      >
                        {/* Top Geometric Artwork */}
                        <div className="w-full aspect-[16/10] overflow-hidden">
                          <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                            <EditorialArtwork variant={post.artVariant} />
                          </div>
                        </div>

                        {/* Bottom Content */}
                        <div className="p-5 sm:p-6 flex flex-col gap-2.5 flex-1">
                          <div className="flex items-center gap-2 text-[11.5px] font-medium text-[#9AA3A6]">
                            <span>{post.industry}</span>
                            <span>•</span>
                            <span>{post.date}</span>
                          </div>

                          <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                            {post.title}
                          </h3>

                          <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-[#9AA3A6]">
                            {post.excerpt}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-2 mt-auto">
                            {post.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded-[4px] px-2 py-0.5 text-[10.5px] font-medium ${
                                  isLight
                                    ? "bg-[#F3F4F6] text-[#4B5563]"
                                    : "bg-white/[0.06] text-[#9AA3A6]"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Sticky Filter & Search Sidebar */}
              <aside
                aria-label="Filter articles"
                className={`lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-28 rounded-[14px] border p-5 sm:p-6 flex flex-col gap-6 ${
                  isLight
                    ? "bg-[#FFFFFF] border-black/10 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                    : "bg-[#12141A] border-white/10"
                }`}
              >
                {/* Header + Reset */}
                <div
                  className={`flex items-center justify-between pb-4 border-b ${
                    isLight ? "border-black/8" : "border-white/10"
                  }`}
                >
                  <div>
                    <h2 className="text-[15.5px] font-semibold text-[#ffffff]">
                      Filter &amp; Search
                    </h2>
                    <p className="text-[12px] text-[#9AA3A6] mt-0.5">
                      Showing {gridPosts.length}{" "}
                      {gridPosts.length === 1 ? "article" : "articles"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetFilters}
                    disabled={!hasActiveFilters}
                    className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                      hasActiveFilters
                        ? "border-[#e22b35]/50 bg-[#e22b35]/10 text-[#e22b35] hover:bg-[#e22b35] hover:text-[#FFFFFF] cursor-pointer"
                        : isLight
                          ? "border-black/10 text-[#9AA3A6] opacity-55 cursor-not-allowed"
                          : "border-white/10 text-[#6B7280] opacity-55 cursor-not-allowed"
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>

                {/* Search Input */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="blog-search-input"
                    className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#9AA3A6]"
                  >
                    Search
                  </label>
                  <div
                    className={`relative flex items-center rounded-[10px] border px-3.5 py-2.5 ${
                      isLight
                        ? "bg-[#F7F6F2] border-black/10 focus-within:border-[#e22b35]"
                        : "bg-[#0B0D12] border-white/12 focus-within:border-[#e22b35]"
                    }`}
                  >
                    <Search className="w-4 h-4 text-[#9AA3A6] shrink-0 mr-2.5" />
                    <input
                      id="blog-search-input"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by title or keyword..."
                      className={`w-full bg-transparent text-[13px] outline-none ${
                        isLight
                          ? "text-[#111315] placeholder:text-[#6B7280]"
                          : "text-[#F5F5F5] placeholder:text-[#6B7280]"
                      }`}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search"
                        className="text-[#9AA3A6] hover:text-[#e22b35] ml-2 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Choose by Industry */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#9AA3A6]">
                    Choose by Industry
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INDUSTRIES.map((industry) => {
                      const active = selectedIndustry === industry;
                      const count =
                        industry === "All Industries"
                          ? BLOG_POSTS.length
                          : BLOG_POSTS.filter((p) => p.industry === industry)
                              .length;
                      return (
                        <button
                          key={industry}
                          type="button"
                          onClick={() => setSelectedIndustry(industry)}
                          style={active ? { color: "#FFFFFF" } : undefined}
                          className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#e22b35] border-[#e22b35]"
                              : isLight
                                ? "bg-[#F7F6F2] border-black/10 text-[#4B5563] hover:border-black/25 hover:text-[#111315]"
                                : "bg-[#0B0D12] border-white/10 text-[#9AA3A6] hover:border-white/25 hover:text-[#FFFFFF]"
                          }`}
                        >
                          <span>{industry}</span>
                          <span
                            className={`text-[10.5px] font-semibold ${
                              active ? "opacity-85" : "text-[#9AA3A6]"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#9AA3A6]">
                    Tags
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ALL_TAGS.map((tag) => {
                      const active = selectedTag === tag;
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setSelectedTag(tag)}
                          style={active ? { color: "#FFFFFF" } : undefined}
                          className={`rounded-full border px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#e22b35] border-[#e22b35]"
                              : isLight
                                ? "bg-[#F7F6F2] border-black/10 text-[#4B5563] hover:border-black/25 hover:text-[#111315]"
                                : "bg-[#0B0D12] border-white/10 text-[#9AA3A6] hover:border-white/25 hover:text-[#FFFFFF]"
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPost.title}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-[740px] max-h-[88vh] overflow-y-auto rounded-[20px] border p-6 sm:p-9 shadow-2xl ${
              isLight
                ? "bg-[#FFFFFF] border-black/12 text-[#111315]"
                : "bg-[#0B0D12] border-white/12 text-[#F5F5F5]"
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article"
              className={`absolute top-5 right-5 w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isLight
                  ? "border-black/12 text-[#111315] hover:bg-black/5"
                  : "border-white/15 text-[#F5F5F5] hover:bg-white/10"
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3 pr-10">
                <span className="rounded-[4px] bg-[#e22b35]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#e22b35]">
                  {selectedPost.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#9AA3A6]">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedPost.date}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#9AA3A6]">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedPost.readTime}
                </span>
              </div>

              <h2 className="text-[26px] sm:text-[34px] font-semibold leading-[1.18] tracking-[-0.02em]">
                {selectedPost.title}
              </h2>

              <p className="text-[13px] font-medium text-[#9AA3A6]">
                By {selectedPost.author}
              </p>

              <div className="w-full aspect-[16/9] rounded-[14px] overflow-hidden border border-white/10">
                <EditorialArtwork variant={selectedPost.artVariant} />
              </div>

              <div className="flex flex-col gap-4 pt-2">
                {selectedPost.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`text-[15px] leading-[1.72] ${
                      isLight ? "text-[#374151]" : "text-[#C6CCCD]"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div
                className={`pt-5 mt-2 border-t flex items-center justify-between ${
                  isLight ? "border-black/10" : "border-white/10"
                }`}
              >
                <span className="text-[12.5px] text-[#9AA3A6]">
                  MST Blockchain Newsroom
                </span>
                <a
                  href="/developerhub"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#e22b35] hover:underline"
                >
                  Explore Developer Hub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
