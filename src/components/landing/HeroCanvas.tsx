"use client";

import { useEffect, useRef, useState, useCallback, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useInView } from "framer-motion";
import * as THREE from "three";
import { Document3D } from "./Document3D";
import { HERO_DOCUMENTS, HeroDocument } from "@/data/heroDocuments";

/**
 * AnimatedCard handles the 3D edge-turn spring transition when the active document swaps.
 * Flips 90 degrees to edge-on, swaps texture & geometry while invisible to the camera,
 * then smoothly rotates back in.
 */
function AnimatedCard({
  doc,
  onHoverTamper,
  cursorPos,
  onTransitionStateChange,
}: {
  doc: HeroDocument;
  onHoverTamper: (hovered: boolean) => void;
  cursorPos: { current: { x: number; y: number } };
  onTransitionStateChange: (busy: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [currentDoc, setCurrentDoc] = useState(doc);
  const isFlipping = useRef(false);
  const flipProgress = useRef(0); // 0 = face-on, 1 = edge-on
  const targetDocRef = useRef(doc);

  useEffect(() => {
    if (doc.id !== currentDoc.id) {
      targetDocRef.current = doc;
      isFlipping.current = true;
      onTransitionStateChange(true);
      const timer = setTimeout(() => {
        setCurrentDoc(doc);
        isFlipping.current = false;
        flipProgress.current = 0;
        onTransitionStateChange(false);
      }, 550);
      return () => clearTimeout(timer);
    }
  }, [doc, currentDoc, onTransitionStateChange]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (isFlipping.current) {
      // Rotate out to edge-on (90 deg)
      flipProgress.current += delta * 5.5;
      if (flipProgress.current >= 1) {
        // Swap document while edge-on (invisible)
        setCurrentDoc(targetDocRef.current);
        flipProgress.current = -1; // Begin entering from -90 deg
      }
    } else if (flipProgress.current < 0) {
      // Rotate in from edge-on
      flipProgress.current += delta * 5.5;
      if (flipProgress.current >= 0) {
        flipProgress.current = 0;
        isFlipping.current = false;
        onTransitionStateChange(false);
      }
    }

    // Apply rotation and subtle depth spring
    groupRef.current.rotation.y = flipProgress.current * (Math.PI / 2);
    groupRef.current.position.z = -Math.abs(flipProgress.current) * 0.45;
  });

  return (
    <group ref={groupRef}>
      <Document3D
        document={currentDoc}
        onHoverTamper={onHoverTamper}
        cursorPos={cursorPos}
      />
    </group>
  );
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(containerRef, { margin: "150px" });
  const [tamperHovered, setTamperHovered] = useState(false);
  const [docIndex, setDocIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const activeDoc = HERO_DOCUMENTS[docIndex];

  // Normalized cursor coordinates across the entire hero / window [-1, 1]
  const cursorPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      cursorPos.current = { x, y };
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const handlePrev = useCallback(() => {
    if (isTransitioning) return;
    setDocIndex((prev) => (prev > 0 ? prev - 1 : HERO_DOCUMENTS.length - 1));
  }, [isTransitioning]);

  const handleNext = useCallback(() => {
    if (isTransitioning) return;
    setDocIndex((prev) => (prev < HERO_DOCUMENTS.length - 1 ? prev + 1 : 0));
  }, [isTransitioning]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    },
    [handlePrev, handleNext]
  );

  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
      if (!gl) setWebGLSupported(false);
    } catch {
      setWebGLSupported(false);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative flex flex-col items-center outline-none focus-visible:ring-2 focus-visible:ring-electric-500 rounded-2xl"
    >
      <div className="relative h-[440px] w-full sm:h-[480px]">
        {/* Background soft radial glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(26,63,245,0.12),transparent_70%)]" />

        {webGLSupported ? (
          <Canvas
            frameloop="always"
            camera={{ position: [0, 0, 4.6], fov: 42 }}
            dpr={[1, 1.5]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            className="h-full w-full rounded-2xl"
          >
            {/* Calibrated lighting: reduced ambient wash so card textures render rich, true colors */}
            <ambientLight intensity={0.8} />
            <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
            <directionalLight position={[-4, -3, -2]} intensity={0.4} color="#c8d6ea" />
            <pointLight position={[-3, 2, 2]} intensity={1.0} color="#1a3ff5" />
            <pointLight position={[3, -2, 2]} intensity={0.8} color="#06b6d4" />

            <Suspense fallback={null}>
              <AnimatedCard
                doc={activeDoc}
                onHoverTamper={setTamperHovered}
                cursorPos={cursorPos}
                onTransitionStateChange={setIsTransitioning}
              />
            </Suspense>
          </Canvas>
        ) : (
          <div className="relative h-full w-full flex items-center justify-center p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeDoc.imagePath}
              alt={activeDoc.label}
              className="max-h-[380px] max-w-full rounded-xl object-contain shadow-xl"
            />
          </div>
        )}

        {/* Tamper Finding Floating Tooltip Overlay */}
        <div
          className={`pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 transition-all duration-300 ${
            tamperHovered ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          }`}
        >
          <div className="rounded-xl border border-electric-200 bg-white/95 px-4 py-2.5 text-center shadow-xl backdrop-blur-md">
            <div className="font-mono text-[10px] font-bold text-electric-600 uppercase tracking-wider">
              {activeDoc.tooltip.badge}
            </div>
            <p className="mt-1 text-[12.5px] font-semibold text-navy-950">
              {activeDoc.tooltip.finding}
            </p>
            <p className="mt-0.5 font-mono text-[10.5px] tracking-wide text-[#b42318] uppercase">
              {activeDoc.tooltip.anomaly}
            </p>
          </div>
          <div className="mx-auto h-2 w-px bg-electric-300" />
          <div className="mx-auto h-1.5 w-1.5 -translate-y-0.5 rotate-45 border-r border-b border-electric-300 bg-white" />
        </div>
      </div>

      {/* 3D Document Carousel Controls */}
      <div className="mt-4 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous document"
            onClick={handlePrev}
            disabled={isTransitioning}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-navy-200 bg-white text-navy-900 shadow-xs transition-colors hover:bg-navy-50 active:scale-95 disabled:opacity-40"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13l-5-5 5-5" />
            </svg>
          </button>

          <span className="font-mono text-xs font-semibold tracking-wider text-navy-950 min-w-[130px] text-center">
            {activeDoc.shortLabel} {docIndex + 1} of {HERO_DOCUMENTS.length}
          </span>

          <button
            type="button"
            aria-label="Next document"
            onClick={handleNext}
            disabled={isTransitioning}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-navy-200 bg-white text-navy-900 shadow-xs transition-colors hover:bg-navy-50 active:scale-95 disabled:opacity-40"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        </div>

        {/* Carousel indicator dots */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Select document">
          {HERO_DOCUMENTS.map((doc, idx) => (
            <button
              key={doc.id}
              type="button"
              role="tab"
              aria-selected={docIndex === idx}
              aria-label={`Show ${doc.label}`}
              onClick={() => {
                if (!isTransitioning && docIndex !== idx) {
                  setDocIndex(idx);
                }
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                docIndex === idx
                  ? "w-5 bg-electric-600"
                  : "w-1.5 bg-navy-200 hover:bg-navy-400"
              }`}
            />
          ))}
        </div>

        <p className="text-center text-xs text-graphite-500">
          Hover over the highlighted tamper field to inspect forensic finding
        </p>
      </div>
    </div>
  );
}
