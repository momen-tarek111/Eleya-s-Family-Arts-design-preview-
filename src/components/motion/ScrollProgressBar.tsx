import { m, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-gold pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left rtl:origin-right"
    />
  );
}
