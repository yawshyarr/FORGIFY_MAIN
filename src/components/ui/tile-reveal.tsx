"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";

export interface TileRevealProps {
  images: string[];
  headline?: React.ReactNode;
  children?: React.ReactNode;
  columns?: number;
  gap?: number;
  gridWidth?: number;
  tileAspect?: number;
  tileRadius?: number;
  grayscale?: boolean;
  direction?: "alternate" | "top" | "bottom";
  stagger?: number;
  overlap?: number;
  zoom?: number;
  spread?: number;
  scrollLength?: number;
  scrub?: number | boolean;
  contentGap?: number;
  backgroundColor?: string;
  onProgress?: (progress: number) => void;
  className?: string;
}

export function TileReveal({
  images,
  headline,
  children,
  columns = 3,
  gap = 28,
  gridWidth = 720,
  tileAspect = 1,
  tileRadius = 8,
  grayscale = false,
  direction = "alternate",
  stagger = 0.06,
  overlap = 0.6,
  zoom = 2.05,
  spread = 0.4,
  scrollLength = 3,
  scrub = 0.08,
  contentGap = 28,
  backgroundColor = "transparent",
  onProgress,
  className = "",
}: TileRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const columnsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tilesRefs = useRef<(HTMLDivElement | null)[]>([]);
  const childrenRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Partition images across columns
  const columnData = React.useMemo(() => {
    const cols: { image: string; index: number }[][] = Array.from({ length: columns }, () => []);
    images.forEach((img, idx) => {
      cols[idx % columns].push({ image: img, index: idx });
    });
    return cols;
  }, [images, columns]);

  useEffect(() => {
    if (!mounted) return;

    const container = containerRef.current;
    const grid = gridContainerRef.current;
    if (!container || !grid) return;

    const ctx = gsap.context(() => {
      // Determine initial offset per column
      columnData.forEach((col, colIdx) => {
        let enterY = 400; // default from bottom
        if (direction === "top") {
          enterY = -400;
        } else if (direction === "bottom") {
          enterY = 400;
        } else if (direction === "alternate") {
          enterY = colIdx % 2 === 0 ? 500 : -500;
        }

        col.forEach((item) => {
          const tileEl = tilesRefs.current[item.index];
          if (tileEl) {
            gsap.set(tileEl, {
              y: enterY,
              opacity: 0,
              scale: 0.9,
            });
          }
        });
      });

      if (childrenRef.current) {
        gsap.set(childrenRef.current, {
          opacity: 0,
          y: 24,
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: typeof scrub === "boolean" ? (scrub ? 0.08 : 0) : scrub,
          onUpdate: (self) => {
            if (onProgress) {
              onProgress(self.progress);
            }
          },
        },
      });

      // 1. Flight In: Tiles fly into their clean grid positions (0.00 -> 0.40)
      columnData.forEach((col, colIdx) => {
        const colTiles = col.map((item) => tilesRefs.current[item.index]).filter(Boolean);
        tl.to(
          colTiles,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: "power2.out",
            stagger: stagger,
          },
          colIdx * (stagger * (1 - overlap))
        );
      });

      // 2. Pause/Hold at Grid center (0.40 -> 0.55)
      tl.to({}, { duration: 0.15 });

      // 3. Zoom & Spread Outward past stage edges (0.55 -> 0.90)
      const zoomStartTime = tl.duration();

      // Zoom the grid outward and fade out
      tl.to(
        grid,
        {
          scale: zoom,
          opacity: 0,
          duration: 0.35,
          ease: "power2.inOut",
        },
        zoomStartTime
      );

      // Push columns laterally outward (spread)
      columnsRefs.current.forEach((colEl, colIdx) => {
        if (!colEl) return;
        const mid = (columns - 1) / 2;
        const pushFactor = (colIdx - mid) * spread * 300;

        tl.to(
          colEl,
          {
            x: pushFactor,
            duration: 0.35,
            ease: "power2.inOut",
          },
          zoomStartTime
        );
      });

      // 4. Reveal children CTA underneath as tiles blow outward (0.70 -> 0.95)
      if (childrenRef.current) {
        tl.to(
          childrenRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: "power2.out",
          },
          zoomStartTime + 0.12
        );
      }
    }, container);

    return () => ctx.revert();
  }, [
    mounted,
    columns,
    columnData,
    direction,
    stagger,
    overlap,
    zoom,
    spread,
    scrub,
    onProgress,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{
        height: `${(1 + scrollLength) * 100}vh`,
        backgroundColor,
      }}
    >
      {/* Sticky Viewport Stage */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center select-none"
      >
        {/* Subtle radial backdrop glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(30, 33, 42, 0.6) 0%, transparent 100%)",
          }}
        />

        {/* Central Overlay: Headline and Revealed Children */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto pointer-events-auto">
          {headline && <div className="relative z-20 w-full drop-shadow-2xl">{headline}</div>}

          {children && (
            <div
              ref={childrenRef}
              style={{ marginTop: `${contentGap}px` }}
              className="relative z-20 will-change-transform"
            >
              {children}
            </div>
          )}
        </div>

        {/* Image Tiles Grid Stage */}
        <div
          ref={gridContainerRef}
          className="absolute z-10 will-change-transform pointer-events-none w-full max-w-[92vw] sm:max-w-none flex items-center justify-center"
          style={{
            maxWidth: `${gridWidth}px`,
          }}
        >
          <div
            className="grid w-full"
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gap: `${gap}px`,
            }}
          >
            {columnData.map((col, colIdx) => (
              <div
                key={`col-${colIdx}`}
                ref={(el) => {
                  columnsRefs.current[colIdx] = el;
                }}
                className="flex flex-col will-change-transform"
                style={{ gap: `${gap}px` }}
              >
                {col.map(({ image, index }) => (
                  <div
                    key={`tile-${index}`}
                    ref={(el) => {
                      tilesRefs.current[index] = el;
                    }}
                    className={`relative overflow-hidden will-change-transform shadow-[0_8px_30px_rgb(0,0,0,0.5)] border border-[#1E2127]/80 ${
                      grayscale ? "grayscale contrast-125 hover:grayscale-0 transition-all duration-300" : ""
                    }`}
                    style={{
                      aspectRatio: tileAspect,
                      borderRadius: `${tileRadius}px`,
                      backgroundColor: "#0F1115",
                    }}
                  >
                    <Image
                      src={image}
                      alt={`Forensic Tile ${index + 1}`}
                      fill
                      unoptimized
                      className="object-cover"
                      priority={index < 4}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TileReveal;
