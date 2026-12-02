"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, Building2 } from "lucide-react";
import { FlipWords } from "@/components/ui/flip-words";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile } from "@/data/portfolio";
import { sceneState } from "@/components/three/sceneState";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const rounded = useTransform(v, (n) => Math.round(n));
  useEffect(() => {
    if (!inView) return;
    const c = animate(v, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [inView, to, v]);
  return (
    <div ref={ref}>
      <div className="flex font-[family-name:var(--font-poppins)] text-4xl font-bold text-terra-cotta md:text-5xl">
        <motion.span>{rounded}</motion.span>+
      </div>
      <p className="mt-1 text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

const letters = (s: string) => Array.from(s);

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvasWrap = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [showScene, setShowScene] = useState(false);

  // Mount the WebGL scene only after the page is idle so it never blocks first paint.
  useEffect(() => {
    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const w = window as IdleWindow;
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setShowScene(true), { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setShowScene(true), 300);
    return () => window.clearTimeout(t);
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          sceneState.setProgress(self.progress);
        },
      });
      gsap.to(canvasWrap.current, {
        opacity: 0.28,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(content.current, {
        yPercent: -25,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: section }
  );

  return (
    <section ref={section} id="top" className="relative flex min-h-[100svh] items-center">
      {/* Fixed 3D background that stays as ambient backdrop for the whole page */}
      <div ref={canvasWrap} className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-[hsl(var(--glow-a)/0.18)] blur-[100px]" />
        <div className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-[hsl(var(--glow-b)/0.18)] blur-[100px]" />
        {showScene && <HeroScene />}
      </div>

      <div ref={content} className="mx-auto w-full max-w-6xl px-6 pt-28 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <Building2 size={14} />
          Now at Bank Jatim — IT Application Management & Partnership
        </motion.div>

        <h1 className="font-[family-name:var(--font-poppins)] text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block overflow-hidden pb-1">
            {letters("Hello, I'm").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: "110%", rotate: 8 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ delay: 0.3 + i * 0.03, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden pb-2">
            {letters(profile.name).map((ch, i) => (
              <motion.span
                key={i}
                className="text-gradient inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                whileHover={{ y: -12, transition: { type: "spring", stiffness: 400 } }}
                transition={{ delay: 0.6 + i * 0.035, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-4 text-2xl font-semibold md:text-4xl"
        >
          <span className="text-muted-foreground">a</span>
          <FlipWords words={profile.roles} className="font-bold text-terra-cotta" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.6 }}
          className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <MagneticButton
            href="#projects"
            className="bg-foreground text-background shadow-xl shadow-terra-cotta/20 hover:bg-terra-cotta hover:text-white"
          >
            See my work <ArrowUpRight size={18} />
          </MagneticButton>
          <MagneticButton href={profile.resume} external className="glass border hover:border-terra-cotta">
            Download Resume
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="mt-14 flex gap-10 md:gap-16"
        >
          {profile.stats.map((s) => (
            <Counter key={s.label} to={s.value} label={s.label} />
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 2 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground md:flex"
      >
        Scroll
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
