import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";

// Configure Source Code Pro from the project fonts
const sourceCodePro = localFont({
  src: [
    {
      path: "./fonts/SourceCodePro-VariableFont_wght.ttf",
      style: "normal",
      weight: "200 900",
    },
    {
      path: "./fonts/SourceCodePro-Italic-VariableFont_wght.ttf",
      style: "italic",
      weight: "200 900",
    },
  ],
  variable: "--font-source-code-pro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://forgify.ai"),
  title: {
    default: "Forgify | Multi-Layer AI Document Forensics Workbench",
    template: "%s | Forgify",
  },
  description:
    "Reference-assisted digital document and image forensics with alignment, OCR field comparison, pixel residual analysis, container metadata checks, and explainable evidence dossiers.",
  keywords: [
    "digital forensics",
    "image forgery detection",
    "document forensics",
    "copy-move forgery",
    "identity document analysis",
    "evidence fusion",
    "C2PA manifest discovery",
    "error level analysis",
  ],
  openGraph: {
    title: "Forgify — Investigate Every Layer. Detect Every Forgery.",
    description:
      "Multi-layer AI digital document forensics platform with explainable evidence reports and 11 independent detectors.",
    url: "https://forgify.ai",
    siteName: "Forgify",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forgify | Digital Forensics Engine",
    description:
      "Detect image and document forgeries across 11 independent forensic layers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0B0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${sourceCodePro.variable} bg-[#0A0B0D] text-[#E6E8EB] font-sans antialiased selection:bg-[#2A2E37] selection:text-[#E6E8EB]`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
