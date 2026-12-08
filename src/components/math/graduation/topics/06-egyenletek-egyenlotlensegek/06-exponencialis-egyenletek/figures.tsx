/** 6.6 Exponenciális egyenletek – altéma-specifikus SVG-ábrák (0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

// ─────────────────────────────────────────────────────────────
// 1. Az exponenciális függvény szigorú monotonitása és pozitivitása
// ─────────────────────────────────────────────────────────────

export function ExpMonotonicityPositivity() {
  const W = 540;
  const H = 235;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az exponenciális függvény szigorú monotonitása és pozitivitása: a > 1 esetén szigorúan növekvő, 0 < a < 1 esetén szigorúan csökkenő, és minden valós x-re aˣ > 0"
    >
      {/* Bal panel: a > 1 */}
      <rect x={10} y={10} width={252} height={215} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={22} y={20} width={228} height={26} rx={7} fill={INDIGO_BG} />
      <text x={136} y={37} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        a &gt; 1 (pl. y = 2ˣ) – szigorúan növekvő
      </text>

      {/* Negatív y tartomány (tilos zóna) */}
      <rect x={26} y={162} width={220} height={36} rx={4} fill={ROSE_BG} opacity={0.55} />
      <text x={136} y={184} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        y ≤ 0: nincs metszéspont (aˣ &gt; 0 mindig!)
      </text>

      {/* Tengelyek bal */}
      <line x1={26} y1={162} x2={242} y2={162} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="247,162 239,158 239,166" fill={SLATE} />
      <text x={246} y={156} textAnchor="end" fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={122} y1={196} x2={122} y2={58} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="122,52 118,60 126,60" fill={SLATE} />
      <text x={130} y={62} fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* 2^x görbe: (36, 159) -> (122, 134) -> (162, 106) -> (200, 62) */}
      <path
        d="M 32 159 C 78 158 104 148 122 134 C 146 116 172 86 198 58"
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.7}
        strokeLinecap="round"
      />

      {/* (0; 1) pont */}
      <circle cx={122} cy={134} r={3.8} fill="#ffffff" stroke={INDIGO} strokeWidth={2.2} />
      <text x={108} y={131} textAnchor="end" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        (0; 1)
      </text>

      {/* Kölcsönösen egyértelműség: y = b metszéspont */}
      <line x1={26} y1={96} x2={228} y2={96} stroke={TEAL} strokeWidth={1.3} strokeDasharray="4 3" />
      <circle cx={166} cy={96} r={4} fill={TEAL} />
      <line x1={166} y1={96} x2={166} y2={162} stroke={TEAL} strokeWidth={1.3} strokeDasharray="3 3" />
      <text x={166} y={175} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        egyetlen x
      </text>
      <text x={42} y={91} fontSize={10} fontWeight={700} fill={TEAL}>
        y = b (b &gt; 0)
      </text>

      <text x={136} y={214} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        aᵘ = aᵛ ⇔ u = v
      </text>

      {/* Jobb panel: 0 < a < 1 */}
      <rect x={278} y={10} width={252} height={215} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={290} y={20} width={228} height={26} rx={7} fill={LILAC} />
      <text x={404} y={37} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        0 &lt; a &lt; 1 (pl. y = (1/2)ˣ) – csökkenő
      </text>

      {/* Negatív y tartomány */}
      <rect x={294} y={162} width={220} height={36} rx={4} fill={ROSE_BG} opacity={0.55} />
      <text x={404} y={184} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        y ≤ 0: soha nem metszi az x-tengelyt!
      </text>

      {/* Tengelyek jobb */}
      <line x1={294} y1={162} x2={510} y2={162} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="515,162 507,158 507,166" fill={SLATE} />
      <text x={514} y={156} textAnchor="end" fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={404} y1={196} x2={404} y2={58} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="404,52 400,60 408,60" fill={SLATE} />
      <text x={412} y={62} fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* (1/2)^x görbe */}
      <path
        d="M 332 58 C 356 86 380 116 404 134 C 424 148 452 158 506 159"
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.7}
        strokeLinecap="round"
      />

      {/* (0; 1) pont */}
      <circle cx={404} cy={134} r={3.8} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
      <text x={414} y={131} fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        (0; 1)
      </text>

      {/* y = b metszéspont */}
      <line x1={294} y1={96} x2={502} y2={96} stroke={TEAL} strokeWidth={1.3} strokeDasharray="4 3" />
      <circle cx={362} cy={96} r={4} fill={TEAL} />
      <line x1={362} y1={96} x2={362} y2={162} stroke={TEAL} strokeWidth={1.3} strokeDasharray="3 3" />
      <text x={465} y={91} fontSize={10} fontWeight={700} fill={TEAL}>
        y = b (b &gt; 0)
      </text>

      <text x={404} y={214} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Minden b &gt; 0 értékhez pontosan 1 megoldás!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Közös alapra hozás (4ˣ, 8ˣ⁻¹, 1/2, √2 → 2ᵏ)
// ─────────────────────────────────────────────────────────────

export function CommonBaseConversion() {
  const W = 540;
  const H = 220;

  const cards = [
    { x: 18, orig: '4ˣ', step: '(2²)ˣ', res: '2²ˣ', color: INDIGO, bg: INDIGO_BG },
    { x: 146, orig: '8ˣ⁻¹', step: '(2³)ˣ⁻¹', res: '2³ˣ⁻³', color: PURPLE, bg: LILAC },
    { x: 274, orig: '1 / 2', step: '2⁻¹', res: '2⁻¹', color: TEAL, bg: TEAL_BG },
    { x: 402, orig: '√2', step: '2¹/²', res: '2⁰’⁵', color: AMBER, bg: AMBER_BG },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Közös alapra hozás: 4ˣ = 2²ˣ, 8ˣ⁻¹ = 2³ˣ⁻³, 1/2 = 2⁻¹ és √2 = 2^(1/2) mind a 2-es alap hatványaira alakítható"
    >
      <rect x={8} y={8} width={524} height={204} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <text x={270} y={32} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Minden tagot írj át a legkisebb közös alap (itt: 2) hatványára!
      </text>

      {cards.map((c) => (
        <g key={c.orig}>
          <rect x={c.x} y={48} width={118} height={96} rx={10} fill="#ffffff" stroke={c.color} strokeWidth={1.6} />
          <rect x={c.x} y={48} width={118} height={30} rx={10} fill={c.bg} />
          <text x={c.x + 59} y={68} textAnchor="middle" fontSize={14} fontWeight={800} fill={c.color}>
            {c.orig}
          </text>
          <text x={c.x + 59} y={97} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
            = {c.step}
          </text>
          <line x1={c.x + 18} y1={108} x2={c.x + 100} y2={108} stroke={GRID} strokeWidth={1.2} />
          <text x={c.x + 59} y={131} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
            {c.res}
          </text>
          {/* Lefelé nyíl */}
          <line x1={c.x + 59} y1={146} x2={c.x + 59} y2={166} stroke={c.color} strokeWidth={1.8} />
          <polygon points={`${c.x + 59},171 ${c.x + 54},163 ${c.x + 64},163`} fill={c.color} />
        </g>
      ))}

      {/* Alsó összegző sáv */}
      <rect x={28} y={173} width={484} height={28} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={270} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Ha 2ᴬ = 2ᴮ, akkor az exponenciális függvény szigorú monotonitása miatt: A = B
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Kiemeléses módszer (2ˣ⁺² + 2ˣ = 20)
// ─────────────────────────────────────────────────────────────

export function FactoringMethodDiagram() {
  const W = 540;
  const H = 205;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Kiemeléses módszer lépései a 2ˣ⁺² + 2ˣ = 20 egyenleten: bontás, 2ˣ kiemelése, osztás 5-tel, majd x = 2"
    >
      <rect x={8} y={8} width={524} height={189} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={270} y={31} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Összeg vagy különbség esetén bontsd szét a kitevőt, és emeld ki a közös aˣ tényezőt!
      </text>

      {/* 1. doboz */}
      <rect x={20} y={48} width={154} height={68} rx={9} fill="#ffffff" stroke={INDIGO} strokeWidth={1.6} />
      <text x={97} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        1. Kitevő szétbontása
      </text>
      <text x={97} y={88} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        2ˣ⁺² + 2ˣ = 20
      </text>
      <text x={97} y={107} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        2ˣ · 2² + 2ˣ · 1 = 20
      </text>

      {/* Nyíl 1->2 */}
      <line x1={176} y1={82} x2={192} y2={82} stroke={INDIGO} strokeWidth={2} />
      <polygon points="196,82 188,77 188,87" fill={INDIGO} />

      {/* 2. doboz */}
      <rect x={198} y={48} width={154} height={68} rx={9} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={275} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        2. Kiemelés (2ˣ)
      </text>
      <text x={275} y={88} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        2ˣ · (4 + 1) = 20
      </text>
      <text x={275} y={107} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        2ˣ · 5 = 20
      </text>

      {/* Nyíl 2->3 */}
      <line x1={354} y1={82} x2={370} y2={82} stroke={PURPLE} strokeWidth={2} />
      <polygon points="374,82 366,77 366,87" fill={PURPLE} />

      {/* 3. doboz */}
      <rect x={376} y={48} width={144} height={68} rx={9} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={448} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        3. Osztás és megoldás
      </text>
      <text x={448} y={88} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        2ˣ = 4 = 2²
      </text>
      <text x={448} y={107} textAnchor="middle" fontSize={13} fontWeight={800} fill={TEAL}>
        x = 2 ✓
      </text>

      {/* Figyelmeztető sáv alul */}
      <rect x={24} y={134} width={492} height={48} rx={9} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.3} />
      <text x={270} y={154} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#92400e">
        Emlékeztető a szétbontáshoz: aˣ⁺ⁿ = aˣ · aⁿ   és   aˣ⁻ⁿ = aˣ / aⁿ
      </text>
      <text x={270} y={172} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Soha ne add össze az alapokat! (2ˣ + 2ˣ = 2 · 2ˣ = 2ˣ⁺¹, NEM 4ˣ!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Megoldás logaritmussal (aˣ = b ⇔ x = lg b / lg a)
// ─────────────────────────────────────────────────────────────

export function LogarithmSolutionFlow() {
  const W = 540;
  const H = 205;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az aˣ = b egyenlet megoldása logaritmussal: b > 0 esetén x = lg b / lg a, b ≤ 0 esetén nincs valós megoldás"
    >
      <rect x={8} y={8} width={524} height={189} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Kiinduló doboz */}
      <rect x={22} y={62} width={118} height={68} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={81} y={88} textAnchor="middle" fontSize={16} fontWeight={800} fill={DARK_INDIGO}>
        aˣ = b
      </text>
      <text x={81} y={110} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        (a &gt; 0, a ≠ 1)
      </text>

      {/* Felső ág: b > 0 */}
      <line x1={140} y1={82} x2={182} y2={58} stroke={TEAL} strokeWidth={2} />
      <polygon points="186,55 177,56 181,63" fill={TEAL} />
      <rect x={188} y={24} width={330} height={82} rx={10} fill="#ffffff" stroke={TEAL} strokeWidth={1.7} />
      <rect x={188} y={24} width={330} height={24} rx={10} fill={TEAL_BG} />
      <text x={353} y={40} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        Ha b &gt; 0: logaritmálunk (10-es alapú lg-vel)!
      </text>
      <text x={353} y={68} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={SLATE}>
        x · lg a = lg b   ⇒   x = (lg b) / (lg a)
      </text>
      <text x={353} y={92} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Példa: 3ˣ = 10  ⇒  x = lg 10 / lg 3 ≈ 1 / 0,4771 ≈ 2,096
      </text>

      {/* Alsó ág: b ≤ 0 */}
      <line x1={140} y1={110} x2={182} y2={145} stroke={ROSE} strokeWidth={2} />
      <polygon points="186,148 182,140 177,146" fill={ROSE} />
      <rect x={188} y={122} width={330} height={60} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={353} y={145} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        Ha b ≤ 0: NINCS valós megoldás! (M = ∅)
      </text>
      <text x={353} y={167} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Mert aˣ mindig szigorúan pozitív (pl. 2ˣ = 0 vagy 5ˣ = −3 lehetetlen).
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Exponenciális növekedés és felezési idő (bomlás) grafikonja
// ─────────────────────────────────────────────────────────────

export function ExpGrowthDecayGraph() {
  const W = 540;
  const H = 225;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Exponenciális növekedés (q > 1, pl. kamatos kamat) és exponenciális bomlás (felezési idő T) grafikonja"
    >
      {/* Bal panel: Növekedés */}
      <rect x={10} y={10} width={252} height={205} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={22} y={20} width={228} height={25} rx={7} fill={TEAL_BG} />
      <text x={136} y={37} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        Növekedés: N(t) = N₀ · qᵗ  (q &gt; 1)
      </text>

      {/* Tengelyek bal */}
      <line x1={42} y1={178} x2={244} y2={178} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="249,178 241,174 241,182" fill={SLATE} />
      <text x={247} y={193} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
        t (idő)
      </text>
      <line x1={42} y1={184} x2={42} y2={58} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="42,52 38,60 46,60" fill={SLATE} />
      <text x={50} y={62} fontSize={10.5} fontWeight={700} fill={SLATE}>
        N(t)
      </text>

      {/* Görbe */}
      <path
        d="M 42 156 C 95 152 152 132 226 64"
        fill="none"
        stroke={TEAL}
        strokeWidth={2.7}
        strokeLinecap="round"
      />
      <circle cx={42} cy={156} r={3.8} fill="#ffffff" stroke={TEAL} strokeWidth={2.2} />
      <text x={35} y={160} textAnchor="end" fontSize={10} fontWeight={700} fill={SLATE}>
        N₀
      </text>

      {/* Kiemelt pont (t, N) */}
      <circle cx={182} cy={104} r={4} fill={TEAL} />
      <line x1={42} y1={104} x2={182} y2={104} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={182} y1={104} x2={182} y2={178} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={182} y={193} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        t = ?
      </text>
      <text x={136} y={207} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        pl. kamatos kamat: q = 1 + p/100
      </text>

      {/* Jobb panel: Felezési idő / bomlás */}
      <rect x={278} y={10} width={252} height={205} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={290} y={20} width={228} height={25} rx={7} fill={LILAC} />
      <text x={404} y={37} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Bomlás: m(t) = m₀ · (1/2)ᵗ/ᵀ
      </text>

      {/* Tengelyek jobb */}
      <line x1={314} y1={178} x2={514} y2={178} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="519,178 511,174 511,182" fill={SLATE} />
      <text x={516} y={193} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
        t
      </text>
      <line x1={314} y1={184} x2={314} y2={58} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="314,52 310,60 318,60" fill={SLATE} />
      <text x={322} y={62} fontSize={10.5} fontWeight={700} fill={SLATE}>
        m(t)
      </text>

      {/* Bomlási görbe: (314,74) -> (374,126) -> (434,152) -> (494,165) */}
      <path
        d="M 314 74 C 340 100 356 114 374 126 C 398 141 416 147 434 152 C 458 159 476 163 502 166"
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.7}
        strokeLinecap="round"
      />

      {/* m₀, m₀/2, m₀/4 pontok */}
      <circle cx={314} cy={74} r={3.8} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
      <text x={308} y={78} textAnchor="end" fontSize={9.5} fontWeight={700} fill={SLATE}>
        m₀
      </text>

      <circle cx={374} cy={126} r={3.8} fill={PURPLE} />
      <line x1={314} y1={126} x2={374} y2={126} stroke={PURPLE} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={374} y1={126} x2={374} y2={178} stroke={PURPLE} strokeWidth={1.1} strokeDasharray="3 3" />
      <text x={308} y={130} textAnchor="end" fontSize={9.5} fontWeight={700} fill={DARK_PURPLE}>
        m₀/2
      </text>
      <text x={374} y={193} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        T
      </text>

      <circle cx={434} cy={152} r={3.8} fill={PURPLE} />
      <line x1={314} y1={152} x2={434} y2={152} stroke={PURPLE} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={434} y1={152} x2={434} y2={178} stroke={PURPLE} strokeWidth={1.1} strokeDasharray="3 3" />
      <text x={308} y={156} textAnchor="end" fontSize={9.5} fontWeight={700} fill={DARK_PURPLE}>
        m₀/4
      </text>
      <text x={434} y={193} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        2T
      </text>

      <text x={404} y={207} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        Minden T idő elteltével feleződik a mennyiség
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Új ismeretlen bevezetése (u = aˣ > 0, negatív u elvetése!)
// ─────────────────────────────────────────────────────────────

export function SubstitutionMethodFlow() {
  const W = 540;
  const H = 225;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Új ismeretlen bevezetése: 4ˣ − 2ˣ − 6 = 0 esetén u = 2ˣ > 0, u² − u − 6 = 0, u₁ = 3 elfogadva, u₂ = −2 elvetve"
    >
      <rect x={8} y={8} width={524} height={209} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* 1. sor: eredeti egyenlet -> u-s másodfokú */}
      <rect x={22} y={22} width={174} height={54} rx={9} fill="#ffffff" stroke={INDIGO} strokeWidth={1.6} />
      <text x={109} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        Eredeti egyenlet
      </text>
      <text x={109} y={63} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        4ˣ − 2ˣ − 6 = 0
      </text>

      {/* Helyettesítés nyíl */}
      <line x1={198} y1={49} x2={326} y2={49} stroke={PURPLE} strokeWidth={2} />
      <polygon points="331,49 322,44 322,54" fill={PURPLE} />
      <rect x={210} y={23} width={104} height={22} rx={6} fill={LILAC} />
      <text x={262} y={38} textAnchor="middle" fontSize={11} fontWeight={800} fill={DARK_PURPLE}>
        u = 2ˣ &gt; 0
      </text>
      <text x={262} y={65} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        4ˣ = (2ˣ)² = u²
      </text>

      {/* Másodfokú doboz */}
      <rect x={333} y={22} width={185} height={54} rx={9} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={425} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        Másodfokú egyenlet u-ra
      </text>
      <text x={425} y={63} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        u² − u − 6 = 0
      </text>

      {/* Szétágazó nyilak */}
      <line x1={380} y1={76} x2={165} y2={114} stroke={TEAL} strokeWidth={2} />
      <polygon points="160,115 169,117 167,109" fill={TEAL} />
      <line x1={460} y1={76} x2={400} y2={114} stroke={ROSE} strokeWidth={2} />
      <polygon points="396,116 405,115 400,108" fill={ROSE} />

      {/* Bal alsó: elfogadott gyök */}
      <rect x={22} y={118} width={238} height={84} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.7} />
      <text x={141} y={139} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={TEAL}>
        u₁ = 3  (&gt; 0)  ✓ ELFOGADJUK
      </text>
      <text x={141} y={162} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Visszahelyettesítés: 2ˣ = 3
      </text>
      <text x={141} y={185} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>
        x = lg 3 / lg 2 ≈ 1,585
      </text>

      {/* Jobb alsó: elvetett gyök */}
      <rect x={280} y={118} width={238} height={84} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.7} />
      <text x={399} y={139} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        u₂ = −2  (≤ 0)  ✕ ELVETJÜK!
      </text>
      <text x={399} y={162} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        2ˣ = −2  →  lehetetlen
      </text>
      <text x={399} y={184} textAnchor="middle" fontSize={11} fontWeight={600} fill={ROSE}>
        Mert 2ˣ &gt; 0 minden valós x esetén!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Exponenciális egyenlőtlenség irányváltása (a > 1 vs 0 < a < 1)
// ─────────────────────────────────────────────────────────────

export function ExpInequalityDirection() {
  const W = 540;
  const H = 230;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Exponenciális egyenlőtlenség relációjele: a > 1 alapnál a relációjel marad, 0 < a < 1 alapnál a relációjel megfordul"
    >
      {/* Bal panel: a > 1 */}
      <rect x={10} y={10} width={252} height={210} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={22} y={20} width={228} height={26} rx={7} fill={TEAL_BG} />
      <text x={136} y={37} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
        a &gt; 1: a relációjel MARAD!
      </text>

      {/* Mini grafikon bal */}
      <line x1={34} y1={142} x2={236} y2={142} stroke={SLATE} strokeWidth={1.4} />
      <line x1={96} y1={150} x2={96} y2={58} stroke={SLATE} strokeWidth={1.4} />
      <path d="M 40 139 C 80 137 110 124 134 104 C 156 85 174 68 194 56" fill="none" stroke={TEAL} strokeWidth={2.5} />

      {/* u < v pontok */}
      <circle cx={116} cy={118} r={3.8} fill={TEAL} />
      <line x1={116} y1={118} x2={116} y2={142} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={116} y={156} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        u
      </text>

      <circle cx={166} cy={78} r={3.8} fill={TEAL} />
      <line x1={166} y1={78} x2={166} y2={142} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={166} y={156} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        v
      </text>

      <rect x={26} y={166} width={220} height={42} rx={8} fill="#ffffff" stroke={TEAL} strokeWidth={1.3} />
      <text x={136} y={184} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={TEAL}>
        2ᵘ &lt; 2ᵛ   ⇔   u &lt; v
      </text>
      <text x={136} y={201} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        Nagyobb kitevő → nagyobb hatvány
      </text>

      {/* Jobb panel: 0 < a < 1 */}
      <rect x={278} y={10} width={252} height={210} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={290} y={20} width={228} height={26} rx={7} fill={ROSE_BG} />
      <text x={404} y={37} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        0 &lt; a &lt; 1: a relációjel MEGFORDUL!
      </text>

      {/* Mini grafikon jobb */}
      <line x1={302} y1={142} x2={504} y2={142} stroke={SLATE} strokeWidth={1.4} />
      <line x1={404} y1={150} x2={404} y2={58} stroke={SLATE} strokeWidth={1.4} />
      <path d="M 332 56 C 352 68 370 85 392 104 C 416 124 446 137 492 139" fill="none" stroke={ROSE} strokeWidth={2.5} />

      {/* v < u pontok: bal oldali nagyobb y */}
      <circle cx={360} cy={78} r={3.8} fill={ROSE} />
      <line x1={360} y1={78} x2={360} y2={142} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={360} y={156} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        v
      </text>

      <circle cx={414} cy={120} r={3.8} fill={ROSE} />
      <line x1={414} y1={120} x2={414} y2={142} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={414} y={156} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        u
      </text>

      <rect x={294} y={166} width={220} height={42} rx={8} fill="#ffffff" stroke={ROSE} strokeWidth={1.3} />
      <text x={404} y={184} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        (1/2)ᵘ &lt; (1/2)ᵛ   ⇔   u &gt; v
      </text>
      <text x={404} y={201} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        Nagyobb kitevő → KISEBB hatvány!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Két különböző alapú egyenlet logaritmálása (2ˣ⁺¹ = 3ˣ)
// ─────────────────────────────────────────────────────────────

export function DifferentBasesLogFlow() {
  const W = 540;
  const H = 200;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Két különböző alapú egyenlet megoldása logaritmálással: 2ˣ⁺¹ = 3ˣ átalakítása x = lg 2 / (lg 3 − lg 2) alakra"
    >
      <rect x={8} y={8} width={524} height={184} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={270} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Különböző alapoknál (pl. 2 és 3) vedd mindkét oldal 10-es alapú logaritmusát!
      </text>

      {/* 1. lépés */}
      <rect x={20} y={48} width={112} height={64} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={76} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
        1. Egyenlet
      </text>
      <text x={76} y={91} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_INDIGO}>
        2ˣ⁺¹ = 3ˣ
      </text>

      <line x1={134} y1={80} x2={150} y2={80} stroke={INDIGO} strokeWidth={2} />
      <polygon points="154,80 146,75 146,85" fill={INDIGO} />

      {/* 2. lépés */}
      <rect x={156} y={48} width={166} height={64} rx={9} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={239} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill={PURPLE}>
        2. Logaritmálás (lg)
      </text>
      <text x={239} y={88} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        (x + 1) · lg 2 = x · lg 3
      </text>
      <text x={239} y={104} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        x · lg 2 + lg 2 = x · lg 3
      </text>

      <line x1={324} y1={80} x2={340} y2={80} stroke={PURPLE} strokeWidth={2} />
      <polygon points="344,80 336,75 336,85" fill={PURPLE} />

      {/* 3. lépés */}
      <rect x={346} y={48} width={174} height={64} rx={9} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={433} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        3. x kiemelése és osztás
      </text>
      <text x={433} y={87} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        x = lg 2 / (lg 3 − lg 2)
      </text>
      <text x={433} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        x ≈ 1,710 ✓
      </text>

      {/* Alternatív út doboz */}
      <rect x={24} y={130} width={492} height={46} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={270} y={149} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Alternatív út: oszd el az egyenletet 2ˣ-nel (mivel 2ˣ &gt; 0):
      </text>
      <text x={270} y={167} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        2 = (3/2)ˣ  ⇒  x = lg 2 / lg(1,5) ≈ 1,710  (ugyanaz az eredmény!)
      </text>
    </svg>
  );
}
