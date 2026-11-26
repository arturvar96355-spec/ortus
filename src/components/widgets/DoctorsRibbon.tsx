"use client";

import { useRef, useState } from "react";
import * as m from "motion/react-m";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { doctorFilters, doctors, type Direction } from "@/content/doctors";
import { booking } from "@/lib/bookingStore";
import { cn } from "@/lib/utils";
import { Monogram } from "../ui/Monogram";
import { Txt } from "../ui/Txt";

export function DoctorCard({ d }: { d: (typeof doctors)[number] }) {
  return (
    <article className="group flex h-full w-[264px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] border border-line bg-paper shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:w-[290px]">
      <div className="relative aspect-[4/4.2] overflow-hidden">
        <Monogram d={d} className="size-full text-[88px]" rounded="rounded-none" />
        <span className="absolute inset-x-0 bottom-3 text-center text-[12px] font-medium text-black/45"><Txt>{d.photo}</Txt></span>
        {d.chief && <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-[12px] font-semibold text-white">Главный врач</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[20px] font-bold leading-tight">{d.surname}<br />{d.name} {d.patronymic}</h3>
        <p className="mt-2 text-[14.5px] text-muted">{d.roles.filter((r) => r !== "Главный врач").join(" · ")}</p>
        <p className="mt-1 text-[13.5px]"><Txt>{d.experience}</Txt></p>
        <button type="button" onClick={() => booking.open({ doctorId: d.id })} className="mt-auto pt-5 text-left text-[15px] font-semibold text-brand underline-offset-4 hover:underline">Записаться →</button>
      </div>
    </article>
  );
}

export function DoctorsRibbon({ all = false }: { all?: boolean }) {
  const [f, setF] = useState<Direction | "all">("all");
  const ref = useRef<HTMLUListElement>(null);
  const list = f === "all" ? doctors : doctors.filter((d) => d.directions.includes(f));

  const scrollBy = (dir: number) => ref.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  const pick = (id: Direction | "all") => { setF(id); ref.current?.scrollTo({ left: 0 }); };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Направление врача">
          {doctorFilters.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={f === x.id} onClick={() => pick(x.id)} className={cn("min-h-11 rounded-full border px-4 text-[15px] font-medium transition-all", f === x.id ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand/60")}>{x.label}</button>
          ))}
        </div>
        {!all && (
          <div className="hidden gap-2 md:flex">
            <button type="button" aria-label="Назад" onClick={() => scrollBy(-1)} className="grid size-12 place-items-center rounded-full border border-line bg-white transition hover:border-brand hover:text-brand"><ArrowLeft size={18} /></button>
            <button type="button" aria-label="Вперёд" onClick={() => scrollBy(1)} className="grid size-12 place-items-center rounded-full border border-line bg-white transition hover:border-brand hover:text-brand"><ArrowRight size={18} /></button>
          </div>
        )}
      </div>
      <m.ul
        key={f}
        ref={ref}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cn(all ? "grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5 [&>li>article]:w-full" : "no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-5 overflow-x-auto px-5 pb-6 md:-mx-12 md:scroll-pl-12 md:px-12")}
        data-lenis-prevent-wheel={all ? undefined : true}
        tabIndex={all ? undefined : 0}
        aria-label="Врачи"
      >
        {list.map((d) => <li key={d.id} className={all ? "" : "flex"}><DoctorCard d={d} /></li>)}
      </m.ul>
      <p className="mt-2 text-sm text-muted">Показано врачей: <span className="tnum">{list.length}</span></p>
    </div>
  );
}
