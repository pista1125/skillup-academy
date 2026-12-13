/** 12.1 Derékszögű háromszög – emelt szintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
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
  return (
    <g>
      {fill !== 'none' && (
        <path
          d={`M ${vx} ${vy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.7}
        />
      )}
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
    </g>
  );
}

/** 1. Két közös magasságú derékszögű háromszög (30° és 45°, d = 20 m). */
export function QuizEmeltDoubleTriFigure() {
  const A = { x: 35, y: 175 };
  const B = { x: 165, y: 175 };
  const T = { x: 285, y: 175 };
  const C = { x: 285, y: 45 };
  return (
    <svg viewBox="0 0 340 210" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Két mérőpontból mért 30 és 45 fokos emelkedési szög">
      <polygon points={`${A.x},${A.y} ${T.x},${T.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2} />
      <polygon points={`${B.x},${B.y} ${T.x},${T.y} ${C.x},${C.y}`} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
      <line x1={T.x} y1={T.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.8} />
      {rightAngleMark(T.x, T.y, B.x, B.y, C.x, C.y, 14, SLATE)}
      {angleArc(A.x, A.y, T.x, T.y, C.x, C.y, 38, INDIGO, INDIGO_BG)}
      {angleArc(B.x, B.y, T.x, T.y, C.x, C.y, 30, PURPLE, LILAC)}
      <text x={A.x - 12} y={A.y + 6} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>A</text>
      <text x={B.x - 4} y={B.y + 16} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>B</text>
      <text x={T.x + 8} y={T.y + 6} fontSize={12} fontWeight={700} fill={SLATE}>T</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>C</text>
      <text x={A.x + 44} y={A.y - 8} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>30°</text>
      <text x={B.x + 34} y={B.y - 10} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>45°</text>
      <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>d</text>
      <text x={T.x + 12} y={115} fontSize={13} fontWeight={700} fill={DARK_ROSE}>h = ?</text>
    </svg>
  );
}

/** 2. Szabályos négyoldalú gúla oldallapjának hajlásszöge. */
export function QuizEmeltPyramidFigure() {
  const A = { x: 65, y: 175 };
  const B = { x: 225, y: 175 };
  const C = { x: 280, y: 128 };
  const D = { x: 120, y: 128 };
  const O = { x: 172.5, y: 151.5 };
  const S = { x: 172.5, y: 32 };
  const F = { x: 252.5, y: 151.5 };
  return (
    <svg viewBox="0 0 340 205" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Szabályos négyoldalú gúla oldallapjának hajlásszöge">
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={S.x} y1={S.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <polygon points={`${S.x},${S.y} ${O.x},${O.y} ${F.x},${F.y}`} fill={ROSE_BG} fillOpacity={0.7} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={2} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={2} />
      <line x1={S.x} y1={S.y} x2={A.x} y2={A.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={S.x} y1={S.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={S.x} y1={S.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={S.x} y1={S.y} x2={O.x} y2={O.y} stroke={EMERALD} strokeWidth={2.2} strokeDasharray="4 3" />
      <line x1={O.x} y1={O.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={S.x} y1={S.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={2.4} />
      {rightAngleMark(O.x, O.y, S.x, S.y, F.x, F.y, 12, ROSE)}
      {angleArc(F.x, F.y, O.x, O.y, S.x, S.y, 24, ROSE, ROSE_BG)}
      <text x={S.x} y={S.y - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>S</text>
      <text x={O.x - 16} y={O.y + 12} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>O</text>
      <text x={F.x + 8} y={F.y + 6} fontSize={12} fontWeight={700} fill={DARK_ROSE}>F</text>
      <text x={O.x - 14} y={98} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>m</text>
      <text x={F.x - 36} y={F.y - 8} fontSize={13} fontWeight={700} fill={DARK_ROSE}>β = ?</text>
      <text x={145} y={193} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>a = 10 cm</text>
    </svg>
  );
}

/** 3. Téglatest testátlójának hajlásszöge az alaplappal. */
export function QuizEmeltCuboidFigure() {
  const A = { x: 65, y: 175 };
  const B = { x: 220, y: 175 };
  const C = { x: 275, y: 135 };
  const D = { x: 120, y: 135 };
  const h = 95;
  const A1 = { x: A.x, y: A.y - h };
  const B1 = { x: B.x, y: B.y - h };
  const C1 = { x: C.x, y: C.y - h };
  const D1 = { x: D.x, y: D.y - h };
  return (
    <svg viewBox="0 0 340 205" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Téglatest testátlójának hajlásszöge az alaplappal">
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${C1.x},${C1.y}`} fill={INDIGO_BG} fillOpacity={0.6} />
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={D.x} y1={D.y} x2={D1.x} y2={D1.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${B1.x},${B1.y} ${A1.x},${A1.y}`} fill="none" stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${B.x},${B.y} ${C.x},${C.y} ${C1.x},${C1.y} ${B1.x},${B1.y}`} fill="none" stroke={SLATE} strokeWidth={1.8} />
      <line x1={A1.x} y1={A1.y} x2={D1.x} y2={D1.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={D1.x} y1={D1.y} x2={C1.x} y2={C1.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={A.x} y1={A.y} x2={C1.x} y2={C1.y} stroke={ROSE} strokeWidth={2.6} />
      {rightAngleMark(C.x, C.y, A.x, A.y, C1.x, C1.y, 13, INDIGO)}
      {angleArc(A.x, A.y, C.x, C.y, C1.x, C1.y, 34, ROSE, ROSE_BG)}
      <text x={A.x + 42} y={A.y - 20} fontSize={13} fontWeight={700} fill={DARK_ROSE}>γ = ?</text>
      <text x={142} y={193} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>a = 6</text>
      <text x={260} y={165} fontSize={12} fontWeight={700} fill={SLATE}>b = 8</text>
      <text x={C.x + 12} y={92} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>c = 10</text>
    </svg>
  );
}

/** 4. Egyenes körkúp alkotójának hajlásszöge. */
export function QuizEmeltConeFigure() {
  const O = { x: 170, y: 165 };
  const S = { x: 170, y: 38 };
  const R = 80;
  return (
    <svg viewBox="0 0 340 205" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Egyenes körkúp sugara 6 cm, alkotója 12 cm, hajlásszöge keresett">
      <ellipse cx={O.x} cy={O.y} rx={R} ry={22} fill={LILAC} fillOpacity={0.45} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points={`${S.x},${S.y} ${O.x},${O.y} ${O.x + R},${O.y}`} fill={AMBER_BG} fillOpacity={0.6} />
      <line x1={S.x} y1={S.y} x2={O.x - R} y2={O.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={S.x} y1={S.y} x2={O.x + R} y2={O.y} stroke={AMBER} strokeWidth={2.5} />
      <line x1={S.x} y1={S.y} x2={O.x} y2={O.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={O.x} y1={O.y} x2={O.x + R} y2={O.y} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      {rightAngleMark(O.x, O.y, S.x, S.y, O.x + R, O.y, 13, EMERALD)}
      {angleArc(O.x + R, O.y, O.x, O.y, S.x, S.y, 26, AMBER, AMBER_BG)}
      <text x={O.x + 40} y={O.y + 15} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>r = 6 cm</text>
      <text x={O.x + 56} y={96} fontSize={12} fontWeight={700} fill={DARK_AMBER}>a = 12 cm</text>
      <text x={O.x + R - 46} y={O.y - 10} fontSize={13} fontWeight={700} fill={DARK_AMBER}>α = ?</text>
    </svg>
  );
}

/** 5. Derékszögű trapéz 60°-os szöggel és keresett magassággal. */
export function QuizEmeltTrapezoidFigure() {
  const A = { x: 65, y: 175 };
  const B = { x: 275, y: 175 };
  const C = { x: 205, y: 60 };
  const D = { x: 65, y: 60 };
  const T = { x: C.x, y: B.y };
  return (
    <svg viewBox="0 0 340 205" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Derékszögű trapéz 14 cm és 8 cm alapokkal, 60 fokos szöggel">
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      {rightAngleMark(A.x, A.y, B.x, B.y, D.x, D.y, 13, SLATE)}
      {rightAngleMark(T.x, T.y, B.x, B.y, C.x, C.y, 13, ROSE)}
      {angleArc(B.x, B.y, T.x, T.y, C.x, C.y, 28, EMERALD, EMERALD_BG)}
      <text x={135} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>c = 8 cm</text>
      <text x={170} y={195} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a = 14 cm</text>
      <text x={B.x - 42} y={B.y - 10} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>60°</text>
      <text x={T.x - 16} y={122} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_ROSE}>m = ?</text>
    </svg>
  );
}
