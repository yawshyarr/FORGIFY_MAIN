export interface SeverityStyle {
  dot: string;
  text: string;
  bg: string;
  border: string;
  color: string;
  label: string;
}

export const SEVERITY_STYLE: Record<string, SeverityStyle> = {
  critical: { dot: "#f07178", text: "#f07178", bg: "rgba(240, 113, 120, 0.15)", border: "rgba(240, 113, 120, 0.4)", color: "#f07178", label: "Critical" },
  high: { dot: "#f07178", text: "#f07178", bg: "rgba(240, 113, 120, 0.12)", border: "rgba(240, 113, 120, 0.35)", color: "#f07178", label: "High" },
  medium: { dot: "#FFCB6B", text: "#FFCB6B", bg: "rgba(255, 203, 107, 0.12)", border: "rgba(255, 203, 107, 0.35)", color: "#FFCB6B", label: "Medium" },
  low: { dot: "#38bdf8", text: "#38bdf8", bg: "rgba(56, 189, 248, 0.12)", border: "rgba(56, 189, 248, 0.35)", color: "#38bdf8", label: "Low" },
  info: { dot: "#82AAFF", text: "#82AAFF", bg: "rgba(130, 170, 255, 0.12)", border: "rgba(130, 170, 255, 0.35)", color: "#82AAFF", label: "Info" },
  benign: { dot: "#C3E88D", text: "#C3E88D", bg: "rgba(195, 232, 141, 0.12)", border: "rgba(195, 232, 141, 0.35)", color: "#C3E88D", label: "Benign" },
};

export const LAYER_ACCENT: Record<string, string> = {
  pixel: "#38bdf8",
  compression: "#82AAFF",
  metadata: "#06b6d4",
  provenance: "#2dd4bf",
  ocr: "#a78bfa",
  layout: "#60a5fa",
  "copy-move": "#3b82f6",
  signature: "#94a3b8",
  "qr-barcode": "#38bdf8",
  semantic: "#818cf8",
  aigc: "#f472b6",
};

export function fmtBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function fmtDate(value: string | Date): string {
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function riskBand(risk: number): { label: string; color: string; bg: string; border: string } {
  if (risk >= 86) return { label: "Forged", color: "#f07178", bg: "rgba(240, 113, 120, 0.16)", border: "rgba(240, 113, 120, 0.45)" };
  if (risk >= 68) return { label: "Likely forged", color: "#f07178", bg: "rgba(240, 113, 120, 0.12)", border: "rgba(240, 113, 120, 0.35)" };
  if (risk >= 45) return { label: "Suspicious", color: "#FFCB6B", bg: "rgba(255, 203, 107, 0.12)", border: "rgba(255, 203, 107, 0.35)" };
  if (risk >= 24) return { label: "Low risk", color: "#38bdf8", bg: "rgba(56, 189, 248, 0.12)", border: "rgba(56, 189, 248, 0.35)" };
  return { label: "Authentic", color: "#C3E88D", bg: "rgba(195, 232, 141, 0.12)", border: "rgba(195, 232, 141, 0.35)" };
}

export function verdictTone(verdict: string): string {
  if (verdict.includes("forged")) return "#f07178";
  if (verdict === "suspicious") return "#FFCB6B";
  if (verdict === "low-risk") return "#38bdf8";
  return "#C3E88D";
}

export function shortHash(hash: string, size = 10): string {
  return `${hash.slice(0, size)}…${hash.slice(-6)}`;
}
