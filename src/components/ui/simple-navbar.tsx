"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export interface NavItem {
  label: string;
  href: string;
  tag: string;
  description: string;
  badgeColor?: string;
  metrics?: string;
}

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    label: "Pipeline",
    href: "/#pipeline",
    tag: "8 Stages",
    description: "Interactive real-time execution DAG from PDF ingestion to signed evidence dossier.",
    badgeColor: "text-[#82AAFF] border-[#82AAFF]/30 bg-[#82AAFF]/10",
    metrics: "100% on-device",
  },
  {
    label: "Detectors",
    href: "/#detectors",
    tag: "11 Layers",
    description: "Pixel-level ELA, DCT quantization table archaeology, OCR glyph variance, and copy-move.",
    badgeColor: "text-[#C3E88D] border-[#C3E88D]/30 bg-[#C3E88D]/10",
    metrics: "Platt Calibrated",
  },
  {
    label: "CLI & API",
    href: "/#terminal",
    tag: "Python / CLI",
    description: "Inspect exhibits via Python SDK, TypeScript, or local CLI with sub-100ms response.",
    badgeColor: "text-[#C792EA] border-[#C792EA]/30 bg-[#C792EA]/10",
    metrics: "pip & npm native",
  },
  {
    label: "Benchmarks",
    href: "/#benchmarks",
    tag: "12k Exhibits",
    description: "CASIA & Defacto corpora metrics, ROC curves, latency, and CPU memory limits.",
    badgeColor: "text-[#FFCB6B] border-[#FFCB6B]/30 bg-[#FFCB6B]/10",
    metrics: "89.6ms total",
  },
];

interface SimpleNavbarProps {
  items?: NavItem[];
  className?: string;
}

export function SimpleNavbarWithHoverEffects({
  items = DEFAULT_NAV_ITEMS,
  className = "",
}: SimpleNavbarProps) {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");

  // Smooth scroll handler for anchor links
  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      const targetId = href.replace("/#", "");
      if (pathname === "/") {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.pushState(null, "", href);
          setActiveSection(targetId);
        }
      }
    }
  };

  // Track active section on scroll when on landing page
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = items
      .filter((item) => item.href.startsWith("/#"))
      .map((item) => item.href.replace("/#", ""));

    const handleScroll = () => {
      const scrollY = window.scrollY + 160;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(id);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, items]);

  return (
    <div
      className={`relative flex items-center ${className}`}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* The Rounded Pill-Style Navbar Container */}
      <nav
        aria-label="Main Navigation"
        className="relative flex items-center gap-1 rounded-full border border-[#1E2127] bg-[#101216]/90 p-1.5 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
      >
        {items.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const targetId = item.href.replace("/#", "");
          const isActive =
            pathname === item.href ||
            (pathname === "/" && activeSection === targetId);

          return (
            <div key={item.href} className="relative">
              <Link
                href={item.href}
                onClick={(e) => handleItemClick(e, item.href)}
                onMouseEnter={() => setHoveredIndex(index)}
                className={`relative z-10 flex items-center gap-2 rounded-full px-3.5 py-1.5 font-sans text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 outline-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#82AAFF] ${
                  isHovered || isActive
                    ? "text-[#E6E8EB]"
                    : "text-[#9BA1AC] hover:text-[#E6E8EB]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="h-1 w-1 rounded-full bg-[#82AAFF] shadow-[0_0_6px_#82AAFF]" />
                )}
              </Link>

              {/* The Sliding Background Hover Pill using layoutId */}
              {isHovered && (
                <motion.div
                  layoutId="navbar-hover-pill"
                  className="absolute inset-0 rounded-full border border-[#2A2E37] bg-[#1E2127]/90 shadow-[0_0_16px_rgba(130,170,255,0.06)]"
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 32,
                  }}
                />
              )}
            </div>
          );
        })}
      </nav>

      {/* Floating Interactive Preview Card (Smoothly opens upward when cursor is on nav item) */}
      <AnimatePresence>
        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{
              type: "spring",
              stiffness: 460,
              damping: 32,
            }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 pointer-events-auto"
          >
            <div className="w-[320px] rounded-2xl border border-[#2A2E37] bg-[#101216]/95 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl">
              {/* Header row: Label + Tag Badge */}
              <div className="flex items-center justify-between border-b border-[#1E2127] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md border border-[#2A2E37] bg-[#16181D] font-mono text-[11px] font-semibold text-[#82AAFF]">
                    0{hoveredIndex + 1}
                  </span>
                  <span className="font-sans text-[13.5px] font-semibold text-[#E6E8EB]">
                    {items[hoveredIndex].label}
                  </span>
                </div>
                <span
                  className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                    items[hoveredIndex].badgeColor || "text-[#82AAFF] border-[#82AAFF]/30 bg-[#82AAFF]/10"
                  }`}
                >
                  {items[hoveredIndex].tag}
                </span>
              </div>

              {/* Description */}
              <p className="mt-2.5 font-sans text-[12px] leading-[1.6] text-[#9BA1AC]">
                {items[hoveredIndex].description}
              </p>

              {/* Footer row: Metrics + Direct Action */}
              <div className="mt-3 flex items-center justify-between border-t border-[#1E2127]/70 pt-2 font-mono text-[11px]">
                <span className="text-[#7B818B]">{items[hoveredIndex].metrics}</span>
                <Link
                  href={items[hoveredIndex].href}
                  onClick={(e) => handleItemClick(e, items[hoveredIndex].href)}
                  className="flex items-center gap-1 text-[#82AAFF] hover:text-white transition-colors"
                >
                  <span>Direct to section</span>
                  <span className="text-[12px]">&rarr;</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
