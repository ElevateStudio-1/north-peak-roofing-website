"use client";

import { ButtonLink } from "@/components/ui/Button";
import { CTAS, COMPANY, NAV_LINKS } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Phone, X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  isLinkActive: (href: string) => boolean;
  menuId: string;
}

/**
 * Full-screen mobile menu. Visibility is driven only by the `open` prop from
 * the parent — no local mount/animation state machines that can race React's
 * commit phase or leave the panel stuck at opacity:0.
 */
export function MobileMenu({
  open,
  onClose,
  isLinkActive,
  menuId,
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // SSR + closed: render nothing. Portal only after open is true (client).
  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] lg:hidden"
      data-mobile-menu
    >
      <button
        type="button"
        aria-label="Close menu"
        className="mobile-menu-backdrop absolute inset-0 bg-black/70"
        onClick={onClose}
      />

      <div
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="mobile-menu-panel absolute inset-0 flex flex-col bg-charcoal-950/98 shadow-glass-lg backdrop-blur-2xl"
      >
        <div className="flex items-center justify-between border-b border-glass-border px-4 py-3 sm:px-6">
          <p className="font-display text-sm font-semibold tracking-wide text-white">
            Menu
          </p>
          <button
            type="button"
            className="flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-glass-border bg-glass text-white transition-colors duration-300 hover:border-white/20 hover:bg-glass-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X className="pointer-events-none h-5 w-5" aria-hidden />
          </button>
        </div>

        <nav
          className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "rounded-xl px-4 py-3.5 text-lg transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "bg-white/[0.04] text-white"
                    : "text-white/70 hover:bg-white/[0.03] hover:text-white",
                )}
                onClick={onClose}
              >
                {link.label}
              </a>
            );
          })}

          <a
            href={COMPANY.phoneHref}
            className="mt-4 flex touch-manipulation items-center gap-2 rounded-xl border-t border-white/10 px-4 pt-5 text-white transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {COMPANY.phone}
          </a>

          <ButtonLink
            href={CTAS.primary.href}
            className="mt-4 w-full touch-manipulation"
            onClick={onClose}
          >
            {CTAS.primary.label}
          </ButtonLink>
        </nav>
      </div>
    </div>,
    document.body,
  );
}
