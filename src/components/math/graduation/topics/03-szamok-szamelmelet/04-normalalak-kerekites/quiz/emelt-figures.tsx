import React from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';

/** 1. Kerekítési intervallum (7,2 tizedekre -> [? ; ?[) */
export const EmeltIntervalFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 110"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Számegyenes a 7,2 kerekített érték körüli ismeretlen intervallummal"
  >
    <rect x="6" y="6" width="348" height="98" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <line x1="34" y1="60" x2="326" y2="60" stroke={MUTED} strokeWidth="2" />
    <line x1="115" y1="60" x2="245" y2="60" stroke={PURPLE} strokeWidth="6" />
    <circle cx="115" cy="60" r="5.5" fill={PURPLE} />
    <circle cx="245" cy="60" r="5.5" fill="white" stroke={ROSE} strokeWidth="2.4" />
    <line x1="180" y1="52" x2="180" y2="68" stroke={SLATE} strokeWidth="1.8" />
    <text x="180" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK_PURPLE}>
      7,2
    </text>
    <text x="115" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={PURPLE}>
      ? (zárt)
    </text>
    <text x="245" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ROSE}>
      ? (nyílt)
    </text>
  </svg>
);

/** 2. Különbség hibahatára (a - b) */
export const EmeltSubErrorFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 120"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Két közelítő mennyiség különbségének hibahatára: a egyenlő 15,0 plusz-mínusz 0,4 és b egyenlő 9,0 plusz-mínusz 0,3"
  >
    <rect x="6" y="6" width="348" height="108" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <rect x="24" y="24" width="142" height="32" rx="7" fill={LILAC} stroke={PURPLE} strokeWidth="1.6" />
    <text x="95" y="45" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
      a = 15,0 ± 0,4
    </text>
    <text x="180" y="45" textAnchor="middle" fontSize="18" fontWeight="800" fill={SLATE}>
      −
    </text>
    <rect x="194" y="24" width="142" height="32" rx="7" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
    <text x="265" y="45" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INDIGO}>
      b = 9,0 ± 0,3
    </text>
    <rect x="86" y="70" width="188" height="30" rx="7" fill="white" stroke={ROSE} strokeWidth="1.6" />
    <text x="180" y="90" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={ROSE}>
      Δ(a − b) = ?
    </text>
  </svg>
);

/** 3. Téglalap legnagyobb lehetséges területe */
export const EmeltRectErrorFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 135"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Téglalap oldalai a egyenlő 8,0 plusz-mínusz 0,2 cm és b egyenlő 5,0 plusz-mínusz 0,1 cm, maximális területe ismeretlen"
  >
    <rect x="6" y="6" width="348" height="123" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <rect x="44" y="22" width="150" height="82" rx="4" fill="#ffe4e6" stroke={ROSE} strokeWidth="1.8" strokeDasharray="5 3" />
    <rect x="44" y="34" width="132" height="70" rx="2" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
    <text x="110" y="73" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={DARK_PURPLE}>
      T<tspan dy="3" fontSize="9.5">max</tspan><tspan dy="-3"> = ?</tspan>
    </text>
    <text x="118" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>
      a = 8,0 ± 0,2 cm
    </text>
    <text x="276" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      b = 5,0 ± 0,1 cm
    </text>
    <text x="276" y="80" textAnchor="middle" fontSize="11" fill={MUTED}>
      T<tspan dy="3" fontSize="8.5">max</tspan><tspan dy="-3"> = a</tspan><tspan dy="3" fontSize="8.5">max</tspan><tspan dy="-3"> · b</tspan><tspan dy="3" fontSize="8.5">max</tspan>
    </text>
  </svg>
);

/** 4. Kocka térfogatának relatív hibája */
export const EmeltCubeErrorFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 125"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Kocka élhossza 2 százalékos relatív hibával mérve, térfogatának relatív hibája ismeretlen"
  >
    <rect x="6" y="6" width="348" height="113" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <polygon points="56,42 116,42 140,26 80,26" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.8" />
    <rect x="56" y="42" width="60" height="58" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
    <polygon points="116,42 140,26 140,84 116,100" fill="#c7d2fe" stroke={INDIGO} strokeWidth="1.8" />
    <text x="86" y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK_PURPLE}>
      V = a³
    </text>
    <text x="246" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
      δ(a) = 2%
    </text>
    <rect x="176" y="64" width="140" height="32" rx="7" fill="white" stroke={ROSE} strokeWidth="1.6" />
    <text x="246" y="85" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={ROSE}>
      δ(V) ≈ ? %
    </text>
  </svg>
);

/** 5. Sűrűség maximális értéke (m / V) */
export const EmeltDensityFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 120"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Fémtest tömege 400 plusz-mínusz 4 gramm, térfogata 50 plusz-mínusz 1 köbcentiméter, maximális sűrűsége ismeretlen"
  >
    <rect x="6" y="6" width="348" height="108" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <rect x="24" y="24" width="148" height="72" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
    <text x="98" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
      m = 400 ± 4 g
    </text>
    <text x="98" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
      V = 50 ± 1 cm³
    </text>
    <rect x="194" y="34" width="142" height="52" rx="8" fill="white" stroke={PURPLE} strokeWidth="1.8" />
    <text x="265" y="56" textAnchor="middle" fontSize="11.5" fill={MUTED}>
      ρ = m / V
    </text>
    <text x="265" y="76" textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_PURPLE}>
      ρ<tspan dy="3" fontSize="9.5">max</tspan><tspan dy="-3"> = ? g/cm³</tspan>
    </text>
  </svg>
);
