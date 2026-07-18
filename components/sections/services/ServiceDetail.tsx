"use client";

import {
  AnimateInView,
  AnimateItem,
  AnimateStagger,
} from "@/components/ui/AnimateInView";
import { Badge } from "@/components/ui/Badge";
import { MagneticButtonLink } from "@/components/ui/MagneticButtonLink";
import { Section } from "@/components/ui/Section";
import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import type { ServiceOffering } from "@/types";
import { ArrowRight, Check, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/lib/site-config";

interface ServiceDetailProps {
  service: ServiceOffering;
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <main id="main-content">
      <section className="relative overflow-hidden border-b border-glass-border bg-black pt-[calc(var(--header-height,5rem)+2.5rem)]">
        <div className="container-luxury grid items-center gap-10 pb-16 pt-6 lg:grid-cols-2 lg:gap-14 lg:pb-20 lg:pt-10">
          <AnimateInView>
            <Badge variant="accent" className="mb-5">
              Premium Roofing Service
            </Badge>
            <h1 className="font-display text-display-md text-white">
              {service.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              {service.summary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticButtonLink
                href="/#quote"
                glow
                magnetic={!prefersReducedMotion}
              >
                Get a Free Estimate
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
                  aria-hidden
                />
              </MagneticButtonLink>
              <MagneticButtonLink
                href={COMPANY.phoneHref}
                variant="secondary"
                magnetic={!prefersReducedMotion}
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call Now
              </MagneticButtonLink>
            </div>
            <p className="mt-6 text-sm text-white/40">
              <Link
                href="/services"
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                ← All services
              </Link>
            </p>
          </AnimateInView>

          <AnimateInView delay={0.08}>
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-glass-border shadow-glass-lg">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_30%]"
              />
            </div>
          </AnimateInView>
        </div>
      </section>

      <Section id="overview" ariaLabelledby="overview-heading">
        <div className="mx-auto max-w-3xl">
          <h2
            id="overview-heading"
            className="font-display text-display-sm text-white"
          >
            What this service includes
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">
            {service.description}
          </p>

          <div className="mt-10 rounded-3xl border border-glass-border bg-glass p-6 shadow-glass backdrop-blur-xl sm:p-8">
            <h3 className="font-display text-xl text-white">
              When homeowners choose this service
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              {service.whenNeeded}
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="benefits"
        ariaLabelledby="benefits-heading"
        variant="elevated"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="benefits-heading"
            className="font-display text-display-sm text-white"
          >
            Long-term benefits
          </h2>
          <AnimateStagger className="mt-8 space-y-4">
            {service.benefits.map((benefit) => (
              <AnimateItem key={benefit}>
                <div className="flex gap-3 rounded-2xl border border-glass-border bg-glass/50 p-4">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                    {benefit}
                  </p>
                </div>
              </AnimateItem>
            ))}
          </AnimateStagger>

          <div className="mt-10 space-y-4 border-t border-glass-border pt-8">
            <p className="text-sm leading-relaxed text-white/55 sm:text-base">
              <span className="font-medium text-white/75">
                Materials & techniques:{" "}
              </span>
              {service.materials}
            </p>
            <ul className="space-y-2">
              {service.performance.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-white/50 sm:text-base"
                >
                  · {item}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-white/60 sm:text-base">
              {service.trustNote}
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <MagneticButtonLink
              href="/#quote"
              glow
              magnetic={!prefersReducedMotion}
            >
              Schedule Free Inspection
              <ArrowRight className="h-4 w-4" aria-hidden />
            </MagneticButtonLink>
            <MagneticButtonLink
              href="/services"
              variant="secondary"
              magnetic={!prefersReducedMotion}
            >
              View All Services
            </MagneticButtonLink>
          </div>
        </div>
      </Section>
    </main>
  );
}
