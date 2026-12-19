"use client";

import { LAYER_ACCENT, SEVERITY_STYLE } from "@/lib/format";
import type { Region } from "@/lib/forensics/types";

export interface RegionLike {
  id: string;
  label: string;
  layer: string;
  score: number;
  confidence: number;
  x: number;
  y: number;
  width: number;
  height: number;
  notes?: string;
  technique?: string;
}

/**
 * Region overlay renderer used by both the landing-page demo and the live
 * analysis dashboard. Coordinates are normalised (0..1) exactly as stored in
 * PostgreSQL, so the same component draws an uploaded JPEG or a PDF page.
 */
export function RegionCanvas({
  regions,
  imageUrl,
  aspect = 1.414,
  activeLayers,
  showHeat = true,
  selectedId,
  onSelect,
  showLabels = true,
  className = "",
  renderSurface,
}: {
  regions: RegionLike[];
  imageUrl?: string | null;
  aspect?: number;
  activeLayers?: string[] | null;
  showHeat?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  showLabels?: boolean;
  className?: string;
  renderSurface?: () => React.ReactNode;
}) {
  const visible = regions.filter((r) => !activeLayers || activeLayers.length === 0 || activeLayers.includes(r.layer));

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#1E2127] bg-[#0A0B0D] ${className}`}
      style={{ aspectRatio: `${aspect}` }}
      onClick={() => onSelect?.(null)}
    >
      {renderSurface ? (
        renderSurface()
      ) : imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt="Evidence under analysis" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0A0B0D] text-[13px] font-mono text-[#7B818B]">
          No visual preview available
        </div>
      )}

      {/* Heatmap blur underlay */}
      {showHeat ? (
        <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-70">
          {visible.map((r) => {
            const accent = LAYER_ACCENT[r.layer] ?? "#38bdf8";
            return (
              <div
                key={`heat-${r.id}`}
                className="absolute rounded-full"
                style={{
                  left: `${r.x * 100}%`,
                  top: `${r.y * 100}%`,
                  width: `${Math.max(12, r.width * 140)}%`,
                  height: `${Math.max(12, r.height * 140)}%`,
                  background: `radial-gradient(circle, ${accent}88 0%, ${accent}22 55%, transparent 75%)`,
                  filter: "blur(18px)",
                  transform: "translate(-20%, -20%)",
                }}
              />
            );
          })}
        </div>
      ) : null}

      {/* Region bounding boxes */}
      {visible.map((r) => {
        const selected = selectedId === r.id;
        const accent = LAYER_ACCENT[r.layer] ?? "#38bdf8";
        const band = r.score >= 0.8 ? SEVERITY_STYLE.critical : r.score >= 0.6 ? SEVERITY_STYLE.high : r.score >= 0.4 ? SEVERITY_STYLE.medium : SEVERITY_STYLE.low;

        return (
          <button
            key={r.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.(selected ? null : r.id);
            }}
            className="group absolute transition-all duration-200"
            style={{
              left: `${r.x * 100}%`,
              top: `${r.y * 100}%`,
              width: `${r.width * 100}%`,
              height: `${r.height * 100}%`,
            }}
            aria-label={`${r.label} - ${r.layer}`}
          >
            {/* Box outline */}
            <span
              className={`absolute inset-0 rounded-[4px] border-2 transition-all duration-200 ${
                selected ? "border-solid shadow-lg" : "border-dashed opacity-85 group-hover:border-solid group-hover:opacity-100"
              }`}
              style={{
                borderColor: selected ? band.color : accent,
                background: selected ? `${band.color}22` : `${accent}0d`,
                boxShadow: selected ? `0 0 16px ${band.color}66` : undefined,
              }}
            />

            {/* Corner reticles */}
            {[
              "left-[-1px] top-[-1px] border-l-2 border-t-2",
              "right-[-1px] top-[-1px] border-r-2 border-t-2",
              "left-[-1px] bottom-[-1px] border-l-2 border-b-2",
              "right-[-1px] bottom-[-1px] border-r-2 border-b-2",
            ].map((pos) => (
              <span
                key={pos}
                className={`absolute h-2.5 w-2.5 transition-transform duration-300 ${pos} group-hover:scale-125`}
                style={{ borderColor: selected ? band.color : accent }}
              />
            ))}
            {showLabels ? (
              <span
                className="absolute -top-6 left-0 flex max-w-[240px] items-center gap-1.5 rounded-md border bg-[#101216]/95 backdrop-blur-sm px-1.5 py-[3px] font-mono text-[9.5px] whitespace-nowrap shadow-sm transition-opacity duration-200"
                style={{ borderColor: selected ? band.border : "#1E2127", color: selected ? band.color : "#E6E8EB", opacity: selected ? 1 : 0.92 }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                <span className="truncate">{r.label}</span>
                <span className="tabular ml-0.5" style={{ color: band.color }}>
                  {(r.score * 100).toFixed(0)}
                </span>
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function RegionLegend({
  regions,
  selectedId,
  onSelect,
}: {
  regions: RegionLike[];
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
}) {
  if (!regions.length) {
    return (
      <p className="rounded-lg border border-dashed border-[#2A2E37] bg-[#0A0B0D] px-4 py-6 text-center text-[13px] text-[#7B818B]">
        No suspicious region survived the localisation stage.
      </p>
    );
  }
  return (
    <ul className="grid gap-2">
      {regions.map((r) => {
        const selected = selectedId === r.id;
        const accent = LAYER_ACCENT[r.layer] ?? "#38bdf8";
        const band = r.score >= 0.8 ? SEVERITY_STYLE.critical : r.score >= 0.6 ? SEVERITY_STYLE.high : r.score >= 0.4 ? SEVERITY_STYLE.medium : SEVERITY_STYLE.low;
        return (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => onSelect?.(selected ? null : r.id)}
              className={`w-full rounded-lg border px-3.5 py-3 text-left transition-all cursor-pointer ${
                selected ? "shadow-sm" : "hover:border-[#38bdf8]/40 hover:bg-[#16181D]"
              }`}
              style={{ borderColor: selected ? band.border : "#1E2127", background: selected ? band.bg : "#101216" }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: accent }} />
                  <span className="truncate text-[13px] font-medium text-[#E6E8EB]">{r.label}</span>
                </span>
                <span className="tabular shrink-0 font-mono text-[11px]" style={{ color: band.color }}>
                  {(r.score * 100).toFixed(0)} · {r.layer}
                </span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#9BA1AC]">{r.notes}</p>
              <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[9.5px] tracking-[0.08em] text-[#7B818B] uppercase">
                <span className="rounded border border-[#1E2127] bg-[#0A0B0D] px-1.5 py-0.5">{r.technique}</span>
                <span className="rounded border border-[#1E2127] bg-[#0A0B0D] px-1.5 py-0.5">
                  x{r.x.toFixed(2)} y{r.y.toFixed(2)} w{r.width.toFixed(2)} h{r.height.toFixed(2)}
                </span>
                <span className="rounded border border-[#1E2127] bg-[#0A0B0D] px-1.5 py-0.5">conf {(r.confidence * 100).toFixed(0)}%</span>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
