"use client";

import { useRef, useState } from "react";
import { fmtBytes } from "@/lib/format";

interface DocumentIntakeProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
  referenceFile: File | null;
  onReferenceSelect: (file: File | null) => void;
  onStartScan: () => void;
  disabled?: boolean;
}

const SAMPLE_EXHIBITS = [
  {
    name: "Identity Document (Aadhaar)",
    path: "/docs/aadhaar.jpg",
    type: "National ID Card",
    desc: "Check for altered birthdates, photo swapping, or modified address text",
    tag: "High-value ID",
  },
  {
    name: "Academic Marksheet",
    path: "/docs/marksheet.jpg",
    type: "Educational Certificate",
    desc: "Inspect grade tables, roll numbers, and institution stamp authenticity",
    tag: "Credentials",
  },
  {
    name: "Tax Identifier (PAN Card)",
    path: "/docs/pan.jpg",
    type: "Financial Tax Card",
    desc: "Verify alphanumeric font strokes, signature block, and hologram area",
    tag: "Financial",
  },
];

export function DocumentIntake({
  file,
  onFileSelect,
  referenceFile,
  onReferenceSelect,
  onStartScan,
  disabled = false,
}: DocumentIntakeProps) {
  const [dragging, setDragging] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [loadingSample, setLoadingSample] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const refInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      onFileSelect(dropped);
    }
  };

  const handleSampleClick = async (samplePath: string, sampleName: string) => {
    try {
      setLoadingSample(sampleName);
      const res = await fetch(samplePath);
      const blob = await res.blob();
      const ext = samplePath.split(".").pop() || "jpg";
      const sampleFile = new File([blob], `${sampleName.toLowerCase().replace(/[^a-z0-9]/g, "-")}.${ext}`, {
        type: blob.type || "image/jpeg",
      });
      onFileSelect(sampleFile);
    } catch (err) {
      console.error("Failed to load sample document:", err);
    } finally {
      setLoadingSample(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Intake Box */}
      <div className="rounded-2xl border border-[#1E2127] bg-[#101216] p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1E2127] pb-4 mb-6">
          <div>
            <h2 className="text-[16px] font-semibold text-[#E6E8EB]">Document Intake</h2>
            <p className="text-[13px] text-[#9BA1AC] mt-0.5">
              Upload any document to scan for digital tampering, altered text, or fraudulent edits.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-[#7B818B]">
            <svg viewBox="0 0 16 16" className="h-4 w-4 text-[#10b981]" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="6" width="12" height="8" rx="2" />
              <path d="M5 6V4a3 3 0 016 0v2" />
            </svg>
            <span>Secure & Private Processing</span>
          </div>
        </div>

        {!file ? (
          /* Dropzone when no file selected */
          <div>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition-all duration-300 ${
                dragging
                  ? "border-[#38bdf8] bg-[#38bdf8]/10 shadow-[0_0_30px_rgba(56,189,248,0.15)]"
                  : "border-[#2A2E37] bg-[#0A0B0D] hover:border-[#38bdf8]/50 hover:bg-[#12161F]"
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#2A2E37] bg-[#16181D] text-[#38bdf8] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#38bdf8]/40">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>

              <h3 className="mt-4 text-[15px] font-semibold text-[#E6E8EB]">
                Drag and drop your document here
              </h3>
              <p className="mt-1 text-[13px] text-[#9BA1AC]">
                or <span className="text-[#38bdf8] underline underline-offset-2">browse from your computer</span>
              </p>
              <p className="mt-3 text-[11.5px] text-[#7B818B] font-mono">
                Supports PDF, JPG, PNG, WebP · Up to 20 MB
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,image/jpeg,image/png,image/webp,image/tiff,image/bmp"
                className="hidden"
                onChange={(e) => onFileSelect(e.target.files?.[0] ?? null)}
              />
            </div>

            {/* Presets section */}
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[12px] font-medium text-[#7B818B] uppercase tracking-wider">
                  Or test with a sample document:
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {SAMPLE_EXHIBITS.map((sample) => (
                  <button
                    key={sample.name}
                    type="button"
                    disabled={disabled || loadingSample !== null}
                    onClick={() => handleSampleClick(sample.path, sample.name)}
                    className="flex flex-col justify-between rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-3.5 text-left transition-all hover:border-[#38bdf8]/40 hover:bg-[#12161F] hover:-translate-y-0.5 group disabled:opacity-50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[11px] font-medium text-[#38bdf8] bg-[#38bdf8]/10 px-2 py-0.5 rounded">
                          {sample.tag}
                        </span>
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3.5 w-3.5 text-[#7B818B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#38bdf8]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </div>
                      <h4 className="text-[13px] font-medium text-[#E6E8EB] leading-snug">
                        {sample.name}
                      </h4>
                      <p className="text-[11.5px] text-[#7B818B] mt-1 leading-relaxed">
                        {sample.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* When file is loaded */
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#2A2E37] bg-[#0A0B0D] p-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2A2E37] bg-[#16181D] text-[#38bdf8]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#E6E8EB] truncate">{file.name}</p>
                  <p className="text-[12px] text-[#7B818B] mt-0.5">
                    {fmtBytes(file.size)} · {file.type || "Document file"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-lg border border-[#2A2E37] bg-[#16181D] px-3 py-1.5 text-[12px] font-medium text-[#9BA1AC] transition-colors hover:border-[#38bdf8]/40 hover:text-[#E6E8EB]"
                >
                  Change Document
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onFileSelect(null);
                    onReferenceSelect(null);
                  }}
                  className="rounded-lg border border-[#2A2E37] bg-[#16181D] px-2.5 py-1.5 text-[12px] font-medium text-[#f07178] transition-colors hover:bg-[#f07178]/10"
                  title="Remove document"
                >
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,image/jpeg,image/png,image/webp,image/tiff,image/bmp"
                  className="hidden"
                  onChange={(e) => onFileSelect(e.target.files?.[0] ?? null)}
                />
              </div>
            </div>

            {/* Optional Compare Reference Toggle */}
            <div className="rounded-xl border border-[#1E2127] bg-[#0A0B0D] p-3.5">
              <button
                type="button"
                onClick={() => setShowReference((prev) => !prev)}
                className="flex w-full items-center justify-between text-left"
              >
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 16 16" className="h-4 w-4 text-[#7B818B]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="3" width="5" height="10" rx="1" />
                    <rect x="9" y="3" width="5" height="10" rx="1" />
                  </svg>
                  <span className="text-[12.5px] font-medium text-[#E6E8EB]">
                    Compare with an original genuine version? (Optional)
                  </span>
                </div>
                <span className="text-[11.5px] text-[#38bdf8]">
                  {showReference ? "Hide" : "Add Reference"}
                </span>
              </button>

              {showReference ? (
                <div className="mt-3 pt-3 border-t border-[#1E2127]">
                  <p className="text-[12px] text-[#9BA1AC] mb-2.5 leading-relaxed">
                    If you have a known authentic original of this document, upload it here to highlight exact changes and delta differences side-by-side.
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => refInputRef.current?.click()}
                      className="rounded-lg border border-[#2A2E37] bg-[#16181D] px-3.5 py-1.5 text-[12px] font-medium text-[#E6E8EB] hover:border-[#38bdf8]/40"
                    >
                      {referenceFile ? `Original: ${referenceFile.name}` : "Select Original Document"}
                    </button>
                    {referenceFile ? (
                      <button
                        type="button"
                        onClick={() => onReferenceSelect(null)}
                        className="text-[11px] text-[#f07178] hover:underline"
                      >
                        Remove original
                      </button>
                    ) : null}
                    <input
                      ref={refInputRef}
                      type="file"
                      accept=".pdf,image/*"
                      className="hidden"
                      onChange={(e) => onReferenceSelect(e.target.files?.[0] ?? null)}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* Launch Action Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={disabled}
                onClick={onStartScan}
                className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#0A0B0D] py-3.5 px-6 font-semibold text-[14.5px] transition-all duration-200 active:scale-[0.99] shadow-[0_0_24px_rgba(56,189,248,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="10" cy="10" r="7" />
                  <path d="M10 7v6M7 10h6" />
                </svg>
                <span>Start Forensic Scan</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
