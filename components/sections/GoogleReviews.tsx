"use client";

import { AnimateItem, AnimateStagger } from "@/components/ui/AnimateInView";
import { Card } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY, REVIEWS_SECTION } from "@/lib/site-config";
import { Star } from "lucide-react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "text-white/20"}`}
          strokeWidth={1.5}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function GoogleReviews() {
  return (
    <Section id={REVIEWS_SECTION.id} ariaLabelledby="reviews-heading">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          id="reviews-heading"
          eyebrow={REVIEWS_SECTION.eyebrow}
          title={REVIEWS_SECTION.title}
          description={REVIEWS_SECTION.description}
        />
        <div className="shrink-0 rounded-2xl border border-glass-border bg-glass px-6 py-4 text-center backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/15 hover:shadow-glass">
          <p className="font-display text-4xl font-semibold text-white">
            {REVIEWS_SECTION.aggregateRating}
          </p>
          <div className="mt-1 flex justify-center">
            <StarRating rating={5} />
          </div>
          <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/40">
            {REVIEWS_SECTION.totalReviews} Google Reviews
          </p>
        </div>
      </div>

      <AnimateStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {REVIEWS_SECTION.items.map((review) => (
          <AnimateItem key={review.id}>
            <Card className="flex h-full flex-col">
              <StarRating rating={review.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/65">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <footer className="mt-6 border-t border-glass-border pt-4">
                <cite className="not-italic">
                  <p className="font-medium text-white">{review.name}</p>
                  <p className="mt-1 text-xs text-white/40">
                    {review.location} · {review.date}
                  </p>
                </cite>
              </footer>
            </Card>
          </AnimateItem>
        ))}
      </AnimateStagger>

      <div className="mt-10 text-center">
        <a
          href={COMPANY.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-white/50 underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
        >
          Read all reviews on Google
        </a>
      </div>
    </Section>
  );
}
