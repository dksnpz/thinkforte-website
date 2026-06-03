import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "solid" | "outline" | "accent";
  className?: string;
}

export function Badge({ children, variant = "outline", className }: BadgeProps) {
  const variants = {
    solid: "bg-fg text-canvas",
    outline: "border border-line-strong text-muted",
    accent: "bg-accent/15 text-accent border border-accent/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] rounded-xs",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
