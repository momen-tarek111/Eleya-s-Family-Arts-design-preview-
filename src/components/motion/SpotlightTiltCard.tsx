import { m, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

import { useIsFinePointer } from "../../hooks/use-media-query.js";
import { cn } from "../../lib/cn.js";

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
}

export function SpotlightTiltCard({
  children,
  className,
  enableTilt = true,
}: SpotlightTiltCardProps) {
  const isFinePointer = useIsFinePointer();
  const prefersReducedMotion = useReducedMotion();
  const active = enableTilt && isFinePointer && !prefersReducedMotion;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${pointerX}% ${pointerY}%, rgba(228, 165, 72, 0.16), transparent 65%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>): void => {
    if (!active) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    rotateYRaw.set((relX - 0.5) * 9);
    rotateXRaw.set((0.5 - relY) * 9);
    pointerX.set(relX * 100);
    pointerY.set(relY * 100);
  };

  const handleMouseLeave = (): void => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    pointerX.set(50);
    pointerY.set(50);
  };

  return (
    <div {...(active ? { style: { perspective: 1100 } } : {})} className="h-full">
      <m.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...(active ? { style: { rotateX, rotateY, transformStyle: "preserve-3d" } } : {})}
        className={cn(
          "bg-surface border-line-subtle shadow-card hover:shadow-spotlight group relative h-full overflow-hidden rounded-2xl border transition-shadow duration-300",
          className,
        )}
      >
        {active && (
          <m.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        <div className="relative z-20 flex h-full flex-col">{children}</div>
      </m.div>
    </div>
  );
}
