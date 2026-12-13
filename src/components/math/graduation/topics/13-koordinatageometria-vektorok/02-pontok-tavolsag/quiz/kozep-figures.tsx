/** 13.2 Pontok, felezőpont, osztópont, távolság – középszintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';
const DARK_EMERALD = '#065f46';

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

/** 1. Két pont távolsága (nem spoileres). */
export function QuizKozepDistanceFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const A = { x: 85, y: 155 };
  const B = { x: 275, y: 55 };
  const C = { x: B.x, y: A.y };

  return (
    <svg
      viewBox="0 0 360 200"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A és B pont közötti szakasz a koordináta-rendszerben"
    >
      <rect x={0} y={0} width={360} height={200} rx={10} fill="#f8fafc" />
      {[65, 115, 165, 215, 265, 315].map((x) => (
        <line key={x} x1={x} y1={18} x2={x} y2={182} stroke={GRID} strokeWidth={1} />
      ))}
      {[40, 80, 120, 160].map((y) => (
        <line key={y} x1={25} y1={y} x2={335} y2={y} stroke={GRID} strokeWidth={1} />
      ))}

      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`} fill={LILAC} opacity={0.5} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={PURPLE} strokeWidth={2.8} />
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 14, SLATE)}

      <text x={170} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        d = ?
      </text>

      <circle cx={A.x} cy={A.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={A.x - 8} y={A.y + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        A(1; 2)
      </text>

      <circle cx={B.x} cy={B.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={B.x + 8} y={B.y - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        B(4; 6)
      </text>
    </svg>
  );
}

/** 2. Felezőpont és tükrözés (nem spoileres). */
export function QuizKozepMidpointFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const A = { x: 65, y: 130 };
  const B = { x: 295, y: 55 };
  const F = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };

  return (
    <svg
      viewBox="0 0 360 185"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="AB szakasz és F felezőpontja, ismeretlen B végponttal"
    >
      <rect x={0} y={0} width={360} height={185} rx={10} fill="#f8fafc" />
      <line x1={A.x} y1={A.y} x2={F.x} y2={F.y} stroke={INDIGO} strokeWidth={2.8} />
      <line x1={F.x} y1={F.y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={2.8} strokeDasharray="6 4" />

      <circle cx={A.x} cy={A.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={A.x} y={A.y + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        A(−1; 3)
      </text>

      <circle cx={F.x} cy={F.y} r={5.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={F.x} y={F.y - 14} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        F(2; 5)
      </text>

      <circle cx={B.x} cy={B.y} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={B.x} y={B.y - 14} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        B(?; ?)
      </text>
    </svg>
  );
}

/** 3. Harmadolópont (nem spoileres). */
export function QuizKozepTrisectionFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const A = { x: 55, y: 95 };
  const B = { x: 305, y: 95 };
  const H1 = { x: A.x + (B.x - A.x) / 3, y: 95 };
  const H2 = { x: A.x + (2 * (B.x - A.x)) / 3, y: 95 };

  return (
    <svg
      viewBox="0 0 360 175"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="AB szakasz két harmadolóponttal, H1 kérdőjellel jelölve"
    >
      <rect x={0} y={0} width={360} height={175} rx={10} fill="#f8fafc" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={3} />
      {[97, 180, 263].map((x) => (
        <line key={x} x1={x} y1={88} x2={x} y2={102} stroke={SLATE} strokeWidth={1.8} />
      ))}

      <circle cx={A.x} cy={A.y} r={5} fill={SLATE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={A.x} y={A.y + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        A(−2; 4)
      </text>

      <circle cx={H1.x} cy={H1.y} r={6} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={H1.x} y={H1.y - 16} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        H<tspan dy={2} fontSize={9}>1</tspan><tspan dy={-2}> = ?</tspan>
      </text>

      <circle cx={H2.x} cy={H2.y} r={4.5} fill={MUTED} stroke="#ffffff" strokeWidth={1.5} />
      <text x={H2.x} y={H2.y - 16} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
        H<tspan dy={2} fontSize={9}>2</tspan>
      </text>

      <circle cx={B.x} cy={B.y} r={5} fill={SLATE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={B.x} y={B.y + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        B(7; −2)
      </text>
    </svg>
  );
}

/** 4. Háromszög súlypontja (nem spoileres). */
export function QuizKozepCentroidFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const A = { x: 60, y: 155 };
  const B = { x: 295, y: 148 };
  const C = { x: 165, y: 32 };
  const S = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const Fc = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };

  return (
    <svg
      viewBox="0 0 360 190"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="ABC háromszög súlyponttal és kiemelt súlyvonallal"
    >
      <rect x={0} y={0} width={360} height={190} rx={10} fill="#f8fafc" />
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={INDIGO_BG}
        opacity={0.45}
        stroke={INDIGO}
        strokeWidth={2.2}
      />
      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 4" />

      <circle cx={A.x} cy={A.y} r={4.5} fill={INDIGO} />
      <text x={A.x - 6} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        A(0; 1)
      </text>

      <circle cx={B.x} cy={B.y} r={4.5} fill={INDIGO} />
      <text x={B.x + 4} y={B.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B(6; 2)
      </text>

      <circle cx={C.x} cy={C.y} r={4.5} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        C(3; 9)
      </text>

      <circle cx={S.x} cy={S.y} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={S.x + 14} y={S.y + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        S = ?
      </text>
    </svg>
  );
}

/** 5. Paralelogramma negyedik csúcsa (nem spoileres). */
export function QuizKozepParallelogramFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const A = { x: 65, y: 150 };
  const B = { x: 235, y: 150 };
  const C = { x: 295, y: 48 };
  const D = { x: A.x + (C.x - B.x), y: A.y + (C.y - B.y) };

  return (
    <svg
      viewBox="0 0 360 190"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="ABCD paralelogramma ismeretlen D csúccsal"
    >
      <rect x={0} y={0} width={360} height={190} rx={10} fill="#f8fafc" />
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={EMERALD_BG}
        opacity={0.4}
        stroke={EMERALD}
        strokeWidth={2.2}
      />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />

      <circle cx={A.x} cy={A.y} r={4.5} fill={DARK_EMERALD} />
      <text x={A.x} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        A(1; 1)
      </text>

      <circle cx={B.x} cy={B.y} r={4.5} fill={DARK_EMERALD} />
      <text x={B.x} y={B.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        B(5; 2)
      </text>

      <circle cx={C.x} cy={C.y} r={4.5} fill={DARK_EMERALD} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        C(7; 6)
      </text>

      <circle cx={D.x} cy={D.y} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={D.x} y={D.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        D(?; ?)
      </text>
    </svg>
  );
}
