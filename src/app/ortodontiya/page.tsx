import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { ServicePage } from "@/components/inner/ServicePage";

export const metadata: Metadata = { title: "Ортодонтия: брекеты и элайнеры", description: "Брекеты или элайнеры: консультация ортодонта, диагностика и распечатанные варианты лечения. Демо-проект." };

export default function Page() {
  return <ServicePage page={pages["ortodontiya"]} />;
}
