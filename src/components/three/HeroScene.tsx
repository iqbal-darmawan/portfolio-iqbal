"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Blob } from "./Blob";
import { Particles } from "./Particles";
import { sceneState } from "./sceneState";

export default function HeroScene() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const [env, setEnv] = useState({ mobile: false, reduced: false, dpr: 1 });
  const [running, setRunning] = useState(sceneState.active);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setEnv({
      mobile: window.matchMedia("(max-width: 768px)").matches,
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      dpr: window.devicePixelRatio || 1,
    });

    // Pause rendering when scrolled past the hero or when the tab is hidden.
    const update = () => setRunning(sceneState.active && !document.hidden);
    const unsub = sceneState.subscribe(update);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      unsub();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 transition-opacity duration-1000 ease-out"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={running ? "always" : "never"}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: env.dpr < 1.5, alpha: true, powerPreference: "high-performance" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
        onCreated={() => requestAnimationFrame(() => setReady(true))}
      >
        <ambientLight intensity={dark ? 0.25 : 0.7} />
        <directionalLight position={[5, 5, 5]} intensity={dark ? 1.2 : 1.6} />
        <pointLight position={[-4, -2, 3]} intensity={dark ? 30 : 12} color="#3fd0c9" />
        <pointLight position={[4, 3, 2]} intensity={dark ? 25 : 10} color="#FD8B51" />
        <Blob dark={dark} reducedMotion={env.reduced} />
        <Particles count={env.mobile ? 500 : 1500} dark={dark} />
      </Canvas>
    </div>
  );
}
