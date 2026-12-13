/** 12.2 Egységkör – középszintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const LILAC = '#ede9fe';

function RightAngle({
  vx,
  vy,
  ax,
  ay,
  bx,
  by,
  r = 12,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  r?: number;
  color?: string;
}) {
  const la = Math.hypot(ax - vx, ay - vy) || 1;
  const lb = Math.hypot(bx - vx, by - vy) || 1;
  const ux = (ax - vx) / la;
  const uy = (ay - vy) / la;
  const vx2 = (bx - vx) / lb;
  const vy2 = (by - vy) / lb;
  const p1x = vx + r * ux;
  const p1y = vy + r * uy;
  const p2x = vx + r * vx2;
  const p2y = vy + r * vy2;
  const cross = ux * vy2 - uy * vx2;
  const sweep = cross > 0 ? 1 : 0;
  const dotX = vx + 0.37 * r * (ux + vx2);
  const dotY = vy + 0.37 * r * (uy + vy2);
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

function polar(cx: number, cy: number, r: number, mathDeg: number) {
  const rad = (mathDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

function ccwArcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const p1 = polar(cx, cy, r, startDeg);
  const p2 = polar(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
}

/** 1. Egységkör P(−0,6; 0,8) ponttal a II. síknegyedben. */
export function QuizUnitPointFigure() {
  const cx = 140;
  const cy = 115;
  const r = 76;
  const px = cx - 0.6 * r;
  const py = cy - 0.8 * r;
  return (
    <svg viewBox="0 0 280 220" role="img" aria-label="Egységkör P(−0,6; 0,8) ponttal a második síknegyedben" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={30} y1={cy} x2={252} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={206} x2={cx} y2={16} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill={LILAC} fillOpacity={0.25} stroke={PURPLE} strokeWidth={1.8} />
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={px} y1={py} x2={px} y2={cy} stroke={ROSE} strokeWidth={1.6} strokeDasharray="3 3" />
      <RightAngle vx={px} vy={cy} ax={cx} ay={cy} bx={px} by={py} r={11} />
      <path d={ccwArcPath(cx, cy, 24, 0, 126.9)} fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={cx + 12} y={cy - 24} fontSize={12.5} fontWeight={700} fill={PURPLE}>α</text>
      <circle cx={px} cy={py} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.4} />
      <text x={px - 10} y={py - 10} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>P(−0,6; 0,8)</text>
      <text x={256} y={cy + 4} fontSize={12} fontWeight={700} fill={SLATE}>x</text>
      <text x={cx + 6} y={24} fontSize={12} fontWeight={700} fill={SLATE}>y</text>
    </svg>
  );
}

/** 2. Forgásszög a III. síknegyedben (225°). */
export function QuizQuadrantAngleFigure() {
  const cx = 140;
  const cy = 112;
  const r = 74;
  const p = polar(cx, cy, r, 225);
  return (
    <svg viewBox="0 0 280 220" role="img" aria-label="225 fokos forgásszög az egységkörön" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={32} y1={cy} x2={252} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={204} x2={cx} y2={18} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.6} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={TEAL} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INDIGO} strokeWidth={2.3} />
      <path d={ccwArcPath(cx, cy, 28, 0, 225)} fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={cx - 32} y={cy - 18} fontSize={12.5} fontWeight={700} fill={PURPLE}>225°</text>
      <circle cx={p.x} cy={p.y} r={4.5} fill={INDIGO} stroke="#fff" strokeWidth={1.4} />
      <text x={p.x - 10} y={p.y + 16} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>P</text>
      <text x={256} y={cy + 4} fontSize={12} fontWeight={700} fill={SLATE}>x</text>
      <text x={cx + 6} y={24} fontSize={12} fontWeight={700} fill={SLATE}>y</text>
    </svg>
  );
}

/** 3. Körcikk radiánban megadott középponti szöggel (r = 6, α = 2π/3). */
export function QuizRadianSectorFigure() {
  const cx = 140;
  const cy = 128;
  const r = 74;
  const p = polar(cx, cy, r, 120);
  return (
    <svg viewBox="0 0 280 210" role="img" aria-label="Körcikk 6 cm sugárral és 2π/3 középponti szöggel" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke={MUTED} strokeWidth={1.5} />
      <path
        d={`M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${p.x.toFixed(2)} ${p.y.toFixed(2)} Z`}
        fill={LILAC}
        fillOpacity={0.75}
      />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INDIGO} strokeWidth={2.2} />
      <path d={ccwArcPath(cx, cy, r, 0, 120)} fill="none" stroke={ROSE} strokeWidth={3} />
      <path d={ccwArcPath(cx, cy, 24, 0, 120)} fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <text x={cx + 34} y={cy + 16} fontSize={12} fontWeight={700} fill={INDIGO}>r = 6 cm</text>
      <text x={cx + 4} y={cy - 30} fontSize={12} fontWeight={700} fill={PURPLE}>2π/3</text>
      <text x={cx + 46} y={cy - 68} fontSize={12.5} fontWeight={700} fill={ROSE}>i = ?</text>
    </svg>
  );
}

/** 4. Kiegészítő szögek szimmetriája (α és 180° − α). */
export function QuizSupplementaryFigure() {
  const cx = 140;
  const cy = 126;
  const r = 78;
  const p1 = polar(cx, cy, r, 35);
  const p2 = polar(cx, cy, r, 145);
  return (
    <svg viewBox="0 0 280 205" role="img" aria-label="Kiegészítő szögek α és 180° − α szimmetriája" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={30} y1={cy} x2={250} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={190} x2={cx} y2={20} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.5} />
      <line x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke={TEAL} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={p2.x} y2={p2.y} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={p1.x} cy={p1.y} r={4.2} fill={TEAL} stroke="#fff" strokeWidth={1.3} />
      <circle cx={p2.x} cy={p2.y} r={4.2} fill={INDIGO} stroke="#fff" strokeWidth={1.3} />
      <text x={p1.x + 8} y={p1.y - 4} fontSize={12} fontWeight={700} fill={TEAL}>α</text>
      <text x={p2.x - 8} y={p2.y - 4} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>180° − α</text>
    </svg>
  );
}

/** 5. Egységkörben lévő derékszögű háromszög (IV. síknegyed). */
export function QuizRightTriangleUnitFigure() {
  const cx = 135;
  const cy = 105;
  const r = 76;
  const p = polar(cx, cy, r, 323.1); // cos = 0.8, sin = -0.6
  return (
    <svg viewBox="0 0 280 210" role="img" aria-label="Derékszögű háromszög az egységkör negyedik síknegyedében" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={32} y1={cy} x2={248} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={196} x2={cx} y2={16} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 3" />
      <polygon points={`${cx},${cy} ${p.x},${cy} ${p.x},${p.y}`} fill={LILAC} fillOpacity={0.6} />
      <line x1={cx} y1={cy} x2={p.x} y2={cy} stroke={TEAL} strokeWidth={2.4} />
      <line x1={p.x} y1={cy} x2={p.x} y2={p.y} stroke={ROSE} strokeWidth={2.4} />
      <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INDIGO} strokeWidth={2.4} />
      <RightAngle vx={p.x} vy={cy} ax={cx} ay={cy} bx={p.x} by={p.y} r={11} />
      <circle cx={p.x} cy={p.y} r={4.2} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      <text x={(cx + p.x) / 2 - 12} y={cy - 8} fontSize={12} fontWeight={700} fill={TEAL}>cos α = ?</text>
      <text x={p.x + 8} y={(cy + p.y) / 2 + 4} fontSize={12} fontWeight={700} fill={ROSE}>−3/5</text>
      <text x={(cx + p.x) / 2 - 16} y={(cy + p.y) / 2 + 16} fontSize={12} fontWeight={700} fill={INDIGO}>r = 1</text>
    </svg>
  );
}
