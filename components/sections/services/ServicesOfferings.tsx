"use client";

import { AnimateInView } from "@/components/ui/AnimateInView";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { premiumEase } from "@/lib/animations";
import { SERVICES_PAGE } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  CloudRain,
  Home,
  LayoutGrid,
  Layers,
  ScanLine,
  Shield,
  Siren,
  Square,
  Timer,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

const { offerings } = SERVICES_PAGE;

const iconMap: Record<string, LucideIcon> = {
  home: Home,
  wrench: Wrench,
  layers: Layers,
  layout: LayoutGrid,
  square: Square,
  building: Building2,
  scan: ScanLine,
  "cloud-rain": CloudRain,
  siren: Siren,
  wind: Wind,
};

export function ServicesOfferings() {
  const [openId, setOpenId] = useState<string | null>(null);
  const baseId = useId();

  const toggleService = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <Section
      id={offerings.id}
      ariaLabelledby="offerings-heading"
      variant="elevated"
    >
      <SectionHeading
        id="offerings-heading"
        eyebrow={offerings.eyebrow}
        title={offerings.title}
        description={offerings.description}
        align="center"
        className="mx-auto max-w-3xl"
      />

      <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
        {offerings.items.map((service, index) => {
          const Icon = iconMap[service.icon] ?? Home;
          const imageFirst = index % 2 === 0;
          const isOpen = openId === service.id;
          const panelId = `${baseId}-panel-${service.id}`;
          const triggerId = `${baseId}-trigger-${service.id}`;

          return (
            <AnimateInView key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-[var(--header-height,5rem)]"
              >
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-16">
                  <div className={imageFirst ? "lg:order-1" : "lg:order-2"}>
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className="group relative block aspect-[16/11] w-full overflow-hidden rounded-3xl border border-glass-border shadow-glass-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-[center_30%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                        aria-hidden
                      />
                      <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-glass-border bg-black/50 backdrop-blur-md">
                        <Icon
                          className="h-5 w-5 text-accent"
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      </div>
                    </button>
                  </div>

                  <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                      Roofing Service
                    </p>
                    <h3 className="mt-3 font-display text-2xl text-white sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                      {service.summary}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Button
                        id={triggerId}
                        type="button"
                        size="md"
                        className="group"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleService(service.id)}
                      >
                        {isOpen ? "Hide Details" : "View Details"}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            isOpen && "rotate-180",
                          )}
                          aria-hidden
                        />
                      </Button>
                      <ButtonLink
                        href="/#quote"
                        variant="secondary"
                        size="md"
                        className="group"
                      >
                        Free Estimate
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1"
                          aria-hidden
                        />
                      </ButtonLink>
                    </div>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: premiumEase }}
                    >
                      <motion.div
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 12, opacity: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.05,
                          ease: premiumEase,
                        }}
                        className="mt-8 rounded-3xl border border-glass-border bg-glass/50 p-6 shadow-glass backdrop-blur-xl sm:p-8 lg:mt-10 lg:p-10"
                      >
                        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                          <div className="space-y-8 lg:col-span-7">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                Overview
                              </p>
                              <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                                {service.description}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                When to Consider This
                              </p>
                              <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                                {service.whenNeeded}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                Key Benefits
                              </p>
                              <ul className="mt-4 space-y-3">
                                {service.benefits.map((benefit) => (
                                  <li key={benefit} className="flex gap-3">
                                    <Check
                                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                                      strokeWidth={1.75}
                                      aria-hidden
                                    />
                                    <span className="text-sm leading-relaxed text-white/70">
                                      {benefit}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {service.faqs && service.faqs.length > 0 && (
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                  Common Questions
                                </p>
                                <div className="mt-4 space-y-3">
                                  {service.faqs.map((faq) => (
                                    <div
                                      key={faq.question}
                                      className="rounded-2xl border border-glass-border bg-black/20 p-4"
                                    >
                                      <p className="text-sm font-medium text-white">
                                        {faq.question}
                                      </p>
                                      <p className="mt-2 text-sm leading-relaxed text-white/55">
                                        {faq.answer}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="space-y-5 lg:col-span-5">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                Materials & Systems
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {service.materialTags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-glass-border bg-glass-elevated px-3 py-1.5 text-xs font-medium text-white/70"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                              <div className="rounded-2xl border border-glass-border bg-black/25 p-4">
                                <div className="flex items-center gap-2 text-accent">
                                  <Timer className="h-4 w-4" aria-hidden />
                                  <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                                    Expected Lifespan
                                  </p>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-white/70">
                                  {service.lifespan}
                                </p>
                              </div>
                              <div className="rounded-2xl border border-glass-border bg-black/25 p-4">
                                <div className="flex items-center gap-2 text-accent">
                                  <Shield className="h-4 w-4" aria-hidden />
                                  <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                                    Warranty Information
                                  </p>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-white/70">
                                  {service.warranty}
                                </p>
                              </div>
                            </div>

                            <div className="rounded-2xl border border-glass-border bg-black/25 p-4">
                              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                                Ideal For
                              </p>
                              <p className="mt-2 font-display text-lg text-white">
                                {service.idealFor === "Both"
                                  ? "Residential & Commercial"
                                  : service.idealFor}
                              </p>
                              <p className="mt-2 text-sm leading-relaxed text-white/50">
                                {service.trustNote}
                              </p>
                            </div>

                            <div className="flex flex-col gap-3 pt-1">
                              <ButtonLink
                                href="/#quote"
                                size="md"
                                className="group w-full sm:w-fit"
                              >
                                Schedule a Free Inspection
                                <ArrowRight
                                  className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1"
                                  aria-hidden
                                />
                              </ButtonLink>
                              <ButtonLink
                                href={service.href}
                                variant="ghost"
                                size="sm"
                                className="w-fit !px-0 hover:!bg-transparent"
                              >
                                Open full service page
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                              </ButtonLink>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </AnimateInView>
          );
        })}
      </div>
    </Section>
  );
}
