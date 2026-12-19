"use client";

import { DETECTOR_ITEMS } from "@/data/detectorsData";

export function DetectorGrid() {
  return (
    <section id="detectors" className="border-b border-[#1E2127] bg-[#0A0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Section Header (§2.2) */}
        <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
          <div className="md:col-span-6">
            <h2 className="font-sans text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15] text-[#E6E8EB]">
              Eleven forensic layers.{" "}
              <span className="text-[#9BA1AC]">Each with an independent mathematical domain.</span>
            </h2>
          </div>
          <div className="md:col-start-8 md:col-span-5 flex flex-col justify-between">
            <p className="font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
              Forgery is an unavoidable contradiction across layers. An attacker can match visual fonts, but cannot forge sensor PRNU noise, DCT quantisation tables, and baseline stroke physics simultaneously.
            </p>
            <div className="mt-4 font-mono text-[12px] text-[#7B818B]">
              03.0 DETECTOR SUITE →
            </div>
          </div>
        </div>

        {/* Dense Grid: gap-px on border-[#1E2127] bg-[#1E2127] so hairlines form the grid (§9) */}
        <div className="mt-14 rounded-[12px] border border-[#1E2127] bg-[#1E2127] p-px overflow-hidden shadow-none">
          <div className="grid gap-px md:grid-cols-2 lg:grid-cols-3 bg-[#1E2127]">
            {DETECTOR_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col justify-between bg-[#101216] p-6 transition-colors hover:bg-[#16181D]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#82AAFF] font-medium uppercase tracking-wider">
                      L-{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[#7B818B]">{item.group}</span>
                  </div>

                  <h3 className="mt-3 font-sans text-[16px] font-medium text-[#E6E8EB]">
                    {item.name}
                  </h3>

                  <p className="mt-2 font-sans text-[13px] leading-[1.6] text-[#9BA1AC]">
                    {item.checks}
                  </p>
                </div>

                {/* Real code / function signature evidence (§9) */}
                <div className="mt-5 border-t border-[#1E2127] pt-3">
                  <div className="flex items-center justify-between pb-1 font-mono text-[10px] text-[#7B818B]">
                    <span>DETECTOR API SIGNATURE</span>
                  </div>
                  <pre className="overflow-x-auto rounded bg-[#0A0B0D] p-2 font-mono text-[11px] text-[#C792EA] border border-[#1E2127]/60">
                    <code>
                      <span className="text-[#7B818B]">engine.</span>
                      <span className="text-[#82AAFF]">{item.id}</span>
                      <span className="text-[#E6E8EB]">(exhibit)</span>
                    </code>
                  </pre>
                  <p className="mt-2 font-mono text-[10.5px] text-[#7B818B] truncate">
                    Output: {item.output}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
