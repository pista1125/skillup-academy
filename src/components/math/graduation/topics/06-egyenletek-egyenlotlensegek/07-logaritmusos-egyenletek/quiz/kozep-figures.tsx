/** 6.7 Logaritmusos egyenletek – középszintű kvíz ábrák (megoldást nem eláruló, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const INDIGO_BG = '#e0e7ff';
const LILAC = '#ede9fe';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';

/** 1. Logaritmus-görbe leolvasása: y = logₐ x és vízszintes y = c egyenes, x = ? */
export function QuizLogCurveRead({
  baseLabel = 'log₂ x',
  yVal = '3',
}: {
  baseLabel?: string;
  yVal?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 175"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Az y = ${baseLabel} függvény vázlata az y = ${yVal} vízszintes egyenessel; a metszéspont x koordinátája ismeretlen`}
    >
      <rect x={6} y={6} width={348} height={163} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      {/* Tengelyek */}
      <line x1={54} y1={152} x2={54} y2={22} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="54,18 50,26 58,26" fill={SLATE} />
      <line x1={32} y1={116} x2={330} y2={116} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="335,116 327,112 327,120" fill={SLATE} />
      <text x={44} y={28} fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={332} y={130} textAnchor="end" fontSize={10.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Görbe */}
      <path d="M 64 150 Q 82 96 135 76 T 314 44" fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
      <text x={290} y={36} textAnchor="end" fontSize={11} fontWeight={700} fill={INDIGO}>
        y = {baseLabel}
      </text>

      {/* y = c vízszintes vonal */}
      <line x1={54} y1={62} x2={212} y2={62} stroke={TEAL} strokeWidth={1.7} strokeDasharray="4 3" />
      <line x1={212} y1={62} x2={212} y2={116} stroke={TEAL} strokeWidth={1.7} strokeDasharray="4 3" />
      <circle cx={212} cy={62} r={4.5} fill={TEAL} />
      <text x={46} y={66} textAnchor="end" fontSize={11} fontWeight={700} fill={TEAL}>
        {yVal}
      </text>
      <rect x={198} y={122} width={28} height={20} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={212} y={136} textAnchor="middle" fontSize={12} fontWeight={800} fill="#92400e">
        ?
      </text>
      <circle cx={94} cy={116} r={3} fill={SLATE} />
      <text x={94} y={130} textAnchor="middle" fontSize={10} fill={MUTED}>
        1
      </text>
    </svg>
  );
}

/** 2. Számegyeneses értelmezési tartomány (nyílt félegyenes) */
export function QuizDomainNumberLine({
  boundary = 3,
  from = -2,
  to = 7,
}: {
  boundary?: number;
  from?: number;
  to?: number;
}) {
  const toX = (v: number) => 36 + ((v - from) / (to - from)) * 288;
  const ticks: number[] = [];
  for (let i = from; i <= to; i++) ticks.push(i);

  return (
    <svg
      viewBox="0 0 360 110"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Számegyenes a ${boundary}-tól jobbra eső nyílt félegyenessel`}
    >
      <rect x={6} y={6} width={348} height={98} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={180} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        Értelmezési tartomány a számegyenesen
      </text>

      <line x1={26} y1={62} x2={334} y2={62} stroke={SLATE} strokeWidth={1.7} />
      <polygon points="340,62 332,58 332,66" fill={SLATE} />

      {/* Kiemelt félegyenes */}
      <line x1={toX(boundary)} y1={62} x2={330} y2={62} stroke={TEAL} strokeWidth={5.5} />
      <circle cx={toX(boundary)} cy={62} r={5.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.6} />

      {ticks.map((n) => (
        <g key={n}>
          <line x1={toX(n)} y1={57} x2={toX(n)} y2={67} stroke={SLATE} strokeWidth={1.2} />
          <text
            x={toX(n)}
            y={84}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={n === boundary ? 800 : 500}
            fill={n === boundary ? TEAL : MUTED}
          >
            {n < 0 ? `−${Math.abs(n)}` : n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 3. Definíciós doboz: logₐ(expr) = c → expr = ? */
export function QuizBaseExpBox({
  equation = 'log₃(2x − 1) = 2',
  hint = 'Alap: 3, kitevő: 2',
}: {
  equation?: string;
  hint?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 115"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Logaritmusos egyenlet definíció szerinti átírása: ${equation}`}
    >
      <rect x={6} y={6} width={348} height={103} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <rect x={22} y={22} width={166} height={54} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={105} y={42} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        Egyenlet
      </text>
      <text x={105} y={64} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {equation}
      </text>

      <text x={208} y={55} textAnchor="middle" fontSize={20} fontWeight={800} fill={PURPLE}>
        ⇒
      </text>

      <rect x={228} y={22} width={110} height={54} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={283} y={42} textAnchor="middle" fontSize={10} fontWeight={700} fill="#92400e">
        Megoldás
      </text>
      <text x={283} y={64} textAnchor="middle" fontSize={15} fontWeight={800} fill="#92400e">
        x = ?
      </text>

      <text x={180} y={96} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        {hint}
      </text>
    </svg>
  );
}

/** 4. Logaritmikus skála (decibel / pH) séma */
export function QuizLogScaleBar({
  title = 'Hangintenzitás-szint skála (dB)',
  formula = 'L = 10 · lg(I / I₀)',
  targetLabel = 'L = 60 dB  →  I = ?',
}: {
  title?: string;
  formula?: string;
  targetLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 120"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`${title}, képlet: ${formula}, keresett érték: ${targetLabel}`}
    >
      <rect x={6} y={6} width={348} height={108} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={180} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Skála sáv */}
      <rect x={26} y={38} width={308} height={18} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <rect x={26} y={38} width={185} height={18} rx={9} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={180} y={51} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        {formula}
      </text>

      <rect x={54} y={70} width={252} height={30} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={180} y={90} textAnchor="middle" fontSize={12} fontWeight={800} fill="#92400e">
        {targetLabel}
      </text>
    </svg>
  );
}
