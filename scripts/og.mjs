import sharp from "sharp";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><radialGradient id="g" cx=".8" cy=".2" r="1"><stop offset="0" stop-color="#0f5b52"/><stop offset="1" stop-color="#072e29"/></radialGradient></defs>
<rect width="1200" height="630" fill="#f6f4ef"/><rect x="640" y="0" width="560" height="630" fill="url(#g)"/>
<g transform="translate(900 60) scale(.62)" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round">
<path d="M100 120 C92 70 110 28 150 26 C170 24 185 34 190 36 C195 34 210 24 230 26 C270 28 288 70 280 120 C278 138 262 148 190 148 C118 148 102 138 100 120 Z" fill="#fff"/>
<path d="M156 150 L224 150 L212 192 L168 192 Z" stroke="#8fe3cd" fill="rgba(143,227,205,.2)"/>
<path d="M164 200 L216 200 L209 392 Q190 412 171 392 Z" fill="rgba(255,255,255,.1)"/>
<path d="M170 230 L210 240 M170 260 L210 270 M170 290 L210 300 M170 320 L210 330 M170 350 L210 360" stroke="#8fe3cd"/></g>
<rect x="70" y="80" width="64" height="64" rx="18" fill="#0f5b52"/>
<text x="150" y="126" font-family="Manrope, Arial" font-weight="800" font-size="46" fill="#13201e">Ортус</text>
<text x="70" y="290" font-family="Manrope, Arial" font-weight="800" font-size="84" fill="#13201e">Сначала</text>
<text x="70" y="378" font-family="Manrope, Arial" font-weight="800" font-size="84" fill="#0f5b52">объясняем,</text>
<text x="70" y="466" font-family="Manrope, Arial" font-weight="800" font-size="84" fill="#13201e">потом лечим</text>
<text x="70" y="550" font-family="Arial" font-size="28" fill="#5e6b68">Стоматология в Казани · 5.0 на Яндекс Картах</text>
</svg>`;
await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile("public/og.jpg");
