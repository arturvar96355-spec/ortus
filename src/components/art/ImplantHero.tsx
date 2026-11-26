"use client";

import * as m from "motion/react-m";
import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useReduce } from "@/lib/useReduce";

const EASE = [0.22, 1, 0.36, 1] as const;

const CROWN = "M100 120 C92 70 110 28 150 26 C170 24 185 34 190 36 C195 34 210 24 230 26 C270 28 288 70 280 120 C278 138 262 148 190 148 C118 148 102 138 100 120 Z";
const ABUT = "M156 150 L224 150 L212 192 L168 192 Z";
const SCREW = "M164 200 L216 200 L209 392 Q190 412 171 392 Z";

/** Линейный имплант: имплант → абатмент → коронка за 1,4 с, дальше «дышит». */
export function ImplantHero() {
  const reduce = useReduce();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const par = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const part = (delay: number, from: number) =>
    reduce
      ? { initial: false as const }
      : { initial: { y: from, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.7, delay, ease: EASE } };
  const line = (delay: number) =>
    reduce
      ? { initial: false as const }
      : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.9, delay, ease: EASE } };

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[520px]">
      <m.div style={reduce ? undefined : { y: par }} className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[radial-gradient(120%_90%_at_50%_0%,#6f507d_0%,#41304f_55%,#2b1f36_100%)] shadow-[0_50px_90px_-40px_rgba(43,31,54,.8)]">
        {/* миллиметровка */}
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(169,198,232,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(169,198,232,.14) 1px,transparent 1px)", backgroundSize: "36px 36px", maskImage: "radial-gradient(70% 60% at 50% 45%,#000,transparent)" }} />
        {/* линия сканера */}
        <div className="absolute inset-x-0 top-0 h-1/3 scan-line" aria-hidden>
          <div className="h-full w-full bg-gradient-to-b from-transparent via-mint/10 to-mint/25" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-mint/70 shadow-[0_0_18px_4px_rgba(169,198,232,.55)]" />
        </div>

        <svg viewBox="0 0 380 460" className="absolute inset-0 h-full w-full" role="img" aria-label="Схема импланта: имплант, абатмент и коронка">
          <defs>
            <linearGradient id="bone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a9c6e8" stopOpacity=".22" />
              <stop offset="1" stopColor="#a9c6e8" stopOpacity=".05" />
            </linearGradient>
            <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#a9c6e8" opacity=".45" /></pattern>
          </defs>

          {/* кость */}
          <m.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <path d="M28 214 Q60 196 126 200 L160 202 L220 202 L254 200 Q320 196 352 214 L352 430 Q190 452 28 430 Z" fill="url(#bone)" stroke="#a9c6e8" strokeOpacity=".5" strokeWidth="1.5" />
            <path d="M28 214 Q60 196 126 200 L160 202 L220 202 L254 200 Q320 196 352 214 L352 430 Q190 452 28 430 Z" fill="url(#dots)" opacity=".6" />
          </m.g>

          <g className="breathe" style={{ transformOrigin: "190px 230px" }}>
            {/* имплант */}
            <m.g {...part(0.1, 60)}>
              <m.path d={SCREW} fill="rgba(255,255,255,.08)" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" {...line(0.1)} />
              {[218, 240, 262, 284, 306, 328, 350, 372].map((y) => (
                <path key={y} d={`M${166 + (y - 200) * 0.04} ${y} L${214 - (y - 200) * 0.04} ${y + 9}`} stroke="#a9c6e8" strokeWidth="2" strokeLinecap="round" />
              ))}
              <path d="M190 206 V392" stroke="#fff" strokeOpacity=".25" strokeDasharray="3 6" />
            </m.g>
            {/* абатмент */}
            <m.g {...part(0.45, -46)}>
              <m.path d={ABUT} fill="rgba(169,198,232,.18)" stroke="#a9c6e8" strokeWidth="2.2" strokeLinejoin="round" {...line(0.45)} />
            </m.g>
            {/* коронка */}
            <m.g {...part(0.8, -100)}>
              <m.path d={CROWN} fill="rgba(255,255,255,.92)" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" {...line(0.8)} />
              <path d="M120 60 Q132 44 156 42" stroke="#6f507d" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M190 40 V74" stroke="#6f507d" strokeOpacity=".18" strokeWidth="2" strokeLinecap="round" />
            </m.g>
          </g>

          {/* выноски */}
          <m.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }} fill="none" stroke="#a9c6e8" strokeWidth="1.2" strokeOpacity=".8">
            <path d="M284 86 H336" /><circle cx="282" cy="86" r="3" fill="#a9c6e8" />
            <path d="M226 170 H336" /><circle cx="226" cy="170" r="3" fill="#a9c6e8" />
            <path d="M214 300 H336" /><circle cx="214" cy="300" r="3" fill="#a9c6e8" />
          </m.g>
          <g fontFamily="var(--font-sans)" fontSize="13" fontWeight="600" fill="#eef4fc">
            <text x="322" y="76" textAnchor="middle">Коронка</text>
            <text x="322" y="160" textAnchor="middle">Абатмент</text>
            <text x="322" y="290" textAnchor="middle">Имплант</text>
          </g>
        </svg>

        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold tracking-wide text-white/90 backdrop-blur">
          <span className="size-1.5 rounded-full bg-mint shadow-[0_0_10px_2px_rgba(169,198,232,.9)]" /> КТ · схема
        </div>
        <div className="absolute bottom-4 left-5 max-w-[52%] text-[11px] leading-tight text-white/55">Схематичная иллюстрация, не снимок пациента</div>
      </m.div>
    </div>
  );
}
