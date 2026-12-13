/** 13.4 A kör egyenlete – emelt szintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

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
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Origó középpontú kör érintője P0(3; 4) pontban. */
export function QuizEmeltTangentPointFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 155;
  const oy = 122;
  const r = 65;
  // P0(3; 4) irány: (0.6, -0.8)
  const p0x = ox + 0.6 * r;
  const p0y = oy - 0.8 * r;
  // Érintő irány: (0.8, 0.6)
  const tx = 0.8;
  const ty = 0.6;

  return (
    <svg
      viewBox="0 0 340 215"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Origó középpontú x² + y² = 25 kör és a P0(3; 4) pontban húzott érintője"
    >
      <line x1={35} y1={oy} x2={300} y2={oy} stroke={MUTED} strokeWidth={1.2} />
      <line x1={ox} y1={200} x2={ox} y2={20} stroke={MUTED} strokeWidth={1.2} />

      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line
        x1={p0x - 85 * tx}
        y1={p0y - 85 * ty}
        x2={p0x + 95 * tx}
        y2={p0y + 95 * ty}
        stroke={AMBER}
        strokeWidth={2.5}
      />
      <line x1={ox} y1={oy} x2={p0x} y2={p0y} stroke={ROSE} strokeWidth={2.2} />
      {rightAngleMark(p0x, p0y, ox, oy, p0x + 35 * tx, p0y + 35 * ty, 11, SLATE)}

      <circle cx={ox} cy={oy} r={4} fill={INDIGO} />
      <text x={ox - 10} y={oy + 16} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO} textAnchor="end">O(0; 0)</text>
      <circle cx={p0x} cy={p0y} r={4.5} fill={PURPLE} />
      <text x={p0x + 10} y={p0y - 10} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        P<tspan baselineShift="sub" fontSize={8.5}>0</tspan>(3; 4)
      </text>
      <text x={p0x + 68 * tx + 8} y={p0y + 68 * ty} fontSize={12} fontWeight={700} fill={DARK_AMBER}>e = ?</text>
    </svg>
  );
}

/** 2. Külső Q(10; 0) pontból húzott érintő az r = 6 sugarú origó középpontú körhöz. */
export function QuizEmeltExternalTangentFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 110;
  const oy = 115;
  const r = 54;
  const qx = 270;
  const qy = 115;
  // cos = r/d = 6/10 = 0.6, sin = 0.8
  const ex = ox + 0.6 * r;
  const ey = oy - 0.8 * r;

  return (
    <svg
      viewBox="0 0 340 205"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="O(0; 0) középpontú, 6 sugarú körhöz a Q(10; 0) külső pontból húzott érintőszakasz"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={qx} y2={qy} stroke={SLATE} strokeWidth={1.6} strokeDasharray="4,3" />
      <line x1={ox} y1={oy} x2={ex} y2={ey} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={qx} y1={qy} x2={ex} y2={ey} stroke={PURPLE} strokeWidth={2.5} />
      {rightAngleMark(ex, ey, ox, oy, qx, qy, 11, SLATE)}

      <circle cx={ox} cy={oy} r={4} fill={INDIGO} />
      <text x={ox - 10} y={oy + 16} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO} textAnchor="end">O(0; 0)</text>
      <circle cx={qx} cy={qy} r={4.5} fill={ROSE} />
      <text x={qx + 8} y={qy + 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>Q(10; 0)</text>
      <circle cx={ex} cy={ey} r={4.2} fill={PURPLE} />
      <text x={ex - 4} y={ey - 10} fontSize={12} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">E</text>

      <text x={(ox + ex) / 2 - 14} y={(oy + ey) / 2} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>r = 6</text>
      <text x={(qx + ex) / 2 + 12} y={(qy + ey) / 2 - 8} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>t = ?</text>
    </svg>
  );
}

/** 3. Két egyenlő sugarú (r = 5) metsző kör d = 6 centrálissal, közös húr AB = ?. */
export function QuizEmeltTwoCirclesFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const o1x = 128;
  const o2x = 212;
  const oy = 110;
  const r = 70;
  const mx = (o1x + o2x) / 2;
  const dy = Math.sqrt(r * r - ((o2x - o1x) / 2) ** 2);

  return (
    <svg
      viewBox="0 0 340 210"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két 5 sugarú metsző kör, középpontjaik távolsága 6, közös AB húrral"
    >
      <circle cx={o1x} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={o2x} cy={oy} r={r} fill={ROSE_BG} fillOpacity={0.35} stroke={ROSE} strokeWidth={2.2} />

      <line x1={o1x} y1={oy} x2={o2x} y2={oy} stroke={SLATE} strokeWidth={1.6} strokeDasharray="4,3" />
      <line x1={mx} y1={oy - dy} x2={mx} y2={oy + dy} stroke={PURPLE} strokeWidth={2.6} />
      {rightAngleMark(mx, oy, o2x, oy, mx, oy - dy, 10, SLATE)}

      <circle cx={o1x} cy={oy} r={3.8} fill={INDIGO} />
      <text x={o1x - 10} y={oy + 16} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO} textAnchor="end">
        O<tspan baselineShift="sub" fontSize={8.5}>1</tspan>
      </text>
      <circle cx={o2x} cy={oy} r={3.8} fill={ROSE} />
      <text x={o2x + 10} y={oy + 16} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        O<tspan baselineShift="sub" fontSize={8.5}>2</tspan>
      </text>

      <circle cx={mx} cy={oy - dy} r={4} fill={PURPLE} />
      <text x={mx} y={oy - dy - 10} fontSize={12} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">A</text>
      <circle cx={mx} cy={oy + dy} r={4} fill={PURPLE} />
      <text x={mx} y={oy + dy + 17} fontSize={12} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">B</text>

      <text x={170} y={198} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">
        r1 = r2 = 5,   d = 6,   AB = ?
      </text>
    </svg>
  );
}

/** 4. Kör két párhuzamos érintővel és az érintési pontokat összekötő átmérővel. */
export function QuizEmeltParallelTangentsFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 170;
  const oy = 108;
  const r = 56;
  // Normálvektor (0.6, -0.8) -> irány (0.8, 0.6)
  const ux = 0.6;
  const uy = -0.8;
  const tx = 0.8;
  const ty = 0.6;
  const p1x = ox + r * ux;
  const p1y = oy + r * uy;
  const p2x = ox - r * ux;
  const p2y = oy - r * uy;

  return (
    <svg
      viewBox="0 0 340 210"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kör két párhuzamos érintővel és az érintési pontokat összekötő merőleges átmérővel"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={p1x - 85 * tx} y1={p1y - 85 * ty} x2={p1x + 85 * tx} y2={p1y + 85 * ty} stroke={AMBER} strokeWidth={2.4} />
      <line x1={p2x - 85 * tx} y1={p2y - 85 * ty} x2={p2x + 85 * tx} y2={p2y + 85 * ty} stroke={AMBER} strokeWidth={2.4} />
      <line x1={p1x} y1={p1y} x2={p2x} y2={p2y} stroke={ROSE} strokeWidth={2} strokeDasharray="4,3" />

      {rightAngleMark(p1x, p1y, ox, oy, p1x + 35 * tx, p1y + 35 * ty, 10, SLATE)}
      {rightAngleMark(p2x, p2y, ox, oy, p2x + 35 * tx, p2y + 35 * ty, 10, SLATE)}

      <circle cx={ox} cy={oy} r={4} fill={INDIGO} />
      <text x={ox + 10} y={oy + 4} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={p1x + 62 * tx} y={p1y + 62 * ty - 8} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>e1</text>
      <text x={p2x + 62 * tx} y={p2y + 62 * ty - 8} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>e2</text>
    </svg>
  );
}

/** 5. Derékszögű háromszög A(0; 0), B(8; 0), C(0; 6) köré írt köre. */
export function QuizEmeltRightTriangleCircumcircleFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ax = 100;
  const ay = 165;
  const bx = 244;
  const by = 165;
  const cx = 100;
  const cy = 57;
  const ox = (bx + cx) / 2;
  const oy = (by + cy) / 2;
  const r = Math.hypot(bx - ox, by - oy);

  return (
    <svg
      viewBox="0 0 340 220"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Az A(0; 0), B(8; 0), C(0; 6) derékszögű háromszög köré írt köre"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.28} stroke={INDIGO} strokeWidth={2} strokeDasharray="5,4" />
      <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="none" stroke={PURPLE} strokeWidth={2.4} />
      {rightAngleMark(ax, ay, bx, by, cx, cy, 13, SLATE)}

      <circle cx={ax} cy={ay} r={4} fill={ROSE} />
      <text x={ax - 8} y={ay + 16} fontSize={11.5} fontWeight={700} fill={DARK_ROSE} textAnchor="end">A(0; 0)</text>
      <circle cx={bx} cy={by} r={4} fill={ROSE} />
      <text x={bx + 8} y={by + 16} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>B(8; 0)</text>
      <circle cx={cx} cy={cy} r={4} fill={ROSE} />
      <text x={cx - 8} y={cy - 6} fontSize={11.5} fontWeight={700} fill={DARK_ROSE} textAnchor="end">C(0; 6)</text>

      <circle cx={ox} cy={oy} r={4} fill={EMERALD} />
      <text x={ox + 10} y={oy - 6} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>O(?; ?)</text>
    </svg>
  );
}
