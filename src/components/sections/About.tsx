"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile, socials } from "@/data/portfolio";
import { SectionTitle } from "@/components/ui/SectionTitle";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function TiltPhoto() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 });
  const glareX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glare = useTransform(glareX, (g) => `radial-gradient(circle at ${g} 30%, rgba(255,255,255,0.35), transparent 55%)`);
  // 2D parallax for floating chips (keeps hit-area == visual position)
  const spring = { stiffness: 150, damping: 18 };
  const badgeX = useSpring(useTransform(x, [-0.5, 0.5], [14, -14]), spring);
  const badgeY = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), spring);
  const barX = useSpring(useTransform(x, [-0.5, 0.5], [10, -10]), spring);
  const barY = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), spring);
  const frozen = useRef(false);

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className="group relative mx-auto w-full max-w-sm"
      onMouseMove={(e) => {
        if (frozen.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={reset}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        className="relative aspect-[4/5] rounded-[2rem] border bg-card p-3 shadow-2xl shadow-terra-cotta/10"
      >
        <div
          className="relative h-full w-full overflow-hidden rounded-[1.5rem]"
          style={{ backfaceVisibility: "hidden" }}
        >
          <Image
            src="/profile.jpg"
            alt={profile.name}
            fill
            quality={95}
            sizes="(max-width: 768px) 90vw, 480px"
            className="object-cover"
          />
          <motion.div
            className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glare }}
          />
        </div>
      </motion.div>

      <motion.div
        style={{ x: badgeX, y: badgeY }}
        className="glass pointer-events-none absolute -bottom-6 -left-4 z-10 rounded-2xl border px-4 py-3 shadow-xl md:-left-10"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Currently</p>
        <p className="font-[family-name:var(--font-poppins)] text-sm font-bold">Bank Jatim 🏦</p>
      </motion.div>

      <motion.div
        style={{ x: barX, y: barY }}
        onMouseEnter={() => {
          frozen.current = true;
          reset();
        }}
        onMouseLeave={() => {
          frozen.current = false;
        }}
        className="absolute -right-3 -top-5 z-10 flex gap-1 rounded-full border bg-card px-2 py-1.5 shadow-xl md:-right-8"
      >
        {socials.map((s) => (
          <motion.a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white transition-shadow hover:shadow-md"
          >
            <Image src={s.icon} alt="" width={18} height={18} className="pointer-events-none" />
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}

export function About() {
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const words = textRef.current?.querySelectorAll(".word");
      if (!words?.length) return;
      gsap.fromTo(
        words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: textRef.current, start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );
    },
    { scope: textRef }
  );

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
      <SectionTitle eyebrow="About me" title="From small code to big ideas." />
      <div className="grid items-center gap-16 md:grid-cols-[1fr_1.4fr]">
        <TiltPhoto />
        <div>
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 border-l-4 border-terra-cotta pl-5 text-xl italic text-muted-foreground"
          >
            “{profile.quote}”
          </motion.blockquote>
          <p ref={textRef} className="text-xl font-medium leading-relaxed md:text-2xl">
            {profile.about.split(" ").map((w, i) => (
              <span key={i} className="word">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
