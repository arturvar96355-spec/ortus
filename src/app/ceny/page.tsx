import type { Metadata } from "next";
import { Banknote, Receipt, Layers } from "lucide-react";
import { installment, priceGroups, taxDeductionText } from "@/content/prices";
import { PageHero } from "@/components/inner/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Price } from "@/components/ui/Price";
import { Section, SectionHead } from "@/components/ui/Section";
import { Txt } from "@/components/ui/Txt";
import { PlanSection } from "@/components/sections/PlanSection";
import { BookingSection } from "@/components/sections/BookingSection";

export const metadata: Metadata = { title: "Цены «от»", description: "Цены «от» на одной странице, рассрочка и налоговый вычет. Концепт сайта." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Цены" title="Все цены «от» — на одной странице" accent={["«от»"]} lead="Показываем, из чего складывается стоимость, и как можно разбить лечение на этапы. Точную сумму врач называет после осмотра и снимка. Суммы клиника добавит сама — [актуальный прайс — от клиента]" />

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-5 lg:grid-cols-2">
          {priceGroups.map((g, gi) => (
            <Reveal key={g.id} delay={(gi % 2) * 0.08}>
              <div className="h-full rounded-[32px] border border-line bg-paper p-6 shadow-card sm:p-8">
                <h2 className="text-[30px]">{g.title}</h2>
                <ul className="mt-4 divide-y divide-line">
                  {g.rows.map((r) => (
                    <li key={r.id} className="flex items-start justify-between gap-4 py-4">
                      <div><p className="text-[17px] font-semibold">{r.title}</p>{r.note && <p className="text-sm text-muted"><Txt>{r.note}</Txt></p>}</div>
                      <p className="shrink-0 pt-0.5 font-semibold"><Price from={r.from} /></p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">Имеются противопоказания, необходима консультация специалиста.</p>
      </Section>

      <Section className="bg-white/50">
        <SectionHead eyebrow="Как платить" title="Рассрочка, вычет и этапы" accent={["этапы"]} />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Banknote, title: "Рассрочка", text: installment.note },
            { icon: Receipt, title: "Налоговый вычет", text: taxDeductionText },
            { icon: Layers, title: "Лечение по этапам", text: "Весь план — на бумаге, но начинать можно с первого этапа. Врач объяснит, что срочно, а что может подождать." },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-[28px] border border-line bg-paper p-7 shadow-card">
                <span className="grid size-14 place-items-center rounded-2xl bg-soft text-brand"><c.icon size={26} /></span>
                <h3 className="mt-5 text-[26px]">{c.title}</h3>
                <p className="mt-3 text-muted"><Txt>{c.text}</Txt></p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <PlanSection />
      <BookingSection />
    </>
  );
}
