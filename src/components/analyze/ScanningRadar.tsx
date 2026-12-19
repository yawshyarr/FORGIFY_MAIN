"use client";

import { useEffect, useState } from "react";
import { MagicTransform, MagicTransformDocument, MagicTransformResult } from "@/components/ui/magic-transform";

interface ScanningRadarProps {
  fileName?: string;
  fileType?: string;
  previewUrl?: string | null;
}

const HUMAN_STEPS = [
  {
    title: "Checking file integrity & byte structure",
    detail: "Verifying the file was not corrupted or resaved with hidden tampering",
  },
  {
    title: "Scanning pixels for copy-paste edits",
    detail: "Detecting spliced regions, clone-stamps, and compression noise anomalies",
  },
  {
    title: "Analyzing numbers, text & font strokes",
    detail: "Checking for altered digits, misaligned dates, and swapped typography",
  },
  {
    title: "Compiling forensic proof & confidence rating",
    detail: "Corroborating visual evidence and preparing human-readable verdict",
  },
];

export function ScanningRadar({ fileName, fileType, previewUrl }: ScanningRadarProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev < HUMAN_STEPS.length - 1 ? prev + 1 : prev));
    }, 600);

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev < 94 ? prev + Math.floor(Math.random() * 6) + 3 : prev));
    }, 140);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  const activeStep = HUMAN_STEPS[currentStep];

  // Prepare custom documents for MagicTransform featuring the user's uploaded document
  const transformDocuments: MagicTransformDocument[] = [
    {
      id: "user-doc",
      title: fileName ? fileName.replace(/\.[^/.]+$/, "") : "Uploaded Evidence",
      fileName: fileName || "document.pdf",
      fileType: fileType?.includes("pdf") ? "PDF" : fileType?.includes("png") ? "PNG" : "JPEG",
      previewUrl: previewUrl,
    },
    {
      id: "doc-ref",
      title: "Commercial Contract",
      fileName: "contract_specimen.pdf",
      fileType: "PDF",
    },
    {
      id: "doc-tax",
      title: "Tax Registration",
      fileName: "tax_filing_verified.png",
      fileType: "PNG",
    },
  ];

  // Prepare colorful output results flying out of the Forgify scanner
  const forensicOutputResults: MagicTransformResult[] = [
    {
      id: "authenticity",
      label: "Authenticity: Verified",
      color: "#10b981",
      textColor: "#ffffff",
      metric: "98% Genuine",
      detail: "No digital tampering detected",
      icon: "✓",
    },
    {
      id: "pixel-ela",
      label: "Pixel Noise: Clean",
      color: "#38bdf8",
      textColor: "#ffffff",
      metric: "Laplacian σ=51.2",
      detail: "Uniform compression noise floor",
      icon: "🔍",
    },
    {
      id: "typography",
      label: "Font Strokes: Aligned",
      color: "#818cf8",
      textColor: "#ffffff",
      metric: "Vector Match 0.95",
      detail: "Consistent baseline typography",
      icon: "✍️",
    },
    {
      id: "sha256",
      label: "SHA-256: Certified",
      color: "#c084fc",
      textColor: "#ffffff",
      metric: "Hash: 9e83b4...",
      detail: "Byte stream locked & immutable",
      icon: "🔒",
    },
    {
      id: "container",
      label: "Container: Intact",
      color: "#f59e0b",
      textColor: "#ffffff",
      metric: "PNG CRC / EXIF",
      detail: "Authentic camera metadata tags",
      icon: "📁",
    },
    {
      id: "hotspots",
      label: "Hotspots: 0 Alerts",
      color: "#06b6d4",
      textColor: "#ffffff",
      metric: "11 Layers Clear",
      detail: "Multi-layer corroboration passes",
      icon: "🛡️",
    },
  ];

  return (
    <div className="rounded-2xl border border-[#38bdf8]/30 bg-[#0E1015] p-5 sm:p-7 shadow-[0_0_50px_rgba(56,189,248,0.15)] space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E2127] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 text-[11.5px] font-medium text-[#38bdf8] mb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
            <span>AI Magic Transform Scanner</span>
          </div>
          <h3 className="text-[17px] font-bold text-[#E6E8EB]">
            Transforming &amp; Inspecting Document
          </h3>
          <p className="text-[12.5px] text-[#9BA1AC] mt-0.5">
            Documents fly in from the left, pass through the Forgify engine, and emit verified forensic findings.
          </p>
        </div>

        <div className="text-right shrink-0">
          <span className="text-[12px] font-mono text-[#38bdf8] bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3 py-1 rounded-lg">
            {fileName || "document.pdf"}
          </span>
        </div>
      </div>

      {/* The Magic Transform Component Stage */}
      <div className="relative rounded-xl border border-[#1E2127] bg-[#07080A] overflow-hidden shadow-2xl">
        <MagicTransform
          documents={transformDocuments}
          results={forensicOutputResults}
          height={420}
          documentDuration={3.0}
          documentWidth={210}
          documentHeight={290}
          documentGap={50}
          axisColor="#38bdf8"
          centerSize={56}
          particleCount={22}
          centerContent={
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0A0B0D] border border-[#2A2E37] shadow-[0_0_24px_rgba(56,189,248,0.6)]">
              <span className="font-mono text-[17px] font-bold text-[#38bdf8] select-none tracking-tight">
                F
              </span>
            </div>
          }
        />
      </div>

      {/* Live Pipeline Telemetry Footer */}
      <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-[13.5px] font-semibold text-[#E6E8EB]">
              {activeStep.title}
            </h4>
            <p className="text-[12px] text-[#9BA1AC]">
              {activeStep.detail}
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="font-mono text-[12px] text-[#38bdf8] font-semibold">
              {Math.min(100, progress)}% Complete
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#16181D] border border-[#1E2127]">
          <div
            className="h-full rounded-full bg-[#38bdf8] transition-all duration-300 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2 pt-1">
          {HUMAN_STEPS.map((s, idx) => (
            <div
              key={s.title}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentStep
                  ? "w-8 bg-[#38bdf8]"
                  : idx < currentStep
                  ? "w-2.5 bg-[#10b981]"
                  : "w-2 bg-[#2A2E37]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
