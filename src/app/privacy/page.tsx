import type { Metadata } from "next";
import { PageHero } from "@/components/inner/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Политика конфиденциальности" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Политика конфиденциальности" title="Как мы обращаемся с персональными данными" />
      <Section className="pt-0 md:pt-0">
        <div className="max-w-2xl rounded-[28px] border border-line bg-paper p-8 shadow-card">
          <p className="text-lg text-muted">В демо-версии формы никуда не отправляют данные: заявка собирается на устройстве и уходит только тогда, когда Вы сами откроете Telegram или позвоните.</p>
          <p className="mt-6 text-muted">Это демо-проект вымышленной клиники: реальной обработки персональных данных нет, текст политики приведён для примера.</p>
        </div>
      </Section>
    </>
  );
}
