import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "emergency";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-accent hover:shadow-accent-lg hover:bg-accent-light border border-accent/20",
  secondary:
    "bg-glass text-white border border-glass-border backdrop-blur-xl hover:bg-glass-hover hover:border-white/20 hover:shadow-glass",
  ghost:
    "bg-transparent text-white/80 hover:text-white hover:bg-white/5 border border-transparent",
  emergency:
    "bg-accent text-white shadow-accent animate-pulse-subtle hover:bg-accent-light",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-sm gap-2",
  md: "h-12 px-7 text-sm gap-2",
  lg: "h-14 px-9 text-base gap-3",
};

const baseStyles = cn(
  "inline-flex items-center justify-center rounded-full font-medium tracking-wide",
  "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950",
  "disabled:pointer-events-none disabled:opacity-50",
  "hover:scale-[1.02] active:scale-[0.98]",
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      type = "button",
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
