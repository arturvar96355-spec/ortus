"use client";

import { useId, useMemo, useState, useSyncExternalStore } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Check, Copy, Phone, Send } from "lucide-react";
import { site } from "@/content/site";
import { doctors, fullName, byId } from "@/content/doctors";
import { booking, useBooking } from "@/lib/bookingStore";
import { buildBookingText, telLink } from "@/lib/booking";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "../ui/Button";
import { Txt } from "../ui/Txt";

const DIRECTIONS = ["Имплантация", "Ортодонтия", "Детская стоматология", "Лечение без боли", "Терапия", "Гигиена", "Не знаю — подскажите"];
const TIMES = ["Утро", "День", "Вечер"];
const WD = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
const MON = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

const noop = () => () => {};
function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}

function chip(active: boolean) {
  return cn(
    "min-h-11 rounded-full border px-4 text-[15px] font-medium transition-all duration-200 active:scale-[.97]",
    active ? "border-brand bg-brand text-white shadow-[0_8px_20px_-10px_rgba(15,91,82,.9)]" : "border-line bg-white text-ink hover:border-brand/60",
  );
}

const field = "w-full min-h-12 rounded-2xl border border-line bg-white px-4 text-[16px] text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";

export function BookingForm({ idPrefix = "bf" }: { idPrefix?: string }) {
  const uid = useId();
  const b = useBooking();
  const mounted = useMounted();
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const days = useMemo(() => {
    if (!mounted) return [];
    const base = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      const rel = i === 0 ? "Сегодня" : i === 1 ? "Завтра" : `${WD[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]}`;
      return { key: `${d.toISOString().slice(0, 10)}`, label: rel };
    });
  }, [mounted]);

  const id = (n: string) => `${idPrefix}-${uid}-${n}`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (name.trim().length < 2) er.name = "Подскажите, как к Вам обращаться";
    if (phone.replace(/\D/g, "").length < 10) er.phone = "Проверьте номер: нужно минимум 10 цифр";
    if (!consent) er.consent = "Нужно согласие на обработку персональных данных";
    setErrors(er);
    if (Object.keys(er).length) return;
    const doc = b.doctorId ? byId(b.doctorId) : undefined;
    const text = buildBookingText({
      direction: b.direction,
      doctor: doc ? fullName(doc) : "",
      day: days.find((d) => d.key === day)?.label ?? "",
      time,
      name: name.trim(),
      phone: phone.trim(),
      comment: [b.note, comment.trim()].filter(Boolean).join(" · "),
    });
    setSent(text);
    navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => {});
  }

  async function copy() {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* без буфера — пользователь скопирует вручную */
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <m.div key="ok" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="text-center">
          <svg viewBox="0 0 80 80" className="mx-auto size-20" aria-hidden>
            <circle cx="40" cy="40" r="34" fill="#dcebe6" />
            <m.path d="M25 41l11 11 20-23" fill="none" stroke="#0f5b52" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.6 }} />
          </svg>
          <h3 className="mt-4 text-3xl">Заявка готова</h3>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Это демо: заявка никуда не отправлена. Отправьте её в Telegram или позвоните — текст {copied ? "уже скопирован" : "можно скопировать"}.
          </p>
          <pre className="mx-auto mt-5 max-w-md whitespace-pre-wrap rounded-2xl bg-bg p-4 text-left font-sans text-[14px] leading-relaxed text-ink">{sent}</pre>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="ghost" onClick={copy}>{copied ? <Check size={18} /> : <Copy size={18} />}{copied ? "Скопировано" : "Копировать текст"}</Button>
            <ButtonLink href={site.telegramUrl}><Send size={18} />Написать в Telegram</ButtonLink>
            <ButtonLink variant="ghost" href={telLink(site.phoneDigits)}><Phone size={18} />Позвонить</ButtonLink>
          </div>
        </m.div>
      ) : (
        <m.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="space-y-7">
          <fieldset>
            <legend className="mb-3 text-[15px] font-semibold">Что Вас беспокоит?</legend>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Направление">
              {DIRECTIONS.map((d) => (
                <button type="button" key={d} role="radio" aria-checked={b.direction === d} className={chip(b.direction === d)} onClick={() => booking.set({ direction: b.direction === d ? "" : d })}>{d}</button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor={id("doc")} className="mb-2 block text-[15px] font-semibold">Врач <span className="font-normal text-muted">— необязательно</span></label>
            <select id={id("doc")} className={field} value={b.doctorId} onChange={(e) => booking.set({ doctorId: e.target.value })}>
              <option value="">Подберите мне врача</option>
              {doctors.map((d) => <option key={d.id} value={d.id}>{fullName(d)} — {d.roles[0].toLowerCase()}</option>)}
            </select>
          </div>

          <fieldset>
            <legend className="mb-3 text-[15px] font-semibold">Когда удобно?</legend>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="День">
              {days.length === 0 && <span className="text-muted">Загружаем даты…</span>}
              {days.map((d) => (
                <button type="button" key={d.key} role="radio" aria-checked={day === d.key} className={chip(day === d.key)} onClick={() => setDay(day === d.key ? "" : d.key)}>{d.label}</button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Время суток">
              {TIMES.map((t) => <button type="button" key={t} role="radio" aria-checked={time === t} className={chip(time === t)} onClick={() => setTime(time === t ? "" : t)}>{t}</button>)}
            </div>
            <p className="mt-2 text-sm text-muted"><Txt>{`Точное время подтвердит администратор. Режим: ${site.hoursText}`}</Txt></p>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={id("name")} className="mb-2 block text-[15px] font-semibold">Имя</label>
              <input id={id("name")} className={field} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? id("name-e") : undefined} />
              {errors.name && <p id={id("name-e")} role="alert" className="mt-1.5 text-sm text-alert">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor={id("phone")} className="mb-2 block text-[15px] font-semibold">Телефон</label>
              <input id={id("phone")} className={field} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? id("phone-e") : undefined} />
              {errors.phone && <p id={id("phone-e")} role="alert" className="mt-1.5 text-sm text-alert">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor={id("c")} className="mb-2 block text-[15px] font-semibold">Комментарий <span className="font-normal text-muted">— необязательно</span></label>
            <textarea id={id("c")} rows={3} className={cn(field, "py-3")} value={comment} onChange={(e) => setComment(e.target.value)} />
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-snug">
              <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#0f5b52]" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={!!errors.consent} />
              <span>Нажимая кнопку, Вы соглашаетесь на&nbsp;<a className="underline decoration-brand/40 underline-offset-4 hover:decoration-brand" href="/privacy/" target="_blank">обработку персональных данных</a></span>
            </label>
            {errors.consent && <p role="alert" className="mt-1.5 text-sm text-alert">{errors.consent}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" className="min-w-56">Записаться на консультацию</Button>
            <p className="text-sm text-muted">Или <a className="font-semibold text-brand underline-offset-4 hover:underline" href={telLink(site.phoneDigits)}>позвоните {site.phone}</a></p>
          </div>
        </m.form>
      )}
    </AnimatePresence>
  );
}
