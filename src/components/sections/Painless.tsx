import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { reviews, reviewSource } from "@/content/reviews";
import { Reveal } from "../motion/Reveal";
import { Section, SectionHead } from "../ui/Section";
import { Txt } from "../ui/Txt";

const quotes = ["Лечусь без страха и боли.", "Вылечили сыну два зуба, без слез."].map((t) => reviews.find((r) => r.text === t)!);

export function Painless() {
  return (
    <Section id="bez-boli" className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <SectionHead eyebrow="Без боли и без страха" title="Если Вы давно откладываете визит — это нормально" className="mb-8 md:mb-8" />
          <Reveal delay={0.1}>
            <p className="max-w-lg text-lg text-muted"><Txt>В клинике есть анестезия, седация и анестезиолог. Врач заранее расскажет, как всё пройдёт, и ответит на любые вопросы. Через день после операции мы звоним — узнать, как Вы себя чувствуете.</Txt></p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link href="/lechenie-bez-boli/" className="group mt-8 inline-flex items-center gap-2 text-[17px] font-semibold text-brand">
              Про седацию и анестезию <ArrowRight size={18} className="transition-transform group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>

        <div className="relative">
          <svg viewBox="0 0 400 400" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-0 size-[min(120%,560px)] -translate-x-1/2 -translate-y-1/2 text-brand/15">
            {[60, 110, 160, 210].map((r, i) => (
              <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="2" className="breathe" style={{ animationDelay: `${i * 0.6}s`, transformOrigin: "200px 200px" }} />
            ))}
          </svg>
          <ul className="relative grid gap-5 sm:grid-cols-2">
            {quotes.map((q, i) => (
              <Reveal as="li" key={q.text} delay={i * 0.12} className={i === 1 ? "sm:mt-12" : ""}>
                <figure className="h-full rounded-[28px] border border-line bg-paper p-7 shadow-card">
                  <svg viewBox="0 0 40 30" className="mb-5 h-7 text-brand" fill="currentColor" aria-hidden><path d="M0 30V17C0 7 5 1 15 0v6C10 7 8 10 8 14h7v16H0zm22 0V17c0-10 5-16 15-17v6c-5 1-7 4-7 8h7v16H22z" /></svg>
                  <blockquote className="font-display text-[24px] font-bold leading-[1.2] tracking-tight">«{q.text}»</blockquote>
                  <figcaption className="mt-5 text-sm text-muted">{reviewSource}, {q.author}</figcaption>
                </figure>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.3} className="sm:col-span-2">
              <div className="rounded-[28px] border border-dashed border-warm/70 bg-warm-soft/40 p-6 text-[15px] text-[#8a5a33]"><Txt>[ещё одна цитата пациента, который боялся — сверить с оригиналом]</Txt></div>
            </Reveal>
          </ul>
        </div>
      </div>
    </Section>
  );
}
