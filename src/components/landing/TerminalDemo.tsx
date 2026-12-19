"use client";

import { useState } from "react";

const DEMO_CASES = [
  {
    id: "aadhaar",
    name: "aadhaar-tampered.png",
    label: "Aadhaar UID & Name Splice",
    category: "Identity / Document Splice",
    command: "forgify inspect ./exhibits/aadhaar-tampered.png --calibrate --verbose",
    duration: "64ms",
    verdict: "TAMPERED",
    risk: "0.887",
    confidence: "0.941",
    lines: [
      { text: "$ forgify inspect ./exhibits/aadhaar-tampered.png --calibrate --verbose", type: "input" },
      { text: "[*] Ingesting exhibit: exhibits/aadhaar-tampered.png (1420x960 24bpp PNG)", type: "info" },
      { text: "[*] SHA-256: 9e83b4cf72d8a01f78e4782bbcd3e7127ca9069d5f7f98c9f0b1807d4b2ee598", type: "meta" },
      { text: "[+] Worker 01 [Pixel-ELA]: Calculating residual divergence across 8x8 blocks...", type: "info" },
      { text: "[!] ALERT: Residual energy spike ΔELA=14.8dB in ROI [x: 412, y: 380, w: 290, h: 64]", type: "error" },
      { text: "[+] Worker 02 [Compression]: Auditing discrete cosine transform grid alignment...", type: "info" },
      { text: "[!] ALERT: Double-compression grid boundary offset at phase [4, 0] (IJG QF: 75 -> 92)", type: "warn" },
      { text: "[+] Worker 03 [OCR-Glyphs]: Extracting character strokes for font model validation...", type: "info" },
      { text: "[!] ALERT: Name field glyph stroke variance 2.9x above baseline Aadhaar typography", type: "error" },
      { text: "[+] Worker 04 [SIFT-Clone]: Keypoint descriptors RANSAC cluster search...", type: "info" },
      { text: "[✓] SIFT: No cloned patch matches detected (cluster count: 0, p=0.89)", type: "success" },
      { text: "[*] Logistic opinion pool fusion: Corroborated 3/4 anomalous layers with Platt scaling", type: "info" },
      { text: "[✓] Verdict: TAMPERED | Risk: 0.887 | Confidence: 0.941 | Execution: 64ms", type: "verdict-fail" },
    ],
  },
  {
    id: "pan",
    name: "pan-card-clean.jpg",
    label: "Permanent Account Number Card",
    category: "Government Issued Photo ID",
    command: "forgify inspect ./exhibits/pan-card-clean.jpg --calibrate --verbose",
    duration: "48ms",
    verdict: "GENUINE",
    risk: "0.042",
    confidence: "0.982",
    lines: [
      { text: "$ forgify inspect ./exhibits/pan-card-clean.jpg --calibrate --verbose", type: "input" },
      { text: "[*] Ingesting exhibit: exhibits/pan-card-clean.jpg (1280x800 24bpp JPEG)", type: "info" },
      { text: "[*] SHA-256: 4f128ab9938c01d44fe982b610c4391ea2803b8e72bb3a199023f81e3a19cf72", type: "meta" },
      { text: "[+] Worker 01 [Pixel-ELA]: Error-level analysis variance within baseline tolerance (sigma=1.12)", type: "info" },
      { text: "[+] Worker 02 [Compression]: Single-pass IJG quantization table verified (QF=88)", type: "info" },
      { text: "[+] Worker 03 [OCR-Glyphs]: PAN 10-char alphanumeric syntax and stroke thickness verified", type: "info" },
      { text: "[+] Worker 04 [QR-Payload]: Cross-validating QR payload hash with extracted demographic fields", type: "info" },
      { text: "[✓] QR Checksum matches scanned document fields exactly", type: "success" },
      { text: "[*] Logistic opinion pool fusion: Uniform low residual energy across all 11 detectors", type: "info" },
      { text: "[✓] Verdict: GENUINE | Risk: 0.042 | Confidence: 0.982 | Execution: 48ms", type: "verdict-pass" },
    ],
  },
  {
    id: "payslip",
    name: "salary-slip-tampered.pdf",
    label: "Corporate Monthly Payslip",
    category: "Financial / Income Proof",
    command: "forgify inspect ./exhibits/salary-slip-tampered.pdf --calibrate --verbose",
    duration: "79ms",
    verdict: "TAMPERED",
    risk: "0.934",
    confidence: "0.965",
    lines: [
      { text: "$ forgify inspect ./exhibits/salary-slip-tampered.pdf --calibrate --verbose", type: "input" },
      { text: "[*] Ingesting exhibit: exhibits/salary-slip-tampered.pdf (PDF 1.7 / 1 page)", type: "info" },
      { text: "[*] SHA-256: b3729c118e90f230da76182ef018274a9192b874ef0921827361a9f029e81b2a", type: "meta" },
      { text: "[+] Worker 01 [PDF-Stream]: Auditing object revision history & xref tables...", type: "info" },
      { text: "[!] ALERT: 2 incremental update revisions found; Net Pay text replaced at obj 14 0 R", type: "error" },
      { text: "[+] Worker 02 [Font-Audit]: Helvetica subset embedded font glyph bounding audit...", type: "info" },
      { text: "[!] ALERT: Net salary row character spacing deviates by 14% from document kerning table", type: "warn" },
      { text: "[+] Worker 03 [Semantic-Calc]: Cross-referencing Gross minus Deductions arithmetic...", type: "info" },
      { text: "[!] ALERT: Reconciliation failed. Stated Net: $9,450.00 | Calculated Net: $7,000.00", type: "error" },
      { text: "[*] Logistic opinion pool fusion: Structural, typography, and arithmetic contradictions", type: "info" },
      { text: "[✓] Verdict: TAMPERED | Risk: 0.934 | Confidence: 0.965 | Execution: 79ms", type: "verdict-fail" },
    ],
  },
];

export function TerminalDemo() {
  const [selectedCase, setSelectedCase] = useState(0);
  const [copied, setCopied] = useState(false);

  const active = DEMO_CASES[selectedCase];

  const handleCopy = () => {
    const text = active.lines.map((l) => l.text).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="border-b border-[#1E2127] bg-[#0A0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Section Header (§2.2) */}
        <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
          <div className="md:col-span-6">
            <h2 className="font-sans text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15] text-[#E6E8EB]">
              Inspect exhibits from the CLI.{" "}
              <span className="text-[#9BA1AC]">Real terminal session with stream logs and exit codes.</span>
            </h2>
          </div>
          <div className="md:col-start-8 md:col-span-5 flex flex-col justify-between">
            <p className="font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
              Integrate Forgify into CI/CD pipelines, document ingestion queues, or forensic casework. Stream JSON dossiers or human-readable diagnostics with zero GUI overhead.
            </p>
            <div className="mt-4 font-mono text-[12px] text-[#7B818B]">
              04.0 CLI &amp; STREAM SESSION →
            </div>
          </div>
        </div>

        {/* Case selector tabs */}
        <div className="mt-12 flex flex-wrap items-center gap-2">
          {DEMO_CASES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedCase(idx)}
              className={`rounded-[8px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
                selectedCase === idx
                  ? "border-[#2A2E37] bg-[#16181D] text-[#E6E8EB]"
                  : "border-[#1E2127] bg-[#101216] text-[#7B818B] hover:text-[#9BA1AC]"
              }`}
            >
              <span className="text-[#454B54] mr-1.5">0{idx + 1}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        {/* Concentric Double Border Terminal Frame (§10.1) */}
        <div className="mt-6 rounded-[16px] border border-[#1E2127] bg-[#0D0E11] p-1">
          <div className="rounded-[12px] border border-[#1E2127] bg-[#101216] overflow-hidden">
            {/* Terminal Chrome Bar */}
            <div className="flex items-center justify-between border-b border-[#1E2127] bg-[#121419] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[12px] text-[#7B818B]">
                <span className="text-[#82AAFF]">$</span>
                <span className="text-[#E6E8EB]">forgify-cli</span>
                <span className="text-[#454B54]">—</span>
                <span>{active.label}</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] text-[#7B818B]">
                  latency: <span className="text-[#82AAFF]">{active.duration}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy terminal log"
                  className="font-mono text-[11px] text-[#7B818B] hover:text-[#E6E8EB] transition-colors flex items-center gap-1"
                >
                  {copied ? (
                    <span className="text-[#C3E88D]">copied</span>
                  ) : (
                    <span>copy output</span>
                  )}
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            <pre className="overflow-x-auto p-4 sm:p-5 font-mono text-[12.5px] leading-[1.65] [mask-image:linear-gradient(to_left,transparent,#000_20px)] md:[mask-image:none]">
              <code>
                {active.lines.map((line, lIdx) => {
                  if (line.type === "input") {
                    return (
                      <div key={lIdx} className="text-[#E6E8EB] font-medium">
                        <span className="select-none text-[#7B818B] pr-2">$</span>
                        {line.text.slice(2)}
                      </div>
                    );
                  }
                  if (line.type === "error") {
                    return (
                      <div key={lIdx} className="text-[#F07178]">
                        {line.text}
                      </div>
                    );
                  }
                  if (line.type === "warn") {
                    return (
                      <div key={lIdx} className="text-[#F78C6C]">
                        {line.text}
                      </div>
                    );
                  }
                  if (line.type === "success") {
                    return (
                      <div key={lIdx} className="text-[#C3E88D]">
                        {line.text}
                      </div>
                    );
                  }
                  if (line.type === "verdict-fail") {
                    return (
                      <div key={lIdx} className="mt-2 pt-2 border-t border-[#1E2127] text-[#F07178] font-bold">
                        {line.text}
                      </div>
                    );
                  }
                  if (line.type === "verdict-pass") {
                    return (
                      <div key={lIdx} className="mt-2 pt-2 border-t border-[#1E2127] text-[#C3E88D] font-bold">
                        {line.text}
                      </div>
                    );
                  }
                  if (line.type === "meta") {
                    return (
                      <div key={lIdx} className="text-[#7C8494]">
                        {line.text}
                      </div>
                    );
                  }
                  return (
                    <div key={lIdx} className="text-[#9BA1AC]">
                      {line.text}
                    </div>
                  );
                })}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
