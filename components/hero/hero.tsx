import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { HeroGlow } from "./hero-glow";
import { HeroPortrait } from "./hero-portrait";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full overflow-hidden">
      <HeroGlow />
      <div className="relative z-10 mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4">
            <p className="text-foreground text-[20px] leading-tight font-medium tracking-tight">
              Hey, I&rsquo;m Sujeet
            </p>

            <h1 className="text-foreground text-[2.15rem] leading-[1.05] font-medium tracking-tight sm:text-[2.5rem] lg:text-[3.65rem]">
              <span className="block">Python full stack</span>
              <span className="block">developer</span>
            </h1>

            <p className="text-foreground/65 max-w-[34ch] text-[22px] leading-[1.4] tracking-tight">
              B.Tech Computer Science graduate from Madhubani, Bihar, building
              web applications with Python, SQL and JavaScript.
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="flex justify-stretch md:justify-end">
            <HeroPortrait />
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}
