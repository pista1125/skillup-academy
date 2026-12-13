/** 9.1 A sorozat fogalma és megadása – középszintű kvíz nem-spoileres SVG ábrái. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';

/**
 * 1. Sorozat első néhány tagjának grafikonja (nem-spoileres leolvasáshoz / monotonitáshoz).
 */
export function KozepPlot({
  values,
  yMin,
  yMax,
  yStep = 2,
  maxWidth = 370,
}: {
  values: number[];
  yMin: number;
  yMax: number;
  yStep?: number;
  maxWidth?: number;
}) {
  const width = 360;
  const height = 220;
  const left = 42;
  const right = 20;
  const top = 18;
  const bottom = 32;
  const nMax = values.length + 1;
  const W = width - left - right;
  const H = height - top - bottom;
  const x = (n: number) => left + (n / nMax) * W;
  const y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * H;
  const yTicks: number[] = [];
  for (let v = yMin; v <= yMax; v += yStep) yTicks.push(v);
  const y0 = y(Math.max(yMin, Math.min(0, yMax)));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Sorozat pontgrafikonja" style={{ maxWidth }}>
      {yTicks.map((v) => (
        <line key={`h${v}`} x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
      ))}
      {values.map((_, i) => (
        <line key={`v${i}`} x1={x(i + 1)} x2={x(i + 1)} y1={top} y2={top + H} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={left} x2={left + W + 8} y1={y0} y2={y0} stroke={SLATE} strokeWidth={1.7} />
      <line x1={left} x2={left} y1={top + H} y2={top - 6} stroke={SLATE} strokeWidth={1.7} />
      <text x={left + W + 8} y={y0 + 15} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 7} y={top + 2} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>
      {yTicks.map((v) => (
        <text key={`ty${v}`} x={left - 6} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
          {String(v).replace('-', '−')}
        </text>
      ))}
      {values.map((_, i) => (
        <text key={`tx${i}`} x={x(i + 1)} y={y0 + 15} textAnchor="middle" fontSize={11} fill={MUTED}>
          {i + 1}
        </text>
      ))}
      {values.map((v, i) => (
        <circle key={i} cx={x(i + 1)} cy={y(v)} r={5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      ))}
    </svg>
  );
}

/**
 * 2. Rekurzív lánc üres dobozokkal (a kérdéses tag kérdőjellel).
 */
export function RecursiveBoxChain({
  startLabel,
  ruleLabel,
  steps = 4,
  maxWidth = 420,
}: {
  startLabel: string;
  ruleLabel: string;
  steps?: number;
  maxWidth?: number;
}) {
  const bw = 64;
  const gap = 30;
  const x0 = 16;
  const width = x0 * 2 + steps * bw + (steps - 1) * gap;
  const height = 108;
  const by = 42;
  const xOf = (i: number) => x0 + i * (bw + gap);
  const subs = ['a₁', 'a₂', 'a₃', 'a₄', 'a₅'];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Rekurzív sorozat lépései" style={{ maxWidth }}>
      <text x={width / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Szabály: {ruleLabel}
      </text>
      {Array.from({ length: steps }, (_, i) => {
        const x = xOf(i);
        const isFirst = i === 0;
        const isLast = i === steps - 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={by}
              width={bw}
              height={44}
              rx={8}
              fill={isFirst ? LILAC : isLast ? '#fff1f2' : INDIGO_BG}
              stroke={isFirst ? PURPLE : isLast ? ROSE : INDIGO}
              strokeWidth={1.6}
            />
            <text x={x + bw / 2} y={by + 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
              {subs[i]}
            </text>
            <text x={x + bw / 2} y={by + 36} textAnchor="middle" fontSize={14} fontWeight={700} fill={isLast ? ROSE : DARK_PURPLE}>
              {isFirst ? startLabel : isLast ? '?' : '…'}
            </text>
            {i < steps - 1 && (
              <g>
                <line x1={x + bw + 4} y1={by + 22} x2={x + bw + gap - 6} y2={by + 22} stroke={INDIGO} strokeWidth={1.8} />
                <polygon points={`${x + bw + gap - 2},${by + 22} ${x + bw + gap - 9},${by + 18} ${x + bw + gap - 9},${by + 26}`} fill={INDIGO} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 3. Pontminta / négyzetszám-pöttyök alakzatsorozata (első 3 ábra + 4. kérdőjel).
 */
export function DotPatternSvg({ maxWidth = 420 }: { maxWidth?: number }) {
  const width = 420;
  const height = 132;
  const groups = [
    { n: 1, cols: 1, rows: 2, ox: 26 },
    { n: 2, cols: 2, rows: 3, ox: 96 },
    { n: 3, cols: 3, rows: 4, ox: 186 },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Pontminták sorozata" style={{ maxWidth }}>
      {groups.map((g) => (
        <g key={g.n}>
          {Array.from({ length: g.rows }, (_, r) =>
            Array.from({ length: g.cols }, (_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={g.ox + c * 18}
                cy={90 - r * 18}
                r={5.5}
                fill={PURPLE}
              />
            )),
          )}
          <text x={g.ox + ((g.cols - 1) * 18) / 2} y={118} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
            n = {g.n}
          </text>
        </g>
      ))}
      <rect x={286} y={24} width={112} height={74} rx={10} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <text x={342} y={66} textAnchor="middle" fontSize={22} fontWeight={700} fill={ROSE}>
        ?
      </text>
      <text x={342} y={118} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        n = 5
      </text>
    </svg>
  );
}

/**
 * 4. Összegsorozat sávja: Sₙ = Sₙ₋₁ + aₙ vizuális bontás.
 */
export function SumSplitSvg({
  prevLabel = 'S₅',
  currLabel = 'S₆',
  termLabel = 'a₆ = ?',
  maxWidth = 400,
}: {
  prevLabel?: string;
  currLabel?: string;
  termLabel?: string;
  maxWidth?: number;
}) {
  const width = 400;
  const height = 104;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Az összegsorozat és az utolsó tag kapcsolata" style={{ maxWidth }}>
      <rect x={20} y={18} width={360} height={28} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={200} y={37} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        {currLabel} (első 6 tag összege)
      </text>
      <rect x={20} y={58} width={260} height={28} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={150} y={77} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        {prevLabel} (első 5 tag összege)
      </text>
      <rect x={286} y={58} width={94} height={28} rx={6} fill="#d1fae5" stroke={EMERALD} strokeWidth={1.5} />
      <text x={333} y={77} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46">
        {termLabel}
      </text>
    </svg>
  );
}
