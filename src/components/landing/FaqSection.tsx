"use client";

const FAQS = [
  {
    q: "How does Forgify differ from single-purpose 'real vs fake' AI detectors?",
    a: "Single-purpose detectors output an uncalibrated probability score with zero inspectable reasoning. If an exhibit was altered with manual font cloning and color matching, a GAN classifier is blind to it. Forgify executes 11 independent forensic detectors across pixel residuals, DCT quantisation tables, glyph stroke physics, and container metadata, requiring cross-layer evidence corroboration before alerting.",
  },
  {
    q: "What file formats and containers can be ingested?",
    a: "Forgify accepts JPEG, PNG, TIFF, WebP, and multi-page PDF documents. The engine performs magic-byte sniffing upon ingestion to identify the true container format regardless of spoofed file extensions, and extracts embedded EXIF/XMP byte streams without decompression.",
  },
  {
    q: "Does exhibit analysis leak data to external cloud services?",
    a: "No. The entire engine executes locally inside your infrastructure. Pixel operations, DCT table parsing, OCR stroke extraction, and logistic opinion fusion occur in-process or via the local Python FastAPI worker (`127.0.0.1:8000`). Zero telemetry, zero model retraining, zero external network requests.",
  },
  {
    q: "What is reference-assisted document forensics?",
    a: "When an authentic specimen template exists (such as a company payslip, blank diploma, or standard passport specimen), Forgify performs perspective homography alignment and compares corresponding fields directly. This exposes zero-pixel alterations where numbers or names were edited without modifying underlying textures.",
  },
  {
    q: "How are individual layer outputs combined into a single verdict?",
    a: "Rather than taking a simple arithmetic mean, Forgify employs a weighted opinion pool with logistic Platt calibration trained on CASIA v2.0 and Coverage ground-truth corpora. Low-confidence anomalies in a single domain are discarded unless supported by independent physical or metadata signals.",
  },
  {
    q: "How can my team integrate Forgify into our existing CI/CD or backend?",
    a: "Forgify exposes a standard REST API (`POST /api/analyze`) and a command-line interface (`forgify inspect <file> --output json`). The JSON envelope returned matches the typed AnalysisReport schema, including per-layer findings, localized bounding boxes, and SHA-256 evidence digests.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="border-b border-[#1E2127] bg-[#0A0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Section Header (§2.2) */}
        <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-start">
          <div className="md:col-span-6">
            <h2 className="font-sans text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15] text-[#E6E8EB]">
              Technical FAQ.{" "}
              <span className="text-[#9BA1AC]">Execution, privacy, and evidence admissibility.</span>
            </h2>
          </div>
          <div className="md:col-start-8 md:col-span-5 flex flex-col justify-between">
            <p className="font-sans text-[15px] leading-[1.6] text-[#9BA1AC]">
              Everything you need to know about the multi-layer forensic detection engine, local offline execution, and integration into verification pipelines.
            </p>
            <div className="mt-4 font-mono text-[12px] text-[#7B818B]">
              08.0 FREQUENTLY ASKED QUESTIONS →
            </div>
          </div>
        </div>

        {/* Dense Accordion with Hairline Borders */}
        <div className="mt-14 rounded-[12px] border border-[#1E2127] bg-[#101216] divide-y divide-[#1E2127] overflow-hidden">
          {FAQS.map((faq, i) => (
            <details
              key={faq.q}
              className="group p-5 sm:p-6 transition-colors hover:bg-[#14161C] open:bg-[#121419]"
            >
              <summary className="cursor-pointer font-sans text-[15.5px] font-medium text-[#E6E8EB] list-none flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-[#82AAFF] shrink-0">
                    Q-0{i + 1}
                  </span>
                  <span>{faq.q}</span>
                </div>
                <span className="font-mono text-xs text-[#7B818B] transition-transform group-open:rotate-90 shrink-0">
                  →
                </span>
              </summary>
              <p className="mt-3.5 pl-10 text-[14px] leading-[1.65] text-[#9BA1AC]">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
