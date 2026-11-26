"use client";

import { Star } from "lucide-react";
import * as m from "motion/react-m";
import { aspects, reviews, reviewSource } from "@/content/reviews";
import { site } from "@/content/site";
import { CountUp } from "../motion/CountUp";
import { Reveal } from "../motion/Reveal";
import { Section, SectionHead } from "../ui/Section";
import { ButtonLink } from "../ui/Button";

export function Reviews() {
  const list = reviews.slice(0, 8);
  return (
    <Section id="otzyvy">
      <SectionHead eyebrow="Отзывы" title="Что пишут пациенты на Яндекс Картах" accent={["пациенты"]} />
      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[32px] bg-brand p-8 text-white sm:p-10">
            <div className="flex items-end gap-3">
              <span className="font-display text-[88px] font-extrabold leading-none tracking-tighter"><CountUp to={5} decimals={1} /></span>
              <span className="mb-3 flex text-warm" role="img" aria-label="5 из 5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={20} fill="currentColor" />)}</span>
            </div>
            <p className="mt-3 text-white/85"><CountUp to={site.rating.ratings} duration={2} /> оценки · <CountUp to={site.rating.reviews} duration={2} /> отзыва · «Хорошее место 2026»</p>
          </div>
          <div className="mt-5 rounded-[28px] border border-line bg-paper p-7 shadow-card">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[.12em] text-muted">Положительные отзывы по темам</p>
            <ul className="space-y-4">
              {aspects.map((a, i) => (
                <li key={a.label}>
                  <div className="mb-1.5 flex justify-between text-[15px]"><span>{a.label}{a.count ? <span className="text-muted"> · {a.count}</span> : null}</span><span className="tnum font-bold">{a.share}%</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-line/70">
                    <m.div className="h-full origin-left rounded-full bg-brand" initial={{ scaleX: 0 }} whileInView={{ scaleX: a.share / 100 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="columns-1 gap-5 sm:columns-2 [&>li]:mb-5 [&>li]:break-inside-avoid">
          {list.map((r, i) => (
            <Reveal as="li" key={r.text} delay={(i % 2) * 0.1}>
              <figure className="rounded-[28px] border border-line bg-paper p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="mb-3 flex text-warm" aria-hidden>{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={15} fill="currentColor" />)}</div>
                <blockquote className="font-display text-[21px] font-bold leading-snug tracking-tight">«{r.text}»</blockquote>
                <figcaption className="mt-4 text-sm text-muted">{reviewSource}, {r.author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ButtonLink href={site.yandexReviews} variant="ghost">Все {site.rating.reviews} отзывов на Яндекс Картах</ButtonLink>
        <p className="text-sm text-muted">Цитаты перед публикацией сверим с оригиналами.</p>
      </div>
    </Section>
  );
}
