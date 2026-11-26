# Ортус — сайт-концепт

Статический сайт-концепт стоматологии «Ортус» (Казань). Next.js 16 (`output: 'export'`), TypeScript strict, Tailwind v4, Motion, GSAP + ScrollTrigger, Lenis.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в out/
npm run typecheck && npm run lint
npm run placeholders   # список всех [заглушек] в /src/content
```

## Деплой

- **Cloudflare Pages**: подключить репозиторий, build command `npm run build`, output `out`.
- Резерв — GitHub Pages через Actions (если сайт не в корне домена — добавить `basePath`).
- Переменная `NEXT_PUBLIC_SITE_URL` — для абсолютных OG-ссылок.
- После деплоя проверить с мобильного интернета из России без VPN.

## Где что лежит

- `src/content/*.ts` — все тексты, врачи, цены (заглушки `null`), триаж, план лечения, отзывы.
- `src/components/sections` — секции главной; `widgets` — интерактив (подбор врача, калькулятор, план, до/после, запись); `art` — авторские SVG.
- `src/lib/typograph.ts` — типографика (nbsp, «ёлочки», тире).
- `scripts/og.mjs` — генерация `public/og.jpg`.
- Заглушки в квадратных скобках `[…]` в контенте автоматически рисуются пунктирной рамкой.

Сайт не индексируется: `noindex`, `robots.txt: Disallow: /`, метка концепта в футере.
