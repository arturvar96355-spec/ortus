import { initials, type Doctor } from "@/content/doctors";

/** Монограмма вместо фото — [фото — от клиента]. */
export function Monogram({ d, className = "size-16 text-xl", rounded = "rounded-full" }: { d: Doctor; className?: string; rounded?: string }) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden font-display font-extrabold tracking-tight ${rounded} ${className}`}
      style={{ background: `linear-gradient(145deg, hsl(${d.hue} 45% 90%), hsl(${d.hue} 40% 78%))`, color: `hsl(${d.hue} 60% 22%)` }}
      aria-hidden
    >
      {initials(d)}
      <span className="absolute inset-0 rounded-[inherit] border border-dashed" style={{ borderColor: `hsl(${d.hue} 40% 40% / .35)` }} />
    </span>
  );
}
