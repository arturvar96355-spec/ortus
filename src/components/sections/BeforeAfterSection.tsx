import { Section, SectionHead } from "../ui/Section";
import { LazyBeforeAfter } from "../widgets/Lazy";

export function BeforeAfterSection() {
  return (
    <Section id="do-posle" className="bg-white/50">
      <SectionHead eyebrow="До и после" title="Результат, который можно сравнить" accent={["сравнить"]} lead="Потяните ползунок или нажмите стрелки на клавиатуре. Это иллюстрации-примеры — в реальном проекте здесь работы клиники с согласия пациентов." />
      <LazyBeforeAfter />
    </Section>
  );
}
