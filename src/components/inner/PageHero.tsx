import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Headline } from "../motion/Headline";
import { Reveal } from "../motion/Reveal";
import { Txt } from "../ui/Txt";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: string;
  lead?: string;
  warm?: boolean;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  accent?: string[];
}

export function PageHero({ eyebrow, title, lead, warm, children, aside, accent }: Props) {
  return (
    <section className={cn("relative isolate overflow-hidden pb-14 pt-10 md:pb-24 md:pt-16", warm && "bg-warm-soft")}>
      {!warm && <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />}
      <div className="container-x">
        <nav aria-label="Хлебные крошки" className="mb-8 flex items-center gap-1.5 text-sm text-muted">
          <Link href="/" className="hover:text-brand">Главная</Link><ChevronRight size={14} /><span className="text-ink">{eyebrow}</span>
        </nav>
        <div className={cn("grid items-end gap-10", !!aside && "lg:grid-cols-[1.25fr_.75fr] lg:gap-16")}>
          <div>
            <p className={cn("eyebrow mb-5", warm && "!text-[#7d4a22]")}>{eyebrow}</p>
            <Headline as="h1" text={title} accent={accent} className="text-[clamp(38px,6vw,80px)] font-extrabold leading-[1] tracking-[-0.035em]" />
            {lead && <Reveal delay={0.2}><p className="mt-7 max-w-2xl text-lg text-muted md:text-[21px]"><Txt>{lead}</Txt></p></Reveal>}
            {children && <Reveal delay={0.3}><div className="mt-9 flex flex-wrap gap-3">{children}</div></Reveal>}
          </div>
          {aside && <Reveal delay={0.25}>{aside}</Reveal>}
        </div>
      </div>
    </section>
  );
}
