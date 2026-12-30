import type { ReactNode } from "react";

type Entry = {
  title: string;
  by: string;
};

const ENTRIES: Entry[] = [
  { title: "Soft Skills", by: "NPTEL · 62%" },
  { title: "Object Oriented Programming", by: "NPTEL · 68%" },
  { title: "CCNA: Introduction to Networks", by: "Cisco" },
  { title: "Introduction to Cybersecurity", by: "Cisco" },
  { title: "DSA Implementation Using C", by: "WsCube Tech" },
  { title: "RDBMS PostgreSQL, HTML, Python, C, C++", by: "Spoken Tutorial, IIT Bombay" },
];

export function Certifications(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Certifications
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.title}-${entry.by}`}
              className="bg-background border-foreground/5 flex items-center justify-between gap-4 rounded-3xl border px-4 py-3"
            >
              <span className="text-foreground text-[15px] font-medium tracking-tight sm:text-[16px]">
                {entry.title}
              </span>
              <span className="text-foreground/55 shrink-0 text-[13px] tracking-tight sm:text-[14px]">
                {entry.by}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
