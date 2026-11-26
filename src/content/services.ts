export interface Service {
  id: string;
  title: string;
  text: string;
  href: string;
  icon: "implant" | "braces" | "micro" | "kids" | "sparkle" | "hygiene";
  priceId: string;
}

export const services: Service[] = [
  { id: "implant", title: "Имплантация", text: "Цифровая, одномоментная, All-on-4, костная пластика. План по КТ, а не «на глаз».", href: "/implantaciya/", icon: "implant", priceId: "digital" },
  { id: "ortho", title: "Ортодонтия", text: "Брекеты и элайнеры, гнатология, аксиография. Ортодонт заранее распечатает варианты.", href: "/ortodontiya/", icon: "braces", priceId: "braces" },
  { id: "micro", title: "Терапия под микроскопом", text: "Каналы, пульпит, кариес — с увеличением. Борются за каждый зуб.", href: "/ceny/", icon: "micro", priceId: "micro" },
  { id: "kids", title: "Детская стоматология", text: "Детские врачи, детская комната и спокойный тон. Без слёз.", href: "/detskaya/", icon: "kids", priceId: "kids-visit" },
  { id: "aesthetic", title: "Эстетика", text: "Виниры и отбеливание. Показываем варианты на экране до начала.", href: "/ceny/", icon: "sparkle", priceId: "veneers" },
  { id: "hygiene", title: "Гигиена", text: "Профессиональная чистка и советы по уходу. Напомним, когда пора прийти снова.", href: "/ceny/", icon: "hygiene", priceId: "hygiene" },
];

export const trust = [
  { title: "КТ в день обращения", text: "Свой томограф" },
  { title: "Лечение под микроскопом", text: "Каналы и кариес" },
  { title: "Седация для тех, кто боится", text: "С анестезиологом" },
  { title: "Своя лаборатория", text: "Зубные техники рядом" },
];

export const implantIncludes = [
  "3D-шаблон с направляющими",
  "КТ сразу после операции",
  "3D-сканирование вместо слепков",
  "CAD/CAM-коронка",
  "Анестезия",
  "Формирователь и шов",
];

export interface Step { title: string; text: string; }

export const implantSteps: Step[] = [
  { title: "Консультация и КТ", text: "В день обращения. Врач показывает снимок на экране и объясняет, что на нём видно." },
  { title: "Подбор импланта", text: "Врач планирует операцию на компьютере и готовит 3D-шаблон с направляющими." },
  { title: "Операция", text: "Имплант входит по направляющей — точно в рассчитанное место. Анестезия, шов, формирователь." },
  { title: "Контрольная КТ", text: "Сразу после операции — второй снимок: видно, как встал имплант." },
  { title: "3D-скан", text: "Вместо слепков — цифровой скан. Без ложки с массой во рту." },
  { title: "Коронка", text: "CAD/CAM-коронка из своей лаборатории встаёт на место." },
];
