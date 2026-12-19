"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { HeroVisual } from "@/components/landing/Hero";
import { DocumentPlane } from "@/components/three/DocumentPlane";
import { ParticleField } from "@/components/three/ParticleField";

function Hero3DCanvas() {
  return (
    <div className="relative h-[480px] w-full sm:h-[560px] lg:h-[620px]">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(26,63,245,0.18),transparent_70%)]" />

      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        dpr={[1, 1.5]}
        className="h-full w-full rounded-2xl"
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-4, -3, 2]} intensity={2.0} color="#1a3ff5" />
        <pointLight position={[3, 3, 2]} intensity={1.5} color="#06b6d4" />

        <Suspense fallback={null}>
          <ParticleField count={100} />
          <DocumentPlane />
        </Suspense>
      </Canvas>

      {/* Subtle bottom caption */}
      <p className="mt-2 text-center font-mono text-[11px] text-graphite-500">
        Move cursor over document to inspect layer depth &amp; spectral scan
      </p>
    </div>
  );
}

import { useSyncExternalStore } from "react";

const emptySub = () => () => {};

export function Hero3D() {
  const mounted = useSyncExternalStore(emptySub, () => true, () => false);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-hairline bg-white pt-12 pb-20 sm:pt-16 sm:pb-28">
      {/* Background subtle grid */}
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          <div>
            <MotionReveal>
              <p className="font-mono text-xs font-semibold tracking-wider text-electric-600 uppercase">
                Multi-Layer Forensic Engine · v2.4
              </p>
            </MotionReveal>

            <MotionReveal delay={100}>
              <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-navy-950 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Investigate every layer.{" "}
                <span className="bg-gradient-to-r from-electric-600 to-cyan-accent bg-clip-text text-transparent">
                  Detect every forgery.
                </span>
              </h1>
            </MotionReveal>

            <MotionReveal delay={200}>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-graphite-500 sm:text-[17px]">
                Reference-assisted digital document forensics combining pixel error residuals,
                quantisation lattice history, micro-glyph geometry, and cryptographic provenance
                into explainable, defensible evidence reports.
              </p>
            </MotionReveal>

            <MotionReveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/analyze"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-navy-950 px-6 py-3.5 text-[14.5px] font-medium text-white shadow-lg transition-all hover:bg-navy-900 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                  Launch Analysis Workbench
                  <svg
                    viewBox="0 0 16 16"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>

                <Link
                  href="/methodology"
                  className="group inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-5 py-3.5 text-[14.5px] font-medium text-navy-900 shadow-sm transition-all hover:border-electric-400 hover:text-electric-600 hover:-translate-y-0.5"
                >
                  Forensic Methodology
                  <svg
                    viewBox="0 0 16 16"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M6 3l5 5-5 5" />
                  </svg>
                </Link>
              </div>
            </MotionReveal>

            {/* Quick credibility checklist */}
            <MotionReveal delay={400}>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-hairline pt-6">
                <div>
                  <p className="font-mono text-2xl font-semibold text-navy-950">11</p>
                  <p className="mt-0.5 text-[12px] text-graphite-500">Forensic layers</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-navy-950">&lt; 3.2s</p>
                  <p className="mt-0.5 text-[12px] text-graphite-500">Inference pipeline</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-navy-950">100%</p>
                  <p className="mt-0.5 text-[12px] text-graphite-500">Traceable reasoning</p>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right column: 3D canvas or fallback */}
          <div className="relative">
            {!mounted ? (
              <div className="flex h-[480px] items-center justify-center rounded-2xl border border-hairline bg-surface">
                <span className="font-mono text-xs text-graphite-500">Loading 3D workspace...</span>
              </div>
            ) : isMobile || reducedMotion ? (
              <HeroVisual />
            ) : (
              <Hero3DCanvas />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
