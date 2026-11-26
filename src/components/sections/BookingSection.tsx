import { Phone, Send } from "lucide-react";
import { site } from "@/content/site";
import { telLink } from "@/lib/booking";
import { Headline } from "../motion/Headline";
import { Reveal } from "../motion/Reveal";
import { Txt } from "../ui/Txt";
import { BookingForm } from "../widgets/BookingForm";

export function BookingSection({ title = "Запишитесь на консультацию — врач всё объяснит" }: { title?: string }) {
  return (
    <section id="zapis" className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="grid gap-10 overflow-hidden rounded-[40px] border border-line bg-paper p-6 shadow-card sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:p-16">
          <div>
            <p className="eyebrow mb-4">Запись</p>
            <Headline text={title} className="text-[clamp(30px,3.8vw,48px)]" accent={["объяснит"]} />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-3 text-[16.5px] text-muted">
                <li>— Консультация и КТ — в день обращения</li>
                <li>— Напомним SMS и звонком, подтвердим в мессенджере</li>
                <li>— Покажем снимки и план с этапами</li>
              </ul>
              <div className="mt-8 space-y-3">
                <a href={telLink(site.phoneDigits)} className="flex items-center gap-3 font-display text-[22px] font-bold tnum hover:text-brand"><Phone size={20} className="text-brand" />{site.phone}</a>
                <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[17px] font-semibold hover:text-brand"><Send size={20} className="text-brand" />Telegram @{site.telegram}</a>
                <p className="text-sm text-muted"><Txt>{site.phoneNote}</Txt></p>
              </div>
            </Reveal>
          </div>
          <BookingForm idPrefix="sec" />
        </div>
      </div>
    </section>
  );
}
