import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-50 bg-[#000000] pt-16 pb-6 overflow-x-clip">
      <div className="editorial-container">
        <div className="relative rounded-[28px] bg-[#18191C] border border-white/10 px-8 sm:px-12 lg:px-14 pt-16 pb-10">
          {/* Subtle Topographic Contour Line Texture */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none select-none absolute inset-0 w-full h-full opacity-[0.07] rounded-[28px]"
          >
            <path
              d="M-80 140 C 120 80, 260 220, 460 150 C 660 80, 780 260, 1020 180 C 1140 140, 1240 190, 1300 160"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <path
              d="M-60 260 C 140 180, 320 340, 520 260 C 720 180, 860 350, 1080 270 C 1180 230, 1260 280, 1320 250"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <path
              d="M140 -20 C 260 120, 120 280, 260 460"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <path
              d="M960 -20 C 840 130, 1020 290, 880 480"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
          </svg>

          {/* Overlapping Top-Center MST Logo */}
          <div className="relative z-20 -mt-28 mb-4 flex justify-center">
            <Link
              href="/"
              aria-label="MST Blockchain Home"
              className="inline-flex items-center justify-center p-2"
            >
              <img
                src="/images/assets/mst_logo.png"
                alt="MST Blockchain"
                className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
              />
            </Link>
          </div>

          {/* Center Brand Title, Tagline & Dual Pill CTAs */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="text-[36px] sm:text-[46px] font-black leading-[0.98] tracking-[-0.02em] text-[#F5F5F5]">
              MST
              <br />
              Blockchain
            </h2>
            <p className="mt-2 text-[13px] italic text-[#c6cccd]">
              Where real-world scale begins
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/developers"
                className="inline-flex items-center gap-3 bg-[#e22b35] hover:bg-[#d6202b] text-[#ffffff] pl-5 pr-2 py-2 rounded-full text-[13px] font-semibold transition-colors"
              >
                <span>Start Building</span>
                <span className="w-7 h-7 rounded-full bg-[#131314] text-[#ffffff] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                href="/validators"
                className="inline-flex items-center gap-3 bg-[#2B1013] hover:bg-[#3A1418] border border-[#e22b35]/40 text-[#ffffff] pl-5 pr-2 py-2 rounded-full text-[13px] font-semibold transition-colors"
              >
                <span>Validator Portal</span>
                <span className="w-7 h-7 rounded-full bg-[#e22b35] text-[#ffffff] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Lower Asymmetric Grid: Contact + Social Left | Quick Links Right */}
          <div className="relative z-10 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Left: Contact Info + Social Links + Network Badge */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
                <div className="flex flex-col gap-2">
                  <h3 className="text-[20px] font-semibold text-[#F5F5F5]">
                    Contact
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#c6cccd]">
                    Masterstroke Technosoft Pvt. Ltd.
                    <br />
                    Pune, Maharashtra, India
                    <br />
                    <a
                      href="https://mstblockchain.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-[#ffffff]"
                    >
                      mstblockchain.com
                    </a>
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:pt-8">
                  <a
                    href="https://mstscan.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] text-[#c6cccd] hover:text-[#ffffff] transition-colors w-fit"
                  >
                    <span>MST Scan</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#e22b35]" />
                  </a>
                  <a
                    href="https://testnet.mstscan.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] text-[#c6cccd] hover:text-[#ffffff] transition-colors w-fit"
                  >
                    <span>Testnet Explorer</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#e22b35]" />
                  </a>
                  <a
                    href="https://masterstroke.academy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] text-[#c6cccd] hover:text-[#ffffff] transition-colors w-fit"
                  >
                    <span>Masterstroke Academy</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#e22b35]" />
                  </a>
                </div>
              </div>

              {/* Bottom-Left Network Score Pill */}
              <div className="flex items-center gap-3 pt-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e22b35] text-[#ffffff] text-[11px] font-bold">
                  4,000+ TPS
                </span>
                <span className="text-[12px] text-[#9AA3A6]">
                  PoSA Mainnet · 3s Finality
                </span>
              </div>
            </div>

            {/* Right: Quick Links + Bottom Legal Pill */}
            <div className="lg:col-span-6 flex flex-col lg:items-end justify-between gap-8">
              <div className="w-full lg:w-auto flex flex-col gap-3">
                <h3 className="text-[20px] font-semibold text-[#F5F5F5]">
                  Quick Links
                </h3>
                <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-[13px] text-[#c6cccd]">
                  <Link href="/enterprise" className="hover:text-[#ffffff]">
                    Enterprise RWA
                  </Link>
                  <Link href="/validators" className="hover:text-[#ffffff]">
                    Fractional Nodes
                  </Link>
                  <Link href="/developers" className="hover:text-[#ffffff]">
                    Developer Hub
                  </Link>
                  <Link href="/enterprise#contact" className="hover:text-[#ffffff]">
                    Partner With Us
                  </Link>
                  <a
                    href="https://mstscan.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ffffff]"
                  >
                    Block Explorer
                  </a>
                  <Link href="/enterprise#contact" className="hover:text-[#ffffff]">
                    Contact Team
                  </Link>
                </div>
              </div>

              {/* Bottom-Right Light Legal Pill */}
              <div className="inline-flex flex-wrap items-center gap-5 bg-[#F5F5F5] text-[#131314] rounded-[6px] px-4 py-2 text-[11px] font-medium w-fit">
                <Link href="/enterprise" className="hover:underline">
                  Terms of Use
                </Link>
                <Link href="/enterprise" className="hover:underline">
                  Privacy Policy
                </Link>
                <span>© {new Date().getFullYear()} MST</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
