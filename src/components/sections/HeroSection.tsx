"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { BrandButton } from "@/components/ui/Button";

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
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLSpanElement>(null);
  const boxCanvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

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
            x < width * 0.62 && y > height * 0.18 && y < height * 0.8;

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

        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.alpha})`;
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

      // Top & bottom edges
      for (let x = 0; x <= w; x += step) {
        nextDots.push({ homeX: PAD + x, homeY: PAD, x: PAD + x, y: PAD, vx: 0, vy: 0, size: 2.2 });
        nextDots.push({ homeX: PAD + x, homeY: PAD + h, x: PAD + x, y: PAD + h, vx: 0, vy: 0, size: 2.2 });
      }
      // Left & right edges
      for (let y = step; y < h; y += step) {
        nextDots.push({ homeX: PAD, homeY: PAD + y, x: PAD, y: PAD + y, vx: 0, vy: 0, size: 2.2 });
        nextDots.push({ homeX: PAD + w, homeY: PAD + y, x: PAD + w, y: PAD + y, vx: 0, vy: 0, size: 2.2 });
      }
      // 6 square anchor handles
      const anchors = [
        [PAD, PAD],
        [PAD + w / 2, PAD],
        [PAD + w, PAD],
        [PAD, PAD + h],
        [PAD + w / 2, PAD + h],
        [PAD + w, PAD + h],
      ];
      for (const [ax, ay] of anchors) {
        nextDots.push({ homeX: ax, homeY: ay, x: ax, y: ay, vx: 0, vy: 0, size: 7.5 });
      }

      dots = nextDots;
    };

    const render = () => {
      const cw = boxCanvas.clientWidth;
      const ch = boxCanvas.clientHeight;
      ctx.clearRect(0, 0, cw, ch);

      const radius = 64;
      const radiusSq = radius * radius;
      const spring = 0.12;
      const friction = 0.8;

      ctx.fillStyle = "#e22b35";
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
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
        d.vx += (d.homeX - d.x) * spring;
        d.vy += (d.homeY - d.y) * spring;
        d.vx *= friction;
        d.vy *= friction;
        d.x += d.vx;
        d.y += d.vy;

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

      {/* Left & Bottom Scrim for Razor-Sharp Headline & Card Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 760px 480px at 26% 52%, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.28) 60%, transparent 100%), linear-gradient(180deg, rgba(0, 0, 0, 0) 60%, rgba(0, 0, 0, 0.85) 100%)",
        }}
      />

      {/* Left-Aligned Top Headline/Subheading + Bottom CTAs & Bottom-Right Updates Card */}
      <div
        ref={contentRef}
        className="relative z-10 flex-1 w-full editorial-container pt-32 sm:pt-36 lg:pt-44 pb-10 sm:pb-12 lg:pb-14 flex flex-col lg:flex-row lg:items-stretch lg:justify-between gap-10 pointer-events-none will-change-transform"
      >
        {/* Left Column: Top Headline & Subheadline, Bottom Brand CTAs */}
        <div className="w-full lg:max-w-[780px] flex flex-col justify-between items-start text-left gap-10">
          <div className="flex flex-col items-start">
            <h1
              className="text-[clamp(3rem,6.8vw,96px)] font-black uppercase leading-[0.96] tracking-[-0.03em] text-[#ffffff] flex flex-col items-start"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              <span>TECHNOLOGY</span>

              {/* Red Dotted Bounding Box around "THAT SCALES WITH YOU" — stationary box; red dots repel & spring like background dots on hover */}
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

            <div className="mt-9 sm:mt-11 pt-6 border-t border-white/10 max-w-[540px]">
              <p className="text-[14px] sm:text-[16px] font-normal leading-[1.65] text-[#E5E7EB]">
                MST is the enterprise-ready blockchain for payments,
                tokenization, identity, and real-world systems. EVM-compatible,
                fast, and affordable at any volume.
              </p>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-4">
            <BrandButton href="/enterprise#contact" tone="dark" size="lg">
              Talk to Our Team
            </BrandButton>
            <BrandButton href="/developers" tone="light" size="lg">
              Start Building
            </BrandButton>
          </div>
        </div>

        {/* Right Column: Clean Minimal Update Card (Image + Date + Bold Headline + Small Desc) */}
        <aside
          aria-label="Latest Ecosystem Update"
          className="pointer-events-auto lg:self-end w-full max-w-[300px] lg:w-[290px] shrink-0"
        >
          <Link
            href="/news"
            className="group block overflow-hidden rounded-[12px] bg-[#141518]/90 hover:bg-[#1A1C21]/95 backdrop-blur-md border border-white/10 hover:border-[#e22b35]/60 text-left transition-all duration-300"
          >
            <div className="h-[112px] w-full overflow-hidden bg-[#1D1F24]">
              <img
                src="/images/section-enterprise.jpg"
                alt="Enterprise RWA & Payments on MST"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-4">
              <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#9CA3AF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e22b35]" />
                <span>Dec 2026</span>
              </div>

              <h3 className="mt-2 text-[15px] font-bold leading-[1.3] tracking-[-0.01em] text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                Enterprise RWA &amp; Payments on MST
              </h3>

              <p className="mt-1.5 text-[12px] leading-[1.5] text-[#9CA3AF]">
                Institutional asset settlement at 4,000+ TPS with deterministic
                PoSA finality.
              </p>
            </div>
          </Link>
        </aside>
      </div>
    </section>
  );
}
