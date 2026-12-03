"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Terminal,
  GitBranch,
  BookOpen,
  Wallet,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

// Deterministic 52-week × 7-day GitHub-style crimson contribution streak graph
const CONTRIBUTION_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const CONTRIBUTION_LEVELS = [
  "#161B22",
  "#4A0E14",
  "#7F141E",
  "#B81D28",
  "#E22B35",
];

// 52-column × 7-row pixel bitmap spelling "DEV - HUB" centered in the streak graph
const STREAK_BITMAP = [
  "...####...####..#...#...........#...#..#...#..####..",
  "...#...#..#.....#...#...........#...#..#...#..#...#.",
  "...#...#..#.....#...#...........#...#..#...#..#...#.",
  "...#...#..###...#...#....###....#####..#...#..####..",
  "...#...#..#.....#...#...........#...#..#...#..#...#.",
  "...#...#..#......#.#............#...#..#...#..#...#.",
  "...####...####....#.............#...#...###...####..",
];

const CONTRIBUTION_WEEKS: number[][] = Array.from({ length: 52 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => {
    if (STREAK_BITMAP[day]?.[week] === "#") return 4;
    // Keep 1-cell border around letters dark (0) for crisp legibility
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (STREAK_BITMAP[day + dy]?.[week + dx] === "#") return 0;
      }
    }
    const hash = (week * 17 + day * 31 + week * day * 7) % 11;
    return hash < 8 ? 0 : 1;
  }),
);

const HERO_STATS = [
  { tag: "EVM", value: "4646", label: "mainnet chain ID" },
  { tag: "Blocks", value: "3.0s", label: "block time" },
  { tag: "JS · Python", value: "2", label: "official SDKs" },
  { tag: "create-mst-app", value: "8", label: "Vibe Kit templates" },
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
      ? `bg-micro-dots ${isLight ? "invert opacity-[0.18]" : "opacity-[0.22]"}`
      : variant === "ticks"
        ? `bg-blueprint-ticks ${isLight ? "opacity-[0.55]" : "opacity-[0.65]"}`
        : `bg-scanlines ${isLight ? "invert opacity-[0.22]" : "opacity-[0.28]"}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className={`absolute inset-0 ${patternClass}`} />
      <div
        className={`absolute inset-0 bg-film-grain ${
          isLight ? "opacity-[0.03]" : "opacity-[0.05]"
        }`}
      />
      <div
        className={`absolute inset-0 ${
          isLight
            ? "bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(226,43,53,0.05),transparent_72%)]"
            : "bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(226,43,53,0.08),transparent_72%)]"
        }`}
      />
    </div>
  );
}

const CODE_TOKEN_REGEX =
  /(\/\/.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b(?:await|const|let|var|async|function|return|import|from|export|true|false|null)\b|\b0x[0-9a-fA-F]+\b|\b\d+\b|\b[a-zA-Z_$][\w$]*(?=\s*:)|\.[a-zA-Z_$][\w$]*|\b[a-zA-Z_$][\w$]*(?=\s*\()|[{}[\](),:;])/g;

function highlightCodeLine(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  CODE_TOKEN_REGEX.lastIndex = 0;

  while ((match = CODE_TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let className = "text-[#E6EDF3]";
    if (token.startsWith("//")) {
      className = "text-[#6E7681] italic";
    } else if (token.startsWith('"') || token.startsWith("'")) {
      className = "text-[#A5D6FF]";
    } else if (
      /^(await|const|let|var|async|function|return|import|from|export|true|false|null)$/.test(
        token,
      )
    ) {
      className = "text-[#FF7B72]";
    } else if (/^(0x[0-9a-fA-F]+|\d+)$/.test(token)) {
      className = "text-[#79C0FF]";
    } else if (token.startsWith(".")) {
      className = "text-[#D2A8FF]";
    } else if (/^[{}[\](),:;]$/.test(token)) {
      className = "text-[#8B949E]";
    } else {
      className = "text-[#FFA657]";
    }

    nodes.push(
      <span key={`${match.index}-${token}`} className={className}>
        {token}
      </span>,
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [" "];
}

function ResourceLogo({ title, isLight }: { title: string; isLight: boolean }) {
  switch (title) {
    case "JavaScript SDK":
      return (
        <div className="w-10 h-10 rounded-[10px] bg-[#F7DF1E] flex items-end justify-end p-1.5 shadow-sm shrink-0">
          <span className="font-sans text-[14px] font-black leading-none tracking-tighter text-[#111315]">
            JS
          </span>
        </div>
      );
    case "Python SDK":
      return (
        <div
          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 ${
            isLight
              ? "bg-[#F4F6FA] border-black/10"
              : "bg-[#121620] border-white/12"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path
              d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9l.01 2h4.3v.6H6S3 6.2 3 10.7c0 4.5 2.6 4.3 2.6 4.3h1.5v-2.1s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V4.5S17 2 11.9 2Zm-2.4 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
              fill="#3776AB"
            />
            <path
              d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9l-.01-2h-4.3v-.6h6S21 17.8 21 13.3c0-4.5-2.6-4.3-2.6-4.3h-1.5v2.1s.1 2.6-2.6 2.6H9.9s-2.5 0-2.5 2.4v3.4S7 22 12.1 22Zm2.4-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
              fill="#FFD43B"
            />
          </svg>
        </div>
      );
    case "GitHub":
      return (
        <div
          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 ${
            isLight
              ? "bg-[#111315] border-black/10 text-white"
              : "bg-white text-[#111315] border-white/15"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.94c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
          </svg>
        </div>
      );
    case "MCP docs server":
      return (
        <div
          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 ${
            isLight
              ? "bg-[#FFF1F2] border-[#e22b35]/20 text-[#e22b35]"
              : "bg-[#1A0D10] border-[#e22b35]/30 text-[#e22b35]"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="6.5" r="2.5" />
            <circle cx="18" cy="17.5" r="2.5" />
            <path d="M8.3 10.9 15.7 7.6M8.3 13.1l7.4 3.3" />
          </svg>
        </div>
      );
    case "Faucet":
      return (
        <div
          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 ${
            isLight
              ? "bg-[#FFF1F2] border-[#e22b35]/20 text-[#e22b35]"
              : "bg-[#1A0D10] border-[#e22b35]/30 text-[#e22b35]"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0 0 12 0c0-4.8-6-11.5-6-11.5Z" />
            <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
          </svg>
        </div>
      );
    case "Explorer":
      return (
        <div
          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 ${
            isLight
              ? "bg-[#F4F6FA] border-black/10 text-[#111315]"
              : "bg-[#121620] border-white/12 text-white"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
          </svg>
        </div>
      );
    case "APIs":
      return (
        <div
          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 ${
            isLight
              ? "bg-[#F4F6FA] border-black/10 text-[#111315]"
              : "bg-[#121620] border-white/12 text-white"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 4H6a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h2" />
            <path d="M16 4h2a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-2" />
          </svg>
        </div>
      );
    default:
      return (
        <div
          className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 ${
            isLight
              ? "bg-[#FFF1F2] border-[#e22b35]/20 text-[#e22b35]"
              : "bg-[#1A0D10] border-[#e22b35]/30 text-[#e22b35]"
          }`}
        >
          <BookOpen className="w-5 h-5" />
        </div>
      );
  }
}

const QUICKSTART_TABS = [
  {
    id: "connect" as const,
    label: "Connect wallet",
    filename: "connect.js",
    code: `// Add MST Mainnet to MetaMask or any EIP-3085 wallet
await ethereum.request({
  method: "wallet_addEthereumChain",
  params: [
    {
      chainId: "0x1226", // 4646
      chainName: "MST Mainnet",
      nativeCurrency: { name: "MST", symbol: "MSTC", decimals: 18 },
      rpcUrls: ["https://mariorpc.mstblockchain.com"],
      blockExplorerUrls: ["https://mstscan.com"],
    },
  ],
});`,
  },
  {
    id: "deploy" as const,
    label: "Deploy contract",
    filename: "deploy.sh",
    code: `# Scaffold & deploy to MST Testnet (Chain ID 91562037)
npx create-mst-app@latest my-mst-dapp
cd my-mst-dapp

# Deploy with Hardhat or Foundry to MST Testnet
npx hardhat run scripts/deploy.ts --network mstTestnet`,
  },
  {
    id: "rpc" as const,
    label: "Call RPC",
    filename: "rpc-call.js",
    code: `// Query latest block number via standard Ethereum JSON-RPC
const res = await fetch("https://mariorpc.mstblockchain.com", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "eth_blockNumber",
    params: [],
  }),
});
const { result } = await res.json();
console.log("Latest MST block:", parseInt(result, 16));`,
  },
];

const RESOURCES = [
  {
    title: "Documentation",
    description: "Guides from first contract to mainnet deployment.",
    href: "https://docs.mstblockchain.com/",
  },
  {
    title: "JavaScript SDK",
    description: "npm i @mstblockchain/mst-sdk",
    href: "https://docs.mstblockchain.com/mst-blockchain-sdks/javascript-sdk",
    mono: true,
  },
  {
    title: "Python SDK",
    description: "pip install mst-sdk-python",
    href: "https://docs.mstblockchain.com/mst-blockchain-sdks/python-sdk",
    mono: true,
  },
  {
    title: "MCP docs server",
    description: "Give your AI coding assistant MST docs as context.",
    href: "https://docs.mstblockchain.com/mcp",
  },
  {
    title: "GitHub",
    description: "Whitepaper, snapshots and open-source tooling.",
    href: "https://github.com/mst-chain",
  },
  {
    title: "Faucet",
    description: "Free tMSTC for testnet deployments.",
    href: "https://faucet.mstblockchain.com/",
  },
  {
    title: "Explorer",
    description: "MST Scan for blocks, transactions and contracts.",
    href: "https://mstscan.com/",
  },
  {
    title: "APIs",
    description: "Standard Ethereum JSON-RPC plus the MST Scan REST API.",
    href: "https://mstscan.com/api-docs",
  },
];

const NETWORK_ROWS = [
  { label: "Chain ID", mainnet: "4646", testnet: "91562037" },
  {
    label: "RPC URL",
    mainnet: "https://mariorpc.mstblockchain.com",
    testnet: "https://testnetrpc.mstblockchain.com",
    copyable: true,
  },
  { label: "Currency", mainnet: "MSTC", testnet: "tMSTC" },
  {
    label: "Explorer",
    mainnet: "mstscan.com",
    mainnetHref: "https://mstscan.com/",
    testnet: "testnet.mstscan.com",
    testnetHref: "https://testnet.mstscan.com/",
  },
  {
    label: "Faucet",
    mainnet: "—",
    testnet: "faucet.mstblockchain.com",
    testnetHref: "https://faucet.mstblockchain.com/",
  },
];

const TUTORIALS = [
  {
    badge: "Guide",
    title: "Deploy on mainnet",
    description: "From testnet contract to production deployment.",
    href: "https://docs.mstblockchain.com/developer-docs/foundation/deployment-on-mainnet",
  },
  {
    badge: "Template",
    title: "Launch a token",
    description: "Use the Vibe Kit token template to issue an ERC-20.",
    href: "https://docs.mstblockchain.com/",
  },
  {
    badge: "Template",
    title: "Tokenise a real-world asset",
    description: "Start from the RWA template in create-mst-app.",
    href: "https://docs.mstblockchain.com/",
  },
  {
    badge: "Template",
    title: "Issue certificates",
    description: "Certificate template for verifiable credentials.",
    href: "https://docs.mstblockchain.com/",
  },
  {
    badge: "Guide",
    title: "Onboard with SARAL",
    description: "Mobile and social login without seed phrases.",
    href: "https://docs.mstblockchain.com/",
  },
  {
    badge: "Academy",
    title: "Learn at MasterStroke Academy",
    description: "Structured Web3 courses for every level.",
    href: "https://masterstroke.academy/",
  },
];

const GO_FURTHER = [
  {
    category: "Events",
    title: "Hackathons on Build",
    description:
      "Buildathon 2.0 Demo Day ran on 01-11-2026 in Pune. Join the next one.",
    meta: "₹25,000 prize pool · Winners: Neonat, Elevate, ChainSentinel",
    href: "https://build.mstblockchain.com/",
    cta: "Explore Build",
  },
  {
    category: "Funding",
    title: "Grants",
    description:
      "InitGrant up to $1,000, BuildGrant up to $10,000, ScaleGrant up to $50,000.",
    meta: "Three tracks · Apply any time",
    href: "https://build.mstblockchain.com/",
    cta: "Apply for Grants",
  },
];

export default function DevelopersPage() {
  const { isLight } = useTheme();
  const [activeTab, setActiveTab] = useState<"connect" | "deploy" | "rpc">(
    "connect",
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [walletStatus, setWalletStatus] = useState<string | null>(null);
  const [resourceFocus, setResourceFocus] = useState<number>(0);
  const resourcesSectionRef = useRef<HTMLElement | null>(null);

  const activeResourceIdx = Math.round(resourceFocus);

  const scrollToResource = (idx: number) => {
    const clamped = Math.max(0, Math.min(RESOURCES.length - 1, idx));
    const section = resourcesSectionRef.current;
    if (!section) {
      setResourceFocus(clamped);
      return;
    }
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetY =
      sectionTop + (clamped / (RESOURCES.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const section = resourcesSectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      setResourceFocus(progress * (RESOURCES.length - 1));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCopy = (key: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleAddMainnetToWallet = async () => {
    const win = window as unknown as {
      ethereum?: {
        request: (args: {
          method: string;
          params?: unknown[];
        }) => Promise<unknown>;
      };
    };
    if (!win.ethereum) {
      setWalletStatus("Install MetaMask or an EIP-3085 wallet to add MST.");
      return;
    }
    try {
      await win.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: "0x1226",
            chainName: "MST Mainnet",
            nativeCurrency: { name: "MST", symbol: "MSTC", decimals: 18 },
            rpcUrls: ["https://mariorpc.mstblockchain.com"],
            blockExplorerUrls: ["https://mstscan.com"],
          },
        ],
      });
      setWalletStatus("MST Mainnet (4646) added to wallet.");
    } catch {
      setWalletStatus("Wallet request dismissed.");
    }
  };

  const currentTab =
    QUICKSTART_TABS.find((t) => t.id === activeTab) ?? QUICKSTART_TABS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* 1. Unified Full-Viewport GitHub & Developer Hero */}
        <section
          aria-label="Developer Hub Hero"
          className={`relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-between border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          {/* Subtle Blueprint Grid + Crimson Atmosphere */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-blueprint-ticks ${
              isLight ? "opacity-[0.2]" : "opacity-[0.22]"
            }`}
          />

          {/* Top: Compact GitHub Repo & 52-Week Contribution Streak Strip */}
          <div className="relative z-10 editorial-container pt-6 sm:pt-8">
            <div
              className={`theme-keep-dark rounded-[14px] border border-white/12 bg-[#0A0C10]/95 p-4 sm:p-5 flex flex-col gap-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.35)]`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[12.5px] sm:text-[13px]">
                  <GitBranch className="w-4 h-4 text-[#e22b35]" />
                  <a
                    href="https://github.com/mst-chain"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    mst-chain
                  </a>
                  <span className="text-white/35">/</span>
                  <span className="font-bold text-white">mst-blockchain</span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[10px] uppercase tracking-[0.06em] text-[#9AA3A6]">
                    Public
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] text-[#9AA3A6]">
                  <span>
                    <strong className="text-white">1,842</strong> commits
                  </span>
                  <span>·</span>
                  <span className="text-[#e22b35]">
                    Streak: <strong>48d</strong>
                  </span>
                  <span className="hidden sm:inline">·</span>
                  <a
                    href="https://github.com/mst-chain"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1 rounded-[6px] border border-white/12 bg-[#0D1117] px-2.5 py-1 text-white/85 hover:border-[#e22b35]/60 transition-colors"
                  >
                    ★ GitHub
                  </a>
                </div>
              </div>

              {/* 52-Week × 7-Day Crimson Contribution Streak Matrix */}
              <div className="overflow-x-auto">
                <div className="min-w-[680px] flex flex-col gap-1.5">
                  <div
                    className="grid gap-[3px]"
                    style={{ gridTemplateColumns: "repeat(52, minmax(0, 1fr))" }}
                  >
                    {CONTRIBUTION_WEEKS.map((days, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {days.map((level, dIdx) => (
                          <span
                            key={dIdx}
                            style={{
                              backgroundColor: CONTRIBUTION_LEVELS[level],
                            }}
                            className="block w-full aspect-square rounded-[2px] border border-white/[0.04]"
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between font-mono text-[9.5px] text-[#9AA3A6] pt-1">
                    <div className="flex items-center gap-6">
                      {CONTRIBUTION_MONTHS.filter((_, i) => i % 2 === 0).map(
                        (m) => (
                          <span key={m}>{m}</span>
                        ),
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <span>Less</span>
                      {CONTRIBUTION_LEVELS.map((color) => (
                        <span
                          key={color}
                          style={{ backgroundColor: color }}
                          className="w-2.5 h-2.5 rounded-[2px] border border-white/10"
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Hero Headline + CTAs + CLI */}
          <div className="relative z-10 editorial-container flex-1 flex items-center py-10 lg:py-12">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <h1
                  className="text-[38px] sm:text-[52px] lg:text-[64px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#ffffff]"
                  style={{
                    fontFamily:
                      'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                  }}
                >
                  Ship your first
                  <span className="mt-1.5 block font-mono font-bold lowercase text-[#e22b35]">
                    {"{ dapp in minutes }"}
                  </span>
                  on MST Layer-1.
                </h1>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <p className="text-[15.5px] leading-[1.65] text-[#9AA3A6]">
                  EVM tooling you already use, SDKs for JavaScript and Python,
                  and a public testnet with a free faucet.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <BrandButton
                    href="https://docs.mstblockchain.com/"
                    external
                    tone={isLight ? "dark" : "light"}
                    size="default"
                  >
                    Read the docs
                  </BrandButton>
                  <BrandButton
                    href="https://faucet.mstblockchain.com/"
                    external
                    tone={isLight ? "light" : "dark"}
                    size="default"
                  >
                    Get testnet MSTC
                  </BrandButton>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: Full-Width Hero Telemetry Strip */}
          <div
            className={`relative z-10 w-full border-t backdrop-blur-md ${
              isLight
                ? "border-black/10 bg-white/85"
                : "border-white/12 bg-[#06080C]/85"
            }`}
          >
            <div
              className={`grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 ${
                isLight ? "divide-black/10" : "divide-white/12"
              }`}
            >
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="px-6 py-4 lg:px-10 lg:py-5 flex flex-col justify-center gap-1"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#e22b35]">
                    {stat.tag}
                  </span>
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#ffffff]">
                      {stat.value}
                    </span>
                    <span className="text-[12px] text-[#9AA3A6]">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Quickstart — Connect, deploy, call. */}
        <section
          id="quickstart"
          aria-label="Quickstart"
          className={`relative w-full py-20 lg:py-28 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="dots" isLight={isLight} />
          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div className="flex flex-col items-center text-center gap-5 max-w-[680px] mx-auto">
              <div>
                <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                  Connect, deploy, call.
                </h2>
                <p className="mt-3 text-[15px] text-[#9AA3A6]">
                  Three steps from zero to an on-chain call. Copy, paste and
                  run.
                </p>
              </div>

              <div className="flex flex-col items-center gap-2">
                <BrandButton
                  onClick={handleAddMainnetToWallet}
                  tone={isLight ? "dark" : "light"}
                  size="default"
                  icon={<Wallet className="w-4 h-4" />}
                >
                  Add MST to wallet
                </BrandButton>
                {walletStatus && (
                  <span className="font-mono text-[11px] text-[#e22b35]">
                    {walletStatus}
                  </span>
                )}
              </div>
            </div>

            <div className="theme-keep-dark max-w-[760px] mx-auto w-full rounded-[14px] border border-white/15 bg-[#0B0E14] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.65)] ring-1 ring-white/[0.06]">
              {/* macOS Window Title Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#161B22] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56] ring-1 ring-black/25" />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E] ring-1 ring-black/25" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F] ring-1 ring-black/25" />
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#0D1117] border border-white/[0.08] px-3 py-1 font-mono text-[11.5px] text-[#C9D1D9]">
                  <Terminal className="w-3 h-3 text-[#e22b35]" />
                  <span>{currentTab.filename}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy("quickstart", currentTab.code)}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/12 bg-[#0D1117] px-2.5 py-1 font-mono text-[11px] text-[#C9D1D9] hover:border-[#e22b35]/60 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedKey === "quickstart" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#e22b35]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Editor Step Tabs */}
              <div className="flex flex-wrap items-center border-b border-white/[0.06] bg-[#0D1117]">
                {QUICKSTART_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-2.5 font-mono text-[12px] border-r border-white/[0.06] transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-[#0B0E14] text-white font-semibold"
                        : "text-[#8B949E] hover:text-white hover:bg-white/[0.02]"
                    }`}
                  >
                    {activeTab === tab.id && (
                      <span className="absolute inset-x-0 top-0 h-[2px] bg-[#e22b35]" />
                    )}
                    <span className="text-[#e22b35] mr-1.5">0{idx + 1}.</span>
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Code Viewport */}
              <pre className="p-5 sm:p-6 overflow-x-auto font-mono text-[13px] leading-[1.75] bg-[#0B0E14]">
                <code className="block w-full">
                  {currentTab.code.split("\n").map((line, i) => (
                    <div
                      key={i}
                      className="flex items-start hover:bg-white/[0.025] rounded px-1.5 -mx-1.5"
                    >
                      <span className="w-8 shrink-0 pr-5 text-right select-none text-[11.5px] text-[#484F58]">
                        {i + 1}
                      </span>
                      <span className="whitespace-pre">
                        {highlightCodeLine(line)}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* 4. Resources — Everything you need to build. (Scroll-Driven 3D Coverflow) */}
        <section
          ref={resourcesSectionRef}
          aria-label="Developer Resources"
          className={`relative w-full h-[260vh] border-b ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center py-12">
            <SectionTexture variant="ticks" isLight={isLight} />
            {/* Subtle Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[380px] mx-auto max-w-[780px] rounded-full blur-[120px] opacity-25 bg-[#e22b35]/30"
            />

            <div className="relative z-10 flex flex-col gap-8">
              <div className="editorial-container text-center">
                <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                  Everything you need to build.
                </h2>
              </div>

              {/* 3D Perspective Coverflow Stage */}
              <div
                className="relative w-full h-[360px] sm:h-[380px]"
                style={{ perspective: "1200px" }}
              >
                {RESOURCES.map((res, idx) => {
                  const offset = idx - resourceFocus;
                  const absOffset = Math.abs(offset);
                  const isCenter = absOffset < 0.35;
                  const rotateY = Math.max(-26, Math.min(26, offset * -15));
                  const scale = Math.max(0.76, 1 - absOffset * 0.11);
                  const opacity = Math.max(0, 1 - absOffset * 0.32);
                  const zIndex = 30 - Math.round(absOffset * 5);

                  return (
                    <a
                      key={res.title}
                      href={res.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (!isCenter) {
                          e.preventDefault();
                          scrollToResource(idx);
                        }
                      }}
                      style={{
                        left: "50%",
                        top: "50%",
                        transform: `translate3d(calc(-50% + ${offset * 340}px), -50%, 0) perspective(1200px) rotateY(${rotateY}deg) scale(${scale})`,
                        opacity,
                        zIndex,
                        pointerEvents: opacity < 0.12 ? "none" : "auto",
                      }}
                      className={`group absolute w-[290px] sm:w-[330px] h-[320px] sm:h-[340px] rounded-[20px] border p-7 flex flex-col justify-between transition-[border-color,box-shadow,background-color] duration-300 will-change-transform ${
                        isLight
                          ? isCenter
                            ? "bg-white/95 border-[#e22b35]/55 shadow-[0_28px_70px_rgba(15,23,42,0.14)] backdrop-blur-md"
                            : "bg-white/80 border-black/10 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-md"
                          : isCenter
                            ? "bg-[#12151C]/95 border-[#e22b35]/60 shadow-[0_28px_80px_rgba(0,0,0,0.75)] backdrop-blur-md"
                            : "bg-[#0B0D12]/80 border-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
                      }`}
                    >
                      {/* Top Metadata Row */}
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#9AA3A6]">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isCenter ? "bg-[#e22b35]" : "bg-[#484F58]"
                            }`}
                          />
                          0{idx + 1} / 0{RESOURCES.length}
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 transition-colors ${
                            isCenter
                              ? "text-[#e22b35]"
                              : "text-[#9AA3A6] group-hover:text-[#e22b35]"
                          }`}
                        />
                      </div>

                      {/* Center Logo + Title + Description */}
                      <div className="flex flex-col items-center text-center my-auto px-2">
                        <div className="mb-4 scale-110">
                          <ResourceLogo title={res.title} isLight={isLight} />
                        </div>
                        <h3 className="text-[21px] font-bold tracking-[-0.02em] text-[#ffffff]">
                          {res.title}
                        </h3>
                        <p
                          className={`mt-2.5 text-[13.5px] leading-[1.55] text-[#9AA3A6] ${
                            res.mono ? "font-mono text-[12px]" : ""
                          }`}
                        >
                          {res.description}
                        </p>
                      </div>

                      {/* Bottom Footer Row */}
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#9AA3A6] pt-3 border-t border-white/[0.08]">
                        <span>
                          {isCenter ? "Click to open" : "Click to focus"}
                        </span>
                        <span className="text-[#e22b35]">MST Layer-1</span>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Bottom Controls Pill Bar */}
              <div className="editorial-container flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToResource(activeResourceIdx - 1)}
                  disabled={activeResourceIdx === 0}
                  aria-label="Previous resource"
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[12px] font-semibold transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                    isLight
                      ? "bg-white border-black/12 text-[#111315] hover:border-[#e22b35]"
                      : "bg-[#12151C] border-white/15 text-white hover:border-[#e22b35]"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="hidden sm:flex items-center gap-1.5 px-3">
                  {RESOURCES.map((res, idx) => (
                    <button
                      key={res.title}
                      type="button"
                      aria-label={`Focus ${res.title}`}
                      onClick={() => scrollToResource(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        activeResourceIdx === idx
                          ? "w-6 bg-[#e22b35]"
                          : isLight
                            ? "w-1.5 bg-black/20 hover:bg-black/40"
                            : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollToResource(activeResourceIdx + 1)}
                  disabled={activeResourceIdx === RESOURCES.length - 1}
                  aria-label="Next resource"
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[12px] font-semibold transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                    isLight
                      ? "bg-white border-black/12 text-[#111315] hover:border-[#e22b35]"
                      : "bg-[#12151C] border-white/15 text-white hover:border-[#e22b35]"
                  }`}
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Network Details — Mainnet and testnet. */}
        <section
          aria-label="Network Details"
          className={`relative w-full py-20 lg:py-28 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="lines" isLight={isLight} />
          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                  Mainnet and testnet.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <BrandButton
                  onClick={handleAddMainnetToWallet}
                  tone={isLight ? "dark" : "light"}
                  size="compact"
                >
                  Add mainnet to wallet
                </BrandButton>
                <BrandButton
                  href="https://faucet.mstblockchain.com/"
                  external
                  tone={isLight ? "light" : "dark"}
                  size="compact"
                >
                  Faucet &amp; explorer
                </BrandButton>
              </div>
            </div>

            <div
              className={`rounded-[16px] border overflow-x-auto ${
                isLight
                  ? "bg-white border-black/10 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                  : "bg-[#0B0D12] border-white/12"
              }`}
            >
              <table className="w-full min-w-[640px] text-left font-mono text-[12.5px]">
                <thead>
                  <tr
                    className={`border-b ${
                      isLight ? "border-black/10" : "border-white/10"
                    }`}
                  >
                    <th className="px-6 py-4 font-semibold uppercase tracking-[0.1em] text-[#9AA3A6]">
                      Parameter
                    </th>
                    <th className="px-6 py-4 font-bold uppercase tracking-[0.08em] text-[#ffffff]">
                      Mainnet
                    </th>
                    <th className="px-6 py-4 font-bold uppercase tracking-[0.08em] text-[#e22b35]">
                      Testnet
                    </th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y ${
                    isLight ? "divide-black/10" : "divide-white/10"
                  }`}
                >
                  {NETWORK_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="px-6 py-4 text-[#9AA3A6]">{row.label}</td>
                      <td className="px-6 py-4 text-[#ffffff]">
                        {row.mainnetHref ? (
                          <a
                            href={row.mainnetHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#e22b35] transition-colors"
                          >
                            <span>{row.mainnet}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : row.copyable ? (
                          <button
                            type="button"
                            onClick={() => handleCopy("rpc-main", row.mainnet)}
                            className="inline-flex items-center gap-2 hover:text-[#e22b35] transition-colors cursor-pointer"
                          >
                            <span>{row.mainnet}</span>
                            {copiedKey === "rpc-main" ? (
                              <Check className="w-3.5 h-3.5 text-[#e22b35]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-[#9AA3A6]" />
                            )}
                          </button>
                        ) : (
                          row.mainnet
                        )}
                      </td>
                      <td className="px-6 py-4 text-[#ffffff]">
                        {row.testnetHref ? (
                          <a
                            href={row.testnetHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#e22b35] transition-colors"
                          >
                            <span>{row.testnet}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : row.copyable ? (
                          <button
                            type="button"
                            onClick={() => handleCopy("rpc-test", row.testnet)}
                            className="inline-flex items-center gap-2 hover:text-[#e22b35] transition-colors cursor-pointer"
                          >
                            <span>{row.testnet}</span>
                            {copiedKey === "rpc-test" ? (
                              <Check className="w-3.5 h-3.5 text-[#e22b35]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-[#9AA3A6]" />
                            )}
                          </button>
                        ) : (
                          row.testnet
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. Tutorials — Learn by building. */}
        <section
          aria-label="Tutorials"
          className={`relative w-full py-20 lg:py-28 border-b overflow-hidden ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        >
          <SectionTexture variant="dots" isLight={isLight} />
          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                  Learn by building.
                </h2>
              </div>

              <a
                href="https://docs.mstblockchain.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#e22b35] transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>All Guides</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {TUTORIALS.map((tut) => (
                <a
                  key={tut.title}
                  href={tut.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group rounded-[16px] border p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 ${
                    isLight
                      ? "bg-white border-black/10 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-[#e22b35]/50"
                      : "bg-[#0B0D12] border-white/12 hover:border-[#e22b35]/55"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                      {tut.badge}
                    </span>
                    <h3 className="mt-3 text-[20px] font-bold tracking-[-0.015em] text-[#ffffff]">
                      {tut.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#9AA3A6]">
                      {tut.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                    <span>Open {tut.badge.toLowerCase()}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Go further — Hack, fund, scale. */}
        <section
          aria-label="Hackathons and Grants"
          className="relative w-full py-20 lg:py-24 overflow-hidden"
        >
          <SectionTexture variant="ticks" isLight={isLight} />
          <div className="relative z-10 editorial-container flex flex-col gap-10">
            <div>
              <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.025em] text-[#ffffff]">
                Hack, fund, scale.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {GO_FURTHER.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-[20px] border p-8 sm:p-10 flex flex-col justify-between gap-8 ${
                    isLight
                      ? "bg-white border-black/10 shadow-[0_12px_32px_rgba(15,23,42,0.05)]"
                      : "bg-[#0B0D12] border-white/12"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#ffffff]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#9AA3A6]">
                      {item.description}
                    </p>
                    <p className="mt-4 font-mono text-[12px] text-[#c6cccd]">
                      {item.meta}
                    </p>
                  </div>

                  <div>
                    <BrandButton
                      href={item.href}
                      external
                      tone={isLight ? "dark" : "light"}
                      size="compact"
                    >
                      {item.cta}
                    </BrandButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
