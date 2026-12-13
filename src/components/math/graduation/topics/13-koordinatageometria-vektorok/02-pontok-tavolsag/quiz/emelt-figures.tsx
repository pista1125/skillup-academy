/** 13.2 Pontok, felezőpont, osztópont, távolság – emelt szintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';
const DARK_EMERALD = '#065f46';
const DARK_AMBER = '#92400e';

function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 14,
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
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Adott m : n arányú osztópont (nem spoileres). */
export function QuizEmeltRatioFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const A = { x: 52, y: 105 };
  const B = { x: 308, y: 105 };
  const H = { x: A.x + ((B.x - A.x) * 2) / 5, y: 105 };

  return (
    <svg
      viewBox="0 0 360 175"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="AB szakasz 2:3 arányú H osztóponttal"
    >
      <rect x={0} y={0} width={360} height={175} rx={10} fill="#f8fafc" />
      <line x1={A.x} y1={A.y} x2={H.x} y2={H.y} stroke={PURPLE} strokeWidth={3.2} />
      <line x1={H.x} y1={H.y} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={3.2} />

      <path d={`M ${A.x + 4} 90 Q ${(A.x + H.x) / 2} 62 ${H.x - 4} 90`} fill="none" stroke={PURPLE} strokeWidth={1.6} />
      <text x={(A.x + H.x) / 2} y={66} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        2 rész
      </text>

      <path d={`M ${H.x + 4} 90 Q ${(H.x + B.x) / 2} 62 ${B.x - 4} 90`} fill="none" stroke={AMBER} strokeWidth={1.6} />
      <text x={(H.x + B.x) / 2} y={66} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_AMBER}>
        3 rész
      </text>

      <circle cx={A.x} cy={A.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={A.x} y={A.y + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        A(−1; 6)
      </text>

      <circle cx={H.x} cy={H.y} r={6} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={H.x} y={A.y + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        H(?; ?)
      </text>

      <circle cx={B.x} cy={B.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={B.x} y={B.y + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B(9; 1)
      </text>
    </svg>
  );
}

/** 2. Pont és egyenes merőleges távolsága (nem spoileres). */
export function QuizEmeltPointLineFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const L1 = { x: 40, y: 158 };
  const L2 = { x: 325, y: 86.75 };
  const T = { x: 185, y: 121.75 };
  const P0 = { x: T.x - 19, y: T.y - 76 };

  return (
    <svg
      viewBox="0 0 360 185"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="P0 pont merőleges távolsága egy e egyenestől magyar derékszög-jelöléssel"
    >
      <rect x={0} y={0} width={360} height={185} rx={10} fill="#f8fafc" />
      <line x1={L1.x} y1={L1.y} x2={L2.x} y2={L2.y} stroke={INDIGO} strokeWidth={2.6} />
      <text x={320} y={76} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        e: 3x − 4y + 5 = 0
      </text>

      <line x1={P0.x} y1={P0.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.6} />
      {rightAngleMark(T.x, T.y, P0.x, P0.y, L2.x, L2.y, 14, SLATE)}

      <text x={144} y={90} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        d = ?
      </text>

      <circle cx={P0.x} cy={P0.y} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={P0.x + 10} y={P0.y + 4} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        P<tspan dy={2} fontSize={9}>0</tspan><tspan dy={-2}>(2; −1)</tspan>
      </text>

      <circle cx={T.x} cy={T.y} r={4} fill={SLATE} />
    </svg>
  );
}

/** 3. Két párhuzamos egyenes távolsága (nem spoileres). */
export function QuizEmeltParallelFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const e1A = { x: 40, y: 112 };
  const e1B = { x: 320, y: 42 };
  const e2A = { x: 48, y: 170 };
  const e2B = { x: 328, y: 100 };
  const P1 = { x: 160, y: 82 };
  const P2 = { x: 173.5, y: 136 };

  return (
    <svg
      viewBox="0 0 360 190"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két párhuzamos egyenes merőleges távolsága magyar derékszög-jelöléssel"
    >
      <rect x={0} y={0} width={360} height={190} rx={10} fill="#f8fafc" />
      <line x1={e1A.x} y1={e1A.y} x2={e1B.x} y2={e1B.y} stroke={INDIGO} strokeWidth={2.5} />
      <text x={315} y={34} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        e<tspan dy={2} fontSize={8.5}>1</tspan><tspan dy={-2}>: 3x + 4y − 6 = 0</tspan>
      </text>

      <line x1={e2A.x} y1={e2A.y} x2={e2B.x} y2={e2B.y} stroke={EMERALD} strokeWidth={2.5} />
      <text x={324} y={120} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        e<tspan dy={2} fontSize={8.5}>2</tspan><tspan dy={-2}>: 6x + 8y + 18 = 0</tspan>
      </text>

      <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={ROSE} strokeWidth={2.8} />
      {rightAngleMark(P1.x, P1.y, e1B.x, e1B.y, P2.x, P2.y, 13, SLATE)}
      {rightAngleMark(P2.x, P2.y, P1.x, P1.y, e2B.x, e2B.y, 13, SLATE)}

      <text x={144} y={118} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        d = ?
      </text>
    </svg>
  );
}

/** 4. Kör és érintő egyenes távolsága (nem spoileres). */
export function QuizEmeltCircleTangentFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const K = { x: 165, y: 100 };
  const r = 56;
  // Érintési pont jobbra-lefelé 36.87°-nál (3:4:5 arány)
  const E = { x: K.x + (r * 3) / 5, y: K.y + (r * 4) / 5 };
  // Érintő egyenes merőleges (3, 4)-re -> irány (-4, 3)
  const T1 = { x: E.x - 105, y: E.y + 78.75 };
  const T2 = { x: E.x + 105, y: E.y - 78.75 };

  return (
    <svg
      viewBox="0 0 360 195"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="K középpontú kör és érintő egyenese, sugárral és magyar derékszög-jelöléssel"
    >
      <rect x={0} y={0} width={360} height={195} rx={10} fill="#f8fafc" />
      <circle cx={K.x} cy={K.y} r={r} fill={INDIGO_BG} opacity={0.45} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={T1.x} y1={T1.y} x2={T2.x} y2={T2.y} stroke={ROSE} strokeWidth={2.4} />
      <line x1={K.x} y1={K.y} x2={E.x} y2={E.y} stroke={PURPLE} strokeWidth={2.4} />
      {rightAngleMark(E.x, E.y, K.x, K.y, T2.x, T2.y, 13, SLATE)}

      <circle cx={K.x} cy={K.y} r={4.5} fill={INDIGO} />
      <text x={K.x - 10} y={K.y - 8} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        K(1; −2)
      </text>
      <text x={(K.x + E.x) / 2 + 12} y={(K.y + E.y) / 2 - 4} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        r = ?
      </text>
      <text x={305} y={62} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        e: 3x + 4y − 15 = 0
      </text>
    </svg>
  );
}

/** 5. Háromszög magassága pont–egyenes távolságként (nem spoileres). */
export function QuizEmeltTriangleHeightFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const A = { x: 65, y: 152 };
  const B = { x: 295, y: 152 };
  const C = { x: 155, y: 38 };
  const T = { x: C.x, y: A.y };

  return (
    <svg
      viewBox="0 0 360 190"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="ABC háromszög C csúcshoz tartozó merőleges magasságával magyar derékszög-jelöléssel"
    >
      <rect x={0} y={0} width={360} height={190} rx={10} fill="#f8fafc" />
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={ROSE_BG}
        opacity={0.35}
        stroke={INDIGO}
        strokeWidth={2.2}
      />
      <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.5} strokeDasharray="5 4" />
      {rightAngleMark(T.x, T.y, C.x, C.y, B.x, B.y, 14, SLATE)}

      <text x={T.x + 12} y={(C.y + T.y) / 2 + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        m<tspan dy={3} fontSize={9}>c</tspan><tspan dy={-3}> = ?</tspan>
      </text>
      <text x={(A.x + B.x) / 2} y={A.y + 20} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
        AB = 5
      </text>

      <circle cx={A.x} cy={A.y} r={4.5} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 6} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4.5} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 6} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4.5} fill={ROSE} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        C(2; 5)
      </text>
    </svg>
  );
}
