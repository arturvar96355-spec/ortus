"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { implantSteps } from "@/content/services";
import { cn } from "@/lib/utils";
import { tp } from "@/lib/typograph";
import { useReduce } from "@/lib/useReduce";
import { JawScene } from "../art/JawScene";
import { Txt } from "../ui/Txt";

const N = implantSteps.length;
const PIN_MQ = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function StageCard({ i }: { i: number }) {
  const s = implantSteps[i];
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduce = useReduce();
  const p = useMotionValue((i + 0.02) / N);
  const end = (i + 0.86) / N;

  useEffect(() => {
    if (reduce) { p.set(end); return; }
    if (!inView) return;
    const c = animate(p, end, { duration: 2.4, ease: [0.45, 0, 0.2, 1] });
    return () => c.stop();
  }, [inView, reduce, p, end]);

  return (
    <li ref={ref} className="overflow-hidden rounded-[28px] border border-white/12 bg-white/[.04]">
      <div className="aspect-[640/520] bg-[radial-gradient(100%_80%_at_50%_0%,rgba(169,198,232,.12),transparent)]"><JawScene p={p} /></div>
      <div className="p-6">
        <p className="font-display text-sm font-bold tracking-[.14em] text-mint">ЭТАП {String(i + 1).padStart(2, "0")}</p>
        <h3 className="mt-2 text-2xl">{s.title}</h3>
        <p className="mt-2 text-white/70"><Txt>{s.text}</Txt></p>
      </div>
    </li>
  );
}

export function DigitalImplant() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const p = useMotionValue(0);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const unsub = p.on("change", (v) => setStage(Math.min(N - 1, Math.floor(v * N))));
    const mm = gsap.matchMedia();
    mm.add(PIN_MQ, () => {
      stRef.current = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => p.set(self.progress),
      });
      return () => { stRef.current?.kill(); stRef.current = null; p.set(0); };
    });
    return () => { unsub(); mm.revert(); };
  }, [p]);

  function goTo(i: number) {
    const st = stRef.current;
    if (!st) return;
    const y = st.start + (st.end - st.start) * ((i + 0.5) / N);
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <section id="cifrovaya-implantaciya" className="on-dark relative bg-deep text-white" aria-labelledby="di-title">
      {/* десктоп: pin + scrub */}
      <div ref={pinRef} className="scene-pin relative h-svh min-h-[640px] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(rgba(169,198,232,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(169,198,232,.07) 1px,transparent 1px)", backgroundSize: "48px 48px" }} aria-hidden />
        <div className="container-x relative grid h-full items-center gap-10 pb-6 pt-24 lg:grid-cols-[1.12fr_.88fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[760px]">
            <div className="aspect-[640/520] max-h-[calc(100svh-150px)] w-full overflow-hidden rounded-[32px] border border-white/14 bg-[radial-gradient(100%_90%_at_50%_0%,rgba(169,198,232,.14),rgba(43,31,54,0)_70%)] shadow-[0_40px_90px_-40px_rgba(0,0,0,.7)]">
              <JawScene p={p} />
            </div>
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/35 px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur" aria-hidden>
              <span className="tnum text-mint">{String(stage + 1).padStart(2, "0")}</span><span>{implantSteps[stage].title}</span>
            </div>
            <p className="mt-3 text-[12px] text-white/50">Схематичная иллюстрация этапов, не снимок пациента</p>
          </div>
          <div>
            <p className="eyebrow mb-4">Цифровая имплантация</p>
            <h2 id="di-title" className="text-[clamp(30px,3.8vw,54px)]">{tp("Как это работает — шаг за шагом")}</h2>
            <ol className="mt-8 space-y-1.5">
              {implantSteps.map((s, i) => {
                const on = i === stage;
                return (
                  <li key={s.title}>
                    <button type="button" onClick={() => goTo(i)} aria-current={on ? "step" : undefined} className={cn("group flex w-full gap-5 rounded-2xl px-4 py-3 text-left transition-all duration-500", on ? "bg-white/[.07]" : "hover:bg-white/[.04]")}>
                      <span className={cn("font-display text-lg font-extrabold tnum transition-colors", on ? "text-mint" : "text-white/35")}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1">
                        <span className={cn("block font-display text-[19px] font-bold leading-tight transition-colors", on ? "text-white" : "text-white/55")}>{s.title}</span>
                        <span className={cn("grid transition-all duration-500", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                          <span className="overflow-hidden"><span className="mt-1.5 block pr-2 text-[15px] leading-snug text-white/72"><Txt>{s.text}</Txt></span></span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <div className="h-full origin-left rounded-full bg-mint transition-transform duration-300" style={{ transform: `scaleX(${(stage + 1) / N})` }} />
            </div>
          </div>
        </div>
      </div>

      {/* мобильный / reduced-motion: карточки */}
      <div className="scene-cards container-x py-20">
        <p className="eyebrow mb-4">Цифровая имплантация</p>
        <h2 className="text-[clamp(32px,8vw,48px)]">Как это работает — шаг за шагом</h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2">{implantSteps.map((_, i) => <StageCard key={i} i={i} />)}</ol>
        <p className="mt-4 text-[12px] text-white/50">Схематичная иллюстрация этапов, не снимок пациента</p>
      </div>
    </section>
  );
}
