"use client";

import { premiumEase } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className={cn("space-y-3.5 sm:space-y-4", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={item.question}
            className={cn(
              "group/item relative overflow-hidden rounded-2xl backdrop-blur-xl",
              "border bg-glass/50 shadow-glass",
              "ring-1 ring-inset ring-white/[0.04]",
              "transition-[border-color,box-shadow,background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isOpen
                ? "border-white/20 bg-glass/70 shadow-glass-lg"
                : "border-white/[0.1] hover:border-white/18 hover:bg-glass/65 hover:shadow-glass-lg",
            )}
          >
            {/* Soft accent wash when open */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/[0.07] via-transparent to-transparent transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen ? "opacity-100" : "opacity-0 group-hover/item:opacity-60",
              )}
              aria-hidden
            />

            <button
              type="button"
              id={triggerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className={cn(
                "relative z-[1] flex w-full items-start justify-between gap-5 px-5 py-5 text-left sm:gap-6 sm:px-6 sm:py-6",
                "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/70",
              )}
            >
              <span
                className={cn(
                  "font-display text-base leading-snug tracking-tight transition-colors duration-300 sm:text-lg",
                  isOpen ? "text-white" : "text-white/90 group-hover/item:text-white",
                )}
              >
                {item.question}
              </span>

              <span
                className={cn(
                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                  "transition-[transform,border-color,background-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen
                    ? "border-accent/40 bg-accent/15 text-accent shadow-[0_0_20px_rgba(139,21,56,0.2)]"
                    : "border-white/10 bg-white/[0.04] text-white/50 group-hover/item:border-white/20 group-hover/item:bg-white/[0.07] group-hover/item:text-white/75",
                )}
              >
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen && "rotate-180",
                  )}
                  strokeWidth={1.75}
                  aria-hidden
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="relative z-[1] overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    height: { duration: 0.4, ease: premiumEase },
                    opacity: { duration: 0.3, ease: premiumEase },
                  }}
                >
                  <motion.div
                    initial={{ y: -6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -4, opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.04, ease: premiumEase }}
                    className="border-t border-white/[0.08] px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5"
                  >
                    <p className="max-w-2xl text-sm leading-relaxed text-white/60 sm:text-[0.9375rem] sm:leading-[1.7]">
                      {item.answer}
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
