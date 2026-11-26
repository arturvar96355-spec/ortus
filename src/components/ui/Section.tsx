import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Txt } from "./Txt";
import { Headline } from "../motion/Headline";
import { Reveal } from "../motion/Reveal";

export function Section({ id, className, children, dark }: { id?: string; className?: string; children: ReactNode; dark?: boolean }) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28", dark && "on-dark bg-deep text-white", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, accent, align = "left", className }: { eyebrow?: string; title: string; lead?: string; accent?: string[]; align?: "left" | "center"; className?: string }) {
  return (
    <div className={cn("mb-12 max-w-3xl md:mb-16", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Reveal><p className="eyebrow mb-4"><Txt>{eyebrow}</Txt></p></Reveal>}
      <Headline text={title} accent={accent} className="text-[clamp(34px,5.2vw,64px)]" />
      {lead && <Reveal delay={0.15}><p className="mt-6 max-w-2xl lead text-lg md:text-xl"><Txt>{lead}</Txt></p></Reveal>}
    </div>
  );
}
