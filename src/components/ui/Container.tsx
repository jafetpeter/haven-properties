import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

/**
 * Enforces Haven Properties' 1360px editorial container rail
 * with adaptive horizontal gutters (20px mobile -> 64px desktop).
 */
export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16",
        size === "default" && "max-w-[1360px]",
        size === "narrow" && "max-w-[820px]",
        size === "wide" && "max-w-[1520px]",
        className
      )}
    >
      {children}
    </div>
  );
}
