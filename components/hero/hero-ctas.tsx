"use client";

import { ArrowRight } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactButton } from "@/components/contact/contact-button";
import { Magnetic } from "@/components/ui/magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroCtas(): ReactNode {
  const reduceMotion = useReducedMotion();
  const layoutTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: EASE };
  return (
    <LayoutGroup>
      <motion.div
        layout
        transition={{ layout: layoutTransition }}
        className="mt-2 flex flex-wrap items-center gap-3"
      >
        <ContactButton />

        <motion.div layout transition={{ layout: layoutTransition }}>
          <Magnetic>
            <Link
              href="/projects"
              className="border-foreground/5 focus-visible:outline-ring group bg-background text-foreground relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl border px-5 py-2.5 text-sm font-medium shadow-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
            >
              <span
                aria-hidden="true"
                className="bg-foreground/6 absolute inset-0 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
              />
              <span className="relative">View My Work</span>
              <ArrowRight
                className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>
    </LayoutGroup>
  );
}
