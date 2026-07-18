"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  useAnimation,
  useInView,
  type UseInViewOptions,
} from "framer-motion";

interface UseInViewAnimationOptions extends UseInViewOptions {
  triggerOnce?: boolean;
}

export function useInViewAnimation(options?: UseInViewAnimationOptions) {
  const ref = useRef<HTMLElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, {
    once: options?.triggerOnce ?? true,
    margin: options?.margin ?? "-100px",
    amount: options?.amount ?? 0.2,
  });

  useEffect(() => {
    if (isInView) {
      void controls.start("visible");
    }
  }, [controls, isInView]);

  return { ref, controls, isInView };
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      mediaQuery.addEventListener("change", onStoreChange);
      return () => mediaQuery.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
