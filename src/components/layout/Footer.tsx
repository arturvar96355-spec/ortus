import Link from "next/link";
import { nav, site } from "@/content/site";
import { telLink } from "@/lib/booking";
import { Logo } from "./Logo";
import { Txt } from "../ui/Txt";

export function Footer() {
  return (
    <footer className="on-dark relative bg-deep pb-28 pt-20 text-white md:pb-12">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-white/70">Стоматология в Казани с {site.since} года. КТ, хирурги, ортодонты и детские врачи — в одной клинике.</p>
            <p className="mt-6 inline-block rounded-2xl border border-white/15 px-4 py-3 text-sm text-white/85">{site.contraindications}</p>
          </div>
          <div>
            <h3 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[.14em] text-mint">Разделы</h3>
            <ul className="space-y-2.5">
              {nav.map((n) => <li key={n.href}><Link className="text-white/80 transition hover:text-white" href={n.href}>{n.label}</Link></li>)}
              <li><Link className="text-white/80 transition hover:text-white" href="/privacy/">Политика конфиденциальности</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[.14em] text-mint">Контакты</h3>
            <ul className="space-y-2.5 text-white/80">
              <li><a className="tnum font-semibold text-white" href={telLink(site.phoneDigits)}>{site.phone}</a><br /><span className="text-sm"><Txt>{site.phoneNote}</Txt></span></li>
              <li><a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram @{site.telegram}</a></li>
              <li><a href={site.max} target="_blank" rel="noopener noreferrer" className="hover:text-white">MAX — бот записи</a></li>
              <li><a href={site.vk} target="_blank" rel="noopener noreferrer" className="hover:text-white">VK</a></li>
              <li><Txt>{site.whatsapp}</Txt></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[.14em] text-mint">Как нас найти</h3>
            <p className="text-white/80"><a href={site.routeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">{site.address}</a></p>
            <p className="mt-2 text-sm text-white/65">{site.metro}</p>
            <p className="text-sm text-white/65">{site.parking}</p>
            <p className="mt-4 text-white/80"><Txt>{site.hoursText}</Txt></p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/12 pt-8 text-[13px] text-white/55 md:flex-row md:justify-between">
          <p><Txt>{site.legal}</Txt></p>
          <p className="max-w-xl md:text-right">{site.conceptMark}</p>
        </div>
      </div>
    </footer>
  );
}
