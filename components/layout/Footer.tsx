import { ButtonLink } from "@/components/ui/Button";
import {
  COMPANY,
  CTAS,
  FOOTER_LINKS,
  FOOTER_SECTION,
} from "@/lib/site-config";
import { Mountain, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-glass-border bg-charcoal-950">
      <div className="border-b border-glass-border bg-gradient-to-r from-accent/10 via-transparent to-accent/5">
        <div className="container-luxury flex flex-col items-center justify-between gap-6 py-12 sm:flex-row lg:py-14">
          <div>
            <p className="font-display text-2xl text-white sm:text-3xl">
              Ready to protect your home?
            </p>
            <p className="mt-2 text-sm text-white/50">
              {FOOTER_SECTION.tagline}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={CTAS.primary.href} size="lg">
              {CTAS.primary.label}
            </ButtonLink>
            <ButtonLink href={COMPANY.phoneHref} variant="secondary" size="lg">
              <Phone className="h-4 w-4" aria-hidden />
              {COMPANY.phone}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="container-luxury py-14 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="group flex items-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
              aria-label={`${COMPANY.name} home`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-glass-border bg-glass transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/20 group-hover:bg-glass-hover">
                <Mountain className="h-5 w-5 text-accent" strokeWidth={1.5} />
              </span>
              <span className="font-display text-lg font-semibold transition-opacity duration-300 group-hover:opacity-90">
                {COMPANY.name}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
              {COMPANY.description}
            </p>
            <div className="mt-6 flex gap-3">
              {[
                {
                  href: COMPANY.social.instagram,
                  label: "Instagram",
                  abbr: "IG",
                },
                {
                  href: COMPANY.social.facebook,
                  label: "Facebook",
                  abbr: "FB",
                },
                {
                  href: COMPANY.social.linkedin,
                  label: "LinkedIn",
                  abbr: "IN",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-glass-border text-[10px] font-semibold text-white/50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:border-white/20 hover:bg-glass-hover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                >
                  {social.abbr}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Quick Links
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") && !link.href.includes("#") ? (
                    <Link
                      href={link.href}
                      className="text-sm text-white/55 underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-white/55 underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/55">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li>{COMPANY.address.full}</li>
              <li>{COMPANY.serviceArea}</li>
              <li>{COMPANY.hours}</li>
            </ul>
            <p className="mt-5 text-xs text-white/30">{COMPANY.license}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-glass-border pt-8 text-xs text-white/30 sm:flex-row">
          <p>
            © {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <p>{FOOTER_SECTION.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
