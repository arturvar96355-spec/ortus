# Вереск — демо-сайт стоматологии (портфолио)

Учебно-демонстрационный проект студии Kovagor. **Клиника «Вереск», город Новоград, адрес, телефон, врачи, отзывы, цены и награды — вымышлены.** Любые совпадения случайны.

Next.js 16 (`output: 'export'`), TypeScript strict, Tailwind v4, Motion, GSAP + ScrollTrigger, Lenis.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в out/
npm run typecheck && npm run lint
```

## Деплой

Cloudflare Pages: build `npm run build`, output `out`. Резерв — GitHub Pages (`.github/workflows/pages.yml`, запуск вручную).
Переменная `NEXT_PUBLIC_SITE_URL` — для абсолютных OG-ссылок.

## Структура

- `src/content/*.ts` — все тексты, врачи, цены, подбор врача, план лечения, отзывы.
- `src/components/sections` — секции главной; `widgets` — интерактив (подбор врача, калькулятор, схема плана, до/после, запись); `art` — авторские SVG.
- `src/lib/typograph.ts` — типографика (неразрывные пробелы, «ёлочки», тире).
- `scripts/og.mjs` — генерация `public/og.jpg`.

Сайт не индексируется: `noindex`, `robots.txt: Disallow: /`.
