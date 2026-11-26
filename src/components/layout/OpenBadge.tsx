"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

function msk() {
  // Казань = UTC+3
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 3 * 3600000);
}
const toMin = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));

function compute(): string {
  const d = msk();
  const wd = d.getDay();
  const h = wd === 0 || wd === 6 ? site.hours.weekend : site.hours.weekday;
  const mins = d.getHours() * 60 + d.getMinutes();
  if (mins >= toMin(h.open) && mins < toMin(h.close)) return `open:${h.close}`;
  return "closed";
}

function subscribe(cb: () => void) {
  const t = setInterval(cb, 60000);
  return () => clearInterval(t);
}

/** «Открыто до 21:00» по казанскому времени. Режим — из структурированных данных сайта клиники, помечен «уточнить». */
export function OpenBadge({ className = "" }: { className?: string }) {
  const s = useSyncExternalStore(subscribe, compute, () => "ssr");
  if (s === "ssr") return null;
  const open = s.startsWith("open:");
  return (
    <span className={`inline-flex items-center gap-2 text-[13px] font-medium ${className}`}>
      <span className={`relative flex size-2 ${open ? "" : "opacity-60"}`}>
        {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60" />}
        <span className={`relative inline-flex size-2 rounded-full ${open ? "bg-emerald-500" : "bg-muted"}`} />
      </span>
      {open ? `Открыто до ${s.slice(5)}` : "Сейчас закрыто"}
      <span className="ph !text-[11px]">[уточнить]</span>
    </span>
  );
}
