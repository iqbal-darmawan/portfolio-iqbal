"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import type { TimelineItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Timeline({ items, icon: Icon }: { items: TimelineItem[]; icon: LucideIcon }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".tl-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true },
        }
      );
      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((el, i) => {
        const fromLeft = i % 2 === 0;
        gsap.from(el.querySelector(".tl-card"), {
          x: window.innerWidth >= 768 ? (fromLeft ? -80 : 80) : 40,
          opacity: 0,
          rotateY: fromLeft ? 12 : -12,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
        gsap.from(el.querySelector(".tl-dot"), {
          scale: 0,
          duration: 0.6,
          ease: "back.out(3)",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative" style={{ perspective: 1200 }}>
      {/* rail */}
      <div className="absolute bottom-0 left-5 top-0 w-[2px] bg-border md:left-1/2 md:-translate-x-1/2" />
      <div className="tl-progress absolute bottom-0 left-5 top-0 w-[2px] origin-top bg-gradient-to-b from-terra-cotta via-sunset-orange to-deep-teal md:left-1/2 md:-translate-x-1/2" />

      <ol className="space-y-12 md:space-y-20">
        {items.map((item, i) => {
          const left = i % 2 === 0;
          return (
            <li key={item.title + item.org} className="tl-item relative grid md:grid-cols-2 md:gap-16">
              <div
                className={cn(
                  "tl-dot absolute left-5 top-6 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-4 border-background text-white md:left-1/2",
                  item.current ? "bg-terra-cotta shadow-[0_0_30px_hsl(var(--glow-a)/0.8)]" : "bg-deep-teal"
                )}
              >
                <Icon size={18} />
              </div>
              <motion.article
                whileHover={{ y: -6 }}
                className={cn(
                  "tl-card group relative ml-14 rounded-3xl border bg-card/90 p-6 transition-shadow hover:shadow-2xl hover:shadow-terra-cotta/10 md:ml-0 md:p-8",
                  left ? "md:col-start-1 md:text-right" : "md:col-start-2",
                  item.current && "border-terra-cotta/50"
                )}
              >
                <div className={cn("mb-3 flex flex-wrap items-center gap-2", left && "md:justify-end")}>
                  <span className="text-sm font-semibold text-muted-foreground">{item.period}</span>
                  {item.current && (
                    <span className="relative inline-flex items-center gap-1.5 rounded-full bg-terra-cotta/15 px-3 py-1 text-xs font-bold text-terra-cotta">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terra-cotta" />
                      Current
                    </span>
                  )}
                </div>
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold md:text-2xl">{item.title}</h3>
                <p className="mt-1 font-semibold text-terra-cotta">{item.org}</p>
                {item.points && (
                  <ul className={cn("mt-4 space-y-2 text-muted-foreground", left && "md:ml-auto")}>
                    {item.points.map((p) => (
                      <li key={p} className="leading-relaxed">
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
