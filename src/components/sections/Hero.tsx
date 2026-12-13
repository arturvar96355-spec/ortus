import { Fragment } from "react";
import { Star } from "lucide-react";
import { site } from "@/content/site";
import { ImplantHero } from "../art/ImplantHero";
import { CountUp } from "../motion/CountUp";
import { Magnetic } from "../motion/Magnetic";
import { Reveal } from "../motion/Reveal";
import { BookButton } from "../ui/BookButton";
import { ButtonLink } from "../ui/Button";
import { tp } from "@/lib/typograph";

const WORDS = ["Сначала", "объясняем,", "потом\u00A0лечим"];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-8 md:pb-28 md:pt-14">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(15,91,82,.16),transparent)]" aria-hidden />
      <div className="pointer-events-none absolute -bottom-52 -left-32 -z-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(201,139,90,.18),transparent)]" aria-hidden />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.18fr_.82fr] lg:gap-8">
        <div>
          <p className="eyebrow mb-6 word-in" style={{ "--d": "0s" } as React.CSSProperties}>Стоматология в Новограде · с {site.since} года</p>
          <h1 className="text-[clamp(46px,7.1vw,104px)] font-extrabold leading-[.98] tracking-[-0.04em]" aria-label="Сначала объясняем, потом лечим">
            <span aria-hidden>
              {WORDS.map((w, i) => (
                <Fragment key={w}>
                  <span className="inline-block overflow-hidden pb-[.12em] -mb-[.12em] align-bottom">
                    <span className={`word-in relative inline-block ${i === 1 ? "text-brand" : ""}`} style={{ "--d": `${0.15 + i * 0.12}s` } as React.CSSProperties}>
                      {w}
                      {i === 1 && (
                        <svg viewBox="0 0 300 18" className="absolute -bottom-1 left-0 h-[.16em] w-full overflow-visible" preserveAspectRatio="none" aria-hidden>
                          <path d="M2 12 C 60 2, 120 16, 180 7 S 270 4, 298 9" fill="none" stroke="#c98b5a" strokeWidth="5" strokeLinecap="round" className="draw" style={{ "--len": 320, "--d": "1.1s" } as React.CSSProperties} />
                        </svg>
                      )}
                    </span>
                  </span>
                  {i < WORDS.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="word-in mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-[21px]" style={{ "--d": "0.3s" } as React.CSSProperties}>
            {tp("Стоматология в Новограде с 2012 года. КТ, хирурги, ортодонты и детские врачи — в одной клинике на ул. Сосновая, 12")}
          </p>
          <div className="word-in mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "0.45s" } as React.CSSProperties}>
              <Magnetic><ButtonLink href="#podbor" variant="lime" className="h-14 px-8 text-base">Подобрать врача</ButtonLink></Magnetic>
              <BookButton variant="ghost" className="h-14 px-7 text-base">Записаться на консультацию</BookButton>
            </div>
          <div className="word-in" style={{ "--d": "0.55s" } as React.CSSProperties}>
            <a href="#otzyvy" className="mt-10 inline-flex items-center gap-4 rounded-full border border-line bg-white/80 py-2.5 pl-3 pr-6 shadow-card backdrop-blur transition hover:border-brand/50">
              <span className="flex size-11 items-center justify-center rounded-full bg-soft text-brand"><Star size={20} fill="currentColor" /></span>
              <span className="leading-tight">
                <span className="block font-display text-[26px] font-extrabold tracking-tight">{String(site.rating.value).replace(".", ",")} <span className="mx-1 text-muted/50">·</span> <CountUp to={site.rating.ratings} startOnMount duration={2.2} /> <span className="text-[15px] font-semibold text-muted">оценки</span></span>
                <span className="block text-[13px] text-muted">отзывы пациентов (демо-данные)</span>
              </span>
            </a>
          </div>
        </div>

        <div className="relative">
          <ImplantHero />
          <Reveal delay={1.2} className="absolute -left-2 hidden max-w-[200px] rounded-2xl bg-white px-4 py-3 text-[14px] font-semibold shadow-lift sm:block lg:-left-12 top-[50%]">
            КТ — в день обращения
            <span className="mt-0.5 block text-[12px] font-normal text-muted">Свой томограф</span>
          </Reveal>
          <Reveal delay={1.4} className="absolute -right-2 -bottom-4 hidden max-w-[220px] rounded-2xl bg-white px-4 py-3 text-[14px] font-semibold shadow-lift sm:block lg:-right-4">
            Снимок — на экране
            <span className="mt-0.5 block text-[12px] font-normal text-muted">Врач объяснит, что на нём видно</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
