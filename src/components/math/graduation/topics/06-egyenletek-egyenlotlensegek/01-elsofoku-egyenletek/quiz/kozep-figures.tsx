/** 6.1 Elsőfokú egyenletek – középszintű kvízábrák (megoldást nem eláruló SVG-k, 0 nyers ^ és _). */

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
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

// 1. Mérleg-ábra egyenlethez (x = ?)
export function QuizBalancePrompt({ left, right }: { left: string; right: string }) {
  return (
    <svg
      viewBox="0 0 360 128"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Egyensúlyban lévő mérleg: bal oldalon ${left}, jobb oldalon ${right}`}
    >
      <polygon points="168,112 192,112 180,82" fill={INDIGO} />
      <line x1={52} y1={82} x2={308} y2={82} stroke={SLATE} strokeWidth={3} strokeLinecap="round" />
      <circle cx={180} cy={82} r={4.5} fill={DARK_INDIGO} />
      <text x={180} y={107} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        =
      </text>

      {/* Bal serpenyő */}
      <line x1={76} y1={82} x2={76} y2={62} stroke={MUTED} strokeWidth={1.6} />
      <path d="M 30 62 Q 76 74 122 62 Z" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <rect x={34} y={24} width={84} height={30} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={76} y={44} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        {left}
      </text>

      {/* Jobb serpenyő */}
      <line x1={284} y1={82} x2={284} y2={62} stroke={MUTED} strokeWidth={1.6} />
      <path d="M 238 62 Q 284 74 330 62 Z" fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <rect x={242} y={24} width={84} height={30} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={284} y={44} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TEAL}>
        {right}
      </text>

      <text x={180} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Egyensúlyban van: x = ?
      </text>
    </svg>
  );
}

// 2. Számegyenes intervallummal (jelölés felismeréséhez)
export function QuizIntervalPrompt({
  from = -5,
  to = 5,
  left,
  right,
  leftClosed = false,
  rightClosed = false,
}: {
  from?: number;
  to?: number;
  left?: number;
  right?: number;
  leftClosed?: boolean;
  rightClosed?: boolean;
}) {
  const W = 400;
  const H = 82;
  const padX = 36;
  const y = 40;
  const toX = (v: number) => padX + ((v - from) / (to - from)) * (W - 2 * padX);
  const ticks: number[] = [];
  for (let t = Math.ceil(from); t <= Math.floor(to); t++) ticks.push(t);

  const xL = left !== undefined ? toX(left) : padX - 14;
  const xR = right !== undefined ? toX(right) : W - padX + 14;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Számegyenes kijelölt intervallummal"
    >
      <line x1={padX - 16} y1={y} x2={W - padX + 18} y2={y} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - padX + 24},${y} ${W - padX + 15},${y - 4} ${W - padX + 15},${y + 4}`} fill={SLATE} />
      {ticks.map((t) => {
        const tx = toX(t);
        return (
          <g key={t}>
            <line x1={tx} y1={y - 4} x2={tx} y2={y + 4} stroke={SLATE} strokeWidth={1.2} />
            <text x={tx} y={y + 20} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {t < 0 ? `−${Math.abs(t)}` : String(t)}
            </text>
          </g>
        );
      })}
      <line x1={xL} y1={y} x2={xR} y2={y} stroke={PURPLE} strokeWidth={5.5} strokeLinecap="round" opacity={0.85} />
      {left !== undefined && (
        <circle cx={xL} cy={y} r={6} fill={leftClosed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.5} />
      )}
      {right !== undefined && (
        <circle cx={xR} cy={y} r={6} fill={rightClosed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.5} />
      )}
    </svg>
  );
}

// 3. Mozgásos séma (t = ?)
export function QuizMotionPrompt({ dist, v1, v2 }: { dist: string; v1: string; v2: string }) {
  return (
    <svg
      viewBox="0 0 400 120"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Szemben induló járművek ${dist} távolságról, ${v1} és ${v2} sebességgel`}
    >
      <line x1={38} y1={24} x2={362} y2={24} stroke={SLATE} strokeWidth={1.4} />
      <line x1={38} y1={19} x2={38} y2={29} stroke={SLATE} strokeWidth={1.4} />
      <line x1={362} y1={19} x2={362} y2={29} stroke={SLATE} strokeWidth={1.4} />
      <rect x={156} y={13} width={88} height={21} rx={6} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={200} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {dist}
      </text>

      <line x1={38} y1={78} x2={362} y2={78} stroke={GRID} strokeWidth={5} strokeLinecap="round" />
      <circle cx={38} cy={78} r={6} fill={INDIGO} />
      <circle cx={362} cy={78} r={6} fill={TEAL} />
      <circle cx={210} cy={78} r={6} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={210} y={102} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Találkozás: t = ?
      </text>

      <line x1={54} y1={58} x2={122} y2={58} stroke={INDIGO} strokeWidth={2.2} />
      <polygon points="128,58 119,53 119,63" fill={INDIGO} />
      <text x={90} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        {v1}
      </text>

      <line x1={346} y1={58} x2={278} y2={58} stroke={TEAL} strokeWidth={2.2} />
      <polygon points="272,58 281,53 281,63" fill={TEAL} />
      <text x={310} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        {v2}
      </text>
    </svg>
  );
}

// 4. Keveréses séma (ismeretlen = ?)
export function QuizMixturePrompt({
  m1,
  c1,
  m2,
  c2,
  mRes,
  cRes,
}: {
  m1: string;
  c1: string;
  m2: string;
  c2: string;
  mRes: string;
  cRes: string;
}) {
  const box = (x: number, m: string, c: string, bg: string, st: string) => (
    <g transform={`translate(${x}, 18)`}>
      <rect x={0} y={0} width={96} height={82} rx={9} fill="#ffffff" stroke={SLATE} strokeWidth={1.6} />
      <rect x={3} y={32} width={90} height={47} rx={6} fill={bg} stroke={st} strokeWidth={1.1} />
      <text x={48} y={21} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        {m}
      </text>
      <text x={48} y={60} textAnchor="middle" fontSize={14} fontWeight={800} fill={st}>
        {c}
      </text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 400 116"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Keverés: ${m1} (${c1}) + ${m2} (${c2}) = ${mRes} (${cRes})`}
    >
      {box(16, m1, c1, INDIGO_BG, INDIGO)}
      <text x={132} y={66} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        +
      </text>
      {box(152, m2, c2, AMBER_BG, AMBER)}
      <text x={268} y={66} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        =
      </text>
      {box(288, mRes, cRes, TEAL_BG, TEAL)}
    </svg>
  );
}

// 5. Téglalap kerületi feladat (magyar derékszög-jelöléssel: negyedkörív + pont)
export function QuizRectanglePerimeterPrompt({ aLabel, bLabel, perimLabel }: { aLabel: string; bLabel: string; perimLabel: string }) {
  return (
    <svg
      viewBox="0 0 340 144"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Téglalap oldalai ${aLabel} és ${bLabel}, ${perimLabel}`}
    >
      <rect x={70} y={26} width={180} height={86} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2.2} />
      {/* Magyar derékszög-jelölés a bal alsó sarokban: negyedkörív + benne pont */}
      <path d="M 70 94 A 18 18 0 0 1 88 112" fill="none" stroke={INDIGO} strokeWidth={1.6} />
      <circle cx={77} cy={105} r={1.8} fill={INDIGO} />

      <text x={160} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        {aLabel}
      </text>
      <text x={268} y={73} textAnchor="start" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        {bLabel}
      </text>
      <text x={160} y={74} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {perimLabel}
      </text>
    </svg>
  );
}
