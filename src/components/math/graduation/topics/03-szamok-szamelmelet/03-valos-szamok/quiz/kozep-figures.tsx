/** 3.3 Valós számok, abszolútérték – középszintű kvízábrák (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const INDIGO_BG = '#e0e7ff';
const DARK_INDIGO = '#312e81';

function fmt(v: number) {
  return String(v).replace('.', ',').replace('-', '−');
}

/** Számegyenes egy megjelölt „?” ponttal. */
export function NumberLineMysteryPoint({
  minVal = -1,
  maxVal = 4,
  pointVal = 2.24,
  label = 'P = ?',
  maxWidth = 420,
}: {
  minVal?: number;
  maxVal?: number;
  pointVal?: number;
  label?: string;
  maxWidth?: number;
}) {
  const w = 420;
  const pad = 32;
  const xOf = (v: number) => pad + ((v - minVal) / (maxVal - minVal)) * (w - 2 * pad);
  const ticks: number[] = [];
  for (let v = minVal; v <= maxVal; v++) ticks.push(v);

  return (
    <svg viewBox={`0 0 ${w} 86`} role="img" aria-label="Számegyenes megjelölt ismeretlen ponttal" style={{ maxWidth, width: '100%', height: 'auto' }}>
      <line x1={16} y1={50} x2={w - 12} y2={50} stroke={SLATE} strokeWidth={2} />
      <polygon points={`${w - 12},50 ${w - 21},45.5 ${w - 21},54.5`} fill={SLATE} />
      {ticks.map((v) => (
        <g key={v}>
          <line x1={xOf(v)} y1={44} x2={xOf(v)} y2={56} stroke={MUTED} strokeWidth={1.5} />
          <text x={xOf(v)} y={74} textAnchor="middle" fontSize={12} fill={SLATE} fontWeight={600}>
            {fmt(v)}
          </text>
        </g>
      ))}
      <circle cx={xOf(pointVal)} cy={50} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={xOf(pointVal)} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        {label}
      </text>
    </svg>
  );
}

/** Számegyenes intervallummal (abszolútértékes egyenlőtlenség felismeréséhez). */
export function IntervalNumberLine({
  minVal = -4,
  maxVal = 6,
  left = -1,
  right = 5,
  closed = true,
  outside = false,
  maxWidth = 440,
}: {
  minVal?: number;
  maxVal?: number;
  left?: number;
  right?: number;
  closed?: boolean;
  outside?: boolean;
  maxWidth?: number;
}) {
  const w = 440;
  const pad = 32;
  const xOf = (v: number) => pad + ((v - minVal) / (maxVal - minVal)) * (w - 2 * pad);
  const ticks: number[] = [];
  for (let v = minVal; v <= maxVal; v++) ticks.push(v);

  return (
    <svg viewBox={`0 0 ${w} 84`} role="img" aria-label="Megoldáshalmaz a számegyenesen" style={{ maxWidth, width: '100%', height: 'auto' }}>
      <line x1={16} y1={42} x2={w - 12} y2={42} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${w - 12},42 ${w - 21},37.5 ${w - 21},46.5`} fill={SLATE} />
      {outside ? (
        <>
          <line x1={20} y1={42} x2={xOf(left)} y2={42} stroke={PURPLE} strokeWidth={5.5} />
          <line x1={xOf(right)} y1={42} x2={w - 20} y2={42} stroke={PURPLE} strokeWidth={5.5} />
        </>
      ) : (
        <line x1={xOf(left)} y1={42} x2={xOf(right)} y2={42} stroke={PURPLE} strokeWidth={5.5} />
      )}
      {ticks.map((v) => (
        <g key={v}>
          <line x1={xOf(v)} y1={37} x2={xOf(v)} y2={47} stroke={MUTED} strokeWidth={1.2} />
          <text x={xOf(v)} y={66} textAnchor="middle" fontSize={11.5} fill={v === left || v === right ? DARK_INDIGO : MUTED} fontWeight={v === left || v === right ? 700 : 400}>
            {fmt(v)}
          </text>
        </g>
      ))}
      <circle cx={xOf(left)} cy={42} r={5.5} fill={closed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={xOf(right)} cy={42} r={5.5} fill={closed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.2} />
    </svg>
  );
}

/** Derékszögű háromszög átfogójának lehajtása a számegyenesre. */
export function RightTriangleDiag({
  a = 2,
  b = 1,
  maxWidth = 420,
}: {
  a?: number;
  b?: number;
  maxWidth?: number;
}) {
  const ox = 56;
  const oy = 148;
  const u = 86;
  const r = Math.hypot(a, b) * u;
  const px = ox + r;
  return (
    <svg viewBox="0 0 420 190" role="img" aria-label={`Derékszögű háromszög ${a} és ${b} befogókkal a számegyenesen`} style={{ maxWidth, width: '100%', height: 'auto' }}>
      <line x1={20} y1={oy} x2={398} y2={oy} stroke={SLATE} strokeWidth={2} />
      <polygon points="398,148 388,143 388,153" fill={SLATE} />
      <polygon points={`${ox},${oy} ${ox + a * u},${oy} ${ox + a * u},${oy - b * u}`} fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={1.8} />
      {/* Magyar derékszög-jelölés (negyedkörív + pont) */}
      <path d={`M ${ox + a * u - 16} ${oy} A 16 16 0 0 1 ${ox + a * u} ${oy - 16}`} fill="none" stroke={INDIGO} strokeWidth={1.4} />
      <circle cx={ox + a * u - 6.5} cy={oy - 6.5} r={2} fill={INDIGO} />
      <line x1={ox} y1={oy} x2={ox + a * u} y2={oy - b * u} stroke={PURPLE} strokeWidth={2.3} />
      <path d={`M ${ox + a * u} ${oy - b * u} A ${r} ${r} 0 0 1 ${px} ${oy}`} fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5 4" />
      <text x={ox + (a * u) / 2} y={oy + 18} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_INDIGO}>
        {a}
      </text>
      <text x={ox + a * u + 12} y={oy - (b * u) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_INDIGO}>
        {b}
      </text>
      <text x={ox + a * u * 0.44} y={oy - b * u * 0.62} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        d = ?
      </text>
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <line x1={ox + k * u} y1={oy - 5} x2={ox + k * u} y2={oy + 5} stroke={SLATE} strokeWidth={1.5} />
          <text x={ox + k * u} y={oy + 24} textAnchor="middle" fontSize={12} fill={SLATE}>
            {k}
          </text>
        </g>
      ))}
      <circle cx={px} cy={oy} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={px} y={oy + 38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        P = ?
      </text>
    </svg>
  );
}

/** Két pont közötti távolság a számegyenesen. */
export function DistanceBarLine({
  p1 = -5,
  p2 = 3,
  maxWidth = 420,
}: {
  p1?: number;
  p2?: number;
  maxWidth?: number;
}) {
  const minVal = p1 - 1;
  const maxVal = p2 + 1;
  const w = 420;
  const pad = 32;
  const xOf = (v: number) => pad + ((v - minVal) / (maxVal - minVal)) * (w - 2 * pad);
  const ticks: number[] = [];
  for (let v = minVal; v <= maxVal; v++) ticks.push(v);

  return (
    <svg viewBox={`0 0 ${w} 98`} role="img" aria-label={`A ${fmt(p1)} és ${fmt(p2)} pontok távolsága a számegyenesen`} style={{ maxWidth, width: '100%', height: 'auto' }}>
      <line x1={16} y1={60} x2={w - 12} y2={60} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${w - 12},60 ${w - 21},55.5 ${w - 21},64.5`} fill={SLATE} />
      {ticks.map((v) => (
        <g key={v}>
          <line x1={xOf(v)} y1={55} x2={xOf(v)} y2={65} stroke={MUTED} strokeWidth={1.2} />
          <text x={xOf(v)} y={82} textAnchor="middle" fontSize={11.5} fill={v === p1 || v === p2 ? DARK_INDIGO : MUTED} fontWeight={v === p1 || v === p2 ? 700 : 400}>
            {fmt(v)}
          </text>
        </g>
      ))}
      <path d={`M ${xOf(p1)} 52 Q ${(xOf(p1) + xOf(p2)) / 2} 14 ${xOf(p2)} 52`} fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={(xOf(p1) + xOf(p2)) / 2} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        d = ?
      </text>
      <circle cx={xOf(p1)} cy={60} r={5} fill={PURPLE} />
      <circle cx={xOf(p2)} cy={60} r={5} fill={PURPLE} />
    </svg>
  );
}
