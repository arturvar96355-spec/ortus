import { site } from "@/content/site";
import { trust } from "@/content/services";
import { Txt } from "../ui/Txt";

function Items() {
  return (
    <>
      {trust.map((t) => (
        <li key={t.title} className="flex items-center gap-4 pr-14">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-soft text-brand">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <span className="whitespace-nowrap font-display text-[22px] font-bold tracking-tight">{t.title}<span className="ml-3 text-[15px] font-medium text-muted">{t.text}</span></span>
        </li>
      ))}
    </>
  );
}

export function TrustStrip() {
  return (
    <section className="border-y border-line bg-white/60" aria-label="Почему нам доверяют">
      <div className="marquee overflow-hidden py-6" aria-hidden={false}>
        <ul className="marquee-track flex">
          <Items /><Items />
        </ul>
      </div>
      <div className="container-x pb-6 text-center text-[14px] text-muted">
        <Txt>{site.awards.join(" · ")}</Txt> <Txt>{site.awardsNote}</Txt>
      </div>
    </section>
  );
}
