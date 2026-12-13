import type { Metadata } from "next";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Ph } from "@/components/ui/Txt";
import { Price } from "@/components/ui/Price";
import { Monogram } from "@/components/ui/Monogram";
import { doctors } from "@/content/doctors";
import { ImplantIcon, ToothIcon, BracesIcon } from "@/components/art/Icons";

export const metadata: Metadata = { title: "Styleguide" };

const colors = [
  ["bg", "#f6f4ef", "Фон"], ["paper", "#FFFFFF", "Карточки"], ["ink", "#13201e", "Текст"], ["muted", "#5e6b68", "Второстепенный"],
  ["line", "#e2ded5", "Линии"], ["brand", "#0f5b52", "Акцент"], ["soft", "#dcebe6", "Подложка"], ["warm", "#C98B5A", "Тёплый акцент"],
  ["deep", "#072e29", "Тёмная глава"], ["mint", "#8fe3cd", "КТ-свечение"], ["alert", "#c4553a", "Срочно"],
];

export default function Page() {
  return (
    <div className="container-x space-y-20 py-16">
      <header><p className="eyebrow">Дизайн-система</p><h1 className="mt-3 text-6xl">Вереск · Styleguide</h1></header>

      <section><h2 className="mb-6 text-3xl">Цвета</h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
          {colors.map(([n, v, d]) => (
            <li key={n} className="overflow-hidden rounded-3xl border border-line bg-paper"><div className="h-24" style={{ background: v }} /><div className="p-3"><p className="font-semibold">{n}</p><p className="tnum text-sm text-muted">{v} · {d}</p></div></li>
          ))}
        </ul>
      </section>

      <section><h2 className="mb-6 text-3xl">Типографика</h2>
        <div className="space-y-4 rounded-[28px] border border-line bg-paper p-8">
          <p className="font-display text-7xl font-extrabold tracking-tight">Manrope 800</p>
          <p className="font-display text-4xl font-bold">Заголовок H2 — Manrope 700</p>
          <p className="text-lg">Основной текст — Onest 17 px. Короткие предложения, обращение к пациенту — «Вы».</p>
          <p className="text-muted">Второстепенный текст — muted.</p>
          <p className="tnum text-3xl font-bold">0123456789 · 5,0 · 692 · 3 500 ₽</p>
        </div>
      </section>

      <section><h2 className="mb-6 text-3xl">Кнопки</h2>
        <div className="flex flex-wrap items-center gap-4 rounded-[28px] border border-line bg-paper p-8">
          <Button>Primary</Button><Button variant="ghost">Ghost</Button><Button variant="warm">Warm</Button>
          <span className="on-dark rounded-full bg-deep p-3"><Button variant="light">Light</Button> <Button variant="dark">Dark</Button></span>
          <ButtonLink href="#">Ссылка-кнопка</ButtonLink>
        </div>
      </section>

      <section><h2 className="mb-6 text-3xl">Карточки, бейджи, заглушки</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-[28px] border border-line bg-paper p-7 shadow-card"><h3 className="text-2xl">Карточка</h3><p className="mt-2 text-muted">Радиус 28 px, тонкая линия, мягкая тень.</p></div>
          <div className="on-dark rounded-[28px] bg-deep p-7 text-white"><h3 className="text-2xl">Тёмная глава</h3><p className="mt-2 text-white/70">Для сцен и подвала.</p></div>
          <div className="rounded-[28px] bg-warm-soft p-7"><h3 className="text-2xl">Тёплая (детям)</h3><p className="mt-2 text-[#6b4a2d]">Детский раздел и бейджи.</p></div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4"><span className="rounded-full bg-brand px-3 py-1 text-sm font-semibold text-white">Бейдж</span><Ph>[пример заглушки]</Ph><Price from={null} /><Price from={24000} /></div>
      </section>

      <section><h2 className="mb-6 text-3xl">Поля формы</h2>
        <div className="grid max-w-xl gap-4 rounded-[28px] border border-line bg-paper p-8">
          <input className="min-h-12 rounded-2xl border border-line bg-white px-4" placeholder="Имя" aria-label="Имя" />
          <input className="min-h-12 rounded-2xl border border-brand bg-white px-4 ring-4 ring-brand/10" defaultValue="В фокусе" aria-label="Фокус" />
        </div>
      </section>

      <section><h2 className="mb-6 text-3xl">Иконки и монограммы</h2>
        <div className="flex flex-wrap items-center gap-6 rounded-[28px] border border-line bg-paper p-8 text-brand"><ToothIcon className="size-12" /><ImplantIcon className="size-12" /><BracesIcon className="size-12" />
          {doctors.slice(0, 4).map((d) => <Monogram key={d.id} d={d} />)}</div>
      </section>
    </div>
  );
}
