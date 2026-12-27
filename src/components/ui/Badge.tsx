import type { ReactNode } from "react";

import { cn } from "../../lib/cn.js";

type BadgeTone = "gold" | "terracotta" | "sage" | "neutral" | "warning" | "danger";

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

const toneClasses: Record<BadgeTone, string> = {
  gold: "bg-gold-bg text-gold border-gold/25",
  terracotta: "bg-terracotta-bg text-terracotta border-terracotta/25",
  sage: "bg-sage-bg text-sage border-sage/25",
  neutral: "bg-mat text-ink-secondary border-line-subtle",
  warning: "bg-warning-bg text-warning border-warning/25",
  danger: "bg-danger-bg text-danger border-danger/25",
};

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
