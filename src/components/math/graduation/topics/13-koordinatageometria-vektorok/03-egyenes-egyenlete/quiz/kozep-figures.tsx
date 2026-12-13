/** 13.3 Az egyenes egyenlete – középszintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const INDIGO_BG = '#e0e7ff';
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
  r = 13,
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

function arrowVector(x1: number, y1: number, x2: number, y2: number, color: string) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * 9;
  const by = y2 - uy * 9;
  const p1x = bx - uy * 4;
  const p1y = by + ux * 4;
  const p2x = bx + uy * 4;
  const p2y = by - ux * 4;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`} fill={color} />
    </g>
  );
}

/** 1. Egyenes két megadott tengelymetszettel (0; 2) és (4; 0). */
export function QuizKozepSlopeFigure() {
  const ox = 85;
  const oy = 155;
  const u = 38;
  const toX = (x: number) => ox + x * u;
  const toY = (y: number) => oy - y * u;

  return (
    <svg
      viewBox="0 0 340 200"
      role="img"
      aria-label="Egyenes a (0; 2) és (4; 0) tengelymetszetekkel"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {[-1, 1, 2, 3, 4, 5].map((gx) => (
        <line key={`gx-${gx}`} x1={toX(gx)} y1={18} x2={toX(gx)} y2={182} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3].map((gy) => (
        <line key={`gy-${gy}`} x1={30} y1={toY(gy)} x2={308} y2={toY(gy)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={25} y1={oy} x2={315} y2={oy} stroke={SLATE} strokeWidth={1.4} />
      <polygon points={`320,${oy} 311,${oy - 4} 311,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={188} x2={ox} y2={16} stroke={SLATE} strokeWidth={1.4} />
      <polygon points={`${ox},10 ${ox - 4},19 ${ox + 4},19`} fill={SLATE} />
      <text x={315} y={oy + 16} fontSize={12} fill={SLATE} fontStyle="italic">x</text>
      <text x={ox - 14} y={20} fontSize={12} fill={SLATE} fontStyle="italic">y</text>

      <line x1={toX(-1)} y1={toY(2.5)} x2={toX(5)} y2={toY(-0.5)} stroke={INDIGO} strokeWidth={2.5} />
      <circle cx={toX(0)} cy={toY(2)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(0) + 9} y={toY(2) - 6} fontSize={12} fontWeight={700} fill={DARK_ROSE}>(0; 2)</text>
      <circle cx={toX(4)} cy={toY(0)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(4) + 2} y={toY(0) + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>(4; 0)</text>
    </svg>
  );
}

/** 2. Egyenes egy P ponttal és merőleges n normálvektorral. */
export function QuizKozepVectorFigure() {
  const p = { x: 165, y: 120 };
  const nEnd = { x: 125, y: 58 };

  return (
    <svg
      viewBox="0 0 340 190"
      role="img"
      aria-label="Egyenes a P ponttal és merőleges n normálvektorral"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <line x1={40} y1={165} x2={295} y2={70} stroke={INDIGO} strokeWidth={2.5} />
      <text x={298} y={72} fontSize={14} fontWeight={700} fill={DARK_INDIGO} fontStyle="italic">e</text>
      {rightAngleMark(p.x, p.y, 295, 70, nEnd.x, nEnd.y, 14, SLATE)}
      {arrowVector(p.x, p.y, nEnd.x, nEnd.y, ROSE)}
      <text x={112} y={56} fontSize={14} fontWeight={700} fill={DARK_ROSE}>n</text>
      <circle cx={p.x} cy={p.y} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={p.x + 10} y={p.y + 18} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>P</text>
    </svg>
  );
}

/** 3. Két merőleges egyenes metszéspontja (e1 ⊥ e2). */
export function QuizKozepPerpFigure() {
  const m = { x: 170, y: 100 };

  return (
    <svg
      viewBox="0 0 340 195"
      role="img"
      aria-label="Két egymásra merőleges egyenes metszéspontja"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <line x1={45} y1={150} x2={295} y2={50} stroke={INDIGO} strokeWidth={2.5} />
      <text x={296} y={52} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>e₁</text>
      <line x1={130} y1={18} x2={210} y2={182} stroke={EMERALD} strokeWidth={2.5} />
      <text x={215} y={178} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>e₂</text>
      {rightAngleMark(m.x, m.y, 295, 50, 130, 18, 15, SLATE)}
      <circle cx={m.x} cy={m.y} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={m.x + 12} y={m.y + 18} fontSize={13} fontWeight={700} fill={DARK_ROSE}>P</text>
    </svg>
  );
}

/** 4. Két metsző egyenes ismeretlen M metszésponttal. */
export function QuizKozepIntersectFigure() {
  return (
    <svg
      viewBox="0 0 340 190"
      role="img"
      aria-label="Két metsző egyenes és ismeretlen M metszéspontjuk"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <line x1={35} y1={150} x2={305} y2={42} stroke={INDIGO} strokeWidth={2.4} />
      <text x={292} y={36} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>e₁</text>
      <line x1={55} y1={35} x2={285} y2={162} stroke={EMERALD} strokeWidth={2.4} />
      <text x={288} y={166} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>e₂</text>
      <circle cx={166} cy={97} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.6} />
      <text x={166} y={78} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>M(?; ?)</text>
    </svg>
  );
}

/** 5. ABC háromszög a C-ből induló magasságvonallal. */
export function QuizKozepTriangleAltFigure() {
  const A = { x: 55, y: 158 };
  const B = { x: 285, y: 158 };
  const C = { x: 205, y: 36 };
  const T = { x: 205, y: 158 };

  return (
    <svg
      viewBox="0 0 340 195"
      role="img"
      aria-label="ABC háromszög a C csúcsból induló magasságvonallal"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} opacity={0.45} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="none" stroke={SLATE} strokeWidth={2} />
      <line x1={C.x} y1={20} x2={T.x} y2={180} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5 3" />
      {rightAngleMark(T.x, T.y, B.x, B.y, C.x, C.y, 13, ROSE)}
      <text x={T.x + 8} y={102} fontSize={13} fontWeight={700} fill={DARK_ROSE}>m</text>

      <circle cx={A.x} cy={A.y} r={4} fill={SLATE} />
      <text x={A.x - 14} y={A.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <circle cx={B.x} cy={B.y} r={4} fill={SLATE} />
      <text x={B.x + 8} y={B.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <circle cx={C.x} cy={C.y} r={4} fill={SLATE} />
      <text x={C.x + 8} y={C.y - 4} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <circle cx={T.x} cy={T.y} r={4} fill={ROSE} />
    </svg>
  );
}
