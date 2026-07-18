"use client";

import { AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { Card } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_SECTION } from "@/lib/site-config";
import {
  Building2,
  CloudRain,
  Home,
  Layers,
  ScanLine,
  Wind,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";

const iconMap: Record<string, LucideIcon> = {
  home: Home,
  layers: Layers,
  "cloud-rain": CloudRain,
  building: Building2,
  scan: ScanLine,
  wind: Wind,
};

export function Services() {
  return (
    <Section id={SERVICES_SECTION.id} ariaLabelledby="services-heading">
      <SectionHeading
        id="services-heading"
        eyebrow={SERVICES_SECTION.eyebrow}
        title={SERVICES_SECTION.title}
        description={SERVICES_SECTION.description}
        align="center"
        className="mx-auto"
      />

      <AnimateStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {SERVICES_SECTION.items.map((service) => {
          const Icon = iconMap[service.icon] ?? Home;
          return (
            <AnimateItem key={service.id}>
              <Card className="group h-full !p-0">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-[center_30%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                    aria-hidden
                  />
                </div>
                <div className="p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-glass-border bg-glass-elevated transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-accent/30 group-hover:bg-accent/10">
                    <Icon
                      className="h-5 w-5 text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </div>
                  <h3 className="font-display text-xl text-white transition-colors duration-300 group-hover:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/65">
                    {service.description}
                  </p>
                </div>
              </Card>
            </AnimateItem>
          );
        })}
      </AnimateStagger>
    </Section>
  );
}
