import type { ReactNode } from "react";

export function HeroGlow(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="hero-glow-a absolute -top-16 -left-24 h-[24rem] w-[24rem] rounded-full opacity-80 blur-3xl dark:opacity-60" />
      <div className="hero-glow-b absolute top-24 right-0 h-[26rem] w-[26rem] rounded-full opacity-70 blur-3xl dark:opacity-50" />
    </div>
  );
}
