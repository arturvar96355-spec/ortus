import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHead } from "../ui/Section";
import { DoctorsRibbon } from "../widgets/DoctorsRibbon";

export function DoctorsSection() {
  return (
    <Section id="vrachi" className="overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow="Врачи" title="Те, кто объясняет и лечит" accent={["объясняет"]} lead="Хирурги-имплантологи, терапевты, ортодонты и детские врачи. Фото, стаж и регалии добавим вместе с клиникой." />
        <Link href="/vrachi/" className="group mb-12 inline-flex items-center gap-2 text-[17px] font-semibold text-brand md:mb-16">Все врачи <ArrowRight size={18} className="transition-transform group-hover:translate-x-1.5" /></Link>
      </div>
      <DoctorsRibbon />
    </Section>
  );
}
