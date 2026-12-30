"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export function CursorGlow(): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let visible = false;

    const render = (): void => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      node.style.transform = `translate3d(${currentX - 210}px, ${currentY - 210}px, 0)`;
      if (
        Math.abs(targetX - currentX) > 0.5 ||
        Math.abs(targetY - currentY) > 0.5
      ) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const onMove = (event: PointerEvent): void => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        node.style.opacity = "1";
      }
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onLeave = (): void => {
      visible = false;
      node.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 h-[420px] w-[420px] rounded-full opacity-0 mix-blend-plus-lighter transition-opacity duration-500 [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ring)_16%,transparent),transparent_72%)] max-[850px]:hidden dark:mix-blend-screen"
    />
  );
}
