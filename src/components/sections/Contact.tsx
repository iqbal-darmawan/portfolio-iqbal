"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".cta-line", {
        yPercent: 110,
        stagger: 0.12,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.fromTo(
        ".cta-bg",
        { scale: 0.6, borderRadius: "4rem" },
        {
          scale: 1,
          borderRadius: "2.5rem",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 30%", scrub: true },
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} id="contact" className="px-4 pb-28 pt-20 md:px-8 md:pb-8">
      <div className="cta-bg relative overflow-hidden bg-foreground px-6 py-24 text-background md:px-16 md:py-32">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-terra-cotta/40 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-deep-teal/40 blur-[100px]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.25em] text-sunset-orange">Get in touch</p>
          <h2 className="font-[family-name:var(--font-poppins)] text-5xl font-bold leading-[1.05] tracking-tight md:text-8xl">
            <span className="block overflow-hidden">
              <span className="cta-line block">Let&apos;s build</span>
            </span>
            <span className="block overflow-hidden">
              <span className="cta-line block">
                something <span className="text-terra-cotta">great.</span>
              </span>
            </span>
          </h2>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={socials[0].href}
              external
              className="bg-terra-cotta px-8 py-4 text-lg text-white hover:bg-sunset-orange"
            >
              Connect on LinkedIn <ArrowUpRight size={20} />
            </MagneticButton>
            <MagneticButton
              href={profile.resume}
              external
              className="border border-background/30 px-8 py-4 text-lg hover:bg-background hover:text-foreground"
            >
              Resume
            </MagneticButton>
          </div>
          <div className="mt-16 flex flex-wrap gap-3">
            {socials.map((s, i) => (
              <motion.a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-2 rounded-full border border-background/20 px-4 py-2 text-sm font-semibold transition-colors hover:bg-background/10"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white">
                  <Image src={s.icon} alt="" width={14} height={14} />
                </span>
                {s.name}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      <footer className="mx-auto mt-8 flex max-w-6xl justify-center px-2 text-sm text-muted-foreground md:justify-end">
        <a href="#top" className="font-semibold hover:text-terra-cotta">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
