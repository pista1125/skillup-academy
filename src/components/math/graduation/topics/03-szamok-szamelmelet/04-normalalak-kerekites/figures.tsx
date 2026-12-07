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

/** 1. Normálalak anatómiája: a · 10^k (1 <= a < 10, k in Z) */
export const NormalFormAnatomyFigure: React.FC = () => (
  <svg
    viewBox="0 0 460 190"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="A normálalak anatómiája: a szorozva 10 a k-adikon, ahol 1 kisebb vagy egyenlő a kisebb mint 10 és k egész szám"
  >
    <rect x="10" y="10" width="440" height="170" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />

    {/* Fő képlet háttérdobozok */}
    <rect x="108" y="34" width="76" height="54" rx="10" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
    <text x="146" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill={DARK_PURPLE}>
      3,75
    </text>

    <text x="206" y="70" textAnchor="middle" fontSize="26" fontWeight="700" fill={SLATE}>
      ·
    </text>

    <rect x="224" y="34" width="60" height="54" rx="10" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
    <text x="254" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill={DARK_INDIGO}>
      10
    </text>

    <rect x="290" y="20" width="42" height="36" rx="8" fill="#ffe4e6" stroke={ROSE} strokeWidth="2" />
    <text x="311" y="45" textAnchor="middle" fontSize="21" fontWeight="800" fill={ROSE}>
      6
    </text>

    {/* Nyilak és magyarázatok */}
    <line x1="146" y1="88" x2="108" y2="118" stroke={PURPLE} strokeWidth="1.8" />
    <circle cx="146" cy="88" r="3.5" fill={PURPLE} />
    <rect x="24" y="118" width="168" height="48" rx="8" fill="white" stroke={PURPLE} strokeWidth="1.4" />
    <text x="108" y="137" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
      Alakadó tényező (a)
    </text>
    <text x="108" y="155" textAnchor="middle" fontSize="11" fill={SLATE}>
      1 ≤ a &lt; 10 (pontosan 1 nem 0 jegy)
    </text>

    <line x1="311" y1="56" x2="342" y2="118" stroke={ROSE} strokeWidth="1.8" />
    <circle cx="311" cy="56" r="3.5" fill={ROSE} />
    <rect x="246" y="118" width="190" height="48" rx="8" fill="white" stroke={ROSE} strokeWidth="1.4" />
    <text x="341" y="137" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ROSE}>
      Nagyságrend / kitevő (k)
    </text>
    <text x="341" y="155" textAnchor="middle" fontSize="11" fill={SLATE}>
      k ∈ ℤ (pozitív, 0 vagy negatív)
    </text>
  </svg>
);

/** 2. Tizedesvessző eltolása nagy és kis számoknál */
export const DecimalShiftFigure: React.FC = () => (
  <svg
    viewBox="0 0 460 225"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="Tizedesvessző eltolása nagy számnál balra (pozitív kitevő) és kis számnál jobbra (negatív kitevő)"
  >
    <rect x="8" y="8" width="444" height="209" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />

    {/* Felső rész: nagy szám */}
    <text x="24" y="30" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
      Nagy szám (&gt; 10): tizedesvessző balra → pozitív kitevő
    </text>
    <rect x="24" y="40" width="412" height="62" rx="8" fill="white" stroke={LILAC} strokeWidth="1.5" />
    <text x="44" y="78" fontSize="22" fontWeight="700" fill={SLATE} letterSpacing="4">
      4 8 5 0 0,
    </text>
    {/* 4 ugrás balra */}
    <path d="M 164 56 Q 152 44 140 56" fill="none" stroke={PURPLE} strokeWidth="1.8" />
    <path d="M 140 56 Q 128 44 116 56" fill="none" stroke={PURPLE} strokeWidth="1.8" />
    <path d="M 116 56 Q 104 44 92 56" fill="none" stroke={PURPLE} strokeWidth="1.8" />
    <path d="M 92 56 Q 80 44 68 56" fill="none" stroke={PURPLE} strokeWidth="1.8" />
    <polygon points="68,56 75,52 73,60" fill={PURPLE} />
    <text x="116" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={PURPLE}>
      4 helyiérték balra
    </text>

    <text x="206" y="76" fontSize="18" fontWeight="700" fill={MUTED}>
      =
    </text>
    <rect x="232" y="52" width="186" height="36" rx="8" fill={LILAC} />
    <text x="325" y="77" textAnchor="middle" fontSize="19" fontWeight="800" fill={DARK_PURPLE}>
      4,85 · 10⁴
    </text>

    {/* Alsó rész: kis szám */}
    <text x="24" y="128" fontSize="12" fontWeight="700" fill={ROSE}>
      Kis szám (0 &lt; x &lt; 1): tizedesvessző jobbra → negatív kitevő
    </text>
    <rect x="24" y="138" width="412" height="64" rx="8" fill="white" stroke="#ffe4e6" strokeWidth="1.5" />
    <text x="40" y="177" fontSize="21" fontWeight="700" fill={SLATE} letterSpacing="3">
      0,0 0 0 6 2
    </text>
    {/* 4 ugrás jobbra */}
    <path d="M 60 183 Q 72 195 84 183" fill="none" stroke={ROSE} strokeWidth="1.8" />
    <path d="M 84 183 Q 96 195 108 183" fill="none" stroke={ROSE} strokeWidth="1.8" />
    <path d="M 108 183 Q 120 195 132 183" fill="none" stroke={ROSE} strokeWidth="1.8" />
    <path d="M 132 183 Q 144 195 156 183" fill="none" stroke={ROSE} strokeWidth="1.8" />
    <polygon points="156,183 149,179 151,187" fill={ROSE} />
    <text x="108" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={ROSE}>
      4 helyiérték jobbra
    </text>

    <text x="206" y="175" fontSize="18" fontWeight="700" fill={MUTED}>
      =
    </text>
    <rect x="232" y="151" width="186" height="36" rx="8" fill="#ffe4e6" />
    <text x="325" y="176" textAnchor="middle" fontSize="19" fontWeight="800" fill={ROSE}>
      6,2 · 10⁻⁴
    </text>
  </svg>
);

/** 3. SI-prefixum skála (nano – tera, 10^-9 .. 10^12) */
export const SiPrefixScaleFigure: React.FC = () => {
  const prefixes = [
    { sym: 'n', name: 'nano', exp: '10⁻⁹', x: 38, color: ROSE },
    { sym: 'μ', name: 'mikro', exp: '10⁻⁶', x: 94, color: ROSE },
    { sym: 'm', name: 'milli', exp: '10⁻³', x: 150, color: ROSE },
    { sym: '1', name: 'alap', exp: '10⁰', x: 206, color: SLATE },
    { sym: 'k', name: 'kilo', exp: '10³', x: 262, color: PURPLE },
    { sym: 'M', name: 'mega', exp: '10⁶', x: 318, color: PURPLE },
    { sym: 'G', name: 'giga', exp: '10⁹', x: 374, color: INDIGO },
    { sym: 'T', name: 'tera', exp: '10¹²', x: 430, color: INDIGO },
  ];

  return (
    <svg
      viewBox="0 0 468 155"
      className="w-full max-w-lg mx-auto"
      role="img"
      aria-label="SI-prefixum skála nanótól teráig, ezres lépésközökkel 10 a mínusz 9-edikentől 10 a 12-edikenig"
    >
      <rect x="6" y="8" width="456" height="139" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="234" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        SI-prefixumok ezres (10³) lépésközökkel
      </text>

      {/* Tengely */}
      <line x1="24" y1="80" x2="444" y2="80" stroke={MUTED} strokeWidth="2.5" />

      {prefixes.map((p) => (
        <g key={p.sym}>
          <circle cx={p.x} cy={80} r="13" fill="white" stroke={p.color} strokeWidth="2.2" />
          <text x={p.x} y={84} textAnchor="middle" fontSize="12" fontWeight="800" fill={p.color}>
            {p.sym}
          </text>
          <text x={p.x} y={56} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={p.color}>
            {p.exp}
          </text>
          <text x={p.x} y={110} textAnchor="middle" fontSize="10.5" fill={SLATE}>
            {p.name}
          </text>
        </g>
      ))}

      <text x="115" y="134" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={ROSE}>
        ← kisebb egységek (törtrészek)
      </text>
      <text x="348" y="134" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={INDIGO}>
        nagyobb egységek (többszörösök) →
      </text>
    </svg>
  );
};

/** 4. Kerekítési intervallum számegyenesen: 3,4 => [3,35; 3,45[ */
export const RoundingIntervalFigure: React.FC = () => (
  <svg
    viewBox="0 0 460 155"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="A 3,4-re kerekített számok intervalluma a számegyenesen: balról zárt 3,35-től jobbról nyílt 3,45-ig"
  >
    <rect x="8" y="8" width="444" height="139" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="230" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
      Mely x számok kerekítődnek tizedekre 3,4-re?
    </text>

    {/* Számegyenes */}
    <line x1="36" y1="84" x2="424" y2="84" stroke={MUTED} strokeWidth="2" />
    <polygon points="424,84 415,79 415,89" fill={MUTED} />

    {/* Kiemelt intervallum [3,35; 3,45[ */}
    <line x1="150" y1="84" x2="310" y2="84" stroke={PURPLE} strokeWidth="6" />
    <rect x="150" y="54" width="160" height="22" rx="6" fill={LILAC} />
    <text x="230" y="69" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
      3,35 ≤ x &lt; 3,45
    </text>

    {/* Osztáspontok */}
    {[
      { x: 70, label: '3,30' },
      { x: 150, label: '3,35' },
      { x: 230, label: '3,40' },
      { x: 310, label: '3,45' },
      { x: 390, label: '3,50' },
    ].map((t) => (
      <g key={t.label}>
        <line x1={t.x} y1="77" x2={t.x} y2="91" stroke={SLATE} strokeWidth="1.5" />
        <text x={t.x} y="109" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={SLATE}>
          {t.label}
        </text>
      </g>
    ))}

    {/* Végpontok: zárt 3,35 és nyílt 3,45 */}
    <circle cx="150" cy="84" r="6" fill={PURPLE} />
    <circle cx="310" cy="84" r="6" fill="white" stroke={ROSE} strokeWidth="2.5" />

    <text x="150" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={PURPLE}>
      bele tartozik (3,35 → 3,4)
    </text>
    <text x="315" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={ROSE}>
      már nem (3,45 → 3,5)
    </text>
  </svg>
);

/** 5. Szorzás/osztás vs összeadás normálalakban */
export const ScientificOpsCompareFigure: React.FC = () => (
  <svg
    viewBox="0 0 460 190"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="Szorzás és összeadás összehasonlítása normálalakban: szorzásnál kitevők összeadódnak, összeadásnál közös kitevőre kell hozni"
  >
    <rect x="8" y="8" width="444" height="174" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />

    {/* Bal kártya: Szorzás / Osztás */}
    <rect x="20" y="22" width="202" height="146" rx="10" fill="white" stroke={PURPLE} strokeWidth="1.8" />
    <rect x="20" y="22" width="202" height="28" rx="10" fill={LILAC} />
    <text x="121" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK_PURPLE}>
      Szorzás és osztás
    </text>
    <text x="121" y="70" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
      (3 · 10⁵) · (4 · 10²)
    </text>
    <text x="121" y="92" textAnchor="middle" fontSize="11" fill={MUTED}>
      számokat szorozzuk,
    </text>
    <text x="121" y="106" textAnchor="middle" fontSize="11" fill={MUTED}>
      kitevőket összeadjuk:
    </text>
    <text x="121" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill={PURPLE}>
      = 12 · 10⁷ = 1,2 · 10⁸
    </text>
    <text x="121" y="154" textAnchor="middle" fontSize="10.5" fill={DARK_PURPLE}>
      (végén mindig korrigálj!)
    </text>

    {/* Jobb kártya: Összeadás / Kivonás */}
    <rect x="238" y="22" width="202" height="146" rx="10" fill="white" stroke={INDIGO} strokeWidth="1.8" />
    <rect x="238" y="22" width="202" height="28" rx="10" fill={INDIGO_BG} />
    <text x="339" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK_INDIGO}>
      Összeadás és kivonás
    </text>
    <text x="339" y="70" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
      3 · 10⁵ + 4 · 10⁴
    </text>
    <text x="339" y="92" textAnchor="middle" fontSize="11" fill={MUTED}>
      előbb közös kitevőre hozzuk!
    </text>
    <text x="339" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
      = 3 · 10⁵ + 0,4 · 10⁵
    </text>
    <text x="339" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill={INDIGO}>
      = 3,4 · 10⁵
    </text>
    <text x="339" y="154" textAnchor="middle" fontSize="10.5" fill={ROSE}>
      (kitevőket TILOS összeadni!)
    </text>
  </svg>
);

/** 6. Négyzet- és köbmértékegység-átváltás (10^2 és 10^3 hatványai) */
export const AreaVolumeUnitsFigure: React.FC = () => (
  <svg
    viewBox="0 0 460 196"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="Hosszúság, terület és térfogat váltószámai: 1 méter egyenlő 100 cm, 1 négyzetméter egyenlő 10 a negyediken négyzetcentiméter, 1 köbméter egyenlő 10 a hatodikon köbcentiméter"
  >
    <rect x="8" y="8" width="444" height="180" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="230" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
      A váltószám hatványozódik a dimenzióval!
    </text>

    {/* 1D */}
    <rect x="24" y="46" width="124" height="126" rx="10" fill="white" stroke={MUTED} strokeWidth="1.5" />
    <text x="86" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      Hosszúság (1D)
    </text>
    <line x1="46" y1="92" x2="126" y2="92" stroke={PURPLE} strokeWidth="4" strokeLinecap="round" />
    <text x="86" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
      1 m = 10² cm
    </text>
    <text x="86" y="136" textAnchor="middle" fontSize="11" fill={MUTED}>
      1 m = 100 cm
    </text>
    <text x="86" y="156" textAnchor="middle" fontSize="10.5" fill={SLATE}>
      váltószám: 10²
    </text>

    {/* 2D */}
    <rect x="168" y="46" width="124" height="126" rx="10" fill="white" stroke={PURPLE} strokeWidth="1.8" />
    <text x="230" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
      Terület (2D)
    </text>
    <rect x="208" y="76" width="44" height="32" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
    <text x="230" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
      1 m² = (10²)² cm²
    </text>
    <text x="230" y="148" textAnchor="middle" fontSize="12" fontWeight="800" fill={PURPLE}>
      = 10⁴ cm²
    </text>
    <text x="230" y="164" textAnchor="middle" fontSize="10" fill={MUTED}>
      (10 000 cm²)
    </text>

    {/* 3D */}
    <rect x="312" y="46" width="124" height="126" rx="10" fill="white" stroke={INDIGO} strokeWidth="1.8" />
    <text x="374" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
      Térfogat (3D)
    </text>
    {/* Kocka ikon */}
    <polygon points="354,84 382,84 394,76 366,76" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
    <rect x="354" y="84" width="28" height="24" fill={LILAC} stroke={INDIGO} strokeWidth="1.6" />
    <polygon points="382,84 394,76 394,100 382,108" fill="#c7d2fe" stroke={INDIGO} strokeWidth="1.6" />
    <text x="374" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
      1 m³ = (10²)³ cm³
    </text>
    <text x="374" y="148" textAnchor="middle" fontSize="12" fontWeight="800" fill={INDIGO}>
      = 10⁶ cm³
    </text>
    <text x="374" y="164" textAnchor="middle" fontSize="10" fill={MUTED}>
      (= 10³ dm³ = 1000 l)
    </text>
  </svg>
);

/** 7. Abszolút és relatív hiba sávdiagramja */
export const AbsRelErrorBarFigure: React.FC = () => (
  <svg
    viewBox="0 0 460 185"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="Két mérés összehasonlítása azonos 1 centiméteres abszolút hibával: 10 centiméternél 10 százalék, 100 centiméternél 1 százalék a relatív hiba"
  >
    <rect x="8" y="8" width="444" height="169" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="230" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
      Azonos abszolút hiba (Δ = 1 cm), nagyon eltérő relatív hiba!
    </text>

    {/* 1. mérés: 10 cm +- 1 cm */}
    <text x="26" y="64" fontSize="11.5" fontWeight="700" fill={SLATE}>
      Ceruza (10 cm ± 1 cm):
    </text>
    <rect x="26" y="72" width="120" height="24" rx="5" fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
    <rect x="146" y="72" width="12" height="24" rx="3" fill={ROSE} />
    <text x="172" y="88" fontSize="11.5" fontWeight="700" fill={ROSE}>
      relatív hiba: 1 / 10 = 10%
    </text>

    {/* 2. mérés: 100 cm +- 1 cm */}
    <text x="26" y="126" fontSize="11.5" fontWeight="700" fill={SLATE}>
      Asztal (100 cm ± 1 cm):
    </text>
    <rect x="26" y="134" width="300" height="24" rx="5" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
    <rect x="326" y="134" width="3" height="24" rx="1" fill={ROSE} />
    <text x="340" y="150" fontSize="11.5" fontWeight="700" fill={INDIGO}>
      1 / 100 = 1%
    </text>
  </svg>
);

/** 8. Hibaterjedés téglalap területénél: [a_min * b_min ; a_max * b_max] */
export const ErrorPropagationRectFigure: React.FC = () => (
  <svg
    viewBox="0 0 460 215"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="Téglalap területének hibaterjedése: a min szor b min adja a legkisebb, a max szor b max a legnagyobb lehetséges területet"
  >
    <rect x="8" y="8" width="444" height="199" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />

    {/* Maximális téglalap */}
    <rect
      x="40"
      y="34"
      width="200"
      height="120"
      rx="4"
      fill="#ffe4e6"
      stroke={ROSE}
      strokeWidth="2"
      strokeDasharray="6 4"
    />
    {/* Névleges téglalap */}
    <rect x="40" y="48" width="180" height="106" rx="2" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.8" />
    {/* Minimális téglalap */}
    <rect x="40" y="62" width="160" height="92" rx="2" fill={LILAC} stroke={PURPLE} strokeWidth="2" />

    {/* Feliratok a téglalapon */}
    <text x="120" y="112" textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK_PURPLE}>
      T<tspan dy="3" fontSize="9">min</tspan><tspan dy="-3"> = 13,92 cm²</tspan>
    </text>
    <text x="140" y="176" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      a = 5,0 ± 0,2 cm  (4,8 .. 5,2)
    </text>
    <text x="24" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE} transform="rotate(-90 24 102)">
      b = 3,0 ± 0,1 cm
    </text>

    {/* Jobb oldali összefoglaló doboz */}
    <rect x="260" y="34" width="178" height="154" rx="10" fill="white" stroke={GRID} strokeWidth="1.5" />
    <text x="349" y="56" textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK_INDIGO}>
      Terület korlátai
    </text>
    <text x="274" y="80" fontSize="11.5" fontWeight="700" fill={PURPLE}>
      Min: 4,8 · 2,9 = 13,92
    </text>
    <text x="274" y="102" fontSize="11.5" fontWeight="700" fill={INDIGO}>
      Névleges: 5,0 · 3,0 = 15,00
    </text>
    <text x="274" y="124" fontSize="11.5" fontWeight="700" fill={ROSE}>
      Max: 5,2 · 3,1 = 16,12
    </text>
    <line x1="274" y1="138" x2="424" y2="138" stroke={GRID} strokeWidth="1.5" />
    <text x="349" y="158" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={SLATE}>
      13,92 ≤ T ≤ 16,12 cm²
    </text>
    <text x="349" y="176" textAnchor="middle" fontSize="10.5" fill={MUTED}>
      (±1,12 cm² max. eltérés)
    </text>
  </svg>
);
