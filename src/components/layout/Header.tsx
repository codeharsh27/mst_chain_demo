"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Sun } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

type MegaLink = {
  label: string;
  description: string;
  href: string;
  external?: boolean;
};

type MegaColumn = {
  heading: string;
  items: MegaLink[];
};

type NavSection = {
  label: string;
  featured: {
    tag: string;
    title: string;
    image: string;
    href: string;
  };
  columns: MegaColumn[];
};

const NAV_SECTIONS: NavSection[] = [
  {
    label: "Solution",
    featured: {
      tag: "Solutions",
      title: "Enterprise-grade Layer-1 rails built for real-world scale.",
      image: "/images/section-enterprise.jpg",
      href: "/enterprise",
    },
    columns: [
      {
        heading: "For",
        items: [
          {
            label: "Enterprises",
            description: "Production Layer-1 rails with predictable fees",
            href: "/enterprise",
          },
          {
            label: "Builders",
            description: "EVM + WASMify smart contract infrastructure",
            href: "/developerhub",
          },
          {
            label: "Communities",
            description: "Fractional validator ownership & governance",
            href: "/validators",
          },
        ],
      },
      {
        heading: "Use cases",
        items: [
          {
            label: "Payments",
            description: "Fast finality settlement at low cost",
            href: "/payments",
          },
          {
            label: "Tokenization",
            description: "Real estate & real-world asset issuance",
            href: "/enterprise",
          },
          {
            label: "Digital Identity",
            description: "Sub-2s QR on-chain certificate verification",
            href: "/enterprise",
          },
          {
            label: "Supply Chain",
            description: "End-to-end provenance and audit trails",
            href: "/enterprise",
          },
          {
            label: "Gaming",
            description: "High-throughput in-game assets & ticketing",
            href: "/enterprise",
          },
        ],
      },
    ],
  },
  {
    label: "Build",
    featured: {
      tag: "Build",
      title: "Deploy with EVM tooling, WASMify, and SARAL.",
      image: "/images/section-enterprise.jpg",
      href: "/developerhub",
    },
    columns: [
      {
        heading: "Developer Core",
        items: [
          {
            label: "Developer Hub",
            description: "RPC endpoints, tooling, and quickstarts",
            href: "/developerhub",
          },
          {
            label: "Validators",
            description: "Fractional nodes & PoSA participation",
            href: "/validators",
          },
          {
            label: "Documentation",
            description: "Architecture specs & deployment guides",
            href: "/developerhub",
          },
        ],
      },
      {
        heading: "Networks",
        items: [
          {
            label: "Testnet",
            description: "Public sandbox explorer & testing",
            href: "https://testnet.mstscan.com",
            external: true,
          },
          {
            label: "Mainnet",
            description: "Live PoSA production network",
            href: "/#architecture",
          },
          {
            label: "Explorer",
            description: "Blockscout-powered MST Scan",
            href: "https://mstscan.com",
            external: true,
          },
        ],
      },
      {
        heading: "Protocol Stack",
        items: [
          {
            label: "SARAL Protocol",
            description: "Streamlined enterprise deployment workflow",
            href: "/#architecture",
          },
          {
            label: "WASMify",
            description: "WebAssembly runtime alongside EVM",
            href: "/#architecture",
          },
          {
            label: "FortunX",
            description: "Non-custodial atomic swap settlement",
            href: "/enterprise",
          },
        ],
      },
    ],
  },
  {
    label: "Ecosystem",
    featured: {
      tag: "Ecosystem",
      title: "Explore live dApps, validators, and builder grants.",
      image: "/images/section-enterprise.jpg",
      href: "/validators",
    },
    columns: [
      {
        heading: "Products & dApps",
        items: [
          {
            label: "BridgeKey",
            description: "Cross-chain asset & identity bridge",
            href: "/enterprise",
          },
          {
            label: "MST Buddy",
            description: "Developer & wallet companion",
            href: "/developerhub",
          },
          {
            label: "ChainPay",
            description: "Merchant & enterprise settlement",
            href: "/enterprise",
          },
          {
            label: "ProofEasy",
            description: "Instant verifiable credentials",
            href: "/enterprise",
          },
        ],
      },
      {
        heading: "Community",
        items: [
          {
            label: "MST DAO",
            description: "On-chain stake-backed governance",
            href: "/validators",
          },
          {
            label: "Ambassadors",
            description: "Regional builders & ecosystem leads",
            href: "/validators",
          },
          {
            label: "Grants",
            description: "Funding for teams shipping on MST",
            href: "/developerhub",
          },
          {
            label: "Events",
            description: "Summits, hackathons & fellowships",
            href: "/enterprise",
          },
        ],
      },
    ],
  },
  {
    label: "About",
    featured: {
      tag: "About MST",
      title: "Engineered by Masterstroke Technosoft in Pune.",
      image: "/images/section-enterprise.jpg",
      href: "/enterprise#contact",
    },
    columns: [
      {
        heading: "Organization",
        items: [
          {
            label: "About MST",
            description: "Engineered by Masterstroke Technosoft",
            href: "/#architecture",
          },
          {
            label: "Contact",
            description: "Connect with our enterprise team",
            href: "/enterprise#contact",
          },
        ],
      },
      {
        heading: "Media",
        items: [
          {
            label: "Blog",
            description: "Engineering notes & ecosystem releases",
            href: "/enterprise",
          },
          {
            label: "Press",
            description: "Announcements & media kit",
            href: "/enterprise",
          },
        ],
      },
    ],
  },
];

function ThemePillSwitch({
  isLight,
  onClick,
  compact = false,
}: {
  isLight: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isLight}
      aria-label={isLight ? "Switch to Night mode" : "Switch to Day mode"}
      title={isLight ? "Switch to Night mode" : "Switch to Day mode"}
      onClick={onClick}
      className={`relative inline-flex items-center rounded-full p-[3px] transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35] ${
        compact ? "w-[52px] h-[28px]" : "w-[60px] h-[32px]"
      } ${
        isLight
          ? "bg-[#111318] border border-black/20 shadow-xs"
          : "bg-[#FFFFFF] border border-white/25 shadow-xs"
      }`}
    >
      <span
        className={`relative flex items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact ? "w-[22px] h-[22px]" : "w-[26px] h-[26px]"
        } ${
          isLight
            ? "translate-x-0 bg-[#FFFFFF] text-[#111318]"
            : compact
              ? "translate-x-[24px] bg-[#08090B] text-[#FFFFFF]"
              : "translate-x-[28px] bg-[#08090B] text-[#FFFFFF]"
        }`}
      >
        {isLight ? (
          <Sun className={compact ? "w-3 h-3 text-[#e22b35]" : "w-3.5 h-3.5 text-[#e22b35]"} />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className={compact ? "w-3.5 h-3.5" : "w-4 h-4"}
          >
            {/* Crescent moon + two 4-point sparkles matching reference */}
            <path d="M13.5 4.2a7.8 7.8 0 1 0 6.3 12.35A6.4 6.4 0 0 1 13.5 4.2Z" />
            <path d="M17.5 4.5l.65 1.35 1.35.65-1.35.65-.65 1.35-.65-1.35-1.35-.65 1.35-.65z" />
            <path d="M20.3 8.2l.4.85.85.4-.85.4-.4.85-.4-.85-.85-.4.85-.4z" />
          </svg>
        )}
      </span>
    </button>
  );
}

export function Header() {
  const { isLight, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lastMenu, setLastMenu] = useState<string>("Solution");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("Solution");
  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollYRef = useRef(0);

  const handleOpenMenu = (label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setLastMenu(label);
    setOpenMenu(label);
  };

  const handleScheduleClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const prevY = lastScrollYRef.current;

      if (currentY <= 24) {
        setScrolled(false);
        setHidden(false);
      } else {
        setScrolled(true);
        if (currentY > prevY + 2) {
          setHidden(true);
          setOpenMenu(null);
        } else if (currentY < prevY - 2) {
          setHidden(false);
        }
      }

      lastScrollYRef.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeSection =
    NAV_SECTIONS.find((s) => s.label === (openMenu ?? lastMenu)) ?? NAV_SECTIONS[0];
  const isMenuOpen = openMenu !== null;

  return (
    <>
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 pointer-events-none transition-all duration-300 ease-out ${
        hidden && !mobileOpen
          ? "-translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
      onMouseLeave={handleScheduleClose}
    >
      {/* Top Bar: Solid bar at top -> Floating Pill Frosted Glass Container on scroll */}
      <div
        className={`transition-all duration-300 ease-out mx-auto ${
          hidden && !mobileOpen ? "pointer-events-none" : "pointer-events-auto"
        } ${
          scrolled
            ? isLight
              ? "max-w-5xl mt-4 px-5 sm:px-7 rounded-full bg-white/92 backdrop-blur-xl border border-black/12 shadow-[0_8px_32px_rgba(15,23,42,0.12)]"
              : "max-w-5xl mt-4 px-5 sm:px-7 rounded-full bg-[#0C0E12]/90 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
            : isLight
              ? "w-full px-6 lg:px-12 mt-0 rounded-none bg-white/70 backdrop-blur-xl border-b border-black/10 shadow-[0_4px_20px_rgba(15,23,42,0.05)]"
              : "w-full px-6 lg:px-12 mt-0 rounded-none bg-[#050608]/95 backdrop-blur-md border-b border-white/10"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-16" : "h-[72px]"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center focus-visible:outline-2 focus-visible:outline-[#e22b35] transition-all duration-300"
            aria-label="MST Blockchain Home"
          >
            <img
              src={
                isLight
                  ? "/images/assets/mst_light_logo.png"
                  : "/images/assets/mst_logo.png"
              }
              alt="MST Blockchain"
              className={`w-auto object-contain transition-all duration-300 ${
                isLight
                  ? ""
                  : "brightness-125 contrast-110 drop-shadow-[0_0_10px_rgba(226,43,53,0.35)]"
              } ${
                scrolled ? "h-10 sm:h-11" : "h-12 sm:h-[52px]"
              }`}
            />
          </Link>

          {/* Center: Quiet, Crisp Editorial Nav Links (Uppercase, no chevrons/icons) */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Main">
            {NAV_SECTIONS.map((section) => {
              const isActive = openMenu === section.label;
              const hasActive = openMenu !== null;

              return (
                <button
                  key={section.label}
                  type="button"
                  onMouseEnter={() => handleOpenMenu(section.label)}
                  onClick={() =>
                    isActive ? setOpenMenu(null) : handleOpenMenu(section.label)
                  }
                  className={`py-2 text-[12px] leading-[18px] tracking-[0.08em] uppercase font-semibold transition-all duration-150 cursor-pointer ${
                    isLight
                      ? isActive
                        ? "text-[#111318] font-bold scale-105"
                        : hasActive
                          ? "text-[#6B7280] hover:text-[#111318]"
                          : "text-[#3F4652] hover:text-[#111318] hover:font-bold hover:scale-105"
                      : isActive
                        ? "text-[#ffffff] font-bold scale-105"
                        : hasActive
                          ? "text-[#9AA3A6] hover:text-[#ffffff]"
                          : "text-[#c6cccd] hover:text-[#ffffff] hover:font-bold hover:scale-105"
                  }`}
                  aria-expanded={isActive}
                >
                  {section.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Day/Night Sliding Pill Switch + Brand CTA */}
          <div className="hidden lg:flex items-center gap-3.5">
            <ThemePillSwitch isLight={isLight} onClick={toggleTheme} />

            <BrandButton
              href="/developerhub"
              tone={isLight ? "dark" : "light"}
              size="compact"
            >
              Start Building
            </BrandButton>
          </div>

          {/* Mobile/Tablet Controls: Sliding Pill Switch + Hamburger */}
          <div className="lg:hidden flex items-center gap-2.5">
            <ThemePillSwitch isLight={isLight} onClick={toggleTheme} compact />

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2 rounded-[6px] border transition-colors ${
                isLight
                  ? "border-black/15 bg-white text-[#111318]"
                  : "border-[#374151] bg-[#131314] text-[#ffffff]"
              }`}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Frosted Glass Mega-Menu Panel â€” Smooth Open/Close & Seamless Tab Switching */}
      <div
        className={`hidden lg:block mx-auto max-w-5xl pt-2 px-4 transition-all duration-250 ease-out origin-top ${
          isMenuOpen
            ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
            : "pointer-events-none opacity-0 -translate-y-2 scale-[0.98]"
        }`}
        onMouseEnter={() => handleOpenMenu(activeSection.label)}
        onMouseLeave={handleScheduleClose}
        aria-hidden={!isMenuOpen}
      >
        <div className="bg-[#1E252B]/65 backdrop-blur-xl border border-white/25 rounded-[16px] shadow-[0_16px_48px_rgba(0,0,0,0.45)] overflow-hidden">
          <div
            key={activeSection.label}
            className="grid grid-cols-12"
            style={{ animation: "fade-emerge 220ms ease-out both" }}
          >
            {/* Left-Hand Real Photo Column */}
            <Link
              href={activeSection.featured.href}
              onClick={() => setOpenMenu(null)}
              className="group col-span-4 relative min-h-[300px] border-r border-white/15 overflow-hidden flex flex-col justify-end p-6"
            >
              <img
                src={activeSection.featured.image}
                alt={activeSection.featured.tag}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#131314]/90 via-[#131314]/50 to-[#131314]/20"
              />
              <div className="relative z-10 flex flex-col gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                  {activeSection.featured.tag}
                </span>
                <p className="text-[16px] font-bold leading-snug text-[#ffffff]">
                  {activeSection.featured.title}
                </p>
                <span className="mt-1 text-[12px] font-medium text-[#c6cccd] group-hover:text-[#ffffff] inline-flex items-center gap-1 transition-colors">
                  Explore <ArrowUpRight className="w-3.5 h-3.5 text-[#e22b35]" />
                </span>
              </div>
            </Link>

            {/* Right-Hand Hairline-Divided Navigation Columns */}
            <div
              className={`col-span-8 grid divide-x divide-white/15 ${
                activeSection.columns.length === 3
                  ? "grid-cols-3"
                  : "grid-cols-2"
              }`}
            >
              {activeSection.columns.map((col) => (
                <div key={col.heading} className="p-7 flex flex-col gap-5">
                  <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#c6cccd]">
                    {col.heading}
                  </span>

                  <ul className="flex flex-col gap-3.5">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        {item.external ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpenMenu(null)}
                            className="group block"
                          >
                            <div className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#e5e7eb] group-hover:text-[17px] group-hover:font-bold group-hover:text-[#ffffff] transition-all duration-150">
                              <span>{item.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#c6cccd] group-hover:text-[#e22b35]" />
                            </div>
                            <p className="text-[12px] text-[#c6cccd]/80 mt-0.5 leading-snug">
                              {item.description}
                            </p>
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="group block"
                          >
                            <div className="text-[15px] font-medium text-[#e5e7eb] group-hover:text-[17px] group-hover:font-bold group-hover:text-[#ffffff] transition-all duration-150">
                              {item.label}
                            </div>
                            <p className="text-[12px] text-[#c6cccd]/80 mt-0.5 leading-snug">
                              {item.description}
                            </p>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>

    {/* Mobile & Tablet Full-Screen Drawer (rendered outside <header> transform context) */}
    {mobileOpen && (
      <div
        className={`pointer-events-auto lg:hidden fixed inset-x-0 top-[72px] bottom-0 backdrop-blur-xl border-t z-50 px-6 py-6 overflow-y-auto flex flex-col justify-between gap-8 ${
          isLight
            ? "bg-[#F7F6F2]/98 border-black/10 text-[#111318]"
            : "bg-[#08090C]/98 border-white/10 text-[#ffffff]"
        }`}
      >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_SECTIONS.map((section) => {
              const expanded = mobileExpanded === section.label;
              return (
                <div
                  key={section.label}
                  className="border-b border-[#374151] pb-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(expanded ? null : section.label)
                    }
                    className={`w-full flex items-center justify-between py-2 transition-all ${
                      expanded
                        ? "text-[20px] font-bold text-[#ffffff]"
                        : "text-[16px] font-bold text-[#9AA3A6]"
                    }`}
                  >
                    <span>{section.label}</span>
                  </button>

                  {expanded && (
                    <div className="pt-2 pl-2 flex flex-col gap-4">
                      {section.columns.map((col) => (
                        <div key={col.heading} className="flex flex-col gap-1.5">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-[#e22b35]">
                            {col.heading}
                          </span>
                          {col.items.map((item) =>
                            item.external ? (
                              <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="py-1 text-[14px] text-[#c6cccd] hover:text-[#ffffff] inline-flex items-center gap-1"
                              >
                                {item.label}
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            ) : (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="py-1 text-[14px] text-[#c6cccd] hover:text-[#ffffff]"
                              >
                                {item.label}
                              </Link>
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <BrandButton
            href="/developerhub"
            tone="light"
            size="default"
            onClick={() => setMobileOpen(false)}
            className="w-full"
          >
            Start Building
          </BrandButton>
        </div>
      )}
    </>
  );
}
