"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Code2, Database, Layers, Network, Palette, Server, Users } from "lucide-react";
import { skills, techLogos } from "@/data/portfolio";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const icons = [Code2, Server, Database, Network, Layers, Palette, Users];
const spans = [
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-3",
];

function SkillCard({ i }: { i: number }) {
  const s = skills[i];
  const Icon = icons[i] ?? Code2;
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, hsl(var(--glow-a) / 0.18), transparent 70%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-200);
        my.set(-200);
      }}
      className={cn("group relative overflow-hidden rounded-3xl border bg-card/90 p-7", spans[i])}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative">
        <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-terra-cotta/10 text-terra-cotta transition-transform duration-500 group-hover:rotate-[360deg]">
          <Icon size={22} />
        </div>
        <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold">{s.title}</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {s.items.map((it) => (
            <span key={it} className="rounded-full border bg-secondary/60 px-3 py-1 text-sm font-medium text-muted-foreground">
              {it}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Marquee() {
  const track = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;
      const tween = gsap.to(el, { xPercent: -50, ease: "none", duration: 30, repeat: -1 });
      const slow = () => gsap.to(tween, { timeScale: 0.2, duration: 0.6 });
      const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.6 });
      el.addEventListener("mouseenter", slow);
      el.addEventListener("mouseleave", fast);
      return () => {
        el.removeEventListener("mouseenter", slow);
        el.removeEventListener("mouseleave", fast);
      };
    },
    { scope: track }
  );

  const logos = [...techLogos, ...techLogos];
  return (
    <div className="relative mt-16 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div ref={track} className="flex w-max gap-6">
        {logos.map((l, i) => (
          <div
            key={i}
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border bg-white/90 p-4 shadow-sm transition-transform hover:scale-110"
            title={l.name}
          >
            <Image src={l.src} alt={l.name} width={48} height={48} className="h-auto max-h-12 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
      <SectionTitle
        eyebrow="Expertise"
        title="Tools I build with."
        subtitle="From code to coordination — the stack and skills behind the products I ship."
      />
      <div className="grid gap-5 md:grid-cols-6">
        {skills.map((s, i) => (
          <SkillCard key={s.title} i={i} />
        ))}
      </div>
      <Marquee />
    </section>
  );
}
