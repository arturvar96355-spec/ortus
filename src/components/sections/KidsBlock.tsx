import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { byDirection, fullName } from "@/content/doctors";
import { reviews, reviewSource } from "@/content/reviews";
import { Reveal } from "../motion/Reveal";
import { Monogram } from "../ui/Monogram";
import { Headline } from "../motion/Headline";
import { Txt } from "../ui/Txt";

const quote = reviews.find((r) => r.topic === "дети")!;

export function KidsBlock() {
  const docs = byDirection("kids");
  return (
    <section id="detyam" className="relative overflow-hidden bg-warm-soft py-20 md:py-28">
      <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -right-24 -top-24 size-[460px] text-warm/25">
        <circle cx="200" cy="200" r="190" fill="currentColor" />
      </svg>
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[.14em] text-[#7d4a22]">Детям</p>
          <Headline text="Знакомство — сначала. Лечение — потом" className="text-[clamp(34px,5vw,62px)]" accent={["Знакомство"]} />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg text-[#6b4a2d]"><Txt>Детские врачи, детская комната и мягкий тон. Ребёнок сначала привыкает к кабинету и врачу, а родители получают понятный план. Пока Вы ждёте — чай и кофе.</Txt></p>
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="mt-8 flex flex-wrap gap-4">
              {docs.map((d) => (
                <li key={d.id} className="flex items-center gap-3 rounded-full bg-white/80 py-2 pl-2 pr-5 shadow-card">
                  <Monogram d={d} className="size-12 text-base" /><span className="text-[15px] font-semibold leading-tight">{fullName(d)}<span className="block text-[13px] font-normal text-muted">{d.roles[0]}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3}>
            <Link href="/detskaya/" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-warm px-7 py-4 text-[16px] font-semibold text-white transition hover:bg-[#b87a49]">Подробнее для родителей <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <figure className="relative rounded-[36px] bg-white p-8 shadow-lift sm:p-10">
            <svg viewBox="0 0 40 30" className="mb-6 h-8 text-warm" fill="currentColor" aria-hidden><path d="M0 30V17C0 7 5 1 15 0v6C10 7 8 10 8 14h7v16H0zm22 0V17c0-10 5-16 15-17v6c-5 1-7 4-7 8h7v16H22z" /></svg>
            <blockquote className="font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight tracking-tight">«{quote.text}»</blockquote>
            <figcaption className="mt-6 text-muted">{reviewSource}, {quote.author}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
