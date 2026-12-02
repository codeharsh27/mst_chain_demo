"use client";

import React, { useEffect, useRef } from "react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

export function ClosingCtaSection() {
  const { isLight } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);
  const pixelCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const canvas = pixelCanvasRef.current;
    if (!card || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    interface PixelCell {
      homeX: number;
      homeY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseAlpha: number;
      size: number;
    }

    let cells: PixelCell[] = [];
    let animId = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = 22;
      const cols = Math.ceil(w / step);
      const rows = Math.ceil(h / step);
      const next: PixelCell[] = [];

      const hash = (c: number, r: number) => {
        const x = Math.sin(c * 127.1 + r * 311.7) * 43758.5453123;
        return x - Math.floor(x);
      };

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const normX = cols > 1 ? c / (cols - 1) : 1;
          const normY = rows > 1 ? r / (rows - 1) : 0.5;

          // Organic inlet/bay curve like the reference pixel mosaic (denser top-right & bottom-right)
          const bayIndent =
            Math.exp(-Math.pow((normY - 0.52) / 0.26, 2)) * 0.24;
          const edgeThreshold = 0.36 + bayIndent;
          const rnd = hash(c, r);

          // Stray isolated pixel blocks on the left, dense mosaic with organic cutouts on the right
          const inMainCluster = normX > edgeThreshold && rnd > 0.28;
          const inTransition =
            normX > edgeThreshold - 0.16 &&
            normX <= edgeThreshold &&
            rnd > 0.72;
          const isStrayBlock =
            normX > 0.14 && normX <= edgeThreshold - 0.16 && rnd > 0.965;

          if (!inMainCluster && !inTransition && !isStrayBlock) continue;

          const baseAlpha =
            normX > 0.75
              ? 0.22 + rnd * 0.14
              : 0.16 + rnd * 0.16;

          const px = c * step;
          const py = r * step;
          next.push({
            homeX: px,
            homeY: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
            baseAlpha,
            size: step,
          });
        }
      }

      cells = next;
    };

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const radius = 120;
      const radiusSq = radius * radius;
      const spring = 0.11;
      const friction = 0.8;

      for (let i = 0; i < cells.length; i++) {
        const p = cells[i];
        let boostAlpha = 0;

        if (mouse.active) {
          const dx = p.x + p.size / 2 - mouse.x;
          const dy = p.y + p.size / 2 - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / radius;
            const force = t * 9;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            boostAlpha = t * 0.55;
          }
        }

        p.vx += (p.homeX - p.x) * spring;
        p.vy += (p.homeY - p.y) * spring;
        p.vx *= friction;
        p.vy *= friction;
        p.x += p.vx;
        p.y += p.vy;

        const alpha = Math.min(0.92, p.baseAlpha + boostAlpha);

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }

      animId = requestAnimationFrame(render);
    };

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleLeave = () => {
      mouse.active = false;
    };

    buildGrid();
    window.addEventListener("resize", buildGrid);
    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", buildGrid);
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section
      aria-label="Final Call to Action"
      className="relative z-50 w-full bg-[#000000] pt-16 pb-14 overflow-x-clip"
    >
      {/* Ambient Crimson Halo & Micro-Dot Matrix Behind CTA Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 68% at 50% 55%, rgba(226, 43, 53, 0.28) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.65] bg-micro-dots"
        style={{
          maskImage:
            "linear-gradient(180deg, transparent 0%, black 25%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, black 25%, black 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay bg-film-grain"
      />
      {/* Feathered Top Curtain Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-24 h-24"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
            : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />
      <div className="editorial-container">
        <div
          ref={cardRef}
          className="theme-keep-dark relative rounded-[16px] border border-white/20 backdrop-blur-xl overflow-hidden p-10 sm:p-14 lg:p-16"
          style={{
            background:
              "linear-gradient(135deg, #E22B35 0%, #B8141E 50%, #7A0810 100%)",
          }}
        >
          {/* Right-Side Interactive Hover Pixel Wave (Mid to Right Edge) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden lg:block absolute inset-y-0 right-0 w-[54%] overflow-hidden"
          >
            <canvas ref={pixelCanvasRef} className="w-full h-full block" />
          </div>

          {/* Left Content */}
          <div className="relative z-10 max-w-[540px] flex flex-col gap-5">
            <h2 className="text-[36px] sm:text-[46px] lg:text-[54px] font-bold uppercase leading-[1.06] tracking-[-0.025em]">
              <span className="block text-[#ffffff]">Ready to build</span>
              <span className="block text-white/75 font-medium">
                what&apos;s next?
              </span>
            </h2>

            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-white/85 max-w-[440px]">
              Tell us what you want to run on MST, and our team will show you
              how. EVM-compatible, fast finality, and predictable fees.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <BrandButton href="/developers" tone="light" size="default">
                Start Building
              </BrandButton>
              <BrandButton href="/enterprise#contact" tone="dark" size="default">
                Talk to Our Team
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
