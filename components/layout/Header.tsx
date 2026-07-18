"use client";

import { ButtonLink } from "@/components/ui/Button";
import { useCoarsePointer } from "@/hooks/useCoarsePointer";
import { CTAS, COMPANY, NAV_LINKS } from "@/lib/site-config";
import { getHashFromHref, getScrollOffset } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { Menu, Mountain, Phone, X } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

function getHash(href: string) {
  return getHashFromHref(href);
}

export function Header() {
  const pathname = usePathname();
  const isCoarse = useCoarsePointer();
  const headerRef = useRef<HTMLElement>(null);
  const navBarRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  const navScale = useTransform(scrollY, [0, 120], [1, 0.975]);
  const navGlowOpacity = useTransform(scrollY, [0, 120], [0, 0.05]);

  useEffect(() => {
    const navBar = navBarRef.current;
    if (!navBar) return;

    const updateHeaderHeight = () => {
      // Measure the sticky bar only — not the mobile drawer
      const height = navBar.getBoundingClientRect().height;
      const topOffset = navBar.getBoundingClientRect().top;
      const totalOccupied = Math.max(height + Math.max(topOffset, 0), height);
      document.documentElement.style.setProperty(
        "--header-height",
        `${Math.ceil(totalOccupied)}px`,
      );
    };

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(navBar);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, [isScrolled]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  useEffect(() => {
    if (!isMobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_LINKS.map((link) => getHash(link.href)?.slice(1))
      .filter(Boolean) as string[];

    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash && sectionIds.includes(hash.slice(1))) {
        setActiveSection(hash);
      }
    };

    const onHashChange = () => {
      syncFromHash();
    };

    // Defer initial sync so we don't setState synchronously inside the effect body.
    const frameId = window.requestAnimationFrame(syncFromHash);

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) {
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        // Pixel-only rootMargin — percentage values break IntersectionObserver on iOS.
        rootMargin: `-${getScrollOffset()}px 0px -${Math.round(window.innerHeight * 0.45)}px 0px`,
        threshold: [0, 0.15, 0.35, 0.55],
      },
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname, isScrolled]);

  const isLinkActive = (href: string) => {
    const hash = getHash(href);
    return pathname === "/" && Boolean(hash) && activeSection === hash;
  };

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <motion.div
        ref={navBarRef}
        data-nav-bar
        // Scale transforms break iOS Safari hit-testing on the hamburger button.
        style={isCoarse ? undefined : { scale: navScale }}
        className={cn(
          "relative mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-8",
          isScrolled
            ? "mx-3 mt-3 max-w-[calc(80rem-1.5rem)] rounded-2xl border border-glass-border/80 bg-charcoal-950/85 px-4 py-2.5 shadow-glass-lg backdrop-blur-2xl sm:mx-4 sm:mt-4 sm:px-6 lg:mx-8"
            : "border-b border-glass-border/40 bg-black/30 py-3 shadow-glass backdrop-blur-2xl sm:py-3.5",
        )}
      >
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950 sm:gap-3"
          aria-label={`${COMPANY.name} home`}
          onClick={() => setIsMobileOpen(false)}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-glass-border bg-glass shadow-glass transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/20 group-hover:bg-glass-hover sm:h-10 sm:w-10">
            <Mountain
              className="h-4 w-4 text-accent sm:h-5 sm:w-5"
              strokeWidth={1.5}
            />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-sm font-semibold tracking-wide">
              {COMPANY.name}
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/40 sm:block">
              Denver, Colorado
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-6 xl:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "group relative py-1 text-sm transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950",
                  active ? "text-white" : "text-white/60 hover:text-white",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    active ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex xl:gap-4">
          <a
            href={COMPANY.phoneHref}
            className="hidden items-center gap-2 text-sm text-white/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950 xl:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {COMPANY.phone}
          </a>
          <ButtonLink href={CTAS.primary.href} size="sm">
            {CTAS.primary.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="relative z-10 flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-glass-border bg-glass text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/20 hover:bg-glass-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950 lg:hidden"
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMobileOpen((open) => !open)}
        >
          {isMobileOpen ? (
            <X className="h-5 w-5" aria-hidden />
          ) : (
            <Menu className="h-5 w-5" aria-hidden />
          )}
        </button>

        <motion.span
          aria-hidden
          style={{ opacity: navGlowOpacity }}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-white/[0.03]"
        />
      </motion.div>

      {/* Plain DOM drawer — AnimatePresence/motion can fail to paint on iOS Safari. */}
      {isMobileOpen && (
        <div
          id="mobile-navigation"
          className="relative z-50 mx-3 mt-2 max-h-[calc(100dvh-var(--header-height)-1rem)] overflow-y-auto rounded-2xl border border-glass-border bg-charcoal-950/95 p-6 shadow-glass-lg backdrop-blur-2xl sm:mx-4 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "rounded-xl px-3 py-3 text-base transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active
                      ? "bg-white/[0.04] text-white"
                      : "text-white/70 hover:bg-white/[0.03] hover:text-white",
                  )}
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={COMPANY.phoneHref}
              className="mt-2 flex items-center gap-2 rounded-xl border-t border-white/10 px-3 pt-4 text-white transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {COMPANY.phone}
            </a>
            <ButtonLink
              href={CTAS.primary.href}
              className="mt-3 w-full"
              onClick={() => setIsMobileOpen(false)}
            >
              {CTAS.primary.label}
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
