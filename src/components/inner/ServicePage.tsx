import { Check } from "lucide-react";
import type { InnerPage } from "@/content/pages";
import { byDirection } from "@/content/doctors";
import { reviews, reviewSource } from "@/content/reviews";
import { priceGroups } from "@/content/prices";
import { Reveal } from "../motion/Reveal";
import { BookButton } from "../ui/BookButton";
import { ButtonLink } from "../ui/Button";
import { Price } from "../ui/Price";
import { Section, SectionHead } from "../ui/Section";
import { Txt } from "../ui/Txt";
import { BookingSection } from "../sections/BookingSection";
import { DoctorCard } from "../widgets/DoctorsRibbon";
import { PageHero } from "./PageHero";
import { cn } from "@/lib/utils";

export function ServicePage({ page, extra }: { page: InnerPage; extra?: React.ReactNode }) {
  const docs = byDirection(page.doctorDirection);
  const group = priceGroups.find((g) => g.id === page.priceGroup);
  const quotes = page.quotes.map((t) => reviews.find((r) => r.text === t)).filter((r): r is NonNullable<typeof r> => !!r);
  const warm = page.warm;

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        warm={warm}
        aside={
          <dl className={cn("rounded-[32px] p-7 shadow-card", warm ? "bg-white" : "bg-paper border border-line")}>
            {page.facts.map((f) => (
              <div key={f.k} className="border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                <dt className="text-[13px] font-semibold uppercase tracking-[.12em] text-muted">{f.k}</dt>
                <dd className="mt-1 text-[17px]"><Txt>{f.v}</Txt></dd>
              </div>
            ))}
          </dl>
        }
      >
        <BookButton prefill={{ direction: page.direction }} className={cn("h-14 px-8", warm && "!bg-warm hover:!bg-[#b87a49]")}>Записаться на консультацию</BookButton>
        <ButtonLink href="#vrachi-napravleniya" variant="ghost" className="h-14 px-7">Врачи направления</ButtonLink>
      </PageHero>

      <Section>
        <SectionHead eyebrow="Как проходит" title="Шаг за шагом — без сюрпризов" />
        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {page.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-[28px] border border-line bg-paper p-7 shadow-card">
                <span className={cn("grid size-12 place-items-center rounded-full font-display text-lg font-extrabold text-white", warm ? "bg-warm" : "bg-brand")}>{i + 1}</span>
                <h3 className="mt-5 text-[24px]">{s.title}</h3>
                <p className="mt-2 text-muted"><Txt>{s.text}</Txt></p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {extra}

      <Section className="bg-white/50">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead eyebrow="Что входит" title={page.includesTitle} className="mb-8 md:mb-8" />
            <ul className="space-y-3">
              {page.includes.map((x, i) => (
                <Reveal as="li" key={x} delay={i * 0.05}>
                  <span className="flex items-center gap-4 rounded-2xl border border-line bg-paper px-5 py-4 text-[17px] shadow-card">
                    <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", warm ? "bg-warm-soft text-warm" : "bg-soft text-brand")}><Check size={17} strokeWidth={3} /></span>
                    <Txt>{x}</Txt>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Цены «от»" title="Сколько это стоит" className="mb-8 md:mb-8" />
            <div className="rounded-[28px] border border-line bg-paper p-3 shadow-card">
              {group?.rows.map((r) => (
                <div key={r.id} className="flex items-start justify-between gap-4 border-b border-line px-4 py-4 last:border-0">
                  <div><p className="text-[17px] font-semibold">{r.title}</p>{r.note && <p className="text-sm text-muted"><Txt>{r.note}</Txt></p>}</div>
                  <p className="shrink-0 pt-0.5 font-semibold"><Price from={r.from} /></p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted">Имеются противопоказания, необходима консультация специалиста. Актуальный прайс подтвердит клиника.</p>
          </div>
        </div>
      </Section>

      <Section id="vrachi-napravleniya">
        <SectionHead eyebrow="Врачи направления" title="Кто будет Вас лечить" />
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
          {docs.slice(0, 8).map((d) => <li key={d.id} className="flex [&>article]:w-full"><DoctorCard d={d} /></li>)}
        </ul>
      </Section>

      {quotes.length > 0 && (
        <Section className={warm ? "bg-warm-soft" : "bg-white/50"}>
          <SectionHead eyebrow="Пациенты пишут" title="Из отзывов на Яндекс Картах" />
          <ul className="grid gap-5 md:grid-cols-3">
            {quotes.map((q, i) => (
              <Reveal as="li" key={q.text} delay={i * 0.1}>
                <figure className="h-full rounded-[28px] bg-white p-7 shadow-card">
                  <blockquote className="font-display text-[23px] font-bold leading-snug tracking-tight">«{q.text}»</blockquote>
                  <figcaption className="mt-5 text-sm text-muted">{reviewSource}, {q.author}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <BookingSection />
    </>
  );
}
