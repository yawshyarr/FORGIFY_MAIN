import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site/chrome";
import { Workbench } from "@/components/analyze/Workbench";

export const metadata: Metadata = {
  title: "Document Authenticity Scanner · Forgify",
  description: "Upload any document to detect altered numbers, forged text, cloned stamps, or digital modifications.",
};

export default function AnalyzePage() {
  return (
    <>
      <SiteHeader />
      <main className="relative min-h-screen bg-[#0A0B0D] text-[#E6E8EB]">
        {/* Subtle radial ambient glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            background: "radial-gradient(circle at 50% 0%, #38bdf8 0%, transparent 55%)",
          }}
          aria-hidden="true"
        />

        {/* User-focused Page Header */}
        <section className="border-b border-[#1E2127] bg-[#0A0B0D]/85 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 pt-8 pb-10 sm:pt-10 sm:pb-12 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <h1 className="header-gradient-text text-3xl sm:text-[2.6rem] font-bold tracking-[-0.03em] leading-[1.15]">
                  Detect Document Tampering &amp; Forgery
                </h1>

                <p className="mt-3 text-[15px] sm:text-[16px] leading-relaxed text-[#9BA1AC] max-w-2xl">
                  Upload an invoice, certificate, ID card, or contract to inspect for altered figures, font
                  irregularities, cloned stamps, or digital manipulation.
                </p>
              </div>

              {/* Quick Trust Highlights */}
              <div className="flex flex-wrap md:flex-col items-start gap-2.5 shrink-0 text-[12.5px] text-[#7B818B]">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#10b981]/15 text-[#10b981]">
                    ✓
                  </span>
                  <span className="text-[#9BA1AC]">Private &amp; Secure Processing</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#38bdf8]/15 text-[#38bdf8]">
                    ✓
                  </span>
                  <span className="text-[#9BA1AC]">Interactive Visual Proof Map</span>
                </div>
                <Link
                  href="/cases"
                  className="font-medium text-[#38bdf8] hover:text-[#7dd3fc] transition-colors mt-1 inline-flex items-center gap-1.5"
                >
                  <span>View Case History</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Main Interactive Workbench */}
        <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <Workbench />

          {/* User Guide: How it works in 3 simple steps */}
          <section className="mt-12 pt-8 border-t border-[#1E2127]">
            <h2 className="text-[13px] font-medium uppercase tracking-wider text-[#7B818B] mb-5">
              How Forgify Verifies Your Document
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A2E37] bg-[#0A0B0D] text-[#38bdf8] font-semibold text-[13px] mb-3">
                  01
                </div>
                <h3 className="text-[14px] font-semibold text-[#E6E8EB]">1. File Structure Check</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#9BA1AC]">
                  Verifies container integrity, hidden revision layers, and ensures the file was not re-saved or exported from photo editing software.
                </p>
              </div>

              <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A2E37] bg-[#0A0B0D] text-[#38bdf8] font-semibold text-[13px] mb-3">
                  02
                </div>
                <h3 className="text-[14px] font-semibold text-[#E6E8EB]">2. Pixel &amp; Font Forensics</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#9BA1AC]">
                  Scans image compression noise for copy-pasted regions and analyzes font typography strokes to catch altered digits or replaced dates.
                </p>
              </div>

              <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A2E37] bg-[#0A0B0D] text-[#38bdf8] font-semibold text-[13px] mb-3">
                  03
                </div>
                <h3 className="text-[14px] font-semibold text-[#E6E8EB]">3. Visual Proof &amp; Verdict</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#9BA1AC]">
                  Provides an unambiguous authenticity verdict, highlights suspicious spots on your document, and produces an auditable report.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
