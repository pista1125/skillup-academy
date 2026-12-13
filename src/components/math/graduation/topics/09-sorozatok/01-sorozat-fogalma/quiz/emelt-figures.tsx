/** 9.1 A sorozat fogalma és megadása – emelt szintű kvíz nem-spoileres SVG ábrái. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const GRID = '#e2e8f0';

/**
 * 1. Korlátos sorozat grafikonja sávval (felső korlát kérdőjellel, nem-spoileres).
 */
export function BoundedQuizPlot({
  values,
  yMin = 0,
  yMax = 4,
  maxWidth = 380,
}: {
  values: number[];
  yMin?: number;
  yMax?: number;
  maxWidth?: number;
}) {
  const width = 380;
  const height = 215;
  const left = 42;
  const right = 42;
  const top = 20;
  const bottom = 32;
  const W = width - left - right;
  const H = height - top - bottom;
  const x = (n: number) => left + (n / (values.length + 1)) * W;
  const y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * H;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Korlátos sorozat grafikonja" style={{ maxWidth }}>
      {[0, 1, 2, 3, 4].map((v) =>
        v >= yMin && v <= yMax ? (
          <g key={v}>
            <line x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
            <text x={left - 7} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
              {v}
            </text>
          </g>
        ) : null,
      )}
      <line x1={left} x2={left + W + 8} y1={y(yMin)} y2={y(yMin)} stroke={SLATE} strokeWidth={1.7} />
      <line x1={left} x2={left} y1={y(yMin)} y2={top - 6} stroke={SLATE} strokeWidth={1.7} />
      <text x={left + W + 8} y={y(yMin) + 14} fontSize={12} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 7} y={top + 2} fontSize={12} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>
      {values.map((v, i) => (
        <g key={i}>
          <circle cx={x(i + 1)} cy={y(v)} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.3} />
          <text x={x(i + 1)} y={y(yMin) + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * 2. Lineáris rekurzió egyenese + y = x (fixpont helye jelölés nélkül, nem-spoileres).
 */
export function CobwebQuizSvg({
  slope = 0.5,
  intercept = 2,
  maxVal = 6,
  lineLabel = 'y = p·x + q',
  maxWidth = 360,
}: {
  slope?: number;
  intercept?: number;
  maxVal?: number;
  lineLabel?: string;
  maxWidth?: number;
}) {
  const width = 360;
  const height = 220;
  const left = 42;
  const right = 24;
  const top = 20;
  const bottom = 32;
  const W = width - left - right;
  const H = height - top - bottom;
  const x = (v: number) => left + (v / maxVal) * W;
  const y = (v: number) => top + ((maxVal - v) / maxVal) * H;

  const yAtMax = Math.min(maxVal, slope * maxVal + intercept);
  const xAtMax = slope * maxVal + intercept <= maxVal ? maxVal : (maxVal - intercept) / slope;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Rekurzív sorozat grafikus szemléltetése" style={{ maxWidth }}>
      {[2, 4, 6].map((v) =>
        v <= maxVal ? (
          <g key={v}>
            <line x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
            <line x1={x(v)} x2={x(v)} y1={top} y2={top + H} stroke={GRID} strokeWidth={1} />
            <text x={left - 6} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
              {v}
            </text>
            <text x={x(v)} y={top + H + 15} textAnchor="middle" fontSize={11} fill={MUTED}>
              {v}
            </text>
          </g>
        ) : null,
      )}
      <line x1={left} x2={left + W + 8} y1={y(0)} y2={y(0)} stroke={SLATE} strokeWidth={1.7} />
      <line x1={left} x2={left} y1={y(0)} y2={top - 6} stroke={SLATE} strokeWidth={1.7} />
      <text x={left + W + 8} y={y(0) + 14} fontSize={12} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>
      <text x={left + 7} y={top + 2} fontSize={12} fontStyle="italic" fill={SLATE}>
        aₙ₊₁
      </text>
      <line x1={x(0)} y1={y(0)} x2={x(maxVal)} y2={y(maxVal)} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={x(0)} y1={y(intercept)} x2={x(xAtMax)} y2={y(yAtMax)} stroke={INDIGO} strokeWidth={2.2} />
      <rect x={left + 10} y={top} width={118} height={22} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.1} />
      <text x={left + 69} y={top + 15} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {lineLabel}
      </text>
    </svg>
  );
}

/**
 * 3. Részsorozatok színezve: páratlan és páros indexű tagok külön színnel.
 */
export function SubsequenceQuizPlot({ maxWidth = 380 }: { maxWidth?: number }) {
  const width = 380;
  const height = 205;
  const left = 42;
  const right = 22;
  const top = 26;
  const bottom = 32;
  const W = width - left - right;
  const H = height - top - bottom;
  // aₙ = (-1)ⁿ + 1/n: n=1..8
  const ns = [1, 2, 3, 4, 5, 6, 7, 8];
  const vals = ns.map((n) => (n % 2 === 0 ? 1 + 1 / n : -1 + 1 / n));
  const yMin = -1;
  const yMax = 2;
  const x = (n: number) => left + (n / 9) * W;
  const y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * H;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Páros és páratlan indexű részsorozatok grafikonja" style={{ maxWidth }}>
      {[-1, 0, 1, 2].map((v) => (
        <g key={v}>
          <line x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
          <text x={left - 7} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
            {String(v).replace('-', '−')}
          </text>
        </g>
      ))}
      <line x1={left} x2={left + W + 8} y1={y(0)} y2={y(0)} stroke={SLATE} strokeWidth={1.6} />
      <line x1={left} x2={left} y1={top + H} y2={top - 6} stroke={SLATE} strokeWidth={1.6} />
      {ns.map((n, i) => {
        const isEven = n % 2 === 0;
        return (
          <g key={n}>
            <circle cx={x(n)} cy={y(vals[i])} r={4.8} fill={isEven ? EMERALD : ROSE} stroke="#ffffff" strokeWidth={1.3} />
            <text x={x(n)} y={y(0) + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {n}
            </text>
          </g>
        );
      })}
      <circle cx={left + 16} cy={14} r={4.2} fill={EMERALD} />
      <text x={left + 25} y={18} fontSize={11} fontWeight={700} fill={EMERALD}>
        páros indexűek (a₂ₖ)
      </text>
      <circle cx={left + 166} cy={14} r={4.2} fill={ROSE} />
      <text x={left + 175} y={18} fontSize={11} fontWeight={700} fill={ROSE}>
        páratlan indexűek (a₂ₖ₋₁)
      </text>
    </svg>
  );
}

/**
 * 4. Nem monoton, egycsúcsú sorozat (szélsőérték szemléltetésére, tengelyek n=1..7).
 */
export function ExtremumQuizPlot({ maxWidth = 370 }: { maxWidth?: number }) {
  const width = 370;
  const height = 205;
  const left = 44;
  const right = 20;
  const top = 22;
  const bottom = 32;
  const W = width - left - right;
  const H = height - top - bottom;
  // aₙ = n / (n² + 6): n=1..7 -> 0.143, 0.2, 0.2, 0.182, 0.161, 0.143, 0.127
  const ns = [1, 2, 3, 4, 5, 6, 7];
  const vals = ns.map((n) => n / (n * n + 6));
  const yMax = 0.25;
  const x = (n: number) => left + (n / 8) * W;
  const y = (v: number) => top + ((yMax - v) / yMax) * H;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Egycsúcsú sorozat grafikonja" style={{ maxWidth }}>
      {[0.05, 0.1, 0.15, 0.2, 0.25].map((v) => (
        <g key={v}>
          <line x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
          <text x={left - 6} y={y(v) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
            {String(v).replace('.', ',')}
          </text>
        </g>
      ))}
      <line x1={left} x2={left + W + 8} y1={y(0)} y2={y(0)} stroke={SLATE} strokeWidth={1.7} />
      <line x1={left} x2={left} y1={y(0)} y2={top - 6} stroke={SLATE} strokeWidth={1.7} />
      <text x={left + W + 8} y={y(0) + 14} fontSize={12} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 7} y={top + 2} fontSize={12} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>
      {ns.map((n, i) => (
        <g key={n}>
          <circle cx={x(n)} cy={y(vals[i])} r={4.8} fill={AMBER} stroke="#ffffff" strokeWidth={1.3} />
          <text x={x(n)} y={y(0) + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}
