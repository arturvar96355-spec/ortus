"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import * as m from "motion/react-m";
import { AnimatePresence, useScroll, useSpring } from "motion/react";
import { nav, site } from "@/content/site";
import { booking } from "@/lib/bookingStore";
import { telLink } from "@/lib/booking";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { OpenBadge } from "./OpenBadge";
import { Button } from "../ui/Button";

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="hidden border-b border-line/70 bg-bg/80 text-[13px] text-muted md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <span>{site.address} · {site.metro}</span>
          <div className="flex items-center gap-5">
            <OpenBadge />
            <a href={site.reviewsUrl} className="hover:text-brand">★ {site.rating.value.toFixed(1)} · {site.rating.ratings} оценок (демо)</a>
          </div>
        </div>
      </div>
      <header className={cn("sticky top-0 z-50 transition-all duration-500", scrolled ? "bg-bg/85 shadow-[0_1px_0_rgba(19,32,30,.07)] backdrop-blur-xl" : "bg-transparent")}>
        <div className="container-x flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
          <Logo />
          <nav aria-label="Основная" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => {
              const act = path === n.href;
              return (
                <Link key={n.href} href={n.href} aria-current={act ? "page" : undefined} className="group relative whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium text-ink/80 transition-colors hover:text-brand">
                  {n.label}
                  <span className={cn("absolute inset-x-3 bottom-1 h-[2px] origin-left rounded bg-brand transition-transform duration-300", act ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <a href={telLink(site.phoneDigits)} className="hidden items-center gap-2 whitespace-nowrap text-[15px] font-semibold tnum text-ink hover:text-brand xl:flex">
              <Phone size={16} className="text-brand" />{site.phone}
            </a>
            <div className="hidden sm:block"><Button variant="lime" className="min-h-11 px-5" onClick={() => booking.open()}>Записаться</Button></div>
            <button type="button" aria-label={open ? "Закрыть меню" : "Открыть меню"} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid size-11 place-items-center rounded-full border border-line bg-white lg:hidden">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <m.div style={{ scaleX: bar }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand" aria-hidden />
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 36px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-deep px-6 pb-10 pt-6 text-white lg:hidden"
            data-lenis-prevent
          >
            <div className="flex items-center justify-between">
              <Logo light />
              <button type="button" aria-label="Закрыть меню" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full bg-white/10"><X size={20} /></button>
            </div>
            <nav aria-label="Мобильная" className="mt-10 flex flex-1 flex-col gap-1">
              {nav.map((n, i) => (
                <m.div key={n.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-white/10 py-4 font-display text-[30px] font-bold tracking-tight">
                    {n.label}<span className="text-mint">→</span>
                  </Link>
                </m.div>
              ))}
            </nav>
            <div className="mt-8 space-y-3">
              <Button variant="light" className="w-full" onClick={() => { setOpen(false); booking.open(); }}>Записаться</Button>
              <a href={telLink(site.phoneDigits)} className="block text-center text-lg font-semibold tnum">{site.phone}</a>
              <p className="text-center text-sm text-white/60">{site.address}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
