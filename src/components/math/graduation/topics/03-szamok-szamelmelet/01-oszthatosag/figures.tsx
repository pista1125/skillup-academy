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
const DARK_INDIGO = '#312e81';

/** 1. Oszthatósági szabályok összefoglaló kártya (végződés, számjegyösszeg, összetett) */
export const DivisibilityRulesCardFig: React.FC = () => (
  <svg
    viewBox="0 0 640 250"
    className="w-full max-w-2xl mx-auto"
    role="img"
    aria-label="Oszthatósági szabályok három csoportja: végződés alapú, számjegyösszeg alapú és összetett oszthatósági szabályok"
  >
    {/* 1. oszlop: Végződés alapú */}
    <rect x="10" y="14" width="198" height="222" rx="12" fill={LILAC} stroke={PURPLE} strokeWidth="1.6" />
    <rect x="10" y="14" width="198" height="36" rx="12" fill={PURPLE} />
    <rect x="10" y="34" width="198" height="16" fill={PURPLE} />
    <text x="109" y="38" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
      Végződés alapján
    </text>
    {[
      ['2', 'utolsó jegy páros (0,2,4,6,8)'],
      ['5', 'utolsó jegy 0 vagy 5'],
      ['10', 'utolsó jegy 0'],
      ['4', 'utolsó két jegy osztható 4-gyel'],
      ['25', 'utolsó két jegy: 00, 25, 50, 75'],
    ].map(([d, desc], i) => (
      <g key={d} transform={`translate(22, ${66 + i * 33})`}>
        <rect x="0" y="-12" width="26" height="22" rx="6" fill="#ffffff" stroke={PURPLE} strokeWidth="1.2" />
        <text x="13" y="3" textAnchor="middle" fill={DARK_PURPLE} fontSize="12" fontWeight="700">
          {d}
        </text>
        <text x="33" y="3" fill={SLATE} fontSize="10.5">
          {desc}
        </text>
      </g>
    ))}

    {/* 2. oszlop: Számjegyösszeg alapú */}
    <rect x="221" y="14" width="198" height="222" rx="12" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
    <rect x="221" y="14" width="198" height="36" rx="12" fill={INDIGO} />
    <rect x="221" y="34" width="198" height="16" fill={INDIGO} />
    <text x="320" y="38" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
      Számjegyösszeg alapján
    </text>
    {[
      ['3', 'jegyek összege osztható 3-mal'],
      ['9', 'jegyek összege osztható 9-cel'],
    ].map(([d, desc], i) => (
      <g key={d} transform={`translate(233, ${72 + i * 44})`}>
        <rect x="0" y="-13" width="26" height="24" rx="6" fill="#ffffff" stroke={INDIGO} strokeWidth="1.2" />
        <text x="13" y="3" textAnchor="middle" fill={DARK_INDIGO} fontSize="12.5" fontWeight="700">
          {d}
        </text>
        <text x="34" y="3" fill={SLATE} fontSize="10.5">
          {desc}
        </text>
      </g>
    ))}
    <rect x="233" y="152" width="174" height="70" rx="8" fill="#ffffff" stroke={INDIGO} strokeWidth="1" strokeDasharray="4 3" />
    <text x="320" y="172" textAnchor="middle" fill={DARK_INDIGO} fontSize="11" fontWeight="700">
      Példa: 4 752
    </text>
    <text x="320" y="191" textAnchor="middle" fill={SLATE} fontSize="11">
      4 + 7 + 5 + 2 = 18
    </text>
    <text x="320" y="209" textAnchor="middle" fill={MUTED} fontSize="10.5">
      3 | 18 és 9 | 18 → 3-mal és 9-cel is!
    </text>

    {/* 3. oszlop: Összetett szabályok */}
    <rect x="432" y="14" width="198" height="222" rx="12" fill="#fff1f2" stroke={ROSE} strokeWidth="1.6" />
    <rect x="432" y="14" width="198" height="36" rx="12" fill={ROSE} />
    <rect x="432" y="34" width="198" height="16" fill={ROSE} />
    <text x="531" y="38" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
      Relatív prím párokkal
    </text>
    {[
      ['6', '2-vel és 3-mal is'],
      ['12', '3-mal és 4-gyel is'],
      ['15', '3-mal és 5-tel is'],
      ['36', '4-gyel és 9-cel is'],
      ['45', '5-tel és 9-cel is'],
    ].map(([d, desc], i) => (
      <g key={d} transform={`translate(444, ${66 + i * 33})`}>
        <rect x="0" y="-12" width="28" height="22" rx="6" fill="#ffffff" stroke={ROSE} strokeWidth="1.2" />
        <text x="14" y="3" textAnchor="middle" fill={ROSE} fontSize="12" fontWeight="700">
          {d}
        </text>
        <text x="36" y="3" fill={SLATE} fontSize="11">
          {desc}
        </text>
      </g>
    ))}
  </svg>
);

/** 2. Eratoszthenész szitája (1–30) */
export const EratosthenesSieveFig: React.FC = () => {
  const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  const cols = 10;
  const cellW = 48;
  const cellH = 42;
  const startX = 60;
  const startY = 32;

  return (
    <svg
      viewBox="0 0 600 210"
      className="w-full max-w-xl mx-auto"
      role="img"
      aria-label="Eratoszthenész szitája 1-től 30-ig: a 10 prímszám kiemelve, az 1 sem prím sem összetett, az összetett számok kiszűrve"
    >
      <text x="300" y="20" textAnchor="middle" fill={DARK_PURPLE} fontSize="13" fontWeight="700">
        Eratoszthenész szitája 1-től 30-ig (elég 2, 3 és 5 többszöröseit kihúzni, mert 7² = 49 &gt; 30)
      </text>

      {Array.from({ length: 30 }, (_, idx) => {
        const n = idx + 1;
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = startX + c * cellW;
        const y = startY + r * cellH;
        const isOne = n === 1;
        const isPrime = primes.has(n);

        const fill = isOne ? '#fff1f2' : isPrime ? LILAC : '#f8fafc';
        const stroke = isOne ? ROSE : isPrime ? PURPLE : GRID;
        const textFill = isOne ? ROSE : isPrime ? DARK_PURPLE : MUTED;

        return (
          <g key={n}>
            <rect x={x + 3} y={y + 3} width={cellW - 6} height={cellH - 6} rx="8" fill={fill} stroke={stroke} strokeWidth={isPrime || isOne ? 1.8 : 1} />
            <text x={x + cellW / 2} y={y + cellH / 2 + 5} textAnchor="middle" fill={textFill} fontSize="14" fontWeight={isPrime ? '700' : '500'}>
              {n}
            </text>
            {!isPrime && !isOne && (
              <line x1={x + 11} y1={y + cellH - 10} x2={x + cellW - 11} y2={y + 10} stroke={MUTED} strokeWidth="1.2" opacity="0.55" />
            )}
          </g>
        );
      })}

      {/* Jelmagyarázat */}
      <g transform="translate(88, 174)">
        <rect x="0" y="0" width="18" height="18" rx="4" fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
        <text x="25" y="13" fill={SLATE} fontSize="11.5">
          Prímszám (10 db)
        </text>
        <rect x="148" y="0" width="18" height="18" rx="4" fill="#fff1f2" stroke={ROSE} strokeWidth="1.5" />
        <text x="173" y="13" fill={SLATE} fontSize="11.5">
          1 (se nem prím, se nem összetett)
        </text>
        <rect x="372" y="0" width="18" height="18" rx="4" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
        <line x1="375" y1="15" x2="387" y2="3" stroke={MUTED} strokeWidth="1.2" opacity="0.6" />
        <text x="397" y="13" fill={SLATE} fontSize="11.5">
          Összetett szám
        </text>
      </g>
    </svg>
  );
};

/** 3. Prímtényezős felbontás: osztófa és függőleges elrendezés (360 = 2³ · 3² · 5) */
export const PrimeFactorTreeFig: React.FC = () => (
  <svg
    viewBox="0 0 600 245"
    className="w-full max-w-xl mx-auto"
    role="img"
    aria-label="A 360 prímtényezős felbontása két módszerrel: osztófával és függőleges osztással, eredménye 2 a harmadikon szorozva 3 a másodikon szorozva 5"
  >
    {/* Bal oldal: Osztófa */}
    <text x="170" y="22" textAnchor="middle" fill={DARK_PURPLE} fontSize="13" fontWeight="700">
      1. Osztófa (bármilyen szorzattal kezdhető)
    </text>

    {/* Élek */}
    <line x1="170" y1="54" x2="105" y2="96" stroke={MUTED} strokeWidth="1.6" />
    <line x1="170" y1="54" x2="235" y2="96" stroke={MUTED} strokeWidth="1.6" />
    <line x1="105" y1="112" x2="65" y2="152" stroke={MUTED} strokeWidth="1.6" />
    <line x1="105" y1="112" x2="145" y2="152" stroke={MUTED} strokeWidth="1.6" />
    <line x1="235" y1="112" x2="198" y2="152" stroke={MUTED} strokeWidth="1.6" />
    <line x1="235" y1="112" x2="272" y2="152" stroke={MUTED} strokeWidth="1.6" />
    <line x1="65" y1="168" x2="40" y2="205" stroke={MUTED} strokeWidth="1.6" />
    <line x1="65" y1="168" x2="90" y2="205" stroke={MUTED} strokeWidth="1.6" />
    <line x1="145" y1="168" x2="122" y2="205" stroke={MUTED} strokeWidth="1.6" />
    <line x1="145" y1="168" x2="168" y2="205" stroke={MUTED} strokeWidth="1.6" />

    {/* Belső csúcsok */}
    {[
      [170, 48, '360'],
      [105, 104, '36'],
      [235, 104, '10'],
      [65, 160, '4'],
      [145, 160, '9'],
    ].map(([cx, cy, label]) => (
      <g key={String(label)}>
        <rect x={Number(cx) - 22} y={Number(cy) - 14} width="44" height="28" rx="8" fill="#ffffff" stroke={SLATE} strokeWidth="1.4" />
        <text x={Number(cx)} y={Number(cy) + 5} textAnchor="middle" fill={SLATE} fontSize="13" fontWeight="700">
          {label}
        </text>
      </g>
    ))}

    {/* Prím levelek */}
    {[
      [40, 212, '2'],
      [90, 212, '2'],
      [122, 212, '3'],
      [168, 212, '3'],
      [198, 160, '2'],
      [272, 160, '5'],
    ].map(([cx, cy, label], i) => (
      <g key={i}>
        <circle cx={Number(cx)} cy={Number(cy)} r="15" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
        <text x={Number(cx)} y={Number(cy) + 5} textAnchor="middle" fill={DARK_PURPLE} fontSize="13.5" fontWeight="700">
          {label}
        </text>
      </g>
    ))}

    {/* Elválasztó vonal */}
    <line x1="335" y1="18" x2="335" y2="232" stroke={GRID} strokeWidth="1.5" strokeDasharray="5 4" />

    {/* Jobb oldal: Függőleges osztás */}
    <text x="468" y="22" textAnchor="middle" fill={DARK_INDIGO} fontSize="13" fontWeight="700">
      2. Függőleges osztás
    </text>

    <line x1="468" y1="38" x2="468" y2="196" stroke={INDIGO} strokeWidth="2" />
    {[
      ['360', '2'],
      ['180', '2'],
      ['90', '2'],
      ['45', '3'],
      ['15', '3'],
      ['5', '5'],
      ['1', ''],
    ].map(([left, right], i) => (
      <g key={i} transform={`translate(0, ${54 + i * 23})`}>
        <text x="456" y="0" textAnchor="end" fill={SLATE} fontSize="13.5" fontWeight="600">
          {left}
        </text>
        {right && (
          <>
            <rect x="478" y="-14" width="26" height="20" rx="5" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.2" />
            <text x="491" y="1" textAnchor="middle" fill={DARK_INDIGO} fontSize="13" fontWeight="700">
              {right}
            </text>
          </>
        )}
      </g>
    ))}

    {/* Eredmény sáv */}
    <rect x="368" y="206" width="204" height="30" rx="8" fill={LILAC} stroke={PURPLE} strokeWidth="1.4" />
    <text x="470" y="226" textAnchor="middle" fill={DARK_PURPLE} fontSize="13.5" fontWeight="700">
      360 = 2³ · 3² · 5
    </text>
  </svg>
);

/** 4. LNKO és LKKT Venn-diagramja prímtényezőkkel (84 és 90) */
export const GcdLcmVennFig: React.FC = () => (
  <svg
    viewBox="0 0 600 240"
    className="w-full max-w-xl mx-auto"
    role="img"
    aria-label="84 és 90 prímtényezőinek Venn-diagramja: a metszet a 2 és 3, amelynek szorzata az LNKO = 6; az összes tényező szorzata az LKKT = 1260"
  >
    <text x="300" y="20" textAnchor="middle" fill={SLATE} fontSize="13" fontWeight="700">
      84 = 2² · 3 · 7  és  90 = 2 · 3² · 5 prímtényezői Venn-diagramon
    </text>

    {/* Bal kör: 84 */}
    <circle cx="225" cy="116" r="76" fill={LILAC} fillOpacity="0.65" stroke={PURPLE} strokeWidth="2.2" />
    {/* Jobb kör: 90 */}
    <circle cx="375" cy="116" r="76" fill={INDIGO_BG} fillOpacity="0.65" stroke={INDIGO} strokeWidth="2.2" />

    {/* Kör címkék */}
    <text x="132" y="54" textAnchor="middle" fill={DARK_PURPLE} fontSize="13" fontWeight="700">
      84 tényezői
    </text>
    <text x="468" y="54" textAnchor="middle" fill={DARK_INDIGO} fontSize="13" fontWeight="700">
      90 tényezői
    </text>

    {/* Csak 84-ben: 2 és 7 */}
    <circle cx="192" cy="98" r="17" fill="#ffffff" stroke={PURPLE} strokeWidth="1.6" />
    <text x="192" y="103" textAnchor="middle" fill={DARK_PURPLE} fontSize="14" fontWeight="700">
      2
    </text>
    <circle cx="192" cy="140" r="17" fill="#ffffff" stroke={PURPLE} strokeWidth="1.6" />
    <text x="192" y="145" textAnchor="middle" fill={DARK_PURPLE} fontSize="14" fontWeight="700">
      7
    </text>

    {/* Metszet (közös tényezők): 2 és 3 */}
    <circle cx="300" cy="96" r="18" fill={ROSE} />
    <text x="300" y="101" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
      2
    </text>
    <circle cx="300" cy="138" r="18" fill={ROSE} />
    <text x="300" y="143" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
      3
    </text>

    {/* Csak 90-ben: 3 és 5 */}
    <circle cx="408" cy="98" r="17" fill="#ffffff" stroke={INDIGO} strokeWidth="1.6" />
    <text x="408" y="103" textAnchor="middle" fill={DARK_INDIGO} fontSize="14" fontWeight="700">
      3
    </text>
    <circle cx="408" cy="140" r="17" fill="#ffffff" stroke={INDIGO} strokeWidth="1.6" />
    <text x="408" y="145" textAnchor="middle" fill={DARK_INDIGO} fontSize="14" fontWeight="700">
      5
    </text>

    {/* Alsó összefoglaló dobozok */}
    <rect x="34" y="198" width="244" height="34" rx="8" fill="#fff1f2" stroke={ROSE} strokeWidth="1.5" />
    <text x="156" y="220" textAnchor="middle" fill={ROSE} fontSize="12.5" fontWeight="700">
      LNKO(84; 90) = metszet = 2 · 3 = 6
    </text>

    <rect x="298" y="198" width="272" height="34" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
    <text x="434" y="220" textAnchor="middle" fill={DARK_INDIGO} fontSize="12.5" fontWeight="700">
      LKKT(84; 90) = unió = 2² · 3² · 5 · 7 = 1260
    </text>
  </svg>
);

/** 5. LNKO(a,b) · LKKT(a,b) = a · b egyensúly-ábra */
export const GcdLcmBalanceFig: React.FC = () => (
  <svg
    viewBox="0 0 600 215"
    className="w-full max-w-xl mx-auto"
    role="img"
    aria-label="Kétágú mérleg, amely az LNKO(a, b) szorozva LKKT(a, b) egyenlő a szorozva b összefüggést mutatja 12 és 18 példáján"
  >
    {/* Mérleg alap és tengely */}
    <polygon points="300,145 278,180 322,180" fill={SLATE} />
    <rect x="255" y="180" width="90" height="8" rx="4" fill={SLATE} />
    <line x1="115" y1="140" x2="485" y2="140" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" />
    <circle cx="300" cy="140" r="8" fill={ROSE} />

    {/* Bal serpenyő: LNKO · LKKT */}
    <rect x="52" y="64" width="212" height="66" rx="12" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
    <text x="158" y="88" textAnchor="middle" fill={DARK_PURPLE} fontSize="13.5" fontWeight="700">
      LNKO(a, b) · LKKT(a, b)
    </text>
    <text x="158" y="114" textAnchor="middle" fill={SLATE} fontSize="13" fontWeight="600">
      6 · 36 = 216
    </text>

    {/* Jobb serpenyő: a · b */}
    <rect x="336" y="64" width="212" height="66" rx="12" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
    <text x="442" y="88" textAnchor="middle" fill={DARK_INDIGO} fontSize="13.5" fontWeight="700">
      a · b
    </text>
    <text x="442" y="114" textAnchor="middle" fill={SLATE} fontSize="13" fontWeight="600">
      12 · 18 = 216
    </text>

    {/* Egyenlőség jel középen */}
    <circle cx="300" cy="97" r="18" fill="#ffffff" stroke={ROSE} strokeWidth="2" />
    <text x="300" y="103" textAnchor="middle" fill={ROSE} fontSize="18" fontWeight="700">
      =
    </text>

    {/* Felső magyarázat */}
    <text x="300" y="26" textAnchor="middle" fill={SLATE} fontSize="13" fontWeight="700">
      Minden p prímtényezőnél: min(α, β) + max(α, β) = α + β
    </text>
    <text x="300" y="46" textAnchor="middle" fill={MUTED} fontSize="11.5">
      Példa: a = 12 = 2² · 3¹  és  b = 18 = 2¹ · 3²  ⇒  LNKO = 6, LKKT = 36
    </text>

    {/* Alsó figyelmeztetés */}
    <text x="300" y="205" textAnchor="middle" fill={ROSE} fontSize="11.5" fontWeight="600">
      Figyelem: ez a szabály KÉT pozitív egész számra igaz (három számra általában nem)!
    </text>
  </svg>
);

/** 6. Maradékos osztás számegyenesen (a = bq + r, 0 ≤ r < b) */
export const EuclideanDivisionLineFig: React.FC = () => (
  <svg
    viewBox="0 0 620 195"
    className="w-full max-w-2xl mx-auto"
    role="img"
    aria-label="Maradékos osztás számegyenesen: 23 = 5 szorozva 4 plusz 3, a maradék mindig 0 és az osztó közé esik"
  >
    <text x="310" y="22" textAnchor="middle" fill={DARK_PURPLE} fontSize="13.5" fontWeight="700">
      Maradékos osztás számegyenesen: 23 = 5 · 4 + 3   (0 ≤ r &lt; 5)
    </text>

    {/* Számegyenes */}
    <line x1="35" y1="112" x2="585" y2="112" stroke={SLATE} strokeWidth="2" />
    <polygon points="585,112 575,107 575,117" fill={SLATE} />

    {/* Osztások 0-tól 25-ig (1 egység = 21px, x0 = 48) */}
    {[0, 5, 10, 15, 20, 23, 25].map((v) => {
      const x = 48 + v * 21;
      const isTarget = v === 23;
      return (
        <g key={v}>
          <line x1={x} y1={isTarget ? 100 : 105} x2={x} y2={isTarget ? 124 : 119} stroke={isTarget ? ROSE : SLATE} strokeWidth={isTarget ? 2.6 : 1.6} />
          <text x={x} y="140" textAnchor="middle" fill={isTarget ? ROSE : SLATE} fontSize={isTarget ? '13.5' : '12'} fontWeight={isTarget ? '700' : '600'}>
            {v}
          </text>
        </g>
      );
    })}

    {/* 4 darab 5-ös ugrás (ívek) */}
    {[0, 1, 2, 3].map((k) => {
      const x1 = 48 + k * 5 * 21;
      const x2 = 48 + (k + 1) * 5 * 21;
      const xm = (x1 + x2) / 2;
      return (
        <g key={k}>
          <path d={`M ${x1} 106 Q ${xm} 56 ${x2} 106`} fill="none" stroke={PURPLE} strokeWidth="2" />
          <text x={xm} y="74" textAnchor="middle" fill={DARK_PURPLE} fontSize="11.5" fontWeight="700">
            +5
          </text>
        </g>
      );
    })}

    {/* Maradék ív: 20 -> 23 */}
    <path d="M 468 106 Q 499.5 72 531 106" fill="none" stroke={ROSE} strokeWidth="2.4" />
    <text x="500" y="76" textAnchor="middle" fill={ROSE} fontSize="12" fontWeight="700">
      r = 3
    </text>

    {/* Alsó magyarázó doboz */}
    <rect x="48" y="154" width="524" height="32" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.2" />
    <text x="310" y="174" textAnchor="middle" fill={DARK_INDIGO} fontSize="11.5" fontWeight="600">
      Negatív számnál is 0 ≤ r &lt; b: pl. −17 = 5 · (−4) + 3, mert −20 a legnagyobb 5-tel osztható szám −17 alatt!
    </text>
  </svg>
);

/** 7. Pozitív osztók számának táblázata/rácsa: 72 = 2³ · 3² → (3+1)(2+1) = 12 osztó */
export const DivisorCountGridFig: React.FC = () => {
  const pow2 = [
    { label: '2⁰ = 1', val: 1 },
    { label: '2¹ = 2', val: 2 },
    { label: '2² = 4', val: 4 },
    { label: '2³ = 8', val: 8 },
  ];
  const pow3 = [
    { label: '3⁰ = 1', val: 1 },
    { label: '3¹ = 3', val: 3 },
    { label: '3² = 9', val: 9 },
  ];

  return (
    <svg
      viewBox="0 0 600 225"
      className="w-full max-w-xl mx-auto"
      role="img"
      aria-label="A 72 = 2 a harmadikon szorozva 3 a másodikon összes 12 pozitív osztójának 4 szor 3-as szorzótáblája"
    >
      <text x="300" y="22" textAnchor="middle" fill={DARK_PURPLE} fontSize="13.5" fontWeight="700">
        72 = 2³ · 3² pozitív osztói: (3 + 1) · (2 + 1) = 4 · 3 = 12 db
      </text>

      {/* Oszlopfejlécek */}
      <rect x="70" y="38" width="90" height="34" rx="6" fill={SLATE} />
      <text x="115" y="60" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
        ×
      </text>
      {pow2.map((p, c) => (
        <g key={p.label}>
          <rect x={166 + c * 92} y="38" width="86" height="34" rx="6" fill={LILAC} stroke={PURPLE} strokeWidth="1.4" />
          <text x={209 + c * 92} y="60" textAnchor="middle" fill={DARK_PURPLE} fontSize="12.5" fontWeight="700">
            {p.label}
          </text>
        </g>
      ))}

      {/* Sorok */}
      {pow3.map((q, r) => (
        <g key={q.label}>
          <rect x="70" y={78 + r * 40} width="90" height="34" rx="6" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.4" />
          <text x="115" y={100 + r * 40} textAnchor="middle" fill={DARK_INDIGO} fontSize="12.5" fontWeight="700">
            {q.label}
          </text>
          {pow2.map((p, c) => (
            <g key={p.val}>
              <rect x={166 + c * 92} y={78 + r * 40} width="86" height="34" rx="6" fill="#ffffff" stroke={GRID} strokeWidth="1.4" />
              <text x={209 + c * 92} y={100 + r * 40} textAnchor="middle" fill={SLATE} fontSize="14" fontWeight="700">
                {p.val * q.val}
              </text>
            </g>
          ))}
        </g>
      ))}

      <text x="300" y="214" textAnchor="middle" fill={MUTED} fontSize="11.5">
        Minden osztó pontosan egy cellában szerepel, mert a 0. hatványt (1-et) is választhatjuk → ezért van a „+ 1”!
      </text>
    </svg>
  );
};

/** 8. Euklidesz-bizonyítás sémája: végtelen sok prímszám */
export const EuclidInfinitudeFig: React.FC = () => {
  const boxes = [
    {
      step: '1. Indirekt feltevés',
      line1: 'Tegyük fel, hogy csak',
      line2: 'véges sok prím van:',
      line3: 'p₁, p₂, …, pₙ',
      bg: LILAC,
      border: PURPLE,
      titleColor: DARK_PURPLE,
    },
    {
      step: '2. Új szám konstruálása',
      line1: 'Képezzük az alábbi',
      line2: 'egész számot:',
      line3: 'N = p₁ · p₂ · … · pₙ + 1',
      bg: INDIGO_BG,
      border: INDIGO,
      titleColor: DARK_INDIGO,
    },
    {
      step: '3. Prímosztó keresése',
      line1: 'N > 1, ezért van p prímosztója.',
      line2: 'De minden pᵢ-vel osztva',
      line3: 'a maradék 1 ⇒ p ≠ pᵢ!',
      bg: '#fff1f2',
      border: ROSE,
      titleColor: ROSE,
    },
    {
      step: '4. Ellentmondás',
      line1: 'p egy új prímszám,',
      line2: 'nincs a listában!',
      line3: '⇒ Végtelen sok prím van.',
      bg: LILAC,
      border: PURPLE,
      titleColor: DARK_PURPLE,
    },
  ];

  return (
    <svg
      viewBox="0 0 640 165"
      className="w-full max-w-2xl mx-auto"
      role="img"
      aria-label="Euklidesz bizonyításának négy lépése a prímszámok végtelen sokaságára: indirekt feltevés, N = p1·...·pn + 1 szám képzése, prímosztó keresése, ellentmondás"
    >
      {boxes.map((b, i) => {
        const x = 8 + i * 158;
        return (
          <g key={b.step}>
            <rect x={x} y="16" width="144" height="132" rx="11" fill={b.bg} stroke={b.border} strokeWidth="1.6" />
            <text x={x + 72} y="38" textAnchor="middle" fill={b.titleColor} fontSize="11.5" fontWeight="700">
              {b.step}
            </text>
            <line x1={x + 12} y1="48" x2={x + 132} y2="48" stroke={b.border} strokeWidth="1" opacity="0.4" />
            <text x={x + 72} y="73" textAnchor="middle" fill={SLATE} fontSize="10.5">
              {b.line1}
            </text>
            <text x={x + 72} y="93" textAnchor="middle" fill={SLATE} fontSize="10.5">
              {b.line2}
            </text>
            <text x={x + 72} y="122" textAnchor="middle" fill={b.titleColor} fontSize="11" fontWeight="700">
              {b.line3}
            </text>
            {i < 3 && (
              <g>
                <line x1={x + 146} y1="82" x2={x + 156} y2="82" stroke={SLATE} strokeWidth="1.8" />
                <polygon points={`${x + 158},82 ${x + 152},78 ${x + 152},86`} fill={SLATE} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};
