"use client";

import { AnimateInView } from "@/components/ui/AnimateInView";
import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ_SECTION } from "@/lib/site-config";

export function FAQ() {
  return (
    <Section
      id={FAQ_SECTION.id}
      ariaLabelledby="faq-heading"
      variant="elevated"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          id="faq-heading"
          eyebrow={FAQ_SECTION.eyebrow}
          title={FAQ_SECTION.title}
          description={FAQ_SECTION.description}
          align="center"
          className="mx-auto"
        />

        <AnimateInView className="mt-12 lg:mt-16">
          <Accordion items={[...FAQ_SECTION.items]} />
        </AnimateInView>
      </div>
    </Section>
  );
}
