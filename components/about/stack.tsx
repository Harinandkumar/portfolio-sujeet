import type { ReactNode } from "react";

type Chip = {
  label: string;
  slug: string;
  className: string;
};

const CHIPS: Chip[] = [
  { label: "Python", slug: "python", className: "bg-[#3776AB] text-white" },
  { label: "C", slug: "c", className: "bg-[#00599C] text-white" },
  { label: "C++", slug: "cplusplus", className: "bg-[#00599C] text-white" },
  {
    label: "JavaScript",
    slug: "javascript",
    className: "bg-[#F7DF1E] text-[#0a0a0a]",
  },
  { label: "HTML5", slug: "html5", className: "bg-[#E34F26] text-white" },
  { label: "CSS", slug: "css", className: "bg-[#1572B6] text-white" },
  { label: "Bootstrap", slug: "bootstrap", className: "bg-[#7952B3] text-white" },
  { label: "MySQL", slug: "mysql", className: "bg-[#4479A1] text-white" },
  { label: "Git", slug: "git", className: "bg-[#F05032] text-white" },
  { label: "GitHub", slug: "github", className: "bg-[#181717] text-white" },
];

const PRACTICE = ["Data structures", "Algorithms", "OOPs", "DBMS", "Power BI"];

export function Stack(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Stack
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-3 sm:p-4">
        <div className="marquee-shell relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <div className="marquee-track flex w-max items-center">
            <div className="flex items-center gap-2 pr-2">
              {CHIPS.map((chip) => (
                <ChipPill key={chip.label} chip={chip} />
              ))}
            </div>
            <div
              className="marquee-dup flex items-center gap-2 pr-2"
              aria-hidden="true"
            >
              {CHIPS.map((chip) => (
                <ChipPill key={`dup-${chip.label}`} chip={chip} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {PRACTICE.map((item) => (
            <span
              key={item}
              className="border-foreground/8 bg-background text-foreground/70 rounded-full border px-3.5 py-1.5 text-[13px] tracking-tight sm:text-[14px]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChipPill({ chip }: { chip: Chip }): ReactNode {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-[14px] p-1 pr-2 text-[15px] font-medium tracking-tight sm:text-[16px] dark:ring-1 dark:ring-white/15 ${chip.className}`}
    >
      <span
        className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-white/95"
        aria-hidden="true"
      >
        <img
          src={`https://cdn.simpleicons.org/${chip.slug}`}
          alt=""
          width={18}
          height={18}
          className="h-5 w-5"
          draggable={false}
        />
      </span>
      <span>{chip.label}</span>
    </div>
  );
}
