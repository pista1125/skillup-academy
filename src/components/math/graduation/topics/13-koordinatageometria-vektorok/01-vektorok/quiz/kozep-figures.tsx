/** 13.1 Vektorok – középszintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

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
  if (fill !== 'none') {
    return (
      <g>
        <path
          d={`M ${vx} ${vy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.7}
        />
        <path
          d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
          fill="none"
          stroke={color}
          strokeWidth={1.6}
        />
      </g>
    );
  }
  return (
    <path
      d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
    />
  );
}

function vectorArrow(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 2.4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const headLen = 9;
  const headHalf = 3.8;
  const baseX = x2 - ux * headLen;
  const baseY = y2 - uy * headLen;
  return (
    <g>
      <line x1={x1} y1={y1} x2={baseX} y2={baseY} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <polygon
        points={`${x2.toFixed(1)},${y2.toFixed(1)} ${(baseX - uy * headHalf).toFixed(1)},${(baseY + ux * headHalf).toFixed(1)} ${(baseX + uy * headHalf).toFixed(1)},${(baseY - ux * headHalf).toFixed(1)}`}
        fill={color}
      />
    </g>
  );
}

/** 1. Két pont közötti vektor a koordináta-rendszerben (vek-k-01). */
export function QuizKozepGridVecFigure() {
  const ox = 75;
  const oy = 165;
  const u = 26;
  const pt = (x: number, y: number) => ({ x: ox + x * u, y: oy - y * u });
  const A = pt(1, 2);
  const B = pt(5, 5);

  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label="A(1; 2) és B(5; 5) pontok közötti AB vektor a koordináta-rendszerben"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`gx-${i}`} x1={ox + i * u} y1={18} x2={ox + i * u} y2={175} stroke="#e2e8f0" strokeWidth={1} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((j) => (
        <line key={`gy-${j}`} x1={55} y1={oy - j * u} x2={250} y2={oy - j * u} stroke="#e2e8f0" strokeWidth={1} />
      ))}
      {vectorArrow(50, oy, 258, oy, SLATE, 1.5)}
      {vectorArrow(ox, 182, ox, 14, SLATE, 1.5)}
      <text x={264} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>x</text>
      <text x={ox - 13} y={22} fontSize={11.5} fontWeight={700} fill={SLATE}>y</text>

      {[1, 2, 3, 4, 5].map((i) => (
        <text key={`tx-${i}`} x={ox + i * u} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>{i}</text>
      ))}
      {[1, 2, 3, 4, 5].map((j) => (
        <text key={`ty-${j}`} x={ox - 10} y={oy - j * u + 3} textAnchor="end" fontSize={10} fill={MUTED}>{j}</text>
      ))}

      {vectorArrow(A.x, A.y, B.x, B.y, INDIGO, 2.8)}
      <circle cx={A.x} cy={A.y} r={3.8} fill={DARK_INDIGO} />
      <circle cx={B.x} cy={B.y} r={3.8} fill={DARK_INDIGO} />
      <text x={A.x - 6} y={A.y + 15} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>A(1; 2)</text>
      <text x={B.x + 6} y={B.y - 6} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>B(5; 5)</text>
    </svg>
  );
}

/** 2. Paralelogramma vektoros átlója (vek-k-04). */
export function QuizKozepParallelogramFigure() {
  const A = { x: 55, y: 150 };
  const B = { x: 185, y: 150 };
  const D = { x: 110, y: 55 };
  const C = { x: 240, y: 55 };

  return (
    <svg
      viewBox="0 0 300 185"
      role="img"
      aria-label="ABCD paralelogramma az AB = a és AD = b oldalvektorokkal, valamint a kérdéses DB átlóvektorral"
      style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={INDIGO_BG} opacity={0.45} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.5} />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.5} />

      {vectorArrow(A.x, A.y, B.x, B.y, INDIGO, 2.6)}
      {vectorArrow(A.x, A.y, D.x, D.y, EMERALD, 2.6)}
      {vectorArrow(D.x, D.y, B.x, B.y, ROSE, 2.6)}

      <text x={A.x - 14} y={A.y + 14} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 14} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 6} y={C.y - 4} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 14} y={D.y - 4} fontSize={12} fontWeight={700} fill={SLATE}>D</text>

      <text x={120} y={168} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={70} y={98} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>b</text>
      <text x={165} y={98} fontSize={13} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 3. Két vektor hajlásszöggel skaláris szorzathoz (vek-k-08). */
export function QuizKozepDotAngleFigure() {
  const O = { x: 60, y: 145 };
  const A = { x: 245, y: 145 };
  const B = { x: 145, y: 40 };

  return (
    <svg
      viewBox="0 0 300 175"
      role="img"
      aria-label="Két közös kezdőpontú vektor 60 fokos hajlásszöggel, hosszaik 6 és 4"
      style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {angleArc(O.x, O.y, A.x, A.y, B.x, B.y, 38, AMBER, AMBER_BG)}
      {vectorArrow(O.x, O.y, A.x, A.y, INDIGO, 2.8)}
      {vectorArrow(O.x, O.y, B.x, B.y, EMERALD, 2.8)}
      <circle cx={O.x} cy={O.y} r={3.5} fill={SLATE} />

      <text x={160} y={164} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>|a| = 6</text>
      <text x={82} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>|b| = 4</text>
      <text x={108} y={130} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>60°</text>
    </svg>
  );
}

/** 4. Merőleges elforgatás (vek-k-16). */
export function QuizKozepPerpFigure() {
  const ox = 145;
  const oy = 115;
  const u = 22;
  const V = { x: ox + 4 * u, y: oy - 3 * u };
  const N = { x: ox - 3 * u, y: oy - 4 * u };

  return (
    <svg
      viewBox="0 0 300 165"
      role="img"
      aria-label="A v = (4; 3) vektor és a rá merőleges, pozitív irányban 90 fokkal elforgatott ismeretlen n vektor"
      style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {vectorArrow(35, oy, 265, oy, SLATE, 1.4)}
      {vectorArrow(ox, 150, ox, 14, SLATE, 1.4)}
      <text x={270} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>
      <text x={ox - 12} y={20} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {rightAngleMark(ox, oy, V.x, V.y, N.x, N.y, 14, PURPLE)}
      {vectorArrow(ox, oy, V.x, V.y, INDIGO, 2.6)}
      {vectorArrow(ox, oy, N.x, N.y, PURPLE, 2.6)}
      <circle cx={ox} cy={oy} r={3.5} fill={SLATE} />

      <text x={V.x + 6} y={V.y - 4} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>v = (4; 3)</text>
      <text x={N.x - 8} y={N.y + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>n = ?</text>
    </svg>
  );
}

/** 5. Háromszög csúcsszöge koordinátákkal (vek-k-23). */
export function QuizKozepTriangleAngleFigure() {
  const ox = 55;
  const oy = 155;
  const u = 38;
  const A = { x: ox, y: oy };
  const B = { x: ox + 4 * u, y: oy };
  const C = { x: ox + 2 * u, y: oy - 2 * u };

  return (
    <svg
      viewBox="0 0 280 185"
      role="img"
      aria-label="ABC háromszög az A(0; 0), B(4; 0) és C(2; 2) csúcsokkal, az A csúcsnál lévő ismeretlen α szöggel"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} opacity={0.45} />
      {angleArc(A.x, A.y, B.x, B.y, C.x, C.y, 32, AMBER, AMBER_BG)}
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.6} />

      {vectorArrow(A.x, A.y, B.x, B.y, INDIGO, 2.6)}
      {vectorArrow(A.x, A.y, C.x, C.y, EMERALD, 2.6)}

      <text x={A.x - 10} y={A.y + 15} fontSize={11.5} fontWeight={700} fill={SLATE}>A(0; 0)</text>
      <text x={B.x - 6} y={B.y + 15} fontSize={11.5} fontWeight={700} fill={SLATE}>B(4; 0)</text>
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>C(2; 2)</text>
      <text x={A.x + 38} y={A.y - 10} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>α = ?</text>
    </svg>
  );
}
