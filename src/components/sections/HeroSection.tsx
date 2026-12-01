"use client";

import React, { useEffect, useRef } from "react";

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

          const inLogoZone = x < 280 && y < 135;
          const inHeadlineZone = x > width - 660 && y > height - 340;

          if (lum > 14) {
            if (inLogoZone && Math.random() > 0.18) continue;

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
              size: inLogoZone ? 1.0 : 1.05 + (lum / 255) * 1.45,
              r: Math.min(255, Math.round(r * 1.15)),
              g: Math.min(255, Math.round(g * 1.15)),
              b: Math.min(255, Math.round(b * 1.15)),
              alpha: inLogoZone ? baseAlpha * 0.22 : baseAlpha,
            });
          } else if (row % 2 === 0 && col % 2 === 0 && !inLogoZone) {
            // Ordered staggered dot-matrix pattern in vacant dark areas
            const isCrimsonAccent = (row + col) % 14 === 0;
            const zoneFade = inHeadlineZone ? 0.45 : 1;

            nextParticles.push({
              homeX: x,
              homeY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              size: isCrimsonAccent ? 1.6 : 1.15,
              r: isCrimsonAccent ? 226 : 148,
              g: isCrimsonAccent ? 43 : 163,
              b: isCrimsonAccent ? 53 : 184,
              alpha: (isCrimsonAccent ? 0.55 : 0.22) * zoneFade,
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

  return (
    <section
      ref={sectionRef}
      className="relative lg:sticky lg:top-0 z-0 w-full min-h-[620px] sm:min-h-[680px] lg:min-h-screen bg-[#000000] overflow-hidden flex flex-col justify-end"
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
              "radial-gradient(ellipse 320px 160px at 110px 55px, rgba(0, 0, 0, 0.72) 0%, transparent 100%), linear-gradient(180deg, rgba(10, 14, 20, 0.48) 0%, rgba(7, 9, 13, 0.35) 50%, rgba(0, 0, 0, 0.85) 100%)",
          }}
        />
      </div>

      {/* Interactive Pixel-Sampled Particle Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      />

      {/* Bottom Scrim for Razor-Sharp Headline Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.78) 100%)",
        }}
      />

      {/* Extreme Bottom-Right Anchored Headline & Subcopy */}
      <div
        ref={contentRef}
        className="relative z-10 w-full px-6 sm:px-10 lg:px-12 pb-10 sm:pb-12 lg:pb-14 pt-40 flex justify-end pointer-events-none will-change-transform"
      >
        <div className="w-full max-w-[680px]">
          <h1
            className="text-[clamp(3.25rem,7.8vw,110px)] font-black leading-[0.95] tracking-[-0.03em] text-[#ffffff]"
            style={{
              fontFamily:
                'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
            }}
          >
            Scalable
            <br />
            Technology<span className="text-[#e22b35]">.</span>
          </h1>

          <p className="mt-5 text-[11px] sm:text-[13px] font-medium uppercase tracking-[0.04em] leading-[1.6] text-[#E5E7EB] max-w-[540px]">
            MST is the enterprise-ready blockchain for payments, tokenization,
            identity, and real-world systems. EVM-compatible, fast, and
            affordable at any volume.
          </p>
        </div>
      </div>
    </section>
  );
}
