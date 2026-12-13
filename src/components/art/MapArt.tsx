/** Схематичная карта вокруг клиники (иллюстрация, не навигация). */
export function MapArt() {
  return (
    <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Схема: клиника на ул. Сосновая, 12 рядом с остановкой «Сосновая аллея»">
      <rect width="640" height="420" fill="#e8efe9" />
      <g stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none">
        <path d="M-10 300 C120 290 200 200 330 210 S560 120 660 130" />
        <path d="M120 -10 C140 120 200 220 190 430" />
        <path d="M420 -10 C400 90 440 220 520 430" />
        <path d="M-10 110 C100 130 250 90 330 60 S520 40 660 60" />
      </g>
      <g stroke="#fff" strokeWidth="6" fill="none"><path d="M60 380 C200 330 300 350 420 300 S560 280 660 250" /><path d="M250 -10 C260 60 300 120 330 210" /></g>
      <rect x="470" y="250" width="110" height="70" rx="14" fill="#cfe3d6" />
      <rect x="60" y="140" width="90" height="60" rx="12" fill="#d9e8dc" />
      {/* метро */}
      <g transform="translate(168 300)">
        <circle r="17" fill="#13201e" /><text textAnchor="middle" y="6" fontSize="18" fontWeight="800" fill="#fff" fontFamily="var(--font-display)">А</text>
        <text x="26" y="6" fontSize="14" fontWeight="700" fill="#13201e" fontFamily="var(--font-sans)">Сосновая аллея</text>
      </g>
      {/* путь */}
      <path d="M168 300 C230 290 280 250 330 212" stroke="#0f5b52" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" fill="none" />
      {/* клиника */}
      <g transform="translate(330 205)">
        <circle r="46" fill="#0f5b52" opacity=".12"><animate attributeName="r" values="30;56;30" dur="3.4s" repeatCount="indefinite" /></circle>
        <path d="M0 14 C-16 -6 -22 -14 -22 -24 a22 22 0 0144 0 C22 -14 16 -6 0 14z" fill="#0f5b52" stroke="#fff" strokeWidth="3" />
        <circle cy="-24" r="8" fill="#fff" />
        <g transform="translate(18 -44)"><rect width="118" height="30" rx="15" fill="#fff" /><text x="59" y="20" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f5b52" fontFamily="var(--font-display)">Вереск</text></g>
      </g>
      <g transform="translate(498 270)"><rect width="64" height="26" rx="13" fill="#fff" /><text x="32" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5e6b68" fontFamily="var(--font-sans)">Парковка</text></g>
    </svg>
  );
}
