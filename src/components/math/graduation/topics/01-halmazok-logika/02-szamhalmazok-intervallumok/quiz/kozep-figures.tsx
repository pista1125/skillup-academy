/** 1.2 Számhalmazok, intervallumok – középszintű kvíz ábrái (nem árulják el a megoldást). */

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

function fmt(v: number) {
  return String(v).replace('-', '−');
}

/** 1. Egyetlen intervallum számegyenesen (leolvasási feladathoz). */
export function QuizSingleInterval({
  min = -5,
  max = 6,
  from,
  to,
  leftClosed,
  rightClosed,
  ariaLabel = 'Számegyenesen ábrázolt intervallum',
}: {
  min?: number;
  max?: number;
  from: number | '-inf';
  to: number | '+inf';
  leftClosed?: boolean;
  rightClosed?: boolean;
  ariaLabel?: string;
}) {
  const xStart = 34;
  const xEnd = 426;
  const y = 34;
  const xOf = (v: number) => xStart + ((v - min) / (max - min)) * (xEnd - xStart);

  const ticks: number[] = [];
  for (let t = min; t <= max; t++) ticks.push(t);

  const x1 = from === '-inf' ? xStart - 10 : xOf(from);
  const x2 = to === '+inf' ? xEnd + 8 : xOf(to);

  return (
    <svg viewBox="0 0 460 76" role="img" aria-label={ariaLabel} style={{ maxWidth: 440 }}>
      <line x1={xStart - 18} y1={y} x2={xEnd + 16} y2={y} stroke={SLATE} strokeWidth={1.8} />
      <path d={`M ${xEnd + 18} ${y} l -8 -4 l 0 8 z`} fill={SLATE} />
      {ticks.map((t) => {
        const x = xOf(t);
        const hi = t === from || t === to;
        return (
          <g key={t}>
            <line x1={x} y1={y - 5} x2={x} y2={y + 5} stroke={hi ? DARK_PURPLE : MUTED} strokeWidth={hi ? 2 : 1.2} />
            <text x={x} y={y + 23} textAnchor="middle" fontSize={12.5} fontWeight={hi ? 800 : 500} fill={hi ? DARK_PURPLE : MUTED}>
              {fmt(t)}
            </text>
          </g>
        );
      })}
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={PURPLE} strokeWidth={5} strokeLinecap="round" />
      {from === '-inf' && <path d={`M ${x1 - 4} ${y} l 10 -5 l 0 10 z`} fill={PURPLE} />}
      {to === '+inf' && <path d={`M ${x2 + 4} ${y} l -10 -5 l 0 10 z`} fill={PURPLE} />}
      {typeof from === 'number' && (
        <circle cx={x1} cy={y} r={5.5} fill={leftClosed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.4} />
      )}
      {typeof to === 'number' && (
        <circle cx={x2} cy={y} r={5.5} fill={rightClosed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.4} />
      )}
    </svg>
  );
}

/** 2. Két intervallum (A és B) közös számegyenesen – művelet eredménye NÉLKÜL. */
export function QuizTwoIntervals({
  min = -4,
  max = 7,
  aFrom,
  aTo,
  aLeftClosed,
  aRightClosed,
  bFrom,
  bTo,
  bLeftClosed,
  bRightClosed,
  ariaLabel = 'Két intervallum, A és B ábrázolása közös számegyenesen',
}: {
  min?: number;
  max?: number;
  aFrom: number | '-inf';
  aTo: number | '+inf';
  aLeftClosed?: boolean;
  aRightClosed?: boolean;
  bFrom: number | '-inf';
  bTo: number | '+inf';
  bLeftClosed?: boolean;
  bRightClosed?: boolean;
  ariaLabel?: string;
}) {
  const xStart = 58;
  const xEnd = 432;
  const yA = 26;
  const yB = 58;
  const axisY = 90;
  const xOf = (v: number) => xStart + ((v - min) / (max - min)) * (xEnd - xStart);

  const ticks: number[] = [];
  for (let t = min; t <= max; t++) ticks.push(t);

  const guides = [aFrom, aTo, bFrom, bTo].filter((v): v is number => typeof v === 'number');

  const drawSeg = (
    y: number,
    from: number | '-inf',
    to: number | '+inf',
    lc: boolean | undefined,
    rc: boolean | undefined,
    col: string,
    label: string,
  ) => {
    const x1 = from === '-inf' ? xStart - 8 : xOf(from);
    const x2 = to === '+inf' ? xEnd + 6 : xOf(to);
    return (
      <g>
        <text x={16} y={y + 5} fontSize={14} fontWeight={800} fill={col}>
          {label}
        </text>
        <line x1={x1} y1={y} x2={x2} y2={y} stroke={col} strokeWidth={4.5} strokeLinecap="round" />
        {from === '-inf' && <path d={`M ${x1 - 4} ${y} l 10 -5 l 0 10 z`} fill={col} />}
        {to === '+inf' && <path d={`M ${x2 + 4} ${y} l -10 -5 l 0 10 z`} fill={col} />}
        {typeof from === 'number' && <circle cx={x1} cy={y} r={5} fill={lc ? col : '#ffffff'} stroke={col} strokeWidth={2.2} />}
        {typeof to === 'number' && <circle cx={x2} cy={y} r={5} fill={rc ? col : '#ffffff'} stroke={col} strokeWidth={2.2} />}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 460 124" role="img" aria-label={ariaLabel} style={{ maxWidth: 440 }}>
      {guides.map((g, i) => (
        <line key={i} x1={xOf(g)} y1={14} x2={xOf(g)} y2={axisY} stroke={GRID} strokeWidth={1.3} strokeDasharray="4 3" />
      ))}
      {drawSeg(yA, aFrom, aTo, aLeftClosed, aRightClosed, PURPLE, 'A')}
      {drawSeg(yB, bFrom, bTo, bLeftClosed, bRightClosed, INDIGO, 'B')}
      <line x1={xStart - 16} y1={axisY} x2={xEnd + 14} y2={axisY} stroke={SLATE} strokeWidth={1.7} />
      <path d={`M ${xEnd + 16} ${axisY} l -8 -4 l 0 8 z`} fill={SLATE} />
      {ticks.map((t) => {
        const x = xOf(t);
        const hi = guides.includes(t);
        return (
          <g key={t}>
            <line x1={x} y1={axisY - 4} x2={x} y2={axisY + 4} stroke={hi ? DARK_PURPLE : MUTED} strokeWidth={hi ? 2 : 1.2} />
            <text x={x} y={axisY + 20} textAnchor="middle" fontSize={12} fontWeight={hi ? 800 : 500} fill={hi ? DARK_PURPLE : MUTED}>
              {fmt(t)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 3. Számhalmaz-kártya: melyik tartományba esik a jelölt szám? */
export function QuizNumberSetZones() {
  return (
    <svg
      viewBox="0 0 440 164"
      role="img"
      aria-label="Számhalmazok egymásba ágyazott diagramja sorszámozott tartományokkal: I, II, III, IV"
      style={{ maxWidth: 420 }}
    >
      <rect x={10} y={10} width={420} height={144} rx={12} fill="#f8fafc" stroke={SLATE} strokeWidth={1.8} />
      <text x={24} y={30} fontSize={13} fontWeight={800} fill={SLATE}>
        ℝ
      </text>

      <rect x={22} y={38} width={276} height={106} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={256} y={58} fontSize={13} fontWeight={800} fill={DARK_INDIGO}>
        III. (ℚ \ ℤ)
      </text>

      <rect x={36} y={56} width={186} height={78} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={156} y={76} fontSize={13} fontWeight={800} fill={DARK_PURPLE}>
        II. (ℤ \ ℕ)
      </text>

      <rect x={48} y={78} width={96} height={46} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.8} />
      <text x={96} y={106} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        I. (ℕ)
      </text>

      <rect x={312} y={38} width={104} height={106} rx={10} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <text x={364} y={88} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
        IV.
      </text>
      <text x={364} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        (ℝ \ ℚ)
      </text>
    </svg>
  );
}

/** 4. Komplementer-ábra: két félegyenes uniója számegyenesen. */
export function QuizTwoRays({
  min = -5,
  max = 6,
  leftEnd,
  leftClosed,
  rightStart,
  rightClosed,
  ariaLabel = 'Két félegyenes uniója számegyenesen',
}: {
  min?: number;
  max?: number;
  leftEnd: number;
  leftClosed: boolean;
  rightStart: number;
  rightClosed: boolean;
  ariaLabel?: string;
}) {
  const xStart = 34;
  const xEnd = 426;
  const y = 34;
  const xOf = (v: number) => xStart + ((v - min) / (max - min)) * (xEnd - xStart);

  const ticks: number[] = [];
  for (let t = min; t <= max; t++) ticks.push(t);

  return (
    <svg viewBox="0 0 460 76" role="img" aria-label={ariaLabel} style={{ maxWidth: 440 }}>
      <line x1={xStart - 18} y1={y} x2={xEnd + 16} y2={y} stroke={SLATE} strokeWidth={1.6} />
      <path d={`M ${xEnd + 18} ${y} l -8 -4 l 0 8 z`} fill={SLATE} />
      {ticks.map((t) => {
        const x = xOf(t);
        const hi = t === leftEnd || t === rightStart;
        return (
          <g key={t}>
            <line x1={x} y1={y - 5} x2={x} y2={y + 5} stroke={hi ? ROSE : MUTED} strokeWidth={hi ? 2 : 1.2} />
            <text x={x} y={y + 23} textAnchor="middle" fontSize={12.5} fontWeight={hi ? 800 : 500} fill={hi ? ROSE : MUTED}>
              {fmt(t)}
            </text>
          </g>
        );
      })}
      <line x1={xStart - 12} y1={y} x2={xOf(leftEnd)} y2={y} stroke={ROSE} strokeWidth={4.8} strokeLinecap="round" />
      <path d={`M ${xStart - 16} ${y} l 10 -5 l 0 10 z`} fill={ROSE} />
      <circle cx={xOf(leftEnd)} cy={y} r={5.5} fill={leftClosed ? ROSE : '#ffffff'} stroke={ROSE} strokeWidth={2.4} />

      <line x1={xOf(rightStart)} y1={y} x2={xEnd + 8} y2={y} stroke={ROSE} strokeWidth={4.8} strokeLinecap="round" />
      <path d={`M ${xEnd + 12} ${y} l -10 -5 l 0 10 z`} fill={ROSE} />
      <circle cx={xOf(rightStart)} cy={y} r={5.5} fill={rightClosed ? ROSE : '#ffffff'} stroke={ROSE} strokeWidth={2.4} />
    </svg>
  );
}
