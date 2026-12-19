"use client";

import { useState, useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useInView } from "framer-motion";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { LayerPlane } from "@/components/three/LayerPlane";

const EXPLODER_LAYERS = [
  {
    code: "PX-01",
    label: "Pixel Residuals",
    category: "Signal",
    color: "#ef4444",
    lead: "Error-level analysis (ELA) and noise variance maps expose compression disparity from spliced elements.",
    metrics: "ΔELA: 11.4 dB · Threshold: 3.5 dB",
  },
  {
    code: "CP-02",
    label: "Compression Grid",
    category: "Container",
    color: "#06b6d4",
    lead: "8×8 DCT block phase estimation detects secondary re-encoding and ghost grid boundaries.",
    metrics: "Lattice: 2 distinct grids detected",
  },
  {
    code: "OCR-03",
    label: "Glyph & Typography",
    category: "Content",
    color: "#3b82f6",
    lead: "Stroke width variance and font bounding geometry reveal substituted numerals or altered text strings.",
    metrics: "Stroke variance: 2.9× page median",
  },
  {
    code: "LY-04",
    label: "Structural Layout",
    category: "Geometry",
    color: "#a855f7",
    lead: "Baseline alignment and tabular grid projection flag misaligned lines or displaced header markers.",
    metrics: "Grid divergence: 3 elements offset",
  },
  {
    code: "CM-05",
    label: "Copy-Move & Splice",
    category: "Manipulation",
    color: "#eab308",
    lead: "Keypoint descriptor clustering identifies duplicated textures, cloned seals, or patched signatures.",
    metrics: "Cloned clusters: 1 match (42 keypoints)",
  },
  {
    code: "PR-06",
    label: "Attestation & Hash",
    category: "Intelligence",
    color: "#10b981",
    lead: "SHA-256 custody hashing and C2PA JUMBF manifest discovery inspect provenance integrity.",
    metrics: "Attestation: Missing manifest record",
  },
];

function MobileExploder() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = EXPLODER_LAYERS[activeIdx];

  return (
    <div className="rounded-2xl border border-hairline bg-navy-950 p-6 text-white shadow-xl">
      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
        {EXPLODER_LAYERS.map((layer, idx) => (
          <button
            key={layer.code}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${
              activeIdx === idx
                ? "bg-electric-600 text-white font-semibold shadow-md"
                : "bg-navy-900 text-navy-300 hover:bg-navy-800"
            }`}
          >
            {layer.code}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-navy-800 bg-navy-900/60 p-5">
        <div className="flex items-center justify-between">
          <span
            className="rounded px-2 py-0.5 font-mono text-[11px] font-semibold text-white uppercase"
            style={{ backgroundColor: active.color }}
          >
            {active.code}
          </span>
          <span className="font-mono text-xs text-navy-400">{active.category}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-white">{active.label}</h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-200">{active.lead}</p>
        <div className="mt-4 border-t border-navy-800 pt-3 font-mono text-xs text-cyan-accent">
          {active.metrics}
        </div>
      </div>
    </div>
  );
}

export function LayerExploder() {
  const [progress, setProgress] = useState(0.85); // Default nicely separated
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useReducedMotion();

  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const isCanvasVisible = useInView(canvasContainerRef, { margin: "150px" });

  const selectedLayer = hoveredIdx !== null ? EXPLODER_LAYERS[hoveredIdx] : EXPLODER_LAYERS[0];

  return (
    <section id="layers" className="relative border-b border-hairline bg-[#040a14] py-24 text-white overflow-hidden">
      {/* Background cyber grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(26,63,245,0.15),transparent_60%)]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                Deconstructed Forensic Stack
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                The 3D Exploded Layer Stack
              </h2>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-navy-300">
                A single document is not one image — it is a convergence of signals. Explore how
                Forgify separates a document into distinct diagnostic planes to pinpoint exact tampering locations.
              </p>
            </div>

            {/* Slider control on desktop */}
            {!isMobile && !reducedMotion && (
              <div className="rounded-xl border border-navy-800 bg-navy-950/80 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-6 text-xs text-navy-300 font-mono">
                  <span>COLLAPSED</span>
                  <span className="text-cyan-accent font-semibold">
                    {Math.round(progress * 100)}% SEPARATION
                  </span>
                  <span>EXPLODED</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={progress}
                  onChange={(e) => setProgress(parseFloat(e.target.value))}
                  aria-label="Layer separation progress"
                  className="mt-2.5 h-1.5 w-56 cursor-pointer appearance-none rounded-lg bg-navy-800 accent-electric-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent"
                />
              </div>
            )}
          </div>
        </MotionReveal>

        <div className="mt-12">
          {isMobile || reducedMotion ? (
            <MobileExploder />
          ) : (
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
              {/* 3D WebGL Canvas */}
              <div
                ref={canvasContainerRef}
                className="relative h-[560px] w-full rounded-2xl border border-navy-800/80 bg-navy-950/50 shadow-2xl backdrop-blur-sm overflow-hidden"
              >
                <Canvas
                  frameloop={isCanvasVisible ? "always" : "never"}
                  camera={{ position: [0, 0, 7.5], fov: 42 }}
                  dpr={[1, 1.5]}
                  gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                >
                  <ambientLight intensity={1.0} />
                  <directionalLight position={[5, 6, 5]} intensity={1.4} color="#ffffff" />
                  <pointLight position={[-4, 3, 2]} intensity={2.0} color="#1a3ff5" />
                  <pointLight position={[3, -3, 3]} intensity={1.5} color="#06b6d4" />

                  <Suspense fallback={null}>
                    <group position={[0, -0.1, 0]}>
                      {EXPLODER_LAYERS.map((layer, idx) => (
                        <LayerPlane
                          key={layer.code}
                          index={idx}
                          totalLayers={EXPLODER_LAYERS.length}
                          label={layer.label}
                          code={layer.code}
                          category={layer.category}
                          color={layer.color}
                          progress={progress}
                          hovered={hoveredIdx === idx}
                          onPointerOver={() => setHoveredIdx(idx)}
                          onPointerOut={() => {}}
                        />
                      ))}
                    </group>
                  </Suspense>
                </Canvas>

                {/* Layer selector pills at canvas bottom */}
                <div className="absolute bottom-4 inset-x-4 flex justify-center gap-2 overflow-x-auto no-scrollbar">
                  {EXPLODER_LAYERS.map((l, idx) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setHoveredIdx(idx)}
                      className={`rounded-md px-3 py-1 font-mono text-[11px] transition-all ${
                        hoveredIdx === idx
                          ? "bg-white text-navy-950 font-bold shadow-lg scale-105"
                          : "border border-navy-800 bg-navy-950/90 text-navy-300 hover:text-white"
                      }`}
                    >
                      {l.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inspector Card */}
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl border border-navy-800 bg-navy-900/60 p-6 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded px-2.5 py-1 font-mono text-xs font-bold text-white uppercase"
                      style={{ backgroundColor: selectedLayer.color }}
                    >
                      {selectedLayer.code}
                    </span>
                    <span className="font-mono text-xs text-navy-400 uppercase tracking-wider">
                      {selectedLayer.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
                    {selectedLayer.label}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-navy-200">
                    {selectedLayer.lead}
                  </p>

                  <div className="mt-6 rounded-xl border border-navy-800 bg-navy-950/80 p-4">
                    <span className="font-mono text-[10px] text-navy-400 uppercase tracking-widest block">
                      Live Telemetry Metric
                    </span>
                    <p className="mt-1 font-mono text-sm font-semibold text-cyan-accent">
                      {selectedLayer.metrics}
                    </p>
                  </div>
                </div>

                {/* Quick layers index list */}
                <div className="grid grid-cols-2 gap-2">
                  {EXPLODER_LAYERS.map((layer, idx) => (
                    <button
                      key={layer.code}
                      type="button"
                      onClick={() => setHoveredIdx(idx)}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all ${
                        hoveredIdx === idx
                          ? "border-cyan-accent/60 bg-navy-900/80 shadow-md"
                          : "border-navy-900 bg-navy-950/40 hover:border-navy-800"
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-xs shrink-0"
                        style={{ backgroundColor: layer.color }}
                      />
                      <div className="min-w-0 truncate">
                        <p className="font-mono text-[11px] font-bold text-white truncate">
                          {layer.code} · {layer.label}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
