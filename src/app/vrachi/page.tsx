import type { Metadata } from "next";
import { PageHero } from "@/components/inner/PageHero";
import { Section } from "@/components/ui/Section";
import { DoctorsRibbon } from "@/components/widgets/DoctorsRibbon";
import { BookingSection } from "@/components/sections/BookingSection";
import { doctors } from "@/content/doctors";

export const metadata: Metadata = { title: "Врачи", description: "Хирурги-имплантологи, терапевты, ортодонты и детские врачи клиники «Ортус». Концепт сайта." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Врачи" title="Врачи, которые сначала объясняют" accent={["объясняют"]} lead={`${doctors.length} специалистов в одной клинике. Фото, стаж и регалии — [от клиента]`} />
      <Section className="pt-0 md:pt-0"><DoctorsRibbon all /></Section>
      <BookingSection />
    </>
  );
}
