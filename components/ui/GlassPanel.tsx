import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "subtle";
  hover?: boolean;
}

const variantStyles = {
  default: "bg-glass border-glass-border shadow-glass",
  elevated: "bg-glass-elevated border-glass-border shadow-glass-lg",
  subtle: "bg-glass-subtle border-glass-border/50 shadow-none",
};

export function GlassPanel({
  className,
  variant = "default",
  hover = false,
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl",
        "before:bg-gradient-to-br before:from-white/[0.08] before:to-transparent",
        variantStyles[variant],
        hover &&
          "transition-[transform,border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/20 hover:shadow-glass-lg hover:bg-glass-hover",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function Card({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <GlassPanel hover className={cn("p-8", className)} {...props}>
      {children}
    </GlassPanel>
  );
}
