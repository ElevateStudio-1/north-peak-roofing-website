type SmoothScrollOptions = {
  offset?: number;
  duration?: number;
  immediate?: boolean;
};

type SmoothScrollFn = (
  target: string | number | HTMLElement,
  options?: SmoothScrollOptions,
) => void;

let smoothScrollTo: SmoothScrollFn | null = null;

export function registerSmoothScroller(fn: SmoothScrollFn | null) {
  smoothScrollTo = fn;
}

export function getHeaderHeight(): number {
  if (typeof window === "undefined") return 80;

  const fromVar = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--header-height",
    ),
  );

  if (Number.isFinite(fromVar) && fromVar > 0) {
    return fromVar;
  }

  const navBar = document.querySelector<HTMLElement>("[data-nav-bar]");
  const measured = navBar?.getBoundingClientRect();
  if (measured && measured.height > 0) {
    return Math.ceil(measured.height + Math.max(measured.top, 0));
  }

  const header = document.querySelector("header");
  const headerHeight = header?.getBoundingClientRect().height;
  return headerHeight && headerHeight > 0 ? Math.ceil(headerHeight) : 80;
}

/** Distance below the sticky navbar — uses the measured navbar occupancy only. */
export function getScrollOffset(): number {
  return getHeaderHeight();
}

/** Normalize `#id`, `/#id`, or absolute same-origin `/#id` → `#id`. */
export function parseNavHash(href: string): string | null {
  if (!href || href === "#") return null;

  if (href.startsWith("#")) {
    return href.length > 1 ? href : null;
  }

  try {
    const base =
      typeof window !== "undefined"
        ? window.location.origin
        : "http://localhost";
    const url = new URL(href, base);

    if (
      typeof window !== "undefined" &&
      url.origin !== window.location.origin
    ) {
      return null;
    }

    if (url.pathname !== "/" || !url.hash || url.hash === "#") {
      return null;
    }

    return url.hash;
  } catch {
    return null;
  }
}

/** Alias for nav active-state helpers. */
export const getHashFromHref = parseNavHash;

/**
 * Resolve a nav hash to the element that should sit just below the sticky header.
 * Prefers the section heading block (eyebrow + title) so we never land in
 * section padding / empty space above the heading.
 */
export function resolveScrollTarget(hash: string): HTMLElement | null {
  if (!hash.startsWith("#") || hash.length < 2) return null;

  const rawId = hash.slice(1);
  const headingId = rawId.endsWith("-heading") ? rawId : `${rawId}-heading`;
  const heading = document.getElementById(headingId);

  if (heading) {
    // SectionHeading wraps eyebrow + h2 — scroll to that block
    if (heading.parentElement instanceof HTMLElement) {
      return heading.parentElement;
    }
    return heading;
  }

  return (
    document.getElementById(rawId) ??
    (document.querySelector(hash) as HTMLElement | null)
  );
}

export function scrollToHash(
  hash: string,
  options?: { immediate?: boolean; duration?: number },
) {
  const target = resolveScrollTarget(hash);
  if (!target) return;

  // Re-measure immediately before scrolling for accurate sticky offset
  const navBar = document.querySelector<HTMLElement>("[data-nav-bar]");
  if (navBar) {
    const rect = navBar.getBoundingClientRect();
    const occupied = Math.ceil(rect.height + Math.max(rect.top, 0));
    document.documentElement.style.setProperty(
      "--header-height",
      `${occupied}px`,
    );
  }

  const offset = -getScrollOffset();
  const immediate = options?.immediate ?? false;
  const duration = options?.duration ?? 1.15;

  if (smoothScrollTo) {
    smoothScrollTo(target, { offset, duration, immediate });
    return;
  }

  const top =
    target.getBoundingClientRect().top + window.scrollY - getScrollOffset();

  window.scrollTo({
    top,
    behavior: immediate ? "auto" : "smooth",
  });
}

export function scrollToTop(options?: {
  immediate?: boolean;
  duration?: number;
}) {
  const immediate = options?.immediate ?? false;
  const duration = options?.duration ?? 1.15;

  if (smoothScrollTo) {
    smoothScrollTo(0, { duration, immediate });
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: immediate ? "auto" : "smooth",
  });
}
