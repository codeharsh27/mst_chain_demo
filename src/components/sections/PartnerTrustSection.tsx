"use client";

import React, { useEffect, useRef, useState } from "react";

const METRICS = [
  { value: "4,128 TPS", label: "Live Mainnet Throughput", accent: false },
  { value: "100% EVM", label: "Smart Contract Compatibility", accent: false },
  { value: "1.8s Finality", label: "Deterministic PoSA Settlement", accent: true },
];

const PARTNER_LOGOS = [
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

const LINE_1 = "Trusted Infrastructure";
const LINE_2 = "Enterprise & Partners";
const TOTAL_HEADLINE_CHARS = LINE_1.length + LINE_2.length;

export function PartnerTrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [metricIndex, setMetricIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [liveTps, setLiveTps] = useState(4128);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      const timeout = setTimeout(() => {
        setMetricIndex((prev) => (prev + 1) % METRICS.length);
        setVisible(true);
      }, 220);
      return () => clearTimeout(timeout);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ticker = setInterval(() => {
      setLiveTps(4100 + Math.floor(Math.random() * 85));
    }, 1400);
    return () => clearInterval(ticker);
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
        <div className="relative w-full max-w-[1080px] flex flex-col items-center">
          {/* Live Network Telemetry Centerpiece (Fast Fade-In) */}
          <div
            className={`relative z-10 h-[84px] flex flex-col items-center justify-center transition-all duration-500 ease-out ${
              inView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3 pointer-events-none"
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
                className={`text-[44px] sm:text-[52px] font-black tracking-tight leading-none font-mono ${
                  currentMetric.accent ? "text-[#e22b35]" : "text-[#ffffff]"
                }`}
              >
                {metricIndex === 0 ? `${liveTps.toLocaleString("en-US")} TPS` : currentMetric.value}
              </span>
              <span className="text-[13px] font-normal text-[#c6cccd]">
                {currentMetric.label}
              </span>
            </div>
          </div>

          {/* Two-Line Stacked Headline — Smooth Fast Fade-In */}
          <h2
            aria-label="Trusted Infrastructure Enterprise & Partners"
            className={`mt-6 text-center text-[36px] sm:text-[48px] lg:text-[56px] font-black leading-[1.12] tracking-tight transition-all duration-500 delay-75 ease-out ${
              inView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <span className="block text-[#ffffff]">{LINE_1}</span>
            <span className="block text-[#e22b35]">{LINE_2}</span>
          </h2>

          {/* Smooth Infinite White Partner Marquee at Bottom */}
          <div
            className={`mt-14 pt-6 border-t border-white/10 w-full overflow-hidden transition-all duration-500 delay-150 ease-out ${
              inView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
            style={{
              maskImage:
                "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            <div className="partner-marquee flex w-max items-center gap-12 sm:gap-16 py-3">
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="group/logo flex items-center gap-3 shrink-0 select-none opacity-85 hover:opacity-100 transition-opacity duration-300"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="h-6 w-6 sm:h-7 sm:w-7 object-contain brightness-0 invert"
                  />
                  <span className="text-[16px] sm:text-[18px] font-semibold tracking-[-0.01em] text-[#F3F4F6] group-hover/logo:text-[#ffffff] transition-colors">
                    {logo.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <style jsx>{`
            @keyframes partnerMarquee {
              0% {
                transform: translate3d(0, 0, 0);
              }
              100% {
                transform: translate3d(-50%, 0, 0);
              }
            }
            .partner-marquee {
              animation: partnerMarquee 20s linear infinite;
              will-change: transform;
            }
            .partner-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
