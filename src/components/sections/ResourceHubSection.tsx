"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandButton } from "@/components/ui/Button";

export function ResourceHubSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="MST Resource Hub"
      className="relative z-[35] w-full bg-[#000000] py-14 lg:py-16 overflow-x-clip"
    >
      {/* Feathered Top Curtain Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-24 h-24 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />
      <div className="editorial-container">
        <div className="relative rounded-[24px] border border-white/15 bg-[#05070B] h-[340px] sm:h-[380px] lg:h-[410px] overflow-visible flex items-center justify-center shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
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
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/images/assets/globe_bg.png"
                className="w-full h-full object-cover object-center scale-110 translate-y-6"
              >
                <source src="/images/assets/globe.mov" type="video/mp4" />
                <source src="/images/assets/globe.mov" type="video/quicktime" />
              </video>
            </div>

            {/* Soft Edge & Contrast Vignette */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 64% 58% at 50% 48%, rgba(0, 0, 0, 0.36) 0%, transparent 62%), linear-gradient(180deg, #000000 0%, transparent 18%, transparent 82%, #000000 100%)",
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
