"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface MagicTransformDocument {
  id: string;
  title?: string;
  fileName?: string;
  fileType?: string;
  previewUrl?: string | null;
  snippet?: string;
}

export interface MagicTransformResult {
  id: string;
  label: string;
  color: string;
  textColor?: string;
  metric?: string;
  detail?: string;
  icon?: string;
}

export interface MagicTransformClassNames {
  root?: string;
  document?: string;
  axis?: string;
  center?: string;
  particle?: string;
  result?: string;
  resultBody?: string;
}

export interface MagicTransformProps {
  documents?: MagicTransformDocument[];
  results?: MagicTransformResult[];
  height?: number | string;
  width?: number | string;
  documentDuration?: number;
  documentWidth?: number;
  documentHeight?: number;
  documentGap?: number;
  axisColor?: string;
  backgroundColor?: string;
  centerContent?: React.ReactNode;
  centerSize?: number;
  particleCount?: number;
  paused?: boolean;
  className?: string;
  classNames?: MagicTransformClassNames;
  style?: React.CSSProperties;
}

const DEFAULT_DOCUMENTS: MagicTransformDocument[] = [
  { id: "doc-1", title: "Commercial Invoice", fileName: "invoice_august_2026.pdf", fileType: "PDF" },
  { id: "doc-2", title: "Identity Exhibit", fileName: "aadhaar_national_id.jpg", fileType: "JPEG" },
  { id: "doc-3", title: "Tax Assessment", fileName: "pan_card_registry.png", fileType: "PNG" },
  { id: "doc-4", title: "Academic Transcript", fileName: "marksheet_diploma.pdf", fileType: "PDF" },
];

const DEFAULT_FORENSIC_RESULTS: MagicTransformResult[] = [
  {
    id: "authenticity",
    label: "Authenticity: Verified Genuine",
    color: "#10b981",
    textColor: "#ffffff",
    metric: "98% Certainty",
    detail: "No digital manipulation detected",
    icon: "✓",
  },
  {
    id: "pixel-ela",
    label: "Pixel Residuals: Clean",
    color: "#38bdf8",
    textColor: "#ffffff",
    metric: "Laplacian σ=51.2",
    detail: "Uniform compression noise floor",
    icon: "🔍",
  },
  {
    id: "typography",
    label: "Font & OCR Baseline: Matched",
    color: "#818cf8",
    textColor: "#ffffff",
    metric: "Stroke Vector 0.94",
    detail: "No font replacement or swapped digits",
    icon: "✍️",
  },
  {
    id: "sha256",
    label: "SHA-256: Immutable Certified",
    color: "#c084fc",
    textColor: "#ffffff",
    metric: "Hash: 9e83b4...",
    detail: "Byte stream locked at intake",
    icon: "🔒",
  },
  {
    id: "metadata",
    label: "File Container: Intact",
    color: "#f59e0b",
    textColor: "#ffffff",
    metric: "PNG CRC / EXIF",
    detail: "Original creator tools verified",
    icon: "📁",
  },
  {
    id: "hotspots",
    label: "Tamper Hotspots: 0 Found",
    color: "#06b6d4",
    textColor: "#ffffff",
    metric: "11 Layers Clear",
    detail: "Corroborated evidence complete",
    icon: "🛡️",
  },
];

const KEYFRAMES_ID = "magic-transform-doc-keyframes";
const KEYFRAMES_CSS = `
@keyframes magic-transform-doc-slide {
  from { transform: translate3d(var(--mt-from), 0, 0); }
  to   { transform: translate3d(var(--mt-to), 0, 0); }
}
`;

function DocumentCard({
  doc,
  width,
  height,
}: {
  doc: MagicTransformDocument;
  width: number;
  height: number;
}) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#2A2E37] bg-[#12161F] p-4 text-[#E6E8EB] shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
      style={{ width, height }}
    >
      {/* Top document bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between border-b border-[#1E2127] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#38bdf8]/15 font-mono text-[9px] font-bold text-[#38bdf8]">
              {doc.fileType || "PDF"}
            </span>
            <span className="truncate text-[11px] font-semibold text-[#E6E8EB]">
              {doc.title || "Document"}
            </span>
          </div>
          <span className="h-2 w-2 rounded-full bg-[#10b981]" />
        </div>

        {/* Real preview thumbnail if provided */}
        {doc.previewUrl ? (
          <div className="relative my-1 h-28 w-full overflow-hidden rounded-md border border-[#1E2127] bg-[#0A0B0D]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={doc.previewUrl} alt="Document preview" className="h-full w-full object-cover" />
          </div>
        ) : null}

        {/* Faux document text lines */}
        <div className="space-y-1.5 pt-1">
          <div className="h-2 w-3/4 rounded bg-[#2A2E37]" />
          <div className="h-1.5 w-full rounded bg-[#1E2127]" />
          <div className="h-1.5 w-5/6 rounded bg-[#1E2127]" />
          <div className="h-1.5 w-4/5 rounded bg-[#1E2127]" />
        </div>

        {/* Faux table row */}
        <div className="my-2 grid grid-cols-3 gap-1 rounded bg-[#0A0B0D] p-1.5 border border-[#1E2127]">
          <div className="h-2 rounded bg-[#2A2E37]" />
          <div className="h-2 rounded bg-[#1E2127]" />
          <div className="h-2 rounded bg-[#38bdf8]/30" />
        </div>

        <div className="space-y-1.5">
          <div className="h-1.5 w-full rounded bg-[#1E2127]" />
          <div className="h-1.5 w-2/3 rounded bg-[#1E2127]" />
        </div>
      </div>

      {/* Bottom meta bar */}
      <div className="flex items-center justify-between border-t border-[#1E2127] pt-2 text-[10px] font-mono text-[#7B818B]">
        <span className="truncate">{doc.fileName || "exhibit.raw"}</span>
        <span className="text-[#38bdf8]">READY</span>
      </div>
    </div>
  );
}

const AnimatedSlidingDocument = React.memo(function AnimatedSlidingDocument({
  index,
  total,
  beat,
  doc,
  documentWidth,
  documentHeight,
  documentGap,
  centerX,
  paused,
  className,
}: {
  index: number;
  total: number;
  beat: number;
  doc: MagicTransformDocument;
  documentWidth: number;
  documentHeight: number;
  documentGap: number;
  centerX: number;
  paused: boolean;
  className?: string;
}) {
  const fromX = centerX - total * (documentWidth + documentGap);
  const toX = centerX + documentWidth + documentGap;

  const style: React.CSSProperties = {
    width: documentWidth,
    height: documentHeight,
    top: 0,
    left: 0,
    position: "absolute",
    willChange: "transform",
    // @ts-expect-error CSS variable definition
    "--mt-from": `${fromX}px`,
    "--mt-to": `${toX}px`,
    animationName: "magic-transform-doc-slide",
    animationDuration: `${beat * total}s`,
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    animationDelay: `${-index * beat}s`,
    animationPlayState: paused ? "paused" : "running",
    transform: paused ? `translate3d(${fromX}px, 0, 0)` : undefined,
  };

  return (
    <div className={className} style={style}>
      <DocumentCard doc={doc} width={documentWidth} height={documentHeight} />
    </div>
  );
});

export function MagicTransform({
  documents = DEFAULT_DOCUMENTS,
  results = DEFAULT_FORENSIC_RESULTS,
  height = 500,
  width = "100%",
  documentDuration = 3.6,
  documentWidth = 220,
  documentHeight = 310,
  documentGap = 55,
  axisColor = "#38bdf8",
  backgroundColor,
  centerContent,
  centerSize = 58,
  particleCount = 20,
  paused = false,
  className,
  classNames,
  style,
}: MagicTransformProps) {
  // Inject keyframes into head if not already present
  useEffect(() => {
    if (typeof document === "undefined" || document.getElementById(KEYFRAMES_ID)) return;
    const styleEl = document.createElement("style");
    styleEl.id = KEYFRAMES_ID;
    styleEl.textContent = KEYFRAMES_CSS;
    document.head.appendChild(styleEl);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setContainerWidth(el.clientWidth);

    let timeoutId: NodeJS.Timeout | null = null;
    const observer = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? el.clientWidth;
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setContainerWidth((prev) => (Math.abs(prev - w) < 1 ? prev : w));
      }, 100);
    });

    observer.observe(el);
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  const totalDocs = Math.max(1, documents.length);
  const centerX = containerWidth / 2;
  const [beatCount, setBeatCount] = useState(0);
  const startTimeRef = useRef(0);

  const memoKey = useMemo(
    () => `${documentDuration}|${documentWidth}|${documentGap}|${totalDocs}|${centerX}`,
    [documentDuration, documentWidth, documentGap, totalDocs, centerX]
  );

  useEffect(() => {
    if (paused || containerWidth <= 0) return;
    startTimeRef.current = performance.now();
    const cycleTime = documentDuration * totalDocs;
    const totalDist = (totalDocs + 1) * (documentWidth + documentGap);
    const hitTime = ((totalDocs * (documentWidth + documentGap) - documentWidth) / totalDist) * cycleTime;

    let intervalId: NodeJS.Timeout | null = null;
    const elapsed = ((performance.now() - startTimeRef.current) / 1000 - hitTime) % documentDuration;
    const initialDelay = ((elapsed % documentDuration) + documentDuration) % documentDuration;
    const delay = initialDelay < 0.001 ? documentDuration : documentDuration - initialDelay;

    const timeoutId = setTimeout(() => {
      setBeatCount((c) => c + 1);
      intervalId = setInterval(() => {
        setBeatCount((c) => c + 1);
      }, documentDuration * 1000);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [paused, containerWidth, documentDuration, totalDocs, documentWidth, documentGap, memoKey]);

  // Generate particle confetti
  const particles = useMemo(() => {
    const items = [];
    for (let i = 0; i < particleCount; i++) {
      const res = results[i % results.length];
      const seed = i * 9301;
      const pseudoRand = (mul: number) => {
        const val = 233280 * Math.sin(seed + mul * 49297);
        return val - Math.floor(val);
      };

      const angle = (pseudoRand(1) - 0.5) * 1.5;
      const dist = 90 + pseudoRand(2) * 240;
      items.push({
        id: i,
        color: res.color,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist * 0.68,
        rot: (pseudoRand(3) - 0.5) * 360,
        size: 7 + Math.floor(pseudoRand(4) * 8),
        microDelay: pseudoRand(5) * 0.12,
      });
    }
    return items;
  }, [particleCount, results]);

  const rootStyle: React.CSSProperties = {
    width,
    height,
    background: backgroundColor,
    ...style,
  };

  const hasTriggered = beatCount > 0 && !paused;

  // Default Forgify Logo Content for the center transform tile
  const defaultForgifyLogo = (
    <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0A0B0D] border border-[#2A2E37] shadow-[0_0_24px_rgba(56,189,248,0.5)]">
      <span className="font-mono text-[17px] font-bold text-[#38bdf8] select-none tracking-tight">
        F
      </span>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden rounded-2xl bg-[#0A0B0D]", classNames?.root, className)}
      style={rootStyle}
    >
      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${axisColor}25 0%, transparent 60%)`,
        }}
      />

      {/* LEFT: Sliding Document Stream (Clipped at the center axis) */}
      {containerWidth > 0 && (
        <div
          className="pointer-events-none absolute z-10 overflow-hidden"
          style={{
            left: 0,
            width: centerX,
            top: `calc(50% - ${documentHeight / 2}px)`,
            height: documentHeight,
          }}
          aria-hidden="true"
        >
          {documents.map((doc, idx) => (
            <AnimatedSlidingDocument
              key={doc.id}
              index={idx}
              total={totalDocs}
              beat={documentDuration}
              doc={doc}
              documentWidth={documentWidth}
              documentHeight={documentHeight}
              documentGap={documentGap}
              centerX={centerX}
              paused={paused}
              className={classNames?.document}
            />
          ))}
        </div>
      )}

      {/* CENTER: Laser Transform Axis Glow */}
      <div
        className={cn("pointer-events-none absolute z-20", classNames?.axis)}
        style={{
          width: 60,
          height: documentHeight + 40,
          left: "50%",
          top: "50%",
          transform: "translate(-100%, -50%)",
          background: `linear-gradient(90deg, transparent 0%, ${axisColor}15 65%, ${axisColor}30 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Center 2px Vertical Scanner Beam */}
      <div
        className="pointer-events-none absolute z-20"
        style={{
          width: 2,
          height: documentHeight + 60,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          background: axisColor,
          boxShadow: `0 0 16px ${axisColor}, 0 0 32px ${axisColor}`,
        }}
        aria-hidden="true"
      />

      {/* Center Transforming Emblem (Forgify Logo) */}
      <motion.div
        key={`center-logo-${beatCount}`}
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 z-30 flex items-center justify-center rounded-[14px] bg-[#101216] p-1.5 shadow-[0_10px_40px_rgba(56,189,248,0.3)]",
          classNames?.center
        )}
        style={{
          width: centerSize,
          height: centerSize,
          translate: "-50% -50%",
        }}
        initial={{ scale: 1, boxShadow: `0 10px 40px ${axisColor}33` }}
        animate={
          beatCount === 0
            ? undefined
            : {
                scale: [1, 1.18, 1],
                boxShadow: [
                  `0 10px 40px ${axisColor}33`,
                  `0 10px 65px ${axisColor}DD`,
                  `0 10px 40px ${axisColor}33`,
                ],
              }
        }
        transition={{
          duration: Math.min(0.65, 0.5 * documentDuration),
          ease: [0.16, 1, 0.3, 1],
          times: [0, 0.25, 1],
        }}
      >
        {centerContent ?? defaultForgifyLogo}
      </motion.div>

      {/* Confetti Particles Exploding Outward from the Center Axis */}
      {containerWidth > 0 && hasTriggered && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20" aria-hidden="true" key={`particles-${beatCount}`}>
          {particles.map((p) => {
            const duration = Math.min(1.2 * documentDuration, 2.5);
            return (
              <motion.div
                key={p.id}
                className={cn("absolute", classNames?.particle)}
                style={{
                  left: 0,
                  top: 0,
                  width: p.size,
                  height: p.size,
                  translate: "-50% -50%",
                  willChange: "transform, opacity",
                }}
                initial={{ x: 0, y: 0, rotate: 0, opacity: 0, scale: 0.2 }}
                animate={{
                  x: p.dx,
                  y: p.dy,
                  rotate: p.rot,
                  scale: 1,
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  default: { duration, ease: [0.16, 1, 0.3, 1], delay: p.microDelay },
                  opacity: { duration, times: [0, 0.12, 0.5, 1], ease: "easeOut", delay: p.microDelay },
                }}
              >
                <div
                  className="h-full w-full rounded-[3px]"
                  style={{
                    background: p.color,
                    boxShadow: `0 0 8px ${p.color}88`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      )}

      {/* RIGHT: Colorful Forensic Result Cards Flying Out */}
      {containerWidth > 0 && hasTriggered && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20" aria-hidden="true" key={`results-${beatCount}`}>
          {results.map((res, idx) => {
            const count = results.length;
            const spreadAngle = ((count === 1 ? 0.5 : idx / (count - 1)) - 0.5) * 1.05 + ((53 * idx) % 11 - 5) / 60;
            const distance = 210 + ((23 * idx) % 70);
            const targetX = Math.cos(spreadAngle) * distance + (centerSize / 2 + 30);
            const targetY = Math.sin(spreadAngle) * distance;
            const tilt = ((53 * idx) % 24) - 12;
            const delay = 0.03 * (idx % 4);
            const duration = Math.min(1.15 * documentDuration, 2.6);

            return (
              <motion.div
                key={res.id}
                className={cn("absolute flex w-[210px] flex-col gap-1.5", classNames?.result)}
                style={{
                  left: 0,
                  top: 0,
                  transformOrigin: "0% 50%",
                  willChange: "transform, opacity",
                }}
                initial={{ x: 0, y: 0, rotate: tilt, opacity: 0, scale: 0.35 }}
                animate={{
                  x: targetX,
                  y: targetY,
                  rotate: tilt * 0.2,
                  scale: 1,
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  default: { duration, ease: [0.16, 1, 0.3, 1], delay },
                  opacity: { duration, times: [0, 0.12, 0.65, 1], ease: "easeOut", delay },
                }}
              >
                {/* Result Pill Badge */}
                <div
                  className="flex items-center justify-between rounded-lg px-2.5 py-1 shadow-md border border-white/10"
                  style={{ background: res.color, color: res.textColor || "#ffffff" }}
                >
                  <span className="truncate text-[11px] font-semibold">{res.label}</span>
                  {res.icon && <span className="text-[10px] ml-1 shrink-0">{res.icon}</span>}
                </div>

                {/* Result Card Body */}
                <div
                  className={cn(
                    "flex flex-col gap-1 rounded-xl border border-[#2A2E37] bg-[#12161F] p-2.5 shadow-xl backdrop-blur-md",
                    classNames?.resultBody
                  )}
                >
                  {res.metric && (
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#E6E8EB]">
                      <span>{res.metric}</span>
                      <span className="text-[9px] text-[#10b981]">OK</span>
                    </div>
                  )}
                  {res.detail && (
                    <p className="text-[10.5px] leading-snug text-[#9BA1AC] line-clamp-1">
                      {res.detail}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Paused fallback layout if paused is true */}
      {containerWidth > 0 && paused && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20" aria-hidden="true">
          {results.slice(0, 4).map((res, idx) => {
            const posX = centerSize / 2 + 50 + (idx % 2) * 190;
            const posY = -120 + Math.floor(idx / 2) * 120;
            return (
              <div
                key={res.id}
                className={cn("absolute flex w-[180px] flex-col gap-1.5", classNames?.result)}
                style={{
                  left: 0,
                  top: 0,
                  transform: `translate(${posX}px, ${posY}px)`,
                }}
              >
                <div
                  className="rounded-lg px-2.5 py-1 text-[11px] font-semibold shadow-md"
                  style={{ background: res.color, color: res.textColor || "#ffffff" }}
                >
                  {res.label}
                </div>
                <div className="rounded-xl border border-[#2A2E37] bg-[#12161F] p-2 text-[10.5px] text-[#9BA1AC]">
                  {res.metric}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
