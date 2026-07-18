"use client";

import {
  AnimateInView,
  AnimateItem,
  AnimateStagger,
} from "@/components/ui/AnimateInView";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_US_SECTION } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function WhyChooseUs() {
  return (
    <Section
      id={WHY_US_SECTION.id}
      ariaLabelledby="why-us-heading"
      variant="elevated"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <AnimateInView>
          <div
            className={cn(
              "group relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[5/6]",
              "border border-white/15 bg-charcoal-900 shadow-glass-lg",
              "ring-1 ring-inset ring-white/10",
              "transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              "hover:border-white/25 hover:shadow-[0_24px_72px_rgba(0,0,0,0.55)]",
            )}
          >
            <Image
              src={WHY_US_SECTION.image}
              alt={WHY_US_SECTION.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[center_25%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/20"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
              aria-hidden
            />
          </div>
        </AnimateInView>

        <div>
          <SectionHeading
            id="why-us-heading"
            eyebrow={WHY_US_SECTION.eyebrow}
            title={WHY_US_SECTION.title}
            description={WHY_US_SECTION.description}
          />

          <AnimateStagger className="mt-12 space-y-4 sm:mt-14">
            {WHY_US_SECTION.items.map((item) => (
              <AnimateItem key={item.title}>
                <div
                  className={cn(
                    "group relative flex min-h-[6.75rem] items-start gap-4 overflow-hidden rounded-2xl p-5 sm:gap-5 sm:p-6",
                    "border border-white/[0.1] bg-glass/45 shadow-glass backdrop-blur-xl",
                    "ring-1 ring-inset ring-white/[0.04]",
                    "transition-[transform,border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    "hover:-translate-y-1 hover:border-white/20 hover:bg-glass-hover hover:shadow-glass-lg",
                  )}
                >
                  {/* Soft accent light on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                    aria-hidden
                  />

                  <div
                    className={cn(
                      "relative z-[1] flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                      "border border-accent/25 bg-accent/10",
                      "transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      "group-hover:scale-105 group-hover:border-accent/45 group-hover:bg-accent/15 group-hover:shadow-[0_0_24px_rgba(139,21,56,0.25)]",
                    )}
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </div>

                  <div className="relative z-[1] min-w-0 flex-1 pt-0.5">
                    <h3 className="font-display text-lg leading-snug tracking-tight text-white transition-colors duration-300 sm:text-[1.2rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/70 sm:leading-[1.65]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimateItem>
            ))}
          </AnimateStagger>
        </div>
      </div>
    </Section>
  );
}
