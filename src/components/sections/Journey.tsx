"use client";

import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Timeline } from "./Timeline";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
      <SectionTitle
        eyebrow="Experience"
        title="Where I've been building."
        subtitle="Every role is a step forward in building meaningful digital solutions — now from inside a regional bank."
      />
      <Timeline items={experience} icon={BriefcaseBusiness} />
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-32">
      <SectionTitle eyebrow="Education" title="Where it all started." />
      <Timeline items={education} icon={GraduationCap} />
    </section>
  );
}
