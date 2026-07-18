"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useSpring,
  type SpringOptions,
} from "framer-motion";
import { type AnchorHTMLAttributes, type ReactNode, useRef } from "react";

const springConfig: SpringOptions = {
  stiffness: 260,
  damping: 22,
  mass: 0.6,
};

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  disabled?: boolean;
}

export function Magnetic({
  children,
  className,
  strength = 0.22,
  disabled = false,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: "primary" | "secondary";
  size?: "lg" | "md";
  glow?: boolean;
  magnetic?: boolean;
  children: ReactNode;
}

const variantStyles = {
  primary:
    "bg-accent text-white border border-accent/20 shadow-accent hover:bg-accent-light hover:shadow-accent-lg",
  secondary:
    "bg-glass text-white border border-glass-border backdrop-blur-xl hover:bg-glass-hover hover:border-white/20 hover:shadow-glass",
};

const sizeStyles = {
  md: "h-12 px-7 text-sm gap-2",
  lg: "h-14 px-9 text-base gap-3",
};

export function MagneticButtonLink({
  href,
  variant = "primary",
  size = "lg",
  glow = false,
  magnetic = true,
  className,
  children,
  ...props
}: MagneticButtonLinkProps) {
  const link = (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-wide",
        "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950",
        "hover:scale-[1.02] active:scale-[0.98]",
        variantStyles[variant],
        sizeStyles[size],
        glow && variant === "primary" && "animate-glow-soft",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );

  if (!magnetic) return link;

  return <Magnetic className="inline-flex">{link}</Magnetic>;
}
