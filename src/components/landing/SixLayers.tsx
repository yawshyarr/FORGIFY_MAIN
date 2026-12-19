import { Reveal, SectionHeading } from "@/components/ui/kit";

const SIX_LAYERS = [
  {
    id: "pixels",
    title: "The pixels",
    plain: "We check whether every part of the image shares the same editing history — pasted-in areas stand out.",
    layers: ["Pixel integrity", "Compression history"],
    detail: "Error-level analysis, noise variance, double-JPEG detection and quantisation-table forensics.",
  },
  {
    id: "file",
    title: "The file's hidden data",
    plain: "We read the file's own records — when it was made, and what software last saved it.",
    layers: ["Metadata forensics", "Provenance"],
    detail: "EXIF/XMP timestamps, software fingerprints and C2PA content credentials.",
  },
  {
    id: "text",
    title: "The text",
    plain: "We read the words and check they're internally consistent — fonts, spacing, and the numbers add up.",
    layers: ["OCR & glyphs", "Layout geometry", "Semantic consistency"],
    detail: "Glyph substitution, grid alignment, and arithmetic reconciliation of totals and dates.",
  },
  {
    id: "copied",
    title: "Copied content",
    plain: "We look for text or images copied and pasted from elsewhere in the same document.",
    layers: ["Copy-move & splice detection"],
    detail: "Keypoint matching and affine-transform clustering find duplicated regions.",
  },
  {
    id: "signatures",
    title: "Signatures & codes",
    plain: "We check signatures, stamps and QR codes for signs they were pasted in.",
    layers: ["Signature & seal forensics", "QR / barcode verification"],
    detail: "Ink-edge analysis, cryptographic signature checks and payload cross-checks.",
  },
  {
    id: "ai",
    title: "AI-generated content",
    plain: "We look for the subtle fingerprints that AI image generators leave behind.",
    layers: ["Generative-AI detection"],
    detail: "Spectral fingerprints, diffusion periodicity and gibberish-text detection.",
  },
];

export function SixLayers() {
  return (
    <section id="layers" className="border-b border-hairline bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What we check"
            title="Six ways a document can give itself away"
            lead="Every document has layers — the image, the file, the text, the layout. We check each one in plain language, then combine the results."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SIX_LAYERS.map((layer, i) => (
            <Reveal key={layer.id} delay={(i % 3) * 70}>
              <article className="flex h-full flex-col rounded-xl border border-hairline bg-white p-6">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-electric-600 uppercase">
                  {String(i + 1).padStart(2, "0")} · {layer.title}
                </span>
                <p className="mt-3 text-[14.5px] leading-relaxed text-navy-900">{layer.plain}</p>

                <details className="group mt-5 border-t border-hairline pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[12.5px] font-medium text-graphite-500 transition-colors hover:text-navy-900 [&::-webkit-details-marker]:hidden">
                    See the detail
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </summary>
                  <div className="mt-4 grid gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {layer.layers.map((l) => (
                        <span key={l} className="rounded-md bg-navy-50 px-2 py-1 font-mono text-[10px] tracking-[0.04em] text-navy-700">
                          {l}
                        </span>
                      ))}
                    </div>
                    <p className="text-[12.5px] leading-relaxed text-graphite-500">{layer.detail}</p>
                  </div>
                </details>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
