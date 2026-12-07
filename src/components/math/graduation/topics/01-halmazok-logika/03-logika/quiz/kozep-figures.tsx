/** 1.3 Matematikai logika – középszintű kvízábrák (a megoldást nem árulják el). */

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
const DARK_ROSE = '#9f1239';

/** Hiányos igazságtáblázat '?' cellákkal. */
export function MissingTruthRow({
  exprHeader,
  values,
}: {
  exprHeader: string;
  values: [string, string, string, string];
}) {
  const inputs: Array<['I' | 'H', 'I' | 'H']> = [
    ['I', 'I'],
    ['I', 'H'],
    ['H', 'I'],
    ['H', 'H'],
  ];
  const cols = [52, 118, 252];

  return (
    <svg
      viewBox="0 0 340 184"
      className="w-full max-w-[340px] mx-auto block"
      role="img"
      aria-label={`Hiányos igazságtáblázat a ${exprHeader} kifejezéshez`}
    >
      <rect x={8} y={6} width={324} height={172} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <rect x={8} y={6} width={324} height={34} rx={12} fill={LILAC} />
      <rect x={8} y={28} width={324} height={12} fill={LILAC} />
      <line x1={8} y1={40} x2={332} y2={40} stroke={PURPLE} strokeWidth={1.3} />
      <line x1={154} y1={6} x2={154} y2={178} stroke={PURPLE} strokeWidth={1.3} strokeDasharray="4 3" />

      <text x={cols[0]} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <text x={cols[1]} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
      <text x={cols[2]} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {exprHeader}
      </text>

      {inputs.map(([a, b], i) => {
        const y = 60 + i * 32;
        const v = values[i];
        const isQ = v === '?';
        const isI = v === 'I';
        return (
          <g key={i}>
            {i > 0 && <line x1={18} y1={y - 16} x2={322} y2={y - 16} stroke={GRID} strokeWidth={1} />}
            <text x={cols[0]} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {a}
            </text>
            <text x={cols[1]} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {b}
            </text>
            <rect
              x={cols[2] - 20}
              y={y - 10}
              width={40}
              height={20}
              rx={6}
              fill={isQ ? ROSE_BG : isI ? LILAC : '#f1f5f9'}
              stroke={isQ ? ROSE : isI ? PURPLE : MUTED}
              strokeWidth={isQ ? 1.8 : 1}
            />
            <text
              x={cols[2]}
              y={y + 4}
              textAnchor="middle"
              fontSize={12}
              fontWeight={700}
              fill={isQ ? DARK_ROSE : isI ? DARK_PURPLE : SLATE}
            >
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Venn-diagram 2 halmazzal és régió-elemszámokkal logikai kérdéshez. */
export function QuizVennLogic({
  leftLabel,
  rightLabel,
  onlyLeft,
  both,
  onlyRight,
  outside,
}: {
  leftLabel: string;
  rightLabel: string;
  onlyLeft: number;
  both: number;
  onlyRight: number;
  outside: number;
}) {
  return (
    <svg
      viewBox="0 0 360 176"
      className="w-full max-w-[360px] mx-auto block"
      role="img"
      aria-label={`Venn-diagram két halmazzal: ${leftLabel} és ${rightLabel}`}
    >
      <rect x={10} y={8} width={340} height={160} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <circle cx={142} cy={92} r={54} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={1.8} />
      <circle cx={218} cy={92} r={54} fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={1.8} />

      <text x={112} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        {leftLabel}
      </text>
      <text x={248} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        {rightLabel}
      </text>

      <text x={114} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        {onlyLeft}
      </text>
      <text x={180} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {both}
      </text>
      <text x={246} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_INDIGO}>
        {onlyRight}
      </text>

      <rect x={294} y={134} width={44} height={24} rx={6} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={316} y={150} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
        {outside}
      </text>
    </svg>
  );
}

/** Egyszerű logikai kapu-lánc: adott A, B bemenet → két műveleti blokk → '?'. */
export function LogicGateChain({
  aVal,
  bVal,
  topOp,
  finalOp,
}: {
  aVal: 'I' | 'H';
  bVal: 'I' | 'H';
  topOp: string;
  finalOp: string;
}) {
  return (
    <svg
      viewBox="0 0 420 124"
      className="w-full max-w-[420px] mx-auto block"
      role="img"
      aria-label={`Logikai kiértékelési lánc A=${aVal} és B=${bVal} bemenetekkel`}
    >
      {/* Bemenetek */}
      <rect x={12} y={18} width={68} height={32} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={46} y={38.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        A = {aVal}
      </text>

      <rect x={12} y={74} width={68} height={32} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={46} y={94.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        B = {bVal}
      </text>

      {/* Vonalak az 1. kapuhoz */}
      <line x1={80} y1={34} x2={126} y2={34} stroke={SLATE} strokeWidth={1.8} />
      <rect x={126} y={18} width={78} height={32} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={165} y={38.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {topOp}
      </text>

      {/* Vonalak a végső kapuhoz */}
      <path d="M 204 34 L 228 34 L 228 54 L 250 54" fill="none" stroke={SLATE} strokeWidth={1.8} />
      <path d="M 80 90 L 228 90 L 228 70 L 250 70" fill="none" stroke={SLATE} strokeWidth={1.8} />

      <rect x={250} y={40} width={82} height={44} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={291} y={66.5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        {finalOp}
      </text>

      {/* Kimenet: ? */}
      <line x1={332} y1={62} x2={360} y2={62} stroke={ROSE} strokeWidth={2} />
      <rect x={360} y={44} width={44} height={36} rx={9} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={382} y={67} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_ROSE}>
        ?
      </text>
    </svg>
  );
}

/** Számegyenes egy intervallum-állítás tagadásához (eredeti kijelölve, kérdés a komplementere). */
export function NumberLineNegation({
  boundary,
  closed,
  dir,
  label,
}: {
  boundary: number;
  closed: boolean;
  dir: 'right' | 'left';
  label: string;
}) {
  const bx = 200;
  return (
    <svg
      viewBox="0 0 400 92"
      className="w-full max-w-[400px] mx-auto block"
      role="img"
      aria-label={`Számegyenes a ${label} feltétellel`}
    >
      <text x={200} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Eredeti feltétel: {label}
      </text>
      {/* Tengely */}
      <line x1={28} y1={52} x2={372} y2={52} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="376,52 366,47 366,57" fill={SLATE} />

      {/* Kijelölt félegyenes */}
      {dir === 'right' ? (
        <line x1={bx} y1={52} x2={362} y2={52} stroke={PURPLE} strokeWidth={5} strokeLinecap="round" />
      ) : (
        <line x1={38} y1={52} x2={bx} y2={52} stroke={PURPLE} strokeWidth={5} strokeLinecap="round" />
      )}

      {/* Határpont */}
      <circle cx={bx} cy={52} r={6} fill={closed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.2} />
      <text x={bx} y={76} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {boundary}
      </text>

      {/* Kérdőjel a másik oldalon */}
      <text
        x={dir === 'right' ? 110 : 290}
        y={42}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={ROSE}
      >
        Tagadás = ?
      </text>
    </svg>
  );
}
