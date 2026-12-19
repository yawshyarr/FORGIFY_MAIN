"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface LayerPlaneProps {
  label: string;
  code: string;
  category: string;
  color: string;
  index: number;
  progress: number; // 0 (collapsed) to 1 (fully separated)
  totalLayers: number;
  hovered: boolean;
  onPointerOver: () => void;
  onPointerOut: () => void;
}

export function LayerPlane({
  label,
  code,
  category,
  color,
  index,
  progress,
  totalLayers,
  hovered,
  onPointerOver,
  onPointerOut,
}: LayerPlaneProps) {
  // Offset along the stacked axis
  const centerIndex = (totalLayers - 1) / 2;
  const spreadY = (index - centerIndex) * 0.95 * progress;
  const spreadZ = (centerIndex - index) * 0.35 * progress;
  const tiltX = 0.25 - progress * 0.05;
  const tiltY = -0.35 + progress * 0.1;

  // Procedural texture for each layer plane
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;

    const w = 512;
    const h = 724;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Dark glass substrate
    ctx.fillStyle = "rgba(7, 17, 34, 0.92)";
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 20; x < w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 20);
      ctx.lineTo(x, h - 20);
      ctx.stroke();
    }
    for (let y = 20; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
    }

    // Border with layer accent color
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, w - 32, h - 32);

    // Header badge
    ctx.fillStyle = color;
    ctx.fillRect(32, 32, 90, 24);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px monospace";
    ctx.fillText(code, 42, 48);

    // Layer Title
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(label, 32, 90);

    ctx.fillStyle = "#9db4d3";
    ctx.font = "12px monospace";
    ctx.fillText(category.toUpperCase() + " INSPECTION PLANE", 32, 112);

    // Layer-specific diagnostic visualization in center of plane
    ctx.strokeStyle = color;
    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    ctx.fillRect(40, 140, w - 80, 400);
    ctx.strokeRect(40, 140, w - 80, 400);

    if (index === 0) {
      // ELA heat map (deterministic pseudo-random)
      for (let i = 0; i < 40; i++) {
        const r1 = Math.sin(i * 12.9898 + 1.234) * 0.5 + 0.5;
        const r2 = Math.sin(i * 78.233 + 2.345) * 0.5 + 0.5;
        const r3 = Math.sin(i * 43.123 + 3.456) * 0.5 + 0.5;
        const hx = 60 + r1 * 380;
        const hy = 160 + r2 * 340;
        const rad = 10 + r3 * 25;
        const grad = ctx.createRadialGradient(hx, hy, 0, hx, hy, rad);
        grad.addColorStop(0, "rgba(239, 68, 68, 0.6)");
        grad.addColorStop(1, "rgba(239, 68, 68, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(hx, hy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (index === 1) {
      // 8x8 block grid
      ctx.strokeStyle = "rgba(6, 182, 212, 0.4)";
      ctx.lineWidth = 1;
      for (let bx = 60; bx < w - 60; bx += 24) {
        ctx.beginPath();
        ctx.moveTo(bx, 160);
        ctx.lineTo(bx, 520);
        ctx.stroke();
      }
      for (let by = 160; by < 520; by += 24) {
        ctx.beginPath();
        ctx.moveTo(60, by);
        ctx.lineTo(w - 60, by);
        ctx.stroke();
      }
    } else if (index === 2) {
      // OCR text lines
      ctx.fillStyle = "#38bdf8";
      for (let row = 0; row < 10; row++) {
        ctx.fillRect(60, 180 + row * 32, 280 + (row % 3) * 40, 8);
      }
    } else if (index === 3) {
      // Alignment vectors
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 2;
      for (let v = 0; v < 6; v++) {
        ctx.beginPath();
        ctx.moveTo(70, 200 + v * 48);
        ctx.lineTo(440, 200 + v * 48);
        ctx.stroke();
      }
    } else if (index === 4) {
      // Splicing bounding boxes
      ctx.strokeStyle = "#eab308";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(100, 220, 160, 120);
      ctx.strokeRect(280, 320, 150, 140);
      ctx.setLineDash([]);
    } else {
      // Crypto hash tree
      ctx.fillStyle = "#10b981";
      ctx.font = "12px monospace";
      ctx.fillText("HASH TREE: sha256:d8b7...", 60, 200);
      ctx.fillText("SIGNATURE: VALID (ECC-P256)", 60, 240);
      ctx.fillText("C2PA MANIFEST: VERIFIED", 60, 280);
    }

    // Bottom status strip
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fillRect(32, h - 80, w - 64, 48);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 12px monospace";
    ctx.fillText("STATUS: ACTIVE DETECTOR", 46, h - 50);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [code, label, category, color, index]);

  return (
    <group
      position={[0, spreadY, spreadZ]}
      rotation={[tiltX, tiltY, 0]}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      {/* Plane mesh */}
      <mesh>
        <planeGeometry args={[2.8, 3.96]} />
        {texture && (
          <meshStandardMaterial
            map={texture}
            transparent
            opacity={hovered ? 0.98 : 0.82 + progress * 0.15}
            roughness={0.2}
            metalness={0.1}
          />
        )}
      </mesh>

      {/* Glowing frame */}
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(2.8, 3.96)]} />
        <lineBasicMaterial
          color={hovered ? "#ffffff" : color}
          linewidth={hovered ? 3 : 1.5}
        />
      </lineSegments>
    </group>
  );
}
