"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";
import {
  GRAPH_NODES,
  FLOW_EDGES,
  type FlowNode,
  type FlowEdge,
} from "@/data/engineFlowGraph";

/**
 * Computes SVG path string with right-angle elbows based on node coordinates.
 * Dynamic and adapts to node boundaries without hard-coding.
 */
function computeEdgePath(
  edge: FlowEdge,
  nodeMap: Map<string, FlowNode>
): string {
  const from = nodeMap.get(edge.from);
  const to = nodeMap.get(edge.to);
  if (!from || !to) return "";

  const startX = from.x;
  const startY = from.y + from.height / 2;
  const endX = to.x;
  const endY = to.y - to.height / 2;

  // 1. Straight spine
  if (edge.connectorType === "straight" || startX === endX) {
    return `M ${startX} ${startY} L ${endX} ${endY}`;
  }

  // 2. Right-angle fan-out bus (03 -> Groups A, B, C, D)
  if (edge.connectorType === "branch") {
    const busY = startY + (endY - startY) * 0.5;
    return `M ${startX} ${startY} L ${startX} ${busY} L ${endX} ${busY} L ${endX} ${endY}`;
  }

  // 3. Right-angle merge bus (Groups A, B, C, D -> 05)
  if (edge.connectorType === "converge") {
    const mergeBusY = startY + (endY - startY) * 0.5;
    return `M ${startX} ${startY} L ${startX} ${mergeBusY} L ${endX} ${mergeBusY} L ${endX} ${endY}`;
  }

  return `M ${startX} ${startY} L ${endX} ${endY}`;
}

interface Beat {
  id: string;
  stageNumber: string;
  title: string;
  subTitle?: string;
  activeNodeId?: string;
  highlightNodeIds: string[];
  scale: number;
  targetX: number;
  targetY: number;
  edgeIdsToDraw: string[];
}

const ZOOM_S = 1.4;

const BEATS: Beat[] = [
  // ── Beat 1: Stage 01 (500, 50) ──
  {
    id: "beat-01",
    stageNumber: "01",
    title: "Ingestion (Upload)",
    subTitle: "Read-only exhibit buffer",
    activeNodeId: "stage-01",
    highlightNodeIds: ["stage-01"],
    scale: ZOOM_S,
    targetX: 500 - 500 * ZOOM_S, // -200
    targetY: 360 - 50 * ZOOM_S,  // 290
    edgeIdsToDraw: [],
  },

  // ── Beat 2: Stage 02 (500, 170) ──
  {
    id: "beat-02",
    stageNumber: "02",
    title: "Container Validation & Hashing",
    subTitle: "Magic bytes & cryptographic checksums",
    activeNodeId: "stage-02",
    highlightNodeIds: ["stage-02"],
    scale: ZOOM_S,
    targetX: -200,
    targetY: 360 - 170 * ZOOM_S, // 122
    edgeIdsToDraw: ["e1-2"],
  },

  // ── Beat 3: Stage 03 (500, 290) ──
  {
    id: "beat-03",
    stageNumber: "03",
    title: "Structural Extraction",
    subTitle: "Metadata, quantization tables & OCR text",
    activeNodeId: "stage-03",
    highlightNodeIds: ["stage-03"],
    scale: ZOOM_S,
    targetX: -200,
    targetY: 360 - 290 * ZOOM_S, // -46
    edgeIdsToDraw: ["e2-3"],
  },

  // ── Beat 4a: Group A (125, 445) ──
  {
    id: "beat-04a",
    stageNumber: "04",
    title: "Group A: Pixel & Signal Integrity",
    subTitle: "ΔELA residuals, compression archaeology, copy-move",
    activeNodeId: "group-a",
    highlightNodeIds: ["group-a"],
    scale: ZOOM_S,
    targetX: 500 - 125 * ZOOM_S, // 325
    targetY: 360 - 445 * ZOOM_S, // -263
    edgeIdsToDraw: ["e3-a"],
  },

  // ── Beat 4b: Group B (375, 445) ──
  {
    id: "beat-04b",
    stageNumber: "04",
    title: "Group B: File & Provenance",
    subTitle: "Metadata chronology, C2PA discovery, signature checks",
    activeNodeId: "group-b",
    highlightNodeIds: ["group-b"],
    scale: ZOOM_S,
    targetX: 500 - 375 * ZOOM_S, // -25
    targetY: -263,
    edgeIdsToDraw: ["e3-b"],
  },

  // ── Beat 4c: Group C (625, 445) ──
  {
    id: "beat-04c",
    stageNumber: "04",
    title: "Group C: Text & Layout Geometry",
    subTitle: "Glyph metrics, layout grid, QR, arithmetic logic",
    activeNodeId: "group-c",
    highlightNodeIds: ["group-c"],
    scale: ZOOM_S,
    targetX: 500 - 625 * ZOOM_S, // -375
    targetY: -263,
    edgeIdsToDraw: ["e3-c"],
  },

  // ── Beat 4d: Group D (875, 445) ──
  {
    id: "beat-04d",
    stageNumber: "04",
    title: "Group D: Generative-AI Attribution",
    subTitle: "2D FFT Fourier power spectrum for diffusion artifacts",
    activeNodeId: "group-d",
    highlightNodeIds: ["group-d"],
    scale: ZOOM_S,
    targetX: 500 - 875 * ZOOM_S, // -725
    targetY: -263,
    edgeIdsToDraw: ["e3-d"],
  },

  // ── Beat 4-overview: Pull back to show all four groups ──
  {
    id: "beat-04-all",
    stageNumber: "04",
    title: "Parallel Forensic Detection Space",
    subTitle: "Eleven specialized detectors execute simultaneously",
    activeNodeId: undefined,
    highlightNodeIds: ["group-a", "group-b", "group-c", "group-d"],
    scale: 0.98,
    targetX: 500 - 500 * 0.98, // 10
    targetY: 360 - 445 * 0.98, // -76
    edgeIdsToDraw: ["ea-5", "eb-5", "ec-5", "ed-5"],
  },

  // ── Beat 5: Stage 05 (500, 600) ──
  {
    id: "beat-05",
    stageNumber: "05",
    title: "Spatial Correlation",
    subTitle: "Multi-layer IoU bounding box coincidence",
    activeNodeId: "stage-05",
    highlightNodeIds: ["stage-05"],
    scale: ZOOM_S,
    targetX: -200,
    targetY: 360 - 600 * ZOOM_S, // -480
    edgeIdsToDraw: [],
  },

  // ── Beat 6: Stage 06 (500, 710) ──
  {
    id: "beat-06",
    stageNumber: "06",
    title: "Evidence Fusion Engine",
    subTitle: "Calibrated linear opinion pool & agreement index",
    activeNodeId: "stage-06",
    highlightNodeIds: ["stage-06"],
    scale: ZOOM_S,
    targetX: -200,
    targetY: 360 - 710 * ZOOM_S, // -634
    edgeIdsToDraw: ["e5-6"],
  },

  // ── Beat 7: Stage 07 (500, 820) ──
  {
    id: "beat-07",
    stageNumber: "07",
    title: "Evidence Dossier",
    subTitle: "0–100 risk score, localized overlays & decision rationale",
    activeNodeId: "stage-07",
    highlightNodeIds: ["stage-07"],
    scale: ZOOM_S,
    targetX: -200,
    targetY: 360 - 820 * ZOOM_S, // -788
    edgeIdsToDraw: ["e6-7"],
  },

  // ── Beat 8: Stage 08 (500, 930) ──
  {
    id: "beat-08",
    stageNumber: "08",
    title: "Case Persistence & REST API",
    subTitle: "Read-only export, JSON schema & case store",
    activeNodeId: "stage-08",
    highlightNodeIds: ["stage-08"],
    scale: ZOOM_S,
    targetX: -200,
    targetY: 360 - 930 * ZOOM_S, // -942
    edgeIdsToDraw: ["e7-8"],
  },
];

const SEQUENTIAL_NODE_IDS = [
  "stage-01",
  "stage-02",
  "stage-03",
  "group-a",
  "group-b",
  "group-c",
  "group-d",
  "stage-05",
  "stage-06",
  "stage-07",
  "stage-08",
];

export function EngineFlow() {
  const scopeRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const bgGridRef = useRef<HTMLDivElement>(null);

  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [pinnedNodeId, setPinnedNodeId] = useState<string | null>(null);
  const [expandedMobileStep, setExpandedMobileStep] = useState<string | null>(null);
  const markerPrefix = useId().replace(/:/g, "");

  const activeBeat = BEATS[activeBeatIndex] ?? BEATS[0];

  const nodeMap = useMemo(() => {
    const map = new Map<string, FlowNode>();
    for (const node of GRAPH_NODES) {
      map.set(node.id, node);
    }
    return map;
  }, []);

  const edgePaths = useMemo(() => {
    return FLOW_EDGES.map((edge) => ({
      ...edge,
      d: computeEdgePath(edge, nodeMap),
      isGreen: edge.to === "stage-07" || edge.from === "stage-07",
    }));
  }, [nodeMap]);

  const activeScrolledNodeId = activeBeat.activeNodeId || activeBeat.highlightNodeIds[0];
  const activeScrolledNode = useMemo(() => {
    return nodeMap.get(activeScrolledNodeId) ?? GRAPH_NODES[0];
  }, [activeScrolledNodeId, nodeMap]);

  const activeDetailNode = useMemo(() => {
    if (pinnedNodeId) return nodeMap.get(pinnedNodeId) ?? activeScrolledNode;
    if (hoveredNodeId) return nodeMap.get(hoveredNodeId) ?? activeScrolledNode;
    return activeScrolledNode;
  }, [pinnedNodeId, hoveredNodeId, activeScrolledNode, nodeMap]);

  // ── Keyboard (Esc) listener ──
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinnedNodeId(null);
        setHoveredNodeId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ── Scrolling listener: Release manual pin on active scroll so camera tracking resumes ──
  useEffect(() => {
    const handleScroll = () => {
      if (pinnedNodeId || hoveredNodeId) {
        setPinnedNodeId(null);
        setHoveredNodeId(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleScroll);
    };
  }, [pinnedNodeId, hoveredNodeId]);

  // ── GSAP matchMedia Setup ──
  useEffect(() => {
    if (!scopeRef.current) return;
    const mm = gsap.matchMedia(scopeRef.current);

    // 1. Desktop & Motion-Safe (>= 768px): Scrubbed Pinned Camera Flow with Depth-of-Field
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      if (!cameraRef.current || !pinContainerRef.current) return;

      gsap.set(cameraRef.current, {
        transformOrigin: "0 0",
        scale: BEATS[0].scale,
        x: BEATS[0].targetX,
        y: BEATS[0].targetY,
      });

      gsap.set("[data-flow-edge]", { strokeDashoffset: 1 });
      gsap.set("[data-flow-node]", {
        xPercent: -50,
        yPercent: -50,
        filter: "blur(5px)",
        opacity: 0.35,
        scale: 0.94,
        zIndex: 1,
      });
      gsap.set("[data-flow-node='stage-01']", {
        xPercent: -50,
        yPercent: -50,
        filter: "blur(0px)",
        opacity: 1,
        scale: 1.05,
        zIndex: 20,
      });
      gsap.set("[data-flow-node='stage-02']", {
        xPercent: -50,
        yPercent: -50,
        filter: "blur(2px)",
        opacity: 0.75,
        scale: 0.98,
        zIndex: 10,
      });

      let beatThresholds: number[] = [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinContainerRef.current,
          start: "top 64px",
          end: `+=${BEATS.length * 60}%`,
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            let current = 0;
            for (let i = 0; i < beatThresholds.length; i++) {
              if (p >= beatThresholds[i]) {
                current = i;
              }
            }
            setActiveBeatIndex((prev) => (prev !== current ? current : prev));
          },
        },
      });

      BEATS.forEach((beat, i) => {
        const beatLabel = `beat-${i}`;
        tl.addLabel(beatLabel);

        // Move camera to this beat's focal coordinates
        tl.to(
          cameraRef.current,
          {
            x: beat.targetX,
            y: beat.targetY,
            scale: beat.scale,
            duration: 0.8,
            ease: "power2.inOut",
          },
          beatLabel
        );

        // Progressively draw incoming edges
        if (beat.edgeIdsToDraw.length > 0) {
          beat.edgeIdsToDraw.forEach((edgeId) => {
            tl.to(
              `[data-edge-id="${edgeId}"]`,
              {
                strokeDashoffset: 0,
                duration: 0.6,
                ease: "power1.inOut",
              },
              beatLabel
            );
          });
        }

        if (bgGridRef.current) {
          tl.to(
            bgGridRef.current,
            {
              opacity: beat.scale > 1.2 ? 0.35 : 0.75,
              duration: 0.8,
              ease: "power2.inOut",
            },
            beatLabel
          );
        }

        const activeIndices = beat.highlightNodeIds.map((id) =>
          SEQUENTIAL_NODE_IDS.indexOf(id)
        );

        SEQUENTIAL_NODE_IDS.forEach((nodeId, idx) => {
          let minDistance = 999;
          activeIndices.forEach((actIdx) => {
            if (actIdx >= 0) {
              const dist = Math.abs(idx - actIdx);
              if (dist < minDistance) minDistance = dist;
            }
          });

          let targetBlur = "blur(5px)";
          let targetOpacity = 0.28;
          let targetScale = 0.94;
          let targetZIndex = 1;

          if (minDistance === 0) {
            targetBlur = "blur(0px)";
            targetOpacity = 1;
            targetScale = 1.05;
            targetZIndex = 20;
          } else if (minDistance === 1) {
            targetBlur = "blur(2px)";
            targetOpacity = 0.65;
            targetScale = 0.98;
            targetZIndex = 10;
          }

          tl.to(
            `[data-flow-node="${nodeId}"]`,
            {
              xPercent: -50,
              yPercent: -50,
              filter: targetBlur,
              opacity: targetOpacity,
              scale: targetScale,
              zIndex: targetZIndex,
              duration: 0.6,
              ease: "power1.out",
            },
            beatLabel
          );
        });

        // Add pause after centering before transitioning to next beat
        tl.to({}, { duration: 0.5 });
      });

      // Exit tween: return to full overview
      tl.addLabel("exit");
      tl.to(cameraRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "power2.inOut",
      })
        .to(
          "[data-flow-node]",
          {
            filter: "blur(0px)",
            opacity: 1,
            scale: 1,
            zIndex: 10,
            duration: 0.6,
            ease: "power2.out",
          },
          "<"
        )
        .to(
          "[data-flow-edge]",
          {
            strokeDashoffset: 0,
            duration: 0.6,
          },
          "<"
        );

      if (bgGridRef.current) {
        tl.to(
          bgGridRef.current,
          {
            opacity: 0.8,
            duration: 0.6,
          },
          "<"
        );
      }

      beatThresholds = BEATS.map(
        (_, i) => (tl.labels[`beat-${i}`] + 0.25) / tl.duration()
      );
    });

    // 2. Reduced-Motion Mode: Static flowchart with no pin, no camera zoom, and no blur
    mm.add("(prefers-reduced-motion: reduce) and (min-width: 768px)", () => {
      gsap.set("[data-flow-edge]", { strokeDashoffset: 0 });
      gsap.set("[data-flow-node]", { xPercent: -50, yPercent: -50, filter: "none", opacity: 1, scale: 1 });
      if (cameraRef.current) {
        gsap.set(cameraRef.current, { x: 0, y: 0, scale: 1 });
      }
      if (bgGridRef.current) {
        gsap.set(bgGridRef.current, { opacity: 0.7 });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={scopeRef}
      id="pipeline"
      className="scroll-mt-16 border-b border-[#1E2127] bg-[#0A0B0D] py-12 md:py-0"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Mobile-only Header */}
        <header className="mx-auto max-w-3xl text-center md:hidden mb-8">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#82AAFF] uppercase">
            Platform Architecture
          </p>
          <h2 className="header-gradient-text mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
            Eight-Stage Forensic Pipeline
          </h2>
          <p className="mt-2 text-xs text-[#9BA1AC] sm:text-sm">
            Every exhibit moves through eight deterministic stages. Inspect the forensic pipeline steps below.
          </p>
        </header>

        {/* ─────────────────────────────────────────────────────────────
            MOBILE VIEW (< 768px): Vertical Stepper with Stacked Group 04
            ───────────────────────────────────────────────────────────── */}
        <div className="mt-10 block md:hidden">
          <ol className="relative space-y-4 border-l-2 border-[#1E2127] ml-4 pl-4">
            {/* Step 01 */}
            <MobileStepItem
              node={nodeMap.get("stage-01")!}
              isExpanded={expandedMobileStep === "stage-01"}
              onToggle={() =>
                setExpandedMobileStep((prev) => (prev === "stage-01" ? null : "stage-01"))
              }
            />

            {/* Step 02 */}
            <MobileStepItem
              node={nodeMap.get("stage-02")!}
              isExpanded={expandedMobileStep === "stage-02"}
              onToggle={() =>
                setExpandedMobileStep((prev) => (prev === "stage-02" ? null : "stage-02"))
              }
            />

            {/* Step 03 */}
            <MobileStepItem
              node={nodeMap.get("stage-03")!}
              isExpanded={expandedMobileStep === "stage-03"}
              onToggle={() =>
                setExpandedMobileStep((prev) => (prev === "stage-03" ? null : "stage-03"))
              }
            />

            {/* Step 04: Stack of 4 Groups */}
            <li className="relative pt-2 pb-3">
              <span className="absolute -left-[25px] top-4 flex h-6 w-6 items-center justify-center rounded-md bg-[#82AAFF] font-mono text-xs font-bold text-[#0A0B0D] shadow-xs">
                04
              </span>
              <div className="rounded-xl border border-[#1E2127] bg-[#101216] p-3.5">
                <span className="font-mono text-[10px] font-bold text-[#82AAFF] uppercase">
                  Stage 04 · Parallel Detectors
                </span>
                <h3 className="mt-0.5 text-sm font-medium text-[#E6E8EB]">
                  Four Specialized Forensic Groups
                </h3>
                <p className="mt-1 text-xs text-[#9BA1AC]">
                  Eleven detectors evaluate distinct document layers in parallel:
                </p>

                {/* Sub-group Stack */}
                <div className="mt-3 space-y-2.5">
                  {["group-a", "group-b", "group-c", "group-d"].map((groupId) => {
                    const groupNode = nodeMap.get(groupId)!;
                    const isOpen = expandedMobileStep === groupId;

                    return (
                      <div
                        key={groupId}
                        className="rounded-lg border border-[#1E2127] bg-[#16181D] p-3 shadow-xs"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileStep((prev) =>
                              prev === groupId ? null : groupId
                            )
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#82AAFF] rounded-md"
                        >
                          <div>
                            <span className="font-mono text-[9.5px] font-bold text-[#82AAFF] uppercase">
                              {groupNode.stageNumber}
                            </span>
                            <h4 className="text-xs font-medium text-[#E6E8EB]">
                              {groupNode.title}
                            </h4>
                          </div>
                          <span className="text-xs text-[#7B818B] transition-transform">
                            {isOpen ? "▲" : "▼"}
                          </span>
                        </button>
                        <p className="mt-1 text-[11px] text-[#9BA1AC]">
                          {groupNode.summary}
                        </p>

                        {isOpen && (
                          <div className="mt-2.5 border-t border-[#1E2127] pt-2 text-[10.5px] font-mono text-[#9BA1AC] space-y-1.5">
                            <div>
                              <strong className="text-[#E6E8EB]">Input:</strong>{" "}
                              {groupNode.detail.input}
                            </div>
                            <div>
                              <strong className="text-[#E6E8EB]">Output:</strong>{" "}
                              {groupNode.detail.output}
                            </div>
                            {groupNode.detail.detectors && (
                              <div className="pt-1">
                                <strong className="text-[#E6E8EB]">Detectors:</strong>
                                <ul className="mt-1 space-y-0.5 pl-2">
                                  {groupNode.detail.detectors.map((d) => (
                                    <li key={d} className="text-[#7B818B]">
                                      • {d}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </li>

            {/* Step 05 */}
            <MobileStepItem
              node={nodeMap.get("stage-05")!}
              isExpanded={expandedMobileStep === "stage-05"}
              onToggle={() =>
                setExpandedMobileStep((prev) => (prev === "stage-05" ? null : "stage-05"))
              }
            />

            {/* Step 06 */}
            <MobileStepItem
              node={nodeMap.get("stage-06")!}
              isExpanded={expandedMobileStep === "stage-06"}
              onToggle={() =>
                setExpandedMobileStep((prev) => (prev === "stage-06" ? null : "stage-06"))
              }
            />

            {/* Step 07 (Green Final Output) */}
            <MobileStepItem
              node={nodeMap.get("stage-07")!}
              isExpanded={expandedMobileStep === "stage-07"}
              onToggle={() =>
                setExpandedMobileStep((prev) => (prev === "stage-07" ? null : "stage-07"))
              }
              isTerminalGreen
            />

            {/* Step 08 */}
            <MobileStepItem
              node={nodeMap.get("stage-08")!}
              isExpanded={expandedMobileStep === "stage-08"}
              onToggle={() =>
                setExpandedMobileStep((prev) => (prev === "stage-08" ? null : "stage-08"))
              }
            />
          </ol>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            DESKTOP VIEW (>= 768px):
            - Dual-pane Workstation: Flowchart Canvas on Left, Live Tracking Inspector on Right
            - Pins smoothly below navbar (top 64px) with integrated header
            - 100% visible specifications with zero clipping or text cutoff
            ───────────────────────────────────────────────────────────── */}
        <div className="hidden md:block">
          <div
            ref={pinContainerRef}
            onClick={() => {
              if (pinnedNodeId) setPinnedNodeId(null);
            }}
            className="relative mx-auto flex flex-col justify-between h-[calc(100vh-64px)] min-h-[720px] max-h-[880px] w-full py-3"
          >
            {/* Stage Top Bar: Section Title + Subtitle + Live Pipeline Breadcrumb */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#1E2127] pb-3 shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#82AAFF] uppercase">
                    Platform Architecture
                  </span>
                  <span className="text-[#454B54]">·</span>
                  <span className="font-mono text-xs text-[#7B818B]">
                    8 Deterministic Stages
                  </span>
                </div>
                <h2 className="header-gradient-text mt-0.5 text-xl sm:text-2xl font-medium tracking-tight">
                  Eight-Stage Forensic Pipeline
                </h2>
              </div>

              {/* Live Stage Indicator */}
              <div className="flex items-center gap-2 rounded-lg border border-[#1E2127] bg-[#101216] px-3 py-1.5 shadow-xs">
                <span className="font-mono text-xs font-medium text-[#E6E8EB]">
                  Stage {activeBeat.stageNumber} of 08
                </span>
                <span className="text-[#454B54]">·</span>
                <span className="font-medium text-xs text-[#82AAFF] truncate max-w-[220px]">
                  {activeBeat.title}
                </span>
              </div>
            </header>

            {/* Main Dual-Pane Stage */}
            <div className="mt-3 flex-1 grid grid-cols-12 gap-5 min-h-0 items-stretch">
              {/* Left Column (col-span-7 xl:col-span-8): Flowchart Stage Canvas */}
              <div className="col-span-7 xl:col-span-8 relative h-[620px] lg:h-[660px] xl:h-[720px] min-h-[580px] rounded-2xl border border-[#1E2127] bg-[#101216] overflow-hidden flex items-center justify-center">
                {/* Ambient Background Grid */}
                <div
                  ref={bgGridRef}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(130,170,255,0.06),transparent_75%)] opacity-75 transition-opacity"
                  aria-hidden="true"
                />

                {/* Interaction Guide */}
                <div className="absolute top-3 left-3 z-30 hidden sm:flex items-center gap-2 rounded-lg border border-[#1E2127] bg-[#16181D]/90 backdrop-blur-sm px-3 py-1 font-mono text-[10.5px] text-[#9BA1AC]">
                  <span>Hover to peek</span>
                  <span className="text-[#454B54]">·</span>
                  <span>Click to lock</span>
                  <span className="text-[#454B54]">·</span>
                  <span>Scroll tracks live</span>
                </div>

                {/* Virtual Camera Box (1000 × 720 fixed coordinate space centered inside box) */}
                <div className="absolute left-1/2 top-1/2 w-[1000px] h-[720px] -translate-x-1/2 -translate-y-1/2 origin-center scale-[0.56] lg:scale-[0.62] xl:scale-[0.70] 2xl:scale-[0.76]">
                  <div
                    ref={cameraRef}
                    className="absolute left-0 top-0 h-[1020px] w-[1000px] origin-top-left"
                  >
                    {/* Layer 1: SVG Path Layer with right-angle elbows */}
                    <svg
                      viewBox="0 0 1000 1020"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <marker
                          id={`${markerPrefix}-arrow-cyan`}
                          viewBox="0 0 10 10"
                          refX="6"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#82AAFF" />
                        </marker>

                        <marker
                          id={`${markerPrefix}-arrow-green`}
                          viewBox="0 0 10 10"
                          refX="6"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C3E88D" />
                        </marker>
                      </defs>

                      {edgePaths.map((edge) => (
                        <path
                          key={`bg-${edge.id}`}
                          d={edge.d}
                          stroke="#1E2127"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ))}

                      {edgePaths.map((edge) => (
                        <path
                          key={edge.id}
                          data-flow-edge
                          data-edge-id={edge.id}
                          d={edge.d}
                          pathLength="1"
                          strokeDasharray="1"
                          strokeDashoffset="1"
                          stroke={edge.isGreen ? "#C3E88D" : "#82AAFF"}
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          markerEnd={`url(#${edge.isGreen ? `${markerPrefix}-arrow-green` : `${markerPrefix}-arrow-cyan`})`}
                        />
                      ))}
                    </svg>

                    {/* Layer 2: Accessible HTML Node Buttons */}
                    <div className="absolute inset-0 h-full w-full">
                      {GRAPH_NODES.map((node) => {
                        const isGreen = node.isTerminalHighlight;
                        const isPinned = pinnedNodeId === node.id;
                        const isHovered = hoveredNodeId === node.id;
                        const isSelected = activeDetailNode.id === node.id;

                        return (
                          <button
                            key={node.id}
                            type="button"
                            data-flow-node={node.id}
                            aria-expanded={isSelected}
                            aria-controls={`detail-spec-${node.id}`}
                            aria-label={`${node.title}: ${node.summary}. Press Enter to lock specifications.`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setPinnedNodeId((prev) => (prev === node.id ? null : node.id));
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                setPinnedNodeId((prev) => (prev === node.id ? null : node.id));
                              }
                            }}
                            onMouseEnter={() => setHoveredNodeId(node.id)}
                            onMouseLeave={() => {
                              if (pinnedNodeId !== node.id) setHoveredNodeId(null);
                            }}
                            style={{
                              left: `${node.x}px`,
                              top: `${node.y}px`,
                              width: `${node.width}px`,
                              height: `${node.height}px`,
                              transform: "translate3d(-50%, -50%, 0)",
                              willChange: "transform, filter, opacity",
                            }}
                            className={`group absolute cursor-pointer flex flex-col justify-center rounded-xl border px-3 py-2 text-center transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#82AAFF] ${
                              isGreen
                                ? isSelected
                                  ? "border-[#C3E88D] bg-[#16181D] text-[#E6E8EB] ring-1 ring-[#C3E88D]/40"
                                  : "border-[#1E2127] bg-[#101216] text-[#E6E8EB] hover:border-[#C3E88D]/60"
                                : isSelected
                                  ? "border-[#82AAFF] bg-[#16181D] text-[#E6E8EB] ring-1 ring-[#82AAFF]/40"
                                  : "border-[#1E2127] bg-[#101216] text-[#E6E8EB] hover:border-[#82AAFF]/60"
                            }`}
                          >
                            <span
                              className={`font-medium tracking-tight text-xs sm:text-[13px] leading-snug line-clamp-1 ${
                                isGreen ? "text-[#C3E88D]" : "text-[#82AAFF]"
                              }`}
                            >
                              {node.title}
                            </span>
                            <span className="mt-1 line-clamp-2 text-[10.5px] leading-tight text-[#9BA1AC]">
                              {node.summary}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (col-span-5 xl:col-span-4): Active Forensic Inspector Card (Tracks Scrolling!) */}
              <div
                className="col-span-5 xl:col-span-4 flex flex-col justify-between rounded-2xl border border-[#1E2127] bg-[#101216] p-5 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header Section */}
                <div>
                  <div className="flex items-center justify-between border-b border-[#1E2127] pb-3">
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold shadow-xs ${
                        activeDetailNode.isTerminalHighlight
                          ? "bg-[#C3E88D]/15 text-[#C3E88D] border border-[#C3E88D]/30"
                          : "bg-[#82AAFF]/15 text-[#82AAFF] border border-[#82AAFF]/30"
                      }`}
                    >
                      {activeDetailNode.stageNumber
                        ? `STAGE ${activeDetailNode.stageNumber}`
                        : "PARALLEL GROUP"}
                    </span>

                    {/* Live Tracking / Override Badge */}
                    {pinnedNodeId === activeDetailNode.id ? (
                      <span className="rounded-md bg-[#F78C6C]/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#F78C6C] border border-[#F78C6C]/30">
                        Pinned (Esc to unlock)
                      </span>
                    ) : hoveredNodeId === activeDetailNode.id ? (
                      <span className="rounded-md bg-[#C792EA]/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#C792EA] border border-[#C792EA]/30">
                        Hover Preview
                      </span>
                    ) : (
                      <span className="rounded-md bg-[#82AAFF]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#82AAFF] border border-[#82AAFF]/30">
                        Live Tracking
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-medium text-[#E6E8EB]">
                    {activeDetailNode.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#9BA1AC] leading-relaxed">
                    {activeDetailNode.summary}
                  </p>
                </div>

                {/* Technical Specifications (Always 100% visible, no cutoff) */}
                <div className="my-3 space-y-2.5">
                  {/* INPUT */}
                  <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-2.5">
                    <div className="font-mono text-[9.5px] font-medium tracking-wider text-[#7B818B] uppercase">
                      Input Specification
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#E6E8EB] leading-snug">
                      {activeDetailNode.detail.input}
                    </div>
                  </div>

                  {/* OUTPUT */}
                  <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-2.5">
                    <div className="font-mono text-[9.5px] font-medium tracking-wider text-[#7B818B] uppercase">
                      Output Artifact
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#E6E8EB] leading-snug">
                      {activeDetailNode.detail.output}
                    </div>
                  </div>

                  {/* VERIFICATION CRITERIA */}
                  <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-2.5">
                    <div className="font-mono text-[9.5px] font-medium tracking-wider text-[#82AAFF] uppercase">
                      Forensic Verification Criteria
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#9BA1AC] leading-relaxed">
                      {activeDetailNode.detail.whatItChecks}
                    </div>
                  </div>

                  {/* DETECTORS (If Stage 04 Group) */}
                  {activeDetailNode.detail.detectors && (
                    <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-2.5">
                      <div className="font-mono text-[9.5px] font-medium tracking-wider text-[#C792EA] uppercase">
                        Parallel Detector Algorithms ({activeDetailNode.detail.detectors.length})
                      </div>
                      <ul className="mt-1 space-y-0.5">
                        {activeDetailNode.detail.detectors.map((d) => (
                          <li key={d} className="flex items-start gap-1.5 text-[10.5px] text-[#E6E8EB]">
                            <span className="text-[#82AAFF] font-bold">✓</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Pipeline Sequence Strip */}
                <div className="pt-2 border-t border-[#1E2127] shrink-0">
                  <div className="flex items-center justify-between text-[9.5px] font-mono text-[#7B818B] mb-1">
                    <span>PIPELINE SEQUENCE</span>
                    {pinnedNodeId && (
                      <button
                        type="button"
                        onClick={() => setPinnedNodeId(null)}
                        className="text-[#82AAFF] hover:underline"
                      >
                        Resume scroll tracking ✕
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1 flex-wrap">
                    {GRAPH_NODES.map((n) => {
                      const isActive = activeDetailNode.id === n.id;
                      return (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => setPinnedNodeId(n.id)}
                          className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold transition-all ${
                            isActive
                              ? n.isTerminalHighlight
                                ? "bg-[#C3E88D] text-[#0A0B0D]"
                                : "bg-[#82AAFF] text-[#0A0B0D]"
                              : "border border-[#1E2127] bg-[#0A0B0D] text-[#7B818B] hover:text-[#E6E8EB]"
                          }`}
                        >
                          {n.stageNumber || n.id.slice(0, 5)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Screen Reader Ordered List Fallback ── */}
        <div className="sr-only">
          <h3>Forensic Pipeline Steps &amp; Methodology</h3>
          <ol>
            {GRAPH_NODES.map((node) => (
              <li key={node.id}>
                <strong>{node.title}:</strong> {node.summary}
                <p>Input: {node.detail.input}</p>
                <p>Output: {node.detail.output}</p>
                <p>Detection Focus: {node.detail.whatItChecks}</p>
                {node.detail.detectors && (
                  <ul>
                    {node.detail.detectors.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/**
 * Mobile Step Item Component (< 768px vertical stepper)
 */
function MobileStepItem({
  node,
  isExpanded,
  onToggle,
  isTerminalGreen,
}: {
  node: FlowNode;
  isExpanded: boolean;
  onToggle: () => void;
  isTerminalGreen?: boolean;
}) {
  return (
    <li className="relative pb-3">
      <span
        className={`absolute -left-[25px] top-1.5 flex h-6 w-6 items-center justify-center rounded-md font-mono text-xs font-bold text-[#0A0B0D] shadow-xs ${
          isTerminalGreen ? "bg-[#C3E88D]" : "bg-[#82AAFF]"
        }`}
      >
        {node.stageNumber ?? "•"}
      </span>
      <div
        className={`rounded-xl border p-3.5 shadow-xs transition-colors ${
          isTerminalGreen
            ? "border-[#C3E88D]/40 bg-[#101216]"
            : "border-[#1E2127] bg-[#101216]"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          className="flex w-full items-center justify-between text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#82AAFF] rounded-md"
        >
          <div>
            <span
              className={`font-mono text-[10px] font-bold uppercase ${
                isTerminalGreen ? "text-[#C3E88D]" : "text-[#82AAFF]"
              }`}
            >
              Stage {node.stageNumber}
            </span>
            <h3 className="text-sm font-medium text-[#E6E8EB]">{node.title}</h3>
          </div>
          <span className="text-xs text-[#7B818B]">
            {isExpanded ? "▲" : "▼"}
          </span>
        </button>
        <p className="mt-1 text-xs text-[#9BA1AC]">{node.summary}</p>

        {isExpanded && (
          <div className="mt-3 border-t border-[#1E2127] pt-2.5 text-[11px] font-mono text-[#9BA1AC] space-y-1.5">
            <div>
              <strong className="text-[#E6E8EB]">Input:</strong> {node.detail.input}
            </div>
            <div>
              <strong className="text-[#E6E8EB]">Output:</strong> {node.detail.output}
            </div>
            <div>
              <strong className="text-[#E6E8EB]">Focus:</strong>{" "}
              {node.detail.whatItChecks}
            </div>
          </div>
        )}
      </div>
    </li>
  );
}
