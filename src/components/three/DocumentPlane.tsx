"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScanlineOverlay } from "./ScanlineShader";

export function DocumentPlane() {
  const meshRef = useRef<THREE.Group>(null);
  const reduced = useReducedMotion();
  const { mouse } = useThree();

  // Procedurally render forensic document texture onto an HTML Canvas
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;

    const w = 1024;
    const h = 1448;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Substrate: Deep Navy Forensic slate
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#081326");
    grad.addColorStop(1, "#050b16");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Border perimeter
    ctx.strokeStyle = "#1e3a6f";
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, w - 64, h - 64);

    // Inner security guilloche / micro-grid
    ctx.strokeStyle = "rgba(47, 92, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 60; x < w - 60; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 60);
      ctx.lineTo(x, h - 60);
      ctx.stroke();
    }
    for (let y = 60; y < h - 60; y += 40) {
      ctx.beginPath();
      ctx.moveTo(60, y);
      ctx.lineTo(w - 60, y);
      ctx.stroke();
    }

    // Header badge
    ctx.fillStyle = "#1a3ff5";
    ctx.fillRect(64, 64, 180, 28);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px monospace";
    ctx.fillText("FORGIFY · EVIDENCE EXHIBIT", 74, 82);

    // Document Title
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("VERIFIED IDENTITY DOSSIER", 64, 134);

    ctx.fillStyle = "#6288b8";
    ctx.font = "14px monospace";
    ctx.fillText("SHA-256: 4f98d3e...c18a · CLASS: PASSPORT-TD3 · JURISDICTION: EU", 64, 160);

    // Divider line
    ctx.strokeStyle = "#1d4a86";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 184);
    ctx.lineTo(w - 64, 184);
    ctx.stroke();

    // Photo Box (Left)
    ctx.fillStyle = "#0c1b33";
    ctx.fillRect(64, 210, 240, 310);
    ctx.strokeStyle = "#2f5cff";
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 210, 240, 310);

    // Photo avatar silhouette
    ctx.fillStyle = "#1d3557";
    ctx.beginPath();
    ctx.arc(184, 320, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(184, 450, 80, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // Biometric facial mesh overlay
    ctx.strokeStyle = "rgba(6, 182, 212, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(144, 280, 80, 80);
    ctx.beginPath();
    ctx.moveTo(144, 320);
    ctx.lineTo(224, 320);
    ctx.moveTo(184, 280);
    ctx.lineTo(184, 360);
    ctx.stroke();

    ctx.fillStyle = "#06b6d4";
    ctx.font = "11px monospace";
    ctx.fillText("BIOMETRIC MAP: MATCH (0.94)", 74, 500);

    // Form Fields (Right)
    const fields = [
      { label: "SURNAME / NOM", val: "VAUGHAN", flag: false },
      { label: "GIVEN NAMES / PRÉNOMS", val: "ELEANOR SOPHIA", flag: false },
      { label: "NATIONALITY", val: "GBR · UNITED KINGDOM", flag: false },
      { label: "DATE OF BIRTH", val: "14 NOV 1991", flag: false },
      { label: "DOCUMENT NUMBER", val: "948201948", flag: true, flagText: "GLYPH ANOMALY [ΔELA 11.4dB]" },
      { label: "EXPIRATION DATE", val: "22 AUG 2031", flag: false },
    ];

    let fieldY = 224;
    fields.forEach((f) => {
      ctx.fillStyle = "#6288b8";
      ctx.font = "11px monospace";
      ctx.fillText(f.label, 330, fieldY);

      if (f.flag) {
        // Red highlight bounding box for manipulated field
        ctx.fillStyle = "rgba(180, 35, 24, 0.2)";
        ctx.fillRect(326, fieldY + 4, 360, 36);
        ctx.strokeStyle = "#b42318";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(326, fieldY + 4, 360, 36);
        ctx.setLineDash([]);

        ctx.fillStyle = "#ff6b6b";
        ctx.font = "bold 16px monospace";
        ctx.fillText(f.val, 336, fieldY + 28);

        ctx.fillStyle = "#ff4d4f";
        ctx.font = "bold 10px monospace";
        ctx.fillText(f.flagText || "", 460, fieldY + 27);
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 16px sans-serif";
        ctx.fillText(f.val, 330, fieldY + 26);
      }

      fieldY += 52;
    });

    // Forensic Detection Layer Stamps
    ctx.fillStyle = "#0a1f3c";
    ctx.fillRect(64, 570, w - 128, 140);
    ctx.strokeStyle = "#1d4a86";
    ctx.lineWidth = 1;
    ctx.strokeRect(64, 570, w - 128, 140);

    ctx.fillStyle = "#5c85ff";
    ctx.font = "bold 11px monospace";
    ctx.fillText("MULTI-LAYER CONVERGENCE STATUS", 80, 595);

    const detectors = [
      { name: "ELA Res.", status: "ANOMALY", color: "#ef4444" },
      { name: "Quant Grid", status: "2-PHASE", color: "#f59e0b" },
      { name: "Font Stroke", status: "MISMATCH", color: "#ef4444" },
      { name: "C2PA Attest.", status: "MISSING", color: "#64748b" },
      { name: "Copy-Move", status: "PASS", color: "#10b981" },
      { name: "Semantic Log", status: "PASS", color: "#10b981" },
    ];

    detectors.forEach((d, i) => {
      const dx = 80 + i * 145;
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fillRect(dx, 615, 135, 75);
      ctx.fillStyle = "#9db4d3";
      ctx.font = "11px sans-serif";
      ctx.fillText(d.name, dx + 10, 638);
      ctx.fillStyle = d.color;
      ctx.font = "bold 13px monospace";
      ctx.fillText(d.status, dx + 10, 665);
    });

    // Machine Readable Zone (MRZ)
    ctx.fillStyle = "#030811";
    ctx.fillRect(64, 750, w - 128, 110);
    ctx.strokeStyle = "#1d4a86";
    ctx.strokeRect(64, 750, w - 128, 110);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "17px monospace";
    ctx.fillText("P<GBRVAUGHAN<<ELEANOR<SOPHIA<<<<<<<<<<<<<<<<", 80, 792);
    ctx.fillText("9482019487GBR9111142F3108221<<<<<<<<<<<<<<04", 80, 830);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Float & mouse interactive tilt
  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    if (reduced) {
      meshRef.current.rotation.set(0.1, -0.2, 0.05);
      return;
    }

    const t = clock.getElapsedTime();
    // Smooth target orientation combining mouse and gentle float
    const targetRotX = (mouse.y * 0.3) + Math.sin(t * 0.6) * 0.04 + 0.08;
    const targetRotY = (mouse.x * 0.4) + Math.cos(t * 0.5) * 0.06 - 0.25;
    const targetPosY = Math.sin(t * 0.8) * 0.08;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.05);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, 0.05);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetPosY, 0.05);
  });

  if (!texture) return null;

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* Document Backing Glass / Edge glow */}
      <mesh position={[0, 0, -0.04]}>
        <planeGeometry args={[2.7, 3.8]} />
        <meshBasicMaterial
          color="#1a3ff5"
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Main Document Plane */}
      <mesh castShadow receiveShadow>
        <planeGeometry args={[2.5, 3.54]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Sweeping Laser Scanline */}
      <ScanlineOverlay width={2.5} height={3.54} color="#06b6d4" />
    </group>
  );
}
