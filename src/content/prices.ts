/**
 * ВСЕ суммы — заглушки (null). Реальный прайс — от клиники.
 * null в компонентах превращается в видимую заглушку «[от … ₽]».
 */
export interface PriceRow {
  id: string;
  title: string;
  note?: string;
  from: number | null;
}

export interface PriceGroup {
  id: string;
  title: string;
  rows: PriceRow[];
}

export const priceGroups: PriceGroup[] = [
  {
    id: "implant",
    title: "Имплантация",
    rows: [
      { id: "consult", title: "Консультация и КТ", note: "Консультация и КТ — в день обращения", from: null },
      { id: "standard", title: "Имплантация (стандартная)", note: "Без 3D-шаблона", from: null },
      { id: "digital", title: "Цифровая имплантация", note: "С 3D-шаблоном, контрольной КТ, 3D-сканом и CAD/CAM-коронкой", from: null },
      { id: "allon4", title: "All-on-4", note: "Восстановление челюсти на четырёх имплантах", from: null },
      { id: "bone", title: "Костная пластика", note: "Нужна не всем — решает врач по снимку", from: null },
      { id: "crown-zr", title: "Циркониевая коронка", from: null },
    ],
  },
  {
    id: "ortho",
    title: "Ортодонтия",
    rows: [
      { id: "braces", title: "Брекеты", from: null },
      { id: "aligners", title: "Элайнеры", from: null },
      { id: "gnato", title: "Гнатология и аксиография", from: null },
    ],
  },
  {
    id: "therapy",
    title: "Терапия",
    rows: [
      { id: "caries", title: "Лечение кариеса", from: null },
      { id: "micro", title: "Лечение под микроскопом", note: "Каналы, пульпит, периодонтит", from: null },
      { id: "perio", title: "Лечение дёсен", from: null },
    ],
  },
  {
    id: "hygiene",
    title: "Гигиена и эстетика",
    rows: [
      { id: "hygiene", title: "Профессиональная гигиена", from: null },
      { id: "whitening", title: "Отбеливание", from: null },
      { id: "veneers", title: "Виниры", from: null },
    ],
  },
  {
    id: "surgery",
    title: "Хирургия и седация",
    rows: [
      { id: "extract", title: "Удаление зуба", from: null },
      { id: "sedation", title: "Лечение под седацией", from: null },
    ],
  },
  {
    id: "kids",
    title: "Детская стоматология",
    rows: [{ id: "kids-visit", title: "Приём детского врача", from: null }],
  },
];

/** Условия рассрочки. null → «условия рассрочки — [от клиента]». */
export const installment = {
  months: null as number | null,
  firstPayment: null as number | null,
  note: "[условия рассрочки — от клиента]",
};

export const consultationPrice: number | null = null;

export const taxDeductionText =
  "Часть расходов на лечение можно вернуть налоговым вычетом — [размер и условия проверить по НК РФ]";

export const priceDisclaimer = "Имеются противопоказания, необходима консультация специалиста";

export const formatRub = (n: number) => `${n.toLocaleString("ru-RU")} ₽`;

/** Платёж в месяц по формуле «цена ÷ срок». Пока поля null — вернёт null. */
export function monthly(price: number | null): number | null {
  if (price == null || installment.months == null) return null;
  const rest = price - (installment.firstPayment ?? 0);
  return Math.ceil(rest / installment.months);
}
