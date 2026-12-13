/**
 * Вымышленные цены для демо. null (если появится) показывается как «от … ₽».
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
      { id: "consult", title: "Консультация и КТ", note: "Консультация и КТ — в день обращения", from: 2500 },
      { id: "standard", title: "Имплантация (стандартная)", note: "Без 3D-шаблона", from: 28000 },
      { id: "digital", title: "Цифровая имплантация", note: "С 3D-шаблоном, контрольной КТ, 3D-сканом и CAD/CAM-коронкой", from: 39000 },
      { id: "allon4", title: "All-on-4", note: "Восстановление челюсти на четырёх имплантах", from: 290000 },
      { id: "bone", title: "Костная пластика", note: "Нужна не всем — решает врач по снимку", from: 25000 },
      { id: "crown-zr", title: "Циркониевая коронка", from: 18000 },
    ],
  },
  {
    id: "ortho",
    title: "Ортодонтия",
    rows: [
      { id: "braces", title: "Брекеты", from: 55000 },
      { id: "aligners", title: "Элайнеры", from: 180000 },
      { id: "gnato", title: "Гнатология и аксиография", from: 6000 },
    ],
  },
  {
    id: "therapy",
    title: "Терапия",
    rows: [
      { id: "caries", title: "Лечение кариеса", from: 7500 },
      { id: "micro", title: "Лечение под микроскопом", note: "Каналы, пульпит, периодонтит", from: 12000 },
      { id: "perio", title: "Лечение дёсен", from: 5000 },
    ],
  },
  {
    id: "hygiene",
    title: "Гигиена и эстетика",
    rows: [
      { id: "hygiene", title: "Профессиональная гигиена", from: 6500 },
      { id: "whitening", title: "Отбеливание", from: 24000 },
      { id: "veneers", title: "Виниры", from: 30000 },
    ],
  },
  {
    id: "surgery",
    title: "Хирургия и седация",
    rows: [
      { id: "extract", title: "Удаление зуба", from: 4000 },
      { id: "sedation", title: "Лечение под седацией", from: 15000 },
    ],
  },
  {
    id: "kids",
    title: "Детская стоматология",
    rows: [{ id: "kids-visit", title: "Приём детского врача", from: 3000 }],
  },
];

/** Условия рассрочки (вымышленные). */
export const installment = {
  months: 12 as number | null,
  firstPayment: 0 as number | null,
  note: "Рассрочка на срок до 12 месяцев (пример условий вымышленной клиники)",
};

export const consultationPrice: number | null = 2500;

export const taxDeductionText =
  "Часть расходов на лечение можно вернуть налоговым вычетом — условия зависят от Вашей ситуации, их уточняют в налоговой службе";

export const priceDisclaimer = "Имеются противопоказания, необходима консультация специалиста";

export const formatRub = (n: number) => `${n.toLocaleString("ru-RU")} ₽`;

/** Платёж в месяц по формуле «цена ÷ срок». Пока поля null — вернёт null. */
export function monthly(price: number | null): number | null {
  if (price == null || installment.months == null) return null;
  const rest = price - (installment.firstPayment ?? 0);
  return Math.ceil(rest / installment.months);
}
