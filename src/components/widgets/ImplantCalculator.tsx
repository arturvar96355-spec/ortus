"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import { implantIncludes } from "@/content/services";
import { implantSteps } from "@/content/services";
import { installment, monthly, priceGroups, taxDeductionText, formatRub } from "@/content/prices";
import { booking } from "@/lib/bookingStore";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { Txt } from "../ui/Txt";
import { Price } from "../ui/Price";

const COUNTS = [
  { id: "1", label: "1 зуб", dots: 1 },
  { id: "2-3", label: "2–3 зуба", dots: 3 },
  { id: "4-6", label: "4–6 зубов", dots: 6 },
  { id: "jaw", label: "Вся челюсть", dots: 16 },
] as const;
const TYPES = [
  { id: "standard", label: "Стандартная", hint: "Без 3D-шаблона" },
  { id: "digital", label: "Цифровая", hint: "С 3D-шаблоном и контрольной КТ" },
  { id: "allon4", label: "All-on-4", hint: "Челюсть на четырёх имплантах" },
] as const;
const BONE = [
  { id: "unknown", label: "Не знаю" },
  { id: "yes", label: "Нужна" },
  { id: "no", label: "Не нужна" },
] as const;

const STEP_TIME = ["в день обращения", "1–2 дня", "около часа", "в день операции", "на следующий день", "1–2 недели"];

const implantRows = priceGroups.find((g) => g.id === "implant")!.rows;
const rowPrice = (id: string) => implantRows.find((r) => r.id === id)?.from ?? null;

function Seg<T extends string>({ label, value, onChange, items }: { label: string; value: T; onChange: (v: T) => void; items: readonly { id: T; label: string; hint?: string }[] }) {
  return (
    <fieldset>
      <legend className="mb-3 text-[15px] font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {items.map((it) => {
          const on = it.id === value;
          return (
            <button key={it.id} type="button" role="radio" aria-checked={on} onClick={() => onChange(it.id)} className={cn("min-h-12 rounded-2xl border px-5 text-left transition-all duration-300", on ? "border-brand bg-brand text-white shadow-[0_10px_24px_-12px_rgba(15,91,82,.9)]" : "border-line bg-bg hover:border-brand/60")}>
              <span className="block text-[16px] font-semibold leading-tight">{it.label}</span>
              {it.hint && <span className={cn("block text-[12.5px]", on ? "text-white/75" : "text-muted")}>{it.hint}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function ImplantCalculator() {
  const [count, setCount] = useState<(typeof COUNTS)[number]["id"]>("1");
  const [type, setType] = useState<(typeof TYPES)[number]["id"]>("digital");
  const [bone, setBone] = useState<(typeof BONE)[number]["id"]>("unknown");
  const [inst, setInst] = useState(false);

  const c = COUNTS.find((x) => x.id === count)!;
  const base = rowPrice(type);
  const factor = count === "1" ? 1 : count === "2-3" ? 2 : count === "4-6" ? 5 : 8;
  const boneAdd = bone === "yes" ? (rowPrice("bone") ?? 0) : 0;
  const total = base == null ? null : (type === "allon4" ? base : base * factor) + boneAdd; // демо-формула
  const perMonth = monthly(total);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.08fr_.92fr]">
      <div className="space-y-8 rounded-[32px] border border-line bg-paper p-6 shadow-card sm:p-9">
        <fieldset>
          <legend className="mb-3 text-[15px] font-semibold">Сколько зубов нужно восстановить</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Количество зубов">
            {COUNTS.map((x) => (
              <button key={x.id} type="button" role="radio" aria-checked={x.id === count} onClick={() => setCount(x.id)} className={cn("min-h-12 rounded-full border px-5 text-[16px] font-semibold transition-all duration-300", x.id === count ? "border-brand bg-brand text-white" : "border-line bg-bg hover:border-brand/60")}>{x.label}</button>
            ))}
          </div>
          <div className="mt-5 flex gap-1.5" aria-hidden>
            {Array.from({ length: 16 }).map((_, i) => (
              <m.span key={i} animate={{ backgroundColor: i < c.dots ? "#0f5b52" : "#e2ded5", scaleY: i < c.dots ? 1.25 : 1 }} transition={{ duration: 0.35, delay: i * 0.015 }} className="h-7 flex-1 rounded-md" />
            ))}
          </div>
        </fieldset>
        <Seg label="Тип имплантации" value={type} onChange={setType} items={TYPES} />
        <Seg label="Нужна ли костная пластика" value={bone} onChange={setBone} items={BONE} />
        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-bg p-4">
          <span><span className="block text-[16px] font-semibold">Рассрочка</span><span className="text-sm text-muted">Покажем платёж в месяц</span></span>
          <span className="relative inline-flex h-8 w-14 shrink-0">
            <input type="checkbox" role="switch" checked={inst} onChange={(e) => setInst(e.target.checked)} className="peer sr-only" />
            <span className="absolute inset-0 rounded-full bg-line transition peer-checked:bg-brand peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand" />
            <span className="absolute left-1 top-1 size-6 rounded-full bg-white shadow transition-transform peer-checked:translate-x-6" />
          </span>
        </label>
        <div className="rounded-2xl border border-dashed border-brand/30 p-5 text-[15px] leading-relaxed text-muted">
          <p className="mb-2 font-semibold text-ink">Как читать расчёт</p>
          <ul className="space-y-1.5">
            <li>— Итог зависит от снимка и решения врача: калькулятор показывает структуру, а не окончательную цену.</li>
            <li>— План можно разбить на этапы и начинать с первого.</li>
            <li>— Рассрочка и налоговый вычет — рядом, в расчёте.</li>
          </ul>
        </div>
      </div>

      <div className="on-dark relative flex flex-col overflow-hidden rounded-[32px] bg-deep p-6 text-white sm:p-9">
        <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(143,227,205,.25),transparent)]" aria-hidden />
        <p className="eyebrow">Ваш расчёт</p>
        <p className="mt-3 font-display text-[clamp(34px,4.4vw,52px)] font-extrabold leading-none tracking-tight"><Price from={total} /></p>
        <p className="mt-2 text-sm text-white/60">Структура расчёта. Суммы даст клиника по Вашему снимку.</p>

        <AnimatePresence initial={false}>
          {inst && (
            <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-5 rounded-2xl bg-white/[.07] p-4 text-[15px]">
                {perMonth != null ? <>В рассрочку: <strong className="tnum">{formatRub(perMonth)}</strong> в месяц</> : <>Платёж в месяц: {installment.note}</>}
              </div>
            </m.div>
          )}
        </AnimatePresence>

        <div className="mt-7">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-white/60">Что входит</p>
          {type === "digital" ? (
            <ul className="space-y-2">
              {implantIncludes.map((x, i) => (
                <m.li key={x} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3 text-[15.5px]"><Check size={18} className="mt-0.5 shrink-0 text-mint" />{x}</m.li>
              ))}
            </ul>
          ) : (
            <p className="text-[15.5px] text-white/80">Состав определяется планом врача. Консультация и КТ — в день обращения.</p>
          )}
          {bone !== "no" && <p className="mt-3 text-[15px] text-white/75">Костная пластика: <Price from={rowPrice("bone")} /> {bone === "unknown" && <span className="text-white/55">— нужна ли она, решит врач по КТ</span>}</p>}
        </div>

        <div className="mt-7">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-white/60">Этапы и сроки</p>
          <ol className="space-y-1.5 text-[14.5px] text-white/80">
            {implantSteps.map((s, i) => <li key={s.title} className="flex justify-between gap-3 border-b border-white/10 pb-1.5"><span><span className="tnum mr-2 text-mint">{i + 1}</span>{s.title}</span><span className="text-white/60">{STEP_TIME[i]}</span></li>)}
          </ol>
        </div>

        <p className="mt-6 text-[14.5px] text-white/75"><Txt>{taxDeductionText}</Txt></p>
        <p className="mt-2 text-[13px] text-white/50">Имеются противопоказания, необходима консультация специалиста</p>
        <Button variant="light" className="mt-7 self-start" onClick={() => booking.open({ direction: "Имплантация", note: `Расчёт: ${c.label}, ${TYPES.find((t) => t.id === type)!.label.toLowerCase()}` })}>Записаться на консультацию</Button>
      </div>
    </div>
  );
}
