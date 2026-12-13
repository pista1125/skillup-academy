/** 14.1 Térelemek – középszintű gyakorló kvíz nem-spoileres SVG ábrái (magyar derékszög-jelöléssel). */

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

/** 1. Kocka AB és CG élekkel (kitérő/párhuzamos kérdéshez). */
export function QuizKozepCubeLinesFigure() {
  const A = { x: 70, y: 175 };
  const B = { x: 185, y: 175 };
  const C = { x: 235, y: 135 };
  const D = { x: 120, y: 135 };
  const E = { x: 70, y: 65 };
  const F = { x: 185, y: 65 };
  const G = { x: 235, y: 25 };
  const H = { x: 120, y: 25 };

  return (
    <svg
      viewBox="0 0 310 205"
      style={{ width: '100%', maxWidth: 310, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="ABCDEFGH kocka a kiemelt AB és CG élekkel"
    >
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={D.x} y1={D.y} x2={H.x} y2={H.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />

      <polygon points={`${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}`} fill={LILAC} fillOpacity={0.35} stroke={SLATE} strokeWidth={1.5} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.5} />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={SLATE} strokeWidth={1.5} />
      <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={SLATE} strokeWidth={1.5} />

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={3.2} />
      <line x1={C.x} y1={C.y} x2={G.x} y2={G.y} stroke={ROSE} strokeWidth={3.2} />

      {[A, B, C, D, E, F, G, H].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill={SLATE} />
      ))}
      <text x={A.x - 14} y={A.y + 14} fontSize={12.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 14} fontSize={12.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 15} y={D.y - 3} fontSize={12} fontWeight={700} fill={MUTED}>D</text>
      <text x={E.x - 14} y={E.y - 4} fontSize={12.5} fontWeight={700} fill={SLATE}>E</text>
      <text x={F.x + 6} y={F.y - 4} fontSize={12.5} fontWeight={700} fill={SLATE}>F</text>
      <text x={G.x + 8} y={G.y + 2} fontSize={12.5} fontWeight={700} fill={SLATE}>G</text>
      <text x={H.x - 14} y={H.y + 2} fontSize={12.5} fontWeight={700} fill={SLATE}>H</text>
    </svg>
  );
}

/** 2. Téglatest a=6, b=8, c=24 (testátló és hajlásszög kérdéshez). */
export function QuizKozepCuboidFigure() {
  const A = { x: 55, y: 175 };
  const B = { x: 195, y: 175 };
  const C = { x: 255, y: 135 };
  const D = { x: 115, y: 135 };
  const E = { x: 55, y: 72 };
  const F = { x: 195, y: 72 };
  const G = { x: 255, y: 32 };
  const H = { x: 115, y: 32 };

  return (
    <svg
      viewBox="0 0 320 205"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Téglatest a, b, c élekkel és a kiemelt AG testátlóval"
    >
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={D.x} y1={D.y} x2={H.x} y2={H.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />

      <polygon points={`${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={1.5} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={C.x} y1={C.y} x2={G.x} y2={G.y} stroke={INDIGO} strokeWidth={2.2} />

      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={A.x} y1={A.y} x2={G.x} y2={G.y} stroke={ROSE} strokeWidth={2.8} />

      {rightAngleMark(C.x, C.y, G.x, G.y, A.x, A.y, 13, SLATE)}

      <text x={122} y={193} fontSize={12.5} fontWeight={700} fill={SLATE}>a</text>
      <text x={232} y={166} fontSize={12.5} fontWeight={700} fill={SLATE}>b</text>
      <text x={264} y={90} fontSize={12.5} fontWeight={700} fill={INDIGO}>c</text>
      <text x={148} y={102} fontSize={13} fontWeight={700} fill={ROSE}>d</text>
      <text x={A.x - 14} y={A.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={C.x + 8} y={C.y + 5} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={G.x + 8} y={G.y + 4} fontSize={12} fontWeight={700} fill={SLATE}>G</text>
    </svg>
  );
}

/** 3. Egyenes és sík hajlásszöge (PT ⊥ S, PM szakasz, MT vetület). */
export function QuizKozepLinePlaneFigure() {
  const M = { x: 80, y: 150 };
  const P = { x: 245, y: 48 };
  const T = { x: 245, y: 150 };

  return (
    <svg
      viewBox="0 0 330 195"
      style={{ width: '100%', maxWidth: 330, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Ferde PM szakasz, PT merőleges és MT vetület az S síkon"
    >
      <polygon points="25,180 85,105 308,105 248,180" fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={1.5} />
      <text x={275} y={124} fontSize={13.5} fontWeight={700} fill={INDIGO}>S</text>

      <polygon points={`${M.x},${M.y} ${P.x},${P.y} ${T.x},${T.y}`} fill={AMBER_BG} fillOpacity={0.5} />
      <line x1={M.x} y1={M.y} x2={T.x} y2={T.y} stroke={EMERALD} strokeWidth={2.5} />
      <line x1={P.x} y1={P.y} x2={T.x} y2={T.y} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="5 4" />
      <line x1={M.x} y1={M.y} x2={P.x} y2={P.y} stroke={ROSE} strokeWidth={2.8} />

      {rightAngleMark(T.x, T.y, P.x, P.y, M.x, M.y, 14, SLATE)}

      {[M, P, T].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={3.5} fill={SLATE} />
      ))}
      <text x={M.x - 16} y={M.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>M</text>
      <text x={P.x + 8} y={P.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>P</text>
      <text x={T.x + 8} y={T.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>T</text>
      <text x={115} y={142} fontSize={13} fontWeight={700} fill={AMBER}>φ</text>
    </svg>
  );
}

/** 4. Szabályos négyoldalú gúla oldalél-hajlásszöggel. */
export function QuizKozepPyramidFigure() {
  const A = { x: 60, y: 170 };
  const B = { x: 195, y: 170 };
  const C = { x: 255, y: 130 };
  const D = { x: 120, y: 130 };
  const T = { x: 157.5, y: 150 };
  const M = { x: 157.5, y: 30 };

  return (
    <svg
      viewBox="0 0 315 200"
      style={{ width: '100%', maxWidth: 315, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Szabályos négyoldalú gúla az MT magassággal és az MA oldaléllel"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={INDIGO_BG} fillOpacity={0.45} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${A.x},${A.y} ${T.x},${T.y} ${M.x},${M.y}`} fill={AMBER_BG} fillOpacity={0.55} />

      <line x1={D.x} y1={D.y} x2={M.x} y2={M.y} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="5 4" />
      <line x1={B.x} y1={B.y} x2={M.x} y2={M.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} stroke={SLATE} strokeWidth={1.6} />

      <line x1={A.x} y1={A.y} x2={T.x} y2={T.y} stroke={EMERALD} strokeWidth={2.5} />
      <line x1={T.x} y1={T.y} x2={M.x} y2={M.y} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke={ROSE} strokeWidth={2.8} />

      {rightAngleMark(T.x, T.y, M.x, M.y, A.x, A.y, 13, SLATE)}

      {[A, B, C, D, T, M].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={3} fill={SLATE} />
      ))}
      <text x={A.x - 14} y={A.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 7} y={C.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={T.x + 6} y={T.y + 14} fontSize={12} fontWeight={700} fill={PURPLE}>T</text>
      <text x={M.x - 5} y={M.y - 8} fontSize={12.5} fontWeight={700} fill={SLATE}>M</text>
      <text x={95} y={96} fontSize={12.5} fontWeight={700} fill={ROSE}>b</text>
      <text x={165} y={96} fontSize={12.5} fontWeight={700} fill={PURPLE}>m</text>
    </svg>
  );
}

/** 5. Két párhuzamos sík között futó AB ferde szakasz. */
export function QuizKozepParallelPlanesFigure() {
  const A = { x: 95, y: 152 };
  const B = { x: 225, y: 58 };
  const T = { x: 225, y: 152 };

  return (
    <svg
      viewBox="0 0 330 200"
      style={{ width: '100%', maxWidth: 330, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két párhuzamos sík között haladó AB szakasz és a síkok közötti merőleges BT távolság"
    >
      {/* Alsó S1 sík */}
      <polygon points="25,182 80,122 305,122 250,182" fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={1.4} />
      <text x={274} y={142} fontSize={13} fontWeight={700} fill={INDIGO}>S₁</text>

      {/* Felső S2 sík */}
      <polygon points="25,88 80,28 305,28 250,88" fill={LILAC} fillOpacity={0.5} stroke={PURPLE} strokeWidth={1.4} />
      <text x={274} y={48} fontSize={13} fontWeight={700} fill={PURPLE}>S₂</text>

      {/* AB, BT, AT */}
      <line x1={A.x} y1={A.y} x2={T.x} y2={T.y} stroke={EMERALD} strokeWidth={2.4} />
      <line x1={B.x} y1={B.y} x2={T.x} y2={T.y} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="5 4" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={2.8} />

      {rightAngleMark(T.x, T.y, B.x, B.y, A.x, A.y, 13, SLATE)}

      {[A, B, T].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={3.5} fill={SLATE} />
      ))}
      <text x={A.x - 15} y={A.y + 6} fontSize={12.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={T.x + 8} y={T.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>T</text>
    </svg>
  );
}
