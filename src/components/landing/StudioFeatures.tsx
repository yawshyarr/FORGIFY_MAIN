"use client";

import { useState } from "react";

export function StudioFeatures() {
  // Card 1 state: Layer view mode (clean, heatmap, noise)
  const [elaMode, setElaMode] = useState<"clean" | "ela" | "prnu">("ela");

  // Card 2 state: Selected timeline anomaly
  const [selectedParadox, setSelectedParadox] = useState<number>(1);

  // Card 3 state: Stroke inspection toggle/hover
  const [isHoveringGlyph, setIsHoveringGlyph] = useState(false);

  // Card 4 state: Toggle between Tampered Document output vs Genuine Document output
  const [sampleVerdict, setSampleVerdict] = useState<"tampered" | "genuine">("tampered");

  const paradoxDescriptions = [
    "Verified: Shot on iPhone camera hardware.",
    "Flagged: Re-saved in desktop Photoshop.",
    "Conflict: Modified before it was created.",
  ];

  return (
    <section id="detectors" className="scroll-mt-16 relative border-b border-[#1E2127] bg-[#0A0B0D] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#82AAFF]/30 bg-[#82AAFF]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#82AAFF]">
            Detection Highlights
          </span>

          <h2 className="header-gradient-text mt-4 font-sans text-[36px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.12]">
            Catch hidden edits in{" "}
            <span className="font-serif italic font-normal">
              every document.
            </span>
          </h2>

          <p className="mt-3 font-sans text-[16px] leading-[1.6] text-[#9BA1AC]">
            From altered invoices to fake IDs, see exactly what changed in seconds with clear visual proof.
          </p>
        </div>

        {/* 2x2 Forensic Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* ── CARD 1: Altered Numbers & Amounts ── */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1E2127] bg-[#101216] p-6 lg:p-7 transition-colors hover:border-[#2A2E37]">
            {/* Visual Preview Box */}
            <div className="relative h-[260px] w-full rounded-xl border border-[#1E2127] bg-[#0D0E11] p-4 terminal-grid flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#1E2127] pb-2 font-mono text-[11px] text-[#7B818B]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#82AAFF] animate-pulse" />
                  <span>INVOICE AMOUNT SCAN</span>
                </span>
                <span className="text-[10px] text-[#82AAFF] font-semibold">LIVE</span>
              </div>

              {/* Exhibit */}
              <div className="flex items-center justify-center flex-1 my-2">
                {elaMode === "clean" && (
                  <div className="rounded-lg border border-[#2A2E37] bg-[#16181D] px-6 py-4 shadow-md text-center">
                    <div className="text-[10.5px] font-mono text-[#7B818B] uppercase tracking-wider">Total Amount Due</div>
                    <div className="font-mono text-2xl font-bold text-[#E6E8EB] mt-1">₹94,500.00</div>
                    <div className="text-[11px] font-mono text-[#666D7A] mt-1.5">Looks untouched to human eyes</div>
                  </div>
                )}

                {elaMode === "ela" && (
                  <div className="relative inline-block border-2 border-[#82AAFF] p-2 bg-[#82AAFF]/10 transition-all duration-300">
                    <div className="absolute -top-6.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#82AAFF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A0B0D] shadow-md">
                      Modified Amount Detected
                    </div>

                    <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
                    <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
                    <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />
                    <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#0A0B0D] bg-[#82AAFF]" />

                    <div className="flex items-center gap-2.5 rounded bg-[#0A0B0D] px-4 py-2 font-mono text-lg border border-[#82AAFF]/40">
                      <span className="text-[#82AAFF] font-bold drop-shadow-[0_0_8px_rgba(130,170,255,0.7)]">
                        ₹94,500.00
                      </span>
                      <span className="rounded bg-[#82AAFF]/20 px-1.5 py-0.5 text-[#82AAFF] text-[10px] font-semibold">
                        EDITED
                      </span>
                    </div>
                  </div>
                )}

                {elaMode === "prnu" && (
                  <div className="rounded-lg border border-[#82AAFF]/40 bg-[#0A0D18] px-6 py-4 shadow-md text-center">
                    <div className="text-[10.5px] font-mono text-[#82AAFF] uppercase tracking-wider">Pixel Noise Scan</div>
                    <div className="font-mono text-base font-bold text-[#82AAFF] mt-1">Noise Discontinuity</div>
                    <div className="text-[11px] font-mono text-[#7B818B] mt-1.5">Hidden pixel compression mismatch</div>
                  </div>
                )}
              </div>

              {/* Layer Controls */}
              <div className="rounded-lg border border-[#1E2127] bg-[#16181D]/90 p-2 backdrop-blur-sm">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#7B818B]">View:</span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { id: "clean", label: "Normal" },
                      { id: "ela", label: "Highlight" },
                      { id: "prnu", label: "Noise" },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setElaMode(btn.id as "clean" | "ela" | "prnu")}
                        className={`rounded px-2.5 py-1 transition-colors ${
                          elaMode === btn.id
                            ? "bg-[#82AAFF] font-bold text-[#0A0B0D]"
                            : "text-[#9BA1AC] hover:text-[#E6E8EB] hover:bg-[#1E2127]"
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="font-sans text-[18px] font-medium text-[#E6E8EB]">
                Altered Numbers &amp; Dates
              </h3>
              <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#9BA1AC]">
                Spot forged totals and swapped dates. Invisible pixel flaws expose edits human eyes miss.
              </p>
            </div>
          </div>

          {/* ── CARD 2: Hidden File History & Software Traces ── */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1E2127] bg-[#101216] p-6 lg:p-7 transition-colors hover:border-[#2A2E37]">
            {/* Visual Preview Box */}
            <div className="relative h-[260px] w-full rounded-xl border border-[#1E2127] bg-[#0D0E11] p-4 terminal-grid flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#1E2127] pb-2 font-mono text-[11px] text-[#7B818B]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#82AAFF] animate-pulse" />
                  <span>FILE HISTORY AUDIT</span>
                </span>
                <span className="text-[10px] text-[#82AAFF] font-semibold">1 ANOMALY</span>
              </div>

              {/* Timeline items */}
              <div className="space-y-1.5 my-auto">
                {[
                  {
                    id: 0,
                    label: "Creation Date",
                    value: "Aug 14 · iPhone 15 Camera",
                    tag: "ORIGINAL",
                    isWarning: false,
                  },
                  {
                    id: 1,
                    label: "Editing Tool",
                    value: "Adobe Photoshop 2025",
                    tag: "FLAGGED",
                    isWarning: true,
                  },
                  {
                    id: 2,
                    label: "Timeline Check",
                    value: "Saved before creation date",
                    tag: "FAKE DATE",
                    isWarning: true,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedParadox(item.id)}
                    className={`w-full rounded-lg border p-2 text-left font-mono text-xs transition-colors flex items-center justify-between ${
                      selectedParadox === item.id
                        ? "border-[#82AAFF] bg-[#82AAFF]/10 text-[#E6E8EB]"
                        : "border-[#1E2127] bg-[#16181D]/80 text-[#9BA1AC] hover:border-[#2A2E37]"
                    }`}
                  >
                    <div>
                      <div className="text-[10px] text-[#7B818B]">{item.label}</div>
                      <div className="font-semibold text-[11.5px] mt-0.5">{item.value}</div>
                    </div>
                    <span
                      className={`text-[9.5px] px-1.5 py-0.5 rounded font-semibold ${
                        item.isWarning
                          ? "bg-[#82AAFF]/20 text-[#82AAFF] border border-[#82AAFF]/30"
                          : "bg-[#C3E88D]/20 text-[#C3E88D] border border-[#C3E88D]/30"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>

              <div className="text-[11px] font-mono text-[#9BA1AC] text-center pt-1.5 border-t border-[#1E2127] truncate">
                {paradoxDescriptions[selectedParadox]}
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="font-sans text-[18px] font-medium text-[#E6E8EB]">
                Hidden File History
              </h3>
              <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#9BA1AC]">
                Catch files edited in Photoshop or Canva. Exposes fake timestamps and hidden revision traces.
              </p>
            </div>
          </div>

          {/* ── CARD 3: Mismatched ID Fonts & Numbers ── */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1E2127] bg-[#101216] p-6 lg:p-7 transition-colors hover:border-[#2A2E37]">
            {/* Visual Preview Box */}
            <div
              className="relative h-[260px] w-full rounded-xl border border-[#1E2127] bg-[#0D0E11] p-4 terminal-grid flex flex-col items-center justify-center cursor-crosshair overflow-hidden"
              onMouseEnter={() => setIsHoveringGlyph(true)}
              onMouseLeave={() => setIsHoveringGlyph(false)}
            >
              <div className="relative flex flex-col items-center w-full max-w-[320px]">
                <div className="text-[10.5px] font-mono text-[#7B818B] mb-2 uppercase tracking-wider">
                  Government ID Font Check
                </div>

                <div className="relative py-3.5 px-5 rounded-lg border border-[#2A2E37] bg-[#16181D] shadow-lg w-full text-center">
                  <div className="font-mono text-2xl font-bold tracking-wider text-[#E6E8EB]">
                    PAN: ABCDE
                    <span className="relative inline-block text-[#82AAFF] bg-[#82AAFF]/15 px-1.5 rounded">
                      1234
                      <span className="absolute -top-1 left-0 right-0 h-0.5 bg-[#82AAFF]" />
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#82AAFF]" />
                    </span>
                    F
                  </div>

                  {/* Measurement Callout Badge */}
                  <div className="mt-3 flex items-center justify-center gap-2 font-mono text-[10.5px]">
                    <span className="rounded bg-[#82AAFF] px-2 py-0.5 font-bold text-[#0A0B0D]">
                      Font Mismatch
                    </span>
                    <span className="text-[#82AAFF]">
                      1.8px Drift
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-full border border-[#1E2127] bg-[#101216] px-3.5 py-1 font-mono text-[11px] text-[#7B818B]">
                  <span className="text-[#82AAFF]">●</span>
                  <span>
                    {isHoveringGlyph
                      ? "Arial pasted over official template font"
                      : "Hover to inspect font alignment"}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="font-sans text-[18px] font-medium text-[#E6E8EB]">
                Mismatched ID Fonts
              </h3>
              <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#9BA1AC]">
                Catch pasted-over names and digits. Instantly flags font, thickness, and alignment mismatches.
              </p>
            </div>
          </div>

          {/* ── CARD 4: Instant Risk Verdict (Actual Project Output) ── */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1E2127] bg-[#101216] p-6 lg:p-7 transition-colors hover:border-[#2A2E37]">
            {/* Visual Preview Box */}
            <div className="relative h-[260px] w-full rounded-xl border border-[#1E2127] bg-[#0D0E11] p-4 terminal-grid flex flex-col justify-between overflow-hidden">
              {/* Header inside preview */}
              <div className="flex items-center justify-between border-b border-[#1E2127] pb-2 font-mono text-[11px] text-[#7B818B]">
                <span className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full animate-pulse ${
                      sampleVerdict === "tampered" ? "bg-[#f07178]" : "bg-[#10b981]"
                    }`}
                  />
                  <span>FORENSIC VERDICT</span>
                </span>
                <span className="font-mono text-[10px] text-[#7B818B]">#EXAM-2026</span>
              </div>

              {/* Main Result Display */}
              <div className="my-auto">
                {sampleVerdict === "tampered" ? (
                  <div className="rounded-xl border border-[#f07178]/30 bg-[#f07178]/5 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#f07178]/15 border border-[#f07178]/30 text-[#f07178]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#f07178]" />
                          Tampering Detected
                        </span>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#f07178]">
                        87% Risk
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[10.5px]">
                      <div className="rounded bg-[#0A0B0D] p-1.5 border border-[#1E2127]">
                        <div className="text-[#7B818B] text-[9.5px]">Pixels</div>
                        <div className="text-[#f07178] font-semibold mt-0.5">Altered</div>
                      </div>
                      <div className="rounded bg-[#0A0B0D] p-1.5 border border-[#1E2127]">
                        <div className="text-[#7B818B] text-[9.5px]">Software</div>
                        <div className="text-[#f07178] font-semibold mt-0.5">Photoshop</div>
                      </div>
                      <div className="rounded bg-[#0A0B0D] p-1.5 border border-[#1E2127]">
                        <div className="text-[#7B818B] text-[9.5px]">Font</div>
                        <div className="text-[#f07178] font-semibold mt-0.5">Mismatch</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#10b981]/30 bg-[#10b981]/5 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#10b981]/15 border border-[#10b981]/30 text-[#10b981]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                          Verified Authentic
                        </span>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#10b981]">
                        0% Risk
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[10.5px]">
                      <div className="rounded bg-[#0A0B0D] p-1.5 border border-[#1E2127]">
                        <div className="text-[#7B818B] text-[9.5px]">Pixels</div>
                        <div className="text-[#10b981] font-semibold mt-0.5">Clean</div>
                      </div>
                      <div className="rounded bg-[#0A0B0D] p-1.5 border border-[#1E2127]">
                        <div className="text-[#7B818B] text-[9.5px]">Software</div>
                        <div className="text-[#10b981] font-semibold mt-0.5">Original</div>
                      </div>
                      <div className="rounded bg-[#0A0B0D] p-1.5 border border-[#1E2127]">
                        <div className="text-[#7B818B] text-[9.5px]">Font</div>
                        <div className="text-[#10b981] font-semibold mt-0.5">Matched</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Sample Switcher */}
              <div className="flex items-center justify-between rounded-lg border border-[#1E2127] bg-[#16181D] px-3 py-1.5 font-mono text-[11px]">
                <span className="text-[#7B818B]">Sample:</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSampleVerdict("tampered")}
                    className={`rounded px-2.5 py-1 transition-colors ${
                      sampleVerdict === "tampered"
                        ? "bg-[#f07178] font-bold text-[#0A0B0D]"
                        : "text-[#9BA1AC] hover:text-[#E6E8EB] hover:bg-[#1E2127]"
                    }`}
                  >
                    Tampered File
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleVerdict("genuine")}
                    className={`rounded px-2.5 py-1 transition-colors ${
                      sampleVerdict === "genuine"
                        ? "bg-[#10b981] font-bold text-[#0A0B0D]"
                        : "text-[#9BA1AC] hover:text-[#E6E8EB] hover:bg-[#1E2127]"
                    }`}
                  >
                    Clean File
                  </button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="font-sans text-[18px] font-medium text-[#E6E8EB]">
                Instant Risk Verdict
              </h3>
              <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#9BA1AC]">
                Get a clear genuine or fake verdict in seconds. Simple score, zero guesswork, full proof.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
