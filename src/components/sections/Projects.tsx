"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionTitle } from "@/components/ui/SectionTitle";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Project = (typeof projects)[number];

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });

  const Wrapper = p.href ? "a" : "div";

  return (
    <div
      className="project-card w-full shrink-0 md:w-[min(520px,60vw)]"
      style={{ perspective: 1200 }}
    >
      <motion.div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - r.left) / r.width - 0.5);
          y.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative h-full rounded-[2rem] border bg-card/90 p-4 transition-shadow hover:shadow-2xl hover:shadow-terra-cotta/15"
      >
        <Wrapper
          {...(p.href ? { href: p.href, target: "_blank", rel: "noopener noreferrer" } : {})}
          className="block"
        >
          <div
            className="relative aspect-[16/10] overflow-hidden rounded-[1.4rem] bg-secondary md:aspect-auto md:h-[clamp(140px,30vh,300px)]"
            style={{ transform: "translateZ(40px)" }}
          >
            <Image
              src={p.image}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 90vw, 560px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            {p.href && (
              <span className="absolute right-4 top-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight size={20} />
              </span>
            )}
          </div>
          <div className="px-2 pb-2 pt-6 md:pt-4" style={{ transform: "translateZ(25px)" }}>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-[family-name:var(--font-poppins)] text-sm font-bold text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-terra-cotta/10 px-3 py-1 text-xs font-bold text-terra-cotta">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-bold">{p.title}</h3>
            <p className="mt-2 text-muted-foreground md:line-clamp-2">{p.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-4 text-sm">
              <span className="font-semibold text-deep-teal dark:text-teal-400">{p.role}</span>
              <span className="text-muted-foreground">· {p.stack}</span>
            </div>
          </div>
        </Wrapper>
      </motion.div>
    </div>
  );
}

export function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
          gsap.from(card, {
            scale: 0.85,
            opacity: 0.4,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 100%",
              end: "left 60%",
              scrub: true,
            },
          });
        });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section
      ref={section}
      id="projects"
      className="relative overflow-hidden py-28 md:flex md:h-screen md:flex-col md:pb-8 md:pt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <SectionTitle eyebrow="Selected work" title="Projects I'm proud of." className="md:mb-8" />
      </div>
      <div
        ref={track}
        className="flex flex-col gap-8 px-6 md:min-h-0 md:w-max md:flex-1 md:flex-row md:items-center md:gap-10 md:pl-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))] md:pr-10"
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}
