import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { ServicePage } from "@/components/inner/ServicePage";

export const metadata: Metadata = { title: "Детская стоматология в Казани", description: "Детские врачи, детская комната и мягкий тон. Сначала знакомство — потом лечение. Концепт сайта." };

export default function Page() {
  return <ServicePage page={pages["detskaya"]} />;
}
