"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "./sceneState";

type Props = { count: number; dark: boolean };

export function Particles({ count, dark }: Props) {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const a = new THREE.Color("#CB6040");
    const b = new THREE.Color(dark ? "#3fd0c9" : "#257180");
    const c = new THREE.Color(dark ? "#ffffff" : "#1f2937");
    for (let i = 0; i < count; i++) {
      // distribute in a thick spherical shell
      const r = 4 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) - 3;
      const pick = Math.random();
      const col = pick < 0.15 ? a : pick < 0.3 ? b : c;
      colors.set([col.r, col.g, col.b], i * 3);
    }
    return { positions, colors };
  }, [count, dark]);

  useFrame((state, delta) => {
    const p = ref.current;
    if (!p) return;
    p.rotation.y += delta * 0.02;
    p.rotation.x = THREE.MathUtils.lerp(p.rotation.x, state.pointer.y * 0.08, 0.03);
    p.position.y = THREE.MathUtils.lerp(p.position.y, sceneState.progress * 2.5, 0.08);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={dark ? 0.045 : 0.035}
        vertexColors
        transparent
        opacity={dark ? 0.9 : 0.55}
        sizeAttenuation
        depthWrite={false}
        blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}
