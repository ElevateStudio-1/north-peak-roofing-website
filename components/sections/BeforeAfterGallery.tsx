"use client";

import { AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { premiumEase } from "@/lib/animations";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import { GALLERY_SECTION } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export function BeforeAfterGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = GALLERY_SECTION.projects[activeIndex];
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <Section
      id={GALLERY_SECTION.id}
      ariaLabelledby="gallery-heading"
      variant="elevated"
    >
      <SectionHeading
        id="gallery-heading"
        eyebrow={GALLERY_SECTION.eyebrow}
        title={GALLERY_SECTION.title}
        description={GALLERY_SECTION.description}
        align="center"
        className="mx-auto"
      />

      <AnimateStagger className="mt-14 lg:mt-16">
        <AnimateItem>
          <div className="overflow-hidden rounded-3xl border border-glass-border bg-glass shadow-glass-lg backdrop-blur-xl">
            <div className="grid md:grid-cols-2 md:items-stretch">
              <div className="relative aspect-[4/3] w-full min-h-[220px] overflow-hidden border-b border-glass-border md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-r">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`before-${active.id}`}
                    className="absolute inset-0"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.02 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.99 }
                    }
                    transition={{ duration: 0.45, ease: premiumEase }}
                  >
                    <Image
                      src={active.beforeImage}
                      alt={`Before: ${active.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-[center_25%]"
                      priority={activeIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
                <span className="absolute left-4 top-4 z-10 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/3] w-full min-h-[220px] overflow-hidden md:aspect-auto md:min-h-[320px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`after-${active.id}`}
                    className="absolute inset-0"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.02 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.99 }
                    }
                    transition={{ duration: 0.45, ease: premiumEase }}
                  >
                    <Image
                      src={active.afterImage}
                      alt={`After: ${active.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-[center_25%]"
                      priority={activeIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
                <span className="absolute left-4 top-4 z-10 rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  After
                </span>
              </div>
            </div>
            <div className="border-t border-glass-border p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.35, ease: premiumEase }}
                >
                  <h3 className="font-display text-2xl text-white">
                    {active.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-white/45">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                    {active.location}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </AnimateItem>

        <div
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          aria-label="Project gallery"
        >
          {GALLERY_SECTION.projects.map((project, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={project.id}
                type="button"
                aria-pressed={isActive}
                aria-label={`View ${project.title} project`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group relative aspect-[4/3] overflow-hidden rounded-2xl border",
                  "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950",
                  isActive
                    ? "border-accent/50 shadow-accent ring-2 ring-accent/30"
                    : "border-glass-border hover:-translate-y-0.5 hover:border-white/25 hover:shadow-glass",
                )}
              >
                <Image
                  src={project.afterImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  loading="lazy"
                  className={cn(
                    "object-cover object-[center_25%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive ? "scale-105" : "group-hover:scale-110",
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-500",
                    isActive
                      ? "opacity-90"
                      : "opacity-80 group-hover:opacity-70",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-3 left-3 right-3 text-left text-xs font-medium transition-colors duration-300 sm:text-sm",
                    isActive ? "text-white" : "text-white/85 group-hover:text-white",
                  )}
                >
                  {project.title}
                </span>
              </button>
            );
          })}
        </div>
      </AnimateStagger>
    </Section>
  );
}
