"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

const NETWORK_SNIPPET = `{
  "network": "MST Blockchain Mainnet",
  "consensus": "PoSA (Parlia)",
  "compatibility": "EVM / Solidity + WASMify",
  "explorer": "https://mstscan.com",
  "testnetExplorer": "https://testnet.mstscan.com"
}`;

export function DevHubSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(NETWORK_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="w-full bg-[#000000] border-b border-[#262626] py-20 lg:py-[126px]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <Chip className="w-fit">Developers</Chip>
            <h2 className="type-headline-md text-[#FFFFFF]">
              Deploy with Standard EVM Tooling &amp; MST Scan.
            </h2>
            <p className="type-body-lg text-[#C6CCCD]">
              Verify smart contracts, inspect real-time gas metrics, and audit
              fractional validator transfers on our Blockscout-powered explorer
              for both Mainnet and Testnet.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/developerhub" variant="primary">
                Developer Hub
              </Button>
              <Button
                href="https://testnet.mstscan.com"
                external
                variant="secondary"
              >
                Testnet Explorer
                <ArrowUpRight className="w-5 h-5" strokeWidth={1.5} />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="relative h-48 w-full border border-[#374151] rounded-[4px] overflow-hidden">
              <img
                src="/images/section-developers.jpg"
                alt="MST Developer Environment"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#131314]/80 via-transparent to-transparent"
              />
            </div>

            <div className="bg-[#131314] border border-[#374151] rounded-none">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#374151]">
                <div className="flex items-center gap-2 text-[#C6CCCD]">
                  <Terminal className="w-4 h-4 text-[#E22B35]" strokeWidth={1.5} />
                  <span className="type-label-sm">mst-network.json</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 type-label-sm text-[#F5F5F5] hover:text-[#E22B35] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#E22B35]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <pre className="p-6 overflow-x-auto type-body-sm text-[#F5F5F5] font-mono leading-relaxed">
                <code>{NETWORK_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
