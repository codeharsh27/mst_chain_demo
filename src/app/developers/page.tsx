import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";

const TOOLS = [
  {
    name: "MST Scan (Mainnet)",
    description:
      "Open-source Blockscout block explorer for real-time transactions, gas metrics, and smart contract verification.",
    href: "https://mstscan.com",
  },
  {
    name: "MST Scan (Testnet)",
    description:
      "Public sandbox explorer for testing Solidity contracts, WASMify modules, and SARAL deployment workflows.",
    href: "https://testnet.mstscan.com",
  },
  {
    name: "MST Validator Fellowship",
    description:
      "Technical onboarding and governance track hosted by Masterstroke Academy for ecosystem builders.",
    href: "https://masterstroke.academy",
  },
];

export default function DevelopersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#131314] text-[#F5F5F5]">
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#374151] py-20 lg:py-[126px]">
          <div className="editorial-container flex flex-col gap-8 max-w-4xl">
            <Chip className="w-fit">Developer Hub</Chip>
            <h1 className="type-headline-lg text-[#FFFFFF]">
              Build with <span className="text-[#E22B35]">EVM + WASMify.</span>
            </h1>
            <p className="type-body-lg text-[#C6CCCD] max-w-2xl">
              Use your existing Ethereum smart contract workflows—Hardhat,
              Foundry, Remix, and ethers.js—on a high-throughput PoSA Layer-1.
            </p>
          </div>
        </section>

        <section className="bg-[#1A1B1C] py-20 lg:py-[96px]">
          <div className="editorial-container grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOOLS.map((tool) => (
              <Card
                key={tool.name}
                surface="neutral"
                className="p-8 flex flex-col justify-between gap-8"
              >
                <div className="flex flex-col gap-3">
                  <h2 className="type-headline-sm text-[#FFFFFF]">
                    {tool.name}
                  </h2>
                  <p className="type-body-md text-[#C6CCCD]">
                    {tool.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#374151]">
                  <Button
                    href={tool.href}
                    external
                    variant="link"
                  >
                    Open Resource
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
