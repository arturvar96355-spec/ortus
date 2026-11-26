/** Иллюстрация ряда зубов спереди: «до» и «после». Нейтральная, без анатомического натурализма. */
export type RowVariant = "gap-before" | "gap-after" | "crowd-before" | "crowd-after" | "stain-before" | "stain-after";

interface T { x: number; w: number; h: number; rot: number; y: number; tone: string }

function build(v: RowVariant): T[] {
  const base = [
    { w: 46, h: 78 }, { w: 54, h: 92 }, { w: 58, h: 100 }, { w: 58, h: 100 }, { w: 54, h: 92 }, { w: 46, h: 78 },
  ];
  const neat = (tone: string): T[] => {
    let x = 87;
    return base.map((b) => { const t = { x, w: b.w, h: b.h, rot: 0, y: 0, tone }; x += b.w + 6; return t; });
  };
  switch (v) {
    case "gap-before": {
      const t = neat("#f4eadb");
      return t.filter((_, i) => i !== 2).map((a, i) => ({ ...a, x: a.x + (i >= 2 ? 22 : 0) }));
    }
    case "gap-after":
      return neat("#ffffff");
    case "crowd-before":
      return neat("#f3e8d6").map((a, i) => ({ ...a, rot: [-8, 7, -5, 9, -6, 8][i], y: [4, -6, 8, -4, 6, -2][i], x: a.x + [-4, 8, -6, 6, -8, 4][i] }));
    case "crowd-after":
      return neat("#ffffff");
    case "stain-before":
      return neat("#e9d9b8").map((a, i) => ({ ...a, tone: ["#e6d3ab", "#eddcbc", "#e2cfa4", "#eadab7", "#e5d2a8", "#ecdbb9"][i], h: a.h - [0, 6, 0, 10, 0, 4][i] }));
    default:
      return neat("#ffffff");
  }
}

export function TeethRow({ variant, className }: { variant: RowVariant; className?: string }) {
  const teeth = build(variant);
  const showImplant = variant === "gap-after";
  return (
    <svg viewBox="50 24 420 190" className={className} role="img" aria-label="Иллюстрация ряда зубов">
      <path d="M20 150 Q260 190 500 150 V220 H20 Z" fill="#e9b8a6" opacity=".55" />
      {teeth.map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${40 + t.y}) rotate(${t.rot} ${t.w / 2} ${t.h})`}>
          <path d={`M6 0 H${t.w - 6} Q${t.w} 0 ${t.w} 12 V${t.h - 14} Q${t.w} ${t.h} ${t.w - 12} ${t.h} H12 Q0 ${t.h} 0 ${t.h - 14} V12 Q0 0 6 0 Z`} fill={t.tone} stroke="#1f1a26" strokeOpacity=".28" strokeWidth="2" />
          <path d={`M10 14 Q${t.w / 2} 6 ${t.w - 14} 16`} stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      ))}
      {variant === "gap-before" && <path d="M236 70 q12 -18 24 0" stroke="#1f1a26" strokeOpacity=".3" strokeDasharray="4 4" fill="none" />}
      {showImplant && <circle cx="264" cy="200" r="0" />}
    </svg>
  );
}
