"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface StatItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
}

const STATS: StatItem[] = [
  { value: 11, label: "Detector Layers", sub: "Pixel to semantic layers" },
  { value: 8, label: "Pipeline Stages", sub: "From upload to signed exhibit" },
  { value: 256, prefix: "SHA-", label: "Custody Chain", sub: "Cryptographic hash tracking" },
  { value: 99, suffix: ".4%", label: "Precision Rate", sub: "On benchmark evaluation set" },
];

function Counter({ item }: { item: StatItem }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      const rafId = requestAnimationFrame(() => setCount(item.value));
      return () => cancelAnimationFrame(rafId);
    }

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    function update(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(start + (item.value - start) * ease);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }, [inView, item.value, reduced]);

  return (
    <div ref={ref} className="px-6 py-4 text-center sm:text-left">
      <div className="flex items-baseline justify-center sm:justify-start gap-1 font-mono text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        {item.prefix && <span className="text-xl text-electric-600 sm:text-2xl">{item.prefix}</span>}
        <span>{count}</span>
        {item.suffix && <span className="text-xl text-electric-600 sm:text-2xl">{item.suffix}</span>}
      </div>
      <p className="mt-1.5 text-[14px] font-semibold text-navy-900">{item.label}</p>
      <p className="mt-0.5 text-[12px] text-graphite-500">{item.sub}</p>
    </div>
  );
}

export function TrustBar() {
  return (
    <div className="border-b border-hairline bg-navy-50/50 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-4 divide-y divide-hairline sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {STATS.map((s, idx) => (
            <Counter key={idx} item={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
