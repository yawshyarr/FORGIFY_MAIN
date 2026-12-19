"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    // Scan line oscillates up and down
    float scanPos = sin(uTime * 1.2) * 0.5 + 0.5;
    float dist = abs(vUv.y - scanPos);
    
    // Sharp central beam with soft bloom halo
    float beam = smoothstep(0.06, 0.0, dist);
    float halo = smoothstep(0.25, 0.0, dist) * 0.35;
    
    // Subtle horizontal grid/raster interference
    float grid = sin(vUv.y * 140.0) * 0.08;
    
    float intensity = (beam + halo + grid) * step(0.001, beam + halo);
    
    gl_FragColor = vec4(uColor, intensity * 0.65);
  }
`;

export function ScanlineOverlay({
  width = 2.4,
  height = 3.39,
  color = "#06b6d4",
}: {
  width?: number;
  height?: number;
  color?: string;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
    }),
    [color]
  );

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh position={[0, 0, 0.02]}>
      <planeGeometry args={[width, height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
