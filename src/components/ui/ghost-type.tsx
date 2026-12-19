"use client";

import { useEffect, useState, useMemo, useRef, type CSSProperties, type ElementType } from "react";

export interface GhostTypeProps {
  /** The initial part of the headline that stays fixed or types out first */
  text?: string;
  /** An array of endings suggested sequentially as ghost text */
  completions?: string[];
  /** The HTML tag to render */
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div" | "span";
  /** Color of the primary text */
  textColor?: string;
  /** Color of the caret and highlights */
  accentColor?: string;
  /** Opacity of the ghost/completion text relative to primary text */
  ghostOpacity?: number;
  /** Optional font family */
  fontFamily?: string;
  /** Optional font size in px */
  fontSize?: number;
  /** Font weight */
  fontWeight?: number | string;
  /** Line height */
  lineHeight?: number | string;
  /** Typing speed in ms per character */
  typingSpeed?: number;
  /** How long the ghost completion stays before next completion */
  pauseDelay?: number;
  /** Additional CSS class names */
  className?: string;
  /** Allow clicking to accept current completion immediately */
  interactive?: boolean;
}

export function GhostType({
  text = "Investigate every layer.",
  completions = [
    " Detect every forgery.",
    " Zero cloud dependencies.",
    " Math across 11 detector domains.",
    " Court-grade evidence dossiers.",
  ],
  as: Component = "h1",
  textColor,
  accentColor = "#82AAFF",
  ghostOpacity = 0.42,
  fontFamily,
  fontSize,
  fontWeight = 600,
  lineHeight = 1.08,
  typingSpeed = 38,
  pauseDelay = 2200,
  className = "",
  interactive = true,
}: GhostTypeProps) {
  const [completionIndex, setCompletionIndex] = useState(0);
  const [displayedGhost, setDisplayedGhost] = useState("");
  const [isAccepted, setIsAccepted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const currentCompletion = completions[completionIndex % completions.length] || "";

  useEffect(() => {
    if (isPaused) return;

    let charIdx = 0;
    setDisplayedGhost("");
    setIsAccepted(false);

    // 1. Type out ghost completion character by character
    const typeInterval = setInterval(() => {
      charIdx++;
      setDisplayedGhost(currentCompletion.slice(0, charIdx));

      if (charIdx >= currentCompletion.length) {
        clearInterval(typeInterval);

        // 2. Pause and accept (turn from ghost to solid)
        timeoutRef.current = setTimeout(() => {
          setIsAccepted(true);

          // 3. Hold solid text, then advance to next completion
          timeoutRef.current = setTimeout(() => {
            setCompletionIndex((prev) => (prev + 1) % completions.length);
          }, pauseDelay);
        }, 1200);
      }
    }, typingSpeed);

    return () => {
      clearInterval(typeInterval);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [completionIndex, currentCompletion, isPaused, typingSpeed, pauseDelay, completions.length]);

  const handleAccept = () => {
    if (!interactive) return;
    setDisplayedGhost(currentCompletion);
    setIsAccepted(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCompletionIndex((prev) => (prev + 1) % completions.length);
    }, pauseDelay);
  };

  const style: CSSProperties = useMemo(() => {
    const s: CSSProperties = {
      fontWeight,
      lineHeight,
    };
    if (textColor) s.color = textColor;
    if (fontFamily) s.fontFamily = fontFamily;
    if (fontSize) s.fontSize = `${fontSize}px`;
    return s;
  }, [textColor, fontFamily, fontSize, fontWeight, lineHeight]);

  const Tag = Component as ElementType;

  return (
    <Tag
      style={style}
      className={`relative inline-block cursor-text select-text ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={handleAccept}
      title={interactive ? "Click or hover to pause / accept completion" : undefined}
    >
      {/* Primary fixed text */}
      <span className="text-[#E6E8EB]">{text}</span>

      {/* Ghost completion text */}
      <span
        className="transition-opacity duration-300"
        style={{
          color: isAccepted ? "#E6E8EB" : "#9BA1AC",
          opacity: isAccepted ? 1 : ghostOpacity,
        }}
      >
        {displayedGhost}
      </span>

      {/* Blinking Caret */}
      <span
        className="inline-block w-[2px] ml-1 align-baseline animate-pulse"
        style={{
          height: "0.85em",
          backgroundColor: accentColor,
        }}
        aria-hidden="true"
      />

      {/* Screen reader full accessibility string */}
      <span className="sr-only">
        {text} {currentCompletion}
      </span>
    </Tag>
  );
}
