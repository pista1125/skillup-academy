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

/** 1. Pozitív osztók száma vázlat (nem árulja el a szorzatot) */
export const DivisorGridQuizFig: React.FC = () => (
  <svg
    viewBox="0 0 380 120"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="A 2 a negyediken szorozva 3 a másodikon szorozva 5 prímtényezős felbontás osztószám-kereső sémája"
  >
    <rect x="20" y="16" width="340" height="40" rx="10" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
    <text x="190" y="42" textAnchor="middle" fill={DARK_PURPLE} fontSize="16" fontWeight="700">
      n = 2⁴ · 3² · 5¹
    </text>
    {[
      ['2⁰ … 2⁴', 75],
      ['3⁰ … 3²', 190],
      ['5⁰ … 5¹', 305],
    ].map(([lbl, cx]) => (
      <g key={String(lbl)}>
        <rect x={Number(cx) - 46} y="72" width="92" height="32" rx="8" fill="#fff1f2" stroke={ROSE} strokeWidth="1.5" />
        <text x={Number(cx)} y="93" textAnchor="middle" fill={ROSE} fontSize="12.5" fontWeight="700">
          {lbl}
        </text>
      </g>
    ))}
  </svg>
);

/** 2. Negatív szám maradékos osztása számegyenesen */
export const RemainderLineQuizFig: React.FC = () => (
  <svg
    viewBox="0 0 400 125"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="Számegyenes a mínusz 37 és a 6 többszörösei körül, a maradékos osztás q és r értékeivel kérdőjelként"
  >
    <line x1="25" y1="68" x2="375" y2="68" stroke={SLATE} strokeWidth="2" />
    <polygon points="375,68 366,63 366,73" fill={SLATE} />
    {[
      [70, '6 · q', INDIGO],
      [185, '−37', ROSE],
      [295, '6 · (q + 1)', INDIGO],
    ].map(([x, lbl, col]) => (
      <g key={String(lbl)}>
        <line x1={Number(x)} y1="58" x2={Number(x)} y2="78" stroke={String(col)} strokeWidth="2.4" />
        <text x={Number(x)} y="98" textAnchor="middle" fill={String(col)} fontSize="13" fontWeight="700">
          {lbl}
        </text>
      </g>
    ))}
    <path d="M 70 62 Q 127.5 26 185 62" fill="none" stroke={PURPLE} strokeWidth="2" />
    <text x="128" y="34" textAnchor="middle" fill={DARK_PURPLE} fontSize="12.5" fontWeight="700">
      + r  (0 ≤ r &lt; 6)
    </text>
    <text x="200" y="118" textAnchor="middle" fill={MUTED} fontSize="11.5">
      −37 = 6 · q + r   ⇒   r = ?
    </text>
  </svg>
);

/** 3. Hatvány maradékának ciklusa modulo 5 */
export const ModuloCycleQuizFig: React.FC = () => (
  <svg
    viewBox="0 0 380 125"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="A 3 hatványainak 5-tel való osztási maradékát kérdező ciklusdiagram"
  >
    {[
      [55, '3¹'],
      [145, '3²'],
      [235, '3³'],
      [325, '3⁴'],
    ].map(([cx, lbl], idx) => (
      <g key={String(lbl)}>
        <rect x={Number(cx) - 32} y="24" width="64" height="44" rx="10" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
        <text x={Number(cx)} y="44" textAnchor="middle" fill={DARK_INDIGO} fontSize="13" fontWeight="700">
          {lbl}
        </text>
        <text x={Number(cx)} y="61" textAnchor="middle" fill={ROSE} fontSize="12" fontWeight="700">
          mod 5 = ?
        </text>
        {idx < 3 && (
          <line x1={Number(cx) + 34} y1="46" x2={Number(cx) + 56} y2="46" stroke={MUTED} strokeWidth="1.6" />
        )}
      </g>
    ))}
    <rect x="75" y="84" width="230" height="30" rx="8" fill={LILAC} stroke={PURPLE} strokeWidth="1.4" />
    <text x="190" y="104" textAnchor="middle" fill={DARK_PURPLE} fontSize="13" fontWeight="700">
      3²⁰²⁷ maradéka 5-tel osztva = ?
    </text>
  </svg>
);

/** 4. Adott osztószámú legkisebb szám keresése */
export const PrimePowerTargetFig: React.FC = () => (
  <svg
    viewBox="0 0 360 115"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="Kártya a pontosan 15 pozitív osztóval rendelkező legkisebb n természetes szám kereséséhez"
  >
    <rect x="24" y="14" width="312" height="86" rx="12" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
    <text x="180" y="42" textAnchor="middle" fill={DARK_PURPLE} fontSize="14" fontWeight="700">
      d(n) = (α₁ + 1)(α₂ + 1) · … = 15
    </text>
    <text x="180" y="68" textAnchor="middle" fill={SLATE} fontSize="12.5">
      n = p₁<tspan dy="-4.5" fontSize="9.5">α₁</tspan><tspan dy="4.5"> · p₂</tspan><tspan dy="-4.5" fontSize="9.5">α₂</tspan><tspan dy="4.5"> · …   (p₁ &lt; p₂ &lt; … prímek)</tspan>
    </text>
    <text x="180" y="90" textAnchor="middle" fill={ROSE} fontSize="13" fontWeight="700">
      Legkisebb ilyen n = ?
    </text>
  </svg>
);

/** 5. Tört egész értékei oszthatósággal */
export const FractionDivisibilityFig: React.FC = () => (
  <svg
    viewBox="0 0 360 115"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="A 3n plusz 17 per n plusz 1 tört egész értékeinek keresése egész rész leválasztásával"
  >
    <rect x="20" y="16" width="136" height="62" rx="10" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.8" />
    <text x="88" y="42" textAnchor="middle" fill={DARK_INDIGO} fontSize="14.5" fontWeight="700">
      3n + 17
    </text>
    <line x1="46" y1="49" x2="130" y2="49" stroke={DARK_INDIGO} strokeWidth="1.8" />
    <text x="88" y="68" textAnchor="middle" fill={DARK_INDIGO} fontSize="14.5" fontWeight="700">
      n + 1
    </text>

    <text x="176" y="53" textAnchor="middle" fill={SLATE} fontSize="18" fontWeight="700">
      =
    </text>

    <rect x="196" y="16" width="144" height="62" rx="10" fill="#fff1f2" stroke={ROSE} strokeWidth="1.8" />
    <text x="268" y="53" textAnchor="middle" fill={ROSE} fontSize="14.5" fontWeight="700">
      ?  +  ? / (n + 1)
    </text>

    <text x="180" y="102" textAnchor="middle" fill={SLATE} fontSize="12" fontWeight="600">
      Hány n ∈ Z⁺ esetén egész a tört?
    </text>
  </svg>
);
