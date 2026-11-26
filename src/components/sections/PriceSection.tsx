import { ImplantCalculator } from "../widgets/ImplantCalculator";
import { Section, SectionHead } from "../ui/Section";

export function PriceSection() {
  return (
    <Section id="cena" className="bg-white/50">
      <SectionHead eyebrow="Что входит в цену" title="Из чего складывается цена имплантации" accent={["цена"]} lead="Соберите вариант — посмотрите, что входит, какие этапы и сколько по времени. Рассрочку и налоговый вычет покажем сразу." />
      <ImplantCalculator />
    </Section>
  );
}
