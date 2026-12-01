import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, ShieldCheck, Globe } from "lucide-react";

export function ClosingCtaSection() {
  return (
    <section
      aria-label="Final Call to Action"
      className="relative z-50 w-full bg-[#000000] pt-16 pb-3 overflow-x-clip"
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
      {/* Feathered Top Curtain Edge for Smooth Video-Like Overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-24 h-24"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />
      <div className="editorial-container">
        <div
          className="relative rounded-[16px] border border-white/20 backdrop-blur-xl overflow-hidden p-10 sm:p-14 lg:p-16"
          style={{
            background:
              "linear-gradient(135deg, #E22B35 0%, #B8141E 50%, #7A0810 100%)",
          }}
        >
          {/* Right-Side Circuit Traces & Floating Node Tiles */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden lg:block absolute inset-y-0 right-0 w-[56%]"
          >
            <svg
              viewBox="0 0 640 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Circuit Traces */}
              <path
                d="M 80 260 L 210 260 L 260 190 L 420 190 L 480 120 L 620 120"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.2"
              />
              <path
                d="M 140 165 L 250 165 L 295 190"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                d="M 420 190 L 490 250 L 610 250"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                d="M 350 0 L 350 110 L 400 160 L 400 190"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
              />
              <path
                d="M 370 0 L 370 100 L 420 150 L 420 190"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
              />
              <path
                d="M 220 260 L 220 350"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
              />
              {/* Bright Signal Ticks */}
              <rect x="218" y="305" width="4" height="14" rx="2" fill="#FFFFFF" opacity="0.85" />
              <rect x="590" y="75" width="12" height="3" rx="1.5" fill="#FFFFFF" opacity="0.75" />
            </svg>

            {/* Floating Rounded-Square Node Tiles */}
            {/* Top-Mid Frosted Tile */}
            <div className="absolute top-[14%] left-[34%] w-12 h-12 rounded-[10px] bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-[#ffffff]">
              <Layers className="w-5 h-5" strokeWidth={1.75} />
            </div>

            {/* Mid-Left Translucent Tile */}
            <div className="absolute top-[42%] left-[12%] w-11 h-11 rounded-[10px] bg-black/25 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#ffffff]/90">
              <Cpu className="w-5 h-5" strokeWidth={1.75} />
            </div>

            {/* Lower-Left Warm Tile */}
            <div className="absolute bottom-[16%] left-[25%] w-14 h-14 rounded-[12px] bg-white/90 border border-white flex items-center justify-center text-[#B8141E] shadow-lg">
              <ShieldCheck className="w-6 h-6" strokeWidth={1.75} />
            </div>

            {/* Center Primary MST Hub Tile */}
            <div className="absolute top-[40%] left-[56%] w-16 h-16 rounded-[14px] bg-[#131314] border border-white/30 flex items-center justify-center shadow-xl">
              <img
                src="/images/assets/mst_logo.png"
                alt=""
                className="w-9 h-9 object-contain"
              />
            </div>

            {/* Far-Right White Tile */}
            <div className="absolute top-[42%] right-[8%] w-13 h-13 rounded-[10px] bg-[#ffffff] border border-white flex items-center justify-center text-[#131314] shadow-lg">
              <Globe className="w-5 h-5" strokeWidth={1.75} />
            </div>

            {/* Bottom-Right Subtle Tile */}
            <div className="absolute bottom-[16%] right-[18%] w-10 h-10 rounded-[8px] bg-black/25 backdrop-blur-md border border-white/20 flex items-center justify-center text-[10px] font-mono text-[#ffffff]/90">
              L1
            </div>
          </div>

          {/* Left Content */}
          <div className="relative z-10 max-w-[540px] flex flex-col gap-5">
            <h2 className="text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.025em]">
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
              <Link
                href="/developers"
                className="inline-flex items-center gap-2 bg-[#ffffff] hover:bg-[#F3F4F6] text-[#131314] px-7 py-3.5 rounded-full text-[13px] font-semibold transition-colors"
              >
                <span>Start Building</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/enterprise#contact"
                className="inline-flex items-center gap-2 bg-[#131314]/70 hover:bg-[#131314] backdrop-blur-md text-[#ffffff] border border-white/25 px-7 py-3.5 rounded-full text-[13px] font-semibold transition-colors"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
