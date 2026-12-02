"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { BriefcaseBusiness, FolderKanban, Home, Mail, Sparkles, User, type LucideIcon } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const tabIcons: Record<string, LucideIcon> = {
  "#about": User,
  "#experience": BriefcaseBusiness,
  "#skills": Sparkles,
  "#projects": FolderKanban,
  "#contact": Mail,
};

const mobileTabs = [{ href: "#top", label: "Home" }, ...navLinks];

function useActiveSection() {
  const [active, setActive] = useState("#top");
  useEffect(() => {
    const ids = mobileTabs.map((t) => t.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      // a section is "active" when it crosses the middle of the viewport
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return active;
}

function BottomTabBar({ active }: { active: string }) {
  return (
    <motion.nav
      aria-label="Section navigation"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <ul className="glass mx-auto flex max-w-md items-stretch justify-between rounded-2xl border px-1.5 py-1.5 shadow-2xl shadow-black/10">
        {mobileTabs.map((t) => {
          const Icon = t.href === "#top" ? Home : tabIcons[t.href] ?? Home;
          const isActive = active === t.href;
          return (
            <li key={t.href} className="flex-1">
              <a
                href={t.href}
                aria-current={isActive ? "page" : undefined}
                className="relative flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-bold"
              >
                {isActive && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-xl bg-terra-cotta/15"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <motion.span
                  animate={{ y: isActive ? -1 : 0, scale: isActive ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className={cn("relative", isActive ? "text-terra-cotta" : "text-muted-foreground")}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                </motion.span>
                <span className={cn("relative", isActive ? "text-terra-cotta" : "text-muted-foreground")}>
                  {t.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400);
    setScrolled(y > 40);
  });

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-terra-cotta via-sunset-orange to-deep-teal"
      />
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-3 z-50 flex justify-center px-4"
      >
        <nav
          className={cn(
            "flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 md:px-6",
            scrolled ? "glass shadow-lg shadow-black/5" : "border-transparent bg-transparent"
          )}
        >
          <a href="#top" className="font-[family-name:var(--font-poppins)] text-lg font-bold tracking-tight">
            {profile.name.split(" ")[0]}
            <span className="text-terra-cotta">.</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    "group relative rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-foreground",
                    active === l.href ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 bottom-1 h-px origin-left bg-terra-cotta transition-transform duration-300 group-hover:scale-x-100",
                      active === l.href ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>
      </motion.header>

      <BottomTabBar active={active} />
    </>
  );
}
