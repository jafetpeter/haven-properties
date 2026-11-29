import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "sale" | "lease" | "subtle" | "dark";

const toneClasses: Record<BadgeTone, string> = {
  sale: "bg-surface text-ink border border-hairline",
  lease: "bg-dark text-ink-dark border border-dark",
  subtle: "bg-subtle text-ink-secondary border border-hairline",
  dark: "bg-dark-elevated text-ink-dark-muted border border-hairline-dark",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

/**
 * Architectural rectangular tag (0px–2px precision geometry).
 */
export function Badge({ children, tone = "sale", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] leading-none whitespace-nowrap",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
