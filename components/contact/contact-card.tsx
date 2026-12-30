import { Github, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactCardCtas } from "./contact-card-ctas";
import { Reveal } from "@/components/ui/reveal";
import { ShaderFlow } from "../shaders/shader-flow";

export function ContactCard(): ReactNode {
  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <Reveal>
        <div className="border-foreground/8 bg-background relative w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_110%_at_50%_50%,_rgba(0,0,0,1)_0%,_rgba(0,0,0,0.92)_40%,_rgba(0,0,0,0.7)_70%,_rgba(0,0,0,0.4)_90%,_rgba(0,0,0,0.15)_100%)] opacity-45 dark:opacity-25"
            >
              <ShaderFlow scale={3} brightness={3} />
            </div>

            <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-7 md:grid-cols-[1.2fr_1fr] md:items-stretch md:gap-6 md:p-6">
              <div className="flex flex-col gap-5">
                <h2 className="text-foreground font-serif text-[2.25rem] leading-[1.05] font-medium tracking-tight sm:text-[2.75rem] lg:text-[3.25rem]">
                  Let&rsquo;s connect
                </h2>
                <p className="text-foreground/65 mb-6 max-w-[29ch] text-[18px] leading-[1.4] tracking-tight sm:text-[22px]">
                  Open to developer roles and freelance work. If you have a
                  product that needs building, or a team that needs another pair
                  of hands, write to me.
                </p>
                <ContactCardCtas />
              </div>

              <div className="border-foreground/8 bg-background flex flex-col items-center justify-center gap-6 rounded-[1.1rem] border p-6 sm:p-8">
                <div className="flex items-center gap-3 opacity-75">
                  <SocialIcon
                    href="mailto:maahisujeet8608@gmail.com"
                    label="Email"
                    lucideIcon={Mail}
                  />
                  <SocialIcon
                    href="https://www.linkedin.com/in/sujeet-kumar-352935278/"
                    label="LinkedIn"
                    imageSrc="/linkedin.svg"
                  />
                  <SocialIcon
                    href="https://github.com/sujeetkumar157"
                    label="GitHub"
                    lucideIcon={Github}
                  />
                  <SocialIcon
                    href="tel:+919060386310"
                    label="Phone"
                    lucideIcon={Phone}
                  />
                </div>
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <p className="text-foreground text-[15px] font-medium tracking-tight">
                    <span className="text-foreground/55">&copy; 2026 </span>
                    <a
                      href="https://www.linkedin.com/in/sujeet-kumar-352935278/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-visible:outline-ring decoration-foreground/30 hover:decoration-foreground/70 underline decoration-1 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                    >
                      Sujeet Kumar
                    </a>
                  </p>

                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  lucideIcon: LucideIcon,
  imageSrc,
}: {
  href: string;
  label: string;
  lucideIcon?: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
  }>;
  imageSrc?: string;
}): ReactNode {
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Link
      href={href}
      aria-label={label}
      className="border-foreground/8 hover:border-foreground/15 focus-visible:outline-ring bg-background text-foreground/70 hover:text-foreground inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
      {...props}
    >
      {LucideIcon ? (
        <LucideIcon className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      ) : imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          width={14}
          height={14}
          aria-hidden="true"
          className="max-h-[14px] max-w-[14px] object-contain dark:invert"
        />
      ) : null}
    </Link>
  );
}
