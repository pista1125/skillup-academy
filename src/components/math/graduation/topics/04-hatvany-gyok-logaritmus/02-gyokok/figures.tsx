/** 4.2 Négyzetgyök és n-edik gyök – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const EMERALD_BG = '#d1fae5';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

// ─────────────────────────────────────────────────────────────
// 1. A négyzetgyök geometriai jelentése (négyzet oldala és átlója)
// ─────────────────────────────────────────────────────────────

export function SquareRootGeometryFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 200"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="A négyzetgyök geometriai jelentése: T területű négyzet oldala gyök T, egységnégyzet átlója gyök 2"
    >
      {/* Bal panel: T területű négyzet */}
      <g transform="translate(24, 18)">
        <rect x={16} y={24} width={116} height={116} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
        {/* Magyar derékszög-jelölés a bal alsó sarokban (negyedkörív + pont) */}
        <path d="M 16 118 A 22 22 0 0 1 38 140" fill="none" stroke={DARK_PURPLE} strokeWidth={1.6} />
        <circle cx={24} cy={132} r={2.2} fill={DARK_PURPLE} />
        <text x={74} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
          Terület: T
        </text>
        <text x={74} y={96} textAnchor="middle" fontSize={12} fill={SLATE}>
          (T ≥ 0)
        </text>
        {/* Oldalhosszak */}
        <text x={74} y={160} textAnchor="middle" fontSize={14} fontWeight={700} fill={PURPLE}>
          a = √T
        </text>
        <text x={144} y={86} textAnchor="start" fontSize={13} fontWeight={600} fill={PURPLE}>
          √T
        </text>
        <text x={74} y={14} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
          Négyzet oldalhossza
        </text>
      </g>

      {/* Elválasztó vonal */}
      <line x1={230} y1={24} x2={230} y2={176} stroke={GRID} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Jobb panel: a oldalú négyzet átlója */}
      <g transform="translate(254, 18)">
        <rect x={24} y={24} width={116} height={116} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
        {/* Átló */}
        <line x1={24} y1={140} x2={140} y2={24} stroke={ROSE} strokeWidth={2.4} />
        {/* Magyar derékszög-jelölés a jobb alsó sarokban (negyedkörív + pont) */}
        <path d="M 118 140 A 22 22 0 0 1 140 118" fill="none" stroke={DARK_INDIGO} strokeWidth={1.6} />
        <circle cx={132} cy={132} r={2.2} fill={DARK_INDIGO} />
        {/* Átló felirat */}
        <rect x={54} y={66} width={56} height={22} rx={6} fill="#ffffff" stroke={ROSE} strokeWidth={1.2} />
        <text x={82} y={81} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
          d = √2
        </text>
        {/* Oldalak */}
        <text x={82} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          a = 1
        </text>
        <text x={152} y={86} textAnchor="start" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          a = 1
        </text>
        <text x={82} y={14} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
          Egységnégyzet átlója
        </text>
        <text x={82} y={178} textAnchor="middle" fontSize={11} fill={SLATE}>
          1² + 1² = d² ⇒ d = √2 ≈ 1,414
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. A √(a²) = |a| azonosság (számegyeneses / előjeles folyamat)
// ─────────────────────────────────────────────────────────────

export function SqrtSquareAbsFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 205"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="A gyök a négyzet egyenlő abszolút érték a azonosság szemléltetése mínusz 3 és plusz 3 példáján"
    >
      {/* Felső sáv: a = −3 */}
      <rect x={16} y={16} width={76} height={38} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={2} />
      <text x={54} y={40} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        a = −3
      </text>

      {/* Alsó sáv: a = +3 */}
      <rect x={16} y={96} width={76} height={38} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={54} y={120} textAnchor="middle" fontSize={14} fontWeight={700} fill={EMERALD}>
        a = +3
      </text>

      {/* Nyilak a közös négyzet dobozba */}
      <path d="M 94 35 L 188 68" fill="none" stroke={ROSE} strokeWidth={2} />
      <polygon points="190,69 180,62 183,71" fill={ROSE} />
      <text x={140} y={42} textAnchor="middle" fontSize={11} fontWeight={600} fill={ROSE}>
        (−3)²
      </text>

      <path d="M 94 115 L 188 82" fill="none" stroke={EMERALD} strokeWidth={2} />
      <polygon points="190,81 183,79 180,88" fill={EMERALD} />
      <text x={140} y={118} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
        (+3)²
      </text>

      {/* Középső doboz: a² = 9 */}
      <rect x={192} y={54} width={86} height={42} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
      <text x={235} y={80} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        a² = 9
      </text>

      {/* Nyíl a gyökvonáshoz */}
      <line x1={280} y1={75} x2={344} y2={75} stroke={INDIGO} strokeWidth={2.2} />
      <polygon points="348,75 338,70 338,80" fill={INDIGO} />
      <text x={312} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        √(·)
      </text>

      {/* Eredmény doboz: +3 = |a| */}
      <rect x={352} y={50} width={112} height={50} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      <text x={408} y={72} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_INDIGO}>
        √9 = 3
      </text>
      <text x={408} y={91} textAnchor="middle" fontSize={12} fontWeight={600} fill={INDIGO}>
        = |−3| = |+3|
      </text>

      {/* Számegyenes alul */}
      <g transform="translate(0, 152)">
        <line x1={50} y1={24} x2={430} y2={24} stroke={SLATE} strokeWidth={1.6} />
        <polygon points="434,24 426,20 426,28" fill={SLATE} />
        {/* Beosztások: −3, 0, +3 */}
        <line x1={130} y1={18} x2={130} y2={30} stroke={ROSE} strokeWidth={2} />
        <circle cx={130} cy={24} r={4} fill={ROSE} />
        <text x={130} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          −3
        </text>

        <line x1={240} y1={18} x2={240} y2={30} stroke={SLATE} strokeWidth={2} />
        <text x={240} y={44} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
          0
        </text>

        <line x1={350} y1={18} x2={350} y2={30} stroke={EMERALD} strokeWidth={2} />
        <circle cx={350} cy={24} r={4} fill={EMERALD} />
        <text x={350} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
          +3
        </text>

        {/* Távolság ívek */}
        <path d="M 132 18 Q 185 -2 238 18" fill="none" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="3 2" />
        <text x={185} y={7} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
          |−3| = 3
        </text>

        <path d="M 242 18 Q 295 -2 348 18" fill="none" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="3 2" />
        <text x={295} y={7} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
          |+3| = 3
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Páros vs. páratlan gyökkitevő értelmezési tartománya
// ─────────────────────────────────────────────────────────────

export function EvenOddRootDomainFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 210"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="Páros és páratlan gyökkitevő értelmezési tartományának és értékkészletének összehasonlítása"
    >
      {/* Bal kártya: Páros gyökkitevő */}
      <rect x={12} y={12} width={222} height={186} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={123} y={36} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        Páros kitevő (n = 2, 4, 6…)
      </text>
      <text x={123} y={56} textAnchor="middle" fontSize={12} fill={SLATE}>
        Értelmezve: csak a ≥ 0 esetén
      </text>
      <text x={123} y={74} textAnchor="middle" fontSize={12} fill={SLATE}>
        Eredmény: ⁿ√a ≥ 0 (nemnegatív!)
      </text>

      {/* Számegyenes a bal kártyában */}
      <line x1={32} y1={108} x2={212} y2={108} stroke={MUTED} strokeWidth={1.6} />
      <polygon points="216,108 209,104 209,112" fill={MUTED} />
      {/* Zöld fél-egyenes 0-tól */}
      <line x1={122} y1={108} x2={208} y2={108} stroke={EMERALD} strokeWidth={4} />
      <circle cx={122} cy={108} r={4.5} fill={EMERALD} />
      <text x={122} y={126} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        0
      </text>
      <text x={76} y={100} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        nincs valós gyök
      </text>
      <text x={166} y={100} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        a ≥ 0
      </text>

      {/* Példák */}
      <text x={123} y={154} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_PURPLE}>
        ⁴√16 = 2   |   √0 = 0
      </text>
      <text x={123} y={176} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        √(−9) és ⁴√(−16): nincs!
      </text>

      {/* Jobb kártya: Páratlan gyökkitevő */}
      <rect x={246} y={12} width={222} height={186} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={357} y={36} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        Páratlan kitevő (n = 3, 5, 7…)
      </text>
      <text x={357} y={56} textAnchor="middle" fontSize={12} fill={SLATE}>
        Értelmezve: minden a ∈ ℝ esetén
      </text>
      <text x={357} y={74} textAnchor="middle" fontSize={12} fill={SLATE}>
        Eredmény: előjeltartó (ⁿ√(−a) = −ⁿ√a)
      </text>

      {/* Számegyenes a jobb kártyában */}
      <line x1={266} y1={108} x2={446} y2={108} stroke={EMERALD} strokeWidth={4} />
      <polygon points="450,108 443,104 443,112" fill={EMERALD} />
      <circle cx={356} cy={108} r={3.5} fill={SLATE} />
      <text x={356} y={126} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        0
      </text>
      <text x={356} y={100} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        teljes valós számegyenes (ℝ)
      </text>

      {/* Példák */}
      <text x={357} y={154} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_INDIGO}>
        ³√27 = 3   |   ³√(−8) = −2
      </text>
      <text x={357} y={176} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_INDIGO}>
        ⁵√(−32) = −2   |   ³√0 = 0
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Gyökazonosságok összefoglalója + mi NEM működik
// ─────────────────────────────────────────────────────────────

export function RootIdentitiesOverviewFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const cards = [
    { title: 'Szorzat gyöke', formula: 'ⁿ√(a · b) = ⁿ√a · ⁿ√b', x: 12, y: 12 },
    { title: 'Hányados gyöke', formula: 'ⁿ√(a / b) = ⁿ√a / ⁿ√b', x: 246, y: 12 },
    { title: 'Hatvány gyöke', formula: 'ⁿ√(aᵐ) = (ⁿ√a)ᵐ', x: 12, y: 76 },
    { title: 'Gyök gyöke', formula: 'ᵐ√(ⁿ√a) = ᵐⁿ√a', x: 246, y: 76 },
  ];

  return (
    <svg
      viewBox="0 0 480 212"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="A gyökvonás négy alapvető azonossága és a tiltott összeg-szabály ellenpéldával"
    >
      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y={c.y} width={222} height={54} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
          <text x={c.x + 111} y={c.y + 20} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
            {c.title}
          </text>
          <text x={c.x + 111} y={c.y + 42} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
            {c.formula}
          </text>
        </g>
      ))}

      {/* Tiltott szabály sáv */}
      <rect x={12} y={142} width={456} height={58} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={2} />
      <text x={240} y={164} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        TILOS!   √(a + b) ≠ √a + √b   és   √(a − b) ≠ √a − √b
      </text>
      <text x={240} y={186} textAnchor="middle" fontSize={12} fill={SLATE}>
        Ellenpélda: √(9 + 16) = √25 = 5,   de   √9 + √16 = 3 + 4 = 7   (5 ≠ 7)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Kiemelés és bevitel a gyökjel alól (kétirányú folyamatábra)
// ─────────────────────────────────────────────────────────────

export function FactorMoveFlowFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 198"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="Kiemelés és bevitel a gyökjel alól kétirányú folyamatábra, valamint negatív tényező előjelének megőrzése"
    >
      {/* Bal doboz: teljes gyök */}
      <rect x={16} y={24} width={132} height={74} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={82} y={50} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
        Gyökjel alatt
      </text>
      <text x={82} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_PURPLE}>
        √72 = √(36 · 2)
      </text>

      {/* Jobb doboz: egyszerűsített alak */}
      <rect x={332} y={24} width={132} height={74} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={398} y={50} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
        Kiemelt alak
      </text>
      <text x={398} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_INDIGO}>
        6√2
      </text>

      {/* Felső nyíl: Kiemelés (balról jobbra) */}
      <line x1={154} y1={46} x2={322} y2={46} stroke={EMERALD} strokeWidth={2.2} />
      <polygon points="326,46 316,41 316,51" fill={EMERALD} />
      <text x={240} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        Kiemelés: √(36) = 6 →
      </text>

      {/* Alsó nyíl: Bevitel (jobbról balra) */}
      <line x1={326} y1={78} x2={158} y2={78} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="154,78 164,73 164,83" fill={PURPLE} />
      <text x={240} y={96} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        ← Bevitel: négyzetre emelve (6² = 36)
      </text>

      {/* Alsó figyelmeztetés: negatív tényező bevitele */}
      <rect x={16} y={124} width={448} height={58} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={240} y={147} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        Negatív tényező bevitele: az előjel KINT marad!
      </text>
      <text x={240} y={169} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>
        −2√3 = −(2√3) = −√(4 · 3) = −√12    (és NEM √(−12) vagy +√12!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Gyöktelenítés alap- és konjugáltas sémája
// ─────────────────────────────────────────────────────────────

export function RationalizationSchemaFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 205"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="A nevező gyöktelenítésének alap és konjugáltas sémája"
    >
      {/* Bal panel: Egyszerű nevező */}
      <rect x={12} y={14} width={216} height={176} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={120} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        1. Egytagú nevező
      </text>
      <text x={120} y={66} textAnchor="middle" fontSize={14} fontWeight={600} fill={SLATE}>
        c / √a  ·  (√a / √a)
      </text>
      <text x={120} y={92} textAnchor="middle" fontSize={15} fontWeight={700} fill={PURPLE}>
        = (c√a) / a
      </text>
      <line x1={30} y1={112} x2={210} y2={112} stroke={GRID} strokeWidth={1.4} />
      <text x={120} y={136} textAnchor="middle" fontSize={12} fill={MUTED}>
        Példa:
      </text>
      <text x={120} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        6 / √3 = 6√3 / 3 = 2√3
      </text>

      {/* Jobb panel: Kéttagú nevező (konjugált) */}
      <rect x={242} y={14} width={226} height={176} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={355} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        2. Konjugáltas bővítés (Emelt)
      </text>
      <text x={355} y={66} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>
        (√a − √b)(√a + √b) = a − b
      </text>
      <text x={355} y={92} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        1 / (√a − √b) = (√a + √b) / (a − b)
      </text>
      <line x1={260} y1={112} x2={450} y2={112} stroke={GRID} strokeWidth={1.4} />
      <text x={355} y={136} textAnchor="middle" fontSize={12} fill={MUTED}>
        Példa:
      </text>
      <text x={355} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        2 / (√5 − √3) = 2(√5 + √3) / 2 = √5 + √3
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Egymásba ágyazott gyökök egyszerűsítése √(a ± 2√b)
// ─────────────────────────────────────────────────────────────

export function NestedRadicalFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 190"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="Egymásba ágyazott gyök teljes négyzetté alakítása: gyök 7 plusz 2 gyök 10 egyenlő gyök 5 plusz gyök 2"
    >
      {/* 1. lépés */}
      <rect x={14} y={20} width={128} height={60} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={78} y={44} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Kiinduló kifejezés
      </text>
      <text x={78} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        √(7 + 2√10)
      </text>

      {/* Nyíl 1 */}
      <line x1={146} y1={50} x2={172} y2={50} stroke={PURPLE} strokeWidth={2} />
      <polygon points="176,50 167,45 167,55" fill={PURPLE} />

      {/* 2. lépés */}
      <rect x={180} y={20} width={136} height={60} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={248} y={44} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Teljes négyzet
      </text>
      <text x={248} y={66} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        √((√5 + √2)²)
      </text>

      {/* Nyíl 2 */}
      <line x1={320} y1={50} x2={346} y2={50} stroke={INDIGO} strokeWidth={2} />
      <polygon points="350,50 341,45 341,55" fill={INDIGO} />

      {/* 3. lépés */}
      <rect x={354} y={20} width={112} height={60} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.8} />
      <text x={410} y={44} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Egyszerű alak
      </text>
      <text x={410} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={EMERALD}>
        √5 + √2
      </text>

      {/* Alsó magyarázó doboz */}
      <rect x={14} y={102} width={452} height={72} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />
      <text x={240} y={126} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Keresett két pozitív szám (x ≥ y):   x + y = a   és   x · y = b
      </text>
      <text x={240} y={148} textAnchor="middle" fontSize={12} fill={PURPLE} fontWeight={600}>
        Itt:  x + y = 7   és   x · y = 10   ⇒   x = 5,  y = 2
      </text>
      <text x={240} y={166} textAnchor="middle" fontSize={11} fill={MUTED}>
        Különbségnél (√(a − 2√b)) mindig a nagyobb kerül előre: √x − √y ≥ 0!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Gyökös számok összehasonlítása (közös gyökkitevő)
// ─────────────────────────────────────────────────────────────

export function CompareRootsFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 185"
      style={{ width: '100%', maxWidth }}
      role="img"
      aria-label="Gyök 3 és köbgyök 5 összehasonlítása közös hatodik gyökkitevőre hozással"
    >
      {/* Bal ág: √3 → ⁶√27 */}
      <rect x={16} y={16} width={92} height={44} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={62} y={43} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        ²√3
      </text>
      <line x1={112} y1={38} x2={170} y2={38} stroke={PURPLE} strokeWidth={2} />
      <polygon points="174,38 165,33 165,43" fill={PURPLE} />
      <text x={142} y={30} textAnchor="middle" fontSize={10} fontWeight={700} fill={PURPLE}>
        kitevő ×3
      </text>
      <rect x={178} y={16} width={118} height={44} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={237} y={43} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        ⁶√(3³) = ⁶√27
      </text>

      {/* Jobb/alsó ág: ³√5 → ⁶√25 */}
      <rect x={16} y={76} width={92} height={44} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={62} y={103} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_INDIGO}>
        ³√5
      </text>
      <line x1={112} y1={98} x2={170} y2={98} stroke={INDIGO} strokeWidth={2} />
      <polygon points="174,98 165,93 165,103" fill={INDIGO} />
      <text x={142} y={90} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
        kitevő ×2
      </text>
      <rect x={178} y={76} width={118} height={44} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={237} y={103} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        ⁶√(5²) = ⁶√25
      </text>

      {/* Jobb oldali következtetés doboz */}
      <rect x={316} y={24} width={150} height={88} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={391} y={48} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        Közös kitevő: lkkt(2; 3) = 6
      </text>
      <text x={391} y={72} textAnchor="middle" fontSize={13} fontWeight={700} fill={EMERALD}>
        27 &gt; 25 ⇒ ⁶√27 &gt; ⁶√25
      </text>
      <text x={391} y={96} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        Tehát √3 &gt; ³√5
      </text>

      {/* Alsó számegyenes */}
      <line x1={40} y1={154} x2={440} y2={154} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="444,154 436,150 436,158" fill={SLATE} />
      <circle cx={210} cy={154} r={4.5} fill={INDIGO} />
      <text x={210} y={174} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        ³√5 ≈ 1,710
      </text>
      <circle cx={290} cy={154} r={4.5} fill={PURPLE} />
      <text x={290} y={174} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        √3 ≈ 1,732
      </text>
    </svg>
  );
}
