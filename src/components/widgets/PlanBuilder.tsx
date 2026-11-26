"use client";

import { useRef, useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Paperclip, X } from "lucide-react";
import { examplePlan, planIntro, planStages, type PlanStage } from "@/content/plan";
import { booking } from "@/lib/bookingStore";
import { cn } from "@/lib/utils";
import { STAGE_COLOR, TeethChart } from "../art/TeethChart";
import { Button } from "../ui/Button";
import { Txt } from "../ui/Txt";

export function PlanBuilder() {
  const [active, setActive] = useState<PlanStage | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [second, setSecond] = useState(false);
  const [file, setFile] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const count = (st: PlanStage) => Object.values(examplePlan).filter((v) => v === st).length;
  const hoverStage = hover != null ? examplePlan[hover] : undefined;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
      <div className="relative overflow-hidden rounded-[32px] border border-line bg-paper p-5 shadow-card sm:p-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border border-dashed border-warm/70 bg-warm-soft/60 px-3 py-1 text-[13px] font-semibold text-[#8a5a33]">Пример</span>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted" aria-label="Обозначения">
            {([1, 2, 3, 4, 0] as PlanStage[]).map((s) => (
              <li key={s} className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: STAGE_COLOR[s].stroke }} />{STAGE_COLOR[s].label}</li>
            ))}
          </ul>
        </div>
        <div className="no-scrollbar -mx-2 overflow-x-auto px-2" tabIndex={0} aria-label="Схема зубов, листается по горизонтали"><div className="min-w-[640px]"><TeethChart plan={examplePlan} active={active} missing={[16]} hover={hover} onHover={setHover} /></div></div>
        <p className="mt-1 text-center text-[13px] text-muted md:hidden">Листайте схему →</p>
        <div className="mt-2 min-h-7 text-center text-[15px] text-muted" aria-live="polite">
          {hover != null ? <>Зуб {hover}{hoverStage !== undefined ? ` — ${STAGE_COLOR[hoverStage].label.toLowerCase()}` : " — без изменений в этом примере"}</> : "Нажмите на этап справа — подсветим зубы"}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <ol className="space-y-2.5" aria-label="Этапы плана лечения">
          {planStages.map((s) => {
            const on = active === s.id;
            return (
              <li key={s.id}>
                <button type="button" onClick={() => setActive(on ? null : s.id)} aria-pressed={on} className={cn("flex w-full items-start gap-4 rounded-3xl border p-4 text-left transition-all duration-300", on ? "bg-white shadow-card" : "border-line bg-paper/70 hover:bg-white")} style={on ? { borderColor: STAGE_COLOR[s.id].stroke } : undefined}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full font-display text-lg font-extrabold text-white" style={{ background: STAGE_COLOR[s.id].stroke }}>{s.id}</span>
                  <span>
                    <span className="block font-display text-[18px] font-bold leading-tight">{s.title}</span>
                    <span className="mt-1 block text-[14.5px] leading-snug text-muted"><Txt>{s.text}</Txt></span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-ink/80"><span className="size-2 rounded-full" style={{ background: STAGE_COLOR[s.id].stroke }} />{s.urgency} · {count(s.id)} зуб.</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="lg:col-span-2">
        <div className="on-dark relative overflow-hidden rounded-[32px] bg-brand p-7 text-white sm:p-10">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-[clamp(26px,3.2vw,40px)]">Мы показываем весь план — начинать можно с первого этапа</h3>
              <p className="mt-3 max-w-2xl text-white/80"><Txt>{planIntro}</Txt></p>
            </div>
            <Button variant="light" onClick={() => setSecond((v) => !v)} aria-expanded={second}>Получить второе мнение по своему плану</Button>
          </div>
          <AnimatePresence initial={false}>
            {second && (
              <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                <div className="mt-7 grid gap-4 rounded-3xl bg-white/10 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <input ref={fileRef} type="file" className="sr-only" id="plan-file" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
                    <label htmlFor="plan-file" className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-white/40 px-5 text-[15px] hover:bg-white/10">
                      <Paperclip size={18} />{file ? <span className="truncate">{file}</span> : "Прикрепить план или снимок"}
                      {file && <button type="button" aria-label="Убрать файл" onClick={(e) => { e.preventDefault(); setFile(""); if (fileRef.current) fileRef.current.value = ""; }} className="ml-auto grid size-8 place-items-center rounded-full bg-white/15"><X size={14} /></button>}
                    </label>
                    <p className="mt-2 text-[13px] text-white/65">В демо файл никуда не отправляется — это только интерфейс.</p>
                  </div>
                  <Button variant="light" onClick={() => booking.open({ direction: "Имплантация", note: `Второе мнение по плану${file ? ` (файл: ${file})` : ""}` })}>Перейти к записи</Button>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
