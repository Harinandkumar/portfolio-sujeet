"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { ReactNode } from "react";

export function HeroPortrait(): ReactNode {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -24]);
  const scale = useTransform(scrollY, [0, 700], [1, 1.02]);

  return (
    <motion.div
      style={reduceMotion ? {} : { y, scale }}
      className="w-full will-change-transform md:max-w-105"
    >
      <div className="border-foreground/8 bg-background relative aspect-square w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm transition-shadow duration-500 hover:shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)]">
        <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
          <Image
            src="/avatar.png"
            alt="Sujeet Kumar"
            fill
            priority
            sizes="(min-width: 768px) 420px, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </motion.div>
  );
}
