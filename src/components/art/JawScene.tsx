"use client";

import * as m from "motion/react-m";
import { useTransform, type MotionValue } from "motion/react";

/** окно: 0 → 1 между a..b, держится до c, затухает до d */
function useWin(p: MotionValue<number>, a: number, b: number, c: number, d: number) {
  return useTransform(p, [a, b, c, d], [0, 1, 1, 0], { clamp: true });
}
function useRamp(p: MotionValue<number>, a: number, b: number, from: number, to: number) {
  return useTransform(p, [a, b], [from, to], { clamp: true });
}

const S = 1 / 6;
const MINT = "#8fe3cd";

/**
 * Сцена «цифровая имплантация». p ∈ [0..1] — прогресс, 6 этапов по 1/6.
 * 0 КТ · 1 подбор и 3D-шаблон · 2 операция · 3 контрольная КТ · 4 3D-скан · 5 коронка
 */
export function JawScene({ p }: { p: MotionValue<number> }) {
  // КТ (этап 0) и контрольная КТ (этап 3)
  const ct1 = useTransform(p, [0, S * 0.85, S * 1.12], [1, 1, 0], { clamp: true });
  const ct2 = useWin(p, S * 3 - 0.01, S * 3 + 0.02, S * 4 - 0.02, S * 4 + 0.03);
  const scan1Y = useRamp(p, 0, S, 0, 410);
  const scan2Y = useRamp(p, S * 3, S * 4, 0, 410);
  // шаблон и «призраки» (этап 1 и 2)
  const tpl = useWin(p, S * 0.8, S * 1.4, S * 2.5, S * 3);
  const ghost = useWin(p, S * 1.0, S * 1.3, S * 1.9, S * 2.1);
  // имплант входит (этап 2)
  const impY = useRamp(p, S * 2, S * 2.85, -190, 0);
  const impO = useRamp(p, S * 1.9, S * 2.2, 0, 1);
  // 3D-скан (этап 4)
  const scan3 = useWin(p, S * 4 - 0.01, S * 4 + 0.03, S * 5 - 0.02, S * 5 + 0.03);
  const laserX = useRamp(p, S * 4, S * 5, 120, 520);
  // коронка и абатмент (этап 5)
  const abutY = useRamp(p, S * 5, S * 5.5, -200, 0);
  const crownY = useRamp(p, S * 5.25, S * 5.95, -230, 0);
  const abutO = useRamp(p, S * 5, S * 5.2, 0, 1);
  const crownO = useRamp(p, S * 5.2, S * 5.45, 0, 1);
  const done = useRamp(p, S * 5.9, 1, 0, 1);

  return (
    <svg viewBox="0 0 640 520" className="h-full w-full" role="img" aria-label="Схематичная иллюстрация этапов цифровой имплантации">
      <defs>
        <linearGradient id="js-bone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset="1" stopColor="#fff" stopOpacity=".04" />
        </linearGradient>
        <pattern id="js-trab" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 14 L14 0" stroke="#fff" strokeOpacity=".08" /></pattern>
        <linearGradient id="js-scan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MINT} stopOpacity="0" /><stop offset="1" stopColor={MINT} stopOpacity=".35" />
        </linearGradient>
        <clipPath id="js-clip"><rect x="0" y="0" width="640" height="520" rx="8" /></clipPath>
      </defs>

      <g clipPath="url(#js-clip)">
        {/* десна и кость */}
        <path d="M0 262 Q80 244 150 252 L250 258 Q320 270 390 258 L490 252 Q570 244 640 262 V520 H0 Z" fill="url(#js-bone)" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
        <path d="M0 262 Q80 244 150 252 L250 258 Q320 270 390 258 L490 252 Q570 244 640 262 V520 H0 Z" fill="url(#js-trab)" />
        <path d="M0 262 Q80 244 150 252 L250 258 Q320 270 390 258 L490 252 Q570 244 640 262" fill="none" stroke="#c98b5a" strokeWidth="5" strokeOpacity=".8" strokeLinecap="round" />
        {/* лунка */}
        <path d="M296 262 L344 262 L338 392 Q320 408 302 392 Z" fill="#072e29" fillOpacity=".7" stroke="#fff" strokeOpacity=".22" strokeDasharray="4 5" />

        {/* соседние зубы */}
        {[{ x: 138 }, { x: 502 }].map((t) => (
          <g key={t.x} transform={`translate(${t.x} 0)`}>
            <path d="M-62 258 C-70 190 -56 120 -22 112 C0 108 6 120 0 120 C6 120 12 108 28 112 C58 120 70 190 62 258 Z" fill="#fff" fillOpacity=".92" stroke="#fff" strokeWidth="2" />
            <path d="M-40 258 C-44 300 -38 360 -26 396 M40 258 C44 300 38 360 26 396" stroke="#fff" strokeOpacity=".6" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-36 130 Q-24 118 -6 118" stroke="#0f5b52" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        ))}

        {/* КТ-слой 1 и 2 */}
        {[{ o: ct1, y: scan1Y }, { o: ct2, y: scan2Y }].map((c, i) => (
          <m.g key={i} style={{ opacity: c.o }}>
            <path d="M0 40 H640 M0 120 H640 M0 200 H640 M0 280 H640 M0 360 H640 M0 440 H640 M80 0 V520 M160 0 V520 M240 0 V520 M320 0 V520 M400 0 V520 M480 0 V520 M560 0 V520" stroke={MINT} strokeOpacity=".13" />
            <m.g style={{ y: c.y }}>
              <rect x="0" y="-70" width="640" height="70" fill="url(#js-scan)" />
              <path d="M0 0 H640" stroke={MINT} strokeWidth="2" style={{ filter: "drop-shadow(0 0 8px #8fe3cd)" }} />
            </m.g>
            <path d="M0 262 Q80 244 150 252 L250 258 Q320 270 390 258 L490 252 Q570 244 640 262" fill="none" stroke={MINT} strokeOpacity=".8" strokeWidth="2" />
            <path d="M296 262 L344 262 L338 392 Q320 408 302 392 Z" fill="none" stroke={MINT} strokeWidth="1.6" strokeDasharray="5 4" />
            <g fontFamily="var(--font-sans)" fontSize="13" fontWeight="700" fill={MINT} letterSpacing="2">
              <text x="22" y="34">{i === 0 ? "КТ · СРЕЗ" : "КОНТРОЛЬНАЯ КТ"}</text>
            </g>
          </m.g>
        ))}

        {/* 3D-шаблон */}
        <m.g style={{ opacity: tpl }}>
          <path d="M70 226 Q150 196 230 226 L410 226 Q490 196 570 226 L570 262 L70 262 Z" fill={MINT} fillOpacity=".12" stroke={MINT} strokeWidth="2" strokeDasharray="7 5" />
          <rect x="298" y="164" width="44" height="98" rx="6" fill={MINT} fillOpacity=".2" stroke={MINT} strokeWidth="2.4" />
          <path d="M310 164 V262 M330 164 V262" stroke={MINT} strokeOpacity=".6" />
          <g fontFamily="var(--font-sans)" fontSize="13" fontWeight="600" fill="#d9fbef"><text x="320" y="150" textAnchor="middle">3D-шаблон с направляющей</text></g>
        </m.g>

        {/* варианты импланта («призраки») */}
        <m.g style={{ opacity: ghost }} fill="none" stroke="#fff" strokeOpacity=".5" strokeDasharray="4 5" strokeWidth="1.6">
          <path d="M298 272 H342 L338 384 Q320 396 302 384 Z" transform="translate(-86 -92)" />
          <path d="M300 272 H340 L336 384 Q320 396 304 384 Z" transform="translate(0 -92)" />
          <path d="M296 272 H344 L339 384 Q320 396 301 384 Z" transform="translate(86 -92)" />
        </m.g>

        {/* имплант */}
        <m.g style={{ y: impY, opacity: impO }}>
          <path d="M300 272 H340 L335 394 Q320 408 305 394 Z" fill="#fff" fillOpacity=".14" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
          {[290, 308, 326, 344, 362, 380].map((y) => <path key={y} d={`M303 ${y} L337 ${y + 7}`} stroke={MINT} strokeWidth="2" strokeLinecap="round" />)}
        </m.g>

        {/* 3D-скан */}
        <m.g style={{ opacity: scan3 }}>
          {Array.from({ length: 56 }).map((_, i) => {
            const cols = 14;
            const x = 150 + (i % cols) * 25;
            const y = 118 + Math.floor(i / cols) * 36 + ((i * 37) % 9);
            return <circle key={i} cx={x} cy={y} r="2" fill={MINT} opacity=".8" />;
          })}
          <m.g style={{ x: laserX }}>
            <path d="M0 90 V300" stroke={MINT} strokeWidth="2" style={{ filter: "drop-shadow(0 0 10px #8fe3cd)" }} />
            <path d="M0 90 L-70 60 M0 300 L-70 330" stroke={MINT} strokeOpacity=".45" />
          </m.g>
          <g fontFamily="var(--font-sans)" fontSize="13" fontWeight="700" fill={MINT} letterSpacing="2"><text x="22" y="34">3D-СКАН</text></g>
        </m.g>

        {/* абатмент и коронка */}
        <m.g style={{ y: abutY, opacity: abutO }}>
          <path d="M304 262 H336 L330 224 H310 Z" fill={MINT} fillOpacity=".25" stroke={MINT} strokeWidth="2.4" strokeLinejoin="round" />
        </m.g>
        <m.g style={{ y: crownY, opacity: crownO }}>
          <path d="M262 226 C254 176 270 124 296 118 C310 116 316 124 320 126 C324 124 330 116 344 118 C370 124 386 176 378 226 C376 238 360 244 320 244 C280 244 264 238 262 226 Z" fill="#fff" fillOpacity=".95" stroke="#fff" strokeWidth="2" />
          <path d="M276 140 Q286 128 304 126" stroke="#0f5b52" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" />
        </m.g>
        <m.g style={{ opacity: done }}>
          <circle cx="320" cy="470" r="22" fill={MINT} fillOpacity=".15" stroke={MINT} strokeWidth="2" />
          <path d="M309 470 l8 8 l15 -17" fill="none" stroke={MINT} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </m.g>
      </g>
    </svg>
  );
}
