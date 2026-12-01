import React from "react";

const METRICS = [
  {
    value: "4,000+ TPS",
    label: "Throughput Capacity",
    detail: "High-speed execution for enterprise & retail",
  },
  {
    value: "PoSA",
    label: "Parlia Consensus",
    detail: "Hybrid PoA speed with DPoS governance",
  },
  {
    value: "EVM + WASM",
    label: "Execution Layer",
    detail: "Solidity & WASMify smart contract support",
  },
  {
    value: "< 2s",
    label: "QR Verification",
    detail: "Instant cryptographic certificate validation",
  },
];

export function TelemetryStrip() {
  return (
    <section
      aria-label="Network Performance Metrics"
      className="w-full bg-[#1A1B1C] border-b border-[#374151]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#374151]">
          {METRICS.map((metric) => (
            <div key={metric.label} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col gap-2">
              <span className="type-label-sm uppercase tracking-wider text-[#E22B35]">
                {metric.label}
              </span>
              <span className="type-headline-sm text-[#FFFFFF]">
                {metric.value}
              </span>
              <span className="type-body-sm text-[#C6CCCD]">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
