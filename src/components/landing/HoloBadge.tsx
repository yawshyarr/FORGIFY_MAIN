"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const holoVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const holoFragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    vec3 normal = normalize(vNormal);
    
    // View-dependent angle (Fresnel)
    float fresnel = 1.0 - max(dot(viewDir, normal), 0.0);
    
    // Spectral iridescent color cycle
    float hue = fresnel * 2.5 + sin(uTime * 0.8 + vUv.x * 3.0) * 0.2;
    vec3 col = 0.5 + 0.5 * cos(6.28318 * (hue + vec3(0.0, 0.33, 0.67)));
    
    // Micro-foil circular pattern
    float pattern = sin(length(vUv - 0.5) * 40.0 + uTime) * 0.1;
    
    gl_FragColor = vec4(col + pattern, 0.88);
  }
`;

export function HoloBadge({
  position,
  radius = 0.2,
}: {
  position: [number, number, number];
  radius?: number;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh position={position}>
      <circleGeometry args={[radius, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={holoVertexShader}
        fragmentShader={holoFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
