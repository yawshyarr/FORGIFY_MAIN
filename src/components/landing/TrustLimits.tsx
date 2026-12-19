"use client";

const LIMITATIONS = [
  {
    title: "Extreme Downsampled Screen Captures",
    condition: "Social media screenshots (<800px width)",
    impact: "Severe spatial downsampling strips sensor photo-response non-uniformity (PRNU) and eliminates high-frequency noise variance.",
    mitigation: "The engine reduces pixel layer weighting and pivots verification to container byte structures, font glyph baseline alignment, and semantic deduction reconciliation.",
    code: "engine.weights.downweight('pixel_ela', factor=0.25)",
  },
  {
    title: "Multi-Generation Lossy Re-Compression",
    condition: "Files re-encoded 4+ times through messaging apps",
    impact: "Coarse quantization matrices erase error-level residuals (ELA) across the canvas, normalizing energy distribution.",
    mitigation: "JPEG DCT grid phase archaeology flags the compression history generation, while OCR stroke geometry and layout bounding models maintain verification integrity.",
    code: "engine.dct.flagCompressionGeneration(count > 3)",
  },
  {
    title: "Physical Analogue Document Tampering",
    condition: "Physically pasted paper subsequently scanned",
    impact: "The flatbed scanner creates a single uniform JPEG compression cycle across the physical composite document.",
    mitigation: "Requires reference-assisted template comparison to detect margin misalignment, font model variance, and emblem distortion.",
    code: "engine.template.compareAnchorPositions(referenceModel)",
  },
  {
    title: "Lossless Text & Vector Re-Render",
    condition: "Direct PDF object substitution without rasterization",
    impact: "No pixel compression artifacts exist to measure; pixel-level detectors will register false-negative clean states.",
    mitigation: "PDF xref byte-stream parsing traverses object revision histories, xref tables, and font descriptor subsets to expose overwritten text objects.",
    code: "engine.pdf.inspectObjectRevisions(stream)",
  },
];

export function TrustLimits() {
  return (
    <section id="limits" className="border-b border-[#1E2127] bg-[#0A0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Section Header (§2.2) */}
        <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
          <div className="md:col-span-6">
            <h2 className="font-sans text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15] text-[#E6E8EB]">
              Honest limits.{" "}
              <span className="text-[#9BA1AC]">Defensible boundaries where signals degrade.</span>
            </h2>
          </div>
          <div className="md:col-start-8 md:col-span-5 flex flex-col justify-between">
            <p className="font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
              Any forensic system claiming 100% accuracy on every image is scientifically ungrounded. Forgify reports exact confidence intervals and applies defensive fallback rules when physical signals fade.
            </p>
            <div className="mt-4 font-mono text-[12px] text-[#7B818B]">
              07.0 SPECIFICATION &amp; BOUNDS →
            </div>
          </div>
        </div>

        {/* Definition List with Hairlines (§9: beats a card grid for evidence) */}
        <div className="mt-14 rounded-[12px] border border-[#1E2127] bg-[#101216] overflow-hidden">
          <dl className="divide-y divide-[#1E2127]">
            {LIMITATIONS.map((lim, idx) => (
              <div
                key={lim.title}
                className="grid gap-4 p-5 sm:p-6 sm:grid-cols-12 items-start transition-colors hover:bg-[#14161C]"
              >
                {/* Left Column: Term & condition */}
                <dt className="sm:col-span-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#82AAFF]">
                    <span>BOUND 0{idx + 1}</span>
                  </div>
                  <div className="mt-1 font-sans text-[15.5px] font-medium text-[#E6E8EB]">
                    {lim.title}
                  </div>
                  <div className="mt-1 font-mono text-[11.5px] text-[#7B818B]">
                    {lim.condition}
                  </div>
                </dt>

                {/* Right Column: Impact, mitigation & engine fallback */}
                <dd className="sm:col-span-8 flex flex-col justify-between">
                  <div>
                    <p className="font-sans text-[13.5px] leading-[1.6] text-[#9BA1AC]">
                      <span className="text-[#E6E8EB] font-medium">Degradation: </span>
                      {lim.impact}
                    </p>
                    <p className="mt-2 font-sans text-[13.5px] leading-[1.6] text-[#9BA1AC]">
                      <span className="text-[#C3E88D] font-medium">Mitigation: </span>
                      {lim.mitigation}
                    </p>
                  </div>

                  <div className="mt-3">
                    <code className="inline-block rounded border border-[#1E2127] bg-[#0A0B0D] px-2.5 py-1 font-mono text-[11.5px] text-[#82AAFF]">
                      {lim.code}
                    </code>
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
