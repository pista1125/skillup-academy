/** 6.3 Másodfokú egyenlet, Viète-formulák – altéma-specifikus SVG-ábrák (0 nyers ^ és _). */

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
// 1. Hiányos másodfokú egyenletek gyors útjai (b = 0 és c = 0)
// ─────────────────────────────────────────────────────────────

export function IncompleteQuadraticPaths() {
  const W = 540;
  const H = 228;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Hiányos másodfokú egyenletek két esete: b = 0 négyzetgyökvonással és c = 0 kiemeléssel"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Hiányos másodfokú egyenletek: két gyors út megoldóképlet nélkül
      </text>

      {/* Bal kártya: b = 0 */}
      <rect x={16} y={36} width={246} height={178} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <rect x={30} y={48} width={218} height={28} rx={7} fill={INDIGO} />
      <text x={139} y={66} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#ffffff">
        1. eset: b = 0  (ax² + c = 0)
      </text>
      <text x={139} y={96} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_INDIGO}>
        Példa: 2x² − 18 = 0
      </text>
      <text x={139} y={118} textAnchor="middle" fontSize={12} fill={SLATE}>
        2x² = 18  →  x² = 9
      </text>
      <rect x={38} y={130} width={202} height={32} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <text x={139} y={150} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        x₁ = 3,   x₂ = −3  (±√9)
      </text>
      <text x={139} y={182} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Ha x² = negatív → nincs valós gyök!
      </text>
      <text x={139} y={198} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
        Ne felejtsd el a mínusz előjelű gyököt!
      </text>

      {/* Jobb kártya: c = 0 */}
      <rect x={278} y={36} width={246} height={178} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <rect x={292} y={48} width={218} height={28} rx={7} fill={TEAL} />
      <text x={401} y={66} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#ffffff">
        2. eset: c = 0  (ax² + bx = 0)
      </text>
      <text x={401} y={96} textAnchor="middle" fontSize={12} fontWeight={600} fill="#115e59">
        Példa: 3x² − 12x = 0
      </text>
      <text x={401} y={118} textAnchor="middle" fontSize={12} fill={SLATE}>
        Kiemelés: 3x · (x − 4) = 0
      </text>
      <rect x={300} y={130} width={202} height={32} rx={8} fill="#ffffff" stroke={TEAL} strokeWidth={1.2} />
      <text x={401} y={150} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#115e59">
        x₁ = 0,   x₂ = 4
      </text>
      <text x={401} y={182} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A 0 mindig gyök ennél a típusnál!
      </text>
      <text x={401} y={198} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
        TILOS x-szel osztani (elveszne x = 0)!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. A diszkrimináns 3 esete parabolákkal (D > 0, D = 0, D < 0)
// ─────────────────────────────────────────────────────────────

export function DiscriminantParabolas() {
  const W = 540;
  const H = 220;
  const panels = [
    {
      x: 16,
      title: 'D > 0',
      subtitle: '2 különböző valós gyök',
      color: TEAL,
      bg: TEAL_BG,
      // parabola crossing x-axis at two points (relative to panel center)
      path: 'M 28 70 Q 80 185 132 70',
      roots: [55, 105],
      note: 'A parabola kétszer metszi az x-tengelyt',
    },
    {
      x: 190,
      title: 'D = 0',
      subtitle: '1 valós (kétszeres) gyök',
      color: AMBER,
      bg: AMBER_BG,
      path: 'M 28 50 Q 80 206 132 50',
      roots: [80],
      note: 'A parabola csúcsa érinti az x-tengelyt',
    },
    {
      x: 364,
      title: 'D < 0',
      subtitle: 'Nincs valós gyök',
      color: ROSE,
      bg: ROSE_BG,
      path: 'M 28 48 Q 80 154 132 48',
      roots: [],
      note: 'A parabola nem metszi az x-tengelyt',
    },
  ];

  const axisY = 128;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A diszkrimináns három esete parabolákkal: D nagyobb mint nulla két metszéspont, D egyenlő nulla érintés, D kisebb mint nulla nincs metszéspont"
    >
      <text x={W / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A diszkrimináns (D = b² − 4ac) geometriai jelentése (a &gt; 0 esetén)
      </text>

      {panels.map((p, idx) => (
        <g key={idx} transform={`translate(${p.x}, 32)`}>
          <rect x={0} y={0} width={160} height={176} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
          <rect x={10} y={10} width={140} height={26} rx={7} fill={p.bg} stroke={p.color} strokeWidth={1.2} />
          <text x={80} y={27} textAnchor="middle" fontSize={13} fontWeight={700} fill={p.color}>
            {p.title}
          </text>

          {/* x-tengely */}
          <line x1={14} y1={axisY} x2={146} y2={axisY} stroke={SLATE} strokeWidth={1.4} />
          <polygon points={`150,${axisY} 143,${axisY - 3.5} 143,${axisY + 3.5}`} fill={SLATE} />
          <text x={148} y={axisY + 13} textAnchor="end" fontSize={10.5} fontStyle="italic" fill={MUTED}>
            x
          </text>

          {/* Parabola */}
          <path d={p.path} fill="none" stroke={p.color} strokeWidth={2.6} strokeLinecap="round" />

          {/* Gyökök (metszéspontok) */}
          {p.roots.map((rx, rIdx) => (
            <g key={rIdx}>
              <circle cx={rx} cy={axisY} r={4.5} fill={p.color} stroke="#ffffff" strokeWidth={1.5} />
              <text x={rx} y={axisY + 15} textAnchor="middle" fontSize={10} fontWeight={700} fill={p.color}>
                {p.roots.length === 2 ? (rIdx === 0 ? 'x₁' : 'x₂') : 'x₁ = x₂'}
              </text>
            </g>
          ))}

          {/* Alsó leírás */}
          <text x={80} y={162} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
            {p.subtitle}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Megoldóképlet anatómiája (a, b, c színkóddal és előjelekkel)
// ─────────────────────────────────────────────────────────────

export function QuadraticFormulaAnatomy() {
  const W = 540;
  const H = 220;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A másodfokú egyenlet megoldóképletének anatómiája színkóddal: a, b, c együtthatók és a diszkrimináns"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A megoldóképlet anatómiája: figyeld az előjeleket!
      </text>

      {/* Felső egyenlet sáv */}
      <rect x={125} y={32} width={290} height={34} rx={9} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={270} y={54} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        <tspan fill={INDIGO}>a</tspan>x² + <tspan fill={ROSE}>b</tspan>x + <tspan fill={TEAL}>c</tspan> = 0   (a ≠ 0)
      </text>

      {/* Képlet nagy doboz */}
      <rect x={76} y={84} width={388} height={74} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={118} y={128} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_PURPLE}>
        x₁,₂ =
      </text>

      {/* Törtvonal */}
      <line x1={154} y1={122} x2={444} y2={122} stroke={DARK_PURPLE} strokeWidth={2.2} />

      {/* Számláló */}
      <text x={182} y={113} textAnchor="middle" fontSize={18} fontWeight={700} fill={ROSE}>
        −b
      </text>
      <text x={218} y={113} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_PURPLE}>
        ±
      </text>
      {/* Gyökjel */}
      <path d="M 238 107 L 244 115 L 254 94 L 434 94" fill="none" stroke={AMBER} strokeWidth={2} strokeLinejoin="round" />
      <text x={344} y={113} textAnchor="middle" fontSize={17} fontWeight={700} fill={SLATE}>
        <tspan fill={ROSE}>b</tspan>² − 4·<tspan fill={INDIGO}>a</tspan>·<tspan fill={TEAL}>c</tspan>
      </text>

      {/* Nevező */}
      <text x={299} y={145} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        2 · <tspan fill={INDIGO}>a</tspan>
      </text>

      {/* 3 kiemelő címke alul */}
      <rect x={22} y={172} width={156} height={38} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={100} y={188} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        −b : b ellentettje!
      </text>
      <text x={100} y={203} textAnchor="middle" fontSize={10} fill={SLATE}>
        Ha b = −5, akkor −b = +5
      </text>

      <rect x={192} y={172} width={156} height={38} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={270} y={188} textAnchor="middle" fontSize={11} fontWeight={700} fill="#92400e">
        D = b² − 4ac
      </text>
      <text x={270} y={203} textAnchor="middle" fontSize={10} fill={SLATE}>
        b² mindig ≥ 0 (zárójellel!)
      </text>

      <rect x={362} y={172} width={156} height={38} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={440} y={188} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        2a a nevezőben
      </text>
      <text x={440} y={203} textAnchor="middle" fontSize={10} fill={SLATE}>
        Az egész számlálót osztja!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Gyöktényezős alak: a(x − x₁)(x − x₂) – az a kiemelve!
// ─────────────────────────────────────────────────────────────

export function FactoredFormDiagram() {
  const W = 540;
  const H = 205;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Másodfokú kifejezés gyöktényezős alakja: a szorozva x mínusz x1 szorozva x mínusz x2, az a főegyüttható kiemelésével"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Gyöktényezős alak: az a főegyütthatót NE hagyd le!
      </text>

      {/* Képlet */}
      <rect x={44} y={36} width={452} height={54} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.6} />
      <text x={156} y={69} textAnchor="middle" fontSize={17} fontWeight={700} fill={SLATE}>
        <tspan fill={ROSE}>a</tspan>x² + bx + c
      </text>
      <text x={242} y={69} textAnchor="middle" fontSize={18} fontWeight={700} fill={PURPLE}>
        =
      </text>
      {/* Kiemelt a doboz */}
      <rect x={264} y={47} width={28} height={32} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={278} y={69} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>
        a
      </text>
      <text x={386} y={69} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_INDIGO}>
        · (x − <tspan fill={TEAL}>x₁</tspan>)(x − <tspan fill={TEAL}>x₂</tspan>)
      </text>

      {/* Nyíl az a-ra */}
      <line x1={278} y1={82} x2={278} y2={106} stroke={ROSE} strokeWidth={1.8} />
      <polygon points="278,80 273.5,87 282.5,87" fill={ROSE} />
      <rect x={160} y={108} width={236} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={278} y={124} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Főegyüttható! Ha a ≠ 1, kötelező kiírni!
      </text>

      {/* Konkrét példa */}
      <rect x={44} y={146} width={452} height={46} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={270} y={166} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#115e59">
        Példa: 2x² − 10x + 12 = 0  gyökei: x₁ = 2, x₂ = 3
      </text>
      <text x={270} y={184} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>
        Gyöktényezős alak: <tspan fill={ROSE} fontWeight={800}>2</tspan>·(x − 2)(x − 3)   (és NEM (x − 2)(x − 3)!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Viète-formulák kapcsolati térképe
// ─────────────────────────────────────────────────────────────

export function VieteMap() {
  const W = 540;
  const H = 236;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Viète-formulák kapcsolati térképe: gyökök összege mínusz b per a, gyökök szorzata c per a, és szimmetrikus kifejezések"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Viète-formulák kapcsolati térképe (D ≥ 0 esetén)
      </text>

      {/* Középső forrásdoboz */}
      <rect x={160} y={32} width={220} height={34} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={270} y={54} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        ax² + bx + c = 0  (gyökök: x₁, x₂)
      </text>

      {/* Nyilak balra és jobbra */}
      <line x1={210} y1={66} x2={140} y2={92} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points="136,94 145,94 141,87" fill={PURPLE} />
      <line x1={330} y1={66} x2={400} y2={92} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points="404,94 399,87 395,94" fill={PURPLE} />

      {/* Összeg doboz */}
      <rect x={28} y={96} width={220} height={54} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={138} y={117} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Gyökök összege (mínusz jellel!)
      </text>
      <text x={138} y={139} textAnchor="middle" fontSize={16} fontWeight={800} fill={INDIGO}>
        x₁ + x₂ = −b / a
      </text>

      {/* Szorzat doboz */}
      <rect x={292} y={96} width={220} height={54} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={402} y={117} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#115e59">
        Gyökök szorzata
      </text>
      <text x={402} y={139} textAnchor="middle" fontSize={16} fontWeight={800} fill={TEAL}>
        x₁ · x₂ = c / a
      </text>

      {/* Nyilak az alsó alkalmazás dobozba */}
      <line x1={138} y1={150} x2={200} y2={172} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={402} y1={150} x2={340} y2={172} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 3" />

      {/* Szimmetrikus kifejezések */}
      <rect x={28} y={174} width={484} height={50} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={270} y={194} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e">
        Gyökkeresés nélkül kiszámítható szimmetrikus kifejezések:
      </text>
      <text x={270} y={214} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂     |     1/x₁ + 1/x₂ = (x₁ + x₂) / (x₁x₂)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Megoldóképlet levezetése teljes négyzetté alakítással (EMELT)
// ─────────────────────────────────────────────────────────────

export function CompletingSquareProof() {
  const W = 540;
  const H = 264;
  const steps = [
    { num: '1', label: 'Osztás a-val (a ≠ 0)', eq: 'x² + (b/a)x + c/a = 0', bg: INDIGO_BG, border: INDIGO },
    { num: '2', label: 'Teljes négyzetté alakítás', eq: '(x + b/(2a))² − b²/(4a²) + c/a = 0', bg: LILAC, border: PURPLE },
    { num: '3', label: 'Átrendezés, közös nevező', eq: '(x + b/(2a))² = (b² − 4ac) / (4a²)', bg: AMBER_BG, border: AMBER },
    { num: '4', label: 'Gyökvonás (ha D = b² − 4ac ≥ 0)', eq: 'x + b/(2a) = ± √(b² − 4ac) / (2a)', bg: TEAL_BG, border: TEAL },
    { num: '5', label: 'Megoldóképlet', eq: 'x₁,₂ = (−b ± √(b² − 4ac)) / (2a)', bg: '#f0fdf4', border: '#16a34a' },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A másodfokú megoldóképlet levezetése 5 lépésben teljes négyzetté alakítással"
    >
      <text x={W / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A megoldóképlet levezetése teljes négyzetté alakítással (Emelt szóbeli tétel)
      </text>

      {steps.map((s, i) => {
        const y = 30 + i * 46;
        return (
          <g key={i}>
            <rect x={24} y={y} width={492} height={36} rx={9} fill={s.bg} stroke={s.border} strokeWidth={1.4} />
            <circle cx={44} cy={y + 18} r={11} fill={s.border} />
            <text x={44} y={y + 22} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
              {s.num}
            </text>
            <text x={66} y={y + 22} fontSize={11.5} fontWeight={700} fill={SLATE}>
              {s.label}:
            </text>
            <text x={502} y={y + 22} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
              {s.eq}
            </text>
            {i < steps.length - 1 && (
              <g>
                <line x1={270} y1={y + 36} x2={270} y2={y + 44} stroke={MUTED} strokeWidth={1.6} />
                <polygon points={`270,${y + 46} 266,${y + 41} 274,${y + 41}`} fill={MUTED} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Új ismeretlen bevezetése (bikvadratikus példa) (EMELT)
// ─────────────────────────────────────────────────────────────

export function SubstitutionFlow() {
  const W = 540;
  const H = 200;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Új ismeretlen bevezetése bikvadratikus egyenletnél: x a negyediken mínusz 5x négyzet plusz 4 egyenlő 0"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Új ismeretlen bevezetése: x⁴ − 5x² + 4 = 0
      </text>

      {/* 1. doboz */}
      <rect x={16} y={40} width={146} height={74} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={89} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        1. Helyettesítés
      </text>
      <text x={89} y={82} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        u = x²  (u ≥ 0)
      </text>
      <text x={89} y={102} textAnchor="middle" fontSize={11} fill={SLATE}>
        u² − 5u + 4 = 0
      </text>

      {/* Nyíl 1→2 */}
      <line x1={164} y1={77} x2={192} y2={77} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="196,77 189,73 189,81" fill={SLATE} />

      {/* 2. doboz */}
      <rect x={198} y={40} width={144} height={74} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={270} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        2. Másodfokú u-ra
      </text>
      <text x={270} y={82} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={PURPLE}>
        (u − 1)(u − 4) = 0
      </text>
      <text x={270} y={102} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        u₁ = 1,  u₂ = 4
      </text>

      {/* Nyíl 2→3 */}
      <line x1={344} y1={77} x2={372} y2={77} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="376,77 369,73 369,81" fill={SLATE} />

      {/* 3. doboz */}
      <rect x={378} y={40} width={146} height={74} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={451} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill="#115e59">
        3. Visszahelyettesítés
      </text>
      <text x={451} y={81} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        x² = 1  →  x = ±1
      </text>
      <text x={451} y={100} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        x² = 4  →  x = ±2
      </text>

      {/* Alsó figyelmeztetés */}
      <rect x={44} y={132} width={452} height={52} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={270} y={154} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e">
        Megoldáshalmaz: M = {'{'}−2; −1; 1; 2{'}'} (4 valós gyök)
      </text>
      <text x={270} y={173} textAnchor="middle" fontSize={11} fill={SLATE}>
        Figyelem: ha egy kapott u érték negatív (u &lt; 0), akkor x² = u nem ad valós gyököt!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Paraméteres diszkrimináns- és gyökelőjel-vizsgálat (EMELT)
// ─────────────────────────────────────────────────────────────

export function ParametricAnalysisDiagram() {
  const W = 540;
  const H = 236;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Paraméteres másodfokú egyenlet vizsgálati döntési fája: először a főegyüttható nulla esete, majd diszkrimináns és Viète-előjelek"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Paraméteres egyenlet vizsgálati sorrendje: a(p)·x² + b(p)·x + c(p) = 0
      </text>

      {/* 0. lépés: a(p) = 0 */}
      <rect x={24} y={34} width={492} height={42} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={270} y={52} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        1. KÖTELEZŐ ELLENŐRZÉS: Lehet-e a(p) = 0?
      </text>
      <text x={270} y={68} textAnchor="middle" fontSize={11} fill={SLATE}>
        Ha a(p) = 0, az egyenlet ELSŐFOKÚ lesz (b(p)x + c(p) = 0) → külön vizsgálandó!
      </text>

      {/* 2. lépés: a(p) ≠ 0 -> Diszkrimináns */}
      <rect x={24} y={88} width={236} height={134} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={142} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        2. Gyökök száma (a(p) ≠ 0)
      </text>
      <text x={40} y={132} fontSize={11.5} fontWeight={700} fill={TEAL}>
        • D(p) &gt; 0 : 2 különböző valós gyök
      </text>
      <text x={40} y={156} fontSize={11.5} fontWeight={700} fill={AMBER}>
        • D(p) = 0 : 1 (kétszeres) valós gyök
      </text>
      <text x={40} y={180} fontSize={11.5} fontWeight={700} fill={ROSE}>
        • D(p) &lt; 0 : nincs valós gyök
      </text>
      <text x={142} y={208} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Gyakran p-re nézve másodfokú egyenlőtlenség!
      </text>

      {/* 3. lépés: Gyökök előjele Viète-vel */}
      <rect x={276} y={88} width={240} height={134} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={396} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill="#115e59">
        3. Gyökök előjele (Viète + D ≥ 0)
      </text>
      <text x={290} y={132} fontSize={11} fontWeight={700} fill={SLATE}>
        • Két pozitív: D ≥ 0,  x₁x₂ &gt; 0,  x₁ + x₂ &gt; 0
      </text>
      <text x={290} y={156} fontSize={11} fontWeight={700} fill={SLATE}>
        • Két negatív: D ≥ 0,  x₁x₂ &gt; 0,  x₁ + x₂ &lt; 0
      </text>
      <text x={290} y={180} fontSize={11} fontWeight={700} fill={SLATE}>
        • Ellentétes előjel: x₁x₂ &lt; 0  (itt D &gt; 0 biztos!)
      </text>
      <text x={396} y={208} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Különböző gyököknél D &gt; 0 szigorú kell!
      </text>
    </svg>
  );
}
