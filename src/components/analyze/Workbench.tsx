"use client";

import { useCallback, useState } from "react";
import type { AnalysisReport, Finding } from "@/lib/forensics/types";
import { WorkflowStepper } from "@/components/analyze/WorkflowStepper";
import { DocumentIntake } from "@/components/analyze/DocumentIntake";
import { ScanningRadar } from "@/components/analyze/ScanningRadar";
import { VerdictCard } from "@/components/analyze/VerdictCard";
import { EvidenceViewer } from "@/components/analyze/EvidenceViewer";
import { FindingsBreakdown } from "@/components/analyze/FindingsBreakdown";
import { TechnicalInspector } from "@/components/analyze/TechnicalInspector";

type Phase = "idle" | "working" | "done" | "error";

export function Workbench({
  initialReport,
  initialAsset,
}: {
  initialReport?: AnalysisReport | null;
  initialAsset?: string | null;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [reference, setReference] = useState<File | null>(null);
  const [phase, setPhase] = useState<Phase>(initialReport ? "done" : "idle");
  const [report, setReport] = useState<AnalysisReport | null>(initialReport ?? null);
  const [assetUrl, setAssetUrl] = useState<string | null>(initialAsset ?? null);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startAnalysis = useCallback(async (targetFile: File, refFile: File | null) => {
    setPhase("working");
    setError(null);
    setSelectedRegionId(null);

    // Create preview URL immediately if image
    let preview: string | null = null;
    if (targetFile.type.startsWith("image/") && targetFile.size < 10_000_000) {
      preview = URL.createObjectURL(targetFile);
      setAssetUrl(preview);
    } else {
      setAssetUrl(null);
    }

    const startTime = Date.now();

    try {
      const body = new FormData();
      body.append("file", targetFile);
      if (refFile) {
        body.append("reference", refFile);
      }

      const res = await fetch("/api/analyze", { method: "POST", body });
      const json = (await res.json()) as { ok: boolean; report?: AnalysisReport; error?: string };

      if (!res.ok || !json.ok || !json.report) {
        setError(json.error ?? "Forensic scan failed. Please check the document format.");
        setPhase("error");
        return;
      }

      // Allow at least 3.2s for the full Magic Transform animation & particle burst
      const elapsed = Date.now() - startTime;
      if (elapsed < 3200) {
        await new Promise((resolve) => setTimeout(resolve, 3200 - elapsed));
      }

      setReport(json.report);
      setPhase("done");
      requestAnimationFrame(() => {
        document.getElementById("report-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch {
      setError("Network or connection error while contacting the forensic scanning engine.");
      setPhase("error");
    }
  }, []);

  const resetAll = () => {
    setFile(null);
    setReference(null);
    setReport(null);
    setAssetUrl(null);
    setSelectedRegionId(null);
    setError(null);
    setPhase("idle");
  };

  const handleHighlightFromFinding = (regionBox?: Finding["region"]) => {
    if (!regionBox || !report) return;
    // Find closest matching region
    const match = report.regions.find(
      (r) =>
        Math.abs(r.x - regionBox.x) < 0.05 &&
        Math.abs(r.y - regionBox.y) < 0.05
    );
    if (match) {
      setSelectedRegionId(match.id);
      document.getElementById("evidence-viewer")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="space-y-8">
      {/* Workflow Stepper Guide */}
      <WorkflowStepper
        currentStep={phase === "done" ? "report" : phase === "working" ? "scanning" : "upload"}
      />

      {/* Phase 1: Intake & Upload */}
      {phase === "idle" ? (
        <DocumentIntake
          file={file}
          onFileSelect={(selected) => setFile(selected)}
          referenceFile={reference}
          onReferenceSelect={(ref) => setReference(ref)}
          onStartScan={() => file && startAnalysis(file, reference)}
          disabled={false}
        />
      ) : null}

      {/* Phase 2: Live Scanning Radar with Magic Transform */}
      {phase === "working" ? (
        <ScanningRadar
          fileName={file?.name}
          fileType={file?.type}
          previewUrl={assetUrl}
        />
      ) : null}

      {/* Error Banner */}
      {phase === "error" && error ? (
        <div className="rounded-2xl border border-[#f07178]/40 bg-[#f07178]/10 p-6 text-center space-y-4">
          <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-[#f07178]/20 text-[#f07178]">
            <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="8" />
              <path d="M10 6v5M10 14.5v.5" />
            </svg>
          </div>
          <div>
            <h3 className="text-[16px] font-semibold text-[#f07178]">Verification Could Not Complete</h3>
            <p className="mt-1 text-[13.5px] text-[#E6E8EB] max-w-md mx-auto">{error}</p>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16181D] border border-[#2A2E37] px-5 py-2.5 text-[13px] font-medium text-[#E6E8EB] hover:border-[#f07178]/50"
          >
            ← Try Another Document
          </button>
        </div>
      ) : null}

      {/* Phase 3: Complete Report & Evidence Output */}
      {phase === "done" && report ? (
        <div id="report-results" className="space-y-7">
          {/* Top Actions Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#101216] border border-[#1E2127] rounded-xl p-3.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#38bdf8] hover:text-[#7dd3fc]"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 12l-4-4 4-4" />
                </svg>
                <span>Scan another document</span>
              </button>
            </div>

            <div className="flex items-center gap-3 text-[12px] text-[#7B818B]">
              <span>Verification complete</span>
              <span>·</span>
              <span className="font-mono text-[#E6E8EB]">Case #{report.caseCode}</span>
            </div>
          </div>

          {/* 1. Clear Human Verdict Banner */}
          <VerdictCard report={report} />

          {/* 2. Visual Document Inspector & Heatmap */}
          <div id="evidence-viewer">
            <EvidenceViewer
              assetUrl={assetUrl}
              regions={report.regions}
              selectedRegionId={selectedRegionId}
              onSelectRegion={(id) => setSelectedRegionId(id)}
              filename={report.file?.name || "Document"}
            />
          </div>

          {/* 3. Humanized Findings List */}
          <FindingsBreakdown
            findings={report.findings}
            onHighlightRegion={handleHighlightFromFinding}
          />

          {/* 4. Technical Audit & Cryptographic Verification */}
          <TechnicalInspector report={report} />
        </div>
      ) : null}
    </div>
  );
}
