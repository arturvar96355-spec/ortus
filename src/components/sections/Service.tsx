import { BellRing, Coffee, MessageCircle, PhoneCall, UserRoundCheck, Baby } from "lucide-react";
import { Reveal } from "../motion/Reveal";
import { Section, SectionHead } from "../ui/Section";

const items = [
  { icon: BellRing, title: "Напомним", text: "SMS и звонком — о визите не забудете." },
  { icon: MessageCircle, title: "Подтвердим", text: "Запись подтверждаем в мессенджере." },
  { icon: UserRoundCheck, title: "Куратор лечения", text: "Один человек знает весь Ваш план." },
  { icon: PhoneCall, title: "Позвоним после операции", text: "На следующий день — узнать, как Вы." },
  { icon: Coffee, title: "Чай и кофе", text: "Пока ждёте — тепло и спокойно." },
  { icon: Baby, title: "Детская комната", text: "Пока взрослые лечатся, дети заняты." },
];

export function Service() {
  return (
    <Section className="pt-0 md:pt-0">
      <SectionHead eyebrow="Сервис" title="Мелочи, которые замечают пациенты" accent={["замечают"]} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal as="li" key={it.title} delay={(i % 3) * 0.08}>
            <div className="group flex h-full gap-5 rounded-[28px] border border-line bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-soft text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"><it.icon size={26} /></span>
              <div><h3 className="text-[21px]">{it.title}</h3><p className="mt-1 text-muted">{it.text}</p></div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
