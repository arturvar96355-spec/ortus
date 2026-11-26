import { Section, SectionHead } from "../ui/Section";
import { PlanBuilder } from "../widgets/PlanBuilder";

export function PlanSection() {
  return (
    <Section id="plan">
      <SectionHead eyebrow="План лечения" title="Большой план — не приговор. Это порядок действий" accent={["порядок"]} lead="Объясняем, из чего он состоит: что срочно, что можно сохранить, что восстановить позже. Показываем весь путь, а Вы решаете, в каком темпе идти." />
      <PlanBuilder />
    </Section>
  );
}
