"use client";

import { AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_PAGE } from "@/lib/site-config";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";

const { featuredProjects } = SERVICES_PAGE;

export function FeaturedProjects() {
  return (
    <Section
      id={featuredProjects.id}
      ariaLabelledby="featured-projects-heading"
      variant="elevated"
    >
      <SectionHeading
        id="featured-projects-heading"
        eyebrow={featuredProjects.eyebrow}
        title={featuredProjects.title}
        description={featuredProjects.description}
        align="center"
        className="mx-auto"
      />

      <AnimateStagger className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {featuredProjects.items.map((project, index) => (
          <AnimateItem
            key={project.id}
            className={
              index === 2
                ? "md:col-span-2 md:mx-auto md:max-w-lg lg:col-span-1 lg:mx-0 lg:max-w-none"
                : undefined
            }
          >
            <Card className="group flex h-full flex-col !p-0">
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-[center_30%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                  aria-hidden
                />
              </div>

              <div className="flex flex-1 flex-col p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/40">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
                  {project.location}
                </div>
                <h3 className="mt-3 font-display text-xl text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {project.roofType}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/65">
                  {project.summary}
                </p>
                <ButtonLink
                  href={project.href}
                  variant="secondary"
                  size="sm"
                  className="mt-6 w-fit"
                >
                  View Case Study
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1"
                    aria-hidden
                  />
                </ButtonLink>
              </div>
            </Card>
          </AnimateItem>
        ))}
      </AnimateStagger>
    </Section>
  );
}
