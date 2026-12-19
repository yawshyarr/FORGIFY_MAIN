"use client";

import React from "react";
import Link from "next/link";
import { TileReveal } from "@/components/ui/tile-reveal";

const FORENSIC_LAYER_IMAGES = [
  "/layers/layer-01-pixel-ela.svg",
  "/layers/layer-02-compression-dct.svg",
  "/layers/layer-03-metadata-exif.svg",
  "/layers/layer-04-structure-pdf.svg",
  "/layers/layer-05-typography-ocr.svg",
  "/layers/layer-06-layout-geometry.svg",
  "/layers/layer-07-semantics-logic.svg",
  "/layers/layer-08-splice-clone.svg",
  "/layers/layer-09-genai-diffusion.svg",
  "/layers/layer-10-device-prnu.svg",
  "/layers/layer-11-provenance-c2pa.svg",
  "/layers/layer-12-tamper-verdict.svg",
];

export function TileRevealSection() {
  return (
    <section className="relative w-full border-b border-[#1E2127] bg-[#0A0B0D]">
      <TileReveal
        images={FORENSIC_LAYER_IMAGES}
        columns={4}
        gap={22}
        gridWidth={1240}
        tileAspect={1}
        tileRadius={12}
        grayscale={false}
        direction="alternate"
        stagger={0.06}
        overlap={0.5}
        zoom={2.4}
        spread={0.5}
        scrollLength={1.8}
        scrub={0.08}
        contentGap={24}
        backgroundColor="#0A0B0D"
        headline={
          <h2 className="header-gradient-text font-sans text-[36px] sm:text-[52px] lg:text-[62px] font-medium tracking-[-0.035em] leading-[1.1] max-w-[22ch] mx-auto text-center">
            See what human eyes miss in digital documents.
          </h2>
        }
      >
        <div className="flex flex-col items-center gap-4">
          <p className="max-w-[56ch] font-sans text-[15px] sm:text-[16px] text-[#9BA1AC] leading-relaxed text-center">
            Every pixel residue, DCT compression table, and font glyph scrutinized simultaneously with zero cloud dependencies.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 rounded-md bg-[#E6E8EB] px-5 py-2.5 text-xs font-mono font-medium text-[#0A0B0D] transition-colors hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            >
              <span>Launch Forensic Studio</span>
              <span>→</span>
            </Link>
            <a
              href="#pipeline"
              className="inline-flex items-center gap-2 rounded-md border border-[#1E2127] bg-[#101216] px-4 py-2.5 text-xs font-mono text-[#9BA1AC] transition-colors hover:border-[#2A2E37] hover:text-[#E6E8EB]"
            >
              <span>Explore Pipeline</span>
              <span>↓</span>
            </a>
          </div>

          <p className="font-mono text-[11px] text-[#7B818B] mt-2">
            ↓ Scroll down to examine the forensic pipeline
          </p>
        </div>
      </TileReveal>
    </section>
  );
}

export default TileRevealSection;
