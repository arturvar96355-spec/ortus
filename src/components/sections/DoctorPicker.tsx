import { Section, SectionHead } from "../ui/Section";
import { Triage } from "../widgets/Triage";

export function DoctorPicker() {
  return (
    <Section id="podbor" className="pt-16 md:pt-24">
      <SectionHead eyebrow="Подбор врача" title="Расскажите, что беспокоит — подскажем, к кому идти" accent={["подскажем,"]} lead="Два вопроса. Без диагнозов: только с чего обычно начинают и какие врачи с этим работают." />
      <Triage />
    </Section>
  );
}
