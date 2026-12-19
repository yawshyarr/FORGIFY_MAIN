import { SiteFooter, SiteHeader } from "@/components/site/chrome";
import { TileRevealSection } from "@/components/landing/TileRevealSection";
import { Hero } from "@/components/landing/Hero";
import { EngineFlow } from "@/components/landing/EngineFlow";
import { StudioFeatures } from "@/components/landing/StudioFeatures";
import { BenchmarkTable } from "@/components/landing/BenchmarkTable";
import { ProofComparison } from "@/components/landing/ProofComparison";
import { StudioCta } from "@/components/landing/StudioCta";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Forgify",
  applicationCategory: "SecurityApplication",
  operatingSystem: "POSIX / Linux / macOS / Windows",
  description:
    "Multi-layer AI digital document forensics engine with 11 independent detection layers, pixel residuals, OCR glyph analysis, and explainable evidence dossiers.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Error Level Analysis (ELA)",
    "JPEG Quantisation Matrix Archaeology",
    "OCR Glyph Stroke Variance Detection",
    "Copy-Move & Splice Keypoint Clustering",
    "C2PA / JUMBF Manifest Discovery",
    "Generative-AI Diffusion & GAN Spectral Attribution",
  ],
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <SiteHeader />
      <main>
        {/* 0. Cinematic Tile Reveal of 11 Forensic Layers */}
        <TileRevealSection />

        {/* 1. Hero: GhostType headline, punchy slogan, quickstart install, code editor */}
        <Hero />

        {/* 2. Interactive Flowchart Workstation Dock */}
        <EngineFlow />

        {/* ── AFTER THE FLOWCHART DOCK ── */}
        {/* 3. 2x2 Interactive Studio Canvas (Real Forensics: ELA Heatmaps, Metadata Paradoxes, Font Typography, Cloned Seals) */}
        <StudioFeatures />

        {/* 4. Hardware Bounds & Latency Benchmarks */}
        <BenchmarkTable />

        {/* 5. Proof Comparison ("Forensics is a proof, not a black box.") */}
        <ProofComparison />

        {/* 5. Studio Matrix CTA ("Stop guessing pictures of documents") */}
        <StudioCta />
      </main>
      <SiteFooter />
    </>
  );
}
