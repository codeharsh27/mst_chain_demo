import React from "react";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[620px] sm:min-h-[680px] lg:min-h-screen bg-[#0D1116] overflow-hidden flex flex-col justify-end">
      {/* Full-Bleed Darker Sunlit Alpine Mountain Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none"
      >
        <img
          src="/images/assets/background_image.jpg"
          alt=""
          className="w-full h-full object-cover object-center brightness-[0.78] contrast-[1.06]"
        />
        {/* Deeper dark slate scrim for stronger contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14, 22, 28, 0.54) 0%, rgba(10, 14, 19, 0.46) 45%, rgba(7, 9, 13, 0.88) 100%)",
          }}
        />
        {/* Editorial Film-Grain Noise Overlay */}
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />
      </div>

      {/* Extreme Bottom-Right Anchored Headline & Subcopy */}
      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-12 pb-10 sm:pb-12 lg:pb-14 pt-40 flex justify-end">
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
