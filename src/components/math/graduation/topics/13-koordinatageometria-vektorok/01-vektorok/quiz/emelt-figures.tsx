/** 13.1 Vektorok – emelt szintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const AMBER_BG = '#fef3c7';
const LILAC = '#ede9fe';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

function angleArc(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r: number,
  color: string,
  fill = 'none',
) {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;
  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;
  if (fill !== 'none') {
    return (
      <g>
        <path
          d={`M ${vx} ${vy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.7}
        />
        <path
          d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
          fill="none"
          stroke={color}
          strokeWidth={1.6}
        />
      </g>
    );
  }
  return (
    <path
      d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
    />
  );
}

function vectorArrow(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 2.4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const headLen = 9;
  const headHalf = 3.8;
  const baseX = x2 - ux * headLen;
  const baseY = y2 - uy * headLen;
  return (
    <g>
      <line x1={x1} y1={y1} x2={baseX} y2={baseY} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <polygon
        points={`${x2.toFixed(1)},${y2.toFixed(1)} ${(baseX - uy * headHalf).toFixed(1)},${(baseY + ux * headHalf).toFixed(1)} ${(baseX + uy * headHalf).toFixed(1)},${(baseY - ux * headHalf).toFixed(1)}`}
        fill={color}
      />
    </g>
  );
}

/** 1. Paralelogramma felezőpontjába mutató vektor felbontása (vek-e-01). */
export function QuizEmeltDecompFigure() {
  const A = { x: 48, y: 152 };
  const B = { x: 184, y: 152 };
  const D = { x: 102, y: 52 };
  const C = { x: 238, y: 52 };
  const F = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };

  return (
    <svg
      viewBox="0 0 300 185"
      role="img"
      aria-label="ABCD paralelogramma AB = a és AD = b oldalvektorokkal, a BC oldal F felezőpontjába mutató ismeretlen AF vektorral"
      style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={INDIGO_BG} opacity={0.4} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.5} />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.5} />

      {vectorArrow(A.x, A.y, B.x, B.y, INDIGO, 2.5)}
      {vectorArrow(A.x, A.y, D.x, D.y, EMERALD, 2.5)}
      {vectorArrow(A.x, A.y, F.x, F.y, PURPLE, 2.7)}

      <circle cx={F.x} cy={F.y} r={3.8} fill={DARK_PURPLE} />
      <text x={A.x - 14} y={A.y + 14} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 14} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 6} y={C.y - 4} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 14} y={D.y - 4} fontSize={12} fontWeight={700} fill={SLATE}>D</text>
      <text x={F.x + 10} y={F.y + 4} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>F</text>

      <text x={116} y={170} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={64} y={98} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>b</text>
      <text x={132} y={118} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>?</text>
    </svg>
  );
}

/** 2. 3D vektor téglatestben (vek-e-04). */
export function QuizEmelt3DVecFigure() {
  const O = { x: 115, y: 138 };
  const vx = { x: -45, y: 30 };
  const vy = { x: 105, y: 0 };
  const vz = { x: 0, y: -88 };
  const p = (a: number, b: number, c: number) => ({
    x: O.x + a * vx.x + b * vy.x + c * vz.x,
    y: O.y + a * vx.y + b * vy.y + c * vz.y,
  });

  const P000 = p(0, 0, 0);
  const P100 = p(1, 0, 0);
  const P010 = p(0, 1, 0);
  const P110 = p(1, 1, 0);
  const P001 = p(0, 0, 1);
  const P101 = p(1, 0, 1);
  const P011 = p(0, 1, 1);
  const P111 = p(1, 1, 1);

  return (
    <svg
      viewBox="0 0 290 190"
      role="img"
      aria-label="Térbeli v = (2; 3; 6) vektor a háromdimenziós koordináta-rendszerben"
      style={{ width: '100%', maxWidth: 290, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {vectorArrow(P000.x, P000.y, p(1.4, 0, 0).x, p(1.4, 0, 0).y, SLATE, 1.4)}
      {vectorArrow(P000.x, P000.y, p(0, 1.35, 0).x, p(0, 1.35, 0).y, SLATE, 1.4)}
      {vectorArrow(P000.x, P000.y, p(0, 0, 1.35).x, p(0, 0, 1.35).y, SLATE, 1.4)}
      <text x={p(1.48, 0, 0).x - 2} y={p(1.48, 0, 0).y + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>
      <text x={p(0, 1.42, 0).x} y={p(0, 1.42, 0).y + 4} fontSize={11} fontWeight={700} fill={SLATE}>y</text>
      <text x={p(0, 0, 1.4).x - 12} y={p(0, 0, 1.4).y + 4} fontSize={11} fontWeight={700} fill={SLATE}>z</text>

      <line x1={P100.x} y1={P100.y} x2={P110.x} y2={P110.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P010.x} y1={P010.y} x2={P110.x} y2={P110.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P001.x} y1={P001.y} x2={P101.x} y2={P101.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P001.x} y1={P001.y} x2={P011.x} y2={P011.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P100.x} y1={P100.y} x2={P101.x} y2={P101.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P010.x} y1={P010.y} x2={P011.x} y2={P011.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P101.x} y1={P101.y} x2={P111.x} y2={P111.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P011.x} y1={P011.y} x2={P111.x} y2={P111.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P110.x} y1={P110.y} x2={P111.x} y2={P111.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />

      {vectorArrow(P000.x, P000.y, P111.x, P111.y, PURPLE, 2.8)}
      <text x={P111.x + 8} y={P111.y - 4} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>v = (2; 3; 6)</text>
      <text x={154} y={120} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>|v| = ?</text>
    </svg>
  );
}

/** 3. Két vektor összegének hossza (vek-e-12). */
export function QuizEmeltSumLengthFigure() {
  const O = { x: 45, y: 145 };
  const A = { x: 180, y: 145 };
  const B = { x: 112, y: 45 };
  const S = { x: 247, y: 45 };

  return (
    <svg
      viewBox="0 0 300 175"
      role="img"
      aria-label="Két 60 fokos szöget bezáró vektor, |a| = 3 és |b| = 5, valamint az ismeretlen hosszúságú a + b összegvektor"
      style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <polygon points={`${O.x},${O.y} ${A.x},${A.y} ${S.x},${S.y} ${B.x},${B.y}`} fill={LILAC} opacity={0.45} />
      {angleArc(O.x, O.y, A.x, A.y, B.x, B.y, 34, AMBER, AMBER_BG)}
      <line x1={A.x} y1={A.y} x2={S.x} y2={S.y} stroke={EMERALD} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={B.x} y1={B.y} x2={S.x} y2={S.y} stroke={INDIGO} strokeWidth={1.3} strokeDasharray="4 3" />

      {vectorArrow(O.x, O.y, A.x, A.y, INDIGO, 2.5)}
      {vectorArrow(O.x, O.y, B.x, B.y, EMERALD, 2.5)}
      {vectorArrow(O.x, O.y, S.x, S.y, PURPLE, 2.8)}

      <text x={112} y={163} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>|a| = 3</text>
      <text x={60} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>|b| = 5</text>
      <text x={88} y={131} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>60°</text>
      <text x={165} y={85} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>|a + b| = ?</text>
    </svg>
  );
}

/** 4. Kocka két lapátlójának hajlásszöge (vek-e-18). */
export function QuizEmeltCubeAngleFigure() {
  const A = { x: 75, y: 155 };
  const B = { x: 185, y: 155 };
  const D = { x: 118, y: 118 };
  const C = { x: 228, y: 118 };
  const E = { x: 75, y: 55 };
  const F = { x: 185, y: 55 };
  const H = { x: 118, y: 18 };
  const G = { x: 228, y: 18 };

  return (
    <svg
      viewBox="0 0 300 185"
      role="img"
      aria-label="ABCDEFGH kocka az AC és AF lapátlókkal és a köztük lévő ismeretlen γ hajlásszöggel"
      style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Hátsó élek */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={D.x} y1={D.y} x2={H.x} y2={H.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Látható élek */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={C.x} y1={C.y} x2={G.x} y2={G.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={E.x} y1={E.y} x2={F.x} y2={F.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={F.x} y1={F.y} x2={G.x} y2={G.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={G.x} y1={G.y} x2={H.x} y2={H.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={H.x} y1={H.y} x2={E.x} y2={E.y} stroke={SLATE} strokeWidth={1.6} />

      {angleArc(A.x, A.y, C.x, C.y, F.x, F.y, 34, AMBER, AMBER_BG)}
      {vectorArrow(A.x, A.y, C.x, C.y, INDIGO, 2.6)}
      {vectorArrow(A.x, A.y, F.x, F.y, ROSE, 2.6)}

      <text x={A.x - 14} y={A.y + 12} fontSize={11.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 12} fontSize={11.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>C</text>
      <text x={F.x + 6} y={F.y - 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>F</text>
      <text x={115} y={136} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>γ = ?</text>
    </svg>
  );
}

/** 5. Háromszög osztópontja vektorfelbontással (vek-e-24). */
export function QuizEmeltRatioFigure() {
  const O = { x: 45, y: 155 };
  const A = { x: 245, y: 155 };
  const B = { x: 115, y: 38 };
  // P osztja AB-t 1:2 arányban -> P = (2A + B)/3
  const P = { x: (2 * A.x + B.x) / 3, y: (2 * A.y + B.y) / 3 };

  return (
    <svg
      viewBox="0 0 300 185"
      role="img"
      aria-label="OAB háromszög, ahol a P pont az AB szakaszt 1:2 arányban osztja az A ponttól számítva"
      style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <polygon points={`${O.x},${O.y} ${A.x},${A.y} ${B.x},${B.y}`} fill={INDIGO_BG} opacity={0.35} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={1.6} />

      {vectorArrow(O.x, O.y, A.x, A.y, INDIGO, 2.5)}
      {vectorArrow(O.x, O.y, B.x, B.y, EMERALD, 2.5)}
      {vectorArrow(O.x, O.y, P.x, P.y, PURPLE, 2.7)}

      <circle cx={P.x} cy={P.y} r={4} fill={DARK_PURPLE} />
      <text x={O.x - 14} y={O.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>O</text>
      <text x={A.x + 6} y={A.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x - 4} y={B.y - 8} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={P.x + 8} y={P.y - 4} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>P</text>

      <text x={150} y={172} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={68} y={92} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>b</text>
      <text x={228} y={132} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>1</text>
      <text x={165} y={76} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>2</text>
    </svg>
  );
}
