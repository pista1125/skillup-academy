/** 12.3 Szinusz- és koszinusztétel – középszintű kvíz saját ábrái (nem árulják el a megoldást). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';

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

/** 1. Általános háromszög testreszabható feliratokkal. */
export function KozepTriangleFig({
  sideA = '',
  sideB = '',
  sideC = '',
  angleA = '',
  angleB = '',
  angleC = '',
  maxWidth = 340,
}: {
  sideA?: string;
  sideB?: string;
  sideC?: string;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  maxWidth?: number;
}) {
  const A = { x: 48, y: 170 };
  const B = { x: 296, y: 170 };
  const C = { x: 132, y: 36 };
  return (
    <svg viewBox="0 0 340 202" role="img" aria-label="Háromszög megadott oldalai és szögei" style={{ maxWidth }}>
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      {angleA && <path d={angleArc(A.x, A.y, B.x, B.y, C.x, C.y, 26)} fill="none" stroke={ROSE} strokeWidth={2} />}
      {angleB && <path d={angleArc(B.x, B.y, C.x, C.y, A.x, A.y, 28)} fill="none" stroke={TEAL} strokeWidth={2} />}
      {angleC && <path d={angleArc(C.x, C.y, A.x, A.y, B.x, B.y, 24)} fill="none" stroke={PURPLE} strokeWidth={2} />}
      {[A, B, C].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}
      <text x={A.x - 15} y={A.y + 8} fontSize={13.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 8} fontSize={13.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x - 4} y={C.y - 10} fontSize={13.5} fontWeight={700} fill={SLATE}>C</text>
      {sideA && <text x={224} y={96} fontSize={13.5} fontWeight={700} fill={ROSE}>{sideA}</text>}
      {sideB && <text x={78} y={98} textAnchor="end" fontSize={13.5} fontWeight={700} fill={TEAL}>{sideB}</text>}
      {sideC && <text x={172} y={191} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PURPLE}>{sideC}</text>}
      {angleA && <text x={A.x + 30} y={A.y - 10} fontSize={12.5} fontWeight={700} fill={ROSE}>{angleA}</text>}
      {angleB && <text x={B.x - 52} y={B.y - 10} fontSize={12.5} fontWeight={700} fill={TEAL}>{angleB}</text>}
      {angleC && <text x={C.x + 6} y={C.y + 36} fontSize={12.5} fontWeight={700} fill={PURPLE}>{angleC}</text>}
    </svg>
  );
}

/** 2. Köré írt kör sugara egy oldalból és a szemközti szögből. */
export function KozepCircumcircleFig({
  sideLabel = 'a = 14 cm',
  angleLabel = '30°',
  maxWidth = 300,
}: {
  sideLabel?: string;
  angleLabel?: string;
  maxWidth?: number;
}) {
  const O = { x: 150, y: 108 };
  const R = 82;
  const pt = (deg: number) => ({
    x: O.x + R * Math.cos((deg * Math.PI) / 180),
    y: O.y + R * Math.sin((deg * Math.PI) / 180),
  });
  const A = pt(-105);
  const B = pt(152);
  const C = pt(28);
  return (
    <svg viewBox="0 0 300 214" role="img" aria-label="Háromszög köré írt körrel" style={{ maxWidth }}>
      <circle cx={O.x} cy={O.y} r={R} fill={LILAC} fillOpacity={0.25} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.5} />
      <line x1={O.x} y1={O.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <path d={angleArc(A.x, A.y, B.x, B.y, C.x, C.y, 24)} fill="none" stroke={ROSE} strokeWidth={2} />
      <circle cx={O.x} cy={O.y} r={3.2} fill={PURPLE} />
      <text x={O.x - 14} y={O.y - 4} fontSize={12.5} fontWeight={700} fill={PURPLE}>O</text>
      <text x={190} y={120} fontSize={12.5} fontWeight={700} fill={PURPLE}>R = ?</text>
      <text x={A.x + 2} y={A.y + 38} fontSize={12.5} fontWeight={700} fill={ROSE}>{angleLabel}</text>
      <text x={150} y={165} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>{sideLabel}</text>
    </svg>
  );
}

/** 3. Paralelogramma adott oldalakkal és szöggel. */
export function KozepParallelogramFig({
  sideA = '10 cm',
  sideB = '6 cm',
  angle = '120°',
  maxWidth = 340,
}: {
  sideA?: string;
  sideB?: string;
  angle?: string;
  maxWidth?: number;
}) {
  const A = { x: 46, y: 150 };
  const B = { x: 242, y: 150 };
  const C = { x: 294, y: 50 };
  const D = { x: 98, y: 50 };
  return (
    <svg viewBox="0 0 340 184" role="img" aria-label="Paralelogramma oldalai és szöge" style={{ maxWidth }}>
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={TEAL_BG} fillOpacity={0.4} stroke={TEAL} strokeWidth={2.2} />
      <path d={angleArc(D.x, D.y, A.x, A.y, C.x, C.y, 24)} fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={144} y={172} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>{sideA}</text>
      <text x={58} y={102} textAnchor="end" fontSize={13.5} fontWeight={700} fill={SLATE}>{sideB}</text>
      <text x={D.x + 14} y={D.y + 32} fontSize={12.5} fontWeight={700} fill={ROSE}>{angle}</text>
    </svg>
  );
}

/** 4. Négyszög átlós felbontással. */
export function KozepQuadFig({
  ab = '6 cm',
  da = '8 cm',
  bc = '7 cm',
  cd = '5 cm',
  angleA = '60°',
  maxWidth = 340,
}: {
  ab?: string;
  da?: string;
  bc?: string;
  cd?: string;
  angleA?: string;
  maxWidth?: number;
}) {
  const A = { x: 40, y: 146 };
  const B = { x: 210, y: 170 };
  const C = { x: 298, y: 66 };
  const D = { x: 102, y: 36 };
  return (
    <svg viewBox="0 0 340 198" role="img" aria-label="Négyszög átlós felbontással" style={{ maxWidth }}>
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${D.x},${D.y}`} fill={INDIGO_BG} fillOpacity={0.4} />
      <polygon points={`${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={TEAL_BG} fillOpacity={0.4} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill="none" stroke={SLATE} strokeWidth={2} />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <path d={angleArc(A.x, A.y, B.x, B.y, D.x, D.y, 22)} fill="none" stroke={INDIGO} strokeWidth={2} />
      <text x={A.x - 14} y={A.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 12} y={D.y - 6} fontSize={13} fontWeight={700} fill={SLATE}>D</text>
      <text x={122} y={176} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>{ab}</text>
      <text x={58} y={90} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>{da}</text>
      <text x={266} y={128} fontSize={12.5} fontWeight={700} fill={TEAL}>{bc}</text>
      <text x={204} y={40} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>{cd}</text>
      <text x={A.x + 26} y={A.y - 8} fontSize={12} fontWeight={700} fill={INDIGO}>{angleA}</text>
      <text x={164} y={102} fontSize={12} fontWeight={700} fill={ROSE}>BD = ?</text>
    </svg>
  );
}

/** 5. Két hajó indul egy kikötőből adott szöggel. */
export function KozepShipsFig({
  d1 = '15 km',
  d2 = '24 km',
  angle = '60°',
  maxWidth = 340,
}: {
  d1?: string;
  d2?: string;
  angle?: string;
  maxWidth?: number;
}) {
  const K = { x: 46, y: 158 };
  const H1 = { x: 274, y: 158 };
  const H2 = { x: 184, y: 38 };
  return (
    <svg viewBox="0 0 340 188" role="img" aria-label="Két hajó távolsága egy kikötőből indulva" style={{ maxWidth }}>
      <line x1={K.x} y1={K.y} x2={H1.x} y2={H1.y} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={K.x} y1={K.y} x2={H2.x} y2={H2.y} stroke={TEAL} strokeWidth={2.4} />
      <line x1={H1.x} y1={H1.y} x2={H2.x} y2={H2.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <path d={angleArc(K.x, K.y, H1.x, H1.y, H2.x, H2.y, 28)} fill="none" stroke={PURPLE} strokeWidth={2} />
      {[K, H1, H2].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4} fill={i === 0 ? PURPLE : SLATE} />
      ))}
      <text x={K.x - 16} y={K.y + 8} fontSize={13.5} fontWeight={700} fill={PURPLE}>K</text>
      <text x={H1.x + 8} y={H1.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>H₁</text>
      <text x={H2.x + 8} y={H2.y} fontSize={13} fontWeight={700} fill={SLATE}>H₂</text>
      <text x={160} y={178} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>{d2}</text>
      <text x={100} y={92} textAnchor="end" fontSize={13} fontWeight={700} fill={TEAL}>{d1}</text>
      <text x={242} y={96} fontSize={13} fontWeight={700} fill={ROSE}>d = ?</text>
      <text x={K.x + 34} y={K.y - 10} fontSize={12.5} fontWeight={700} fill={PURPLE}>{angle}</text>
    </svg>
  );
}
