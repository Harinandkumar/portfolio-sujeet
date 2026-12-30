"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useCallback, type PointerEvent, type ReactNode } from "react";

const MAX_TILT = 5;

export function TiltCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): ReactNode {
  const reduceMotion = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 220, damping: 22, mass: 0.5 });
  const rotateY = useSpring(ry, { stiffness: 220, damping: 22, mass: 0.5 });

  const handleMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (reduceMotion || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      ry.set(px * MAX_TILT * 2);
      rx.set(-py * MAX_TILT * 2);
    },
    [reduceMotion, rx, ry]
  );

  const reset = useCallback(() => {
    rx.set(0);
    ry.set(0);
  }, [rx, ry]);

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={
        reduceMotion ? {} : { rotateX, rotateY, transformPerspective: 1000 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
