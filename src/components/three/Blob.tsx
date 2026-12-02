"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";
import { sceneState } from "./sceneState";

type Props = { dark: boolean; reducedMotion: boolean };

export function Blob({ dark, reducedMotion }: Props) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial & { distort: number }>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const p = sceneState.progress; // 0 → 1 when scrolling out of hero
    const { pointer, viewport } = state;
    const isNarrow = viewport.width < 6;

    // follow the pointer (lerped)
    const tx = (isNarrow ? 0 : viewport.width * 0.22) + pointer.x * 0.4 + p * viewport.width * 0.15;
    const ty = (isNarrow ? viewport.height * 0.15 : 0) + pointer.y * 0.3 + p * 1.2;
    g.position.x = THREE.MathUtils.lerp(g.position.x, tx, 0.06);
    g.position.y = THREE.MathUtils.lerp(g.position.y, ty, 0.06);

    g.rotation.y += delta * (0.15 + p * 1.2);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, pointer.y * 0.4 + p * 1.5, 0.05);

    const s = (isNarrow ? 0.75 : 1) * (1 + p * 0.6);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, s, 0.08));

    if (mat.current && !reducedMotion) {
      mat.current.distort = THREE.MathUtils.lerp(mat.current.distort, 0.38 + p * 0.25, 0.05);
    }
    if (shell.current) {
      shell.current.rotation.z -= delta * 0.1;
      shell.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={group}>
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.5, 20]} />
          <MeshDistortMaterial
            ref={mat as never}
            color={dark ? "#CB6040" : "#E8875F"}
            emissive={dark ? "#3a0f05" : "#000000"}
            emissiveIntensity={dark ? 0.6 : 0}
            roughness={dark ? 0.15 : 0.35}
            metalness={dark ? 0.55 : 0.15}
            distort={0.38}
            speed={reducedMotion ? 0 : 2}
          />
        </mesh>
        <mesh ref={shell} scale={1.45}>
          <icosahedronGeometry args={[1.5, 2]} />
          <meshBasicMaterial
            color={dark ? "#3fd0c9" : "#257180"}
            wireframe
            transparent
            opacity={dark ? 0.14 : 0.18}
          />
        </mesh>
      </Float>
    </group>
  );
}
