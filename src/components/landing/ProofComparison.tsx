"use client";

import { useState } from "react";

export function ProofComparison() {
  const [activeView, setActiveView] = useState<"clean" | "heatmap" | "telemetry">("heatmap");

  return (
    <section className="relative border-b border-[#1E2127] bg-[#0A0B0D] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Headline with serif italic word */}
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#82AAFF]/30 bg-[#82AAFF]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#82AAFF]">
            Evidence Standards
          </span>

          <h2 className="header-gradient-text mt-4 font-sans text-[36px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.12]">
            Forensics is a{" "}
            <span className="font-serif italic font-normal">
              proof,
            </span>{" "}
            not a black box.
          </h2>

          <p className="mt-3 font-sans text-[16px] leading-[1.6] text-[#9BA1AC]">
            Forensic examiners, fraud risk officers, and legal teams inspect the exact signal telemetry and reproducible logs. Nothing to guess, nothing to hallucinate.
          </p>
        </div>

        {/* Before vs With Forgify Two-Column Comparison */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Traditional Black Box */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[#7B818B]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1E2127] text-[#7B818B] font-bold text-[10px]">
                ✕
              </span>
              <span>Traditional generic AI detectors</span>
            </div>

            <div className="mt-6 space-y-4 font-sans text-[14.5px] text-[#7B818B]">
              <div className="border-b border-[#1E2127] pb-3 text-[#9BA1AC]">
                Uncalibrated single &quot;99% fake&quot; score with zero reasoning
              </div>
              <div className="border-b border-[#1E2127] pb-3 text-[#9BA1AC]">
                Screenshots and ad-hoc redlines pasted into review queues
              </div>
              <div className="border-b border-[#1E2127] pb-3 italic text-[#7B818B]">
                &quot;Is this artifact compression noise or intentional fraud?&quot;
              </div>
              <div className="text-[#7B818B]">
                High false-positive rate on scanned IDs and WhatsApp compressions
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#1E2127] bg-[#101216]/60 p-4 font-mono text-xs text-[#7B818B]">
              <div className="text-[#9BA1AC] font-semibold mb-1">Legacy Result:</div>
              <div className="text-red-400/80">Result: FAKE (Probability: 0.98)</div>
              <div className="text-[11px] mt-1 text-[#666D7A]">
                No localized coordinates. No signal logs. Inadmissible in compliance audits.
              </div>
            </div>
          </div>

          {/* Right Column: With Forgify (Interactive Forensic Document Inspector) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[#82AAFF] mb-3">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#82AAFF] text-[#0A0B0D] font-bold text-[10px]">
                ✓
              </span>
              <span>With Forgify multi-layer evidence inspector</span>
            </div>

            {/* Interactive Forensic Inspector Component */}
            <div className="rounded-2xl border border-[#1E2127] bg-[#101216] overflow-hidden shadow-2xl">
              {/* Header Bar with View Switcher */}
              <div className="flex flex-wrap items-center justify-between border-b border-[#1E2127] bg-[#14161C] px-4 py-3 gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C3E88D]" />
                  <span className="font-mono text-xs font-semibold text-[#E6E8EB]">
                    EXHIBIT EX-2026-0814
                  </span>
                  <span className="text-[#454B54]">·</span>
                  <span className="font-mono text-[11px] text-[#7B818B]">
                    Salary Verification Slip
                  </span>
                </div>

                {/* View Switcher Tabs */}
                <div className="flex items-center gap-1 rounded-lg border border-[#1E2127] bg-[#0A0B0D] p-1 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setActiveView("clean")}
                    className={`rounded px-2.5 py-1 transition-colors ${
                      activeView === "clean"
                        ? "bg-[#1E2127] font-semibold text-[#E6E8EB]"
                        : "text-[#7B818B] hover:text-[#E6E8EB]"
                    }`}
                  >
                    Clean Exhibit
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView("heatmap")}
                    className={`rounded px-2.5 py-1 transition-colors flex items-center gap-1.5 ${
                      activeView === "heatmap"
                        ? "bg-[#82AAFF] font-semibold text-[#0A0B0D]"
                        : "text-[#7B818B] hover:text-[#E6E8EB]"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    ELA Heatmap
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView("telemetry")}
                    className={`rounded px-2.5 py-1 transition-colors ${
                      activeView === "telemetry"
                        ? "bg-[#82AAFF] font-semibold text-[#0A0B0D]"
                        : "text-[#7B818B] hover:text-[#E6E8EB]"
                    }`}
                  >
                    Telemetry Log
                  </button>
                </div>
              </div>

              {/* Document Canvas Display */}
              <div className="relative min-h-[300px] p-6 terminal-grid bg-[#0D0E11] flex flex-col justify-center">
                {activeView === "clean" && (
                  /* Clean View: Appears normal to the naked eye */
                  <div className="mx-auto w-full max-w-md rounded-xl border border-[#2A2E37] bg-[#16181D] p-5 shadow-lg">
                    <div className="flex items-center justify-between border-b border-[#1E2127] pb-3 text-xs">
                      <div>
                        <div className="font-mono font-bold text-[#E6E8EB]">VERMA LOGISTICS PVT LTD</div>
                        <div className="text-[10px] text-[#7B818B]">TAX INVOICE &amp; REMUNERATION CERTIFICATE</div>
                      </div>
                      <div className="font-mono text-[11px] text-[#82AAFF]">EX-0814</div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <div className="text-[#7B818B] text-[10px] font-mono">EMPLOYEE NAME</div>
                        <div className="font-mono text-[#E6E8EB]">Rohit S. Verma</div>
                      </div>
                      <div>
                        <div className="text-[#7B818B] text-[10px] font-mono">PAN CARD REF</div>
                        <div className="font-mono text-[#E6E8EB]">ABCDE1234F</div>
                      </div>
                      <div>
                        <div className="text-[#7B818B] text-[10px] font-mono">ISSUE DATE</div>
                        <div className="font-mono text-[#E6E8EB]">14-Aug-2026</div>
                      </div>
                      <div>
                        <div className="text-[#7B818B] text-[10px] font-mono">NET PAY DISBURSED</div>
                        <div className="font-mono text-[#E6E8EB] font-bold">₹1,94,500.00</div>
                      </div>
                    </div>

                    <div className="mt-4 rounded border border-[#1E2127] bg-[#101216] px-3 py-2 text-center font-mono text-[11px] text-[#7B818B]">
                      👁 Naked-eye preview: No visible editing artifacts. Click &quot;ELA Heatmap&quot; above to inspect.
                    </div>
                  </div>
                )}

                {activeView === "heatmap" && (
                  /* ELA Heatmap View: Reveals Spliced Net Pay Field */
                  <div className="mx-auto w-full max-w-md rounded-xl border border-[#2A2E37] bg-[#0A0D14] p-5 shadow-2xl relative overflow-hidden">
                    {/* Darkened document structure with subtle noise */}
                    <div className="flex items-center justify-between border-b border-[#1E2127]/60 pb-3 text-xs opacity-60">
                      <div>
                        <div className="font-mono font-bold text-[#7B818B]">VERMA LOGISTICS PVT LTD</div>
                        <div className="text-[10px] text-[#454B54]">TAX INVOICE &amp; REMUNERATION CERTIFICATE</div>
                      </div>
                      <div className="font-mono text-[11px] text-[#454B54]">EX-0814</div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs opacity-60">
                      <div>
                        <div className="text-[#454B54] text-[10px] font-mono">EMPLOYEE NAME</div>
                        <div className="font-mono text-[#7B818B]">Rohit S. Verma</div>
                      </div>
                      <div>
                        <div className="text-[#454B54] text-[10px] font-mono">PAN CARD REF</div>
                        <div className="font-mono text-[#7B818B]">ABCDE1234F</div>
                      </div>
                      <div>
                        <div className="text-[#454B54] text-[10px] font-mono">ISSUE DATE</div>
                        <div className="font-mono text-[#7B818B]">14-Aug-2026</div>
                      </div>
                      <div className="relative">
                        <div className="text-[#82AAFF] text-[10px] font-mono font-bold">
                          NET PAY DISBURSED
                        </div>
                      </div>
                    </div>

                    {/* Highly illuminated tampered region with blue bounding box & corner handles */}
                    <div className="mt-2 relative">
                      <div className="relative rounded border-2 border-[#82AAFF] bg-[#82AAFF]/15 p-2.5 transition-all">
                        {/* Corner reticle handles */}
                        <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
                        <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
                        <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
                        <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />

                        {/* Floating Telemetry Badge */}
                        <div className="absolute -top-4 right-2 rounded bg-[#82AAFF] px-2 py-0.5 font-mono text-[9px] font-bold text-[#0A0B0D] shadow-md uppercase">
                          ΔELA: +14.8 dB · Resaved Patch
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="font-mono text-sm font-bold text-[#82AAFF] tracking-wider drop-shadow-[0_0_8px_rgba(130,170,255,0.6)]">
                            ₹1,94,500.00
                          </span>
                          <span className="rounded bg-[#82AAFF]/20 px-2 py-0.5 font-mono text-[10px] text-[#82AAFF] font-semibold border border-[#82AAFF]/40">
                            CONFIRMED SPLICING
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded border border-[#82AAFF]/30 bg-[#82AAFF]/5 px-3 py-2 text-xs font-mono text-[#82AAFF]">
                      <span>Original Background: 2.1 dB</span>
                      <span className="font-bold">Modified Region: 16.9 dB (+14.8 dB spike)</span>
                    </div>
                  </div>
                )}

                {activeView === "telemetry" && (
                  /* Telemetry View: 3 Independent Corroborating Signals */
                  <div className="mx-auto w-full max-w-md space-y-3">
                    <div className="rounded-xl border border-[#1E2127] bg-[#16181D] p-3.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-[#E6E8EB] font-medium">1. Error Level Analysis (ELA)</span>
                        <span className="text-[#82AAFF] font-bold">+14.8 dB Divergence</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1E2127] overflow-hidden">
                        <div className="h-full bg-[#82AAFF] w-[88%]" />
                      </div>
                      <div className="mt-1 text-[10.5px] text-[#7B818B]">
                        Severe compression discrepancy. High frequency residual noise confirms re-saved layer.
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#1E2127] bg-[#16181D] p-3.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-[#E6E8EB] font-medium">2. Font Stroke Geometry</span>
                        <span className="text-[#82AAFF] font-bold">2.9× Stroke Variance</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1E2127] overflow-hidden">
                        <div className="h-full bg-[#82AAFF] w-[75%]" />
                      </div>
                      <div className="mt-1 text-[10.5px] text-[#7B818B]">
                        Digit &quot;1&quot; and &quot;9&quot; use Arial 12pt with 1.4px stroke width inside a standard 0.85px OCR-B form.
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#1E2127] bg-[#16181D] p-3.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-[#E6E8EB] font-medium">3. JPEG Quantization Table</span>
                        <span className="text-[#82AAFF] font-bold">Dual Q-Table Signature</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1E2127] overflow-hidden">
                        <div className="h-full bg-[#82AAFF] w-[92%]" />
                      </div>
                      <div className="mt-1 text-[10.5px] text-[#7B818B]">
                        Primary image compressed with IJG Q85. Inserted salary token compressed with Adobe Photoshop Q95.
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Forensic Admissibility Strip */}
              <div className="flex flex-wrap items-center justify-between border-t border-[#1E2127] bg-[#14161C] px-5 py-3 gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#82AAFF]/40 bg-[#82AAFF]/15 px-3 py-1 font-mono text-xs font-semibold text-[#82AAFF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#82AAFF] animate-pulse" />
                    ADMISSIBLE TAMPER DETECTED
                  </span>
                  <span className="font-mono text-xs text-[#9BA1AC]">
                    Corroborated across 3 independent detectors
                  </span>
                </div>

                <div className="font-mono text-[11px] text-[#7B818B]">
                  SHA-256: 7f83b1...c29a
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
