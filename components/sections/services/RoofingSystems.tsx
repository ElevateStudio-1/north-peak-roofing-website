"use client";

import {
  AnimateInView,
  AnimateItem,
  AnimateStagger,
} from "@/components/ui/AnimateInView";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_PAGE } from "@/lib/site-config";
import { Check } from "lucide-react";
import Image from "next/image";

const { systems } = SERVICES_PAGE;

export function RoofingSystems() {
  return (
    <Section id={systems.id} ariaLabelledby="systems-heading">
      <SectionHeading
        id="systems-heading"
        eyebrow={systems.eyebrow}
        title={systems.title}
        description={systems.description}
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
        {systems.items.map((system, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <AnimateInView key={system.id}>
              <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-16">
                <div
                  className={
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }
                >
                  <div className="group relative aspect-[16/11] overflow-hidden rounded-3xl border border-glass-border shadow-glass-lg">
                    <Image
                      src={system.image}
                      alt={system.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-[center_30%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                      aria-hidden
                    />
                  </div>
                </div>

                <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Roofing System
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-white sm:text-3xl">
                    {system.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
                    {system.description}
                  </p>

                  <AnimateStagger className="mt-6 space-y-3">
                    {system.advantages.map((advantage) => (
                      <AnimateItem key={advantage}>
                        <div className="flex gap-3">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            strokeWidth={1.75}
                            aria-hidden
                          />
                          <span className="text-sm text-white/70">
                            {advantage}
                          </span>
                        </div>
                      </AnimateItem>
                    ))}
                  </AnimateStagger>

                  <p className="mt-6 border-t border-glass-border pt-5 text-sm leading-relaxed text-white/45">
                    <span className="font-medium text-white/70">
                      Ideal applications:{" "}
                    </span>
                    {system.idealFor}
                  </p>
                </div>
              </article>
            </AnimateInView>
          );
        })}
      </div>
    </Section>
  );
}
