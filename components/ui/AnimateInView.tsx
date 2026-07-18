"use client";

import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import { defaultViewport, premiumEase } from "@/lib/animations";
import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface AnimateInViewProps {
  children: ReactNode;
  className?: string;
  /** Kept for API compatibility — unused; opacity is never gated. */
  variants?: unknown;
  delay?: number;
  debugLabel?: string;
}

/**
 * Scroll reveal that NEVER gates content behind opacity:0.
 * iOS Safari (and some mobile viewports) can fail to complete Framer Motion
 * whileInView / stagger variant propagation, which previously left section
 * bodies invisible while headings (outside these wrappers) stayed visible.
 */
export function AnimateInView({
  children,
  className,
  delay = 0,
}: AnimateInViewProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={defaultViewport}
      transition={{ duration: 0.55, ease: premiumEase, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimateStaggerProps {
  children: ReactNode;
  className?: string;
  debugLabel?: string;
}

/** Layout wrapper only — children animate independently so stagger can't strand opacity. */
export function AnimateStagger({ children, className }: AnimateStaggerProps) {
  return <div className={className}>{children}</div>;
}

export function AnimateItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  debugLabel?: string;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={defaultViewport}
      transition={{ duration: 0.55, ease: premiumEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
