"use client";

import { useState } from "react";
import type { Finding } from "@/lib/forensics/types";

interface FindingsBreakdownProps {
  findings: Finding[];
  onHighlightRegion?: (regionBox: Finding["region"]) => void;
}

type CategoryType = "all" | "visual" | "text" | "metadata";

export function FindingsBreakdown({ findings, onHighlightRegion }: FindingsBreakdownProps) {
  const [activeTab, setActiveTab] = useState<CategoryType>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Categorize findings into simple human buckets
  const categorized = findings.map((f) => {
    const code = f.code.toLowerCase();
    const layer = f.layer.toLowerCase();
    let category: "visual" | "text" | "metadata" = "visual";

    if (layer.includes("ocr") || code.includes("text") || code.includes("font") || code.includes("char")) {
      category = "text";
    } else if (
      layer.includes("metadata") ||
      layer.includes("provenance") ||
      code.includes("exif") ||
      code.includes("crc") ||
      code.includes("container")
    ) {
      category = "metadata";
    }

    return { ...f, category };
  });

  const filtered =
    activeTab === "all" ? categorized : categorized.filter((item) => item.category === activeTab);

  const counts = {
    all: categorized.length,
    visual: categorized.filter((i) => i.category === "visual").length,
    text: categorized.filter((i) => i.category === "text").length,
    metadata: categorized.filter((i) => i.category === "metadata").length,
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
      case "high":
        return { label: "High Concern", color: "text-[#f07178] bg-[#f07178]/15 border-[#f07178]/30" };
      case "medium":
        return { label: "Moderate Concern", color: "text-[#f59e0b] bg-[#f59e0b]/15 border-[#f59e0b]/30" };
      default:
        return { label: "Informational", color: "text-[#38bdf8] bg-[#38bdf8]/15 border-[#38bdf8]/30" };
    }
  };

  return (
    <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-6 shadow-xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E2127] pb-4">
        <div>
          <h3 className="text-[16px] font-semibold text-[#E6E8EB]">Key Forensic Findings</h3>
          <p className="text-[13px] text-[#9BA1AC] mt-0.5">
            Clear summary of what was detected during the multi-layer forensic audit.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-1.5 bg-[#0A0B0D] p-1 rounded-xl border border-[#1E2127]">
          {[
            { id: "all", label: "All Findings", count: counts.all },
            { id: "visual", label: "Visual & Pixels", count: counts.visual },
            { id: "text", label: "Text & Numbers", count: counts.text },
            { id: "metadata", label: "File History", count: counts.metadata },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as CategoryType)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-[#16181D] text-[#38bdf8] shadow-xs"
                  : "text-[#7B818B] hover:text-[#E6E8EB]"
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] opacity-75 font-mono">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Findings List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="py-8 text-center text-[#7B818B] text-[13px]">
            No findings detected in this category.
          </div>
        ) : (
          filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            const badge = getSeverityBadge(item.severity);

            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isExpanded ? "border-[#38bdf8]/40 bg-[#12161F]" : "border-[#1E2127] bg-[#0A0B0D] hover:border-[#2A2E37]"
                }`}
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="p-4 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="text-[11px] text-[#7B818B] font-mono">
                        {item.category === "text"
                          ? "Typography / OCR"
                          : item.category === "metadata"
                          ? "File Origin"
                          : "Image Compression"}
                      </span>
                    </div>

                    <h4 className="text-[14px] font-medium text-[#E6E8EB] leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-[12.5px] text-[#9BA1AC] line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    {item.region && onHighlightRegion ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onHighlightRegion(item.region);
                        }}
                        className="text-[11.5px] font-medium text-[#38bdf8] hover:underline"
                      >
                        Show on document
                      </button>
                    ) : null}

                    <button
                      type="button"
                      aria-label="Toggle details"
                      className="p-1 rounded text-[#7B818B] hover:text-[#E6E8EB]"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded ? (
                  <div className="border-t border-[#1E2127] bg-[#0D1016] p-4 space-y-3 text-[12.5px]">
                    {item.evidence && item.evidence.length > 0 ? (
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-medium text-[#7B818B] uppercase tracking-wider">
                          Observed Evidence:
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {item.evidence.map((ev, idx) => (
                            <div key={idx} className="rounded-lg bg-[#101216] border border-[#1E2127] p-2.5">
                              <span className="text-[11px] text-[#7B818B] block">{ev.label}</span>
                              <span className="text-[12.5px] font-mono text-[#E6E8EB]">{ev.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {item.recommendation ? (
                      <div className="rounded-lg border border-[#38bdf8]/20 bg-[#38bdf8]/10 p-3 text-[#E6E8EB]">
                        <strong className="text-[#38bdf8] font-medium">Recommended Action: </strong>
                        {item.recommendation}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
