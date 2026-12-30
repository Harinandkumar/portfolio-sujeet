"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useCallback, type PointerEvent, type ReactNode } from "react";

export function Magnetic({
  children,
  strength = 6,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}): ReactNode {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 24, mass: 0.4 });
  const y = useSpring(my, { stiffness: 300, damping: 24, mass: 0.4 });

  const handleMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (reduceMotion || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      mx.set(Math.max(-strength, Math.min(strength, dx * 0.25)));
      my.set(Math.max(-strength, Math.min(strength, dy * 0.25)));
    },
    [mx, my, reduceMotion, strength]
  );

  const reset = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onBlur={reset}
      style={reduceMotion ? {} : { x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
