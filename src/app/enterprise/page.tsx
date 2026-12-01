"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Input } from "@/components/ui/Input";

const SOLUTIONS = [
  {
    category: "Real-World Assets",
    title: "Real Estate & Commodity Tokenization",
    detail:
      "Fractionalize illiquid assets with compliant smart contracts, predictable gas fees, and instant settlement finality.",
  },
  {
    category: "Credentials",
    title: "On-Chain Certificate Verification",
    detail:
      "Issue university degrees, licenses, and enterprise credentials verifiable via QR code in under 2 seconds.",
  },
  {
    category: "Settlement",
    title: "FortunaX Non-Custodial Infrastructure",
    detail:
      "Execute atomic swaps and instant trade settlements without centralized counterparty risk.",
  },
  {
    category: "Operations",
    title: "Supply Chain & Insurance Automation",
    detail:
      "Immutable provenance tracking and deterministic claims execution across multi-party enterprise workflows.",
  },
];

export default function EnterprisePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#131314] text-[#F5F5F5]">
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#374151] py-20 lg:py-[126px]">
          <div className="editorial-container flex flex-col gap-8 max-w-4xl">
            <Chip className="w-fit">Institutions &amp; Enterprise</Chip>
            <h1 className="type-headline-lg text-[#FFFFFF]">
              Production Web3 for{" "}
              <span className="text-[#E22B35]">Global Business.</span>
            </h1>
            <p className="type-body-lg text-[#C6CCCD] max-w-2xl">
              Engineered by Masterstroke Technosoft Pvt. Ltd., MST Blockchain
              provides predictable low-cost execution for finance, real estate,
              credentials, and retail.
            </p>
          </div>
        </section>

        <section className="border-b border-[#374151] py-20 lg:py-[96px]">
          <div className="editorial-container grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOLUTIONS.map((sol) => (
              <Card key={sol.title} surface="surface" className="p-8 flex flex-col gap-4">
                <span className="type-label-sm uppercase tracking-wider text-[#E22B35]">
                  {sol.category}
                </span>
                <h2 className="type-headline-sm text-[#FFFFFF]">{sol.title}</h2>
                <p className="type-body-md text-[#C6CCCD]">{sol.detail}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-[#1A1B1C] py-20 lg:py-[96px]">
          <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <Chip className="w-fit">Partner With Us</Chip>
              <h2 className="type-headline-md text-[#FFFFFF]">
                Deploy Your Enterprise Use Case.
              </h2>
              <p className="type-body-md text-[#C6CCCD]">
                Connect with the Masterstroke Technosoft engineering team in
                Pune to scope custom RWA, credential, or settlement pilots.
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <Card surface="neutral" className="p-8">
                  <h3 className="type-headline-sm text-[#FFFFFF] mb-2">
                    Inquiry Received
                  </h3>
                  <p className="type-body-md text-[#C6CCCD]">
                    Thank you. Our enterprise architecture team will follow up
                    shortly.
                  </p>
                </Card>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-[#131314] border border-[#374151] p-8 flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      id="name"
                      label="Full Name"
                      placeholder="Mahendra Dhomase"
                      required
                    />
                    <Input
                      id="email"
                      type="email"
                      label="Work Email"
                      placeholder="team@company.com"
                      required
                    />
                  </div>
                  <Input
                    id="usecase"
                    label="Primary Use Case"
                    placeholder="RWA Tokenization, On-Chain Certificates, Supply Chain..."
                    required
                  />
                  <div>
                    <Button type="submit" variant="primary">
                      Submit Enterprise Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
