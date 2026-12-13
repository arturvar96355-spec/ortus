import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { ServicePage } from "@/components/inner/ServicePage";
import { DigitalImplant } from "@/components/sections/DigitalImplant";
import { PriceSection } from "@/components/sections/PriceSection";

export const metadata: Metadata = { title: "Цифровая имплантация зубов", description: "Консультация и КТ в день обращения, 3D-шаблон, контрольная КТ, CAD/CAM-коронка. Демо-проект." };

export default function Page() {
  return <ServicePage page={pages.implantaciya} extra={<><DigitalImplant /><PriceSection /></>} />;
}
