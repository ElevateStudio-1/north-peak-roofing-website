"use client";

import { dispatchHashChange, isCoarsePointerDevice } from "@/lib/device";
import {
  parseNavHash,
  registerSmoothScroller,
  resolveScrollTarget,
  scrollToHash,
  scrollToTop,
} from "@/lib/scroll";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";

interface SmoothScrollProps {
  children: ReactNode;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const router = useRouter();
  const lenisRef = useRef<Lenis | null>(null);
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const reducedMotion = prefersReducedMotion();
    // Lenis on iOS Safari breaks touch taps, native scroll metrics, and
    // IntersectionObserver-driven whileInView — leaving sections at opacity 0.
    const useLenis = !reducedMotion && !isCoarsePointerDevice();
    let lenis: Lenis | null = null;
    let frameId = 0;

    if (useLenis) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
        touchMultiplier: 1.35,
        wheelMultiplier: 0.95,
      });

      lenisRef.current = lenis;

      registerSmoothScroller((target, options) => {
        lenis?.scrollTo(target, {
          offset: options?.offset ?? 0,
          duration: options?.immediate ? 0 : (options?.duration ?? 1.15),
          immediate: options?.immediate,
        });
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        frameId = requestAnimationFrame(raf);
      };
      frameId = requestAnimationFrame(raf);
    } else {
      registerSmoothScroller(null);
    }

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest(
        "a[href]",
      ) as HTMLAnchorElement | null;

      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href) return;

      const currentPath = pathnameRef.current;

      // Logo / home: smooth scroll to top when already on homepage
      if (
        (href === "/" || href === "") &&
        (currentPath === "/" || currentPath === "")
      ) {
        event.preventDefault();
        window.history.pushState(null, "", "/");
        scrollToTop({ immediate: reducedMotion });
        return;
      }

      const hash = parseNavHash(href);
      if (!hash) return;

      // Homepage section links from any page
      event.preventDefault();

      if (currentPath === "/" || currentPath === "") {
        if (resolveScrollTarget(hash)) {
          window.history.pushState(null, "", hash);
          scrollToHash(hash, { immediate: reducedMotion || !useLenis });
          dispatchHashChange();
        }
        return;
      }

      // Persist target so the homepage can scroll after client navigation
      try {
        sessionStorage.setItem("npr-scroll-to", hash);
      } catch {
        // ignore storage failures
      }
      router.push("/" + hash);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(frameId);
      registerSmoothScroller(null);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [router]);

  // After arriving on the homepage with a hash, scroll to the section
  useEffect(() => {
    if (pathname !== "/") return;

    let pendingHash: string | null = null;
    try {
      pendingHash = sessionStorage.getItem("npr-scroll-to");
      if (pendingHash) {
        sessionStorage.removeItem("npr-scroll-to");
        window.history.replaceState(null, "", pendingHash);
      }
    } catch {
      // ignore storage failures
    }

    const hash = pendingHash || window.location.hash;
    if (!hash || hash === "#") return;

    let cancelled = false;
    let attempts = 0;

    const tryScroll = () => {
      if (cancelled) return;

      if (!resolveScrollTarget(hash)) {
        attempts += 1;
        if (attempts < 16) {
          window.setTimeout(tryScroll, 50);
        }
        return;
      }

      // Allow header height CSS var to settle after route paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (cancelled) return;
          scrollToHash(hash, {
            immediate: prefersReducedMotion() || isCoarsePointerDevice(),
          });
          dispatchHashChange();
        });
      });
    };

    const timeoutId = window.setTimeout(tryScroll, 40);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [pathname]);

  // In-page hash changes (browser back/forward)
  useEffect(() => {
    if (pathname !== "/") return;

    const onHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === "#") return;
      scrollToHash(hash, { immediate: prefersReducedMotion() });
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [pathname]);

  return <>{children}</>;
}
