"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

const HERO_PARTNER_LOGOS = [
  { name: "Ethereum EVM", label: "Ethereum", src: "/logos/ethereum.svg" },
  { name: "Chainlink", label: "Chainlink", src: "/logos/chainlink.svg" },
  { name: "Solidity", label: "Solidity", src: "/logos/solidity.svg" },
  { name: "IPFS", label: "IPFS", src: "/logos/ipfs.svg" },
  { name: "Cloudflare", label: "Cloudflare", src: "/logos/cloudflare.svg" },
  { name: "Docker", label: "Docker", src: "/logos/docker.svg" },
  { name: "Rust", label: "Rust", src: "/logos/rust.svg" },
  { name: "WebAssembly", label: "WebAssembly", src: "/logos/webassembly.svg" },
  { name: "GitHub", label: "GitHub", src: "/logos/github.svg" },
];

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
}

export function HeroSection() {
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);
  isLightRef.current = isLight;

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLSpanElement>(null);
  const boxCanvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [liveTps, setLiveTps] = useState(4128);
  const [liveBlock, setLiveBlock] = useState(18492410);

  useEffect(() => {
    const ticker = setInterval(() => {
      setLiveBlock((b) => b + 1);
      setLiveTps(4100 + Math.floor(Math.random() * 90));
    }, 2200);
    return () => clearInterval(ticker);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (window.innerWidth < 1024) return;
        const vh = window.innerHeight || 900;
        const p = Math.min(1, Math.max(0, window.scrollY / vh));

        if (backdropRef.current) {
          backdropRef.current.style.transform = `scale(${1 + p * 0.08})`;
          backdropRef.current.style.opacity = `${1 - p * 0.75}`;
        }
        if (canvasRef.current) {
          canvasRef.current.style.transform = `scale(${1 + p * 0.05})`;
          canvasRef.current.style.opacity = `${1 - p * 0.8}`;
        }
        if (contentRef.current) {
          contentRef.current.style.transform = `translateY(${-p * 70}px)`;
          contentRef.current.style.opacity = `${1 - p * 1.15}`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    const img = new Image();
    img.src = "/images/assets/hero_bg.jpg";

    const buildParticles = () => {
      const rect = section.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.complete || img.naturalWidth === 0) return;

      // Draw image cover-fitted to offscreen canvas to sample exact pixel positions
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = width / height;
      let drawW = width;
      let drawH = height;
      let offsetX = 0;
      let offsetY = 0;

      if (boxRatio > imgRatio) {
        drawW = width;
        drawH = width / imgRatio;
        offsetY = (height - drawH) / 2;
      } else {
        drawH = height;
        drawW = height * imgRatio;
        offsetX = (width - drawW) / 2;
      }

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imageData = offCtx.getImageData(0, 0, width, height).data;

      // Dense stippled sampling (~6-8px step) + ordered ambient pattern in vacant areas
      const step = width >= 1024 ? 7 : 9;
      const nextParticles: Particle[] = [];

      for (let row = 0, y = 0; y < height; row++, y += step) {
        const xOffset = row % 2 === 0 ? 0 : Math.floor(step / 2);
        for (let col = 0, x = xOffset; x < width; col++, x += step) {
          const i = (y * width + x) * 4;
          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          const inHeadlineZone =
            Math.abs(x - width / 2) < 380 && Math.abs(y - height / 2) < 220;

          if (lum > 14) {
            const jx = x + (Math.random() - 0.5) * 2.2;
            const jy = y + (Math.random() - 0.5) * 2.2;
            const baseAlpha = 0.48 + (lum / 255) * 0.52;

            nextParticles.push({
              homeX: jx,
              homeY: jy,
              x: jx,
              y: jy,
              vx: 0,
              vy: 0,
              size: 1.05 + (lum / 255) * 1.45,
              r: Math.min(255, Math.round(r * 1.15)),
              g: Math.min(255, Math.round(g * 1.15)),
              b: Math.min(255, Math.round(b * 1.15)),
              alpha: baseAlpha,
            });
          } else if (row % 2 === 0 && col % 2 === 0) {
            // Ordered staggered dot-matrix pattern across background including behind logo
            const zoneFade = inHeadlineZone ? 0.45 : 1;

            nextParticles.push({
              homeX: x,
              homeY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              size: 1.15,
              r: 148,
              g: 163,
              b: 184,
              alpha: 0.2 * zoneFade,
            });
          }
        }
      }

      particles = nextParticles;
    };

    const render = (time: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const radius = 175;
      const radiusSq = radius * radius;
      const spring = 0.065;
      const friction = 0.84;
      const t = time * 0.0014;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Subtle ambient wave target around home position
        const targetX = p.homeX + Math.sin(t + p.homeY * 0.012) * 1.3;
        const targetY = p.homeY + Math.cos(t + p.homeX * 0.012) * 1.3;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 28;
            const nx = dx / dist;
            const ny = dy / dist;
            p.vx += nx * force;
            p.vy += ny * force;
          }
        }

        // Spring pull back to exact home wave coordinate
        p.vx += (targetX - p.x) * spring;
        p.vy += (targetY - p.y) * spring;
        p.vx *= friction;
        p.vy *= friction;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = isLightRef.current
          ? `rgba(17, 19, 24, ${Math.min(0.45, p.alpha * 0.55)})`
          : `rgba(${p.r},${p.g},${p.b},${p.alpha})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      animId = requestAnimationFrame(render);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    img.onload = () => {
      buildParticles();
    };
    if (img.complete) {
      buildParticles();
    }

    window.addEventListener("resize", buildParticles);
    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", buildParticles);
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Interactive physics for the red dotted rectangle & handles around "THAT SCALES WITH YOU"
  useEffect(() => {
    const box = boxRef.current;
    const boxCanvas = boxCanvasRef.current;
    if (!box || !boxCanvas) return;

    const ctx = boxCanvas.getContext("2d");
    if (!ctx) return;

    interface BoxDot {
      homeX: number;
      homeY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      fixed: boolean;
      phase: number;
    }

    const PAD = 24;
    let dots: BoxDot[] = [];
    let animId = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const buildBoxDots = () => {
      const rect = box.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      const cw = w + PAD * 2;
      const ch = h + PAD * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      boxCanvas.width = cw * dpr;
      boxCanvas.height = ch * dpr;
      boxCanvas.style.width = `${cw}px`;
      boxCanvas.style.height = `${ch}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextDots: BoxDot[] = [];
      const step = 7;

      // Top & bottom edges (floating dotted string)
      for (let x = 0; x <= w; x += step) {
        nextDots.push({ homeX: PAD + x, homeY: PAD, x: PAD + x, y: PAD, vx: 0, vy: 0, size: 2.2, fixed: false, phase: x * 0.04 });
        nextDots.push({ homeX: PAD + x, homeY: PAD + h, x: PAD + x, y: PAD + h, vx: 0, vy: 0, size: 2.2, fixed: false, phase: x * 0.04 + 1.5 });
      }
      // Left & right edges (floating dotted string)
      for (let y = step; y < h; y += step) {
        nextDots.push({ homeX: PAD, homeY: PAD + y, x: PAD, y: PAD + y, vx: 0, vy: 0, size: 2.2, fixed: false, phase: y * 0.06 + 0.8 });
        nextDots.push({ homeX: PAD + w, homeY: PAD + y, x: PAD + w, y: PAD + y, vx: 0, vy: 0, size: 2.2, fixed: false, phase: y * 0.06 + 2.3 });
      }
      // 6 square anchor handles â€” pinned firmly to their locations
      const anchors = [
        [PAD, PAD],
        [PAD + w / 2, PAD],
        [PAD + w, PAD],
        [PAD, PAD + h],
        [PAD + w / 2, PAD + h],
        [PAD + w, PAD + h],
      ];
      for (const [ax, ay] of anchors) {
        nextDots.push({ homeX: ax, homeY: ay, x: ax, y: ay, vx: 0, vy: 0, size: 7.5, fixed: true, phase: 0 });
      }

      dots = nextDots;
    };

    const render = (now: number) => {
      const cw = boxCanvas.clientWidth;
      const ch = boxCanvas.clientHeight;
      ctx.clearRect(0, 0, cw, ch);

      const time = now * 0.0022;
      const radius = 64;
      const radiusSq = radius * radius;
      const spring = 0.12;
      const friction = 0.8;

      ctx.fillStyle = "#e22b35";
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (!d.fixed) {
          // Keep the dotted line perfectly straight until the user hovers over the box
          const floatX = mouse.active ? Math.cos(time * 0.9 + d.phase) * 1.4 : 0;
          const floatY = mouse.active ? Math.sin(time + d.phase) * 1.8 : 0;
          const targetX = d.homeX + floatX;
          const targetY = d.homeY + floatY;

          if (mouse.active) {
            const dx = d.x - mouse.x;
            const dy = d.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 18;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
            }
          }
          d.vx += (targetX - d.x) * spring;
          d.vy += (targetY - d.y) * spring;
          d.vx *= friction;
          d.vy *= friction;
          d.x += d.vx;
          d.y += d.vy;
        } else {
          // Big red anchor blocks stick strictly to their exact home coordinates
          d.x = d.homeX;
          d.y = d.homeY;
        }

        const half = d.size / 2;
        ctx.fillRect(d.x - half, d.y - half, d.size, d.size);
      }

      animId = requestAnimationFrame(render);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = box.getBoundingClientRect();
      mouse.x = e.clientX - rect.left + PAD;
      mouse.y = e.clientY - rect.top + PAD;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    buildBoxDots();
    window.addEventListener("resize", buildBoxDots);
    box.addEventListener("mousemove", handleMouseMove);
    box.addEventListener("mouseleave", handleMouseLeave);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", buildBoxDots);
      box.removeEventListener("mousemove", handleMouseMove);
      box.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative lg:sticky lg:top-0 z-0 w-full min-h-[640px] sm:min-h-[700px] lg:min-h-screen bg-[#000000] overflow-hidden flex flex-col"
    >
      {/* Subtle Base Image Underlay + Scrim */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none will-change-transform"
      >
        <img
          src="/images/assets/hero_bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-35 brightness-[0.75]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10, 14, 20, 0.42) 0%, rgba(7, 9, 13, 0.3) 50%, rgba(0, 0, 0, 0.85) 100%)",
          }}
        />
      </div>

      {/* Interactive Pixel-Sampled Particle Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      />

      {/* Center & Bottom Scrim for Razor-Sharp Headline & Card Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 760px 440px at 50% 48%, rgba(247, 246, 242, 0.82) 0%, rgba(247, 246, 242, 0.35) 60%, transparent 100%), linear-gradient(180deg, rgba(247, 246, 242, 0) 60%, #F7F6F2 100%)"
            : "radial-gradient(ellipse 760px 440px at 50% 48%, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.25) 60%, transparent 100%), linear-gradient(180deg, rgba(0, 0, 0, 0) 60%, rgba(0, 0, 0, 0.85) 100%)",
        }}
      />

      {/* Centered Headline, Subheadline & CTAs + Full-Bleed Bottom Live Stats & Partner Logos */}
      <div
        ref={contentRef}
        className="relative z-10 flex-1 w-full pt-24 pb-5 flex flex-col items-center justify-between gap-6 pointer-events-none will-change-transform"
      >
        <div aria-hidden="true" className="hidden lg:block h-2" />

        {/* Center Column: Headline, Subheadline & Brand CTAs */}
        <div className="editorial-container w-full flex flex-col items-center text-center">
          <div className="w-full max-w-[780px] flex flex-col items-center text-center">
          <h1
            className="text-[clamp(3rem,6.8vw,96px)] font-black uppercase leading-[0.96] tracking-[-0.03em] text-[#ffffff] flex flex-col items-center"
            style={{
              fontFamily:
                'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
            }}
          >
            <span>TECHNOLOGY</span>

            {/* Red Dotted Bounding Box around "THAT SCALES WITH YOU" â€” stationary box; red dots repel & spring like background dots on hover */}
            <span
              ref={boxRef}
              className="pointer-events-auto relative inline-flex items-center justify-center mt-3 px-6 py-2.5 select-none"
            >
              <canvas
                ref={boxCanvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -left-6"
              />

              <span className="relative z-10 text-[#ffffff] text-[clamp(1.4rem,3.1vw,44px)] font-extrabold uppercase tracking-[0.02em] leading-[1.05] sm:whitespace-nowrap">
                THAT SCALES WITH YOU
              </span>
            </span>
          </h1>

          <div className="mt-7 sm:mt-8 pt-5 border-t border-white/10 max-w-[580px] mx-auto">
            <p className="text-[14px] sm:text-[16px] font-normal leading-[1.65] text-[#E5E7EB]">
              MST is the enterprise-ready blockchain for payments, tokenization,
              identity, and real-world systems. EVM-compatible, fast, and
              affordable at any volume.
            </p>
          </div>

          <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-4">
            <BrandButton href="/enterprise#contact" tone="dark" size="lg">
              Talk to Our Team
            </BrandButton>
            <BrandButton href="/developerhub" tone="light" size="lg">
              Start Building
            </BrandButton>
          </div>
        </div>
        </div>

        {/* Bottom Hero Bar: Full-Width Architectural Live Telemetry + Infinite Partner Logos */}
        <div className="pointer-events-auto w-full flex flex-col gap-3">
          <a
            href="https://mstscan.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View live MST Chain network stats on MST Scan"
            className={`group/stats relative w-full border-y backdrop-blur-[2px] transition-colors duration-300 ${
              isLight
                ? "border-black/10 bg-gradient-to-b from-black/[0.03] to-transparent hover:border-black/20 hover:from-black/[0.05]"
                : "border-white/12 bg-gradient-to-b from-white/[0.035] to-transparent hover:border-white/25 hover:from-white/[0.055]"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_auto] items-stretch divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {/* Left: Network Status & Brand */}
              <div className="flex items-center justify-between lg:justify-start gap-3 px-6 py-3 lg:px-10">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]" />
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-white">
                    LIVE NETWORK STATS
                  </span>
                </div>
              </div>

              {/* Center: 4 Architectural Telemetry Cells */}
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-white/10">
                <div className="flex flex-col justify-center px-4 py-2.5 lg:px-6">
                  <span className="text-[10px] font-medium tracking-[0.04em] text-white/45">
                    Throughput
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-white">
                      {liveTps.toLocaleString("en-US")}
                    </span>
                    <span className="text-[11px] font-mono text-white/45">
                      TPS
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center px-4 py-2.5 lg:px-6">
                  <span className="text-[10px] font-medium tracking-[0.04em] text-white/45">
                    Latest Block
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-white">
                      #{liveBlock.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center px-4 py-2.5 lg:px-6">
                  <span className="text-[10px] font-medium tracking-[0.04em] text-white/45">
                    Block Finality
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-white">
                      3.0s
                    </span>
                    <span className="text-[11px] font-mono text-[#e22b35]">
                      PoSA
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center px-4 py-2.5 lg:px-6">
                  <span className="text-[10px] font-medium tracking-[0.04em] text-white/45">
                    Avg Tx Fee
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-white">
                      ~0.001
                    </span>
                    <span className="text-[11px] font-mono text-white/45">
                      MSTC
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Explorer Action */}
              <div className="flex items-center justify-end px-6 py-2.5 lg:px-10">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-200 group-hover/stats:border-[#e22b35] group-hover/stats:bg-[#e22b35] group-hover/stats:text-white ${
                    isLight
                      ? "border-black/15 bg-black/[0.04] text-[#111318]"
                      : "border-white/15 bg-white/[0.04] text-white/85"
                  }`}
                >
                  <span>mstscan.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/stats:translate-x-0.5 group-hover/stats:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </a>

          {/* Infinite Partner Logos Strip at End of Hero */}
          <div
            className="w-full overflow-hidden pt-2"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            <div className="hero-partner-marquee flex w-max items-center gap-10 sm:gap-14 py-1">
              {[...HERO_PARTNER_LOGOS, ...HERO_PARTNER_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="flex items-center gap-2.5 shrink-0 select-none opacity-100 transition-opacity"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className={`h-5 w-5 object-contain brightness-0 ${
                      isLight
                        ? "opacity-80"
                        : "invert drop-shadow-[0_0_8px_rgba(255,255,255,0.28)]"
                    }`}
                  />
                  <span
                    className={`text-[13px] font-semibold tracking-[-0.01em] ${
                      isLight ? "text-[#111318]" : "text-[#FFFFFF]"
                    }`}
                  >
                    {logo.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <style jsx>{`
            @keyframes heroPartnerMarquee {
              0% {
                transform: translate3d(0, 0, 0);
              }
              100% {
                transform: translate3d(-50%, 0, 0);
              }
            }
            .hero-partner-marquee {
              animation: heroPartnerMarquee 22s linear infinite;
              will-change: transform;
            }
            .hero-partner-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>

        {/* Right-Edge Docked "LATEST FROM MST" Pull-Tab + Slide-Out Update Card */}
        <aside
          aria-label="Latest Ecosystem Update"
          className="theme-keep-dark pointer-events-auto group/update fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex items-center"
        >
          {/* Vertical Pull-Tab (Always Visible on Right Edge) */}
          <div className="relative flex flex-col items-center justify-between py-4 px-2.5 h-[196px] rounded-l-[14px] bg-[#141518]/95 backdrop-blur-md border border-r-0 border-white/15 border-l-[3px] border-l-[#e22b35] shadow-[0_12px_36px_rgba(0,0,0,0.65)] cursor-pointer transition-transform duration-300 group-hover/update:translate-x-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e22b35] shadow-[0_0_10px_rgba(226,43,53,0.9)]" />
            <span
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4D4D8] whitespace-nowrap"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              LATEST FROM MST
            </span>
            <span className="w-6 h-6 rounded-full bg-[#27272A] text-[10px] font-bold text-[#ffffff] flex items-center justify-center">
              01
            </span>
          </div>

          {/* Slide-Out Update Card on Hover */}
          <div className="w-0 overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/update:w-[290px]">
            <Link
              href="/news"
              className="block w-[290px] overflow-hidden rounded-l-[14px] bg-[#141518]/95 backdrop-blur-xl border border-r-0 border-white/15 text-left shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
            >
              <div className="h-[116px] w-full overflow-hidden bg-[#1D1F24]">
                <img
                  src="/images/section-enterprise.jpg"
                  alt="Enterprise RWA & Payments on MST"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#9CA3AF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e22b35]" />
                  <span>Dec 2026</span>
                </div>

                <h3 className="mt-2 text-[15px] font-bold leading-[1.3] tracking-[-0.01em] text-[#ffffff]">
                  Enterprise RWA &amp; Payments on MST
                </h3>

                <p className="mt-1.5 text-[12px] leading-[1.5] text-[#9CA3AF]">
                  Institutional asset settlement at 4,000+ TPS with
                  deterministic PoSA finality.
                </p>
              </div>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
