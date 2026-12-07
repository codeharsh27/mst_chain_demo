"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<=>?@";

function ScrambleFooterLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const [displayText, setDisplayText] = useState(label);
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const startTime = performance.now();
    const duration = 360; // Smooth 360ms progressive left-to-right ASCII reveal
    let lastTick = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      // Throttle glyph churn slightly (~30fps) while keeping reveal buttery smooth
      if (now - lastTick >= 28 || progress === 1) {
        lastTick = now;
        const resolvedCount = Math.floor(progress * label.length);

        const next = label
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < resolvedCount) return char;
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("");

        setDisplayText(next);
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplayText(label);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setDisplayText(label);
  };

  return (
    <Link
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[13.5px] sm:text-[15px] leading-snug transition-colors duration-300"
    >
      <span
        aria-hidden="true"
        className={`inline-block w-4 h-3 border-l border-b rounded-bl-[2px] -translate-y-[2px] transition-colors duration-300 ${
          isHovered ? "border-[#e22b35]" : "border-white/20"
        }`}
      />
      <span
        className={`transition-colors duration-300 ${
          isHovered
            ? "text-[#ffffff]"
            : "text-[#8E94A0]"
        }`}
      >
        {displayText}
      </span>
    </Link>
  );
}

const FOOTER_COLUMNS = [
  {
    heading: "Use Cases",
    links: [
      { label: "Payments", href: "/payments" },
      { label: "Tokenization", href: "/enterprise" },
      { label: "Digital Identity", href: "/enterprise" },
      { label: "Supply Chain", href: "/enterprise" },
      { label: "Gaming", href: "/developerhub" },
    ],
  },
  {
    heading: "Build",
    links: [
      { label: "Developer Hub", href: "/developerhub" },
      { label: "Validators", href: "/validators" },
      { label: "Documentation", href: "/developerhub" },
      { label: "SARAL Protocol", href: "/protocols/saral" },
      { label: "WASMify", href: "/protocols/wasmify" },
      { label: "FortunX", href: "/protocols/fortunx" },
    ],
  },
  {
    heading: "Ecosystem",
    links: [
      { label: "BridgeKey", href: "/developerhub" },
      { label: "MST Buddy", href: "/developerhub" },
      { label: "ChainPay", href: "/enterprise" },
      { label: "ProofEasy", href: "/enterprise" },
      { label: "MST DAO", href: "/about" },
      { label: "Ambassadors", href: "/about" },
      { label: "Grants", href: "/grants" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "About MST", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Press", href: "/news" },
      { label: "Contact", href: "/enterprise#contact" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Important Notice", href: "/legal/notice" },
];

export function Footer() {
  const { isLight } = useTheme();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative z-50 bg-[#000000] pt-16 pb-0 overflow-hidden border-t border-white/10">
      <div className="editorial-container">
        {/* Top Brand + Structured Newsletter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="flex flex-col gap-3 max-w-[380px]">
            <Link
              href="/"
              className="inline-flex w-fit items-center transition-all duration-300"
            >
              <img
                src={
                  isLight
                    ? "/images/assets/mst_light_logo.png"
                    : "/images/assets/mst_logo.png"
                }
                alt="MST Blockchain"
                className={`h-16 w-auto object-contain transition-all duration-300 ${
                  isLight
                    ? ""
                    : "brightness-125 contrast-110 drop-shadow-[0_0_10px_rgba(226,43,53,0.35)]"
                }`}
              />
            </Link>
            <p className="text-[14px] leading-[1.55] text-[#9CA3AF]">
              Enterprise Layer-1 for payments, tokenization, identity, and
              real-world scale.
            </p>
          </div>

          <div className="w-full lg:w-[420px] rounded-[12px] border border-white/12 bg-white/[0.03] p-4 sm:p-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e22b35] mb-2">
              Newsletter /
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-3 border-b border-white/20 focus-within:border-[#e22b35] transition-colors pb-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={
                  subscribed
                    ? "Subscribed — Thank you!"
                    : "Enter email for ecosystem updates"
                }
                aria-label="Email address"
                className="w-full bg-transparent font-mono text-[13px] text-[#ffffff] placeholder:text-[#717784] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="shrink-0 w-8 h-8 rounded-[7px] bg-white/10 hover:bg-[#e22b35] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* 4 Blueprint Columns with Monospace Slash Headings & └─ Tree Links */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-10 pt-10 pb-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-5">
              <h3 className="font-mono text-[14px] font-semibold uppercase tracking-[0.1em] text-[#ffffff]">
                {col.heading}/
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <ScrambleFooterLink href={item.href} label={item.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Icon Squares (Sui-Style Row Above Pillars) */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-4">
          <div className="flex items-center gap-2.5">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="editorial-container relative z-10">
        {/* Copyright & Legal Links Bar */}
        <div className="pt-4 pb-6 lg:pb-2 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[12px] sm:text-[12.5px] text-[#717784]">
          <p className="tracking-[0.02em]">
            © 2026 MST Chain. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2 sm:gap-6">
            {LEGAL_LINKS.map((item) => (
              <ScrambleFooterLink
                key={item.label}
                href={item.href}
                label={item.label}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stepped Crimson Architectural Light Pillars (Brand-Themed Footer Finale) */}
      <div
        aria-hidden="true"
        className="relative w-full h-[120px] sm:h-[160px] lg:h-[205px] mt-2 lg:-mt-2 overflow-hidden select-none pointer-events-none"
      >
        <div className="w-full h-full grid grid-cols-5 sm:grid-cols-7 items-end">
          {[
            { h: "34%", mobileHidden: true, opacity: 0.55 },
            { h: "56%", mobileHidden: false, opacity: 0.72 },
            { h: "76%", mobileHidden: false, opacity: 0.88 },
            { h: "100%", mobileHidden: false, opacity: 1 },
            { h: "76%", mobileHidden: false, opacity: 0.88 },
            { h: "56%", mobileHidden: false, opacity: 0.72 },
            { h: "34%", mobileHidden: true, opacity: 0.55 },
          ].map((pillar, idx) => (
            <div
              key={idx}
              className={`relative h-full items-end ${
                pillar.mobileHidden ? "hidden sm:flex" : "flex"
              }`}
            >
              {/* Dotted Vertical Pillar Frame Extending Upward */}
              <div
                className="w-full border-l border-dotted border-white/25 last:border-r relative overflow-hidden"
                style={{ height: pillar.h }}
              >
                {/* Crimson Luminous Gradient Rising From Bottom */}
                <div
                  className="absolute inset-0"
                  style={{
                    opacity: pillar.opacity,
                    background:
                      "linear-gradient(180deg, rgba(226, 43, 53, 0) 0%, rgba(165, 18, 28, 0.35) 38%, rgba(226, 43, 53, 0.82) 76%, rgba(255, 195, 198, 0.96) 100%)",
                  }}
                />
                {/* Fine Atmospheric Film Grain */}
                <div className="absolute inset-0 opacity-[0.28] mix-blend-overlay bg-film-grain" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
