"use client";

import { AnimateInView } from "@/components/ui/AnimateInView";
import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_PAGE } from "@/lib/site-config";

const { faq } = SERVICES_PAGE;

export function ServicesFAQ() {
  return (
    <Section id={faq.id} ariaLabelledby="services-faq-heading">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          id="services-faq-heading"
          eyebrow={faq.eyebrow}
          title={faq.title}
          description={faq.description}
          align="center"
          className="mx-auto"
        />

        <AnimateInView className="mt-12 lg:mt-16">
          <Accordion items={[...faq.items]} />
        </AnimateInView>
      </div>
    </Section>
  );
}
