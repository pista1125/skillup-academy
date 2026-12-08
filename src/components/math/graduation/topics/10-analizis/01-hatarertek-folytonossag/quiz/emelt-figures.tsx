/** 10.1 Függvény határértéke, folytonosság – megoldást nem eláruló kvízábrák (emelt szint). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const GRID = '#e2e8f0';

/** 1. Grafikonos határérték-feladat: lyuk és eltolt pont leolvasása (az ábra a feladat része). */
export function QuizLimitHolePlot({
  x0Label,
  holeYLabel,
  dotYLabel,
  askText,
}: {
  x0Label: string;
  holeYLabel: string;
  dotYLabel: string;
  askText: string;
}) {
  const toX = (x: number) => 58 + x * 56;
  const toY = (y: number) => 176 - y * 30;

  return (
    <svg
      viewBox="0 0 360 205"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Függvénygrafikon lyukkal az x = ${x0Label} helyen`}
    >
      {[1, 2, 3, 4].map((k) => (
        <g key={k} stroke={GRID} strokeWidth={1}>
          <line x1={toX(k)} y1={22} x2={toX(k)} y2={184} />
          <line x1={34} y1={toY(k)} x2={326} y2={toY(k)} />
        </g>
      ))}
      <line x1={34} y1={toY(0)} x2={332} y2={toY(0)} stroke={SLATE} strokeWidth={1.5} />
      <line x1={toX(0)} y1={188} x2={toX(0)} y2={18} stroke={SLATE} strokeWidth={1.5} />
      <text x={338} y={toY(0) + 4} fontSize={12} fill={SLATE} fontStyle="italic">x</text>
      <text x={toX(0) - 14} y={24} fontSize={12} fill={SLATE} fontStyle="italic">y</text>

      <line x1={toX(2.5)} y1={toY(0)} x2={toX(2.5)} y2={toY(3.2)} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={toX(0)} y1={toY(3.2)} x2={toX(2.5)} y2={toY(3.2)} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={toX(0)} y1={toY(1.2)} x2={toX(2.5)} y2={toY(1.2)} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 3" />

      <path d={`M ${toX(0.3)} ${toY(1.6)} Q ${toX(1.4)} ${toY(2.7)} ${toX(2.38)} ${toY(3.16)}`} fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
      <path d={`M ${toX(2.62)} ${toY(3.24)} Q ${toX(3.5)} ${toY(3.6)} ${toX(4.4)} ${toY(4.2)}`} fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />

      <circle cx={toX(2.5)} cy={toY(3.2)} r={5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.4} />
      <circle cx={toX(2.5)} cy={toY(1.2)} r={4.5} fill={ROSE} />

      <text x={toX(2.5)} y={toY(0) + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>{x0Label}</text>
      <text x={toX(0) - 8} y={toY(3.2) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={PURPLE}>{holeYLabel}</text>
      <text x={toX(0) - 8} y={toY(1.2) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>{dotYLabel}</text>

      <rect x={212} y={136} width={132} height={26} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1} />
      <text x={278} y={153} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>{askText}</text>
    </svg>
  );
}

/** 2. Ugrásos / kétágú grafikon féloldali határértékhez (nem árulja el a választ). */
export function QuizJumpGraph({
  x0Label,
  leftYLabel,
  rightYLabel,
  askText,
}: {
  x0Label: string;
  leftYLabel: string;
  rightYLabel: string;
  askText: string;
}) {
  const toX = (x: number) => 58 + x * 56;
  const toY = (y: number) => 176 - y * 30;

  return (
    <svg
      viewBox="0 0 360 205"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Kétágú függvénygrafikon ugrással az x = ${x0Label} helyen`}
    >
      {[1, 2, 3, 4].map((k) => (
        <g key={k} stroke={GRID} strokeWidth={1}>
          <line x1={toX(k)} y1={22} x2={toX(k)} y2={184} />
          <line x1={34} y1={toY(k)} x2={326} y2={toY(k)} />
        </g>
      ))}
      <line x1={34} y1={toY(0)} x2={332} y2={toY(0)} stroke={SLATE} strokeWidth={1.5} />
      <line x1={toX(0)} y1={188} x2={toX(0)} y2={18} stroke={SLATE} strokeWidth={1.5} />
      <text x={338} y={toY(0) + 4} fontSize={12} fill={SLATE} fontStyle="italic">x</text>
      <text x={toX(0) - 14} y={24} fontSize={12} fill={SLATE} fontStyle="italic">y</text>

      <line x1={toX(2)} y1={toY(0)} x2={toX(2)} y2={toY(3.5)} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={toX(0)} y1={toY(1.5)} x2={toX(2)} y2={toY(1.5)} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={toX(0)} y1={toY(3.5)} x2={toX(2)} y2={toY(3.5)} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 3" />

      <line x1={toX(0.2)} y1={toY(0.8)} x2={toX(2)} y2={toY(1.5)} stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={toX(2)} cy={toY(1.5)} r={4.5} fill={TEAL} />

      <line x1={toX(2.08)} y1={toY(3.5)} x2={toX(4.4)} y2={toY(2.8)} stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={toX(2)} cy={toY(3.5)} r={4.8} fill="#ffffff" stroke={ROSE} strokeWidth={2.3} />

      <text x={toX(2)} y={toY(0) + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>{x0Label}</text>
      <text x={toX(0) - 8} y={toY(1.5) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={TEAL}>{leftYLabel}</text>
      <text x={toX(0) - 8} y={toY(3.5) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>{rightYLabel}</text>

      <rect x={200} y={136} width={144} height={26} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={272} y={153} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>{askText}</text>
    </svg>
  );
}

/** 3. Aszimptota-vázlat kérdőjelekkel (nem árulja el az egyenleteket). */
export function QuizAsymptoteSketch({
  vLabel = 'x = ?',
  hLabel = 'y = ?',
}: {
  vLabel?: string;
  hLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 340 185"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Sematikus törtfüggvény-grafikon függőleges és vízszintes aszimptotával"
    >
      <line x1={24} y1={115} x2={316} y2={115} stroke={SLATE} strokeWidth={1.4} />
      <line x1={90} y1={172} x2={90} y2={16} stroke={SLATE} strokeWidth={1.4} />
      <text x={322} y={119} fontSize={12} fill={SLATE} fontStyle="italic">x</text>
      <text x={76} y={22} fontSize={12} fill={SLATE} fontStyle="italic">y</text>

      {/* Aszimptoták */}
      <line x1={185} y1={16} x2={185} y2={172} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 4" />
      <line x1={24} y1={68} x2={316} y2={68} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 4" />

      {/* Hiperbola ágak */}
      <path d="M 32 76 Q 162 80 176 168" fill="none" stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M 194 20 Q 208 60 310 62" fill="none" stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />

      <rect x={194} y={138} width={68} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={228} y={153} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>{vLabel}</text>

      <rect x={24} y={40} width={62} height={22} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1} />
      <text x={55} y={55} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>{hLabel}</text>
    </svg>
  );
}

/** 4. Darabonként definiált függvény számegyenes-sémája (csatlakozási pontban ?). */
export function QuizPiecewiseDiagram({
  x0Label,
  leftFormula,
  rightFormula,
}: {
  x0Label: string;
  leftFormula: string;
  rightFormula: string;
}) {
  return (
    <svg
      viewBox="0 0 380 105"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Darabonként definiált függvény képletei az x = ${x0Label} csatlakozási pont két oldalán`}
    >
      <line x1={24} y1={64} x2={356} y2={64} stroke={SLATE} strokeWidth={2} />
      <polygon points="360,64 352,60 352,68" fill={SLATE} />

      <rect x={24} y={14} width={144} height={36} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={96} y={29} textAnchor="middle" fontSize={10} fontWeight={600} fill={TEAL}>x &lt; {x0Label}</text>
      <text x={96} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>{leftFormula}</text>

      <rect x={212} y={14} width={144} height={36} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={284} y={29} textAnchor="middle" fontSize={10} fontWeight={600} fill={PURPLE}>x &gt; {x0Label}</text>
      <text x={284} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>{rightFormula}</text>

      <circle cx={190} cy={64} r={11} fill="#ffffff" stroke={ROSE} strokeWidth={2} />
      <text x={190} y={68} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>?</text>
      <text x={190} y={92} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>x₀ = {x0Label}</text>
    </svg>
  );
}

/** 5. Bolzano-tétel séma: f(a) és f(b) ellentétes előjelű, közte kérdőjeles görbe. */
export function QuizBolzanoChart({
  aLabel,
  bLabel,
  faSign = 'f(a) < 0',
  fbSign = 'f(b) > 0',
}: {
  aLabel: string;
  bLabel: string;
  faSign?: string;
  fbSign?: string;
}) {
  return (
    <svg
      viewBox="0 0 340 155"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Bolzano-tétel séma az [${aLabel}; ${bLabel}] intervallumon`}
    >
      <line x1={28} y1={82} x2={316} y2={82} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="320,82 312,78 312,86" fill={SLATE} />
      <text x={324} y={86} fontSize={12} fill={SLATE} fontStyle="italic">x</text>

      <line x1={88} y1={82} x2={88} y2={126} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={252} y1={82} x2={252} y2={34} stroke={TEAL} strokeWidth={1.3} strokeDasharray="3 3" />

      <path d="M 88 126 C 142 122, 194 42, 252 34" fill="none" stroke={INDIGO} strokeWidth={2.2} strokeDasharray="5 4" />

      <circle cx={88} cy={126} r={5} fill={ROSE} />
      <circle cx={252} cy={34} r={5} fill={TEAL} />
      <circle cx={170} cy={82} r={9} fill="#ffffff" stroke={AMBER} strokeWidth={2} />
      <text x={170} y={86} textAnchor="middle" fontSize={11} fontWeight={800} fill={AMBER}>?</text>

      <text x={88} y={73} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>{aLabel}</text>
      <text x={252} y={98} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>{bLabel}</text>
      <text x={88} y={145} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>{faSign}</text>
      <text x={252} y={24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>{fbSign}</text>
    </svg>
  );
}
