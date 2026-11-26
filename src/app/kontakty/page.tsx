import type { Metadata } from "next";
import { Car, Clock, MapPin, Phone, Send, TrainFront } from "lucide-react";
import { site } from "@/content/site";
import { telLink } from "@/lib/booking";
import { MapArt } from "@/components/art/MapArt";
import { PageHero } from "@/components/inner/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Txt } from "@/components/ui/Txt";
import { BookingSection } from "@/components/sections/BookingSection";

export const metadata: Metadata = { title: "Контакты и как добраться", description: "Казань, ул. Восход, 16. Метро «Яшьлек», парковка. Концепт сайта." };

export default function Page() {
  const rows = [
    { icon: MapPin, title: "Адрес", body: <a href={site.routeUrl} className="hover:text-brand" target="_blank" rel="noopener noreferrer">{site.address}</a> },
    { icon: TrainFront, title: "Как добраться", body: <>{site.metro}. {site.metroNote}</> },
    { icon: Car, title: "Парковка", body: site.parking },
    { icon: Clock, title: "Режим работы", body: <Txt>{site.hoursText}</Txt> },
    { icon: Phone, title: "Телефон", body: <><a href={telLink(site.phoneDigits)} className="tnum font-semibold hover:text-brand">{site.phone}</a><br /><span className="text-sm text-muted"><Txt>{site.phoneNote}</Txt></span></> },
    { icon: Send, title: "Мессенджеры", body: <><a className="hover:text-brand" href={site.telegramUrl} target="_blank" rel="noopener noreferrer">Telegram @{site.telegram}</a> · <a className="hover:text-brand" href={site.max} target="_blank" rel="noopener noreferrer">MAX</a> · <a className="hover:text-brand" href={site.vk} target="_blank" rel="noopener noreferrer">VK</a> · <Txt>{site.whatsapp}</Txt></> },
  ];
  return (
    <>
      <PageHero eyebrow="Контакты" title="Ждём Вас на ул. Восход, 16" accent={["Восход,"]} />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <ul className="space-y-3">
            {rows.map((r) => (
              <li key={r.title} className="flex gap-5 rounded-3xl border border-line bg-paper p-5 shadow-card">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-soft text-brand"><r.icon size={22} /></span>
                <div><p className="text-[13px] font-semibold uppercase tracking-[.12em] text-muted">{r.title}</p><p className="mt-1 text-[17px]">{r.body}</p></div>
              </li>
            ))}
            <li className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href={site.routeUrl}>Яндекс Карты</ButtonLink>
              <ButtonLink href={site.naviUrl} variant="ghost">Навигатор</ButtonLink>
            </li>
          </ul>
          <div className="min-h-[360px] overflow-hidden rounded-[36px] border border-line shadow-card"><MapArt /></div>
        </div>
        <p className="mt-8 text-sm text-muted"><Txt>{site.legal}</Txt></p>
      </Section>
      <BookingSection />
    </>
  );
}
