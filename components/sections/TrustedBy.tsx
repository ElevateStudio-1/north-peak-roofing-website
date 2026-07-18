"use client";

import { AnimateInView, AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import { TRUST_SECTION } from "@/lib/site-config";
import { motion } from "framer-motion";

export function TrustedBy() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <Section
      id={TRUST_SECTION.id}
      ariaLabelledby="trusted-heading"
      variant="elevated"
    >
      <AnimateInView>
        <SectionHeading
          id="trusted-heading"
          eyebrow={TRUST_SECTION.eyebrow}
          title={TRUST_SECTION.title}
          description={TRUST_SECTION.description}
          align="center"
          className="mx-auto"
        />
      </AnimateInView>

      <AnimateStagger className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6 lg:mt-16">
        {TRUST_SECTION.stats.map((stat) => (
          <AnimateItem key={stat.label}>
            <div className="rounded-2xl border border-glass-border bg-glass p-6 text-center backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white/15 hover:bg-glass-hover hover:shadow-glass">
              <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.value % 1 !== 0 ? 1 : 0}
                />
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/45">
                {stat.label}
              </p>
            </div>
          </AnimateItem>
        ))}
      </AnimateStagger>

      <div className="mt-14 overflow-hidden lg:mt-16">
        <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-white/30">
          Featured In & Trusted By
        </p>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-charcoal-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-charcoal-950 to-transparent" />
          {prefersReducedMotion ? (
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 px-4">
              {TRUST_SECTION.logos.map((logo) => (
                <span
                  key={logo}
                  className="text-sm font-medium tracking-wide text-white/25"
                >
                  {logo}
                </span>
              ))}
            </div>
          ) : (
            <motion.div
              className="flex w-max gap-12"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...TRUST_SECTION.logos, ...TRUST_SECTION.logos].map(
                (logo, index) => (
                  <span
                    key={`${logo}-${index}`}
                    className="whitespace-nowrap text-sm font-medium tracking-wide text-white/25"
                  >
                    {logo}
                  </span>
                ),
              )}
            </motion.div>
          )}
        </div>
      </div>
    </Section>
  );
}
