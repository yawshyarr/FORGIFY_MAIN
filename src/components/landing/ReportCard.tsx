"use client";

import { useState } from "react";

const REPORT_FINDINGS = [
  {
    code: "OCR-GLYPH",
    severity: "CRITICAL",
    color: "#F07178",
    title: "Net salary numeric glyph stroke variance",
    metric: "2.9x above document baseline",
    body: "Digits inside compensation bounding box [x:480, y:610, w:180, h:32] diverge from the document's baseline typography. Stroke weight, terminal curvature, and baseline alignment indicate vector glyph substitution.",
    layer: "layer.ocr_geometry",
  },
  {
    code: "PX-ELA",
    severity: "HIGH",
    color: "#F78C6C",
    title: "Error-level residual energy divergence",
    metric: "ΔELA: 14.8 dB (threshold: 3.5 dB)",
    body: "Secondary quantization produces a high-frequency residual spike isolated to the compensation row. The region was edited in a separate compression generation than the surrounding container.",
    layer: "layer.pixel_ela",
  },
  {
    code: "DCT-GRID",
    severity: "HIGH",
    color: "#F78C6C",
    title: "DCT 8x8 block grid boundary offset mismatch",
    metric: "Phase shift: [4, 0] blocks",
    body: "The discrete cosine transform quantization grid of the pasted amount field does not align with the global JPEG 8x8 MCU grid, proving external composite splicing.",
    layer: "layer.dct_dqt",
  },
  {
    code: "SE-ARITH",
    severity: "CRITICAL",
    color: "#F07178",
    title: "Arithmetic deduction reconciliation failure",
    metric: "Discrepancy: -$2,450.00",
    body: "The stated Net Salary ($9,450.00) contradicts the sum of Gross Compensation ($8,000.00) minus Tax and Insurance line items ($1,000.00). Expected Net: $7,000.00.",
    layer: "layer.semantic_audit",
  },
];

export function ReportCard() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = REPORT_FINDINGS[activeIdx];

  return (
    <section id="evidence" className="border-b border-[#1E2127] bg-[#0A0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Section Header (§2.2) */}
        <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
          <div className="md:col-span-6">
            <h2 className="font-sans text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15] text-[#E6E8EB]">
              Defensible evidence dossiers.{" "}
              <span className="text-[#9BA1AC]">Not an opaque 99% fake black box.</span>
            </h2>
          </div>
          <div className="md:col-start-8 md:col-span-5 flex flex-col justify-between">
            <p className="font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
              Every analysis outputs localized bounding boxes, exact signal metrics in decibels and sigmas, and verifiable reasoning an examiner or forensic investigator can independently reproduce.
            </p>
            <div className="mt-4 font-mono text-[12px] text-[#7B818B]">
              06.0 EVIDENCE DOSSIER →
            </div>
          </div>
        </div>

        {/* Concentric Double Border Frame (§10.1) */}
        <div className="mt-14 rounded-[16px] border border-[#1E2127] bg-[#0D0E11] p-1">
          <div className="rounded-[12px] border border-[#1E2127] bg-[#101216] overflow-hidden">
            {/* Dossier Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E2127] bg-[#121419] px-4 py-3 font-mono text-[12px]">
              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-[#1E2127] text-[#82AAFF] font-bold text-[10px]">
                  #
                </span>
                <span className="text-[#E6E8EB] font-medium">CASE-2026-0814</span>
                <span className="text-[#454B54]">|</span>
                <span className="text-[#7B818B]">salary-slip-tampered.pdf</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#7B818B]">Calibrated Risk:</span>
                <span className="rounded bg-[#F07178]/10 px-2 py-0.5 text-[#F07178] font-bold">
                  0.887 (CRITICAL)
                </span>
              </div>
            </div>

            {/* Dossier Body: Split Panel */}
            <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#1E2127]">
              {/* Left Column: Finding Selector List */}
              <div className="lg:col-span-5 divide-y divide-[#1E2127]">
                {REPORT_FINDINGS.map((finding, idx) => (
                  <button
                    key={finding.code}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      activeIdx === idx
                        ? "bg-[#16181D]"
                        : "bg-[#101216] hover:bg-[#14161B]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span
                        className="font-semibold"
                        style={{ color: finding.color }}
                      >
                        {finding.code}
                      </span>
                      <span className="text-[#7B818B]">{finding.severity}</span>
                    </div>

                    <div className="mt-1.5 font-sans text-[13.5px] font-medium text-[#E6E8EB]">
                      {finding.title}
                    </div>

                    <div className="mt-1 font-mono text-[11.5px] text-[#9BA1AC]">
                      {finding.metric}
                    </div>
                  </button>
                ))}
              </div>

              {/* Right Column: Active Finding Detail & Metric Inspector */}
              <div className="lg:col-span-7 p-5 sm:p-6 bg-[#0E1013] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#1E2127] pb-3">
                    <span className="font-mono text-[11px] text-[#82AAFF]">
                      {active.layer}
                    </span>
                    <span className="font-mono text-[11px] text-[#7B818B]">
                      FINDING {activeIdx + 1} OF {REPORT_FINDINGS.length}
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-[18px] font-medium text-[#E6E8EB]">
                    {active.title}
                  </h3>

                  <div className="mt-3 inline-block rounded border border-[#1E2127] bg-[#101216] px-2.5 py-1 font-mono text-[12px] text-[#FFCB6B]">
                    {active.metric}
                  </div>

                  <p className="mt-4 font-sans text-[14px] leading-[1.65] text-[#9BA1AC]">
                    {active.body}
                  </p>
                </div>

                {/* Evidence coordinates snippet */}
                <div className="mt-6 border-t border-[#1E2127] pt-4">
                  <div className="font-mono text-[11px] text-[#7B818B] mb-2">
                    EVIDENCE PROVENANCE HASH &amp; GEOMETRY:
                  </div>
                  <pre className="rounded bg-[#0A0B0D] p-3 font-mono text-[11.5px] text-[#E6E8EB] border border-[#1E2127] overflow-x-auto">
                    <code>
                      <span className="text-[#7B818B]">{"{"}</span>{"\n"}
                      {"  "}<span className="text-[#82AAFF]">"roi"</span>: <span className="text-[#E6E8EB]">[480, 610, 180, 32]</span>,{"\n"}
                      {"  "}<span className="text-[#82AAFF]">"algorithm"</span>: <span className="text-[#C3E88D]">"FontModelStrokeAnalysis"</span>,{"\n"}
                      {"  "}<span className="text-[#82AAFF]">"evidenceStatus"</span>: <span className="text-[#F07178]">"ADMISSIBLE_ANOMALY"</span>{"\n"}
                      <span className="text-[#7B818B]">{"}"}</span>
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
