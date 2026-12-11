"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

const TOTAL_GLOBE_FRAMES = 240;
const GLOBE_FRAME_BASE =
  "/images/assets/Website%20Globe%20Image/dynamic-view-of-earth-from-space-with-moving-cloud-2026-10-03-16-53-34-utc";

function getGlobeFrameUrl(index: number) {
  return `${GLOBE_FRAME_BASE}${String(index).padStart(3, "0")}.jpg`;
}

export function ResourceHubSection() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(false);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload & loop the 240 ordered Earth globe frames smoothly at 30fps on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frames: HTMLImageElement[] = new Array(TOTAL_GLOBE_FRAMES);
    let currentFrame = 0;
    let lastDrawTime = 0;
    let animId = 0;
    let disposed = false;

    const drawCover = (img: HTMLImageElement) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h || !img.naturalWidth || !img.naturalHeight) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = w / h;

      let drawW = w;
      let drawH = h;
      let offsetX = 0;
      let offsetY = 0;

      if (boxAspect > imgAspect) {
        drawW = w;
        drawH = w / imgAspect;
        offsetY = (h - drawH) * 0.45;
      } else {
        drawH = h;
        drawW = h * imgAspect;
        offsetX = (w - drawW) * 0.5;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    // Load frame 0 immediately so canvas is populated right away
    const first = new Image();
    first.src = getGlobeFrameUrl(0);
    first.onload = () => {
      if (!disposed) drawCover(first);
    };
    frames[0] = first;

    // Preload remaining frames in sequence
    for (let i = 1; i < TOTAL_GLOBE_FRAMES; i++) {
      const img = new Image();
      img.src = getGlobeFrameUrl(i);
      frames[i] = img;
    }

    const tick = (now: number) => {
      if (disposed) return;

      if (isVisibleRef.current && now - lastDrawTime >= 33) {
        const nextIdx = (currentFrame + 1) % TOTAL_GLOBE_FRAMES;
        const nextImg = frames[nextIdx];
        if (nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
          currentFrame = nextIdx;
          drawCover(nextImg);
          lastDrawTime = now;
        } else {
          const curImg = frames[currentFrame];
          if (curImg && curImg.complete && curImg.naturalWidth > 0) {
            drawCover(curImg);
          }
        }
      }

      animId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      const img = frames[currentFrame];
      if (img && img.complete && img.naturalWidth > 0) drawCover(img);
    };

    window.addEventListener("resize", onResize);
    animId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="MST Resource Hub"
      className="relative z-[35] w-full bg-[#000000] pt-24 pb-14 lg:pt-28 lg:pb-16 overflow-x-clip"
    >
      {/* Feathered Top Curtain Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-24 h-24 z-10"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
            : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />
      <div className="editorial-container">
        <div className="theme-keep-dark relative rounded-[24px] border border-white/15 bg-[#05070B] h-[340px] sm:h-[380px] lg:h-[410px] overflow-visible flex items-center justify-center shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
          {/* Subtle Atmospheric Blue Spill Extending Slightly Outside the Box */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -bottom-10 top-6 rounded-[36px] opacity-65 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse 68% 60% at 50% 85%, rgba(56, 130, 246, 0.34) 0%, transparent 72%)",
            }}
          />

          {/* Cropped Globe Video Layer (Globe Rises & Extends Beyond Lower Edge) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 rounded-[24px] overflow-hidden"
          >
            <div
              className="absolute -inset-x-10 -bottom-24 top-0"
              style={{
                maskImage:
                  "radial-gradient(ellipse 90% 88% at 50% 62%, #000000 56%, rgba(0, 0, 0, 0.5) 82%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 90% 88% at 50% 62%, #000000 56%, rgba(0, 0, 0, 0.5) 82%, transparent 100%)",
              }}
            >
              <img
                src="/images/assets/globe_bg.png"
                alt=""
                className="w-full h-full object-cover object-center scale-110 translate-y-6 opacity-65 brightness-75"
              />
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full block scale-110 translate-y-6 opacity-65 brightness-75 contrast-105"
              />
            </div>

            {/* Soft Edge & Contrast Vignette */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 62% at 50% 48%, rgba(0, 0, 0, 0.56) 0%, rgba(0, 0, 0, 0.34) 64%, rgba(0, 0, 0, 0.48) 100%), linear-gradient(180deg, #000000 0%, transparent 18%, transparent 82%, #000000 100%)",
              }}
            />
          </div>

          {/* Centered Headline (Fast Left-to-Right Fade Sweep) + Brand CTA */}
          <div className="relative z-20 px-6 sm:px-10 py-10 flex flex-col items-center text-center">
            <h2
              className="text-[26px] sm:text-[36px] lg:text-[46px] font-black uppercase leading-[1.06] tracking-[-0.025em] max-w-4xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              <span
                className="block text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  clipPath: inView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-16px)",
                }}
              >
                EVERYTHING YOU NEED TO
              </span>
              <span
                className="block text-[#ffffff] transition-[clip-path,opacity,transform] duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  clipPath: inView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-16px)",
                }}
              >
                KNOW ABOUT BUSINESSES
              </span>
              <span
                className="block text-[#e22b35] transition-[clip-path,opacity,transform] duration-500 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  clipPath: inView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-16px)",
                }}
              >
                BUILDING ON MST CHAIN
              </span>
            </h2>

            <div
              className={`mt-7 transition-all duration-500 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <BrandButton href="/developerhub" tone="light" size="default">
                Visit Build MST
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
