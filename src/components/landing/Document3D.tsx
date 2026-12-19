"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { HoloBadge } from "./HoloBadge";
import { HERO_DOCUMENTS, HeroDocument } from "@/data/heroDocuments";

// Preload all textures so switching between Aadhaar, PAN, and Marksheet is instantaneous
HERO_DOCUMENTS.forEach((doc) => {
  useTexture.preload(doc.imagePath);
});

interface Document3DProps {
  document: HeroDocument;
  onHoverTamper: (hovered: boolean) => void;
  cursorPos?: { current: { x: number; y: number } };
  isTransitioning?: boolean;
}

export function Document3D({
  document: doc,
  onHoverTamper,
  cursorPos,
}: Document3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Mesh>(null);
  const [tamperHovered, setTamperHovered] = useState(false);
  const { mouse, gl } = useThree();

  // Load active document texture from drei with sRGB color space & high-fidelity filtering
  const texture = useTexture(doc.imagePath, (loaded) => {
    const tex = Array.isArray(loaded) ? loaded[0] : loaded;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = gl.capabilities.getMaxAnisotropy();
    tex.needsUpdate = true;
  });

  // Spring physics state for cursor damping
  const rotVel = useRef({ x: 0, y: 0 });

  // Spring physics damping: tilt toward normalized mouse [-1, 1]
  useFrame((_, delta) => {
    if (!groupRef.current) return;

    // Target rotations derived from cursor position (hero-wide or canvas-local)
    const posX = cursorPos ? cursorPos.current.x : mouse.x;
    const posY = cursorPos ? cursorPos.current.y : mouse.y;

    const targetX = -posY * 0.28 + 0.04;
    const targetY = posX * 0.38;

    const stiffness = 85;
    const damping = 12;

    const forceX = (targetX - groupRef.current.rotation.x) * stiffness;
    rotVel.current.x = (rotVel.current.x + forceX * delta) * Math.exp(-damping * delta);
    groupRef.current.rotation.x += rotVel.current.x * delta;

    const forceY = (targetY - groupRef.current.rotation.y) * stiffness;
    rotVel.current.y = (rotVel.current.y + forceY * delta) * Math.exp(-damping * delta);
    groupRef.current.rotation.y += rotVel.current.y * delta;
  });

  // Derive card width and height dynamically from texture image dimensions (no hardcoded sizes)
  const aspect = useMemo(() => {
    const img = texture?.image as { width?: number; height?: number } | undefined;
    if (img?.width && img?.height) {
      return img.width / img.height;
    }
    return doc.aspectRatio || 1.4;
  }, [texture, doc.aspectRatio]);

  const { cardW, cardH, cardD } = useMemo(() => {
    let w = 2.8;
    let h = 2.8 / aspect;
    if (aspect < 1) {
      h = 2.8;
      w = 2.8 * aspect;
    }
    return { cardW: w, cardH: h, cardD: 0.035 };
  }, [aspect]);

  // Normalized to 3D center coordinates:
  // normalized: (0,0) is top-left, (1,1) is bottom-right
  // Three.js: (0,0) is center, +X is right, +Y is UP
  const tamperX = (doc.tamperRegion.x + doc.tamperRegion.w / 2 - 0.5) * cardW;
  const tamperY = -(doc.tamperRegion.y + doc.tamperRegion.h / 2 - 0.5) * cardH;
  const tamperW = doc.tamperRegion.w * cardW;
  const tamperH = doc.tamperRegion.h * cardH;

  // Optional holographic security badge position
  const holoPos = doc.holoBadge
    ? [
        (doc.holoBadge.x - 0.5) * cardW,
        -(doc.holoBadge.y - 0.5) * cardH,
        cardD / 2 + 0.003,
      ] as [number, number, number]
    : null;

  // Dedicated materials for realistic plastic card core edges and faces
  const materials = useMemo(() => {
    const sideMat = new THREE.MeshStandardMaterial({
      color: "#e2e8f0",
      roughness: 0.35,
      metalness: 0.01,
    });
    const backMat = new THREE.MeshStandardMaterial({
      color: "#f8fafc",
      roughness: 0.28,
      metalness: 0.01,
    });
    const frontMat = new THREE.MeshStandardMaterial({
      map: texture,
      color: "#ffffff",
      roughness: 0.16,
      metalness: 0.02,
      toneMapped: false,
    });
    return [sideMat, sideMat, sideMat, sideMat, frontMat, backMat];
  }, [texture]);

  return (
    <group ref={groupRef}>
      {/* 3D Document Substrate with realistic thickness & clean plastic edges */}
      <mesh ref={cardRef} material={materials} castShadow receiveShadow>
        <boxGeometry args={[cardW, cardH, cardD]} />
      </mesh>

      {/* Holographic Security Foil Badge (if present on this document) */}
      {holoPos && <HoloBadge position={holoPos} radius={doc.holoBadge?.radius ?? 0.18} />}

      {/* Tamper Highlight Zone (hover target) */}
      <mesh
        position={[tamperX, tamperY, cardD / 2 + 0.004]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setTamperHovered(true);
          onHoverTamper(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setTamperHovered(false);
          onHoverTamper(false);
        }}
      >
        <planeGeometry args={[tamperW, tamperH]} />
        <meshBasicMaterial
          color={tamperHovered ? "#b42318" : "#1a3ff5"}
          transparent
          opacity={tamperHovered ? 0.32 : 0.08}
        />
      </mesh>

      {/* Tamper bounding box wireframe highlight */}
      <lineSegments position={[tamperX, tamperY, cardD / 2 + 0.005]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(tamperW, tamperH)]} />
        <lineBasicMaterial
          color={tamperHovered ? "#ef4444" : "#1a3ff5"}
          linewidth={tamperHovered ? 3 : 1.5}
        />
      </lineSegments>
    </group>
  );
}
