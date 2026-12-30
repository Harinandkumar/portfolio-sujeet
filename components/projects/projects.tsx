import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Image as ImageIcon,
  Layers,
  Terminal,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/projects/tilt-card";

/**
 * Projects from Sujeet's GitHub (github.com/sujeetkumar157). Each card links to
 * its repository. Add an `image` in /public/projects to show a screenshot.
 */

type Project = {
  id: string;
  href?: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageClass: string;
  image?: string;
  imageAlt?: string;
};

const PROJECTS: Project[] = [
  {
    id: "todo-list",
    href: "https://github.com/sujeetkumar157/TO_DO_LIST",
    icon: Layers,
    iconLabel: "To-Do List",
    title: "A console to-do list app written in C++.",
    description:
      "Built as a C++ programming internship task. Source and code are on GitHub.",
    meta: "C++ · Console application",
    imageClass: "aspect-[16/10]",
  },
  {
    id: "tic-tac-toe",
    href: "https://github.com/sujeetkumar157/TIC_TAC_TOE_GAME",
    icon: Code2,
    iconLabel: "Tic-Tac-Toe",
    title: "Tic-tac-toe played in the terminal, in C++.",
    description:
      "C++ programming internship task. Source and code are on GitHub.",
    meta: "C++ · Console game",
    imageClass: "aspect-[16/10]",
  },
  {
    id: "calculator",
    href: "https://github.com/sujeetkumar157/SIMPLE_CALCULATOR",
    icon: Terminal,
    iconLabel: "Simple Calculator",
    title: "A command-line calculator written in C++.",
    description:
      "C++ programming internship task. Source and code are on GitHub.",
    meta: "C++ · Console application",
    imageClass: "aspect-[16/10]",
  },
  {
    id: "number-guessing",
    href: "https://github.com/sujeetkumar157/Number_Guessing_Game",
    icon: Compass,
    iconLabel: "Number Guessing",
    title: "A number-guessing game in the console, in C++.",
    description:
      "C++ programming internship task. Source and code are on GitHub.",
    meta: "C++ · Console game",
    imageClass: "aspect-[16/10]",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              Internship tasks and practice projects, all on GitHub. Tap a card
              to open the code.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Magnetic>
              <Link
                href="/projects"
                className="border-foreground/8 focus-visible:outline-ring group bg-background text-foreground relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
              >
                <span
                  aria-hidden="true"
                  className="bg-foreground/6 absolute inset-0 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />
                <span className="relative">View all projects</span>
                <ArrowRight
                  className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  const cardClass =
    "group/project border-foreground/8 bg-background flex translate-y-0 flex-col gap-4 rounded-3xl border p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[translate,box-shadow,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] hover:shadow-[0_10px_20px_-8px_rgb(0_0_0/0.12),0_4px_8px_-4px_rgb(0_0_0/0.08)] sm:p-3.5 dark:shadow-[0_1px_2px_rgb(0_0_0/0.4)] dark:hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.6),0_4px_8px_-4px_rgb(0_0_0/0.4)]";

  const body = (
    <>
      <header className="flex items-center gap-2.5 px-1 pt-2">
        <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
          <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="text-foreground text-sm font-medium tracking-tight">
          {project.iconLabel}
        </span>
        {project.href ? (
          <ArrowUpRight
            className="text-foreground/30 group-hover/project:text-foreground/70 ml-auto h-4 w-4 translate-y-0.5 transition-[translate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/project:-translate-y-0.5"
            aria-hidden="true"
          />
        ) : null}
      </header>

      {project.image ? (
        <div
          className={`ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1 ${project.imageClass}`}
        >
          <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/project:scale-[1.08]">
            <Image
              src={project.image}
              alt={project.imageAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
          </div>
        </div>
      ) : (
        <div
          className={`ring-foreground/5 bg-foreground/3 flex w-full flex-col items-center justify-center gap-2 rounded-2xl ring-1 ring-inset ${project.imageClass}`}
        >
          <ImageIcon
            className="text-foreground/25 h-6 w-6"
            aria-hidden="true"
          />
          <span className="text-foreground/40 text-[13px] tracking-tight">
            Add a screenshot
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2.5 px-1 pb-1">
        <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
          {project.title}
        </h3>
        <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
          {project.description}
        </p>
      </div>

      <p className="text-foreground/50 px-1 pb-2 text-[12px] tracking-tight">
        {project.meta}
      </p>
    </>
  );

  return (
    <Reveal
      delay={Math.min(index * 0.05, 0.25)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <TiltCard>
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cardClass} cursor-pointer`}
          >
            {body}
          </a>
        ) : (
          <div className={cardClass}>{body}</div>
        )}
      </TiltCard>
    </Reveal>
  );
}
