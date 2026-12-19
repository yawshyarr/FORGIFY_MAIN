"use client";

import Link from "next/link";
import { TypographicWall } from "@/components/ui/typographic-wall";

export function StudioCta() {
  const forensicKeywords = [
    "FORENSICS",
    "ERROR LEVEL",
    "EXIF AUDIT",
    "QUANTIZATION",
    "CLONED SEALS",
    "SPLICE DETECT",
    "METADATA",
    "OCR GLYPH",
    "C2PA PROVENANCE",
    "DIFFUSION SPECTRAL",
    "TAMPER PROOF",
    "BITPLANE HASH",
  ];

  return (
    <section id="access" className="relative border-b border-[#1E2127] bg-[#0A0B0D] py-28 sm:py-36 overflow-hidden">
      {/* Background Typographic Wall Component: Scrambling Glyphs that decode project forensic terms */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <TypographicWall
          words={forensicKeywords}
          colors={["#82AAFF", "#2A2E37"]}
          charset="default"
          layout="scatter"
          direction="down"
          wallOpacity={0.15}
          shimmer={0.4}
          scrambleRate={16}
          scanDuration={2.6}
          holdDuration={4.8}
          restDuration={0.8}
          stagger={0.4}
          bandWidth={0.11}
          edgeFade={0.25}
          fontSize={13}
          lineHeight={1.9}
          letterSpacing={0.1}
          loop={true}
          shuffle={true}
          interactive={false}
          className="w-full h-full"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Large Headline with Selection Box & 1440 x 900 Size Tag */}
        <h2 className="header-gradient-text font-sans text-[38px] sm:text-[54px] lg:text-[62px] font-medium tracking-[-0.035em] leading-[1.08]">
          Stop guessing pictures of{" "}
          <span className="relative inline-block border-2 border-[#82AAFF] px-2 py-0.5 align-baseline">
            {/* Corner resize handles */}
            <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
            <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
            <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />

            {/* Bottom Size Tag (§video motif) */}
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#82AAFF] px-2 py-0.2 font-mono text-[9.5px] font-bold text-[#0A0B0D] shadow-sm">
              1440 × 900
            </span>

            <span className="font-serif italic font-normal">
              documents.
            </span>
          </span>
        </h2>

        <p className="mt-7 max-w-xl mx-auto font-sans text-[16px] sm:text-[17px] leading-[1.6] text-[#9BA1AC]">
          Connect your forensic verification queue in five minutes. Your first exhibit is decomposed locally with verifiable mathematical proof.
        </p>

        {/* Buttons: Flowchart Blue Primary + Hairline Secondary */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 rounded-xl bg-[#82AAFF] px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#0A0B0D] shadow-xl transition-transform hover:scale-[1.02] active:scale-98"
          >
            Start Analyzing
            <svg viewBox="0 0 16 16" className="h-4 w-4 stroke-current" fill="none" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>

          <a
            href="https://github.com/yawshyarr/Forgify"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#2A2E37] bg-[#16181D] px-6 py-3.5 font-sans text-[14.5px] font-medium text-[#E6E8EB] transition-colors hover:border-[#82AAFF]/50 hover:bg-[#1A1D24]"
          >
            View on GitHub
            <span className="font-mono text-[11px] text-[#7B818B]">★ 1.8k</span>
          </a>
        </div>
      </div>
    </section>
  );
}
