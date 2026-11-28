import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { DoctorPicker } from "@/components/sections/DoctorPicker";
import { DigitalImplant } from "@/components/sections/DigitalImplant";
import { PriceSection } from "@/components/sections/PriceSection";
import { PlanSection } from "@/components/sections/PlanSection";
import { Directions } from "@/components/sections/Directions";
import { Service } from "@/components/sections/Service";
import { Painless } from "@/components/sections/Painless";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { Reviews } from "@/components/sections/Reviews";
import { KidsBlock } from "@/components/sections/KidsBlock";
import { Location } from "@/components/sections/Location";
import { BookingSection } from "@/components/sections/BookingSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <DoctorPicker />
      <DigitalImplant />
      <PriceSection />
      <PlanSection />
      <Directions />
      <Painless />
      <Service />
      <DoctorsSection />
      <BeforeAfterSection />
      <Reviews />
      <KidsBlock />
      <Location />
      <BookingSection />
    </>
  );
}
