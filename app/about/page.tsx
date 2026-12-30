import { Certifications } from "@/components/about/certifications";
import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { Reveal } from "@/components/ui/reveal";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <Reveal delay={0.15}>
          <div className="border-foreground/5 bg-foreground/1.5 dark:bg-foreground/3 rounded-4xl border p-8 sm:p-12">
            <h1 className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">
              Hello! I&rsquo;m{" "}
              <span className="border-foreground/30 border-b pb-0.5">
                Sujeet Kumar
              </span>
              .
            </h1>
            <div className="text-foreground/75 mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
              <p>
                A{" "}
                <strong className="text-foreground font-semibold">
                  Python full stack developer
                </strong>{" "}
                building web applications end to end:{" "}
                <strong className="text-foreground font-semibold">
                  Python and SQL
                </strong>{" "}
                on the server,{" "}
                <strong className="text-foreground font-semibold">
                  HTML, CSS and JavaScript
                </strong>{" "}
                in the browser.
              </p>
              <p>
                B.Tech in Computer Science (Cyber Security) from{" "}
                <strong className="text-foreground font-semibold">
                  Bihar Engineering University, Patna
                </strong>
                , 2022 to 2026, with a CGPA of 7.8. Based in Madhubani, Bihar.
              </p>
              <p>
                I am looking for an entry-level role where I can use my
                programming and database skills, learn quickly and contribute to
                a team that ships.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <div className="flex flex-col gap-10">
          <Reveal delay={0}>
            <Experience />
          </Reveal>
          <Reveal delay={0.05}>
            <Education />
          </Reveal>
          <Reveal delay={0.1}>
            <Skills />
          </Reveal>
          <Reveal delay={0.15}>
            <Stack />
          </Reveal>
          <Reveal delay={0.2}>
            <Certifications />
          </Reveal>
        </div>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
