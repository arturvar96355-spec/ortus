/** Вымышленная клиника для портфолио. Все названия, адреса, телефоны и люди придуманы. */
export const site = {
  name: "Вереск",
  nameLatin: "Veresk",
  tagline: "Сначала объясняем, потом лечим",
  since: 2012,
  city: "Новоград",
  address: "Новоград, ул. Сосновая, 12",
  addressShort: "ул. Сосновая, 12",
  metro: "Остановка «Сосновая аллея», 3 минуты пешком",
  metroNote: "Автобусы 14, 27 и 31",
  parking: "Бесплатная парковка во дворе",
  phone: "+7 (900) 000-00-00",
  phoneDigits: "79000000000",
  phoneNote: "Вымышленный номер",
  telegram: "veresk_demo",
  telegramUrl: "https://example.com/telegram",
  max: "https://example.com/max",
  vk: "https://example.com/vk",
  whatsapp: "WhatsApp: +7 (900) 000-00-01",
  hoursText: "Пн–пт 8:00–21:00, сб–вс 9:00–18:00",
  hours: {
    weekday: { open: "08:00", close: "21:00" },
    weekend: { open: "09:00", close: "18:00" },
  },
  legal: "ООО «Вереск» — вымышленная организация, реквизиты и лицензия не существуют",
  reviewsUrl: "#otzyvy",
  routeUrl: "#kak-dobratsya",
  naviUrl: "#kak-dobratsya",
  rating: { value: 4.9, ratings: 512, reviews: 340 },
  contraindications: "Имеются противопоказания, необходима консультация специалиста",
  conceptMark:
    "Демо-проект студии Kovagor. Клиника, адрес, телефон, врачи, отзывы и цены вымышлены; любые совпадения случайны",
  awards: [
    "Премия «Лучшая клиника района» 2024 (пример)",
    "Рейтинг пациентов 4,9 из 5 (пример)",
  ],
} as const;

export const nav = [
  { href: "/implantaciya/", label: "Имплантация" },
  { href: "/ortodontiya/", label: "Ортодонтия" },
  { href: "/detskaya/", label: "Детям" },
  { href: "/lechenie-bez-boli/", label: "Без боли" },
  { href: "/vrachi/", label: "Врачи" },
  { href: "/ceny/", label: "Цены" },
  { href: "/kontakty/", label: "Контакты" },
] as const;
