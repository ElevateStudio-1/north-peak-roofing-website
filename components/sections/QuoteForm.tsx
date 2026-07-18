"use client";

import { AnimateInView } from "@/components/ui/AnimateInView";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY, CONTACT_SECTION } from "@/lib/site-config";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(5, "Please enter your property address"),
  serviceType: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

const fieldClassName =
  "w-full rounded-xl border border-glass-border bg-black/40 px-4 py-3 text-white outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] placeholder:text-white/30 hover:border-white/20 focus:border-accent/50 focus:ring-2 focus:ring-accent/20";

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
  };

  return (
    <Section id={CONTACT_SECTION.id} ariaLabelledby="quote-heading">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <SectionHeading
            id="quote-heading"
            eyebrow={CONTACT_SECTION.eyebrow}
            title={CONTACT_SECTION.title}
            description={CONTACT_SECTION.description}
          />

          <ul className="mt-10 space-y-5">
            <li className="flex gap-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/40">
                  Phone
                </p>
                <a
                  href={COMPANY.phoneHref}
                  className="mt-1 block text-white transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                >
                  {COMPANY.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/40">
                  Email
                </p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-1 block text-white transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                >
                  {COMPANY.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/40">
                  Office
                </p>
                <p className="mt-1 text-white/70">{COMPANY.address.full}</p>
                <p className="mt-1 text-sm text-white/45">
                  {COMPANY.serviceArea}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/40">
                  Hours
                </p>
                <p className="mt-1 text-white/70">{COMPANY.hours}</p>
              </div>
            </li>
          </ul>
        </div>

        <AnimateInView className="lg:col-span-3">
          <GlassPanel variant="elevated" className="p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <p className="font-display text-2xl text-white">
                  Request Received
                </p>
                <p className="mx-auto mt-4 max-w-md text-white/60">
                  {CONTACT_SECTION.successMessage}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-white/50"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      className={fieldClassName}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-accent-light" role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-white/50"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      className={fieldClassName}
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-accent-light" role="alert">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-white/50"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className={fieldClassName}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-accent-light" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="address"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-white/50"
                  >
                    Property Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    autoComplete="street-address"
                    className={fieldClassName}
                    {...register("address")}
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-accent-light" role="alert">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="serviceType"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-white/50"
                  >
                    Service Needed
                  </label>
                  <select
                    id="serviceType"
                    defaultValue=""
                    className={fieldClassName}
                    {...register("serviceType")}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {CONTACT_SECTION.serviceOptions.map((option) => (
                      <option key={option} value={option} className="bg-charcoal-900">
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1.5 text-xs text-accent-light" role="alert">
                      {errors.serviceType.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-white/50"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={`${fieldClassName} resize-none`}
                    {...register("message")}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  {isSubmitting ? "Submitting..." : "Request Free Estimate"}
                </Button>
              </form>
            )}
          </GlassPanel>
        </AnimateInView>
      </div>
    </Section>
  );
}
