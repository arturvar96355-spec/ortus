"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { triage, type TriageConcern, type TriageOption } from "@/content/triage";
import { byId, fullName } from "@/content/doctors";
import { consultationPrice } from "@/content/prices";
import { booking } from "@/lib/bookingStore";
import { cn } from "@/lib/utils";
import { triageIcons } from "../art/Icons";
import { Button } from "../ui/Button";
import { Monogram } from "../ui/Monogram";
import { Price } from "../ui/Price";
import { Txt } from "../ui/Txt";

const slide = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

export function Triage() {
  const [concern, setConcern] = useState<TriageConcern | null>(null);
  const [option, setOption] = useState<TriageOption | null>(null);
  const [picked, setPicked] = useState<string>("");

  const step = option ? 3 : concern ? 2 : 1;
  const reset = () => { setConcern(null); setOption(null); setPicked(""); };

  return (
    <div className="relative overflow-hidden rounded-[36px] border border-line bg-paper p-6 shadow-card sm:p-10 lg:p-14">
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-soft/70 blur-2xl" aria-hidden />
      <div className="relative mb-8 flex items-center justify-between gap-4">
        <ol className="flex items-center gap-2" aria-label={`Шаг ${step} из 3`}>
          {[1, 2, 3].map((n) => (
            <li key={n} aria-current={n === step ? "step" : undefined} className={cn("h-1.5 rounded-full transition-all duration-500", n === step ? "w-12 bg-brand" : n < step ? "w-6 bg-brand/50" : "w-6 bg-line")} />
          ))}
        </ol>
        {step > 1 && (
          <button type="button" onClick={() => (option ? setOption(null) : reset())} className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[15px] font-medium text-muted transition hover:text-brand">
            <ArrowLeft size={16} /> Назад
          </button>
        )}
      </div>

      <div className="relative min-h-[360px]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {step === 1 && (
            <m.div key="s1" {...slide}>
              <h3 className="text-[clamp(28px,3.6vw,44px)]">Что беспокоит?</h3>
              <p className="mt-3 text-muted">Выберите — подскажем, с чего обычно начинают и к какому врачу записаться.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {triage.map((c, i) => {
                  const Icon = triageIcons[c.icon];
                  return (
                    <m.button
                      key={c.id}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.4 }}
                      onClick={() => { setConcern(c); setOption(null); }}
                      className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-line bg-bg py-2 pl-3 pr-6 text-[17px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-white hover:shadow-card"
                    >
                      <span className="grid size-10 place-items-center rounded-full bg-white text-brand transition-colors group-hover:bg-soft"><Icon className="size-6" /></span>
                      {c.label}
                    </m.button>
                  );
                })}
              </div>
            </m.div>
          )}

          {step === 2 && concern && (
            <m.div key="s2" {...slide}>
              <p className="eyebrow mb-3">{concern.label}</p>
              <h3 className="text-[clamp(28px,3.6vw,44px)]">{concern.question}</h3>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {concern.options.map((o, i) => (
                  <m.button
                    key={o.id}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    onClick={() => { setOption(o); setPicked(o.doctorIds[0]); }}
                    className="group flex min-h-24 items-center justify-between gap-4 rounded-3xl border border-line bg-bg p-5 text-left text-[18px] font-semibold leading-snug transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-white hover:shadow-card"
                  >
                    {o.label}
                    <ArrowRight className="shrink-0 text-brand transition-transform group-hover:translate-x-1" size={20} />
                  </m.button>
                ))}
              </div>
            </m.div>
          )}

          {step === 3 && concern && option && (
            <m.div key="s3" {...slide}>
              <p className="eyebrow mb-3">{option.direction}</p>
              <h3 className="text-[clamp(28px,3.6vw,44px)]">Обычно начинают с консультации</h3>
              <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
                <div>
                  <p className="text-lg leading-relaxed"><Txt>{option.firstVisit}</Txt></p>
                  <p className="mt-4 rounded-2xl bg-bg px-5 py-4 text-[15px] text-muted">Это не диагноз. <Txt>Врач подскажет на консультации, что делать именно в Вашем случае.</Txt></p>
                  <p className="mt-6 text-[17px]">Консультация: <strong className="font-semibold"><Price from={consultationPrice} /></strong></p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button onClick={() => { booking.open({ direction: option.direction, doctorId: picked, note: `Подбор: «${concern.label}» → ${option.label}` }); }}>
                      Записаться к врачу
                    </Button>
                    <Button variant="ghost" onClick={reset}><RotateCcw size={16} /> Начать заново</Button>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-muted">Врачи по этому вопросу</p>
                  <ul className="space-y-3" role="radiogroup" aria-label="Выбор врача">
                    {option.doctorIds.map((id, i) => {
                      const d = byId(id);
                      if (!d) return null;
                      const on = picked === id;
                      return (
                        <m.li key={id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                          <button type="button" role="radio" aria-checked={on} onClick={() => setPicked(id)} className={cn("flex w-full items-center gap-4 rounded-3xl border p-4 text-left transition-all duration-300", on ? "border-brand bg-soft/60 shadow-card" : "border-line bg-white hover:border-brand/50")}>
                            <Monogram d={d} />
                            <span className="min-w-0">
                              <span className="block font-display text-[18px] font-bold leading-tight">{fullName(d)}</span>
                              <span className="mt-0.5 block text-[14px] text-muted">{d.roles.join(" · ")}</span>
                            </span>
                          </button>
                        </m.li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
