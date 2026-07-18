"use client";

import { AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { Card } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_PAGE } from "@/lib/site-config";

const { intro } = SERVICES_PAGE;

export function ServicesIntro() {
  return (
    <Section id={intro.id} ariaLabelledby="philosophy-heading">
      <SectionHeading
        id="philosophy-heading"
        eyebrow={intro.eyebrow}
        title={intro.title}
        description={intro.description}
        align="center"
        className="mx-auto"
      />

      <AnimateStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6">
        {intro.pillars.map((pillar) => (
          <AnimateItem key={pillar.title}>
            <Card className="group h-full">
              <h3 className="font-display text-xl text-white">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/65">
                {pillar.description}
              </p>
            </Card>
          </AnimateItem>
        ))}
      </AnimateStagger>

      <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-white/40 sm:mt-14">
        Licensed & insured · Manufacturer warranties · 25-year workmanship
        guarantee · Complimentary inspections · Financing available for
        qualified homeowners
      </p>
    </Section>
  );
}
