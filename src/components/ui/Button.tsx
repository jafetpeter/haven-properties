import Link from "next/link";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "editorial"
  | "primary"
  | "dark-outline"
  | "dark-solid"
  | "ghost";

export type ButtonSize = "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2.5 font-sans font-medium tracking-[0.14em] uppercase transition-colors duration-200 select-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const variantStyles: Record<ButtonVariant, string> = {
  editorial:
    "rounded-none border border-ink bg-transparent text-ink hover:bg-ink hover:text-surface",
  primary:
    "rounded-[2px] border border-olive bg-olive text-surface hover:bg-olive-hover hover:border-olive-hover",
  "dark-outline":
    "rounded-none border border-ink-dark bg-transparent text-ink-dark hover:bg-ink-dark hover:text-dark",
  "dark-solid":
    "rounded-[2px] border border-ink-dark bg-ink-dark text-dark hover:bg-hairline hover:border-hairline",
  ghost:
    "rounded-none border-b border-ink bg-transparent px-0 text-ink hover:border-bronze hover:text-bronze",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-7 text-[11px]",
  lg: "min-h-[48px] px-9 text-[12px]",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "editorial",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        baseStyles,
        variantStyles[variant],
        variant !== "ghost" && sizeStyles[size],
        variant === "ghost" && "min-h-[44px] pb-1 text-[11px]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "editorial",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        baseStyles,
        variantStyles[variant],
        variant !== "ghost" && sizeStyles[size],
        variant === "ghost" && "min-h-[44px] pb-1 text-[11px]",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
