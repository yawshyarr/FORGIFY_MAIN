export interface DetectorItem {
  id: string;
  name: string;
  tagline: string;
  group: "pixels" | "fileData" | "textLayout" | "aigc";
  groupTitle: string;
  checks: string;
  input: string;
  output: string;
  technicalDetail: string;
}

export const DETECTOR_ITEMS: DetectorItem[] = [
  // Group 1: Pixels
  {
    id: "pixel",
    name: "Pixel-Level Integrity",
    tagline: "Error-level & noise residuals",
    group: "pixels",
    groupTitle: "Pixel & Signal Integrity",
    checks: "Compares local noise variance and re-compresses at a shifted scale to isolate energy divergence. Exposes splices that look identical to human eyes.",
    input: "Raw uncompressed RGB/YUV pixel array",
    output: "Localized ΔELA residual heatmap + noise sigma",
    technicalDetail: "Evaluates sensor Photo-Response Non-Uniformity (PRNU) correlation and chromatic aberration vectors across 8×8 pixel blocks.",
  },
  {
    id: "compression",
    name: "Compression History",
    tagline: "Quantisation table archaeology",
    group: "pixels",
    groupTitle: "Pixel & Signal Integrity",
    checks: "Audits discrete cosine transform (DCT) quantisation tables. Detects secondary JPEG re-encoding cycles, quality drift, and mismatched block boundary offsets.",
    input: "JPEG frame markers & DQT quantisation matrices",
    output: "Estimated IJG quality factor & block grid phase",
    technicalDetail: "Identifies periodic histogram peaks in DCT coefficients indicating two or more lossy re-compression passes.",
  },
  {
    id: "copy-move",
    name: "Copy-Move & Splice Detection",
    tagline: "Keypoint clustering & cloning",
    group: "pixels",
    groupTitle: "Pixel & Signal Integrity",
    checks: "Extracts high-dimensional keypoints across the image. Clusters identical features sharing affine transform matrices to flag cloned seals, dates, or textures.",
    input: "Grayscale luminance plane",
    output: "Matched keypoint vectors & splice boundary masks",
    technicalDetail: "Evaluates clustered SIFT/ORB descriptors using RANSAC estimation to filter organic texture repetitions from intentional cloning.",
  },

  // Group 2: File Data
  {
    id: "metadata",
    name: "Metadata Forensics",
    tagline: "EXIF & XMP dictionary audits",
    group: "fileData",
    groupTitle: "File Data & Provenance",
    checks: "Traverses raw container byte streams to compare embedded EXIF, XMP, and PDF info dictionaries. Exposes timestamp paradoxes and software editor tags.",
    input: "Raw file headers & TIFF/PDF metadata structures",
    output: "Unified chronological timeline & paradox flags",
    technicalDetail: "Flags instances where container file modification timestamps mathematically predate internal creation or camera capture records.",
  },
  {
    id: "provenance",
    name: "Provenance & Chain of Custody",
    tagline: "C2PA manifest discovery",
    group: "fileData",
    groupTitle: "File Data & Provenance",
    checks: "Scans container byte markers for C2PA and JUMBF manifests. Identifies whether provenance credentials are embedded or absent from the exhibit.",
    input: "Container metadata markers & JUMBF byte blocks",
    output: "Manifest status (Discovered / Missing)",
    technicalDetail: "Inspects APP11 and XMP headers for C2PA manifest boxes to determine whether an origin audit trail exists.",
  },
  {
    id: "signature",
    name: "Signature & Seal Forensics",
    tagline: "PAdES digests & raster stamp checks",
    group: "fileData",
    groupTitle: "File Data & Provenance",
    checks: "Verifies PDF PAdES/PKCS#7 byte range digests. Evaluates raster wet-ink stamps for artificial transparency, harsh alpha cutoffs, and paste halos.",
    input: "PDF /ByteRange dictionary & raster seal objects",
    output: "Digest validity (Intact / Broken) + seal mask",
    technicalDetail: "Ensures the byte-range digest covers the entire document file length without un-hashed appended revision payloads.",
  },

  // Group 3: Text & Layout
  {
    id: "ocr",
    name: "OCR & Glyph Analysis",
    tagline: "Typography & character stroke anomalies",
    group: "textLayout",
    groupTitle: "Text & Layout Geometry",
    checks: "Compares stroke width, baseline angles, and bounding box geometry of recognized characters to identify numerals or letters spliced from different fonts.",
    input: "Binarized document text runs",
    output: "Glyph anomaly score & character substitution flags",
    technicalDetail: "Measures stroke thickness standard deviation across character clusters; statistical outliers indicate copy-pasted numerals.",
  },
  {
    id: "layout",
    name: "Layout & Geometry",
    tagline: "Grid alignment & margin symmetry",
    group: "textLayout",
    groupTitle: "Text & Layout Geometry",
    checks: "Reconstructs page layout grids from rules, borders, and margins. Flags displaced headers, misaligned tabular columns, and distorted logos.",
    input: "Vector paths & segmented line coordinates",
    output: "Alignment deviation matrix & aspect-ratio alerts",
    technicalDetail: "Tests whether official corporate seals or agency emblems maintain strict aspect-ratio symmetry relative to standard templates.",
  },
  {
    id: "qr-barcode",
    name: "QR / Barcode Verification",
    tagline: "Payload resolution & cross-check",
    group: "textLayout",
    groupTitle: "Text & Layout Geometry",
    checks: "Decodes 1D/2D symbologies, comparing raw embedded payload strings against human-readable text fields and auditing destination domain reputations.",
    input: "Detected barcode bounding box crops",
    output: "Payload text, decode confidence & mismatch alerts",
    technicalDetail: "Flags consumed Reed-Solomon error correction capacity to detect cases where physical barcode bars were modified.",
  },
  {
    id: "semantic",
    name: "Semantic Consistency",
    tagline: "Arithmetic & logic validation",
    group: "textLayout",
    groupTitle: "Text & Layout Geometry",
    checks: "Audits mathematical logic, tax calculations, invoice totals, currency word-versus-digit alignment, and chronological date sequences.",
    input: "Extracted text structure & key-value pairs",
    output: "Semantic discrepancy list with contradiction score",
    technicalDetail: "Uses rule-based arithmetic and schema validation to expose altered totals where visual splices left no pixel trace.",
  },

  // Group 4: AI-Generated Content
  {
    id: "aigc",
    name: "Generative-AI Content Detection",
    tagline: "Diffusion & GAN spectral fingerprints",
    group: "aigc",
    groupTitle: "AI-Generated Content",
    checks: "Analyzes 2D Fourier power spectra for periodic grid artifacts left by generative upsamplers and diffusion decoders.",
    input: "Frequency domain transform (FFT) of image patches",
    output: "AI probability score (0–100%) & generator family",
    technicalDetail: "Detects synthetic noise-free gradients and aberrant high-frequency radial spikes characteristic of Latent Diffusion models.",
  },
];
