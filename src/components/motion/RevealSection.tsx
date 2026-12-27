import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "../../lib/cn.js";

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const GALLERY_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealSection({ children, className, delay = 0 }: RevealSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: prefersReducedMotion ? 0.18 : 0.62, delay, ease: GALLERY_EASE }}
      className={cn(className)}
    >
      {children}
    </m.div>
  );
}
