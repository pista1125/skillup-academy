/** 6.7 Logaritmusos egyenletek – emelt szintű kvíz ábrák (megoldást nem eláruló, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const INDIGO_BG = '#e0e7ff';
const LILAC = '#ede9fe';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';
const DARK_PURPLE = '#4c1d95';

/** 1. Monotonitás-vázlat logaritmusos egyenlőtlenséghez (nem árulja el az intervallumot) */
export function QuizLogInequalityGraph({
  decreasing = true,
  curveLabel = 'y = log₁/₂ x',
  levelLabel = 'c',
}: {
  decreasing?: boolean;
  curveLabel?: string;
  levelLabel?: string;
}) {
  const color = decreasing ? ROSE : TEAL;
  return (
    <svg
      viewBox="0 0 360 175"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`A ${curveLabel} függvény monotonitása (${decreasing ? 'szigorúan csökkenő' : 'szigorúan növekvő'}) az y = ${levelLabel} szintvonallal`}
    >
      <rect x={6} y={6} width={348} height={163} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={54} y1={152} x2={54} y2={22} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="54,18 50,26 58,26" fill={SLATE} />
      <line x1={32} y1={96} x2={330} y2={96} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="335,96 327,92 327,100" fill={SLATE} />
      <text x={44} y={28} fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={332} y={110} textAnchor="end" fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {decreasing ? (
        <path d="M 64 34 Q 84 96 142 118 T 318 144" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      ) : (
        <path d="M 64 148 Q 84 86 142 64 T 318 38" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      )}
      <text x={315} y={decreasing ? 132 : 30} textAnchor="end" fontSize={11} fontWeight={700} fill={color}>
        {curveLabel}
      </text>

      {/* Vízszintes szintvonal */}
      <line x1={54} y1={decreasing ? 124 : 60} x2={200} y2={decreasing ? 124 : 60} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
      <circle cx={200} cy={decreasing ? 124 : 60} r={4.5} fill={INDIGO} />
      <text x={46} y={decreasing ? 128 : 64} textAnchor="end" fontSize={11} fontWeight={700} fill={INDIGO}>
        {levelLabel}
      </text>

      <rect x={182} y={102} width={36} height={18} rx={4} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.1} />
      <text x={200} y={115} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        x = ?
      </text>
    </svg>
  );
}

/** 2. Két kikötés metszete kérdőjellel */
export function QuizDomainTrapLine({
  cond1 = 'x > 0',
  cond2 = 'x − 3 > 0',
}: {
  cond1?: string;
  cond2?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 120"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Két értelmezési tartomány kikötés metszete: ${cond1} és ${cond2}`}
    >
      <rect x={6} y={6} width={348} height={108} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <rect x={22} y={20} width={145} height={32} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={94} y={40} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        1. {cond1}
      </text>

      <text x={180} y={41} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        ∩
      </text>

      <rect x={193} y={20} width={145} height={32} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={265} y={40} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        2. {cond2}
      </text>

      <rect x={75} y={68} width={210} height={32} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.3} />
      <text x={180} y={88} textAnchor="middle" fontSize={12} fontWeight={800} fill="#92400e">
        Közös ÉT = ?   (hamis gyök szűrése!)
      </text>
    </svg>
  );
}

/** 3. Új ismeretlen bevezetése folyamatábra */
export function QuizSubstitutionFlow({
  sub = 'u = log₂ x',
  note = 'u ∈ ℝ (negatív u is érvényes!)',
}: {
  sub?: string;
  note?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 115"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Új ismeretlen bevezetése: ${sub}, majd másodfokú egyenlet megoldása u-ra és visszaírás x-re`}
    >
      <rect x={6} y={6} width={348} height={103} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <rect x={18} y={20} width={96} height={46} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={66} y={47} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
        {sub}
      </text>

      <text x={127} y={48} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        →
      </text>

      <rect x={140} y={20} width={92} height={46} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={186} y={47} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_PURPLE}>
        u₁, u₂ = ?
      </text>

      <text x={245} y={48} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        →
      </text>

      <rect x={258} y={20} width={84} height={46} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.3} />
      <text x={300} y={47} textAnchor="middle" fontSize={12} fontWeight={800} fill="#115e59">
        x₁, x₂ = ?
      </text>

      <text x={180} y={92} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        {note}
      </text>
    </svg>
  );
}

/** 4. Alapváltás séma */
export function QuizBaseChangeBox({
  expr = 'log₂ x + log₄ x = k',
  targetBase = 'Közös alap: 2',
}: {
  expr?: string;
  targetBase?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 112"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Alapváltásos egyenlet: ${expr}, ${targetBase}`}
    >
      <rect x={6} y={6} width={348} height={100} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <rect x={24} y={20} width={186} height={44} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={117} y={47} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {expr}
      </text>

      <text x={226} y={47} textAnchor="middle" fontSize={18} fontWeight={800} fill={PURPLE}>
        ⇒
      </text>

      <rect x={244} y={20} width={92} height={44} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.3} />
      <text x={290} y={47} textAnchor="middle" fontSize={13} fontWeight={800} fill="#92400e">
        x = ?
      </text>

      <text x={180} y={89} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        {targetBase}   (logₐᵏ x = (1/k) · logₐ x)
      </text>
    </svg>
  );
}
