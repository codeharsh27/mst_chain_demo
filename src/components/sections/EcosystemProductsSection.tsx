"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

const ECOSYSTEM_PRODUCTS = [
  {
    name: "BridgeKey",
    tag: "Wallet",
    image: "/images/section-developers.jpg",
    description:
      "A secure multi-chain wallet for transactions, cross-chain transfers, and advanced security.",
    href: "/developerhub",
  },
  {
    name: "MST Buddy",
    tag: "24/7 AI",
    image: "/images/section-developers.jpg",
    description:
      "An AI assistant that explains, guides, and supports you across the MST ecosystem, 24/7.",
    href: "/developerhub",
  },
  {
    name: "ChainPay",
    tag: "Payments",
    image: "/images/section-developers.jpg",
    description:
      "A crypto payment gateway with ultra-low fees, easy integration, and developer support.",
    href: "/enterprise",
  },
  {
    name: "ProofEasy",
    tag: "Credentials",
    image: "/images/section-developers.jpg",
    description:
      "Tamper-proof, instantly verifiable documents and credentials.",
    href: "/enterprise",
  },
  {
    name: "Masterstroke Academy",
    tag: "Education",
    image: "/images/section-developers.jpg",
    description:
      "Hands-on Web3 training, real projects, and learning paths.",
    href: "/about",
  },
];

export function EcosystemProductsSection() {
  const { isLight } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let target = 0;
    let current = 0;

    const readTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      target = scrolled / totalScrollable;
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) > 0.0005) {
        current += diff * 0.28;
        setProgress(current);
        rafId = requestAnimationFrame(tick);
      } else if (current !== target) {
        current = target;
        setProgress(current);
        rafId = 0;
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      readTarget();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    readTarget();
    current = target;
    setProgress(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Fast snap expansion & card spread as user scrolls
  const expandT = Math.min(1, progress / 0.35);
  const spreadT = Math.min(1, progress / 0.65);

  return (
    <section
      ref={sectionRef}
      aria-label="Ecosystem Products"
      className="relative z-[25] w-full bg-[#000000] lg:h-[165vh]"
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

      {/* Sticky Full-Screen Expansion Stage */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex items-center justify-center py-16 lg:py-0 overflow-hidden">
        {/* Expanding Gradient Container (Natural auto-height on mobile/tablet -> Full Viewport on desktop) */}
        <div
          className={`relative flex flex-col items-center justify-center gap-8 lg:gap-10 overflow-hidden px-5 sm:px-6 py-10 lg:py-12 will-change-[width,height,border-radius] ${
            isDesktop
              ? ""
              : isLight
                ? "w-[calc(100%-24px)] sm:w-[calc(100%-48px)] rounded-[24px] border border-black/10"
                : "w-[calc(100%-24px)] sm:w-[calc(100%-48px)] rounded-[24px] border border-white/15"
          }`}
          style={{
            ...(isDesktop
              ? {
                  width: `${84 + expandT * 16}%`,
                  maxWidth:
                    expandT > 0.97 ? "100%" : `${1120 + expandT * 400}px`,
                  minHeight: "640px",
                  height: expandT > 0.97 ? "100%" : `${84 + expandT * 16}vh`,
                  borderRadius: `${Math.round(28 * (1 - expandT))}px`,
                  border: isLight
                    ? `1px solid rgba(17, 19, 24, ${0.1 * (1 - expandT)})`
                    : `1px solid rgba(255, 255, 255, ${0.14 * (1 - expandT)})`,
                }
              : {}),
            background: isLight
              ? "radial-gradient(ellipse 78% 68% at 50% 92%, rgba(226, 43, 53, 0.14) 0%, rgba(255, 255, 255, 0.95) 55%, #F7F6F2 100%)"
              : "radial-gradient(ellipse 78% 68% at 50% 92%, rgba(226, 43, 53, 0.44) 0%, rgba(126, 14, 22, 0.28) 42%, #0A0B0E 88%, #000000 100%)",
          }}
        >
          {/* Subtle Micro-Dot Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35] bg-micro-dots"
          />

          {/* Centered Section Header — Always Clear Above Card Stage */}
          <div className="relative z-20 shrink-0 text-center max-w-2xl mx-auto">
            <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.08] tracking-[-0.025em] text-[#ffffff]">
              Ecosystem <span className="text-[#e22b35]">products</span>
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-[17px] lg:text-[18px] font-normal leading-[1.5] text-[#9AA3A6]">
              Everything you need, already built
            </p>
          </div>

          {/* Desktop: 5 Stacked-to-Spread Cards With Top Images */}
          <div className="relative z-10 hidden lg:flex items-center justify-center w-full h-[365px] shrink-0">
            {ECOSYSTEM_PRODUCTS.map((product, idx) => {
              const offset = idx - 2; // -2, -1, 0, +1, +2
              const absOffset = Math.abs(offset);

              const translateX = offset * spreadT * 268;
              const translateY = absOffset * 8 * (1 - spreadT);
              const rotate = offset * 3 * (1 - spreadT);
              const scale = 1 - absOffset * 0.05 * (1 - spreadT);
              const zIndex = 20 - absOffset;
              const cardOpacity =
                absOffset === 0
                  ? 1
                  : Math.min(
                      1,
                      0.35 + spreadT * 0.65 + (absOffset === 1 ? 0.2 : 0)
                    );

              return (
                <div
                  key={product.name}
                  className={`absolute w-[248px] h-[355px] rounded-[18px] bg-[#ffffff] text-[#131314] border overflow-hidden flex flex-col justify-between will-change-transform ${
                    isLight
                      ? "border-black/10 shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
                      : "border-white/80 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  }`}
                  style={{
                    zIndex,
                    opacity: cardOpacity,
                    transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                  }}
                >
                  {/* Top Image Banner */}
                  <div className="theme-keep-dark relative h-[120px] w-full shrink-0 overflow-hidden bg-[#131417]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                    />
                    <span className="theme-keep-dark absolute top-3 right-3 rounded-full bg-[#131314]/80 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#ffffff]">
                      {product.tag}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-[18px] font-bold leading-[1.2] tracking-[-0.02em] text-[#131314]">
                        {product.name}
                      </h3>
                      <p className="text-[12.5px] leading-[1.5] text-[#4B5563]">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      <BrandButton
                        href={product.href}
                        tone="light"
                        size="compact"
                        className="w-full"
                      >
                        Learn more
                      </BrandButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Fallback: Clean Responsive Grid With Top Images */}
          <div className="relative z-10 grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {ECOSYSTEM_PRODUCTS.map((product) => (
              <div
                key={product.name}
                className="rounded-[16px] bg-[#ffffff] text-[#131314] overflow-hidden flex flex-col justify-between shadow-lg"
              >
                <div className="relative h-[120px] w-full overflow-hidden bg-[#131417]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-[#131314]/80 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#ffffff]">
                    {product.tag}
                  </span>
                </div>

                <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-[18px] font-bold text-[#131314]">
                      {product.name}
                    </h3>
                    <p className="text-[13px] leading-[1.5] text-[#4B5563]">
                      {product.description}
                    </p>
                  </div>

                  <BrandButton
                    href={product.href}
                    tone="light"
                    size="compact"
                    className="w-full"
                  >
                    Learn more
                  </BrandButton>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Bottom Seamless Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
              : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          }}
        />
      </div>
    </section>
  );
}
