"use client";

import { AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_PAGE } from "@/lib/site-config";

const { process } = SERVICES_PAGE;

export function ServicesProcess() {
  return (
    <Section id={process.id} ariaLabelledby="services-process-heading">
      <SectionHeading
        id="services-process-heading"
        eyebrow={process.eyebrow}
        title={process.title}
        description={process.description}
        align="center"
        className="mx-auto"
      />

      <AnimateStagger className="relative mt-14 max-w-4xl lg:mt-20 lg:mx-auto">
        <div
          className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-gradient-to-b from-accent/40 via-white/10 to-transparent lg:left-8"
          aria-hidden
        />

        <div className="space-y-8 lg:space-y-10">
          {process.steps.map((step) => (
            <AnimateItem key={step.step}>
              <div className="group relative pl-14 lg:pl-20">
                <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-base font-semibold text-accent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-accent/50 group-hover:bg-accent/15 lg:left-2 lg:h-12 lg:w-12 lg:text-lg">
                  {step.step}
                </span>
                <h3 className="font-display text-xl text-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/65 sm:text-base">
                  {step.description}
                </p>
              </div>
            </AnimateItem>
          ))}
        </div>
      </AnimateStagger>
    </Section>
  );
}
