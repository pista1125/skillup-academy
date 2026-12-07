import React from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Hiányzó számjegyes kártya (oszthatóság 36-tal) */
export const MissingDigit36Fig: React.FC = () => (
  <svg
    viewBox="0 0 360 110"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="Négyjegyű szám négy dobozban: 4, x, 3, 2, amelynek 36-tal oszthatónak kell lennie"
  >
    {[
      { ch: '4', hl: false },
      { ch: 'x', hl: true },
      { ch: '3', hl: false },
      { ch: '2', hl: false },
    ].map((d, i) => (
      <g key={i} transform={`translate(${54 + i * 66}, 16)`}>
        <rect
          x="0"
          y="0"
          width="54"
          height="54"
          rx="10"
          fill={d.hl ? '#fff1f2' : LILAC}
          stroke={d.hl ? ROSE : PURPLE}
          strokeWidth="2"
        />
        <text
          x="27"
          y="36"
          textAnchor="middle"
          fill={d.hl ? ROSE : DARK_PURPLE}
          fontSize="24"
          fontWeight="700"
        >
          {d.ch}
        </text>
      </g>
    ))}
    <text x="180" y="96" textAnchor="middle" fill={SLATE} fontSize="12.5" fontWeight="600">
      36 | 4x32   (x = ?)
    </text>
  </svg>
);

/** 2. Üres osztófa a 180 prímtényezős felbontásához */
export const FactorTreeBlankFig: React.FC = () => (
  <svg
    viewBox="0 0 340 165"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="Hiányos osztófa a 180 számhoz, a leveleknél kérdőjelekkel"
  >
    <line x1="170" y1="38" x2="105" y2="78" stroke={MUTED} strokeWidth="1.8" />
    <line x1="170" y1="38" x2="235" y2="78" stroke={MUTED} strokeWidth="1.8" />
    <line x1="105" y1="98" x2="68" y2="134" stroke={MUTED} strokeWidth="1.8" />
    <line x1="105" y1="98" x2="142" y2="134" stroke={MUTED} strokeWidth="1.8" />
    <line x1="235" y1="98" x2="198" y2="134" stroke={MUTED} strokeWidth="1.8" />
    <line x1="235" y1="98" x2="272" y2="134" stroke={MUTED} strokeWidth="1.8" />

    <rect x="142" y="14" width="56" height="28" rx="8" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
    <text x="170" y="33" textAnchor="middle" fill={DARK_PURPLE} fontSize="14" fontWeight="700">
      180
    </text>

    {[
      [105, 86, '18'],
      [235, 86, '10'],
    ].map(([x, y, txt]) => (
      <g key={String(txt)}>
        <rect x={Number(x) - 22} y={Number(y) - 13} width="44" height="26" rx="7" fill="#ffffff" stroke={INDIGO} strokeWidth="1.6" />
        <text x={Number(x)} y={Number(y) + 5} textAnchor="middle" fill={DARK_INDIGO} fontSize="13.5" fontWeight="700">
          {txt}
        </text>
      </g>
    ))}

    {[68, 142, 198, 272].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="142" r="15" fill="#fff1f2" stroke={ROSE} strokeWidth="1.6" />
        <text x={cx} y="147" textAnchor="middle" fill={ROSE} fontSize="14" fontWeight="700">
          ?
        </text>
      </g>
    ))}
  </svg>
);

/** 3. Venn-diagram vázlat LNKO/LKKT kérdéshez (megoldás elárulása nélkül) */
export const VennGcdQuizFig: React.FC = () => (
  <svg
    viewBox="0 0 380 155"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="Két egymást metsző kör két szám prímtényezőivel, a metszetben LNKO kérdőjellel"
  >
    <circle cx="145" cy="82" r="56" fill={LILAC} fillOpacity="0.65" stroke={PURPLE} strokeWidth="2" />
    <circle cx="235" cy="82" r="56" fill={INDIGO_BG} fillOpacity="0.65" stroke={INDIGO} strokeWidth="2" />

    <text x="80" y="24" textAnchor="middle" fill={DARK_PURPLE} fontSize="12.5" fontWeight="700">
      a = 2³ · 3 · 5
    </text>
    <text x="300" y="24" textAnchor="middle" fill={DARK_INDIGO} fontSize="12.5" fontWeight="700">
      b = 2² · 3² · 7
    </text>

    <text x="190" y="78" textAnchor="middle" fill={ROSE} fontSize="12" fontWeight="700">
      LNKO
    </text>
    <text x="190" y="96" textAnchor="middle" fill={ROSE} fontSize="16" fontWeight="700">
      ?
    </text>
  </svg>
);

/** 4. Téglalap lefedése a lehető legnagyobb négyzet alakú csempékkel */
export const TileRectQuizFig: React.FC = () => (
  <svg
    viewBox="0 0 380 155"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="60 cm szor 84 cm-es téglalap, sarkában egy d oldalú négyzet alakú csempével"
  >
    <rect x="75" y="28" width="230" height="96" rx="4" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
    <rect x="75" y="28" width="38" height="38" fill="#fff1f2" stroke={ROSE} strokeWidth="2" />
    <text x="94" y="52" textAnchor="middle" fill={ROSE} fontSize="13" fontWeight="700">
      d × d
    </text>
    <text x="190" y="20" textAnchor="middle" fill={DARK_PURPLE} fontSize="13" fontWeight="700">
      84 cm
    </text>
    <text x="52" y="80" textAnchor="middle" fill={DARK_PURPLE} fontSize="13" fontWeight="700">
      60 cm
    </text>
    <text x="190" y="144" textAnchor="middle" fill={SLATE} fontSize="12" fontWeight="600">
      Legnagyobb csempeoldal: d = ? cm
    </text>
  </svg>
);

/** 5. Két buszjárat közös indulási ideje */
export const BusCycleQuizFig: React.FC = () => (
  <svg
    viewBox="0 0 400 135"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="Két idővonal 7:00-tól indulva: az A busz 15 percenként, a B busz 20 percenként indul, a következő közös indulás kérdőjellel"
  >
    {/* A busz */}
    <text x="20" y="42" fill={DARK_PURPLE} fontSize="12" fontWeight="700">
      A busz (+15 p)
    </text>
    <line x1="115" y1="38" x2="365" y2="38" stroke={PURPLE} strokeWidth="2" />
    <circle cx="120" cy="38" r="5" fill={PURPLE} />
    <circle cx="180" cy="38" r="4" fill={PURPLE} />
    <circle cx="240" cy="38" r="4" fill={PURPLE} />
    <circle cx="300" cy="38" r="4" fill={PURPLE} />
    <circle cx="355" cy="38" r="6" fill={ROSE} />

    {/* B busz */}
    <text x="20" y="88" fill={DARK_INDIGO} fontSize="12" fontWeight="700">
      B busz (+20 p)
    </text>
    <line x1="115" y1="84" x2="365" y2="84" stroke={INDIGO} strokeWidth="2" />
    <circle cx="120" cy="84" r="5" fill={INDIGO} />
    <circle cx="200" cy="84" r="4" fill={INDIGO} />
    <circle cx="280" cy="84" r="4" fill={INDIGO} />
    <circle cx="355" cy="84" r="6" fill={ROSE} />

    {/* Függőleges közös vonalak */}
    <line x1="120" y1="22" x2="120" y2="105" stroke={SLATE} strokeWidth="1.2" strokeDasharray="3 3" />
    <text x="120" y="122" textAnchor="middle" fill={SLATE} fontSize="12" fontWeight="700">
      7:00
    </text>

    <line x1="355" y1="22" x2="355" y2="105" stroke={ROSE} strokeWidth="1.5" strokeDasharray="3 3" />
    <text x="355" y="122" textAnchor="middle" fill={ROSE} fontSize="12.5" fontWeight="700">
      ? : ?
    </text>
  </svg>
);
