import { Car, MapPin, Navigation, TrainFront } from "lucide-react";
import { site } from "@/content/site";
import { MapArt } from "../art/MapArt";
import { Reveal } from "../motion/Reveal";
import { ButtonLink } from "../ui/Button";
import { Section, SectionHead } from "../ui/Section";
import { Txt } from "../ui/Txt";

export function Location() {
  return (
    <Section id="kak-dobratsya">
      <div className="grid items-stretch gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div className="flex flex-col">
          <SectionHead eyebrow="Как добраться" title={site.address} className="mb-8 md:mb-8" />
          <ul className="space-y-5 text-[17px]">
            <Reveal as="li"><span className="flex gap-4"><TrainFront className="mt-1 shrink-0 text-brand" size={22} /><span>{site.metro}<br /><span className="text-muted">{site.metroNote}</span></span></span></Reveal>
            <Reveal as="li" delay={0.08}><span className="flex gap-4"><Car className="mt-1 shrink-0 text-brand" size={22} /><span>{site.parking}</span></span></Reveal>
            <Reveal as="li" delay={0.16}><span className="flex gap-4"><MapPin className="mt-1 shrink-0 text-brand" size={22} /><span><Txt>{site.hoursText}</Txt></span></span></Reveal>
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={site.routeUrl}><MapPin size={18} />Яндекс Карты</ButtonLink>
            <ButtonLink href={site.naviUrl} variant="ghost"><Navigation size={18} />Навигатор</ButtonLink>
          </div>
        </div>
        <Reveal className="min-h-[320px] overflow-hidden rounded-[36px] border border-line shadow-card"><MapArt /></Reveal>
      </div>
    </Section>
  );
}
