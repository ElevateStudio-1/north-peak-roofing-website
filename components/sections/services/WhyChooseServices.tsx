"use client";

import { AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { Card } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_PAGE } from "@/lib/site-config";
import {
  Award,
  BadgeCheck,
  FileCheck,
  Gem,
  Receipt,
  Shield,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

const { whyChoose } = SERVICES_PAGE;

const iconMap: Record<string, LucideIcon> = {
  "badge-check": BadgeCheck,
  gem: Gem,
  shield: Shield,
  award: Award,
  "file-check": FileCheck,
  zap: Zap,
  receipt: Receipt,
  sparkles: Sparkles,
};

export function WhyChooseServices() {
  return (
    <Section
      id={whyChoose.id}
      ariaLabelledby="why-services-heading"
      variant="elevated"
    >
      <SectionHeading
        id="why-services-heading"
        eyebrow={whyChoose.eyebrow}
        title={whyChoose.title}
        description={whyChoose.description}
        align="center"
        className="mx-auto"
      />

      <AnimateStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
        {whyChoose.items.map((item) => {
          const Icon = iconMap[item.icon] ?? BadgeCheck;
          return (
            <AnimateItem key={item.title}>
              <Card className="group h-full">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-glass-border bg-glass-elevated transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-accent/30 group-hover:bg-accent/10">
                  <Icon
                    className="h-5 w-5 text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </div>
                <h3 className="font-display text-lg text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/65">
                  {item.description}
                </p>
              </Card>
            </AnimateItem>
          );
        })}
      </AnimateStagger>
    </Section>
  );
}
