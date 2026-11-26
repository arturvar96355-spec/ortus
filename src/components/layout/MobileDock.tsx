"use client";

import { CalendarCheck, Phone, Send } from "lucide-react";
import { site } from "@/content/site";
import { booking } from "@/lib/bookingStore";
import { telLink } from "@/lib/booking";

const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[12px] font-semibold";

export function MobileDock() {
  return (
    <div className="safe-b fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/92 backdrop-blur-xl md:hidden" role="region" aria-label="Быстрые действия">
      <div className="mx-auto flex max-w-md items-stretch px-2">
        <a href={telLink(site.phoneDigits)} className={`${item} text-ink`}><Phone size={20} className="text-brand" />Позвонить</a>
        <button type="button" onClick={() => booking.open()} className={`${item} my-1.5 rounded-2xl bg-brand text-white`}><CalendarCheck size={20} />Записаться</button>
        <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className={`${item} text-ink`}><Send size={20} className="text-brand" />Telegram</a>
      </div>
    </div>
  );
}
