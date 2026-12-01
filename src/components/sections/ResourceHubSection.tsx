"use client";

import React from "react";
import { BrandButton } from "@/components/ui/Button";

export function ResourceHubSection() {
  return (
    <section
      aria-label="MST Resource Hub"
      className="relative z-[32] w-full bg-[#000000] py-12 lg:py-20 overflow-hidden"
    >
      <div className="editorial-container">
        <div className="relative rounded-[24px] bg-[#000000] min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] overflow-hidden flex items-center justify-center">
          {/* Seamless Feathered Globe Video Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0"
            style={{
              maskImage:
                "radial-gradient(ellipse 86% 84% at 50% 52%, #000000 54%, rgba(0, 0, 0, 0.55) 78%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 86% 84% at 50% 52%, #000000 54%, rgba(0, 0, 0, 0.55) 78%, transparent 100%)",
            }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/images/assets/globe_bg.png"
              className="w-full h-full object-cover object-center"
            >
              <source src="/images/assets/globe.mov" type="video/mp4" />
              <source src="/images/assets/globe.mov" type="video/quicktime" />
            </video>
          </div>

          {/* All-Around Soft Black Edge & Center Contrast Blend */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 64% 58% at 50% 48%, rgba(0, 0, 0, 0.36) 0%, transparent 62%), linear-gradient(180deg, #000000 0%, transparent 18%, transparent 82%, #000000 100%), linear-gradient(90deg, #000000 0%, transparent 14%, transparent 86%, #000000 100%)",
            }}
          />

          {/* Centered Headline + Brand CTA */}
          <div className="relative z-20 px-6 sm:px-10 py-16 flex flex-col items-center text-center">
            <h2
              className="text-[28px] sm:text-[40px] lg:text-[50px] font-black uppercase leading-[1.06] tracking-[-0.025em] max-w-4xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              <span className="block text-[#ffffff]">
                EVERYTHING YOU NEED TO
              </span>
              <span className="block text-[#ffffff]">
                KNOW ABOUT BUSINESSES
              </span>
              <span className="block text-[#e22b35]">
                BUILDING ON MST CHAIN
              </span>
            </h2>

            <div className="mt-8">
              <BrandButton href="/developers" tone="light" size="default">
                Visit The Resource Hub
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
