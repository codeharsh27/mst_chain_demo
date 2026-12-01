"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    heading: "Solution",
    links: [
      { label: "On chain certificates", href: "/enterprise" },
      { label: "Supply Chain Technology", href: "/enterprise" },
      { label: "Real Estate Tokenisation", href: "/enterprise" },
      { label: "Insurance Automation", href: "/enterprise" },
      { label: "NFTS Event Tickets", href: "/enterprise" },
    ],
  },
  {
    heading: "Build",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/enterprise#contact" },
      { label: "Whitepaper", href: "/developers" },
      { label: "Docs", href: "/developers" },
      { label: "Careers", href: "/about" },
      { label: "Teams", href: "/about" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "Validator", href: "/validators" },
      { label: "Grants", href: "/developers" },
      { label: "Audit Report", href: "/developers" },
      { label: "Events", href: "/news" },
      { label: "Support", href: "/enterprise#contact" },
      { label: "Branding", href: "/about" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms & conditions", href: "/legal/terms" },
  { label: "KYC Policy", href: "/legal/kyc" },
  { label: "AI-ML Policy", href: "/legal/ai-ml" },
];

export function Footer() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const pixelCanvasRef = useRef<HTMLCanvasElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const container = wordmarkRef.current;
    const canvas = pixelCanvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    interface TextPixel {
      x: number;
      y: number;
      edgeAlpha: number;
      heat: number; // 0 = grey, 1 = brand red (#e22b35)
    }

    let pixels: TextPixel[] = [];
    let animId = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    let cellSize = 5;

    const buildPixels = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      // Measure & scale "MST CHAIN" to fill 100% edge-to-edge width and height
      const baseSize = 100;
      offCtx.font = `800 ${baseSize}px Aeonik, "Space Grotesk", system-ui, sans-serif`;
      const measured = offCtx.measureText("MST CHAIN").width || 1;
      const targetFontSize = h * 0.88;
      const naturalWidthAtHeight = (measured * targetFontSize) / baseSize;
      const scaleX = (w * 0.99) / naturalWidthAtHeight;

      offCtx.clearRect(0, 0, w, h);
      offCtx.save();
      offCtx.translate(w / 2, h / 2 + targetFontSize * 0.04);
      offCtx.scale(scaleX, 1);
      offCtx.fillStyle = "#ffffff";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.font = `800 ${targetFontSize}px Aeonik, "Space Grotesk", system-ui, sans-serif`;
      offCtx.fillText("MST CHAIN", 0, 0);
      offCtx.restore();

      const data = offCtx.getImageData(0, 0, w, h).data;
      const step = w >= 1024 ? 7 : 5;
      cellSize = w >= 1024 ? 5 : 3.6;

      const next: TextPixel[] = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const alpha = data[(y * w + x) * 4 + 3];
          if (alpha > 45) {
            next.push({ x, y, edgeAlpha: alpha / 255, heat: 0 });
          }
        }
      }
      pixels = next;
    };

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const radius = 200;
      const radiusSq = radius * radius;

      for (let i = 0; i < pixels.length; i++) {
        const p = pixels[i];
        let targetHeat = 0;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            targetHeat = Math.pow(1 - dist / radius, 1.35);
          }
        }

        // Smooth ease toward target heat (grey -> #e22b35)
        p.heat += (targetHeat - p.heat) * 0.14;

        // Interpolate from crisp neutral grey (130, 136, 148) to brand red (226, 43, 53)
        const r = Math.round(130 + (226 - 130) * p.heat);
        const g = Math.round(136 + (43 - 136) * p.heat);
        const b = Math.round(148 + (53 - 148) * p.heat);
        const alpha = (0.45 + p.heat * 0.55) * (0.45 + 0.55 * p.edgeAlpha);
        const s = cellSize * (0.85 + 0.15 * p.edgeAlpha + p.heat * 0.14);
        const offset = (s - cellSize) / 2;

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.beginPath();
        ctx.roundRect(p.x - offset, p.y - offset, s, s, 1.1);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleLeave = () => {
      mouse.active = false;
    };

    buildPixels();
    window.addEventListener("resize", buildPixels);
    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", handleLeave);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", buildPixels);
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative z-50 bg-[#000000] pt-20 pb-6 overflow-x-clip border-t border-white/10">
      <div className="editorial-container">
        {/* Top 4-Column Row: Brand + Newsletter/Socials | Solution | Build | Community */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16">
          {/* Left Column: Logo, Newsletter & Social Icons */}
          <div className="lg:col-span-4 flex flex-col gap-6 max-w-[300px]">
            <Link href="/" className="inline-flex w-fit items-center">
              <img
                src="/images/assets/mst_logo.png"
                alt="MST Blockchain"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-[13px] leading-[1.55] text-[#D4D4D8]">
              Get industry insights and creative inspiration straight to your
              inbox
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center border-b border-white/25 focus-within:border-[#e22b35] transition-colors pb-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={subscribed ? "Subscribed — Thank you!" : "Email address"}
                aria-label="Email address"
                className="w-full bg-transparent text-[13px] text-[#ffffff] placeholder:text-[#9CA3AF] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="ml-2 text-[#ffffff] hover:text-[#e22b35] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-1 text-[#ffffff]">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[#e22b35] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="hover:text-[#e22b35] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-[#e22b35] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-[#e22b35] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                </svg>
              </a>
            </div>
          </div>

          {/* 3 Link Columns: Solution | Build | Community */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-10">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-4">
                <h3 className="text-[15px] font-semibold text-[#ffffff]">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13px] text-[#B3B8BC] hover:text-[#e22b35] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Pixelated "MST CHAIN" Wordmark (Grey Idle -> Red Pixelate on Hover) */}
      <div
        ref={wordmarkRef}
        aria-label="MST CHAIN"
        className="relative w-full h-[150px] sm:h-[205px] lg:h-[250px] overflow-hidden select-none cursor-default"
      >
        <canvas ref={pixelCanvasRef} className="w-full h-full block" />
      </div>

      <div className="editorial-container">
        {/* Bottom Copyright & Legal Links Bar */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-[11px] text-[#9CA3AF]">
          <p className="uppercase tracking-[0.06em]">
            © 2026 MST CHAIN. ALL RIGHTS RESERVED. STRUCTURAL PURITY IS THE
            STANDARD.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-[#e22b35] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
