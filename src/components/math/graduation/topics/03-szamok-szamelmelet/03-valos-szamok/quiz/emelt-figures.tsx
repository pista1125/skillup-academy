/** 3.3 Valós számok, abszolútérték – emelt szintű kvízábrák (megoldást nem árulnak el). */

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
  return String(v).replace('.', ',').replace('-', '−');
}

/** Eltolásos kivonás vázlata vegyes szakaszos tizedes törthöz (a megoldás helyén „?”). */
export function PeriodicEquationBox({
  topLine = '1000x = 345,4545…',
  botLine = '  10x =   3,4545…',
  maxWidth = 360,
}: {
  topLine?: string;
  botLine?: string;
  maxWidth?: number;
}) {
  return (
    <svg viewBox="0 0 360 124" role="img" aria-label="Szakaszos tizedes tört eltolásos kivonásának vázlata" style={{ maxWidth, width: '100%', height: 'auto' }}>
      <rect x={10} y={8} width={340} height={108} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={32} y={38} fontSize={14} fontFamily="monospace" fontWeight={600} fill={SLATE}>
        {topLine}
      </text>
      <text x={32} y={64} fontSize={14} fontFamily="monospace" fontWeight={600} fill={SLATE}>
        {botLine}
      </text>
      <line x1={26} y1={76} x2={334} y2={76} stroke={SLATE} strokeWidth={1.8} />
      <text x={180} y={102} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        Kivonás után: x = ? (egyszerűsített tört)
      </text>
    </svg>
  );
}

/** Két rögzített ponttól mért távolságok összege: |x − a| + |x − b|. */
export function TwoPointDistanceSum({
  a = -3,
  b = 5,
  maxWidth = 440,
}: {
  a?: number;
  b?: number;
  maxWidth?: number;
}) {
  const minVal = a - 2;
  const maxVal = b + 2;
  const w = 440;
  const pad = 30;
  const xOf = (v: number) => pad + ((v - minVal) / (maxVal - minVal)) * (w - 2 * pad);
  const ticks: number[] = [];
  for (let v = minVal; v <= maxVal; v++) ticks.push(v);
  const xSample = a + (b - a) * 0.35;

  return (
    <svg viewBox={`0 0 ${w} 104`} role="img" aria-label={`Két ponttól (${fmt(a)} és ${fmt(b)}) mért távolságok összege`} style={{ maxWidth, width: '100%', height: 'auto' }}>
      <line x1={14} y1={64} x2={w - 12} y2={64} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${w - 12},64 ${w - 21},59.5 ${w - 21},68.5`} fill={SLATE} />
      {ticks.map((v) => (
        <g key={v}>
          <line x1={xOf(v)} y1={59} x2={xOf(v)} y2={69} stroke={MUTED} strokeWidth={1.2} />
          <text x={xOf(v)} y={86} textAnchor="middle" fontSize={11} fill={v === a || v === b ? DARK_PURPLE : MUTED} fontWeight={v === a || v === b ? 700 : 400}>
            {fmt(v)}
          </text>
        </g>
      ))}
      <path d={`M ${xOf(a)} 56 Q ${(xOf(a) + xOf(xSample)) / 2} 22 ${xOf(xSample)} 56`} fill="none" stroke={PURPLE} strokeWidth={1.8} strokeDasharray="4 3" />
      <path d={`M ${xOf(xSample)} 56 Q ${(xOf(xSample) + xOf(b)) / 2} 22 ${xOf(b)} 56`} fill="none" stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />
      <text x={(xOf(a) + xOf(xSample)) / 2} y={32} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        d₁
      </text>
      <text x={(xOf(xSample) + xOf(b)) / 2} y={32} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        d₂
      </text>
      <circle cx={xOf(a)} cy={64} r={5} fill={PURPLE} />
      <circle cx={xOf(b)} cy={64} r={5} fill={INDIGO} />
      <circle cx={xOf(xSample)} cy={64} r={4.5} fill={ROSE} />
      <text x={xOf(xSample)} y={52} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        x
      </text>
    </svg>
  );
}

/** V-alakú abszolútérték-grafikon y = |x − a| + b és egy y = c egyenes metszése. */
export function AbsGraphVShape({
  vx = 2,
  vy = -1,
  lineY = 3,
  maxWidth = 360,
}: {
  vx?: number;
  vy?: number;
  lineY?: number;
  maxWidth?: number;
}) {
  const w = 360;
  const h = 210;
  const minX = -3;
  const maxX = 7;
  const minY = -2;
  const maxY = 5;
  const pad = 28;
  const xOf = (x: number) => pad + ((x - minX) / (maxX - minX)) * (w - 2 * pad);
  const yOf = (y: number) => h - pad - ((y - minY) / (maxY - minY)) * (h - 2 * pad);

  const xs = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];
  const ys = [-2, -1, 0, 1, 2, 3, 4, 5];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Abszolútérték-függvény grafikonja és vízszintes egyenes metszése" style={{ maxWidth, width: '100%', height: 'auto' }}>
      {xs.map((x) => (
        <line key={`gx-${x}`} x1={xOf(x)} y1={yOf(minY)} x2={xOf(x)} y2={yOf(maxY)} stroke={GRID} strokeWidth={1} />
      ))}
      {ys.map((y) => (
        <line key={`gy-${y}`} x1={xOf(minX)} y1={yOf(y)} x2={xOf(maxX)} y2={yOf(y)} stroke={GRID} strokeWidth={1} />
      ))}
      {/* Tengelyek */}
      <line x1={xOf(minX)} y1={yOf(0)} x2={xOf(maxX)} y2={yOf(0)} stroke={SLATE} strokeWidth={1.6} />
      <line x1={xOf(0)} y1={yOf(minY)} x2={xOf(0)} y2={yOf(maxY)} stroke={SLATE} strokeWidth={1.6} />
      <text x={xOf(maxX) - 6} y={yOf(0) + 14} fontSize={11} fill={SLATE} fontWeight={600}>x</text>
      <text x={xOf(0) + 8} y={yOf(maxY) + 10} fontSize={11} fill={SLATE} fontWeight={600}>y</text>

      {/* y = |x - vx| + vy */}
      <polyline
        points={`${xOf(minX)},${yOf(Math.abs(minX - vx) + vy)} ${xOf(vx)},${yOf(vy)} ${xOf(maxX)},${yOf(Math.abs(maxX - vx) + vy)}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.4}
      />
      {/* Vízszintes egyenes y = lineY */}
      <line x1={xOf(minX)} y1={yOf(lineY)} x2={xOf(maxX)} y2={yOf(lineY)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 4" />
      <text x={xOf(maxX) - 4} y={yOf(lineY) - 6} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        y = {fmt(lineY)}
      </text>
      {/* Csúcs */}
      <circle cx={xOf(vx)} cy={yOf(vy)} r={4.5} fill={PURPLE} />
      <text x={xOf(vx) + 8} y={yOf(vy) + 12} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        ({fmt(vx)}; {fmt(vy)})
      </text>
    </svg>
  );
}

/** Indirekt bizonyítás lépés-vázlata egy hiányzó („?”) elemmel. */
export function ProofStepHighlight({ maxWidth = 460 }: { maxWidth?: number }) {
  const boxes = [
    { x: 10, t: '1. Feltevés', s: '√p = m/n, ???', hl: true },
    { x: 124, t: '2. Négyzet', s: 'm² = p · n²', hl: false },
    { x: 238, t: '3. Oszthatóság', s: 'p | m ⇒ m = pk', hl: false },
    { x: 352, t: '4. Ellentmondás', s: 'p | m és p | n', hl: false },
  ];
  return (
    <svg viewBox="0 0 460 76" role="img" aria-label="Indirekt bizonyítás négy lépésének vázlata hiányzó feltétellel" style={{ maxWidth, width: '100%', height: 'auto' }}>
      {boxes.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={10} width={98} height={54} rx={7} fill={b.hl ? '#fff1f2' : LILAC} stroke={b.hl ? ROSE : PURPLE} strokeWidth={1.6} />
          <text x={b.x + 49} y={30} textAnchor="middle" fontSize={11} fontWeight={700} fill={b.hl ? ROSE : DARK_PURPLE}>
            {b.t}
          </text>
          <text x={b.x + 49} y={50} textAnchor="middle" fontSize={10.5} fill={b.hl ? ROSE : DARK_INDIGO} fontWeight={b.hl ? 700 : 500}>
            {b.s}
          </text>
          {i < 3 && (
            <>
              <line x1={b.x + 98} y1={37} x2={b.x + 112} y2={37} stroke={SLATE} strokeWidth={1.6} />
              <polygon points={`${b.x + 114},37 ${b.x + 108},33.5 ${b.x + 108},40.5`} fill={SLATE} />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
