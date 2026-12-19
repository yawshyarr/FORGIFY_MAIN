export interface FlowNodeDetail {
  input: string;
  output: string;
  whatItChecks: string;
  detectors?: string[];
}

export type FlowGroup = "intake" | "detectors" | "fusion" | "dossier";

export interface FlowNode {
  id: string;
  stageNumber?: string;
  title: string;
  summary: string;
  detail: FlowNodeDetail;
  x: number; // Center X in 1000-wide viewBox
  y: number; // Center Y in 1020-tall viewBox
  width: number;
  height: number;
  group: FlowGroup;
  accent?: string;
  isTerminalHighlight?: boolean; // For Node 07 (Evidence Dossier)
}

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  connectorType: "straight" | "branch" | "converge";
}

export const GRAPH_NODES: FlowNode[] = [
  // ── Spine Stage 01, 02, 03 ──
  {
    id: "stage-01",
    stageNumber: "01",
    title: "01 Ingestion (Upload)",
    summary: "Multipart byte stream intake; read-only exhibit buffer.",
    detail: {
      input: "Raw multipart byte stream (PDF, JPEG, PNG, TIFF)",
      output: "Read-only in-memory buffer (no bytes mutated)",
      whatItChecks: "MIME header format & exhibit integrity before processing.",
    },
    x: 500,
    y: 50,
    width: 220,
    height: 74,
    group: "intake",
  },
  {
    id: "stage-02",
    stageNumber: "02",
    title: "02 Container Validation & Hashing",
    summary: "Magic-byte sniffing; computes SHA-256, SHA-1, MD5 hashes.",
    detail: {
      input: "Raw binary exhibit buffer",
      output: "Pre-computed cryptographic hashes + verified container type",
      whatItChecks: "True file signatures independent of spoofed extensions.",
    },
    x: 500,
    y: 170,
    width: 220,
    height: 74,
    group: "intake",
  },
  {
    id: "stage-03",
    stageNumber: "03",
    title: "03 Structural Extraction",
    summary: "Separates bitplanes, DCT matrices, EXIF/XMP, vectors, and OCR.",
    detail: {
      input: "Validated container file",
      output: "Extracted diagnostic data structures & bitplanes",
      whatItChecks: "Metadata dictionary consistency, quantization tables, text streams.",
    },
    x: 500,
    y: 290,
    width: 220,
    height: 74,
    group: "intake",
  },

  // ── Parallel Groups A, B, C, D (Side-by-Side at Stage 04) ──
  {
    id: "group-a",
    stageNumber: "04A",
    title: "Group A: Pixel & Signal Integrity",
    summary: "Error Level Analysis, Compression Archaeology, Copy-Move Splice.",
    detail: {
      input: "Raw uncompressed bitplanes & DCT coefficients",
      output: "ΔELA residual heatmap, quality factor, keypoint vectors",
      whatItChecks: "Re-compression energy divergence & duplicated image regions.",
      detectors: [
        "Error Level Analysis (ΔELA residual energy)",
        "Compression Archaeology (DCT quantisation table history)",
        "Copy-Move & Splice (Keypoint clustering & affine matches)",
      ],
    },
    x: 125,
    y: 445,
    width: 200,
    height: 96,
    group: "detectors",
    accent: "#0284c7",
  },
  {
    id: "group-b",
    stageNumber: "04B",
    title: "Group B: File & Provenance",
    summary: "Metadata Timeline, C2PA Discovery, Signature & Seal.",
    detail: {
      input: "Embedded EXIF/XMP dictionaries, /ByteRange, JUMBF markers",
      output: "Chronological paradox list & manifest status",
      whatItChecks: "Container marker presence, timestamp sequence, revision ranges.",
      detectors: [
        "Metadata Chronology (EXIF/XMP timestamp paradoxes)",
        "C2PA Discovery (JUMBF container manifest presence)",
        "Signature & Seal (PDF /ByteRange & wet-ink heuristics)",
      ],
    },
    x: 375,
    y: 445,
    width: 200,
    height: 96,
    group: "detectors",
    accent: "#0284c7",
  },
  {
    id: "group-c",
    stageNumber: "04C",
    title: "Group C: Text & Layout Geometry",
    summary: "OCR Glyph Metrics, Layout Grid, QR/Barcode, Semantic Consistency.",
    detail: {
      input: "Segmented layout paths, character runs, line items",
      output: "Stroke variance index, margin deviations, arithmetic delta",
      whatItChecks: "Font model substitution, rule alignment, invoice sum mismatches.",
      detectors: [
        "OCR Glyph Metrics (Stroke width & baseline variance)",
        "Layout & Geometry (Page grid rules & margin symmetry)",
        "QR / Barcode (Symbology payload vs text cross-check)",
        "Semantic Consistency (Line-item arithmetic reconciliation)",
      ],
    },
    x: 625,
    y: 445,
    width: 200,
    height: 96,
    group: "detectors",
    accent: "#0284c7",
  },
  {
    id: "group-d",
    stageNumber: "04D",
    title: "Group D: Generative-AI Attribution",
    summary: "AIGC Spectral Analysis via 2D FFT Fourier power spectrum.",
    detail: {
      input: "2D luminance patches",
      output: "Radial frequency anomaly score & synthetic indicator",
      whatItChecks: "Periodic upsampler artifacts characteristic of diffusion decoders.",
      detectors: [
        "2D FFT Fourier Power Spectrum Analysis",
        "Latent Diffusion High-Frequency Residual Scan",
        "Upsampler Reconstruction Grid Anomaly Filter",
      ],
    },
    x: 875,
    y: 445,
    width: 200,
    height: 96,
    group: "detectors",
    accent: "#0284c7",
  },

  // ── Convergence Spine: 05, 06, 07, 08 ──
  {
    id: "stage-05",
    stageNumber: "05",
    title: "05 Spatial Correlation",
    summary: "Computes IoU overlaps between anomalies and text boxes.",
    detail: {
      input: "Localized candidate regions from all active detectors",
      output: "Corroborated bounding boxes with multi-layer attribution",
      whatItChecks: "Spatial coincidence (IoU ≥ 0.25) across independent layers.",
    },
    x: 500,
    y: 600,
    width: 240,
    height: 74,
    group: "fusion",
  },
  {
    id: "stage-06",
    stageNumber: "06",
    title: "06 Evidence Fusion Engine",
    summary: "Linear opinion pool calibrates confidence and weights signals.",
    detail: {
      input: "Per-layer confidence metrics & suspicion values",
      output: "Unified 0–100 risk score & inter-layer agreement index",
      whatItChecks: "Evidence mass calibration through a logistic function.",
    },
    x: 500,
    y: 710,
    width: 240,
    height: 74,
    group: "fusion",
  },
  {
    id: "stage-07",
    stageNumber: "07",
    title: "07 Evidence Dossier",
    summary: "0–100 risk score, localization overlays, and decision rationale.",
    detail: {
      input: "Calibrated fusion output & categorized findings",
      output: "Examiner report dossier with metric residuals & recommendation",
      whatItChecks: "Final threshold evaluation (authentic / suspicious / likely forged).",
    },
    x: 500,
    y: 820,
    width: 240,
    height: 74,
    group: "dossier",
    isTerminalHighlight: true, // Styled with Emerald Green accent as per Napkin reference
  },
  {
    id: "stage-08",
    stageNumber: "08",
    title: "08 Case Persistence & REST API",
    summary: "Read-only export, JSON schema, and case record storage.",
    detail: {
      input: "Completed evidence dossier",
      output: "Structured JSON response + immutable audit record in PostgreSQL",
      whatItChecks: "Case repository persistence & REST API contract adherence.",
    },
    x: 500,
    y: 930,
    width: 240,
    height: 74,
    group: "dossier",
  },
];

export const FLOW_EDGES: FlowEdge[] = [
  // Top spine
  { id: "e1-2", from: "stage-01", to: "stage-02", connectorType: "straight" },
  { id: "e2-3", from: "stage-02", to: "stage-03", connectorType: "straight" },

  // Fan-out at stage 04: 03 -> Groups A, B, C, D
  { id: "e3-a", from: "stage-03", to: "group-a", connectorType: "branch" },
  { id: "e3-b", from: "stage-03", to: "group-b", connectorType: "branch" },
  { id: "e3-c", from: "stage-03", to: "group-c", connectorType: "branch" },
  { id: "e3-d", from: "stage-03", to: "group-d", connectorType: "branch" },

  // Merge from stage 04: Groups A, B, C, D -> 05
  { id: "ea-5", from: "group-a", to: "stage-05", connectorType: "converge" },
  { id: "eb-5", from: "group-b", to: "stage-05", connectorType: "converge" },
  { id: "ec-5", from: "group-c", to: "stage-05", connectorType: "converge" },
  { id: "ed-5", from: "group-d", to: "stage-05", connectorType: "converge" },

  // Bottom spine
  { id: "e5-6", from: "stage-05", to: "stage-06", connectorType: "straight" },
  { id: "e6-7", from: "stage-06", to: "stage-07", connectorType: "straight" },
  { id: "e7-8", from: "stage-07", to: "stage-08", connectorType: "straight" },
];
