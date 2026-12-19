"use client";

import { useState } from "react";
import type { Region } from "@/lib/forensics/types";

interface EvidenceViewerProps {
  assetUrl?: string | null;
  regions: Region[];
  selectedRegionId: string | null;
  onSelectRegion: (id: string | null) => void;
  filename: string;
}

export function EvidenceViewer({
  assetUrl,
  regions,
  selectedRegionId,
  onSelectRegion,
  filename,
}: EvidenceViewerProps) {
  const [showHighlights, setShowHighlights] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(true);

  const selectedRegion = regions.find((r) => r.id === selectedRegionId) || null;

  return (
    <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-5 shadow-xl space-y-4">
      {/* Viewer Header with Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2127] pb-4">
        <div>
          <h3 className="text-[15px] font-semibold text-[#E6E8EB] flex items-center gap-2">
            <span>Visual Evidence Map</span>
            {regions.length > 0 ? (
              <span className="text-[11.5px] font-medium bg-[#f07178]/20 text-[#f07178] px-2 py-0.5 rounded-full border border-[#f07178]/30">
                {regions.length} {regions.length === 1 ? "altered spot" : "altered spots"} detected
              </span>
            ) : (
              <span className="text-[11.5px] font-medium bg-[#10b981]/20 text-[#10b981] px-2 py-0.5 rounded-full border border-[#10b981]/30">
                Clean · No visual anomalies
              </span>
            )}
          </h3>
          <p className="text-[12.5px] text-[#9BA1AC] mt-0.5">
            Click on any highlighted area to inspect the detected modification.
          </p>
        </div>

        {/* View toggles */}
        <div className="flex items-center gap-2 bg-[#0A0B0D] p-1 rounded-xl border border-[#1E2127]">
          <button
            type="button"
            onClick={() => setShowHighlights((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
              showHighlights
                ? "bg-[#16181D] text-[#38bdf8] shadow-xs"
                : "text-[#7B818B] hover:text-[#E6E8EB]"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${showHighlights ? "bg-[#38bdf8]" : "bg-[#7B818B]"}`} />
            Highlights
          </button>

          <button
            type="button"
            onClick={() => setShowHeatmap((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
              showHeatmap
                ? "bg-[#16181D] text-[#f59e0b] shadow-xs"
                : "text-[#7B818B] hover:text-[#E6E8EB]"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${showHeatmap ? "bg-[#f59e0b]" : "bg-[#7B818B]"}`} />
            Heatmap
          </button>
        </div>
      </div>

      {/* Document Canvas Display */}
      <div className="relative rounded-xl border border-[#2A2E37] bg-[#0A0B0D] overflow-hidden min-h-[380px] flex items-center justify-center p-3">
        {assetUrl ? (
          <div className="relative max-h-[520px] w-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl}
              alt={filename}
              className="max-h-[500px] w-auto max-w-full rounded object-contain shadow-lg"
            />

            {/* Heatmap Layer */}
            {showHeatmap && regions.length > 0 ? (
              <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-70">
                {regions.map((r) => (
                  <div
                    key={`heat-${r.id}`}
                    className="absolute rounded-full"
                    style={{
                      left: `${r.x * 100}%`,
                      top: `${r.y * 100}%`,
                      width: `${Math.max(14, r.width * 140)}%`,
                      height: `${Math.max(14, r.height * 140)}%`,
                      background: "radial-gradient(circle, rgba(240,113,120,0.8) 0%, rgba(245,158,11,0.3) 50%, transparent 75%)",
                      filter: "blur(16px)",
                      transform: "translate(-20%, -20%)",
                    }}
                  />
                ))}
              </div>
            ) : null}

            {/* Region Boxes Layer */}
            {showHighlights && regions.length > 0 ? (
              <div className="absolute inset-0">
                {regions.map((r, idx) => {
                  const isSelected = selectedRegionId === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectRegion(isSelected ? null : r.id);
                      }}
                      className={`absolute rounded transition-all cursor-pointer ${
                        isSelected
                          ? "border-2 border-[#38bdf8] bg-[#38bdf8]/20 shadow-[0_0_16px_rgba(56,189,248,0.7)] z-20"
                          : "border-2 border-[#f07178] bg-[#f07178]/15 hover:bg-[#f07178]/30 hover:border-white z-10"
                      }`}
                      style={{
                        left: `${r.x * 100}%`,
                        top: `${r.y * 100}%`,
                        width: `${Math.max(4, r.width * 100)}%`,
                        height: `${Math.max(3, r.height * 100)}%`,
                      }}
                      title={r.notes || `Spot #${idx + 1}`}
                    >
                      {/* Spot Label Tag */}
                      <span className="absolute -top-6 left-0 flex items-center gap-1 rounded bg-[#0A0B0D] border border-[#2A2E37] px-1.5 py-0.5 text-[10px] font-semibold text-[#E6E8EB] shadow-md whitespace-nowrap">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#f07178]" />
                        #{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="text-center py-12 px-4">
            <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl border border-[#2A2E37] bg-[#16181D] text-[#7B818B]">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="mt-3 text-[14px] font-medium text-[#E6E8EB]">{filename}</p>
            <p className="mt-1 text-[12px] text-[#7B818B]">
              Document metadata and structural layers analyzed successfully.
            </p>
          </div>
        )}
      </div>

      {/* Selected Spot Details Card */}
      {selectedRegion ? (
        <div className="rounded-xl border border-[#38bdf8]/40 bg-[#121824] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#38bdf8]" />
              <h4 className="text-[13.5px] font-semibold text-[#E6E8EB]">
                {selectedRegion.label || "Suspicious Region"}
              </h4>
              <span className="text-[11px] text-[#38bdf8] font-mono">
                {Math.round(selectedRegion.score * 100)}% Alteration Certainty
              </span>
            </div>
            <p className="text-[12.5px] text-[#9BA1AC]">
              {selectedRegion.notes || "Inconsistent compression and pixel noise detected in this bounding box."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectRegion(null)}
            className="text-[11.5px] text-[#7B818B] hover:text-[#E6E8EB] self-end sm:self-center"
          >
            Clear selection
          </button>
        </div>
      ) : null}
    </div>
  );
}
