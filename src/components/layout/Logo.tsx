import Link from "next/link";

/** Логотип вымышленной клиники «Вереск». */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Вереск — стоматология, на главную" className="group inline-flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-9" aria-hidden>
        <rect width="40" height="40" rx="12" className={light ? "fill-white" : "fill-brand"} />
        <path d="M12 12h16c1.2 0 2 1 2 2v4c0 1.4-1.2 3-3 3h-3l-.8 9c-.1 1.2-.9 2-2.2 2s-2.1-.8-2.2-2l-.8-9h-3c-1.8 0-3-1.6-3-3v-4c0-1 .8-2 2-2z" className={light ? "fill-brand" : "fill-white"} />
        <path d="M27 9c3 0 5 2 5 5-3 0-5-2-5-5z" className="fill-mint" />
      </svg>
      <span className="flex flex-col gap-1 leading-none">
        <span className={`block font-display text-[22px] font-extrabold leading-[1.1] tracking-tight ${light ? "text-white" : "text-ink"}`}>Вереск</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[.2em] ${light ? "text-white/60" : "text-muted"}`}>стоматология</span>
      </span>
    </Link>
  );
}
