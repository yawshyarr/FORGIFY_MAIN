"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  SimpleNavbarWithHoverEffects,
  DEFAULT_NAV_ITEMS,
} from "@/components/ui/simple-navbar";

export function SiteHeader() {
  const [isHovered, setIsHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Hovering cursor within top 36px reveals menu bar
      if (e.clientY <= 36) {
        setIsHovered(true);
      } else if (e.clientY > 72 && !open) {
        setIsHovered(false);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches[0] && e.touches[0].clientY <= 44) {
        setIsHovered(true);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouchStart);
    };
  }, [open]);

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpen(false);
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const targetId = href.replace("/#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <>
      {/* Invisible top hover trigger area: moving cursor near top reveals menubar */}
      <div
        className="fixed top-0 left-0 right-0 h-4 z-40 pointer-events-auto"
        onMouseEnter={() => setIsHovered(true)}
        aria-hidden="true"
      />

      {/* Top Menu Bar: Visible only when hovered */}
      <motion.header
        initial={false}
        animate={{
          y: isHovered || open ? 0 : -80,
          opacity: isHovered || open ? 1 : 0,
        }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={(e) => {
          if (e.clientY > 64 && !open) {
            setIsHovered(false);
          }
        }}
        className={`fixed top-0 left-0 right-0 z-50 border-b shadow-2xl shadow-black/80 transition-colors duration-300 ${
          isHovered || open ? "pointer-events-auto" : "pointer-events-none"
        } ${
          scrolled
            ? "border-[#1E2127] bg-[#0A0B0D]/95 backdrop-blur-md"
            : "border-[#1E2127]/60 bg-[#0A0B0D]/85 backdrop-blur-md"
        }`}
      >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark + Tag */}
        <div className="flex items-center gap-3">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[#2A2E37] bg-[#101216] font-mono text-[12px] font-semibold text-[#82AAFF] group-hover:border-[#82AAFF]/50 transition-colors">
              F
            </span>
            <span className="font-sans text-[15px] font-medium tracking-[-0.02em] text-[#E6E8EB]">
              Forgify
            </span>
          </Link>
        </div>

        {/* Center: Rounded Pill Navbar with Hover Effects (Framer Motion layoutId) */}
        <div className="hidden md:flex items-center justify-center">
          <SimpleNavbarWithHoverEffects />
        </div>

        {/* Actions + GitHub */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/yawshyarr/Forgify"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-[8px] border border-[#1E2127] bg-[#101216] px-2.5 py-1.5 font-mono text-[12px] text-[#9BA1AC] transition-colors hover:border-[#2A2E37] hover:text-[#E6E8EB]"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <span>Star</span>
            <span className="text-[#454B54]">|</span>
            <span className="text-[#7B818B]">1.8k</span>
          </a>

          {/* Solid Light Primary Button (§3: bg-[#E6E8EB] text-[#0A0B0D]) */}
          <Link
            href="/analyze"
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#E6E8EB] px-3.5 py-1.5 font-sans text-[13px] font-medium text-[#0A0B0D] transition-colors hover:bg-white"
          >
            Launch Workbench
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth="1.8">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#1E2127] bg-[#101216] text-[#9BA1AC] md:hidden hover:text-[#E6E8EB]"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="overflow-hidden border-t border-[#1E2127] bg-[#101216]/95 backdrop-blur-xl px-4 py-3 md:hidden"
          >
            <nav className="grid gap-1">
              {DEFAULT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleMobileNavClick(e, item.href)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] text-[#9BA1AC] hover:bg-[#16181D] hover:text-[#E6E8EB] transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-[#E6E8EB]">{item.label}</span>
                    <span className="text-[12px] text-[#7B818B] line-clamp-1">
                      {item.description}
                    </span>
                  </div>
                  <span className="rounded border border-[#1E2127] bg-[#0D0E11] px-2 py-0.5 font-mono text-[10px] text-[#82AAFF]">
                    {item.tag}
                  </span>
                </Link>
              ))}
              <div className="pt-2 border-t border-[#1E2127] mt-2">
                <a
                  href="https://github.com/yawshyarr/Forgify"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-3 py-2 font-mono text-[13px] text-[#7B818B]"
                >
                  <span>GitHub Repository</span>
                  <span>★ 1.8k</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1E2127] bg-[#0A0B0D] text-[#9BA1AC]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-5">
          {/* Col 1: Wordmark & Spec */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded border border-[#2A2E37] bg-[#101216] font-mono text-[11px] font-semibold text-[#82AAFF]">
                F
              </span>
              <span className="font-sans text-[15px] font-medium text-[#E6E8EB]">Forgify</span>
              <span className="rounded border border-[#1E2127] bg-[#101216] px-1.5 py-0.5 font-mono text-[10px] text-[#7B818B]">
                OSS
              </span>
            </div>
            <p className="mt-4 max-w-sm font-sans text-[13.5px] leading-relaxed text-[#9BA1AC]">
              Open-source multi-layer digital document forensics engine. Evaluates pixel residuals, DCT quantisation tables, OCR glyph stroke vectors, and logistic-calibrated evidence fusion.
            </p>
            <div className="mt-5 flex items-center gap-2 font-mono text-[11px] text-[#7B818B]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C3E88D]" />
              <span>FastAPI Python Engine: 127.0.0.1:8000 (Active)</span>
            </div>
          </div>

          {/* Col 2: Architecture */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#7B818B]">
              Detectors
            </h4>
            <ul className="mt-3.5 space-y-2 font-mono text-[12.5px] text-[#9BA1AC]">
              <li><span className="text-[#454B54]">01.</span> ELA &amp; Noise Residual</li>
              <li><span className="text-[#454B54]">02.</span> DCT Table Archaeology</li>
              <li><span className="text-[#454B54]">03.</span> SIFT Keypoint Clone</li>
              <li><span className="text-[#454B54]">04.</span> EXIF / XMP Byte Container</li>
              <li><span className="text-[#454B54]">05.</span> OCR Glyph Geometry</li>
              <li><span className="text-[#454B54]">06.</span> SRM Residual Network</li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#7B818B]">
              Endpoints &amp; API
            </h4>
            <ul className="mt-3.5 space-y-2 font-sans text-[13px]">
              <li>
                <Link href="/analyze" className="text-[#9BA1AC] transition-colors hover:text-[#E6E8EB]">
                  Workbench UI
                </Link>
              </li>
              <li>
                <Link href="/cases" className="text-[#9BA1AC] transition-colors hover:text-[#E6E8EB]">
                  Case Registry
                </Link>
              </li>
              <li>
                <a href="/api/layers" className="font-mono text-[12px] text-[#82AAFF] transition-colors hover:underline">
                  GET /api/layers
                </a>
              </li>
              <li>
                <Link href="/#benchmarks" className="text-[#9BA1AC] transition-colors hover:text-[#E6E8EB]">
                  Evaluation &amp; Benchmarks
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Metadata */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#7B818B]">
              Build Metadata
            </h4>
            <div className="mt-3.5 space-y-2 font-mono text-[12px] text-[#7B818B]">
              <div>Target: <span className="text-[#E6E8EB]">x86_64 / arm64</span></div>
              <div>Commit: <span className="text-[#82AAFF]">f8b2d19</span></div>
              <div>License: <span className="text-[#E6E8EB]">Apache-2.0</span></div>
              <div>Runtime: <span className="text-[#E6E8EB]">Node 22 / Py 3.12</span></div>
            </div>
          </div>
        </div>

        {/* Hairline divider & bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#1E2127] pt-6 font-mono text-[12px] text-[#7B818B] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Forgify. Forensic decision support — deterministic &amp; reproducible.</p>
          <div className="flex items-center gap-4">
            <span className="text-[#454B54]">// SHA256: 9e83b4...</span>
            <a href="https://github.com/yawshyarr/Forgify" className="text-[#82AAFF] hover:underline">
              Source Code →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
