"use client";

import type { ReactNode } from "react";

/** Подсветка карточек под курсором: ставит --mx/--my на ближайший [data-spot]. */
export function SpotlightList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ul
      className={className}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const el = (e.target as HTMLElement).closest<HTMLElement>("[data-spot]");
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </ul>
  );
}
