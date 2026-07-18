"use client";

import { Badge } from "@/components/ui/Badge";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { MagneticButtonLink } from "@/components/ui/MagneticButtonLink";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { SERVICES_PAGE } from "@/lib/site-config";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

const { hero } = SERVICES_PAGE;

export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ["0%", "0%"] : ["0%", "14%"],
  );

  const backgroundScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.06],
  );

  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(
    scrollYProgress,
    [0, 0.5],
    prefersReducedMotion ? [0, 0] : [0, -32],
  );

  return (
    <section
      ref={sectionRef}
      id="services-hero"
      aria-labelledby="services-hero-heading"
      className="hero-viewport relative w-full overflow-hidden bg-black"
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: backgroundY, scale: backgroundScale }}
        aria-hidden
      >
        <motion.div
          className="relative h-[108%] w-full"
          animate={
            prefersReducedMotion ? undefined : { scale: [1, 1.03, 1] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 30, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <HeroBackground
            prefersReducedMotion={prefersReducedMotion}
            image={hero.backgroundImage}
            alt={hero.backgroundAlt}
            video=""
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-black/60" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/70 to-black/35"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/50"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_20%,rgba(139,21,56,0.08),transparent_55%)]"
        aria-hidden
      />

      <motion.div
        className="hero-content-grid relative z-10"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="container-luxury flex min-h-0 flex-1 flex-col justify-center py-3 sm:py-5 md:py-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={staggerItem}>
              <Badge variant="accent" className="mb-4 sm:mb-5">
                {hero.eyebrow}
              </Badge>
            </motion.div>

            <motion.div variants={staggerItem}>
              <h1
                id="services-hero-heading"
                className="hero-headline font-display text-gradient"
              >
                {hero.headline}
              </h1>
            </motion.div>

            <motion.p
              variants={staggerItem}
              className="text-balance mt-4 max-w-xl text-sm leading-[1.75] text-white/65 sm:mt-5 sm:text-base md:mt-6 md:text-lg md:leading-[1.8]"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center md:mt-8"
            >
              <MagneticButtonLink
                href={hero.primaryCta.href}
                glow
                magnetic={!prefersReducedMotion}
              >
                {hero.primaryCta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
                  aria-hidden
                />
              </MagneticButtonLink>
              <MagneticButtonLink
                href={hero.secondaryCta.href}
                variant="secondary"
                magnetic={!prefersReducedMotion}
              >
                {hero.secondaryCta.label}
              </MagneticButtonLink>
            </motion.div>
          </motion.div>
        </div>

        <div className="container-luxury flex shrink-0 justify-center pb-4 pt-1 sm:pb-6 sm:pt-2">
          <div className="rounded-full border border-glass-border bg-glass/80 px-4 py-2.5 shadow-glass backdrop-blur-2xl sm:px-5 sm:py-3">
            <ScrollIndicator
              targetId={hero.scrollTarget}
              label={hero.scrollLabel}
            />
          </div>
        </div>
      </motion.div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent"
        aria-hidden
      />
    </section>
  );
}
