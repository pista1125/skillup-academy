/** 6.7 Logaritmusos egyenletek – altéma-specifikus SVG-ábrák (0 nyers ^ és _). */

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
// 1. A logaritmusos egyenletek 4 arany lépése
// ─────────────────────────────────────────────────────────────

export function LogGoldenFourSteps() {
  const W = 560;
  const H = 205;
  const steps = [
    {
      num: '1',
      title: 'Értelmezési',
      title2: 'tartomány',
      line1: 'Argumentum > 0',
      line2: 'Alap > 0, alap ≠ 1',
      bg: INDIGO_BG,
      stroke: INDIGO,
      dark: DARK_INDIGO,
    },
    {
      num: '2',
      title: 'Egyenlet',
      title2: 'megoldása',
      line1: 'Definíció, azonos',
      line2: 'alap vagy azonosság',
      bg: LILAC,
      stroke: PURPLE,
      dark: DARK_PURPLE,
    },
    {
      num: '3',
      title: 'Kikötés és',
      title2: 'ellenőrzés',
      line1: 'Visszahelyettesítés',
      line2: 'az EREDETIBE!',
      bg: TEAL_BG,
      stroke: TEAL,
      dark: '#115e59',
    },
    {
      num: '4',
      title: 'Hamis gyök',
      title2: 'elvetése',
      line1: 'Csak az ÉT-be eső',
      line2: 'gyök marad meg!',
      bg: AMBER_BG,
      stroke: AMBER,
      dark: '#92400e',
    },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A logaritmusos egyenletek megoldásának négy arany lépése: 1. értelmezési tartomány, 2. megoldás, 3. kikötés és ellenőrzés az eredeti egyenletben, 4. hamis gyök elvetése"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={W / 2} y={32} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A logaritmusos egyenletek megoldásának 4 arany lépése
      </text>

      {steps.map((s, i) => {
        const x = 22 + i * 134;
        const y = 48;
        const w = 114;
        const h = 136;
        return (
          <g key={s.num}>
            <rect x={x} y={y} width={w} height={h} rx={10} fill={s.bg} stroke={s.stroke} strokeWidth={1.6} />
            <circle cx={x + w / 2} cy={y + 22} r={13} fill={s.stroke} />
            <text x={x + w / 2} y={y + 26.5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#ffffff">
              {s.num}
            </text>
            <text x={x + w / 2} y={y + 54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={s.dark}>
              {s.title}
            </text>
            <text x={x + w / 2} y={y + 69} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={s.dark}>
              {s.title2}
            </text>
            <line x1={x + 14} y1={y + 82} x2={x + w - 14} y2={y + 82} stroke={s.stroke} strokeWidth={1} opacity={0.4} />
            <text x={x + w / 2} y={y + 101} textAnchor="middle" fontSize={10} fill={SLATE}>
              {s.line1}
            </text>
            <text x={x + w / 2} y={y + 116} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
              {s.line2}
            </text>
            {i < steps.length - 1 && (
              <g>
                <line x1={x + w + 2} y1={y + h / 2} x2={x + w + 15} y2={y + h / 2} stroke={SLATE} strokeWidth={2} />
                <polygon
                  points={`${x + w + 19},${y + h / 2} ${x + w + 12},${y + h / 2 - 4.5} ${x + w + 12},${y + h / 2 + 4.5}`}
                  fill={SLATE}
                />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Definíció-alapú átírás: logₐ f(x) = c ⟺ f(x) = aᶜ
// ─────────────────────────────────────────────────────────────

export function LogDefinitionRewrite() {
  const W = 540;
  const H = 205;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Definíció-alapú átírás: logₐ f(x) = c pontosan akkor, ha f(x) = aᶜ, ahol f(x) > 0, a > 0 és a ≠ 1"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Bal doboz: logaritmusos alak */}
      <rect x={24} y={24} width={205} height={86} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={126} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        Logaritmusos egyenlet
      </text>
      <text x={126} y={77} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        log
        <tspan dy={5} fontSize={14} fill={PURPLE}>
          a
        </tspan>
        <tspan dy={-5} fill={TEAL}>
          {' '}f(x)
        </tspan>
        <tspan fill={SLATE}> = </tspan>
        <tspan fill={AMBER}>c</tspan>
      </text>
      <text x={126} y={100} textAnchor="middle" fontSize={10} fill={MUTED}>
        Kikötés: f(x) &gt; 0, a &gt; 0, a ≠ 1
      </text>

      {/* Középső ekvivalencia nyíl */}
      <text x={270} y={73} textAnchor="middle" fontSize={24} fontWeight={800} fill={INDIGO}>
        ⟺
      </text>
      <text x={270} y={92} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        definíció
      </text>

      {/* Jobb doboz: hatványos alak */}
      <rect x={311} y={24} width={205} height={86} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={413} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill="#115e59">
        Átírt (hatványos) egyenlet
      </text>
      <text x={413} y={77} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        <tspan fill={TEAL}>f(x)</tspan>
        <tspan fill={SLATE}> = </tspan>
        <tspan fill={PURPLE}>a</tspan>
        <tspan dy={-8} fontSize={14} fill={AMBER}>
          c
        </tspan>
      </text>
      <text x={413} y={100} textAnchor="middle" fontSize={10} fill="#115e59">
        Mivel aᶜ &gt; 0, f(x) &gt; 0 automatikus!
      </text>

      {/* Példa sáv alul */}
      <rect x={24} y={126} width={492} height={58} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <rect x={34} y={136} width={62} height={22} rx={6} fill={LILAC} />
      <text x={65} y={151} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        Példa
      </text>
      <text x={112} y={152} fontSize={13.5} fontWeight={700} fill={SLATE}>
        log₂(x − 3) = 4   ⟺   x − 3 = 2⁴ = 16   ⇒   x = 19
      </text>
      <text x={112} y={172} fontSize={11} fill={TEAL} fontWeight={600}>
        Ellenőrzés: 19 − 3 = 16 &gt; 0, és log₂ 16 = 4 ✓
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Azonos alapú logaritmusok egyenlősége (injektivitás)
// ─────────────────────────────────────────────────────────────

export function SameBaseEquality() {
  const W = 540;
  const H = 210;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Azonos alapú logaritmusok egyenlősége: a logₐ x függvény szigorúan monoton, ezért logₐ f(x) = logₐ g(x) pontosan akkor, ha f(x) = g(x) az értelmezési tartományon"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Bal panel: grafikon */}
      <rect x={22} y={22} width={225} height={166} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={134} y={40} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        y = logₐ x szigorúan monoton
      </text>

      {/* Tengelyek */}
      <line x1={55} y1={168} x2={55} y2={50} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="55,46 51,54 59,54" fill={SLATE} />
      <line x1={38} y1={138} x2={228} y2={138} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="233,138 225,134 225,142" fill={SLATE} />
      <text x={45} y={56} fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={232} y={152} textAnchor="end" fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Log görbe (a > 1) */}
      <path d="M 65 168 Q 76 118 115 98 T 218 68" fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      {/* Vízszintes szaggatott vonal: egy y-hoz egyetlen x */}
      <line x1={55} y1={90} x2={146} y2={90} stroke={TEAL} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={146} y1={90} x2={146} y2={138} stroke={TEAL} strokeWidth={1.6} strokeDasharray="4 3" />
      <circle cx={146} cy={90} r={4.5} fill={TEAL} />
      <text x={146} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        f(x) = g(x)
      </text>
      <text x={134} y={176} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        Ugyanahhoz az y-hoz csak egy x tartozik
      </text>

      {/* Jobb panel: szabály doboz */}
      <rect x={264} y={22} width={254} height={166} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={391} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Azonos alap elhagyása
      </text>
      <rect x={280} y={58} width={222} height={40} rx={8} fill="#ffffff" />
      <text x={391} y={83} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        logₐ f(x) = logₐ g(x)
      </text>
      <text x={391} y={114} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        ↓  (kikötés mellett!)
      </text>
      <rect x={280} y={122} width={222} height={32} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={391} y={143} textAnchor="middle" fontSize={14} fontWeight={800} fill="#115e59">
        f(x) = g(x)
      </text>
      <text x={391} y={174} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Kikötés: f(x) &gt; 0 és g(x) &gt; 0!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Hamis gyök csapdája összevonásnál
// ─────────────────────────────────────────────────────────────

export function ExtraneousRootTrap() {
  const W = 540;
  const H = 225;
  const xToSvg = (v: number) => 60 + ((v + 4) / 10) * 420; // -4..6

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Hamis gyök csapdája összevonásnál: lg x + lg(x − 3) eredeti értelmezési tartománya x > 3, de az összevont lg(x(x − 3)) kifejezés x < 0 esetén is értelmezett, ahová hamis gyök kerülhet"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={W / 2} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Miért keletkezik hamis gyök összevonáskor?
      </text>

      {/* 1. sor: Eredeti egyenlet ÉT-je */}
      <text x={28} y={58} fontSize={11.5} fontWeight={700} fill={TEAL}>
        Eredeti: lg x + lg(x − 3) = 1   →   ÉT: x &gt; 0 és x &gt; 3, vagyis x &gt; 3
      </text>
      <line x1={40} y1={82} x2={500} y2={82} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="505,82 497,78 497,86" fill={SLATE} />
      {/* x > 3 tartomány */}
      <line x1={xToSvg(3)} y1={82} x2={495} y2={82} stroke={TEAL} strokeWidth={5} />
      <circle cx={xToSvg(3)} cy={82} r={5} fill="#ffffff" stroke={TEAL} strokeWidth={2.4} />
      {/* x = 5 érvényes gyök */}
      <circle cx={xToSvg(5)} cy={82} r={5.5} fill={TEAL} />
      <text x={xToSvg(5)} y={72} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={TEAL}>
        x₁ = 5 ✓
      </text>

      {/* Beosztások */}
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((n) => (
        <g key={`top-${n}`}>
          <line x1={xToSvg(n)} y1={78} x2={xToSvg(n)} y2={86} stroke={SLATE} strokeWidth={1.2} />
          <text x={xToSvg(n)} y={100} textAnchor="middle" fontSize={10} fill={MUTED}>
            {n < 0 ? `−${Math.abs(n)}` : n}
          </text>
        </g>
      ))}

      {/* 2. sor: Összevont egyenlet ÉT-je */}
      <text x={28} y={132} fontSize={11.5} fontWeight={700} fill={ROSE}>
        Összevonva: lg(x(x − 3)) = 1   →   Bővült ÉT: x &lt; 0 vagy x &gt; 3!
      </text>
      <line x1={40} y1={160} x2={500} y2={160} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="505,160 497,156 497,164" fill={SLATE} />
      {/* Veszélyes x < 0 zóna */}
      <line x1={45} y1={160} x2={xToSvg(0)} y2={160} stroke={ROSE} strokeWidth={5} />
      <circle cx={xToSvg(0)} cy={160} r={5} fill="#ffffff" stroke={ROSE} strokeWidth={2.4} />
      {/* Érvényes x > 3 zóna */}
      <line x1={xToSvg(3)} y1={160} x2={495} y2={160} stroke={TEAL} strokeWidth={5} />
      <circle cx={xToSvg(3)} cy={160} r={5} fill="#ffffff" stroke={TEAL} strokeWidth={2.4} />

      {/* x = -2 hamis gyök */}
      <circle cx={xToSvg(-2)} cy={160} r={5.5} fill={ROSE} />
      <text x={xToSvg(-2)} y={149} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={ROSE}>
        x₂ = −2 (HAMIS!)
      </text>
      <circle cx={xToSvg(5)} cy={160} r={5.5} fill={TEAL} />
      <text x={xToSvg(5)} y={149} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={TEAL}>
        x₁ = 5 ✓
      </text>

      {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((n) => (
        <g key={`bot-${n}`}>
          <line x1={xToSvg(n)} y1={156} x2={xToSvg(n)} y2={164} stroke={SLATE} strokeWidth={1.2} />
          <text x={xToSvg(n)} y={178} textAnchor="middle" fontSize={10} fill={MUTED}>
            {n < 0 ? `−${Math.abs(n)}` : n}
          </text>
        </g>
      ))}

      <rect x={28} y={188} width={484} height={22} rx={6} fill={ROSE_BG} />
      <text x={270} y={203} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        x = −2 esetén (−2)·(−5) = +10 &gt; 0, de az eredetiben lg(−2) nem létezik!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Számegyeneses kikötés-metszet
// ─────────────────────────────────────────────────────────────

export function DomainIntersectionLine({
  bound1 = -2,
  bound2 = 1.5,
  label1 = 'x + 2 > 0  ⇒  x > −2',
  label2 = '2x − 3 > 0  ⇒  x > 1,5',
  resultLabel = 'Metszet (ÉT): x > 1,5',
}: {
  bound1?: number;
  bound2?: number;
  label1?: string;
  label2?: string;
  resultLabel?: string;
}) {
  const W = 540;
  const H = 190;
  const minVal = -4;
  const maxVal = 6;
  const toX = (v: number) => 55 + ((v - minVal) / (maxVal - minVal)) * 435;
  const maxBound = Math.max(bound1, bound2);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label={`Értelmezési tartomány metszete számegyenesen: ${label1} és ${label2}, közös rész: ${resultLabel}`}
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Felső sáv: 1. kikötés */}
      <text x={28} y={34} fontSize={11} fontWeight={700} fill={INDIGO}>
        1. kikötés: {label1}
      </text>
      <line x1={toX(bound1)} y1={48} x2={495} y2={48} stroke={INDIGO} strokeWidth={4} />
      <circle cx={toX(bound1)} cy={48} r={4.5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.2} />

      {/* Középső sáv: 2. kikötés */}
      <text x={28} y={76} fontSize={11} fontWeight={700} fill={PURPLE}>
        2. kikötés: {label2}
      </text>
      <line x1={toX(bound2)} y1={90} x2={495} y2={90} stroke={PURPLE} strokeWidth={4} />
      <circle cx={toX(bound2)} cy={90} r={4.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />

      {/* Számegyenes + metszet kiemelve */}
      <line x1={40} y1={134} x2={500} y2={134} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="506,134 498,130 498,138" fill={SLATE} />
      {/* Metszet sáv */}
      <rect x={toX(maxBound)} y={42} width={495 - toX(maxBound)} height={92} fill={TEAL_BG} opacity={0.35} />
      <line x1={toX(maxBound)} y1={134} x2={495} y2={134} stroke={TEAL} strokeWidth={5.5} />
      <circle cx={toX(maxBound)} cy={134} r={5.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.6} />

      {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((n) => (
        <g key={n}>
          <line x1={toX(n)} y1={129} x2={toX(n)} y2={139} stroke={SLATE} strokeWidth={1.2} />
          <text x={toX(n)} y={154} textAnchor="middle" fontSize={10} fill={MUTED}>
            {n < 0 ? `−${Math.abs(n)}` : n}
          </text>
        </g>
      ))}

      <rect x={150} y={162} width={240} height={20} rx={6} fill={TEAL_BG} />
      <text x={270} y={176} textAnchor="middle" fontSize={11} fontWeight={800} fill="#115e59">
        {resultLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Új ismeretlen bevezetése: u = logₐ x ∈ ℝ (lehet negatív is!)
// ─────────────────────────────────────────────────────────────

export function LogSubstitutionBox() {
  const W = 540;
  const H = 200;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Új ismeretlen bevezetése logaritmusos egyenletnél: u = logₐ x bármely valós szám lehet, negatív u érték is érvényes pozitív x gyököt ad"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={W / 2} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Új ismeretlen: u = logₐ x   (u ∈ ℝ — lehet negatív is!)
      </text>

      {/* Bal: eredeti másodfokú */}
      <rect x={22} y={46} width={150} height={74} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={97} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Eredeti (x &gt; 0)
      </text>
      <text x={97} y={92} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        log₂² x − 3·log₂ x − 4 = 0
      </text>

      {/* Nyíl 1 */}
      <line x1={174} y1={83} x2={198} y2={83} stroke={SLATE} strokeWidth={2} />
      <polygon points="203,83 195,79 195,87" fill={SLATE} />

      {/* Közép: u-ra másodfokú */}
      <rect x={205} y={46} width={132} height={74} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={271} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        u = log₂ x ∈ ℝ
      </text>
      <text x={271} y={89} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        u² − 3u − 4 = 0
      </text>
      <text x={271} y={109} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        u₁ = 4,  u₂ = −1
      </text>

      {/* Nyíl 2 */}
      <line x1={339} y1={83} x2={363} y2={83} stroke={SLATE} strokeWidth={2} />
      <polygon points="368,83 360,79 360,87" fill={SLATE} />

      {/* Jobb: visszaírás */}
      <rect x={370} y={46} width={148} height={74} rx={9} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={444} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#115e59">
        Mindkettő jó!
      </text>
      <text x={444} y={89} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        log₂ x = 4 ⇒ x₁ = 16
      </text>
      <text x={444} y={109} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
        log₂ x = −1 ⇒ x₂ = 1/2
      </text>

      {/* Alsó figyelmeztető sáv */}
      <rect x={22} y={134} width={496} height={46} rx={9} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={270} y={154} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#92400e">
        Fontos különbség az exponenciálishoz képest!
      </text>
      <text x={270} y={171} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        2ˣ = u esetén u &gt; 0 kötelező, de log₂ x = u esetén u lehet negatív vagy 0 is (mert x = 2ᵘ mindig pozitív!).
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Logaritmusos egyenlőtlenség irányváltása (a > 1 vs 0 < a < 1)
// ─────────────────────────────────────────────────────────────

export function LogInequalityMonotonicity() {
  const W = 550;
  const H = 235;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Logaritmusos egyenlőtlenség monotonitása: a > 1 esetén a relációjel marad, 0 < a < 1 esetén megfordul, és mindkét esetben kötelező a pozitív argumentum kikötése"
    >
      {/* Bal panel: a > 1 */}
      <rect x={8} y={8} width={262} height={219} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={20} y={18} width={238} height={26} rx={7} fill={TEAL_BG} />
      <text x={139} y={35} textAnchor="middle" fontSize={12} fontWeight={700} fill="#115e59">
        a &gt; 1: szigorúan növekvő (JEL MARAD)
      </text>

      {/* Tengelyek bal */}
      <line x1={48} y1={148} x2={48} y2={56} stroke={SLATE} strokeWidth={1.4} />
      <polygon points="48,52 44,60 52,60" fill={SLATE} />
      <line x1={32} y1={116} x2={244} y2={116} stroke={SLATE} strokeWidth={1.4} />
      <polygon points="249,116 241,112 241,120" fill={SLATE} />
      <text x={38} y={62} fontSize={10} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={246} y={129} textAnchor="end" fontSize={10} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Növekvő log görbe */}
      <path d="M 58 148 Q 72 106 112 90 T 232 64" fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={90} cy={116} r={3} fill={SLATE} />
      <text x={90} y={129} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        1
      </text>

      {/* Két pont: x1 < x2 => y1 < y2 */}
      <circle cx={118} cy={88} r={4} fill={TEAL} />
      <circle cx={192} cy={71} r={4} fill={TEAL} />
      <line x1={118} y1={88} x2={118} y2={116} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 2" />
      <line x1={192} y1={71} x2={192} y2={116} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 2" />
      <text x={118} y={129} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        x₁
      </text>
      <text x={192} y={129} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        x₂
      </text>

      <rect x={20} y={156} width={238} height={58} rx={8} fill="#ffffff" stroke={TEAL} strokeWidth={1.2} />
      <text x={139} y={175} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        logₐ f(x) &lt; c   ⟺   0 &lt; f(x) &lt; aᶜ
      </text>
      <text x={139} y={194} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Ne felejtsd a 0 &lt; f(x) alsó korlátot!
      </text>
      <text x={139} y={208} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        Pl. log₂ x &lt; 3  ⟺  0 &lt; x &lt; 8
      </text>

      {/* Jobb panel: 0 < a < 1 */}
      <rect x={280} y={8} width={262} height={219} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={292} y={18} width={238} height={26} rx={7} fill={ROSE_BG} />
      <text x={411} y={35} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        0 &lt; a &lt; 1: csökkenő (JEL FORDUL!)
      </text>

      {/* Tengelyek jobb */}
      <line x1={320} y1={148} x2={320} y2={56} stroke={SLATE} strokeWidth={1.4} />
      <polygon points="320,52 316,60 324,60" fill={SLATE} />
      <line x1={304} y1={96} x2={516} y2={96} stroke={SLATE} strokeWidth={1.4} />
      <polygon points="521,96 513,92 513,100" fill={SLATE} />
      <text x={310} y={62} fontSize={10} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={518} y={109} textAnchor="end" fontSize={10} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Csökkenő log görbe */}
      <path d="M 330 62 Q 346 106 388 122 T 504 146" fill="none" stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={354} cy={96} r={3} fill={SLATE} />
      <text x={354} y={109} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        1
      </text>

      {/* Két pont: x1 < x2 => y1 > y2 */}
      <circle cx={386} cy={121} r={4} fill={ROSE} />
      <circle cx={462} cy={138} r={4} fill={ROSE} />
      <line x1={386} y1={96} x2={386} y2={121} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 2" />
      <line x1={462} y1={96} x2={462} y2={138} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 2" />
      <text x={386} y={90} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        x₁
      </text>
      <text x={462} y={90} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        x₂
      </text>

      <rect x={292} y={156} width={238} height={58} rx={8} fill="#ffffff" stroke={ROSE} strokeWidth={1.2} />
      <text x={411} y={175} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        logₐ f(x) &lt; c   ⟺   f(x) &gt; aᶜ
      </text>
      <text x={411} y={194} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        A relációjel MEGFORDUL! (+ f(x) &gt; 0)
      </text>
      <text x={411} y={208} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        Pl. log₁/₂ x &gt; −3  ⟺  0 &lt; x &lt; 8
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Alapváltásos egyenlet: log₂ x + log₄ x = 3
// ─────────────────────────────────────────────────────────────

export function BaseChangeDiagram() {
  const W = 540;
  const H = 195;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Alapváltásos logaritmusos egyenlet megoldása: log₂ x + log₄ x = 3 átalakítása 2-es alapra, eredmény x = 4"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={W / 2} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Különböző alapok → közös alapra hozás (alapváltás)
      </text>

      {/* 1. doboz */}
      <rect x={22} y={46} width={155} height={66} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={99} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Eredeti (x &gt; 0)
      </text>
      <text x={99} y={91} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        log₂ x + log₄ x = 3
      </text>

      <line x1={179} y1={79} x2={201} y2={79} stroke={SLATE} strokeWidth={2} />
      <polygon points="206,79 198,75 198,83" fill={SLATE} />

      {/* 2. doboz */}
      <rect x={208} y={46} width={164} height={66} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={290} y={65} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Alapváltás (4 = 2²)
      </text>
      <text x={290} y={85} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        log₄ x = (log₂ x) / (log₂ 4)
      </text>
      <text x={290} y={102} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        = (1/2) · log₂ x
      </text>

      <line x1={374} y1={79} x2={396} y2={79} stroke={SLATE} strokeWidth={2} />
      <polygon points="401,79 393,75 393,83" fill={SLATE} />

      {/* 3. doboz */}
      <rect x={403} y={46} width={115} height={66} rx={9} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={460} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#115e59">
        Összevonás
      </text>
      <text x={460} y={85} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        (3/2)·log₂ x = 3
      </text>
      <text x={460} y={102} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={TEAL}>
        log₂ x = 2 ⇒ x = 4
      </text>

      {/* Képlet doboz alul */}
      <rect x={22} y={128} width={496} height={50} rx={9} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={270} y={149} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Gyors szabály hatványalapra:   logₐᵏ x = (1/k) · logₐ x
      </text>
      <text x={270} y={168} textAnchor="middle" fontSize={10.5} fill={TEAL} fontWeight={600}>
        Ellenőrzés (x = 4): log₂ 4 + log₄ 4 = 2 + 1 = 3 ✓
      </text>
    </svg>
  );
}
