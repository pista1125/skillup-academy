/** 12.2 Egységkör – emelt szintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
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

/** 1. Negatív forgásszög (−α) az egységkörön. */
export function QuizEmeltNegAngleFigure() {
  const cx = 140;
  const cy = 110;
  const r = 74;
  const pPos = polar(cx, cy, r, 35);
  const pNeg = polar(cx, cy, r, -35);
  return (
    <svg viewBox="0 0 280 215" role="img" aria-label="Pozitív és negatív forgásszög az egységkörön" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={32} y1={cy} x2={250} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={198} x2={cx} y2={18} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.5} />
      <line x1={pPos.x} y1={pPos.y} x2={pNeg.x} y2={pNeg.y} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={cx} y1={cy} x2={pPos.x} y2={pPos.y} stroke={TEAL} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={pNeg.x} y2={pNeg.y} stroke={ROSE} strokeWidth={2.2} />
      <circle cx={pPos.x} cy={pPos.y} r={4.2} fill={TEAL} stroke="#fff" strokeWidth={1.3} />
      <circle cx={pNeg.x} cy={pNeg.y} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={pPos.x + 8} y={pPos.y - 4} fontSize={12} fontWeight={700} fill={TEAL}>α</text>
      <text x={pNeg.x + 8} y={pNeg.y + 12} fontSize={12} fontWeight={700} fill={ROSE}>−α</text>
      <text x={254} y={cy + 4} fontSize={12} fontWeight={700} fill={SLATE}>x</text>
      <text x={cx + 6} y={24} fontSize={12} fontWeight={700} fill={SLATE}>y</text>
    </svg>
  );
}

/** 2. 90° + α elforgatás (merőleges sugarak). */
export function QuizEmeltShift90Figure() {
  const cx = 140;
  const cy = 118;
  const r = 74;
  const deg = 32;
  const p1 = polar(cx, cy, r, deg);
  const p2 = polar(cx, cy, r, 90 + deg);
  return (
    <svg viewBox="0 0 280 215" role="img" aria-label="90° + α elforgatás merőleges sugarakkal az egységkörön" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={32} y1={cy} x2={250} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={202} x2={cx} y2={18} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.5} />
      <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke={TEAL} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={p2.x} y2={p2.y} stroke={INDIGO} strokeWidth={2.2} />
      <RightAngle vx={cx} vy={cy} ax={p1.x} ay={p1.y} bx={p2.x} by={p2.y} r={16} color={PURPLE} />
      <circle cx={p1.x} cy={p1.y} r={4.2} fill={TEAL} stroke="#fff" strokeWidth={1.3} />
      <circle cx={p2.x} cy={p2.y} r={4.2} fill={INDIGO} stroke="#fff" strokeWidth={1.3} />
      <text x={p1.x + 8} y={p1.y - 4} fontSize={12} fontWeight={700} fill={TEAL}>α</text>
      <text x={p2.x - 8} y={p2.y - 6} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>90° + α</text>
    </svg>
  );
}

/** 3. Periodicitás: teljes fordulat + α. */
export function QuizEmeltPeriodFigure() {
  const cx = 140;
  const cy = 112;
  const r = 74;
  const p = polar(cx, cy, r, 60);
  return (
    <svg viewBox="0 0 280 215" role="img" aria-label="780 fokos forgásszög periodicitása az egységkörön" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={32} y1={cy} x2={250} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={200} x2={cx} y2={18} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill={LILAC} fillOpacity={0.22} stroke={PURPLE} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={30} fill="none" stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
      <path d={ccwArcPath(cx, cy, 18, 0, 60)} fill="none" stroke={INDIGO} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INDIGO} strokeWidth={2.3} />
      <circle cx={p.x} cy={p.y} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={p.x + 8} y={p.y - 4} fontSize={12} fontWeight={700} fill={ROSE}>P</text>
      <text x={cx + 22} y={cy - 10} fontSize={11.5} fontWeight={700} fill={INDIGO}>60°</text>
      <text x={cx} y={208} textAnchor="middle" fontSize={11.5} fill={SLATE}>780° = 2 · 360° + 60°</text>
    </svg>
  );
}

/** 4. Tangens-tengely negatív szöggel (IV. negyed). */
export function QuizEmeltTangentFigure() {
  const cx = 118;
  const cy = 104;
  const r = 70;
  const tx = cx + r;
  const ty = cy + 56;
  const deg = -Math.atan(56 / r) * (180 / Math.PI);
  const p = polar(cx, cy, r, deg);
  return (
    <svg viewBox="0 0 280 210" role="img" aria-label="Tangens-tengely negatív tangens értékkel a negyedik síknegyedben" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={26} y1={cy} x2={244} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={194} x2={cx} y2={16} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INDIGO} strokeWidth={1.7} />
      <line x1={tx} y1={22} x2={tx} y2={188} stroke={AMBER} strokeWidth={1.8} strokeDasharray="4 3" />
      <RightAngle vx={tx} vy={cy} ax={cx} ay={cy} bx={tx} by={ty} r={11} />
      <line x1={cx} y1={cy} x2={tx} y2={ty} stroke={PURPLE} strokeWidth={2} />
      <line x1={tx} y1={cy} x2={tx} y2={ty} stroke={ROSE} strokeWidth={3} />
      <circle cx={p.x} cy={p.y} r={4} fill={INDIGO} stroke="#fff" strokeWidth={1.2} />
      <circle cx={tx} cy={ty} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.2} />
      <text x={tx + 8} y={(cy + ty) / 2 + 4} fontSize={12} fontWeight={700} fill={ROSE}>tg α = −2</text>
      <text x={tx + 8} y={34} fontSize={11.5} fontWeight={700} fill={AMBER}>x = 1</text>
    </svg>
  );
}

/** 5. III. síknegyedbeli szög egységkörön (π < α < 3π/2). */
export function QuizEmeltCoordQ3Figure() {
  const cx = 140;
  const cy = 104;
  const r = 74;
  const p = polar(cx, cy, r, 233.1);
  return (
    <svg viewBox="0 0 280 210" role="img" aria-label="Harmadik síknegyedbeli forgásszög az egységkörön" style={{ maxWidth: 270, width: '100%' }} className="mx-auto block">
      <line x1={32} y1={cy} x2={248} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={196} x2={cx} y2={16} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.5} />
      <polygon points={`${cx},${cy} ${p.x},${cy} ${p.x},${p.y}`} fill={LILAC} fillOpacity={0.6} />
      <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={p.x} y1={cy} x2={p.x} y2={p.y} stroke={ROSE} strokeWidth={2} />
      <RightAngle vx={p.x} vy={cy} ax={cx} ay={cy} bx={p.x} by={p.y} r={11} />
      <circle cx={p.x} cy={p.y} r={4.2} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      <text x={p.x - 10} y={p.y + 15} textAnchor="end" fontSize={12} fontWeight={700} fill={PURPLE}>III. negyed</text>
      <text x={252} y={cy + 4} fontSize={12} fontWeight={700} fill={SLATE}>x</text>
      <text x={cx + 6} y={24} fontSize={12} fontWeight={700} fill={SLATE}>y</text>
    </svg>
  );
}
