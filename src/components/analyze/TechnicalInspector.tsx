"use client";

import { useState } from "react";
import type { AnalysisReport } from "@/lib/forensics/types";
import { fmtBytes } from "@/lib/format";

interface TechnicalInspectorProps {
  report: AnalysisReport;
}

export function TechnicalInspector({ report }: TechnicalInspectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);

  const handleCopyHash = () => {
    if (report.hashes?.sha256) {
      navigator.clipboard.writeText(report.hashes.sha256);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.caseCode || "forgify-audit"}-report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl border border-[#1E2127] bg-[#101216] overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full p-5 flex items-center justify-between text-left hover:bg-[#16181D]/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2A2E37] bg-[#0A0B0D] text-[#7B818B]">
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 4h12v12H4zM8 4v12M4 8h12" />
            </svg>
          </div>
          <div>
            <h4 className="text-[14px] font-semibold text-[#E6E8EB]">
              Technical Audit & Cryptographic Signatures
            </h4>
            <p className="text-[12px] text-[#7B818B]">
              Optional forensic metadata, SHA-256 evidence fingerprint, and raw audit log
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[12px] text-[#38bdf8] font-medium hidden sm:inline">
            {isOpen ? "Hide technical data" : "View technical data"}
          </span>
          <svg
            viewBox="0 0 16 16"
            className={`h-4 w-4 text-[#7B818B] transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </div>
      </button>

      {isOpen ? (
        <div className="border-t border-[#1E2127] bg-[#0A0B0D] p-5 space-y-6">
          {/* File Verification Bar */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-3.5">
              <span className="text-[11px] text-[#7B818B] block">File Size</span>
              <span className="text-[13px] font-medium text-[#E6E8EB] mt-0.5 block">
                {fmtBytes(report.file?.sizeBytes || 0)}
              </span>
            </div>
            <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-3.5">
              <span className="text-[11px] text-[#7B818B] block">MIME Container</span>
              <span className="text-[13px] font-medium text-[#E6E8EB] mt-0.5 block">
                {report.file?.mimeType || "image/jpeg"}
              </span>
            </div>
            <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-3.5">
              <span className="text-[11px] text-[#7B818B] block">Forensic Layers Checked</span>
              <span className="text-[13px] font-medium text-[#E6E8EB] mt-0.5 block">
                {report.layers?.length || 11} layers evaluated
              </span>
            </div>
            <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-3.5">
              <span className="text-[11px] text-[#7B818B] block">Case Number</span>
              <span className="text-[13px] font-mono text-[#38bdf8] mt-0.5 block">
                #{report.caseCode || "EXAM-2026"}
              </span>
            </div>
          </div>

          {/* Cryptographic SHA-256 Hash */}
          <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] font-medium text-[#7B818B] uppercase tracking-wider block">
                SHA-256 File Fingerprint (Immutable Proof)
              </span>
              <p className="mt-1 font-mono text-[12px] text-[#E6E8EB] break-all">
                {report.hashes?.sha256 || "N/A"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyHash}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#2A2E37] bg-[#16181D] px-3 py-1.5 text-[12px] font-medium text-[#E6E8EB] hover:border-[#38bdf8]/40"
            >
              {copiedHash ? (
                <>
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-[#10b981]" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3.5 8.5l3 3 6-6" />
                  </svg>
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-[#7B818B]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="5" y="5" width="8" height="8" rx="1.5" />
                    <path d="M3 11V3a1 1 0 011-1h8" />
                  </svg>
                  <span>Copy Hash</span>
                </>
              )}
            </button>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowRawJson((prev) => !prev)}
              className="text-[12.5px] font-medium text-[#7B818B] hover:text-[#E6E8EB] underline underline-offset-4"
            >
              {showRawJson ? "Hide Raw JSON Envelope" : "Inspect Raw JSON Envelope"}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E6E8EB] px-4 py-2 text-[12.5px] font-semibold text-[#0A0B0D] hover:bg-white transition-colors"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 2v8m0 0l-3-3m3 3l3-3M3 14h10" />
              </svg>
              <span>Download Official Audit Report (JSON)</span>
            </button>
          </div>

          {/* Raw JSON viewer */}
          {showRawJson ? (
            <div className="rounded-xl border border-[#1E2127] bg-[#07080A] p-4 overflow-x-auto max-h-96">
              <pre className="font-mono text-[11px] leading-relaxed text-[#9BA1AC]">
                {JSON.stringify(report, null, 2)}
              </pre>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
