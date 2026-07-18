"use client";

import { usePrefersReducedMotion } from "@/hooks/useInViewAnimation";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface ScrollIndicatorProps {
  targetId?: string;
  label?: string;
}

export function ScrollIndicator({
  targetId = "#trusted",
  label = "Scroll to explore",
}: ScrollIndicatorProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <a
      href={targetId}
      aria-label={label}
      className="group flex flex-col items-center gap-2.5 text-white/45 transition-colors duration-500 hover:text-white/75"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
        {label}
      </span>

      <div className="relative flex flex-col items-center">
        <span
          className="mb-1 block h-6 w-px bg-gradient-to-b from-white/0 via-white/30 to-white/0"
          aria-hidden
        />

        {prefersReducedMotion ? (
          <ChevronDown
            className="h-5 w-5 transition-transform duration-500 group-hover:translate-y-0.5"
            strokeWidth={1.5}
            aria-hidden
          />
        ) : (
          <motion.div
            initial={false}
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: [0.45, 0, 0.55, 1],
            }}
          >
            <ChevronDown
              className="h-5 w-5 transition-transform duration-500 group-hover:translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden
            />
          </motion.div>
        )}
      </div>
    </a>
  );
}
