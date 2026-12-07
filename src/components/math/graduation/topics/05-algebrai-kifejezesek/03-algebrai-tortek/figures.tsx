/** 5.3 Algebrai törtek – altéma-specifikus SVG-ábrák (0 nyers ^ és _). */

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
// 1. Értelmezési tartomány a számegyenesen (kizárt pontok üres karikával)
// ─────────────────────────────────────────────────────────────

export interface DomainNumberLineProps {
  from?: number;
  to?: number;
  excluded: { value: number; label: string }[];
  title?: string;
}

export function DomainNumberLine({
  from = -5,
  to = 5,
  excluded,
  title = 'Értelmezési tartomány a számegyenesen',
}: DomainNumberLineProps) {
  const W = 520;
  const H = 128;
  const padX = 44;
  const y = 70;
  const span = to - from;
  const toX = (v: number) => padX + ((v - from) / span) * (W - 2 * padX);
  const ticks: number[] = [];
  for (let t = Math.ceil(from); t <= Math.floor(to); t++) ticks.push(t);

  const sortedEx = [...excluded].sort((a, b) => a.value - b.value);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label={`${title}: kizárt értékek ${sortedEx.map((e) => e.label).join(', ')}`}
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Megengedett tartomány (vastag teal vonal) */}
      <line x1={padX - 16} y1={y} x2={W - padX + 16} y2={y} stroke={TEAL} strokeWidth={5} strokeLinecap="round" opacity={0.3} />

      {/* Számegyenes tengely + nyílhegy */}
      <line x1={padX - 18} y1={y} x2={W - padX + 20} y2={y} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${W - padX + 26},${y} ${W - padX + 16},${y - 4.5} ${W - padX + 16},${y + 4.5}`} fill={SLATE} />
      <text x={W - padX + 28} y={y + 4} fontSize={12} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Beosztások */}
      {ticks.map((t) => {
        const tx = toX(t);
        const isEx = sortedEx.some((e) => Math.abs(e.value - t) < 1e-6);
        return (
          <g key={t}>
            <line x1={tx} y1={y - 5} x2={tx} y2={y + 5} stroke={SLATE} strokeWidth={1.4} />
            {!isEx && (
              <text x={tx} y={y + 22} textAnchor="middle" fontSize={11} fill={MUTED}>
                {t < 0 ? `−${Math.abs(t)}` : String(t)}
              </text>
            )}
          </g>
        );
      })}

      {/* Kizárt pontok: üres piros karika + felirat */}
      {sortedEx.map((e, i) => {
        const ex = toX(e.value);
        return (
          <g key={i}>
            <circle cx={ex} cy={y} r={7} fill="#ffffff" stroke={ROSE} strokeWidth={2.6} />
            <rect x={ex - 30} y={y - 36} width={60} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
            <text x={ex} y={y - 21} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
              x ≠ {e.label}
            </text>
            <text x={ex} y={y + 23} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
              {e.label}
            </text>
          </g>
        );
      })}

      {/* Jelmagyarázat */}
      <circle cx={116} cy={112} r={5} fill="#ffffff" stroke={ROSE} strokeWidth={2} />
      <text x={126} y={116} fontSize={11} fill={MUTED}>
        üres karika = kizárt érték (nevező = 0)
      </text>
      <line x1={338} y1={112} x2={364} y2={112} stroke={TEAL} strokeWidth={4.5} strokeLinecap="round" opacity={0.45} />
      <text x={371} y={116} fontSize={11} fill={MUTED}>
        értelmezett
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. „Csak szorzattal egyszerűsítünk, összeggel SOHA!” figyelmeztető kártya
// ─────────────────────────────────────────────────────────────

export function CancelWarningCard() {
  return (
    <svg
      viewBox="0 0 540 190"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Figyelmeztetés: összeg tagjával tilos egyszerűsíteni, csak szorzat közös tényezőjével szabad"
    >
      {/* Bal kártya: TILOS */}
      <rect x={12} y={12} width={246} height={166} rx={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <rect x={26} y={24} width={96} height={22} rx={11} fill={ROSE} />
      <text x={74} y={39} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#ffffff">
        ✗ TILOS!
      </text>
      <text x={135} y={62} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        Összeg / különbség tagjával
      </text>

      {/* Hibás tört: (x + 2) / x */}
      <text x={96} y={95} textAnchor="middle" fontSize={19} fontWeight={700} fill={SLATE}>
        x + 2
      </text>
      <line x1={62} y1={105} x2={130} y2={105} stroke={SLATE} strokeWidth={2} />
      <text x={96} y={128} textAnchor="middle" fontSize={19} fontWeight={700} fill={SLATE}>
        x
      </text>
      {/* Piros áthúzás a két x-en */}
      <line x1={68} y1={97} x2={86} y2={79} stroke={ROSE} strokeWidth={2.4} />
      <line x1={87} y1={131} x2={105} y2={113} stroke={ROSE} strokeWidth={2.4} />

      <text x={154} y={111} textAnchor="middle" fontSize={20} fontWeight={700} fill={ROSE}>
        ≠
      </text>
      <text x={182} y={111} textAnchor="middle" fontSize={20} fontWeight={700} fill={ROSE}>
        2
      </text>

      <text x={135} y={156} textAnchor="middle" fontSize={11} fill={ROSE} fontWeight={600}>
        Próba x = 1: (1 + 2)/1 = 3 ≠ 2
      </text>

      {/* Jobb kártya: HELYES */}
      <rect x={282} y={12} width={246} height={166} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <rect x={296} y={24} width={96} height={22} rx={11} fill={TEAL} />
      <text x={344} y={39} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#ffffff">
        ✓ HELYES!
      </text>
      <text x={405} y={62} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        Szorzat közös tényezőjével
      </text>

      {/* Helyes tört: (2 · x) / x */}
      <text x={366} y={95} textAnchor="middle" fontSize={19} fontWeight={700} fill={SLATE}>
        2 · x
      </text>
      <line x1={332} y1={105} x2={400} y2={105} stroke={SLATE} strokeWidth={2} />
      <text x={366} y={128} textAnchor="middle" fontSize={19} fontWeight={700} fill={SLATE}>
        x
      </text>
      {/* Zöld áthúzás a két x-en */}
      <line x1={374} y1={97} x2={392} y2={79} stroke={TEAL} strokeWidth={2.4} />
      <line x1={357} y1={131} x2={375} y2={113} stroke={TEAL} strokeWidth={2.4} />

      <text x={424} y={111} textAnchor="middle" fontSize={20} fontWeight={700} fill={TEAL}>
        =
      </text>
      <text x={450} y={111} textAnchor="middle" fontSize={20} fontWeight={700} fill={TEAL}>
        2
      </text>

      <text x={405} y={156} textAnchor="middle" fontSize={11} fill={TEAL} fontWeight={600}>
        Kikötés: x ≠ 0 (mindig előre!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Az egyszerűsítés három lépése (1. kikötés → 2. szorzattá alakítás → 3. egyszerűsítés)
// ─────────────────────────────────────────────────────────────

export function SimplifyThreeSteps() {
  const steps = [
    {
      num: '1',
      title: 'Kikötés',
      sub: 'A kiinduló nevező ≠ 0',
      top: 'x² − 3x ≠ 0',
      bottom: 'x ≠ 0  és  x ≠ 3',
      bg: ROSE_BG,
      stroke: ROSE,
      badge: ROSE,
    },
    {
      num: '2',
      title: 'Szorzattá alakítás',
      sub: 'Kiemelés / azonosság',
      top: '(x − 3)(x + 3)',
      bottom: 'x · (x − 3)',
      isFrac: true,
      bg: INDIGO_BG,
      stroke: INDIGO,
      badge: INDIGO,
    },
    {
      num: '3',
      title: 'Egyszerűsítés',
      sub: 'Közös tényező elhagyása',
      top: 'x + 3',
      bottom: 'x',
      isFrac: true,
      bg: TEAL_BG,
      stroke: TEAL,
      badge: TEAL,
    },
  ];

  return (
    <svg
      viewBox="0 0 560 198"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Az egyszerűsítés 3 lépése az (x² − 9) / (x² − 3x) példán: 1. kikötés, 2. szorzattá alakítás, 3. egyszerűsítés"
    >
      {/* Kiinduló kifejezés felül */}
      <rect x={175} y={6} width={210} height={36} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={280} y={29} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        Példa:  (x² − 9) / (x² − 3x)
      </text>

      {steps.map((s, i) => {
        const x = 14 + i * 184;
        return (
          <g key={s.num}>
            <rect x={x} y={56} width={164} height={132} rx={12} fill={s.bg} stroke={s.stroke} strokeWidth={1.6} />
            <circle cx={x + 22} cy={76} r={11} fill={s.badge} />
            <text x={x + 22} y={80} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">
              {s.num}
            </text>
            <text x={x + 40} y={80} fontSize={12.5} fontWeight={700} fill={SLATE}>
              {s.title}
            </text>
            <text x={x + 82} y={100} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {s.sub}
            </text>

            {s.isFrac ? (
              <g>
                <text x={x + 82} y={132} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
                  {s.top}
                </text>
                <line x1={x + 26} y1={141} x2={x + 138} y2={141} stroke={SLATE} strokeWidth={1.8} />
                <text x={x + 82} y={161} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
                  {s.bottom}
                </text>
              </g>
            ) : (
              <g>
                <text x={x + 82} y={136} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
                  {s.top}
                </text>
                <text x={x + 82} y={162} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ROSE}>
                  {s.bottom}
                </text>
              </g>
            )}

            {/* Nyíl a következő lépéshez */}
            {i < 2 && (
              <g>
                <line x1={x + 166} y1={122} x2={x + 178} y2={122} stroke={SLATE} strokeWidth={2} />
                <polygon points={`${x + 183},122 ${x + 176},117 ${x + 176},127`} fill={SLATE} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Ellentett tényezők trükkje: (a − b) / (b − a) = −1
// ─────────────────────────────────────────────────────────────

export function OppositeFactorsTrick() {
  return (
    <svg
      viewBox="0 0 540 165"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Ellentett tényezők trükkje: (a − b) / (b − a) = −(b − a) / (b − a) = −1, kikötés: a ≠ b"
    >
      <rect x={10} y={10} width={520} height={145} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />

      <text x={270} y={32} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Ellentett tényezők trükkje (kikötés: a ≠ b)
      </text>

      {/* 1. tört: (a − b) / (b − a) */}
      <text x={85} y={76} textAnchor="middle" fontSize={18} fontWeight={700} fill={PURPLE}>
        a − b
      </text>
      <line x1={48} y1={85} x2={122} y2={85} stroke={SLATE} strokeWidth={2} />
      <text x={85} y={107} textAnchor="middle" fontSize={18} fontWeight={700} fill={INDIGO}>
        b − a
      </text>

      <text x={150} y={91} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* 2. tört: −(b − a) / (b − a) */}
      <text x={246} y={76} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        <tspan fill={ROSE}>−1 · </tspan>
        <tspan fill={INDIGO}>(b − a)</tspan>
      </text>
      <line x1={182} y1={85} x2={310} y2={85} stroke={SLATE} strokeWidth={2} />
      <text x={246} y={107} textAnchor="middle" fontSize={18} fontWeight={700} fill={INDIGO}>
        b − a
      </text>
      {/* Áthúzás a (b − a) tényezőkön */}
      <line x1={234} y1={79} x2={292} y2={62} stroke={TEAL} strokeWidth={2.2} />
      <line x1={218} y1={110} x2={274} y2={93} stroke={TEAL} strokeWidth={2.2} />

      <text x={338} y={91} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* Eredmény doboz: −1 */}
      <rect x={364} y={64} width={58} height={44} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={2} />
      <text x={393} y={93} textAnchor="middle" fontSize={22} fontWeight={800} fill={ROSE}>
        −1
      </text>

      {/* Számpróba jobb oldalon */}
      <rect x={436} y={54} width={84} height={64} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={478} y={72} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        Próba:
      </text>
      <text x={478} y={88} textAnchor="middle" fontSize={11} fill={SLATE}>
        (5 − 2)/(2 − 5)
      </text>
      <text x={478} y={105} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        = 3/(−3) = −1
      </text>

      {/* Alsó összefoglaló sor */}
      <text x={270} y={140} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Mert (a − b) = −(b − a). Ugyanígy: (3 − x) / (x − 3) = −1, ha x ≠ 3.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Közös nevező (LKKT) megtalálása tényezőkre bontással
// ─────────────────────────────────────────────────────────────

export function CommonDenominatorLcm() {
  return (
    <svg
      viewBox="0 0 540 206"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Közös nevező megtalálása: x² − 4 és x² − 2x tényezőkre bontása, közös tényező egyszer, egyediek mellé"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Közös nevező (LKKT) tényezőkre bontással
      </text>

      {/* 1. nevező */}
      <rect x={16} y={36} width={236} height={58} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={134} y={55} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        1. nevező: x² − 4
      </text>
      <rect x={44} y={64} width={80} height={22} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={84} y={79} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        (x − 2)
      </text>
      <text x={134} y={79} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        ·
      </text>
      <rect x={144} y={64} width={80} height={22} rx={6} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={184} y={79} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        (x + 2)
      </text>

      {/* 2. nevező */}
      <rect x={288} y={36} width={236} height={58} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={406} y={55} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        2. nevező: x² − 2x
      </text>
      <rect x={324} y={64} width={52} height={22} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
      <text x={350} y={79} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        x
      </text>
      <text x={388} y={79} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        ·
      </text>
      <rect x={400} y={64} width={80} height={22} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={440} y={79} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        (x − 2)
      </text>

      {/* Összekötő nyilak lefelé */}
      <line x1={134} y1={94} x2={220} y2={122} stroke={SLATE} strokeWidth={1.6} />
      <line x1={406} y1={94} x2={320} y2={122} stroke={SLATE} strokeWidth={1.6} />

      {/* Közös nevező doboz */}
      <rect x={96} y={122} width={348} height={50} rx={10} fill="#f8fafc" stroke={SLATE} strokeWidth={1.8} />
      <text x={270} y={139} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        Közös nevező = közös tényező EGYSZER · az összes többi tényező
      </text>

      <rect x={144} y={145} width={44} height={21} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={166} y={160} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        x
      </text>
      <text x={198} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        ·
      </text>
      <rect x={208} y={145} width={76} height={21} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={246} y={160} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        (x − 2)
      </text>
      <text x={294} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        ·
      </text>
      <rect x={304} y={145} width={76} height={21} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={342} y={160} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        (x + 2)
      </text>

      {/* Bővítőtényezők alul */}
      <text x={142} y={194} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PURPLE}>
        1. tört bővítője: · x
      </text>
      <text x={398} y={194} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={INDIGO}>
        2. tört bővítője: · (x + 2)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Törtek kivonásánál a törtvonal előtti mínusz veszélye
// ─────────────────────────────────────────────────────────────

export function MinusBeforeFractionTrap() {
  return (
    <svg
      viewBox="0 0 540 175"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Törtek kivonása: a törtvonal láthatatlan zárójelként működik, ezért a mínuszjel a számláló minden tagjának előjelét megváltoztatja"
    >
      <rect x={10} y={10} width={520} height={155} rx={12} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={270} y={32} textAnchor="middle" fontSize={13} fontWeight={700} fill={AMBER}>
        A törtvonal = láthatatlan zárójel!
      </text>

      {/* Kiindulás */}
      <text x={58} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        3x + 1
      </text>
      <line x1={26} y1={85} x2={90} y2={85} stroke={SLATE} strokeWidth={1.8} />
      <text x={58} y={104} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        x + 2
      </text>

      <text x={106} y={91} textAnchor="middle" fontSize={20} fontWeight={800} fill={ROSE}>
        −
      </text>

      <text x={152} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        x − 4
      </text>
      <line x1={122} y1={85} x2={182} y2={85} stroke={SLATE} strokeWidth={1.8} />
      <text x={152} y={104} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        x + 2
      </text>

      <text x={204} y={91} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* Zárójeles köztes lépés */}
      <text x={306} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        <tspan>(3x + 1) </tspan>
        <tspan fill={ROSE}>− (</tspan>
        <tspan>x − 4</tspan>
        <tspan fill={ROSE}>)</tspan>
      </text>
      <line x1={226} y1={85} x2={386} y2={85} stroke={SLATE} strokeWidth={1.8} />
      <text x={306} y={104} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        x + 2
      </text>

      <text x={408} y={91} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* Végeredmény */}
      <text x={472} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={TEAL}>
        2x + 5
      </text>
      <line x1={432} y1={85} x2={512} y2={85} stroke={TEAL} strokeWidth={1.8} />
      <text x={472} y={104} textAnchor="middle" fontSize={16} fontWeight={700} fill={TEAL}>
        x + 2
      </text>

      {/* Magyarázó sáv alul */}
      <rect x={28} y={122} width={484} height={30} rx={7} fill="#ffffff" stroke={ROSE} strokeWidth={1.2} />
      <text x={270} y={141} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        <tspan fill={ROSE} fontWeight={700}>Figyelj: </tspan>
        <tspan>−(x − 4) = −x </tspan>
        <tspan fill={TEAL} fontWeight={700}>+ 4</tspan>
        <tspan>, tehát 1 + 4 = 5 (nem 1 − 4 = −3)!</tspan>
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Osztás = szorzás a reciprokkal + extra kikötés
// ─────────────────────────────────────────────────────────────

export function DivisionReciprocalDomain() {
  return (
    <svg
      viewBox="0 0 540 190"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Algebrai törtek osztása: A/B : C/D = A/B · D/C, három kikötéssel: B ≠ 0, D ≠ 0 és C ≠ 0"
    >
      <rect x={10} y={10} width={520} height={170} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />

      <text x={270} y={32} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Osztás = szorzás a reciprokkal (HÁROM kikötés!)
      </text>

      {/* Bal oldal: A/B : C/D */}
      <text x={82} y={76} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        A
      </text>
      <line x1={62} y1={85} x2={102} y2={85} stroke={SLATE} strokeWidth={2} />
      <text x={82} y={108} textAnchor="middle" fontSize={20} fontWeight={700} fill={ROSE}>
        B
      </text>

      <text x={126} y={92} textAnchor="middle" fontSize={22} fontWeight={700} fill={PURPLE}>
        :
      </text>

      <text x={170} y={76} textAnchor="middle" fontSize={20} fontWeight={700} fill={AMBER}>
        C
      </text>
      <line x1={150} y1={85} x2={190} y2={85} stroke={SLATE} strokeWidth={2} />
      <text x={170} y={108} textAnchor="middle" fontSize={20} fontWeight={700} fill={ROSE}>
        D
      </text>

      {/* Nyíl */}
      <line x1={214} y1={85} x2={264} y2={85} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="272,85 262,80 262,90" fill={PURPLE} />
      <text x={241} y={75} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        reciprok
      </text>

      {/* Jobb oldal: A/B · D/C */}
      <text x={312} y={76} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        A
      </text>
      <line x1={292} y1={85} x2={332} y2={85} stroke={SLATE} strokeWidth={2} />
      <text x={312} y={108} textAnchor="middle" fontSize={20} fontWeight={700} fill={ROSE}>
        B
      </text>

      <text x={356} y={92} textAnchor="middle" fontSize={22} fontWeight={700} fill={TEAL}>
        ·
      </text>

      <text x={400} y={76} textAnchor="middle" fontSize={20} fontWeight={700} fill={ROSE}>
        D
      </text>
      <line x1={380} y1={85} x2={420} y2={85} stroke={SLATE} strokeWidth={2} />
      <text x={400} y={108} textAnchor="middle" fontSize={20} fontWeight={700} fill={AMBER}>
        C
      </text>

      {/* Három kikötés jelvény */}
      <rect x={30} y={130} width={144} height={34} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={102} y={151} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        1. B ≠ 0 (1. nevező)
      </text>

      <rect x={192} y={130} width={144} height={34} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={264} y={151} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        2. D ≠ 0 (2. nevező)
      </text>

      <rect x={354} y={130} width={160} height={34} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={434} y={151} textAnchor="middle" fontSize={12} fontWeight={700} fill={AMBER}>
        3. C ≠ 0 (osztó számláló!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Emeletes tört felbontása kétféleképpen
// ─────────────────────────────────────────────────────────────

export function CompoundFractionMethods() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Emeletes tört kétféle felbontása: A módszer közös nevező + osztás, B módszer bővítés a belső nevezők LKKT-jával"
    >
      {/* Kiinduló emeletes tört középen felül */}
      <rect x={170} y={8} width={220} height={58} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={280} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Példa: (1 + 1/x) / (1 − 1/x²)
      </text>
      <text x={280} y={48} textAnchor="middle" fontSize={11} fill={MUTED}>
        Kikötés: x ≠ 0, x ≠ 1, x ≠ −1
      </text>

      {/* Két ág nyíl */}
      <line x1={220} y1={66} x2={145} y2={88} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={340} y1={66} x2={415} y2={88} stroke={TEAL} strokeWidth={1.8} />

      {/* A módszer: Osztássá írás */}
      <rect x={14} y={88} width={256} height={122} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={142} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        A) Közös nevező → Osztás
      </text>
      <text x={142} y={130} textAnchor="middle" fontSize={12} fill={SLATE}>
        1. Felül és alul külön közös nevező:
      </text>
      <text x={142} y={150} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        (x + 1)/x  :  (x² − 1)/x²
      </text>
      <text x={142} y={172} textAnchor="middle" fontSize={12} fill={SLATE}>
        2. Reciprokkal szorzás, egyszerűsítés:
      </text>
      <text x={142} y={194} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={DARK_INDIGO}>
        = x / (x − 1)
      </text>

      {/* B módszer: Bővítés a belső nevezők LKKT-jával */}
      <rect x={290} y={88} width={256} height={122} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={418} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        B) Bővítés a belső LKKT-val (· x²)
      </text>
      <text x={418} y={130} textAnchor="middle" fontSize={12} fill={SLATE}>
        1. Számlálót és nevezőt is · x²:
      </text>
      <text x={418} y={150} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        (x² + x) / (x² − 1)
      </text>
      <text x={418} y={172} textAnchor="middle" fontSize={12} fill={SLATE}>
        2. Szorzattá alakítás: x(x + 1) / (x − 1)(x + 1)
      </text>
      <text x={418} y={194} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={TEAL}>
        = x / (x − 1)
      </text>
    </svg>
  );
}
