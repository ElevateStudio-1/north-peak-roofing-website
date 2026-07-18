import { cn } from "@/lib/utils";
import { type HTMLAttributes, type ReactNode } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
  ariaLabelledby?: string;
  containerClassName?: string;
  children: ReactNode;
  variant?: "default" | "elevated" | "dark";
}

const variantStyles = {
  default: "bg-black",
  elevated: "bg-charcoal-950",
  dark: "bg-charcoal-900/40",
};

export function Section({
  id,
  ariaLabelledby,
  className,
  containerClassName,
  children,
  variant = "default",
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn(
        "section-padding scroll-mt-[var(--header-height,5rem)]",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      <div className={cn("container-luxury", containerClassName)}>{children}</div>
    </section>
  );
}
