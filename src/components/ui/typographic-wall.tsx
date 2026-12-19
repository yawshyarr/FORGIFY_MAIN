"use client";

import React, { useEffect, useRef, useMemo, useState, useCallback } from "react";

export interface WordItem {
  label: string;
  href?: string;
}

export interface TypographicWallProps {
  words?: string | (string | WordItem)[];
  colors?: [string, string]; // [wordColor, wallColor]
  charset?: string;
  layout?: "scatter" | "diagonal" | "list" | "center";
  direction?: "down" | "up" | "right" | "left" | "diagonal";
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  lineHeight?: number;
  letterSpacing?: number;
  density?: number;
  wallOpacity?: number;
  shimmer?: number;
  scrambleRate?: number;
  scanDuration?: number;
  holdDuration?: number;
  restDuration?: number;
  stagger?: number;
  bandWidth?: number;
  loop?: boolean;
  shuffle?: boolean;
  edgeFade?: number;
  interactive?: boolean;
  clickToShuffle?: boolean;
  className?: string;
  onWordClick?: (word: string, index: number) => void;
  style?: React.CSSProperties;
}

const DEFAULT_CHARSETS: Record<string, string> = {
  letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  binary: "01",
  hex: "0123456789ABCDEF",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?/",
  default: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/",
};

interface PlacedWord {
  text: string;
  href?: string;
  row: number;
  col: number;
  index: number;
}

export function TypographicWall({
  words = "FORENSICS|ERROR LEVEL|EXIF AUDIT|QUANTIZATION|CLONED SEALS|SPLICE DETECT|METADATA|OCR GLYPH|DIFFUSION|C2PA PROVENANCE",
  colors = ["#82AAFF", "#3E4451"],
  charset = "default",
  layout = "scatter",
  direction = "down",
  fontFamily = "'Source Code Pro', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  fontSize = 13,
  fontWeight = 500,
  lineHeight = 1.8,
  letterSpacing = 0.12,
  density = 0.75,
  wallOpacity = 0.14,
  shimmer = 0.35,
  scrambleRate = 14,
  scanDuration = 2.6,
  holdDuration = 5.0,
  restDuration = 0.8,
  stagger = 0.5,
  bandWidth = 0.12,
  loop = true,
  shuffle = true,
  edgeFade = 0.15,
  interactive = true,
  clickToShuffle = true,
  className = "",
  onWordClick,
  style,
}: TypographicWallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Parse words list
  const parsedWords: WordItem[] = useMemo(() => {
    let list: (string | WordItem)[] = [];
    if (typeof words === "string") {
      list = words.split("|").map((w) => w.trim()).filter(Boolean);
    } else if (Array.isArray(words)) {
      list = words;
    }
    return list.map((item) => (typeof item === "string" ? { label: item } : item));
  }, [words]);

  // Character pool
  const charPool = useMemo(() => {
    if (DEFAULT_CHARSETS[charset]) return DEFAULT_CHARSETS[charset];
    return charset.length > 0 ? charset : DEFAULT_CHARSETS.default;
  }, [charset]);

  // Grid state stored in refs to avoid React re-renders on animation frames
  const gridRef = useRef<{
    cols: number;
    rows: number;
    cellW: number;
    cellH: number;
    chars: string[][];
    placedWords: PlacedWord[];
    wordCharMap: Map<string, { wordIndex: number; charIndex: number; char: string }>;
  }>({
    cols: 0,
    rows: 0,
    cellW: 0,
    cellH: 0,
    chars: [],
    placedWords: [],
    wordCharMap: new Map(),
  });

  const animStateRef = useRef<{
    startTime: number;
    phase: "scan" | "hold" | "rest";
    phaseStartTime: number;
    shuffleCount: number;
    hoveredWordIndex: number | null;
  }>({
    startTime: 0,
    phase: "scan",
    phaseStartTime: 0,
    shuffleCount: 0,
    hoveredWordIndex: null,
  });

  // Helper to place words into the grid
  const placeWords = useCallback(
    (cols: number, rows: number) => {
      const placed: PlacedWord[] = [];
      const wordMap = new Map<string, { wordIndex: number; charIndex: number; char: string }>();

      if (cols <= 0 || rows <= 0 || parsedWords.length === 0) {
        return { placed, wordMap };
      }

      // Reserve occupied cells
      const occupied = new Set<string>();

      const shuffledWords = shuffle
        ? [...parsedWords].sort(() => Math.random() - 0.5)
        : [...parsedWords];

      shuffledWords.forEach((item, wIndex) => {
        const text = item.label.toUpperCase();
        const len = text.length;
        if (len >= cols) return;

        let bestRow = -1;
        let bestCol = -1;

        if (layout === "list") {
          const rowStep = Math.max(1, Math.floor(rows / (shuffledWords.length + 1)));
          bestRow = (wIndex + 1) * rowStep;
          bestCol = Math.max(2, Math.floor((cols - len) / 2));
        } else if (layout === "diagonal") {
          const step = Math.min(
            Math.floor(rows / shuffledWords.length),
            Math.floor((cols - len) / shuffledWords.length)
          );
          bestRow = Math.min(rows - 1, wIndex * step + 1);
          bestCol = Math.min(cols - len - 1, wIndex * step + 2);
        } else if (layout === "center") {
          bestRow = Math.floor(rows / 2) + (wIndex - Math.floor(shuffledWords.length / 2)) * 2;
          bestCol = Math.max(2, Math.floor((cols - len) / 2));
        } else {
          // "scatter": Random placement with margin from edges and collision avoidance
          const marginX = Math.max(1, Math.floor(cols * 0.05));
          const marginY = Math.max(1, Math.floor(rows * 0.08));

          let attempts = 0;
          while (attempts < 60) {
            attempts++;
            const tryRow = marginY + Math.floor(Math.random() * (rows - marginY * 2));
            const tryCol = marginX + Math.floor(Math.random() * (cols - marginX * 2 - len));

            let collides = false;
            for (let c = tryCol - 1; c <= tryCol + len; c++) {
              for (let r = tryRow - 1; r <= tryRow + 1; r++) {
                if (occupied.has(`${r},${c}`)) {
                  collides = true;
                  break;
                }
              }
              if (collides) break;
            }

            if (!collides) {
              bestRow = tryRow;
              bestCol = tryCol;
              break;
            }
          }
        }

        if (bestRow >= 0 && bestCol >= 0 && bestRow < rows && bestCol + len <= cols) {
          placed.push({
            text,
            href: item.href,
            row: bestRow,
            col: bestCol,
            index: wIndex,
          });

          for (let i = 0; i < len; i++) {
            const key = `${bestRow},${bestCol + i}`;
            occupied.add(key);
            wordMap.set(key, {
              wordIndex: wIndex,
              charIndex: i,
              char: text[i],
            });
          }
        }
      });

      return { placed, wordMap };
    },
    [parsedWords, layout, shuffle]
  );

  // Initialize and resize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let lastScrambleTime = 0;

    const updateGridSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = rect.width;
      const height = rect.height;

      if (width === 0 || height === 0) return;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      // Measure character cell dimensions
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      const charWidth = ctx.measureText("M").width * (1 + letterSpacing);
      const cellHeight = fontSize * lineHeight;

      const cols = Math.floor(width / charWidth);
      const rows = Math.floor(height / cellHeight);

      // Generate random character matrix
      const chars: string[][] = [];
      for (let r = 0; r < rows; r++) {
        const rowChars: string[] = [];
        for (let c = 0; c < cols; c++) {
          rowChars.push(charPool[Math.floor(Math.random() * charPool.length)]);
        }
        chars.push(rowChars);
      }

      const { placed, wordMap } = placeWords(cols, rows);

      gridRef.current = {
        cols,
        rows,
        cellW: charWidth,
        cellH: cellHeight,
        chars,
        placedWords: placed,
        wordCharMap: wordMap,
      };

      animStateRef.current = {
        startTime: performance.now(),
        phase: "scan",
        phaseStartTime: performance.now(),
        shuffleCount: 0,
        hoveredWordIndex: null,
      };
    };

    updateGridSize();

    const resizeObserver = new ResizeObserver(() => {
      updateGridSize();
    });
    resizeObserver.observe(container);

    // Main render loop
    const render = (time: number) => {
      animationFrameId = requestAnimationFrame(render);

      const { cols, rows, cellW, cellH, chars, wordCharMap } = gridRef.current;
      if (cols === 0 || rows === 0) return;

      const state = animStateRef.current;
      const now = time;

      // Periodic random scramble of resting wall characters
      if (now - lastScrambleTime > 1000 / scrambleRate) {
        lastScrambleTime = now;
        const totalCells = cols * rows;
        const countToScramble = Math.floor(totalCells * shimmer * 0.1);
        for (let i = 0; i < countToScramble; i++) {
          const r = Math.floor(Math.random() * rows);
          const c = Math.floor(Math.random() * cols);
          chars[r][c] = charPool[Math.floor(Math.random() * charPool.length)];
        }
      }

      // Compute cycle and scan progress
      const elapsedPhase = (now - state.phaseStartTime) / 1000;
      let scanProgress = 0; // 0 to 1

      if (state.phase === "scan") {
        scanProgress = Math.min(1, elapsedPhase / scanDuration);
        if (scanProgress >= 1) {
          state.phase = "hold";
          state.phaseStartTime = now;
        }
      } else if (state.phase === "hold") {
        scanProgress = 1;
        if (elapsedPhase >= holdDuration) {
          if (loop) {
            state.phase = "rest";
            state.phaseStartTime = now;
          }
        }
      } else if (state.phase === "rest") {
        scanProgress = 1 - Math.min(1, elapsedPhase / restDuration);
        if (elapsedPhase >= restDuration) {
          state.phase = "scan";
          state.phaseStartTime = now;
          state.shuffleCount++;
          // Re-place words on new cycle if shuffle is true
          if (shuffle) {
            const { placed, wordMap } = placeWords(cols, rows);
            gridRef.current.placedWords = placed;
            gridRef.current.wordCharMap = wordMap;
          }
        }
      }

      // Clear frame
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, width, height);

      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      ctx.textBaseline = "middle";

      const [wordActiveColor, wallBaseColor] = colors;

      // Draw all cells
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          // Normalize position along scan direction (0 to 1)
          let cellPos = 0;
          if (direction === "down") {
            cellPos = r / rows;
          } else if (direction === "up") {
            cellPos = 1 - r / rows;
          } else if (direction === "right") {
            cellPos = c / cols;
          } else if (direction === "left") {
            cellPos = 1 - c / cols;
          } else if (direction === "diagonal") {
            cellPos = (r / rows + c / cols) / 2;
          }

          const distFromScan = cellPos - scanProgress;
          const inScanBand = Math.abs(distFromScan) <= bandWidth;
          const isPassed = cellPos <= scanProgress;

          const key = `${r},${c}`;
          const wordInfo = wordCharMap.get(key);

          const x = c * cellW + cellW / 2;
          const y = r * cellH + cellH / 2;

          if (wordInfo) {
            // This cell belongs to a project keyword
            const isHovered = state.hoveredWordIndex === wordInfo.wordIndex;

            if (isPassed && state.phase !== "rest") {
              // Word is decoded and visible
              ctx.fillStyle = isHovered ? "#FFFFFF" : wordActiveColor;
              ctx.globalAlpha = 1.0;
              ctx.fillText(wordInfo.char, x, y);

              // Subtle glowing underline or highlight on hover
              if (isHovered) {
                ctx.strokeStyle = wordActiveColor;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(x - cellW / 2, y + cellH / 2 - 2);
                ctx.lineTo(x + cellW / 2, y + cellH / 2 - 2);
                ctx.stroke();
              }
            } else if (inScanBand) {
              // Actively scrambling inside the bright scanning band
              ctx.fillStyle = wordActiveColor;
              ctx.globalAlpha = 0.85;
              const scrambleChar = charPool[Math.floor(Math.random() * charPool.length)];
              ctx.fillText(scrambleChar, x, y);
            } else {
              // Before scan wave reaches this word
              ctx.fillStyle = wallBaseColor;
              ctx.globalAlpha = wallOpacity;
              ctx.fillText(chars[r][c], x, y);
            }
          } else {
            // Regular background wall glyph
            if (inScanBand) {
              // Glint / shimmer along the scan wave
              ctx.fillStyle = wordActiveColor;
              ctx.globalAlpha = Math.max(wallOpacity, 0.45 * (1 - Math.abs(distFromScan) / bandWidth));
              ctx.fillText(chars[r][c], x, y);
            } else {
              // Resting glyph
              if (Math.random() < density) {
                ctx.fillStyle = wallBaseColor;
                ctx.globalAlpha = wallOpacity;
                ctx.fillText(chars[r][c], x, y);
              }
            }
          }
        }
      }

      // Edge fading gradient if configured
      if (edgeFade > 0) {
        ctx.globalAlpha = 1.0;
        // Top and bottom vignette
        const gradY = ctx.createLinearGradient(0, 0, 0, height);
        gradY.addColorStop(0, "rgba(10, 11, 13, 0.95)");
        gradY.addColorStop(edgeFade, "rgba(10, 11, 13, 0)");
        gradY.addColorStop(1 - edgeFade, "rgba(10, 11, 13, 0)");
        gradY.addColorStop(1, "rgba(10, 11, 13, 0.95)");
        ctx.fillStyle = gradY;
        ctx.fillRect(0, 0, width, height);

        // Left and right vignette
        const gradX = ctx.createLinearGradient(0, 0, width, 0);
        gradX.addColorStop(0, "rgba(10, 11, 13, 0.95)");
        gradX.addColorStop(edgeFade, "rgba(10, 11, 13, 0)");
        gradX.addColorStop(1 - edgeFade, "rgba(10, 11, 13, 0)");
        gradX.addColorStop(1, "rgba(10, 11, 13, 0.95)");
        ctx.fillStyle = gradX;
        ctx.fillRect(0, 0, width, height);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [
    charPool,
    colors,
    direction,
    fontFamily,
    fontSize,
    fontWeight,
    lineHeight,
    letterSpacing,
    density,
    wallOpacity,
    shimmer,
    scrambleRate,
    scanDuration,
    holdDuration,
    restDuration,
    bandWidth,
    loop,
    shuffle,
    edgeFade,
    placeWords,
  ]);

  // Click & hover handlers
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const { cellW, cellH, wordCharMap } = gridRef.current;
    if (cellW <= 0 || cellH <= 0) return;

    const col = Math.floor(x / cellW);
    const row = Math.floor(y / cellH);

    const wordInfo = wordCharMap.get(`${row},${col}`);
    animStateRef.current.hoveredWordIndex = wordInfo ? wordInfo.wordIndex : null;
  };

  const handlePointerLeave = () => {
    animStateRef.current.hoveredWordIndex = null;
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const { cellW, cellH, wordCharMap, cols, rows } = gridRef.current;
    if (cellW <= 0 || cellH <= 0) return;

    const col = Math.floor(x / cellW);
    const row = Math.floor(y / cellH);

    const wordInfo = wordCharMap.get(`${row},${col}`);

    if (wordInfo && onWordClick) {
      const placed = gridRef.current.placedWords[wordInfo.wordIndex];
      if (placed) {
        onWordClick(placed.text, wordInfo.wordIndex);
        return;
      }
    }

    if (clickToShuffle) {
      // Trigger a fresh scan wave and re-shuffle
      const { placed, wordMap } = placeWords(cols, rows);
      gridRef.current.placedWords = placed;
      gridRef.current.wordCharMap = wordMap;
      animStateRef.current.phase = "scan";
      animStateRef.current.phaseStartTime = performance.now();
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={style}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full pointer-events-none" />
    </div>
  );
}
