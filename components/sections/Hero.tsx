"use client";

import { Badge } from "@/components/ui/Badge";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { MagneticButtonLink } from "@/components/ui/MagneticButtonLink";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { useCoarsePointer } from "@/hooks/useCoarsePointer";
import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import { HERO } from "@/lib/site-config";
import { premiumEase } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isCoarse = useCoarsePointer();
  // iPhone Safari: scroll-linked opacity + opacity:0 enter variants leave copy invisible.
  const disableScrollFade = prefersReducedMotion || isCoarse;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    disableScrollFade ? ["0%", "0%"] : ["0%", "14%"],
  );

  const backgroundScale = useTransform(
    scrollYProgress,
    [0, 1],
    disableScrollFade ? [1, 1] : [1, 1.06],
  );

  // Never bind content opacity to scroll — iOS dvh/scroll metrics can leave it at 0.
  const contentY = useTransform(
    scrollYProgress,
    [0, 0.5],
    disableScrollFade ? [0, 0] : [0, -32],
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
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
          <HeroBackground prefersReducedMotion={prefersReducedMotion} />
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
        style={disableScrollFade ? undefined : { y: contentY }}
      >
        <div className="container-luxury flex min-h-0 flex-1 flex-col justify-center py-3 sm:py-5 md:py-6">
          {/*
            Enter animations must never use opacity:0. On iPhone Safari, Framer
            Motion stagger/line variants can remain at hidden (opacity:0) while
            backgrounds and bordered button shells still paint.
          */}
          <motion.div
            className="max-w-4xl"
            initial={prefersReducedMotion ? false : { opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: premiumEase }}
          >
            <div>
              <Badge variant="accent" className="mb-4 sm:mb-5">
                {HERO.eyebrow}
              </Badge>
            </div>

            <div>
              <h1
                id="hero-heading"
                className="hero-headline font-display text-gradient"
                aria-label={HERO.headlineLines.join(" ")}
              >
                <span className="block">
                  {HERO.headlineLines.map((line) => (
                    <span key={line} className="hero-headline-line block">
                      <span className="inline-block">{line}</span>
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            <p className="text-balance mt-4 max-w-xl text-sm leading-[1.75] text-white/65 sm:mt-5 sm:text-base md:mt-6 md:text-lg md:leading-[1.8]">
              {HERO.subheadline}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center md:mt-8">
              <MagneticButtonLink
                href={HERO.primaryCta.href}
                glow
                magnetic={!disableScrollFade}
              >
                {HERO.primaryCta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
                  aria-hidden
                />
              </MagneticButtonLink>
              <MagneticButtonLink
                href={HERO.secondaryCta.href}
                variant="secondary"
                magnetic={!disableScrollFade}
              >
                {HERO.secondaryCta.label}
              </MagneticButtonLink>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-white/10 pt-5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-y-3 sm:pt-6 md:mt-9">
              {HERO.trustItems.map((item, index) => (
                <div
                  key={item.label}
                  className={cn(
                    "sm:flex-1 sm:px-4",
                    index > 0 && "sm:border-l sm:border-white/10",
                  )}
                >
                  <p className="font-display text-sm font-semibold tracking-tight text-white sm:text-base md:text-lg">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px] sm:tracking-[0.18em]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="container-luxury flex shrink-0 justify-center pb-4 pt-1 sm:pb-6 sm:pt-2">
          <div className="rounded-full border border-glass-border bg-glass/80 px-4 py-2.5 shadow-glass backdrop-blur-2xl sm:px-5 sm:py-3">
            <ScrollIndicator
              targetId={HERO.scrollTarget}
              label={HERO.scrollLabel}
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
