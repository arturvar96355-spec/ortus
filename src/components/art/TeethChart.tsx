"use client";

import type { PlanStage } from "@/content/plan";

/** Порядок зубов слева направо (взгляд на пациента): верх 18…11 21…28, низ 48…41 31…38 */
const UPPER = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

type Kind = "molar" | "premolar" | "canine" | "incisor";
function kind(n: number): Kind {
  const d = n % 10;
  if (d >= 6) return "molar";
  if (d >= 4) return "premolar";
  if (d === 3) return "canine";
  return "incisor";
}
const W: Record<Kind, number> = { molar: 50, premolar: 41, canine: 39, incisor: 36 };
const H = 62;
const GAP = 6;

export const STAGE_COLOR: Record<PlanStage, { stroke: string; fill: string; label: string }> = {
  1: { stroke: "#c4553a", fill: "#f6d9d1", label: "Срочно" },
  2: { stroke: "#c98b5a", fill: "#f3e3d3", label: "Сохранить" },
  3: { stroke: "#0f5b52", fill: "#cfe6df", label: "Восстановить" },
  4: { stroke: "#4a6fa5", fill: "#dbe5f4", label: "Эстетика" },
  0: { stroke: "#7c8b87", fill: "#eceeea", label: "Наблюдаем" },
};

function layout(row: number[]) {
  const total = row.reduce((s, n) => s + W[kind(n)], 0) + GAP * (row.length - 1) + 22;
  let x = (880 - total) / 2;
  return row.map((n, i) => {
    const w = W[kind(n)];
    const pos = { n, x, w };
    x += w + GAP + (i === 7 ? 22 : 0);
    return pos;
  });
}

function crownPath(k: Kind, w: number) {
  // коронка — закруглённая «подушка», корень — сужающийся клин
  const r = k === "molar" ? 16 : k === "incisor" ? 10 : 13;
  return `M${r} 0 H${w - r} Q${w} 0 ${w} ${r} V${H - r} Q${w} ${H} ${w - r} ${H} H${r} Q0 ${H} 0 ${H - r} V${r} Q0 0 ${r} 0 Z`;
}
function rootPath(k: Kind, w: number) {
  if (k === "molar")
    return `M${w * 0.12} 0 L${w * 0.46} 0 Q${w * 0.42} 30 ${w * 0.3} 46 Q${w * 0.14} 30 ${w * 0.12} 0 Z M${w * 0.54} 0 L${w * 0.88} 0 Q${w * 0.86} 30 ${w * 0.7} 46 Q${w * 0.58} 30 ${w * 0.54} 0 Z`;
  return `M${w * 0.2} 0 L${w * 0.8} 0 Q${w * 0.74} 32 ${w * 0.5} 50 Q${w * 0.26} 32 ${w * 0.2} 0 Z`;
}

interface Props {
  plan: Record<number, PlanStage>;
  active: PlanStage | null;
  missing?: number[];
  hover: number | null;
  onHover: (n: number | null) => void;
}

export function TeethChart({ plan, active, missing = [], hover, onHover }: Props) {
  const rows: { nums: number[]; up: boolean; y: number }[] = [
    { nums: UPPER, up: true, y: 74 },
    { nums: LOWER, up: false, y: 212 },
  ];
  return (
    <svg viewBox="0 0 880 360" className="h-auto w-full" role="group" aria-label="Схема зубного ряда, пример плана лечения">
      <path d="M60 180 H820" stroke="#13201e" strokeOpacity=".14" strokeDasharray="3 7" />
      {rows.map((row) =>
        layout(row.nums).map(({ n, x, w }) => {
          const k = kind(n);
          const st = plan[n];
          const has = st !== undefined;
          const dim = active !== null && st !== active;
          const c = has ? STAGE_COLOR[st] : { stroke: "#b9c2bd", fill: "#ffffff", label: "" };
          const isMissing = missing.includes(n);
          const lit = active !== null && st === active;
                    return (
            <g
              key={n}
              transform={`translate(${x} ${row.y})`}
              style={{ opacity: dim ? 0.28 : 1, transition: "opacity .25s ease" }}
              onPointerEnter={() => onHover(n)}
              onPointerLeave={() => onHover(null)}
              role="img"
              aria-label={`Зуб ${n}${has ? `: ${c.label}` : ""}${isMissing ? ", отсутствует" : ""}`}
            >
              <g transform={row.up ? "scale(1 -1)" : `translate(0 ${H})`}>
                <path d={rootPath(k, w)} fill={isMissing ? "transparent" : "#f1eee7"} stroke={isMissing ? "transparent" : "#c5ccc7"} strokeWidth="2" strokeLinejoin="round" style={{ transition: "stroke .25s", ...(lit ? { stroke: c.stroke } : {}) }} />
              </g>
              <path
                d={crownPath(k, w)}
                fill={isMissing ? "transparent" : c.fill}
                stroke={c.stroke}
                strokeWidth={lit || hover === n ? 3 : 2}
                strokeDasharray={isMissing ? "5 5" : undefined}
                style={{ transition: "fill .25s ease, stroke .25s ease, stroke-width .25s ease" }}
              />
              {has && st !== 0 && (
                <g transform={`translate(${w / 2} ${H / 2})`}>
                  <circle r="10" fill={c.stroke} />
                  <text textAnchor="middle" y="4.5" fontSize="12" fontWeight="800" fill="#fff" fontFamily="var(--font-sans)">{st}</text>
                </g>
              )}
              {st === 0 && <circle cx={w / 2} cy={H / 2} r="3.5" fill={c.stroke} />}
              <text x={w / 2} y={row.up ? -52 : H + 58} textAnchor="middle" fontSize="11" fill="#5e6b68" fontFamily="var(--font-sans)" className="tnum">{n}</text>
            </g>
          );
        }),
      )}
    </svg>
  );
}
