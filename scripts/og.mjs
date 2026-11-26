import sharp from "sharp";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><radialGradient id="g" cx=".8" cy=".2" r="1"><stop offset="0" stop-color="#6f507d"/><stop offset="1" stop-color="#2b1f36"/></radialGradient></defs>
<rect width="1200" height="630" fill="#f7f5f9"/><rect x="640" y="0" width="560" height="630" fill="url(#g)"/>
<g transform="translate(900 60) scale(.62)" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round">
<path d="M100 120 C92 70 110 28 150 26 C170 24 185 34 190 36 C195 34 210 24 230 26 C270 28 288 70 280 120 C278 138 262 148 190 148 C118 148 102 138 100 120 Z" fill="#fff"/>
<path d="M156 150 L224 150 L212 192 L168 192 Z" stroke="#a9c6e8" fill="rgba(169,198,232,.2)"/>
<path d="M164 200 L216 200 L209 392 Q190 412 171 392 Z" fill="rgba(255,255,255,.1)"/>
<path d="M170 230 L210 240 M170 260 L210 270 M170 290 L210 300 M170 320 L210 330 M170 350 L210 360" stroke="#a9c6e8"/></g>

<text x="70" y="290" font-family="Manrope, Arial" font-weight="800" font-size="84" fill="#1f1a26">Сначала</text>
<text x="70" y="378" font-family="Manrope, Arial" font-weight="800" font-size="84" fill="#6f507d">объясняем,</text>
<text x="70" y="466" font-family="Manrope, Arial" font-weight="800" font-size="84" fill="#1f1a26">потом лечим</text>
<text x="70" y="550" font-family="Arial" font-size="28" fill="#625c6b">Стоматология в Казани · 5.0 на Яндекс Картах</text>
</svg>`;
const logo = await sharp("public/img/logo.png").resize({ height: 90 }).toBuffer();
await sharp(Buffer.from(svg)).composite([{ input: logo, left: 70, top: 70 }]).jpeg({ quality: 88 }).toFile("public/og.jpg");
