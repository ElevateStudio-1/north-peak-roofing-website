"use client";

import {
  AnimateInView,
  AnimateItem,
  AnimateStagger,
} from "@/components/ui/AnimateInView";
import { MagneticButtonLink } from "@/components/ui/MagneticButtonLink";
import { Section } from "@/components/ui/Section";
import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import { COMPANY, SERVICES_PAGE } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ArrowRight, Phone } from "lucide-react";

const { cta } = SERVICES_PAGE;

export function ServicesCTA() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <Section
      id={cta.id}
      ariaLabelledby="services-cta-heading"
      variant="elevated"
      className="relative overflow-hidden border-t border-white/[0.06]"
    >
      {/* Layered atmospheric background */}
      <div
        className="pointer-events-none absolute inset-0 bg-mesh"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_45%,rgba(139,21,56,0.26),transparent_64%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] h-[20rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/12 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-1/4 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[110px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-1/4 bottom-0 h-[20rem] w-[20rem] rounded-full bg-accent/[0.06] blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent"
        aria-hidden
      />

      <AnimateInView className="relative mx-auto max-w-3xl text-center">
        <p
          className={cn(
            "mb-5 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5",
            "text-xs font-semibold uppercase tracking-[0.2em] text-accent",
            "shadow-[0_0_28px_rgba(139,21,56,0.18)]",
          )}
        >
          {cta.eyebrow}
        </p>

        <h2
          id="services-cta-heading"
          className="mx-auto max-w-2xl text-balance font-display text-display-md leading-[1.08] tracking-tight text-white"
        >
          {cta.title}
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:mt-7 sm:text-lg sm:leading-[1.7]">
          {cta.description}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:mt-11 sm:flex-row sm:gap-4">
          <MagneticButtonLink
            href={cta.primaryCta.href}
            glow
            magnetic={!prefersReducedMotion}
            className="min-w-[12.5rem] shadow-accent-lg transition-[transform,box-shadow,background-color] duration-500"
          >
            {cta.primaryCta.label}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
              aria-hidden
            />
          </MagneticButtonLink>
          <MagneticButtonLink
            href={cta.secondaryCta.href}
            variant="secondary"
            magnetic={!prefersReducedMotion}
            className="min-w-[12.5rem] transition-[transform,border-color,box-shadow,background-color] duration-500"
          >
            <Phone
              className="h-4 w-4 transition-transform duration-500 ease-out group-hover:scale-110"
              aria-hidden
            />
            {COMPANY.phone}
          </MagneticButtonLink>
        </div>

        <AnimateStagger className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-white/[0.1] pt-8 sm:mt-12 sm:gap-x-7 sm:pt-9">
          {cta.trustItems.map((item) => (
            <AnimateItem key={item}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45 transition-colors duration-300 hover:text-white/65">
                {item}
              </p>
            </AnimateItem>
          ))}
        </AnimateStagger>
      </AnimateInView>
    </Section>
  );
}
