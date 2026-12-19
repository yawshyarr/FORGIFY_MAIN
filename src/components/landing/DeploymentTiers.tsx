"use client";

import Link from "next/link";

export function DeploymentTiers() {
  return (
    <section id="deployment" className="relative border-b border-[#1E2127] bg-[#0A0B0D] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Headline with serif italic word */}
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#82AAFF]/30 bg-[#82AAFF]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#82AAFF]">
            Deployment
          </span>

          <h2 className="mt-4 font-sans text-[36px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.12] text-[#E6E8EB]">
            Scale on-premise.{" "}
            <span className="font-serif italic font-normal text-[#E6E8EB]">
              Workers
            </span>{" "}
            are always local.
          </h2>

          <p className="mt-3 font-sans text-[16px] leading-[1.6] text-[#9BA1AC]">
            Run single-node CLI inspections or orchestrate high-throughput queues across banking, legal casework, and identity compliance.
          </p>
        </div>

        {/* 3-Tier Grid with Selection Frame around Featured Tier */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* ── TIER 1: Open Source ── */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1E2127] bg-[#101216] p-7 transition-colors hover:border-[#2A2E37]">
            <div>
              <div className="font-sans text-[16px] font-medium text-[#E6E8EB]">
                Community OSS
              </div>

              <div className="mt-4 font-sans text-[42px] font-semibold text-[#E6E8EB] leading-none">
                $0
              </div>
              <div className="mt-1 font-mono text-[12px] text-[#7B818B]">
                free forever · Apache 2.0
              </div>

              <div className="mt-8 space-y-3 font-sans text-[13.5px] text-[#9BA1AC]">
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>11 detector layers included</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>CLI &amp; local Python worker</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>Offline JSON report export</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>Full source code auditability</span>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Link
                href="/analyze"
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#1E2127] bg-[#14161C] py-3 font-sans text-[13.5px] font-medium text-[#E6E8EB] transition-colors hover:bg-[#1A1D24] hover:border-[#2A2E37]"
              >
                Launch Workbench
              </Link>
            </div>
          </div>

          {/* ── TIER 2: Enterprise Node (WRAPPED IN SELECTION FRAME) ── */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-[#82AAFF] bg-[#101216] p-7 shadow-2xl">
            {/* Corner Resize Handles (§video motif) */}
            <span className="absolute -top-1.5 -left-1.5 h-3 w-3 border border-[#0A0B0D] bg-[#82AAFF]" />
            <span className="absolute -top-1.5 -right-1.5 h-3 w-3 border border-[#0A0B0D] bg-[#82AAFF]" />
            <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border border-[#0A0B0D] bg-[#82AAFF]" />
            <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border border-[#0A0B0D] bg-[#82AAFF]" />

            {/* Floating Tag Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#82AAFF] px-3 py-0.5 font-mono text-[10.5px] font-bold text-[#0A0B0D] shadow-md uppercase">
              most teams
            </div>

            <div>
              <div className="font-sans text-[16px] font-medium text-[#E6E8EB]">
                Forensic Node
              </div>

              <div className="mt-4 font-sans text-[42px] font-semibold text-[#E6E8EB] leading-none">
                $18
              </div>
              <div className="mt-1 font-mono text-[12px] text-[#7B818B]">
                per analyst / month
              </div>

              <div className="mt-8 space-y-3 font-sans text-[13.5px] text-[#E6E8EB]">
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>Parallel multi-core queue workers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>C2PA / JUMBF cryptographic discovery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>PostgreSQL case registry &amp; audit trail</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>REST API &amp; TypeScript / Python SDK</span>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a
                href="#access"
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#82AAFF] py-3 font-sans text-[13.5px] font-semibold text-[#0A0B0D] shadow-lg transition-transform hover:scale-[1.01] active:scale-98"
              >
                Start 14-day trial
              </a>
            </div>
          </div>

          {/* ── TIER 3: Air-Gapped Sovereign ── */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1E2127] bg-[#101216] p-7 transition-colors hover:border-[#2A2E37]">
            <div>
              <div className="font-sans text-[16px] font-medium text-[#E6E8EB]">
                Air-Gapped Sovereign
              </div>

              <div className="mt-4 font-sans text-[42px] font-semibold text-[#E6E8EB] leading-none">
                Custom
              </div>
              <div className="mt-1 font-mono text-[12px] text-[#7B818B]">
                annual defense / banking license
              </div>

              <div className="mt-8 space-y-3 font-sans text-[13.5px] text-[#9BA1AC]">
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>HSM cryptographic key isolation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>Zero outbound network connectivity</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>Custom government template fine-tuning</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#82AAFF]">✓</span>
                  <span>Named forensic systems engineer</span>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a
                href="mailto:contact@forgify.ai"
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#1E2127] bg-[#14161C] py-3 font-sans text-[13.5px] font-medium text-[#E6E8EB] transition-colors hover:bg-[#1A1D24] hover:border-[#2A2E37]"
              >
                Contact Sovereign Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
