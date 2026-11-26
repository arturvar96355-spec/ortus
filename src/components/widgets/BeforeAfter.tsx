"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { TeethRow, type RowVariant } from "../art/TeethRow";

const PAIRS: { id: string; label: string; before: RowVariant; after: RowVariant; caption: string }[] = [
  { id: "implant", label: "Имплантация", before: "gap-before", after: "gap-after", caption: "Нет одного зуба → зубной ряд восстановлен" },
  { id: "bite", label: "Прикус", before: "crowd-before", after: "crowd-after", caption: "Скученность → ровный зубной ряд" },
  { id: "aesthetic", label: "Эстетика", before: "stain-before", after: "stain-after", caption: "Потемнение и сколы → ровный светлый цвет" },
];

export function BeforeAfter() {
  const [pair, setPair] = useState(PAIRS[0]);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Пример">
        {PAIRS.map((p) => (
          <button key={p.id} role="tab" type="button" aria-selected={p.id === pair.id} onClick={() => { setPair(p); setPos(50); }} className={cn("min-h-11 rounded-full border px-5 text-[15px] font-medium transition-all", p.id === pair.id ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand/60")}>{p.label}</button>
        ))}
      </div>
      <div
        ref={box}
        className="relative touch-pan-y select-none overflow-hidden rounded-[32px] border border-line bg-gradient-to-b from-white to-soft/60 shadow-card"
        onPointerDown={(e) => { dragging.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); move(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) move(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <div className="px-4 py-8 sm:px-12 sm:py-14"><TeethRow variant={pair.before} className="mx-auto h-auto w-full max-w-[640px]" /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white to-[#efe9f3]" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <div className="px-4 py-8 sm:px-12 sm:py-14"><TeethRow variant={pair.after} className="mx-auto h-auto w-full max-w-[640px]" /></div>
        </div>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[13px] font-semibold shadow">До</span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-brand px-3 py-1 text-[13px] font-semibold text-white shadow">После</span>
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-dashed border-warm/70 bg-warm-soft/80 px-3 py-1 text-[12.5px] font-semibold text-[#8a5a33]">Пример · иллюстрация</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(111,80,125,.25)]" style={{ left: `${pos}%` }} />
        <button
          type="button"
          role="slider"
          aria-label="Сравнение до и после"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); setPos((v) => Math.max(0, v - 5)); }
            if (e.key === "ArrowRight") { e.preventDefault(); setPos((v) => Math.min(100, v + 5)); }
            if (e.key === "Home") setPos(0);
            if (e.key === "End") setPos(100);
          }}
          className="absolute top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-brand shadow-[0_10px_30px_-8px_rgba(43,31,54,.5)] transition-transform hover:scale-105 focus-visible:scale-110"
          style={{ left: `${pos}%` }}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </button>
      </div>
      <p className="mt-4 text-[15px] text-muted">{pair.caption}. Реальные кейсы добавим <span className="ph">[с согласия пациентов — от клиента]</span></p>
    </div>
  );
}
