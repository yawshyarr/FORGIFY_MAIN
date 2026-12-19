"use client";

import { useState } from "react";
import Link from "next/link";

export function FinalCta() {
  const [copied, setCopied] = useState(false);
  const command = "pip install forgify-engine && forgify serve";

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="access" className="border-b border-[#1E2127] bg-[#0A0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Concentric Double Border Frame (§10.1) */}
        <div className="rounded-[16px] border border-[#1E2127] bg-[#0D0E11] p-1">
          <div className="rounded-[12px] border border-[#1E2127] bg-[#101216] p-8 sm:p-12 lg:p-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded border border-[#1E2127] bg-[#0A0B0D] px-2.5 py-1 font-mono text-[11px] text-[#82AAFF]">
                <span>10.0 GETTING STARTED</span>
              </div>

              {/* Two-tone headline */}
              <h2 className="mt-5 font-sans text-[28px] sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.12] text-[#E6E8EB]">
                Start inspecting exhibits locally.{" "}
                <span className="text-[#9BA1AC]">Install in one line or launch the interactive workbench.</span>
              </h2>

              <p className="mt-4 font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
                Forgify runs completely offline with zero telemetry. Evaluate raw pixel arrays, discrete cosine transform tables, OCR glyph geometry, and logistic evidence pooling on your hardware.
              </p>

              {/* Restated Install Command Block (§2, #10 & §8) */}
              <div className="mt-8 flex items-center gap-3 rounded-[8px] border border-[#1E2127] bg-[#0A0B0D] px-4 py-3 font-mono text-[13px] max-w-xl">
                <span className="select-none text-[#7B818B]">$</span>
                <code className="text-[#E6E8EB] overflow-x-auto whitespace-nowrap">
                  {command}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy install command"
                  className="ml-auto text-[#7B818B] transition-colors hover:text-[#E6E8EB] cursor-pointer"
                >
                  {copied ? (
                    <span className="text-[#C3E88D] text-[11px]">copied</span>
                  ) : (
                    <svg viewBox="0 0 16 16" className="h-4 w-4 stroke-current" fill="none" strokeWidth="1.6">
                      <rect x="5" y="5" width="8" height="8" rx="1.5" />
                      <path d="M3 11V3a1 1 0 0 1 1-1h8" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Action buttons: Solid light primary + hairline secondary */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/analyze"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#E6E8EB] px-4 py-2.5 font-sans text-[13.5px] font-medium text-[#0A0B0D] transition-colors hover:bg-white"
                >
                  Launch Workbench
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth="1.8">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>

                <a
                  href="https://github.com/yawshyarr/Forgify"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[8px] border border-[#1E2127] bg-[#101216] px-4 py-2.5 font-sans text-[13.5px] font-medium text-[#E6E8EB] transition-colors hover:border-[#2A2E37] hover:bg-[#16181D]"
                >
                  View on GitHub
                  <span className="font-mono text-[11px] text-[#7B818B]">★ 1.8k</span>
                </a>
              </div>

              {/* Monospace Metadata footer inside CTA frame */}
              <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#1E2127] pt-6 font-mono text-[11px] text-[#7B818B]">
                <div>• Apache 2.0 Open Source</div>
                <div>• Zero Cloud Dependency</div>
                <div>• Python 3.12 + TypeScript Core</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
