"use client";

import { useMemo, useState } from "react";
import { Chip, KeyValue, Meter, Reveal, RiskGauge, StatTile } from "@/components/ui/kit";
import { RegionCanvas, RegionLegend } from "@/components/shared/RegionCanvas";
import { LAYER_ACCENT, SEVERITY_STYLE, fmtBytes, fmtDate, riskBand, shortHash } from "@/lib/format";
import type { AnalysisReport, Finding } from "@/lib/forensics/types";

const TABS = ["overview", "layers", "regions", "ocr", "metadata", "pipeline", "json"] as const;
type Tab = (typeof TABS)[number];

const TAB_LABEL: Record<Tab, string> = {
  overview: "Overview",
  layers: "Layer results",
  regions: "Suspicious regions",
  ocr: "OCR & text",
  metadata: "Metadata",
  pipeline: "Pipeline trace",
  json: "Report JSON",
};

function severityStyle(sev: string) {
  return SEVERITY_STYLE[sev] ?? SEVERITY_STYLE.info;
}

function forgeryTypeLabel(value: string) {
  const labels: Record<string, string> = {
    genuine: "Genuine",
    copy_move: "Copy-Move",
    text_replace: "Text Replacement",
  };
  return labels[value] ?? value.replaceAll("_", " ");
}

function FindingCard({ finding, defaultOpen = false }: { finding: Finding; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const s = severityStyle(finding.severity);
  const accent = LAYER_ACCENT[finding.layer] ?? "#38bdf8";
  return (
    <article
      className="overflow-hidden rounded-xl border border-[#1E2127] bg-[#101216] transition-all duration-200"
      style={{ borderColor: open ? s.border : "#1E2127" }}
    >
      <button type="button" onClick={() => setOpen((v) => !v)} className="w-full px-4 py-3.5 text-left cursor-pointer">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] uppercase border"
            style={{ background: s.bg, color: s.color, borderColor: s.border }}
          >
            {s.label}
          </span>
          <span className="font-mono text-[10px] tracking-[0.08em] text-[#7B818B] uppercase">{finding.code}</span>
          <span className="flex items-center gap-1.5 text-[#9BA1AC]">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            <span className="font-mono text-[10px] text-[#9BA1AC]">{finding.layer}</span>
          </span>
          <span className="tabular ml-auto font-mono text-[10.5px] text-[#7B818B]">
            conf {(finding.confidence * 100).toFixed(0)}%
          </span>
          <svg
            viewBox="0 0 16 16"
            className={`h-3.5 w-3.5 shrink-0 text-[#7B818B] transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </div>
        <h4 className="mt-2 text-[13.5px] leading-snug font-medium text-[#E6E8EB]">{finding.title}</h4>
        {!open && finding.metric ? <p className="mt-1 font-mono text-[10.5px] text-[#7B818B]">{finding.metric}</p> : null}
      </button>
      {open ? (
        <div className="border-t border-[#1E2127] bg-[#0A0B0D] px-4 py-4">
          <p className="text-[13px] leading-relaxed text-[#9BA1AC]">{finding.description}</p>
          {finding.evidence.length ? (
            <dl className="mt-3.5 grid gap-px overflow-hidden rounded-lg border border-[#1E2127] bg-[#1E2127] sm:grid-cols-2">
              {finding.evidence.map((e) => (
                <div key={`${e.label}-${e.value}`} className="flex items-baseline justify-between gap-3 bg-[#101216] px-3 py-2">
                  <dt className="font-mono text-[9.5px] tracking-[0.08em] text-[#7B818B] uppercase">{e.label}</dt>
                  <dd className="tabular truncate pl-2 font-mono text-[11.5px] text-[#E6E8EB]">{e.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {finding.region ? (
            <p className="mt-3 rounded-lg border border-[#1E2127] bg-[#101216] px-3 py-2 font-mono text-[10.5px] text-[#7B818B]">
              region · x {finding.region.x.toFixed(3)} · y {finding.region.y.toFixed(3)} · w {finding.region.width.toFixed(3)} · h{" "}
              {finding.region.height.toFixed(3)}
            </p>
          ) : null}
          {finding.recommendation ? (
            <p className="mt-3 rounded-lg border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-2.5 text-[12.5px] leading-relaxed text-[#E6E8EB]">
              <span className="font-mono text-[10px] tracking-[0.1em] text-[#38bdf8] uppercase">recommended action · </span>
              {finding.recommendation}
            </p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

type MetadataEntry = AnalysisReport["metadata"][number];

export function ReportDashboard({
  report,
  assetUrl,
  readonly = false,
}: {
  report: AnalysisReport;
  assetUrl?: string | null;
  readonly?: boolean;
}) {
  const [tab, setTab] = useState<Tab>("overview");
  const band = riskBand(report.verdict.riskScore);
  const sortedLayers = useMemo(() => [...report.layers].sort((a, b) => b.score - a.score), [report.layers]);
  const orderedFindings = useMemo(() => {
    const order = ["critical", "high", "medium", "low", "info", "benign"];
    return [...report.findings].sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity));
  }, [report.findings]);

  function download() {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.caseCode || "forgify"}-report.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const metaGroups = useMemo(() => {
    const groups = new Map<string, MetadataEntry[]>();
    report.metadata.forEach((m) => {
      const list = groups.get(m.group) ?? [];
      list.push(m);
      groups.set(m.group, list);
    });
    return [...groups.entries()];
  }, [report.metadata]);

  return (
    <div className="grid gap-5">
      {/* Concentric Frame */}
      <div className="rounded-[16px] border border-[#1E2127] bg-[#0D0E11] p-1 shadow-sm">
        <div className="rounded-[12px] border border-[#1E2127] bg-[#101216] overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2127] bg-[#121419] px-5 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-md px-2 py-1 font-mono text-[10.5px] tracking-[0.1em] uppercase"
                  style={{ background: band.bg, color: band.color, border: `1px solid ${band.border}` }}
                >
                  {band.label}
                </span>
                <span className="font-mono text-[12px] tracking-[0.08em] text-[#E6E8EB]">{report.caseCode || "UNREGISTERED"}</span>
                {report.engine.backend === "python-fastapi" ? (
                  <Chip tone="cyan">python worker</Chip>
                ) : (
                  <Chip tone="outline">demo reference · not evidence-grade</Chip>
                )}
                {readonly ? <Chip tone="neutral">archived case</Chip> : null}
              </div>
              {report.engine.backend !== "python-fastapi" ? (
                <p className="mt-3 rounded-lg border border-[#FFCB6B]/30 bg-[#FFCB6B]/10 px-3 py-2 text-[12px] leading-relaxed text-[#FFCB6B]">
                  Demonstration only: this report is not proof of authenticity or forgery and requires qualified human review.
                </p>
              ) : null}
              <h2 className="mt-2.5 truncate text-[17px] font-semibold tracking-[-0.02em] text-[#E6E8EB]">{report.file.name}</h2>
              <p className="mt-1 font-mono text-[10.5px] text-[#7B818B]">
                {fmtBytes(report.file.sizeBytes)} · {report.container.detectedType}
                {report.file.dimensions ? ` · ${report.file.dimensions}` : ""}
                {report.file.pages ? ` · ${report.file.pages} page(s)` : ""} · analysed {fmtDate(report.createdAt)} · {report.durationMs} ms
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={download}
                className="inline-flex items-center gap-2 rounded-lg border border-[#2A2E37] bg-[#16181D] px-3 py-2 text-[12.5px] font-medium text-[#E6E8EB] transition-colors hover:border-[#38bdf8]/40 hover:text-white cursor-pointer"
              >
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M8 2v8M4.5 7l3.5 3.5L11.5 7M3 13h10" />
                </svg>
                Export JSON
              </button>
            </div>
          </div>

          <div className="grid gap-px bg-[#1E2127] lg:grid-cols-[260px_1fr]">
            <div className="flex flex-col items-center justify-center bg-[#0A0B0D] px-5 py-6">
              <RiskGauge value={report.verdict.riskScore} confidence={report.verdict.confidence} size={200} />
              <p className="mt-3 text-center font-mono text-[10px] leading-relaxed tracking-[0.1em] text-[#7B818B] uppercase">
                weighted opinion pool
              </p>
            </div>
            <div className="bg-[#101216] px-5 py-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatTile label="Findings" value={report.findings.length} sub={`${report.fusion.alertCount} high / critical`} />
                <StatTile label="Regions" value={report.regions.length} sub="localised" />
                <StatTile
                  label="Layers run"
                  value={`${report.engine.modulesExecuted}/${report.engine.modulesRegistered}`}
                  sub={`${report.durationMs} ms total`}
                />
                <StatTile
                  label="Agreement"
                  value={report.fusion.agreement.toFixed(2)}
                  sub="layer consensus"
                  accent={report.fusion.agreement > 0.7 ? "#C3E88D" : "#FFCB6B"}
                />
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#7B818B] uppercase">Layer scores</p>
                  <ul className="mt-2.5 grid gap-1.5">
                    {sortedLayers.slice(0, 6).map((l) => (
                      <li key={l.layer}>
                        <div className="flex items-center justify-between gap-3">
                          <span className="truncate text-[12px] text-[#E6E8EB]">{l.name}</span>
                          <span
                            className="tabular shrink-0 font-mono text-[10.5px]"
                            style={{ color: l.score >= 0.5 ? "#f07178" : l.score >= 0.28 ? "#FFCB6B" : "#38bdf8" }}
                          >
                            {(l.score * 100).toFixed(0)}
                          </span>
                        </div>
                        <div className="mt-1">
                          <Meter value={l.score} color={LAYER_ACCENT[l.layer] ?? "#38bdf8"} height={3} animate={false} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#38bdf8] uppercase">Recommendation</p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#E6E8EB]">{report.verdict.recommendation}</p>
                  <p className="mt-3 border-t border-[#1E2127] pt-2.5 font-mono text-[10px] leading-relaxed text-[#7B818B]">
                    {report.verdict.chainOfCustody}
                  </p>
                </div>
              </div>
              {report.mlClassification ? (
                <div className="mt-4 border-l-2 border-[#38bdf8] bg-[#38bdf8]/10 px-4 py-3 text-[13px] text-[#E6E8EB]">
                  <span className="font-medium text-[#38bdf8]">
                    ML Prediction: {report.mlClassification.label} ({(report.mlClassification.confidence * 100).toFixed(0)}% confidence)
                  </span>
                  {report.mlClassification.forgeryType && report.mlClassification.forgeryTypeConfidence !== null ? (
                    <span>
                      {" "}&mdash; Forgery Type: {forgeryTypeLabel(report.mlClassification.forgeryType)} (confidence {(report.mlClassification.forgeryTypeConfidence * 100).toFixed(0)}%)
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
        {TABS.map((t) => {
          const active = t === tab;
          const count =
            t === "layers"
              ? report.layers.length
              : t === "regions"
                ? report.regions.length
                : t === "ocr"
                  ? report.ocr.blocks.length
                  : t === "metadata"
                    ? report.metadata.length
                    : t === "pipeline"
                      ? report.pipeline.length
                      : undefined;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-lg border px-3.5 py-2 text-[12.5px] font-medium transition-all cursor-pointer ${
                active
                  ? "border-[#38bdf8] bg-[#16181D] text-[#E6E8EB] shadow-[0_0_12px_rgba(56,189,248,0.2)]"
                  : "border-[#1E2127] bg-[#101216] text-[#9BA1AC] hover:border-[#2A2E37] hover:text-[#E6E8EB]"
              }`}
            >
              {TAB_LABEL[t]}
              {count !== undefined ? (
                <span className={`ml-1.5 font-mono text-[10px] ${active ? "text-[#38bdf8]" : "text-[#7B818B]"}`}>{count}</span>
              ) : null}
            </button>
          );
        })}
      </div>

      {tab === "overview" ? (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-3">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-[#7B818B] uppercase">Findings · ordered by severity</p>
              <span className="font-mono text-[10.5px] text-[#7B818B]">{orderedFindings.length} total</span>
            </div>
            {orderedFindings.map((f, i) => (
              <FindingCard key={f.id} finding={f} defaultOpen={i === 0} />
            ))}
          </div>

          <div className="grid content-start gap-4">
            <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-5 shadow-sm">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7B818B] uppercase">Evidence integrity</p>
              <div className="mt-3">
                <KeyValue
                  dense
                  items={[
                    { label: "SHA-256", value: <span title={report.hashes.sha256}>{shortHash(report.hashes.sha256, 16)}</span> },
                    { label: "SHA-1", value: <span title={report.hashes.sha1}>{shortHash(report.hashes.sha1, 12)}</span> },
                    { label: "MD5", value: <span title={report.hashes.md5}>{shortHash(report.hashes.md5, 12)}</span> },
                    { label: "Fingerprint", value: report.hashes.blurHashFingerprint.slice(0, 16) },
                    { label: "Byte entropy", value: `${report.hashes.byteEntropy} b/B` },
                  ]}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-5 shadow-sm">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7B818B] uppercase">Fusion rationale</p>
              <ul className="mt-3 grid gap-2.5">
                {report.fusion.rationale.map((r) => (
                  <li key={r} className="flex gap-2.5 text-[12.5px] leading-relaxed text-[#9BA1AC]">
                    <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]" />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-[#1E2127] pt-3">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#7B818B] uppercase">Examination mode</p>
                <p className="mt-2 text-[12.5px] text-[#E6E8EB]">{report.reference.mode}</p>
                <ul className="mt-2 grid gap-1.5">
                  {report.reference.deltaNotes.slice(0, 4).map((n) => (
                    <li key={n} className="font-mono text-[10.5px] leading-relaxed text-[#7B818B]">
                      · {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2127] bg-[#0A0B0D] p-5">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#38bdf8] uppercase">Container observations</p>
              <ul className="mt-3 grid gap-2">
                {report.container.containerNotes.map((n) => (
                  <li key={n} className="flex gap-2 text-[12px] leading-relaxed text-[#9BA1AC]">
                    <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      {tab === "layers" ? (
        <div className="grid gap-3">
          {sortedLayers.map((layer) => {
            const accent = LAYER_ACCENT[layer.layer] ?? "#38bdf8";
            const tone =
              layer.status === "alert"
                ? SEVERITY_STYLE.high
                : layer.status === "review"
                  ? SEVERITY_STYLE.medium
                  : SEVERITY_STYLE.benign;
            return (
              <article key={layer.layer} className="overflow-hidden rounded-xl border border-[#1E2127] bg-[#101216] shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2127] bg-[#121419] px-5 py-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-semibold text-white shadow-sm"
                      style={{ background: accent }}
                    >
                      {layer.layer.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[14.5px] font-medium tracking-[-0.015em] text-[#E6E8EB]">{layer.name}</h3>
                        <span
                          className="rounded px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] uppercase border"
                          style={{ background: tone.bg, color: tone.color, borderColor: tone.border }}
                        >
                          {layer.status}
                        </span>
                        <Chip tone={layer.mode === "live" ? "live" : "neutral"}>{layer.mode}</Chip>
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#9BA1AC]">{layer.summary}</p>
                      <p className="mt-1.5 font-mono text-[10px] text-[#7B818B]">
                        {layer.runtime} · {layer.durationMs} ms · weight {layer.weight.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="w-40 shrink-0">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[9.5px] tracking-[0.1em] text-[#7B818B] uppercase">score</span>
                      <span className="tabular font-mono text-[16px] font-semibold" style={{ color: tone.color }}>
                        {(layer.score * 100).toFixed(0)}
                      </span>
                    </div>
                    <div className="mt-1.5">
                      <Meter value={layer.score} color={tone.color} height={5} animate={false} />
                    </div>
                    <p className="mt-1.5 text-right font-mono text-[10px] text-[#7B818B]">
                      conf {(layer.confidence * 100).toFixed(0)}%
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 px-5 py-4 lg:grid-cols-[1.4fr_0.6fr]">
                  <div className="grid gap-2">
                    {layer.findings.length ? (
                      layer.findings.map((f) => <FindingCard key={f.id} finding={f} />)
                    ) : (
                      <p className="rounded-lg border border-dashed border-[#2A2E37] bg-[#0A0B0D] px-4 py-4 text-center text-[12.5px] text-[#7B818B]">
                        No findings raised by this layer.
                      </p>
                    )}
                  </div>
                  <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-4">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#7B818B] uppercase">Metrics</p>
                    <div className="mt-2.5">
                      <KeyValue dense items={layer.metrics.map((m) => ({ label: m.label, value: m.value }))} />
                    </div>
                    <p className="mt-3 border-t border-[#1E2127] pt-2.5 font-mono text-[9.5px] tracking-[0.1em] text-[#7B818B] uppercase">
                      techniques
                    </p>
                    <ul className="mt-1.5 grid gap-1">
                      {layer.techniques.map((t) => (
                        <li key={t} className="font-mono text-[10.5px] text-[#9BA1AC]">
                          · {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {tab === "regions" ? (
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-4 shadow-sm">
            <RegionCanvas
              regions={report.regions}
              imageUrl={assetUrl ?? null}
              aspect={report.file.kind === "pdf" ? 1 / 1.414 : 1.5}
              renderSurface={
                assetUrl
                  ? undefined
                  : () => (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0A0B0D] p-6 text-center border border-[#1E2127]">
                        <p className="font-mono text-[10.5px] tracking-[0.14em] text-[#7B818B] uppercase">
                          {report.file.kind === "pdf" ? "PDF page geometry" : "raster preview not stored"}
                        </p>
                        <p className="max-w-[75%] text-[12px] leading-relaxed text-[#9BA1AC]">
                          Region coordinates are normalised to the exhibit frame, so they map directly onto the
                          original pages even when no raster preview is persisted.
                        </p>
                        <div className="mt-1 w-full max-w-[75%] rounded-lg border border-[#1E2127] bg-[#101216] p-4">
                          {report.ocr.blocks.slice(0, 9).map((b) => (
                            <div key={b.index} className="flex items-center gap-2 py-[3px]">
                              <span className="h-[3px] rounded-full bg-[#2A2E37]" style={{ width: `${18 + (b.index % 4) * 9}%` }} />
                              <span className="tabular font-mono text-[9px] text-[#7B818B]">{(b.confidence * 100).toFixed(0)}%</span>
                              {b.anomalies.length ? <span className="h-1.5 w-1.5 rounded-full bg-[#f07178]" /> : null}
                            </div>
                          ))}
                        </div>
                      </div>
                    )
              }
            />
          </div>
          <div>
            <RegionLegend regions={report.regions} />
          </div>
        </div>
      ) : null}

      {tab === "ocr" ? (
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7B818B] uppercase">Recovered text layer</p>
              <div className="flex flex-wrap gap-2">
                <Chip tone="outline">{report.ocr.wordCount} words</Chip>
                <Chip tone="outline">mean conf {(report.ocr.meanConfidence * 100).toFixed(1)}%</Chip>
                <Chip tone={report.ocr.mode === "live" ? "live" : "neutral"}>{report.ocr.mode}</Chip>
              </div>
            </div>
            <div className="mt-4 grid gap-1.5">
              {report.ocr.blocks.map((b) => {
                const flagged = b.anomalies.length > 0;
                return (
                  <div
                    key={b.index}
                    className="flex items-start gap-3 rounded-lg border px-3 py-2"
                    style={{
                      borderColor: flagged ? SEVERITY_STYLE.high.border : "#1E2127",
                      background: flagged ? SEVERITY_STYLE.high.bg : "#0A0B0D",
                    }}
                  >
                    <span className="tabular w-6 shrink-0 font-mono text-[10px] text-[#7B818B]">
                      {String(b.index).padStart(2, "0")}
                    </span>
                    <p className="min-w-0 flex-1 font-mono text-[11.5px] leading-relaxed break-words text-[#E6E8EB]">{b.text}</p>
                    <span className="tabular shrink-0 font-mono text-[10px]" style={{ color: b.confidence < 0.8 ? "#f07178" : "#9BA1AC" }}>
                      {(b.confidence * 100).toFixed(0)}%
                    </span>
                    {flagged ? (
                      <span className="shrink-0 font-mono text-[9px] tracking-[0.08em] text-[#f07178] uppercase">{b.anomalies[0]}</span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-5 shadow-sm">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#7B818B] uppercase">Detector</p>
            <div className="mt-3">
              <KeyValue
                dense
                items={[
                  { label: "Engine", value: report.ocr.engine },
                  { label: "Mode", value: report.ocr.mode },
                  { label: "Language", value: report.ocr.language },
                  { label: "Blocks", value: report.ocr.blocks.length },
                  { label: "Low confidence", value: report.ocr.blocks.filter((b) => b.confidence < 0.8).length },
                  { label: "Anomalous", value: report.ocr.blocks.filter((b) => b.anomalies.length).length },
                ]}
              />
            </div>
            <p className="mt-4 rounded-lg border border-[#1E2127] bg-[#0A0B0D] px-3.5 py-3 text-[12px] leading-relaxed text-[#9BA1AC]">
              Blocks flagged by the glyph model are highlighted. In a printed digital document, low recognition
              confidence usually means those glyphs were rasterised from a different source than the rest of the page.
            </p>
          </div>
        </div>
      ) : null}

      {tab === "metadata" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {metaGroups.map(([group, entries]) => (
            <div key={group} className="rounded-2xl border border-[#1E2127] bg-[#101216] p-5 shadow-sm">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#38bdf8] uppercase">{group}</p>
              <dl className="mt-3 divide-y divide-[#1E2127]">
                {entries.map((m) => {
                  const flagTone =
                    m.flag === "tamper" ? "#f07178" : m.flag === "missing" ? "#FFCB6B" : m.flag === "info" ? "#38bdf8" : "#7B818B";
                  return (
                    <div key={`${m.group}-${m.key}`} className="flex items-start justify-between gap-4 py-2.5">
                      <dt className="flex min-w-0 items-start gap-2">
                        {m.flag && m.flag !== "ok" ? (
                          <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: flagTone }} />
                        ) : null}
                        <span className="font-mono text-[11px] text-[#7B818B]">{m.key}</span>
                      </dt>
                      <dd className="max-w-[62%] text-right">
                        <span className="block font-mono text-[11.5px] break-words text-[#E6E8EB]">{m.value}</span>
                        <span
                          className="mt-0.5 block font-mono text-[9px] tracking-[0.08em] uppercase"
                          style={{ color: flagTone }}
                        >
                          {m.flag && m.flag !== "ok" ? m.flag : m.source}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          ))}
        </div>
      ) : null}

      {tab === "pipeline" ? (
        <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#38bdf8] uppercase">Eight-stage pipeline trace</p>
            <Chip tone="outline">total {report.durationMs} ms</Chip>
          </div>
          <ol className="mt-5 grid gap-px overflow-hidden rounded-xl border border-[#1E2127] bg-[#1E2127]">
            {report.pipeline.map((step) => {
              const tone =
                step.status === "alert"
                  ? SEVERITY_STYLE.high
                  : step.status === "warn"
                    ? SEVERITY_STYLE.medium
                    : SEVERITY_STYLE.benign;
              return (
                <li key={step.key} className="flex items-start gap-4 bg-[#101216] px-4 py-3.5">
                  <span className="tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#1E2127] bg-[#0A0B0D] font-mono text-[10px] text-[#7B818B]">
                    {String(step.step).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-[13.5px] font-medium text-[#E6E8EB]">{step.label}</h4>
                      <span
                        className="rounded px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] uppercase border"
                        style={{ background: tone.bg, color: tone.color, borderColor: tone.border }}
                      >
                        {step.status}
                      </span>
                      <span className="tabular ml-auto font-mono text-[10px] text-[#7B818B]">{step.durationMs} ms</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed break-words text-[#9BA1AC]">{step.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-4">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#38bdf8] uppercase">Engine</p>
              <div className="mt-2">
                <KeyValue
                  dense
                  items={[
                    { label: "Name", value: report.engine.name },
                    { label: "Version", value: report.engine.version },
                    { label: "Backend", value: report.engine.backend },
                    { label: "Modules", value: `${report.engine.modulesExecuted}/${report.engine.modulesRegistered}` },
                  ]}
                />
              </div>
            </div>
            <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-4">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#38bdf8] uppercase">Declared limitations</p>
              <ul className="mt-2 grid gap-1.5">
                {report.limitations.map((l) => (
                  <li key={l} className="text-[11.5px] leading-relaxed text-[#9BA1AC]">
                    · {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      {tab === "json" ? (
        <div className="overflow-hidden rounded-2xl border border-[#1E2127] bg-[#0A0B0D]">
          <div className="flex items-center justify-between border-b border-[#1E2127] bg-[#121419] px-5 py-3">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-[#82AAFF] uppercase">
              GET /api/analyses/{report.id || "{caseId}"}
            </p>
            <button
              type="button"
              onClick={download}
              className="rounded-md border border-[#2A2E37] bg-[#16181D] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[#E6E8EB] uppercase transition-colors hover:border-[#38bdf8] hover:text-white cursor-pointer"
            >
              download
            </button>
          </div>
          <pre className="no-scrollbar max-h-[640px] overflow-auto px-5 py-4 font-mono text-[11px] leading-relaxed text-[#C3E88D]">
            {JSON.stringify(report, null, 2)}
          </pre>
        </div>
      ) : null}

      {tab === "overview" ? (
        <Reveal>
          <p className="rounded-xl border border-dashed border-[#2A2E37] bg-[#0A0B0D] px-5 py-4 text-[12px] leading-relaxed text-[#7B818B]">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#9BA1AC] uppercase">
              Read this before citing the result ·{" "}
            </span>
            {report.limitations[0]}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
