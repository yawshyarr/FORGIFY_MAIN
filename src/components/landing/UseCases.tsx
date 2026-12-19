"use client";

import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/kit";

const USE_CASES = [
  {
    id: "hr",
    title: "HR & Employment Verification",
    badge: "Talent & Compliance",
    scenario: "Candidate submits modified salary slips, inflated job tenures, or edited offer letters to negotiate compensation.",
    attackVector: "Vector numeral substitution in PDF text streams and pasted company letterheads.",
    solution: "OCR glyph stroke-variance checks compare font models against the rest of the document, while arithmetic cross-checks verify gross-to-net tax math.",
    metrics: "Catches 0-pixel vector alterations",
  },
  {
    id: "kyc",
    title: "KYC & Identity Onboarding",
    badge: "Fintech & Banking",
    scenario: "Fraudsters submit spliced passport ID pages, swapped selfie photos, or synthetic utility bill proof of address.",
    attackVector: "Cloned portrait cutouts, mismatched MRZ check digits, and re-quantised address blocks.",
    solution: "Biometric boundary ELA residuals expose swapped portraits, while container magic bytes confirm true camera or scanner capture origin.",
    metrics: "Sub-pixel residual boundary tracking",
  },
  {
    id: "insurance",
    title: "Insurance Claim Investigation",
    badge: "Claims & Fraud Units",
    scenario: "Exaggerated repair estimates, re-used accident vehicle photos from previous claims, or inflated medical invoices.",
    attackVector: "Copy-move texture duplication, metadata timestamp wiping, and cloned line items.",
    solution: "SIFT keypoint clustering exposes duplicated damage regions across photo batches, while DCT block grid phase analysis flags secondary re-saves.",
    metrics: "Identifies recycled claim images",
  },
  {
    id: "academic",
    title: "Universities & Academic Credentialing",
    badge: "Admissions & Registrar",
    scenario: "Applicants submit counterfeit academic transcripts, altered course grades, or AI-generated recommendation letters.",
    attackVector: "Altered grade tables on official PDF templates and scanned microprint seal tampering.",
    solution: "Structural layout geometry verifies official baseline margins, while spectral FFT detectors flag synthetic generative-AI text blocks.",
    metrics: "Verifies official institutional layout grids",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="border-b border-hairline bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow="Industry solutions"
            title="Forensic defense built for high-stakes verification"
            lead="Whether preventing payroll inflation, verifying customer onboarding, or authenticating academic credentials, Forgify replaces subjective visual guesswork with repeatable measurements."
          />
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {USE_CASES.map((uc, idx) => (
            <MotionReveal key={uc.id} delay={idx * 80}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-8 shadow-sm transition-all hover:border-navy-300 hover:shadow-md">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#0284c7] uppercase">
                    {uc.badge}
                  </span>

                  <h3 className="mt-2 text-xl font-bold tracking-tight text-navy-950">
                    {uc.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-relaxed text-graphite-600">
                    {uc.scenario}
                  </p>

                  <div className="mt-6 border-t border-hairline pt-4">
                    <p className="text-xs font-semibold text-navy-900 uppercase tracking-wide font-mono mb-1.5">
                      Detection Strategy
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-navy-900 font-medium">
                      {uc.solution}
                    </p>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
