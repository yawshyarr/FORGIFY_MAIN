export interface EngineStage {
  id: string;
  stepNumber: string; // "01" .. "08"
  title: string;
  summary: string;
  input: string;
  output: string;
  metricLabel: string;
  metricValue: string;
}

export const ENGINE_STAGES: EngineStage[] = [
  {
    id: "upload",
    stepNumber: "01",
    title: "Upload",
    summary: "Multipart POST receives the exhibit. Extension and MIME header are read but never trusted.",
    input: "Raw multipart byte stream (image or PDF)",
    output: "Read-only exhibit buffer (no bytes mutated)",
    metricLabel: "Container",
    metricValue: "Untrusted header",
  },
  {
    id: "validate",
    stepNumber: "02",
    title: "Validate",
    summary: "Magic-byte sniffing resolves the true container. SHA-256, SHA-1, and MD5 computed before any parsing.",
    input: "Raw binary buffer",
    output: "Resolved MIME + cryptographic hashes",
    metricLabel: "Hashing",
    metricValue: "SHA-256 pre-computed",
  },
  {
    id: "extract",
    stepNumber: "03",
    title: "Extract",
    summary: "Recovers EXIF, XMP, document-info dictionaries, quantisation tables, PDF revisions, and text layer.",
    input: "Validated container",
    output: "Forensic metadata & structural dictionary",
    metricLabel: "Extraction",
    metricValue: "Dictionaries & text layer",
  },
  {
    id: "analyze",
    stepNumber: "04",
    title: "Analyze",
    summary: "Up to 11 independent detectors run against extracted evidence, each returning score, confidence, and findings.",
    input: "Extracted evidence + pixel matrices",
    output: "Per-layer score, confidence & finding items",
    metricLabel: "Detectors",
    metricValue: "Up to 11 active layers",
  },
  {
    id: "cross-check",
    stepNumber: "05",
    title: "Cross-check",
    summary: "Regions are compared by IoU; contradictions between independent layers are promoted to corroboration.",
    input: "Bounding boxes & localized residuals",
    output: "Spatial IoU overlap & corroboration matrix",
    metricLabel: "Agreement",
    metricValue: "Spatial IoU overlap",
  },
  {
    id: "fuse",
    stepNumber: "06",
    title: "Fuse evidence",
    summary: "Confidence-weighted linear opinion pool produces a single evidence mass with per-layer contribution.",
    input: "Layer finding vectors + confidence weights",
    output: "Unified evidence mass vector",
    metricLabel: "Fusion",
    metricValue: "Linear opinion pool",
  },
  {
    id: "risk",
    stepNumber: "07",
    title: "Risk",
    summary: "Logistic calibration maps evidence mass to a 0–100 risk score, plus agreement index and coverage estimate.",
    input: "Unified evidence mass",
    output: "0–100 calibrated risk score + coverage %",
    metricLabel: "Calibration",
    metricValue: "0–100 score + coverage",
  },
  {
    id: "explain",
    stepNumber: "08",
    title: "Explain",
    summary: "Score is decomposed into findings, localised regions, recommendations, and a replayable pipeline trace.",
    input: "Calibrated findings & forensic context",
    output: "Decision-support report & replayable trace",
    metricLabel: "Output",
    metricValue: "Replayable audit trace",
  },
];

// Fixed 1000x600 coordinate grid (S-curve flow across the canvas)
export const NODE_COORDS = [
  { x: 90,  y: 160 }, // 01 Upload
  { x: 230, y: 160 }, // 02 Validate
  { x: 370, y: 160 }, // 03 Extract
  { x: 510, y: 220 }, // 04 Analyze
  { x: 510, y: 380 }, // 05 Cross-check
  { x: 370, y: 440 }, // 06 Fuse
  { x: 230, y: 440 }, // 07 Risk
  { x: 90,  y: 440 }, // 08 Explain
] as const;

// Derived SVG Path running continuously through all node coordinates
export const SVG_FLOW_PATH = NODE_COORDS.reduce(
  (acc, pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`),
  ""
);
