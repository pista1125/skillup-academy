/** 12.1 Derékszögű háromszög – középszintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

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

/** 1. Derékszögű háromszög 6-8-10 oldalakkal és α szöggel. */
export function QuizKozepTrigDefFigure() {
  const A = { x: 55, y: 175 };
  const C = { x: 275, y: 175 };
  const B = { x: 275, y: 45 };
  return (
    <svg viewBox="0 0 340 210" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Derékszögű háromszög 6 cm, 8 cm és 10 cm oldalakkal">
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`} fill={LILAC} fillOpacity={0.55} stroke={PURPLE} strokeWidth={2} />
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 15, SLATE)}
      {angleArc(A.x, A.y, C.x, C.y, B.x, B.y, 34, ROSE, ROSE_BG)}
      <text x={A.x - 14} y={A.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={C.x + 8} y={C.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={B.x + 8} y={B.y} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={A.x + 42} y={A.y - 8} fontSize={14} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={C.x + 12} y={115} fontSize={13} fontWeight={700} fill={SLATE}>6 cm</text>
      <text x={165} y={195} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>8 cm</text>
      <text x={152} y={98} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>10 cm</text>
    </svg>
  );
}

/** 2. Falnak támasztott 6 m-es létra 60°-os szöggel. */
export function QuizKozepLadderFigure() {
  const A = { x: 80, y: 180 };
  const C = { x: 245, y: 180 };
  const B = { x: 245, y: 38 };
  return (
    <svg viewBox="0 0 340 210" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Falnak támasztott 6 méteres létra 60 fokos szögben">
      <line x1={40} y1={C.y} x2={290} y2={C.y} stroke={SLATE} strokeWidth={2} />
      <line x1={C.x} y1={24} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={3} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={3.5} />
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 15, SLATE)}
      {angleArc(A.x, A.y, C.x, C.y, B.x, B.y, 32, EMERALD, EMERALD_BG)}
      <text x={A.x + 36} y={A.y - 10} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>60°</text>
      <text x={148} y={102} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_AMBER}>6 m</text>
      <text x={C.x + 12} y={115} fontSize={13} fontWeight={700} fill={DARK_ROSE}>h = ?</text>
      <text x={162} y={198} textAnchor="middle" fontSize={11} fill={MUTED}>vízszintes talaj</text>
    </svg>
  );
}

/** 3. Emelkedési szög torony magasságához (d = 40 m, α = 45°). */
export function QuizKozepElevationFigure() {
  const Obs = { x: 55, y: 175 };
  const Base = { x: 255, y: 175 };
  const Top = { x: 255, y: 45 };
  return (
    <svg viewBox="0 0 340 210" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Torony emelkedési szöge 45 fok, távolság 40 méter">
      <polygon points={`${Obs.x},${Obs.y} ${Base.x},${Base.y} ${Top.x},${Top.y}`} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <line x1={Base.x} y1={Base.y} x2={Top.x} y2={Top.y} stroke={ROSE} strokeWidth={3} />
      {rightAngleMark(Base.x, Base.y, Obs.x, Obs.y, Top.x, Top.y, 15, SLATE)}
      {angleArc(Obs.x, Obs.y, Base.x, Base.y, Top.x, Top.y, 36, EMERALD, EMERALD_BG)}
      <text x={Obs.x + 44} y={Obs.y - 8} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>45°</text>
      <text x={155} y={195} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>40 m</text>
      <text x={Base.x + 12} y={114} fontSize={13} fontWeight={700} fill={DARK_ROSE}>h = ?</text>
    </svg>
  );
}

/** 4. Rombusz magassága 10 cm oldallal és 30°-os hegyesszöggel. */
export function QuizKozepRhombusFigure() {
  const A = { x: 55, y: 170 };
  const B = { x: 215, y: 170 };
  const C = { x: 295, y: 65 };
  const D = { x: 135, y: 65 };
  const T = { x: D.x, y: A.y };
  return (
    <svg viewBox="0 0 340 205" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Rombusz 10 cm oldallal, 30 fokos szöggel és keresett magassággal">
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={LILAC} fillOpacity={0.45} stroke={PURPLE} strokeWidth={2} />
      <line x1={D.x} y1={D.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5 3" />
      {rightAngleMark(T.x, T.y, A.x, A.y, D.x, D.y, 13, ROSE)}
      {angleArc(A.x, A.y, B.x, B.y, D.x, D.y, 32, EMERALD, EMERALD_BG)}
      <text x={A.x + 36} y={A.y - 8} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>30°</text>
      <text x={82} y={110} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>10 cm</text>
      <text x={T.x + 10} y={122} fontSize={13} fontWeight={700} fill={DARK_ROSE}>m = ?</text>
    </svg>
  );
}

/** 5. Kör húrja r = 10 cm sugárral és 120°-os középponti szöggel. */
export function QuizKozepChordFigure() {
  const O = { x: 170, y: 100 };
  const R = 74;
  const ang = (60 * Math.PI) / 180;
  const P1 = { x: O.x - R * Math.sin(ang), y: O.y + R * Math.cos(ang) };
  const P2 = { x: O.x + R * Math.sin(ang), y: O.y + R * Math.cos(ang) };
  const F = { x: O.x, y: P1.y };
  return (
    <svg viewBox="0 0 340 200" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Kör 10 cm sugárral és 120 fokos középponti szöghöz tartozó húrral">
      <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <polygon points={`${O.x},${O.y} ${P1.x},${P1.y} ${P2.x},${P2.y}`} fill={AMBER_BG} fillOpacity={0.45} />
      <line x1={O.x} y1={O.y} x2={P1.x} y2={P1.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={O.x} y1={O.y} x2={P2.x} y2={P2.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={ROSE} strokeWidth={2.6} />
      <line x1={O.x} y1={O.y} x2={F.x} y2={F.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />
      {rightAngleMark(F.x, F.y, O.x, O.y, P2.x, P2.y, 12, EMERALD)}
      {angleArc(O.x, O.y, P1.x, P1.y, P2.x, P2.y, 24, AMBER, AMBER_BG)}
      <circle cx={O.x} cy={O.y} r={3} fill={SLATE} />
      <text x={O.x} y={O.y - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>O</text>
      <text x={O.x + 28} y={O.y + 12} fontSize={12} fontWeight={700} fill={DARK_AMBER}>120°</text>
      <text x={O.x - 42} y={O.y + 10} fontSize={12} fontWeight={700} fill={SLATE}>r = 10</text>
      <text x={O.x} y={F.y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>h = ?</text>
    </svg>
  );
}
