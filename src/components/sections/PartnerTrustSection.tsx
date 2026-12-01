"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const TRUST_PILLARS = [
  { label: "24/7 Mainnet Support", href: "/enterprise#contact" },
  { label: "Enterprise RWA", href: "/enterprise" },
  { label: "Fractional Validator", href: "/validators" },
  { label: "Low Predictable Gas", href: "/developers" },
];

const METRICS = [
  { value: "4,000+", label: "TPS Throughput", accent: false },
  { value: "100%", label: "EVM Compatible", accent: false },
  { value: "< 2s", label: "QR Verification", accent: true },
];

const OUTER_ARC_LOGOS = [
  { angle: -65, name: "Ethereum EVM", src: "/logos/ethereum-dark.svg" },
  { angle: 0, name: "Chainlink", src: "/logos/chainlink-dark.svg" },
  { angle: 65, name: "WebAssembly", src: "/logos/webassembly-dark.svg" },
  { angle: 135, name: "Cloudflare", src: "/logos/cloudflare-dark.svg" },
  { angle: 215, name: "GitHub", src: "/logos/github-dark.svg" },
];

const MIDDLE_ARC_LOGOS = [
  { angle: -52, name: "Solidity", src: "/logos/solidity-dark.svg" },
  { angle: 20, name: "IPFS", src: "/logos/ipfs-dark.svg" },
  { angle: 110, name: "Docker", src: "/logos/docker-dark.svg" },
  { angle: 210, name: "Rust", src: "/logos/rust-dark.svg" },
];

const LINE_1 = "Trusted Infrastructure";
const LINE_2 = "Enterprise & Partners";
const TOTAL_HEADLINE_CHARS = LINE_1.length + LINE_2.length;

export function PartnerTrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [metricIndex, setMetricIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Typewriter "speaking to the user" in Stage 1
  useEffect(() => {
    if (!inView || typedCount >= TOTAL_HEADLINE_CHARS) return;
    const timer = setTimeout(() => {
      setTypedCount((c) => Math.min(TOTAL_HEADLINE_CHARS, c + 1));
    }, 32);
    return () => clearTimeout(timer);
  }, [inView, typedCount]);

  // Stage 1 -> Stage 2 smooth glide after typing finishes + brief reading beat
  useEffect(() => {
    if (!inView || revealed || typedCount < TOTAL_HEADLINE_CHARS) return;
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 750);
    return () => clearTimeout(timer);
  }, [inView, revealed, typedCount]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      const timeout = setTimeout(() => {
        setMetricIndex((prev) => (prev + 1) % METRICS.length);
        setVisible(true);
      }, 350);
      return () => clearTimeout(timeout);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const currentMetric = METRICS[metricIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="Trusted Ecosystem & Partners"
      className="relative lg:sticky lg:top-0 z-10 w-full bg-[#000000] py-16 lg:py-0 lg:min-h-screen flex items-center justify-center overflow-visible"
    >
      {/* Feathered Top Curtain Edge for Smooth Video-Like Overlap Over Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-24 h-24"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />
      {/* Diagonal Corner Red-to-Black Glow Flowing Continuously Into Next Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 960px 620px at 0% 100%, rgba(226, 43, 53, 0.36) 0%, rgba(145, 16, 24, 0.28) 28%, rgba(65, 6, 10, 0.16) 52%, rgba(0, 0, 0, 0.92) 78%, #000000 100%)",
        }}
      />

      {/* Extended Faint Orbital Radar Hairlines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none absolute inset-0 w-full h-full opacity-[0.22]"
      >
        <circle cx="720" cy="540" r="460" stroke="#FFFFFF" strokeWidth="1.25" strokeDasharray="3 8" />
        <circle cx="720" cy="540" r="590" stroke="#FFFFFF" strokeWidth="1.25" />
        <circle cx="720" cy="540" r="720" stroke="#E22B35" strokeWidth="1.25" strokeDasharray="2 10" />
      </svg>

      {/* Film-Grain Noise Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay bg-film-grain"
      />

      <div className="relative z-10 editorial-container flex flex-col items-center w-full">
        <div className="relative w-full max-w-[920px] flex flex-col items-center">
          {/* Concentric White Arcs Visual Stage (Smoothly Revealed in Stage 2) */}
          <div
            aria-hidden="true"
            className={`hidden md:block relative w-[920px] h-[410px] overflow-hidden pointer-events-none select-none transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-6"
            }`}
          >
            {/* Concentric White SVG Arcs (Center at 460, 410; Radii 345, 245, 155) */}
            <svg
              viewBox="0 0 920 410"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <path
                d="M 115 410 A 345 345 0 0 1 805 410"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <path
                d="M 215 410 A 245 245 0 0 1 705 410"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <path
                d="M 305 410 A 155 155 0 0 1 615 410"
                stroke="#D4D4D8"
                strokeWidth="1.5"
              />
            </svg>

            {/* Outer Arc Orbiting Light Circular Medallions (R = 345px, CW) */}
            <div
              className="absolute left-1/2 bottom-0 w-0 h-0"
              style={{ animation: "orbit-cw 52s linear infinite" }}
            >
              {OUTER_ARC_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="absolute left-0 top-0"
                  style={{
                    transform: `rotate(${logo.angle}deg) translateY(-345px) rotate(${-logo.angle}deg)`,
                  }}
                >
                  <div
                    className="-translate-x-1/2 -translate-y-1/2"
                    style={{ animation: "orbit-ccw 52s linear infinite" }}
                  >
                    <div
                      title={logo.name}
                      className="w-16 h-16 rounded-full bg-[#F3F4F6] p-3.5 flex items-center justify-center overflow-hidden shadow-sm"
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Middle Arc Orbiting Light Circular Medallions (R = 245px, CCW) */}
            <div
              className="absolute left-1/2 bottom-0 w-0 h-0"
              style={{ animation: "orbit-ccw 40s linear infinite" }}
            >
              {MIDDLE_ARC_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="absolute left-0 top-0"
                  style={{
                    transform: `rotate(${logo.angle}deg) translateY(-245px) rotate(${-logo.angle}deg)`,
                  }}
                >
                  <div
                    className="-translate-x-1/2 -translate-y-1/2"
                    style={{ animation: "orbit-cw 40s linear infinite" }}
                  >
                    <div
                      title={logo.name}
                      className="w-14 h-14 rounded-full bg-[#E5E7EB] p-3 flex items-center justify-center overflow-hidden shadow-sm"
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Single-Metric Crossfade Centerpiece (Revealed in Stage 2) */}
          <div
            className={`md:-mt-28 relative z-10 h-[84px] flex items-center justify-center transition-all duration-1000 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <div
              className={`flex flex-col items-center gap-1 text-center transition-all duration-300 ease-out ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2"
              }`}
            >
              <span
                className={`text-[44px] sm:text-[52px] font-black tracking-tight leading-none ${
                  currentMetric.accent ? "text-[#e22b35]" : "text-[#ffffff]"
                }`}
              >
                {currentMetric.value}
              </span>
              <span className="text-[13px] font-normal text-[#c6cccd]">
                {currentMetric.label}
              </span>
            </div>
          </div>

          {/* Two-Line Stacked Headline — Types Out to the User, Then Glides Down in Stage 2 */}
          <h2
            aria-label="Trusted Infrastructure Enterprise & Partners"
            className={`mt-8 text-center text-[36px] sm:text-[48px] lg:text-[56px] font-black leading-[1.12] tracking-tight transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? "translate-y-0 scale-100"
                : inView
                  ? "md:-translate-y-[210px] scale-110 opacity-100"
                  : "md:-translate-y-[210px] scale-95 opacity-0"
            }`}
          >
            <span className="block min-h-[1.12em] text-[#ffffff]">
              {LINE_1.slice(0, Math.min(LINE_1.length, typedCount))}
              {inView && !revealed && typedCount < LINE_1.length && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.82em] bg-[#e22b35] ml-1.5 align-baseline animate-pulse"
                />
              )}
            </span>
            <span className="block min-h-[1.12em] text-[#e22b35]">
              {LINE_2.slice(
                0,
                Math.max(0, Math.min(LINE_2.length, typedCount - LINE_1.length))
              )}
              {inView && !revealed && typedCount >= LINE_1.length && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.82em] bg-[#ffffff] ml-1.5 align-baseline animate-pulse"
                />
              )}
            </span>
          </h2>

          {/* Bottom Hairline & 4 Clean Text-Only Links (Revealed in Stage 2) */}
          <div
            className={`mt-8 pt-7 border-t border-white/15 w-full max-w-3xl flex flex-wrap items-center justify-between gap-x-8 gap-y-4 transition-all duration-1000 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6 pointer-events-none"
            }`}
          >
            {TRUST_PILLARS.map((pillar) => (
              <Link
                key={pillar.label}
                href={pillar.href}
                className="text-[14px] font-medium text-[#c6cccd] hover:text-[#ffffff] transition-colors"
              >
                {pillar.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
