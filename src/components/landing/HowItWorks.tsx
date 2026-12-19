"use client";

import { useState } from "react";

const STAGES = [
  {
    phase: "PHASE 01",
    title: "Container & Stream Ingestion",
    desc: "Exhibits are read as raw byte streams. TIFF, JPEG, and PDF structures are audited for corrupted markers, trailing payload bytes, and metadata timestamp paradoxes before decompression.",
    code: `// Audit container structures before decompression
const container = await engine.container.inspect(buffer);
if (container.hasTrailingPayload) {
  report.flagSuspiciousBytes(container.trailingOffset);
}`,
  },
  {
    phase: "PHASE 02",
    title: "Isolated Layer Interrogation",
    desc: "Eleven independent detector workers execute in memory without shared state. Pixels undergo Error Level Analysis; discrete cosine transforms expose double quantisation; OCR audits glyph stroke physics.",
    code: `// Execute detector workers in isolated threads
const [ela, dct, ocr] = await Promise.all([
  engine.pixel.evaluateResiduals(pixels),
  engine.dct.inspectQuantMatrices(dqt),
  engine.ocr.auditGlyphGeometry(textBlocks),
]);`,
  },
  {
    phase: "PHASE 03",
    title: "Calibrated Evidence Fusion",
    desc: "Individual layer risk probabilities are fed into a logistic opinion pool calibrated on standard CASIA and Coverage benchmarks. An anomaly must survive cross-layer corroboration to trigger an alert.",
    code: `// Weighted opinion pool with Platt scaling
const verdict = engine.fusion.calibrate({
  signals: [ela.risk, dct.risk, ocr.risk],
  prior: 0.05, // Bayesian base rate
});
return verdict.buildEvidenceDossier();`,
  },
];

export function HowItWorks() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyStageCode = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="pipeline" className="border-b border-[#1E2127] bg-[#0A0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Section Header (§2.2) */}
        <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
          <div className="md:col-span-6">
            <h2 className="font-sans text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15] text-[#E6E8EB]">
              Three deterministic phases.{" "}
              <span className="text-[#9BA1AC]">From raw bytes to court-grade dossier.</span>
            </h2>
          </div>
          <div className="md:col-start-8 md:col-span-5 flex flex-col justify-between">
            <p className="font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
              Every exhibit is treated as untrusted adversarial input. Detectors evaluate independent representations of the same document so an attacker cannot spoof the pipeline with single-domain tricks.
            </p>
            <div className="mt-4 font-mono text-[12px] text-[#7B818B]">
              02.0 INGESTION &amp; PIPELINE →
            </div>
          </div>
        </div>

        {/* 3 Columns separated by vertical hairline rules (§9: prefer vertical rules to boxed cards) */}
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-0">
          {STAGES.map((stage, idx) => (
            <div
              key={stage.phase}
              className={`flex flex-col justify-between ${
                idx > 0 ? "md:border-l md:border-[#1E2127] md:pl-8 lg:pl-10" : ""
              } ${idx < 2 ? "md:pr-8 lg:pr-10" : ""}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium text-[#82AAFF] tracking-wider">
                    {stage.phase}
                  </span>
                  <span className="font-mono text-[11px] text-[#454B54]">0{idx + 1}/03</span>
                </div>

                <h3 className="mt-3 font-sans text-[17px] font-medium text-[#E6E8EB]">
                  {stage.title}
                </h3>

                <p className="mt-3 font-sans text-[13.5px] leading-[1.6] text-[#9BA1AC]">
                  {stage.desc}
                </p>
              </div>

              {/* Code sample with hairline border in bg-surface */}
              <div className="mt-6 rounded-[8px] border border-[#1E2127] bg-[#101216] p-3">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#1E2127]/60">
                  <span className="font-mono text-[11px] text-[#7B818B]">api_sample.ts</span>
                  <button
                    type="button"
                    onClick={() => copyStageCode(stage.code, idx)}
                    aria-label={`Copy ${stage.title} code`}
                    className="font-mono text-[11px] text-[#7B818B] hover:text-[#E6E8EB] transition-colors"
                  >
                    {copiedIndex === idx ? (
                      <span className="text-[#C3E88D]">copied</span>
                    ) : (
                      <span>copy</span>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto font-mono text-[11.5px] leading-[1.6] text-[#E6E8EB] select-text">
                  <code>{stage.code}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
