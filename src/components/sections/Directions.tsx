import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { priceGroups } from "@/content/prices";
import { serviceIcons } from "../art/Icons";
import { SpotlightList } from "../ui/SpotlightList";
import { Reveal } from "../motion/Reveal";
import { Price } from "../ui/Price";
import { Section, SectionHead } from "../ui/Section";
import { Txt } from "../ui/Txt";

const allRows = priceGroups.flatMap((g) => g.rows);

export function Directions() {
  return (
    <Section id="napravleniya">
      <SectionHead eyebrow="Направления" title="Всё в одном месте — от КТ до коронки" accent={["КТ", "коронки"]} lead="Шесть направлений, один план лечения и один администратор, который за всё отвечает." />
      <SpotlightList className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          const price = allRows.find((r) => r.id === s.priceId)?.from ?? null;
          const big = i === 0;
          return (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.08} className={big ? "lg:col-span-2" : i === 5 ? "md:col-span-2 lg:col-span-3" : ""}>
              <Link href={s.href} data-spot className={`group relative flex h-full min-h-[260px] flex-col justify-between ${i === 5 ? "lg:min-h-[200px]" : ""} overflow-hidden rounded-[28px] border border-line p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift md:p-9 ${big ? "on-dark bg-brand text-white" : "bg-paper"}`}>
                <div className="flex items-start justify-between">
                  <span className={`grid size-14 place-items-center rounded-2xl ${big ? "bg-white/12 text-mint" : "bg-soft text-brand"} transition-transform duration-500 group-hover:rotate-6`}><Icon className="size-8" /></span>
                  <span className={`grid size-11 place-items-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${big ? "border-white/30" : "border-line"}`}><ArrowUpRight size={18} /></span>
                </div>
                <div className="mt-10">
                  <h3 className={`text-[28px] md:text-[32px] ${big ? "" : ""}`}>{s.title}</h3>
                  <p className={`mt-3 max-w-md ${big ? "text-white/80" : "text-muted"}`}><Txt>{s.text}</Txt></p>
                  <p className={`mt-5 text-[15px] font-semibold ${big ? "text-white" : "text-brand"}`}><Price from={price} /></p>
                </div>
                {big && <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-10 right-4 size-56 opacity-[.12]"><circle cx="100" cy="100" r="90" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="100" cy="100" r="60" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="100" cy="100" r="30" fill="none" stroke="#fff" strokeWidth="2" /></svg>}
              </Link>
            </Reveal>
          );
        })}
      </SpotlightList>
      <p className="mt-6 text-sm text-muted">Имеются противопоказания, необходима консультация специалиста</p>
    </Section>
  );
}
