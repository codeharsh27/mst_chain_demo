import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Network",
    links: [
      { label: "PoSA Consensus", href: "/#architecture" },
      { label: "WASMify Engine", href: "/#architecture" },
      { label: "SARAL Deployment", href: "/#architecture" },
      { label: "Fractional Validators", href: "/validators" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "RPC & Chain Config", href: "/developers" },
      { label: "MST Scan (Mainnet)", href: "https://mstscan.com", external: true },
      { label: "MST Scan (Testnet)", href: "https://testnet.mstscan.com", external: true },
      { label: "Validator Fellowship", href: "/validators" },
    ],
  },
  {
    title: "Enterprise",
    links: [
      { label: "RWA Tokenization", href: "/enterprise" },
      { label: "On-Chain Certificates", href: "/enterprise" },
      { label: "Supply Chain & Insurance", href: "/enterprise" },
      { label: "FortunaX Settlement", href: "/enterprise" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Masterstroke Technosoft", href: "/enterprise" },
      { label: "Official Website", href: "https://mstblockchain.com", external: true },
      { label: "Masterstroke Academy", href: "https://masterstroke.academy", external: true },
      { label: "Contact Team", href: "/enterprise#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#131314] border-t border-[#374151] pt-16 pb-12">
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 pb-16 border-b border-[#374151]">
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 text-[#FFFFFF]">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-[#E22B35] text-[#FFFFFF] font-black text-lg">
                M
              </span>
              <span className="type-nav-md">MST Blockchain</span>
            </Link>
            <p className="type-body-sm text-[#C6CCCD] max-w-sm">
              Public, EVM-compatible Layer-1 infrastructure engineered by
              Masterstroke Technosoft Pvt. Ltd. for enterprise scale, fractional
              validators, and real-world asset tokenization.
            </p>
          </div>

          {/* Directory Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h3 className="type-label-sm uppercase tracking-wider text-[#C6CCCD]">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="type-body-sm text-[#F5F5F5] hover:text-[#E22B35] transition-colors inline-flex items-center gap-1"
                      >
                        {link.label}
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C6CCCD]" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="type-body-sm text-[#F5F5F5] hover:text-[#E22B35] transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="type-label-sm text-[#C6CCCD]">
            © {new Date().getFullYear()} Masterstroke Technosoft Pvt. Ltd. — MST Blockchain.
          </p>
          <div className="flex items-center gap-6">
            <span className="type-label-sm text-[#C6CCCD]">
              Pune, Maharashtra, India
            </span>
            <span className="inline-flex items-center gap-2 type-label-sm text-[#F5F5F5]">
              <span className="w-2 h-2 rounded-full bg-[#E22B35]" />
              Mainnet Live
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
