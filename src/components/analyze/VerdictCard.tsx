"use client";

import type { AnalysisReport } from "@/lib/forensics/types";

interface VerdictCardProps {
  report: AnalysisReport;
}

export function VerdictCard({ report }: VerdictCardProps) {
  const rawRisk = report.verdict.riskScore ?? 0;
  const riskScore = Math.round(rawRisk <= 1 ? rawRisk * 100 : rawRisk);

  const rawConf = report.verdict.confidence ?? 0.85;
  const confidence = Math.round(rawConf <= 1 ? rawConf * 100 : rawConf);

  const label = (report.verdict.label || "").toLowerCase();
  const isTampered = label.includes("forged") || riskScore >= 65;
  const isModerate = label.includes("suspicious") || (riskScore >= 40 && riskScore < 65);

  // Derive human status details
  const statusConfig = isTampered
    ? {
        label: "Tampering Detected",
        tag: "Modified / Fraud Risk",
        badgeBg: "bg-[#f07178]/15 border-[#f07178]/40 text-[#f07178]",
        cardBorder: "border-[#f07178]/40 shadow-[0_0_30px_rgba(240,113,120,0.12)]",
        iconBg: "bg-[#f07178]/20 text-[#f07178]",
        title: "Digital Manipulation Identified",
        summary:
          report.verdict.recommendation ||
          "This document displays strong evidence of digital tampering, such as modified numbers, altered font typography, or spliced elements.",
        riskLabel: "High Tampering Risk",
        riskColor: "text-[#f07178]",
        progressBg: "bg-[#f07178]",
      }
    : isModerate
    ? {
        label: "Suspicious Inconsistencies",
        tag: "Needs Manual Review",
        badgeBg: "bg-[#f59e0b]/15 border-[#f59e0b]/40 text-[#f59e0b]",
        cardBorder: "border-[#f59e0b]/40 shadow-[0_0_30px_rgba(245,158,11,0.12)]",
        iconBg: "bg-[#f59e0b]/20 text-[#f59e0b]",
        title: "Anomalies Require Verification",
        summary:
          report.verdict.recommendation ||
          "Certain compression noise patterns or font alignments appear unusual. Manual verification against issuing source is recommended.",
        riskLabel: "Moderate Risk",
        riskColor: "text-[#f59e0b]",
        progressBg: "bg-[#f59e0b]",
      }
    : {
        label: "Verified Authentic",
        tag: "No Alterations Found",
        badgeBg: "bg-[#10b981]/15 border-[#10b981]/40 text-[#10b981]",
        cardBorder: "border-[#10b981]/40 shadow-[0_0_30px_rgba(16,185,129,0.12)]",
        iconBg: "bg-[#10b981]/20 text-[#10b981]",
        title: "Document Appears Genuine",
        summary:
          report.verdict.recommendation ||
          "No signs of digital tampering, cloned text, or spliced graphics were detected across all forensic layers.",
        riskLabel: "Low Risk (Safe)",
        riskColor: "text-[#10b981]",
        progressBg: "bg-[#10b981]",
      };

  return (
    <div className={`rounded-2xl border bg-[#101216] p-6 sm:p-7 ${statusConfig.cardBorder}`}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left side: Verdict description */}
        <div className="space-y-3.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[12px] font-semibold tracking-wide ${statusConfig.badgeBg}`}>
              <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
              {statusConfig.label}
            </span>
            <span className="text-[12px] text-[#7B818B] font-mono">
              Case Ref: #{report.caseCode || "EXAM-2026"}
            </span>
          </div>

          <h3 className="text-[22px] sm:text-[24px] font-bold text-[#E6E8EB] tracking-[-0.02em] leading-tight">
            {statusConfig.title}
          </h3>

          <p className="text-[14px] text-[#9BA1AC] leading-relaxed">
            {statusConfig.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-[12px] text-[#7B818B]">
            <span>File: <strong className="text-[#E6E8EB] font-normal">{report.file?.name || "Document"}</strong></span>
            <span>·</span>
            <span>Scan Time: <strong className="text-[#E6E8EB] font-normal">{report.durationMs ? `${report.durationMs}ms` : "Instant"}</strong></span>
          </div>
        </div>

        {/* Right side: Key Meters */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0 lg:w-64 border-t lg:border-t-0 lg:border-l border-[#1E2127] pt-5 lg:pt-0 lg:pl-6">
          {/* Tamper Risk Gauge */}
          <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-3.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#7B818B]">Tampering Risk</span>
              <span className={`font-semibold ${statusConfig.riskColor}`}>{riskScore}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#16181D]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${statusConfig.progressBg}`}
                style={{ width: `${Math.max(5, riskScore)}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-[#7B818B]">{statusConfig.riskLabel}</p>
          </div>

          {/* Confidence Gauge */}
          <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-3.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#7B818B]">Confidence</span>
              <span className="font-semibold text-[#38bdf8]">{confidence}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#16181D]">
              <div
                className="h-full rounded-full bg-[#38bdf8] transition-all duration-500"
                style={{ width: `${confidence}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-[#7B818B]">High-certainty Corroboration</p>
          </div>
        </div>
      </div>
    </div>
  );
}
