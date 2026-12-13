/** 12.3 Szinusz- és koszinusztétel – emelt szintű kvíz saját ábrái (nem árulják el a megoldást). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';

function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 12,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
}) {
  const lu = Math.hypot(ux, uy) || 1;
  const lw = Math.hypot(wx, wy) || 1;
  const u1x = ux / lu;
  const u1y = uy / lu;
  const w1x = wx / lw;
  const w1y = wy / lw;
  const p1x = vx + u1x * r;
  const p1y = vy + u1y * r;
  const p2x = vx + w1x * r;
  const p2y = vy + w1y * r;
  const cross = u1x * w1y - u1y * w1x;
  const sweep = cross >= 0 ? 1 : 0;
  const bx = u1x + w1x;
  const by = u1y + w1y;
  const lb = Math.hypot(bx, by) || 1;
  const dotX = vx + (bx / lb) * (r * 0.52);
  const dotY = vy + (by / lb) * (r * 0.52);
  return (
    <g>
      <path d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`} fill="none" stroke={color} strokeWidth={1.4} />
      <circle cx={dotX.toFixed(1)} cy={dotY.toFixed(1)} r={2.2} fill={color} />
    </g>
  );
}

function angleArc(vx: number, vy: number, p1x: number, p1y: number, p2x: number, p2y: number, r: number) {
  const a1 = Math.atan2(p1y - vy, p1x - vx);
  const a2 = Math.atan2(p2y - vy, p2x - vx);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const sweep = diff >= 0 ? 1 : 0;
  const sx = vx + r * Math.cos(a1);
  const sy = vy + r * Math.sin(a1);
  const ex = vx + r * Math.cos(a2);
  const ey = vy + r * Math.sin(a2);
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

/** 1. Kétértelmű eset vázlat (a körív szaggatott, nem árulja el a megoldások számát). */
export function EmeltAmbiguousFig({
  sideB = 'b = 10',
  sideA = 'a = 7',
  angle = '30°',
  maxWidth = 340,
}: {
  sideB?: string;
  sideA?: string;
  angle?: string;
  maxWidth?: number;
}) {
  const A = { x: 42, y: 162 };
  const C = { x: 186, y: 62 };
  return (
    <svg viewBox="0 0 340 194" role="img" aria-label="OOsz eset vázlata két adott oldallal és egy szöggel" style={{ maxWidth }}>
      <line x1={A.x} y1={A.y} x2={310} y2={A.y} stroke={SLATE} strokeWidth={1.8} strokeDasharray="6 4" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={C.x} y1={C.y} x2={252} y2={152} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <path d={angleArc(A.x, A.y, 310, A.y, C.x, C.y, 30)} fill="none" stroke={PURPLE} strokeWidth={2} />
      <circle cx={A.x} cy={A.y} r={3.5} fill={SLATE} />
      <circle cx={C.x} cy={C.y} r={3.5} fill={SLATE} />
      <text x={A.x - 14} y={A.y + 8} fontSize={13.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={C.x - 4} y={C.y - 10} fontSize={13.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={100} y={102} textAnchor="end" fontSize={13} fontWeight={700} fill={PURPLE}>{sideB}</text>
      <text x={232} y={104} fontSize={13} fontWeight={700} fill={ROSE}>{sideA}</text>
      <text x={A.x + 36} y={A.y - 8} fontSize={12.5} fontWeight={700} fill={PURPLE}>{angle}</text>
      <text x={274} y={180} fontSize={11.5} fill={MUTED}>B = ?</text>
    </svg>
  );
}

/** 2. Húrnégyszög körülírt körrel és szaggatott átlóval. */
export function EmeltCyclicQuadFig({
  ab = '3',
  bc = '4',
  cd = '5',
  da = '6',
  maxWidth = 300,
}: {
  ab?: string;
  bc?: string;
  cd?: string;
  da?: string;
  maxWidth?: number;
}) {
  const O = { x: 150, y: 108 };
  const R = 82;
  const pt = (deg: number) => ({
    x: O.x + R * Math.cos((deg * Math.PI) / 180),
    y: O.y + R * Math.sin((deg * Math.PI) / 180),
  });
  const A = pt(150);
  const B = pt(45);
  const C = pt(-25);
  const D = pt(-120);
  return (
    <svg viewBox="0 0 300 214" role="img" aria-label="Húrnégyszög oldalai és átlója" style={{ maxWidth }}>
      <circle cx={O.x} cy={O.y} r={R} fill={LILAC} fillOpacity={0.22} stroke={PURPLE} strokeWidth={1.6} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <path d={angleArc(A.x, A.y, B.x, B.y, D.x, D.y, 20)} fill="none" stroke={TEAL} strokeWidth={2} />
      {[A, B, C, D].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.2} fill={SLATE} />
      ))}
      <text x={A.x - 16} y={A.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 10} y={D.y - 8} fontSize={13} fontWeight={700} fill={SLATE}>D</text>
      <text x={144} y={176} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>{ab}</text>
      <text x={228} y={124} fontSize={13} fontWeight={700} fill={INDIGO}>{bc}</text>
      <text x={176} y={48} fontSize={13} fontWeight={700} fill={INDIGO}>{cd}</text>
      <text x={78} y={88} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>{da}</text>
      <text x={A.x + 22} y={A.y - 8} fontSize={12} fontWeight={700} fill={TEAL}>α</text>
    </svg>
  );
}

/** 3. Súlyvonal egy háromszögben. */
export function EmeltMedianFig({
  sideA = '6',
  sideB = '8',
  sideC = '10',
  maxWidth = 340,
}: {
  sideA?: string;
  sideB?: string;
  sideC?: string;
  maxWidth?: number;
}) {
  const A = { x: 46, y: 168 };
  const B = { x: 294, y: 168 };
  const C = { x: 122, y: 40 };
  const F = { x: (A.x + B.x) / 2, y: A.y };
  return (
    <svg viewBox="0 0 340 198" role="img" aria-label="Háromszög súlyvonala" style={{ maxWidth }}>
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={TEAL_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      <line x1={C.x} y1={C.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 3" />
      {[A, B, C, F].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.4} fill={i === 3 ? ROSE : SLATE} />
      ))}
      <text x={A.x - 14} y={A.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x - 4} y={C.y - 10} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={F.x - 4} y={F.y + 16} fontSize={12.5} fontWeight={700} fill={ROSE}>F</text>
      <text x={222} y={96} fontSize={13} fontWeight={700} fill={SLATE}>{sideA}</text>
      <text x={72} y={98} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>{sideB}</text>
      <text x={170} y={190} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={MUTED}>AB = {sideC}</text>
      <text x={156} y={108} fontSize={13} fontWeight={700} fill={ROSE}>s = ?</text>
    </svg>
  );
}

/** 4. Körülírt kör átmérővel (bizonyítási ábra, magyar derékszög-jelöléssel). */
export function EmeltCircumProofFig({ maxWidth = 300 }: { maxWidth?: number }) {
  const O = { x: 150, y: 108 };
  const R = 80;
  const pt = (deg: number) => ({
    x: O.x + R * Math.cos((deg * Math.PI) / 180),
    y: O.y + R * Math.sin((deg * Math.PI) / 180),
  });
  const A = pt(-110);
  const B = pt(150);
  const C = pt(26);
  const Aprime = pt(206);
  return (
    <svg viewBox="0 0 300 214" role="img" aria-label="Szinusztétel bizonyítása körülírt körrel" style={{ maxWidth }}>
      <circle cx={O.x} cy={O.y} r={R} fill={LILAC} fillOpacity={0.22} stroke={PURPLE} strokeWidth={1.6} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.3} stroke={INDIGO} strokeWidth={2} />
      <line x1={C.x} y1={C.y} x2={Aprime.x} y2={Aprime.y} stroke={TEAL} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={Aprime.x} y1={Aprime.y} x2={B.x} y2={B.y} stroke={TEAL} strokeWidth={1.8} strokeDasharray="4 3" />
      <RightAngleMark vx={B.x} vy={B.y} ux={Aprime.x - B.x} uy={Aprime.y - B.y} wx={C.x - B.x} wy={C.y - B.y} r={12} color={TEAL} />
      <circle cx={O.x} cy={O.y} r={3} fill={PURPLE} />
      <text x={O.x + 5} y={O.y - 6} fontSize={12} fontWeight={700} fill={PURPLE}>O</text>
      <text x={A.x - 4} y={A.y - 8} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x - 16} y={B.y + 10} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={Aprime.x - 20} y={Aprime.y - 4} fontSize={13} fontWeight={700} fill={TEAL}>A′</text>
      <text x={152} y={162} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={182} y={118} fontSize={12} fontWeight={700} fill={TEAL}>2R</text>
    </svg>
  );
}

/** 5. Gúla két szomszédos oldallapjának metszeti háromszöge (hajlásszög φ). */
export function EmeltPyramidSectionFig({
  leg = 'm',
  base = 'd',
  maxWidth = 320,
}: {
  leg?: string;
  base?: string;
  maxWidth?: number;
}) {
  const A = { x: 46, y: 158 };
  const C = { x: 274, y: 158 };
  const P = { x: 160, y: 58 };
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="Oldallapok hajlásszögét adó egyenlő szárú metszeti háromszög" style={{ maxWidth }}>
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${P.x},${P.y}`} fill={LILAC} fillOpacity={0.45} stroke={PURPLE} strokeWidth={2.2} />
      <path d={angleArc(P.x, P.y, A.x, A.y, C.x, C.y, 26)} fill="none" stroke={ROSE} strokeWidth={2.2} />
      {[A, C, P].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}
      <text x={A.x - 14} y={A.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={C.x + 8} y={C.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={P.x - 4} y={P.y - 10} fontSize={13} fontWeight={700} fill={SLATE}>P</text>
      <text x={92} y={102} textAnchor="end" fontSize={13} fontWeight={700} fill={PURPLE}>{leg}</text>
      <text x={228} y={102} fontSize={13} fontWeight={700} fill={PURPLE}>{leg}</text>
      <text x={160} y={178} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>{base}</text>
      <text x={P.x - 4} y={P.y + 42} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ROSE}>φ = ?</text>
    </svg>
  );
}
