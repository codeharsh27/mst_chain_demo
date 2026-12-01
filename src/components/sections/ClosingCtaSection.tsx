import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ClosingCtaSection() {
  return (
    <section
      aria-label="Final Call to Action"
      className="w-full bg-[#131314] py-20 lg:py-[126px]"
    >
      <div className="editorial-container">
        <div className="border border-[#374151] bg-[#1A1B1D] rounded-[4px] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="flex flex-col gap-4 max-w-2xl">
            <h2 className="type-headline-lg text-[#ffffff]">
              Ready to build{" "}
              <span className="text-[#e22b35]">what&apos;s next?</span>
            </h2>
            <p className="type-body-lg text-[#c6cccd]">
              Tell us what you want to run on MST, and our team will show you
              how.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Button href="/enterprise#contact" variant="secondary">
              Talk to Our Team
            </Button>
            <Button href="/developers" variant="primary">
              Start Building
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
