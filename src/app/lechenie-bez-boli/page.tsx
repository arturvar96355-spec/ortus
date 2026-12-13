import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { ServicePage } from "@/components/inner/ServicePage";

export const metadata: Metadata = { title: "Лечение без боли: седация и анестезия", description: "Анестезия, седация и анестезиолог в клинике. Для тех, кто боится стоматологов. Демо-проект." };

export default function Page() {
  return <ServicePage page={pages["lechenie-bez-boli"]} />;
}
