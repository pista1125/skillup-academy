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

/** 1. Sejt átmérője mikroszkóp alatt (normálalakra írás) */
export const KozepMicroscopeFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 120"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Sejt átmérője 0,0000084 méter, normálalakja ismeretlen"
  >
    <rect x="6" y="6" width="348" height="108" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <circle cx="84" cy="60" r="34" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
    <circle cx="84" cy="60" r="10" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
    <line x1="50" y1="60" x2="118" y2="60" stroke={ROSE} strokeWidth="2" strokeDasharray="4 3" />
    <text x="230" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
      d = 0,0000084 m
    </text>
    <rect x="162" y="62" width="136" height="30" rx="6" fill="white" stroke={PURPLE} strokeWidth="1.5" />
    <text x="230" y="82" textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_PURPLE}>
      = ? · 10<tspan dy="-5" fontSize="9.5">?</tspan><tspan dy="5"> m</tspan>
    </text>
  </svg>
);

/** 2. Számegyenes kerekítéshez (6,448 tizedekre) */
export const KozepNumberLineRoundFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 110"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="A 6,448 szám elhelyezkedése a 6,4 és 6,5 között a számegyenesen"
  >
    <rect x="6" y="6" width="348" height="98" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <line x1="40" y1="62" x2="320" y2="62" stroke={MUTED} strokeWidth="2" />
    {[
      { x: 60, label: '6,40' },
      { x: 180, label: '6,45' },
      { x: 300, label: '6,50' },
    ].map((t) => (
      <g key={t.label}>
        <line x1={t.x} y1="54" x2={t.x} y2="70" stroke={SLATE} strokeWidth="1.8" />
        <text x={t.x} y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
          {t.label}
        </text>
      </g>
    ))}
    <circle cx="175" cy="62" r="5.5" fill={ROSE} />
    <text x="175" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill={ROSE}>
      6,448 → ?
    </text>
  </svg>
);

/** 3. SI-prefixum átváltás (GB -> kB) */
export const KozepScaleFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 110"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Adatmennyiség átváltása gigabájtból kilobájtba"
  >
    <rect x="6" y="6" width="348" height="98" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <rect x="24" y="34" width="118" height="44" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.8" />
    <text x="83" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill={INDIGO}>
      3,2 GB
    </text>
    <text x="83" y="70" textAnchor="middle" fontSize="10.5" fill={SLATE}>
      (1 GB = 10⁹ B)
    </text>

    <line x1="150" y1="56" x2="206" y2="56" stroke={PURPLE} strokeWidth="2.5" />
    <polygon points="210,56 200,50 200,62" fill={PURPLE} />

    <rect x="218" y="34" width="118" height="44" rx="8" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
    <text x="277" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_PURPLE}>
      ? kB
    </text>
    <text x="277" y="70" textAnchor="middle" fontSize="10.5" fill={SLATE}>
      (1 kB = 10³ B)
    </text>
  </svg>
);

/** 4. Téglatest alakú víztartály (m^3 -> liter) */
export const KozepTankFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 130"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="5 méter szor 4 méter szor 2 méteres téglatest tartály, térfogata literben ismeretlen"
  >
    <rect x="6" y="6" width="348" height="118" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <polygon points="48,46 148,46 176,28 76,28" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
    <rect x="48" y="46" width="100" height="52" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
    <polygon points="148,46 176,28 176,80 148,98" fill="#ddd6fe" stroke={PURPLE} strokeWidth="1.6" />

    <text x="98" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      5 m
    </text>
    <text x="172" y="96" fontSize="11" fontWeight="700" fill={SLATE}>
      4 m
    </text>
    <text x="32" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      2 m
    </text>

    <rect x="214" y="40" width="124" height="48" rx="8" fill="white" stroke={PURPLE} strokeWidth="1.5" />
    <text x="276" y="60" textAnchor="middle" fontSize="11.5" fill={MUTED}>
      Térfogat literben:
    </text>
    <text x="276" y="78" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={DARK_PURPLE}>
      V = ? liter
    </text>
  </svg>
);

/** 5. Föld–Nap távolság és fény terjedési ideje */
export const KozepSpeedFigure: React.FC = () => (
  <svg
    viewBox="0 0 360 115"
    className="w-full max-w-xs mx-auto"
    role="img"
    aria-label="Nap és Föld közötti távolság 1,5 szor 10 a nyolcadikon kilométer, fénysebesség 3 szor 10 az ötödiken km/s, idő ismeretlen"
  >
    <rect x="6" y="6" width="348" height="103" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <circle cx="52" cy="54" r="22" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
    <text x="52" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">
      Nap
    </text>
    <circle cx="308" cy="54" r="14" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
    <text x="308" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={INDIGO}>
      Föld
    </text>

    <line x1="80" y1="54" x2="286" y2="54" stroke={PURPLE} strokeWidth="2" strokeDasharray="5 4" />
    <polygon points="288,54 278,49 278,59" fill={PURPLE} />

    <text x="184" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      s = 1,5 · 10⁸ km
    </text>
    <text x="184" y="74" textAnchor="middle" fontSize="11" fill={MUTED}>
      c = 3 · 10⁵ km/s  |  t = ? s
    </text>
  </svg>
);
