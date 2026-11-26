export const site = {
  name: "Ортус",
  nameLatin: "Ortus",
  tagline: "Сначала объясняем, потом лечим",
  since: 2006,
  city: "Казань",
  address: "Казань, ул. Восход, 16",
  addressShort: "ул. Восход, 16",
  geo: { lat: 55.832303, lon: 49.073895 },
  metro: "м. «Яшьлек», около 600 м",
  metroNote: "Остановки «ул. Восход» рядом",
  parking: "Парковка есть",
  // В источниках три номера. В демо — номер с сайта клиники; уточнить у клиники.
  phone: "+7 (843) 528-00-03",
  phoneDigits: "78435280003",
  phoneNote: "[основной номер — уточнить]",
  phonesFound: ["+7 (843) 528-00-03 (сайт)", "+7 (843) 567-34-23 (Яндекс)", "+7 (843) 212-34-27 (Telegram)"],
  telegram: "ortusdental",
  telegramUrl: "https://t.me/ortusdental",
  max: "https://max.ru/id1660092458_bot",
  vk: "https://vk.ru/ortusdental",
  whatsapp: "[WhatsApp — уточнить]",
  // Из структурированных данных их сайта; в демо помечено как «уточнить».
  hoursText: "[режим работы — уточнить]",
  hours: {
    // 0 = воскресенье
    weekday: { open: "07:30", close: "21:00" },
    weekend: { open: "08:00", close: "18:00" },
  },
  legal: "[юрлицо, ИНН, ОГРН, лицензия — от клиента]",
  yandexMaps: "https://yandex.ru/maps/org/dentistry_ortus/233822980203/",
  yandexReviews: "https://yandex.ru/maps/org/dentistry_ortus/233822980203/reviews/",
  rating: { value: 5.0, ratings: 692, reviews: 419 },
  routeUrl: "https://yandex.ru/maps/?rtext=~55.832303%2C49.073895&rtt=auto",
  naviUrl: "yandexnavi://build_route_on_map?lat_to=55.832303&lon_to=49.073895",
  contraindications: "Имеются противопоказания, необходима консультация специалиста",
  conceptMark:
    "Концепт сайта, подготовлен для «Ортус» студией Kovagor. Не является официальным сайтом компании",
  awards: [
    "ПроДокторов — среди лучших стоматологий региона несколько лет подряд",
    "2ГИС — «Лучшая клиника Московского района» 2023–2026",
    "«Клиника года» 2020–2026",
  ],
  awardsNote: "[формулировки согласовать]",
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
