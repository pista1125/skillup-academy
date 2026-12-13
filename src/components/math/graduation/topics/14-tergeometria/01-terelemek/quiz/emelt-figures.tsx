/** 14.1 Térelemek – emelt szintű gyakorló kvíz nem-spoileres SVG ábrái (magyar derékszög-jelöléssel). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const AMBER_BG = '#fef3c7';
const LILAC = '#ede9fe';
const EMERALD_BG = '#d1fae5';

function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 12,
  color = SLATE,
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

  const dotX = vx + 0.38 * r * (uAx + uBx);
  const dotY = vy + 0.38 * r * (uAy + uBy);

  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
      />
      <circle cx={dotX} cy={dotY} r={2} fill={color} />
    </g>
  );
}

/** 1. Két sík hajlásszöge (lapszög). */
export function QuizEmeltDihedralFigure() {
  const M1 = { x: 45, y: 175 };
  const M2 = { x: 155, y: 105 };
  const P = { x: 100, y: 140 };
  const A = { x: 245, y: 140 };
  const B = { x: 185, y: 52 };

  return (
    <svg
      viewBox="0 0 320 195"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két metsző sík m metszésvonala és a rá merőleges a és b egyenesek"
    >
      <polygon points={`${M1.x},${M1.y} ${M2.x},${M2.y} 300,105 190,175`} fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={1.4} />
      <polygon points={`${M1.x},${M1.y} ${M2.x},${M2.y} 235,22 125,92`} fill={LILAC} fillOpacity={0.58} stroke={PURPLE} strokeWidth={1.4} />

      <line x1={M1.x - 10} y1={M1.y + 6} x2={M2.x + 15} y2={M2.y - 10} stroke={SLATE} strokeWidth={2.6} />
      <line x1={P.x} y1={P.y} x2={A.x} y2={A.y} stroke={EMERALD} strokeWidth={2.5} />
      <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={2.5} />

      {rightAngleMark(P.x, P.y, M2.x, M2.y, A.x, A.y, 13, EMERALD)}
      {rightAngleMark(P.x, P.y, M1.x, M1.y, B.x, B.y, 12, ROSE)}

      <circle cx={P.x} cy={P.y} r={3.5} fill={SLATE} />
      <text x={M1.x - 18} y={M1.y + 15} fontSize={12.5} fontWeight={700} fill={SLATE}>m</text>
      <text x={A.x + 6} y={A.y + 4} fontSize={12.5} fontWeight={700} fill={EMERALD}>a</text>
      <text x={B.x + 6} y={B.y + 2} fontSize={12.5} fontWeight={700} fill={ROSE}>b</text>
      <text x={P.x + 36} y={P.y - 14} fontSize={13.5} fontWeight={700} fill={AMBER}>φ</text>
    </svg>
  );
}

/** 2. A három merőleges tétele. */
export function QuizEmeltThreePerpFigure() {
  const T = { x: 105, y: 140 };
  const P = { x: 105, y: 34 };
  const Q = { x: 215, y: 148 };
  const E1 = { x: 170, y: 180 };
  const E2 = { x: 275, y: 108 };

  return (
    <svg
      viewBox="0 0 325 195"
      style={{ width: '100%', maxWidth: 325, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A három merőleges tétele: PT merőleges az S síkra, TQ és PQ merőleges az e egyenesre"
    >
      <polygon points="22,184 95,98 308,98 235,184" fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={1.4} />
      <polygon points={`${P.x},${P.y} ${T.x},${T.y} ${Q.x},${Q.y}`} fill={EMERALD_BG} fillOpacity={0.5} />

      <line x1={E1.x} y1={E1.y} x2={E2.x} y2={E2.y} stroke={SLATE} strokeWidth={2.4} />
      <line x1={P.x} y1={P.y} x2={T.x} y2={T.y} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={T.x} y1={T.y} x2={Q.x} y2={Q.y} stroke={EMERALD} strokeWidth={2.5} />
      <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke={ROSE} strokeWidth={2.5} />

      {rightAngleMark(T.x, T.y, P.x, P.y, Q.x, Q.y, 13, PURPLE)}
      {rightAngleMark(Q.x, Q.y, T.x, T.y, E2.x, E2.y, 13, EMERALD)}
      {rightAngleMark(Q.x, Q.y, P.x, P.y, E1.x, E1.y, 12, ROSE)}

      {[P, T, Q].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={3.5} fill={SLATE} />
      ))}
      <text x={P.x - 15} y={P.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>P</text>
      <text x={T.x - 15} y={T.y + 6} fontSize={12.5} fontWeight={700} fill={SLATE}>T</text>
      <text x={Q.x + 8} y={Q.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>Q</text>
      <text x={E2.x + 6} y={E2.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>e</text>
    </svg>
  );
}

/** 3. Szabályos négyoldalú gúla oldallap-alaplap hajlásszöge (MTF háromszög). */
export function QuizEmeltPyramidFaceAngleFigure() {
  const A = { x: 55, y: 170 };
  const B = { x: 195, y: 170 };
  const C = { x: 255, y: 130 };
  const D = { x: 115, y: 130 };
  const T = { x: 155, y: 150 };
  const F = { x: 225, y: 150 }; // BC felezőpont
  const M = { x: 155, y: 28 };

  return (
    <svg
      viewBox="0 0 315 200"
      style={{ width: '100%', maxWidth: 315, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Szabályos négyoldalú gúla az MTF derékszögű háromszöggel az oldallap hajlásszögéhez"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={INDIGO_BG} fillOpacity={0.45} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${M.x},${M.y} ${T.x},${T.y} ${F.x},${F.y}`} fill={AMBER_BG} fillOpacity={0.65} />

      <line x1={D.x} y1={D.y} x2={M.x} y2={M.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={B.x} y1={B.y} x2={M.x} y2={M.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} stroke={SLATE} strokeWidth={1.6} />

      <line x1={T.x} y1={T.y} x2={M.x} y2={M.y} stroke={PURPLE} strokeWidth={2.6} />
      <line x1={T.x} y1={T.y} x2={F.x} y2={F.y} stroke={EMERALD} strokeWidth={2.6} />
      <line x1={M.x} y1={M.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={2.8} />

      {rightAngleMark(T.x, T.y, M.x, M.y, F.x, F.y, 13, SLATE)}

      {[A, B, C, D, T, F, M].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={3} fill={SLATE} />
      ))}
      <text x={T.x - 14} y={T.y + 12} fontSize={12} fontWeight={700} fill={PURPLE}>T</text>
      <text x={F.x + 8} y={F.y + 8} fontSize={12} fontWeight={700} fill={EMERALD}>F</text>
      <text x={M.x - 5} y={M.y - 8} fontSize={12.5} fontWeight={700} fill={SLATE}>M</text>
      <text x={140} y={96} fontSize={12} fontWeight={700} fill={PURPLE}>m</text>
      <text x={198} y={88} fontSize={12} fontWeight={700} fill={ROSE}>
        m<tspan dy="3" fontSize="9.5">o</tspan>
      </text>
      <text x={186} y={165} fontSize={12} fontWeight={700} fill={EMERALD}>r</text>
    </svg>
  );
}

/** 4. Kocka AC és BF kitérő egyenesekkel. */
export function QuizEmeltCubeSkewFigure() {
  const A = { x: 65, y: 175 };
  const B = { x: 185, y: 175 };
  const C = { x: 240, y: 132 };
  const D = { x: 120, y: 132 };
  const E = { x: 65, y: 60 };
  const F = { x: 185, y: 60 };
  const G = { x: 240, y: 17 };
  const H = { x: 120, y: 17 };

  return (
    <svg
      viewBox="0 0 310 205"
      style={{ width: '100%', maxWidth: 310, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="ABCDEFGH kocka a kiemelt AC alapátlóval és BF függőleges éllel"
    >
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={D.x} y1={D.y} x2={H.x} y2={H.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />

      <polygon points={`${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}`} fill={LILAC} fillOpacity={0.32} stroke={SLATE} strokeWidth={1.5} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={1.5} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.5} />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={SLATE} strokeWidth={1.5} />
      <line x1={C.x} y1={C.y} x2={G.x} y2={G.y} stroke={SLATE} strokeWidth={1.5} />

      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={3} />
      <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={3} />

      {[A, B, C, D, E, F, G, H].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill={SLATE} />
      ))}
      <text x={A.x - 14} y={A.y + 14} fontSize={12.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 14} fontSize={12.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 15} y={D.y - 3} fontSize={12} fontWeight={700} fill={MUTED}>D</text>
      <text x={E.x - 14} y={E.y - 4} fontSize={12.5} fontWeight={700} fill={SLATE}>E</text>
      <text x={F.x + 6} y={F.y - 4} fontSize={12.5} fontWeight={700} fill={SLATE}>F</text>
      <text x={G.x + 8} y={G.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>G</text>
    </svg>
  );
}

/** 5. Szabályos tetraéder két szemközti élének felezőpontjait összekötő szakasszal. */
export function QuizEmeltTetrahedronSkewFigure() {
  const A = { x: 65, y: 170 };
  const B = { x: 215, y: 180 };
  const C = { x: 255, y: 122 };
  const D = { x: 155, y: 26 };
  const F1 = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  const F2 = { x: (C.x + D.x) / 2, y: (C.y + D.y) / 2 };

  return (
    <svg
      viewBox="0 0 315 205"
      style={{ width: '100%', maxWidth: 315, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Szabályos tetraéder az AB és CD szemközti élekkel és felezőpontjaikat összekötő szakasszal"
    >
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="4 4" />
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={SLATE} strokeWidth={1.6} />

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={3} />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={3} />
      <line x1={F1.x} y1={F1.y} x2={F2.x} y2={F2.y} stroke={EMERALD} strokeWidth={2.8} strokeDasharray="5 3" />

      {rightAngleMark(F1.x, F1.y, B.x, B.y, F2.x, F2.y, 12, EMERALD)}
      {rightAngleMark(F2.x, F2.y, D.x, D.y, F1.x, F1.y, 12, EMERALD)}

      {[A, B, C, D, F1, F2].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={3.2} fill={SLATE} />
      ))}
      <text x={A.x - 15} y={A.y + 10} fontSize={12.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 10} fontSize={12.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 5} y={D.y - 8} fontSize={12.5} fontWeight={700} fill={SLATE}>D</text>
      <text x={F1.x - 6} y={F1.y + 17} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        F<tspan dy="2" fontSize="9">1</tspan>
      </text>
      <text x={F2.x + 8} y={F2.y - 2} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        F<tspan dy="2" fontSize="9">2</tspan>
      </text>
    </svg>
  );
}
