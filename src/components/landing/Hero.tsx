"use client";

import { useState } from "react";
import Link from "next/link";
import { GhostType } from "@/components/ui/ghost-type";
import { NoiseBackground } from "@/components/ui/noise-background";

const CODE_SAMPLES = {
  ts: {
    filename: "inspect.ts",
    lang: "TypeScript",
    code: `import { ForgifyEngine, LayerGroup } from "@forgify/core";

const engine = new ForgifyEngine({ endpoint: "http://127.0.0.1:8000" });
const dossier = await engine.analyze("./exhibits/aadhaar-tampered.png", {
  layers: [LayerGroup.PIXEL, LayerGroup.DCT, LayerGroup.OCR, LayerGroup.METADATA],
  fusion: "logistic-calibrated",
});

// Inspect localized risk and anomaly bounding boxes
if (dossier.verdict.riskScore > 0.70) {
  console.warn(\`Tamper detected in [\${dossier.verdict.flaggedRegions.join(", ")}]\`);
  console.info(\`Residual variance: \${dossier.layers.pixel.anomalyDelta}\`);
}`,
  },
  cli: {
    filename: "terminal",
    lang: "Bash",
    code: `$ forgify inspect exhibits/aadhaar-tampered.png \\
    --endpoint http://127.0.0.1:8000 \\
    --detectors pixel,dct,sift,ocr \\
    --output json

[+] Ingesting: exhibits/aadhaar-tampered.png (1420x960 24bpp)
[+] Running 11 forensic detector workers concurrently...
[!] LAYER ALERT: Pixel ELA energy divergence (sigma=4.82, p=0.002)
[!] LAYER ALERT: DCT matrix grid offset mismatch at block (48, 112)
[✓] Verdict: TAMPERED (risk: 0.887, confidence: 0.941)`,
  },
  json: {
    filename: "dossier.json",
    lang: "JSON",
    code: `{
  "verdict": {
    "riskScore": 0.887,
    "classification": "TAMPERED",
    "calibratedConfidence": 0.941
  },
  "layers": {
    "pixel": { "elaEnergy": 0.92, "prnuNoiseVariance": 3.48 },
    "dct": { "doubleCompression": true, "gridShift": [4, 0] },
    "ocr": { "glyphStrokeVariance": 0.78, "baselineDev": "1.8px" }
  },
  "hashes": {
    "sha256": "9e83b4cf72d8a01f78e4782bbcd3e712...",
    "blurHash": "U-K8x?%M_3of.8R*WBof%MRjWBof"
  }
}`,
  },
};

export function Hero() {
  const [activeTab, setActiveTab] = useState<"ts" | "cli" | "json">("ts");
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_SAMPLES[activeTab].code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="relative border-b border-[#1E2127] bg-[#0A0B0D] pt-12 pb-16 lg:pt-16 lg:pb-20">
      {/* Subtle radial lift behind code block */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          background: "radial-gradient(circle at 65% 50%, #82AAFF 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headlines & Actions (col-span-6) */}
          <div className="lg:col-span-6 xl:col-span-6 pt-2">
            {/* Pipeline status badge */}
            <div className="inline-flex items-center gap-2 rounded border border-[#1E2127] bg-[#101216] px-2.5 py-1 font-mono text-[11px] text-[#9BA1AC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C3E88D]" />
              <span className="text-[#7B818B]">11 Forensic Layers</span>
            </div>

            {/* Ghost Type Animated Headline */}
            <div className="mt-5 min-h-[96px] sm:min-h-[110px]">
              <GhostType
                text="Investigate every layer."
                completions={[
                  " Detect every forgery.",
                  " 11 independent detectors.",
                  " Error-level & DCT matrices.",
                  " Court-grade evidence dossiers.",
                ]}
                as="h1"
                accentColor="#82AAFF"
                ghostOpacity={0.4}
                className="font-sans text-[36px] sm:text-[46px] lg:text-[48px] font-medium tracking-[-0.03em] leading-[1.08]"
              />
            </div>

            {/* Punchy, concise description (no wall of text) */}
            <p className="mt-4 max-w-[56ch] font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
              Multi-layer digital document and image forensics. Interrogate pixel residuals, DCT quantisation tables, and OCR glyph stroke physics with zero cloud dependencies.
            </p>

            {/* Scan Document CTA Button with Aceternity UI NoiseBackground & Flowing Moving Border */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <NoiseBackground
                containerClassName="w-fit p-[2px] rounded-full shadow-[0px_0px_24px_rgba(0,153,255,0.3)]"
                flowingBorder={true}
                gradientColors={[
                  "rgb(0, 153, 255)",
                  "rgb(56, 189, 248)",
                  "rgb(99, 102, 241)",
                ]}
                speed={0.2}
                noiseIntensity={0.25}
              >
                <Link
                  href="/analyze"
                  className="group flex items-center gap-2.5 h-full w-full cursor-pointer rounded-full bg-[#0B0F17]/95 px-6 py-2.5 font-sans text-[13.5px] font-semibold text-[#E6E8EB] shadow-[0px_1px_0px_0px_rgba(255,255,255,0.08)_inset] transition-all duration-150 active:scale-95 hover:text-white hover:bg-[#101622]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#38bdf8] transition-transform group-hover:scale-110">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2M4 12h16" />
                  </svg>
                  <span className="tracking-tight font-medium">Scan Document</span>
                  <span className="text-[#38bdf8] transition-transform group-hover:translate-x-0.5">&rarr;</span>
                </Link>
              </NoiseBackground>

              <a
                href="#pipeline"
                className="inline-flex items-center gap-2 rounded-full border border-[#1E2127] bg-[#101216] px-5 py-2.5 font-sans text-[13px] font-medium text-[#9BA1AC] transition-colors hover:border-[#2A2E37] hover:text-[#E6E8EB] hover:bg-[#16181D]"
              >
                Inspect Pipeline Flow
              </a>
            </div>
          </div>

          {/* Right Column: Concentric Double-Border Code Hero */}
          <div id="terminal" className="lg:col-span-6 xl:col-span-6 scroll-mt-24">
            <div className="rounded-[16px] border border-[#1E2127] bg-[#0D0E11] p-1">
              <div className="rounded-[12px] border border-[#1E2127] bg-[#101216] overflow-hidden">
                {/* Chrome bar */}
                <div className="flex items-center justify-between border-b border-[#1E2127] bg-[#121419] px-3 py-2 text-[12px]">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab("ts")}
                      className={`flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[12px] transition-colors ${
                        activeTab === "ts"
                          ? "border border-[#2A2E37] bg-[#16181D] text-[#E6E8EB]"
                          : "text-[#7B818B] hover:text-[#9BA1AC]"
                      }`}
                    >
                      <span className="text-[#82AAFF]">TS</span>
                      <span>inspect.ts</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("cli")}
                      className={`flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[12px] transition-colors ${
                        activeTab === "cli"
                          ? "border border-[#2A2E37] bg-[#16181D] text-[#E6E8EB]"
                          : "text-[#7B818B] hover:text-[#9BA1AC]"
                      }`}
                    >
                      <span className="text-[#C792EA]">$</span>
                      <span>cli_run.sh</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("json")}
                      className={`flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[12px] transition-colors ${
                        activeTab === "json"
                          ? "border border-[#2A2E37] bg-[#16181D] text-[#E6E8EB]"
                          : "text-[#7B818B] hover:text-[#9BA1AC]"
                      }`}
                    >
                      <span className="text-[#FFCB6B]">{"{}"}</span>
                      <span>dossier.json</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline font-mono text-[11px] text-[#7B818B]">
                      {CODE_SAMPLES[activeTab].lang}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      aria-label="Copy code block"
                      className="flex items-center gap-1 text-[#7B818B] hover:text-[#E6E8EB] transition-colors"
                    >
                      {copiedCode ? (
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 stroke-[#C3E88D]" fill="none" strokeWidth="2">
                          <path d="M3 8.5l3.5 3.5 6.5-7" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth="1.6">
                          <rect x="5" y="5" width="8" height="8" rx="1.5" />
                          <path d="M3 11V3a1 1 0 0 1 1-1h8" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Pre / Code */}
                <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.6] text-[#E6E8EB] min-h-[300px]">
                  <code>
                    {activeTab === "ts" && (
                      <>
                        <span className="select-none pr-4 text-[#454B54]">01</span>
                        <span className="text-[#C792EA]">import</span>{" "}
                        <span className="text-[#E6E8EB]">{"{ ForgifyEngine, LayerGroup }"}</span>{" "}
                        <span className="text-[#C792EA]">from</span>{" "}
                        <span className="text-[#C3E88D]">"@forgify/core"</span>;{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">02</span>
                        {"\n"}
                        <span className="select-none pr-4 text-[#454B54]">03</span>
                        <span className="text-[#C792EA]">const</span>{" "}
                        <span className="text-[#E6E8EB]">engine</span> ={" "}
                        <span className="text-[#C792EA]">new</span>{" "}
                        <span className="text-[#82AAFF]">ForgifyEngine</span>({"{"}{" "}
                        <span className="text-[#E6E8EB]">endpoint:</span>{" "}
                        <span className="text-[#C3E88D]">"http://127.0.0.1:8000"</span>{" "}{"}"});{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">04</span>
                        <span className="text-[#C792EA]">const</span>{" "}
                        <span className="text-[#E6E8EB]">dossier</span> ={" "}
                        <span className="text-[#C792EA]">await</span>{" "}
                        <span className="text-[#E6E8EB]">engine</span>.
                        <span className="text-[#82AAFF]">analyze</span>(
                        <span className="text-[#C3E88D]">"./exhibits/aadhaar-tampered.png"</span>,{" "}
                        {"{"}{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">05</span>
                        {"  "}
                        <span className="text-[#E6E8EB]">layers:</span> [
                        <span className="text-[#82AAFF]">LayerGroup</span>.
                        <span className="text-[#FFCB6B]">PIXEL</span>,{" "}
                        <span className="text-[#82AAFF]">LayerGroup</span>.
                        <span className="text-[#FFCB6B]">DCT</span>,{" "}
                        <span className="text-[#82AAFF]">LayerGroup</span>.
                        <span className="text-[#FFCB6B]">OCR</span>],{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">06</span>
                        {"  "}
                        <span className="text-[#E6E8EB]">fusion:</span>{" "}
                        <span className="text-[#C3E88D]">"logistic-calibrated"</span>,{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">07</span>
                        {"}"});{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">08</span>
                        {"\n"}
                        <span className="select-none pr-4 text-[#454B54]">09</span>
                        <span className="text-[#7C8494]">// Evaluates tamper probability across 8x8 DCT grid residuals</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">10</span>
                        <span className="text-[#C792EA]">if</span> (
                        <span className="text-[#E6E8EB]">dossier</span>.
                        <span className="text-[#E6E8EB]">verdict</span>.
                        <span className="text-[#E6E8EB]">riskScore</span> &gt;{" "}
                        <span className="text-[#F78C6C]">0.70</span>) {"{"}{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">11</span>
                        {"  "}
                        <span className="text-[#E6E8EB]">console</span>.
                        <span className="text-[#82AAFF]">warn</span>(
                        <span className="text-[#C3E88D]">{"`Tamper in [${dossier.verdict.flaggedRegions.join(\", \")}]`"}</span>);{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">12</span>
                        {"  "}
                        <span className="text-[#E6E8EB]">console</span>.
                        <span className="text-[#82AAFF]">info</span>(
                        <span className="text-[#C3E88D]">{"`Residual variance: ${dossier.layers.pixel.anomalyDelta}`"}</span>);{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">13</span>
                        {"}"}
                      </>
                    )}

                    {activeTab === "cli" && (
                      <>
                        <span className="select-none pr-4 text-[#454B54]">01</span>
                        <span className="text-[#7B818B]">$</span>{" "}
                        <span className="text-[#E6E8EB]">forgify inspect exhibits/aadhaar-tampered.png \</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">02</span>
                        {"    "}<span className="text-[#9BA1AC]">--endpoint http://127.0.0.1:8000 \</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">03</span>
                        {"    "}<span className="text-[#9BA1AC]">--detectors pixel,dct,sift,ocr</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">04</span>
                        {"\n"}
                        <span className="select-none pr-4 text-[#454B54]">05</span>
                        <span className="text-[#7B818B]">[+] Ingesting: exhibits/aadhaar-tampered.png (1420x960 24bpp)</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">06</span>
                        <span className="text-[#7B818B]">[+] Running 11 forensic detector workers concurrently...</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">07</span>
                        <span className="text-[#F78C6C]">[!] ALERT:</span>{" "}
                        <span className="text-[#9BA1AC]">Pixel ELA energy divergence (sigma=4.82, p=0.002)</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">08</span>
                        <span className="text-[#F78C6C]">[!] ALERT:</span>{" "}
                        <span className="text-[#9BA1AC]">DCT matrix grid offset mismatch at block (48, 112)</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">09</span>
                        <span className="text-[#C3E88D]">[✓] Verdict: TAMPERED</span>{" "}
                        <span className="text-[#9BA1AC]">(risk: </span>
                        <span className="text-[#F07178]">0.887</span>
                        <span className="text-[#9BA1AC]">, confidence: 0.941)</span>
                      </>
                    )}

                    {activeTab === "json" && (
                      <>
                        <span className="select-none pr-4 text-[#454B54]">01</span>
                        {"{"}{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">02</span>
                        {"  "}<span className="text-[#82AAFF]">"verdict"</span>: {"{"}{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">03</span>
                        {"    "}<span className="text-[#82AAFF]">"riskScore"</span>: <span className="text-[#F78C6C]">0.887</span>,{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">04</span>
                        {"    "}<span className="text-[#82AAFF]">"classification"</span>: <span className="text-[#C3E88D]">"TAMPERED"</span>,{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">05</span>
                        {"    "}<span className="text-[#82AAFF]">"calibratedConfidence"</span>: <span className="text-[#F78C6C]">0.941</span>{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">06</span>
                        {"  "}{"}"},{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">07</span>
                        {"  "}<span className="text-[#82AAFF]">"layers"</span>: {"{"}{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">08</span>
                        {"    "}<span className="text-[#82AAFF]">"pixel"</span>: {"{ "}<span className="text-[#82AAFF]">"elaEnergy"</span>: <span className="text-[#F78C6C]">0.92</span>, <span className="text-[#82AAFF]">"anomalyDelta"</span>: <span className="text-[#F78C6C]">4.82</span> {"}"},{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">09</span>
                        {"    "}<span className="text-[#82AAFF]">"dct"</span>: {"{ "}<span className="text-[#82AAFF]">"doubleCompression"</span>: <span className="text-[#C792EA]">true</span>, <span className="text-[#82AAFF]">"gridShift"</span>: [<span className="text-[#F78C6C]">4</span>, <span className="text-[#F78C6C]">0</span>] {"}"}{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">10</span>
                        {"  "}{"}"}{"\n"}
                        <span className="select-none pr-4 text-[#454B54]">11</span>
                        {"}"}
                      </>
                    )}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroVisual() {
  return null;
}
