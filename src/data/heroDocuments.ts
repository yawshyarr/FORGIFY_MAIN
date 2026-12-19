export interface TamperRegion {
  x: number; // 0 to 1 normalized distance from left of document image
  y: number; // 0 to 1 normalized distance from top of document image
  w: number; // 0 to 1 normalized width relative to document width
  h: number; // 0 to 1 normalized height relative to document height
}

export interface HeroDocument {
  id: string;
  label: string;
  shortLabel: string;
  category: string;
  imagePath: string;
  aspectRatio: number; // fallback aspect ratio (width / height)
  tamperRegion: TamperRegion;
  tooltip: {
    badge: string;
    finding: string;
    anomaly: string;
  };
  holoBadge?: {
    x: number; // normalized coordinate on card [0..1]
    y: number;
    radius?: number;
  };
}

export const HERO_DOCUMENTS: HeroDocument[] = [
  {
    id: "aadhaar",
    label: "Aadhaar Card",
    shortLabel: "Aadhaar",
    category: "National Identity",
    imagePath: "/docs/adharcardtemplate.png",
    aspectRatio: 1.0,
    tamperRegion: {
      x: 0.42,
      y: 0.74,
      w: 0.30,
      h: 0.08,
    },
    tooltip: {
      badge: "Forensic Detection",
      finding: "Name field stroke weight diverges from UIDAI baseline typography.",
      anomaly: "OCR Glyph Variance: 3.2× · ΔELA 12.8 dB (Example finding)",
    },
    holoBadge: {
      x: 0.38,
      y: 0.70,
      radius: 0.12,
    },
  },
  {
    id: "pan",
    label: "Permanent Account Number (PAN)",
    shortLabel: "PAN Card",
    category: "Direct Taxation",
    imagePath: "/docs/pancardimage.png",
    aspectRatio: 1.589, // 631 / 397
    tamperRegion: {
      x: 0.05,
      y: 0.54,
      w: 0.48,
      h: 0.16,
    },
    tooltip: {
      badge: "Forensic Detection",
      finding: "Applicant name has differing compression generation from card base.",
      anomaly: "DCT Grid Phase Mismatch · ΔELA 11.4 dB (Example finding)",
    },
    holoBadge: {
      x: 0.50,
      y: 0.16,
      radius: 0.18,
    },
  },
];
