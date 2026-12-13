/** 13.4 A kör egyenlete – középszintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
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

/** 1. Kör O(2; −1) középponttal és P(5; 3) körvonalbeli ponttal. */
export function QuizKozepCenterRadiusFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 160;
  const oy = 122;
  const r = 68;
  const px = ox + 41;
  const py = oy - 54;

  return (
    <svg
      viewBox="0 0 340 215"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kör O(2; -1) középponttal, amely áthalad a P(5; 3) ponton"
    >
      <line x1={35} y1={108} x2={305} y2={108} stroke={MUTED} strokeWidth={1.3} />
      <polygon points="305,108 298,104 298,112" fill={MUTED} />
      <text x={312} y={112} fontSize={12} fontWeight={700} fill={SLATE}>x</text>

      <line x1={132} y1={202} x2={132} y2={18} stroke={MUTED} strokeWidth={1.3} />
      <polygon points="132,18 128,25 136,25" fill={MUTED} />
      <text x={120} y={24} fontSize={12} fontWeight={700} fill={SLATE}>y</text>

      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={px} y2={py} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="4,3" />

      <circle cx={ox} cy={oy} r={4.2} fill={INDIGO} />
      <text x={ox + 8} y={oy + 16} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>O(2; −1)</text>

      <circle cx={px} cy={py} r={4.2} fill={ROSE} />
      <text x={px + 8} y={py - 6} fontSize={12} fontWeight={700} fill={DARK_ROSE}>P(5; 3)</text>

      <text x={(ox + px) / 2 - 14} y={(oy + py) / 2 - 4} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r = ?</text>
    </svg>
  );
}

/** 2. Kör az A(−1; 3) és B(5; −5) átmérő-végpontokkal. */
export function QuizKozepDiameterFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 170;
  const oy = 110;
  const r = 74;
  const ax = ox - 44;
  const ay = oy - 59;
  const bx = ox + 44;
  const by = oy + 59;

  return (
    <svg
      viewBox="0 0 340 220"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kör az A(-1; 3) és B(5; -5) végpontú átmérővel és az O középponttal"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2.3} />

      <circle cx={ax} cy={ay} r={4.5} fill={ROSE} />
      <text x={ax - 10} y={ay - 8} fontSize={12} fontWeight={700} fill={DARK_ROSE} textAnchor="end">A(−1; 3)</text>

      <circle cx={bx} cy={by} r={4.5} fill={ROSE} />
      <text x={bx + 10} y={by + 12} fontSize={12} fontWeight={700} fill={DARK_ROSE}>B(5; −5)</text>

      <circle cx={ox} cy={oy} r={4.2} fill={EMERALD} />
      <text x={ox + 12} y={oy - 6} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>O(?; ?)</text>
    </svg>
  );
}

/** 3. Az x-tengelyt érintő kör O(4; 3) középponttal. */
export function QuizKozepTangentAxisFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 195;
  const oy = 100;
  const r = 64;
  const axisY = oy + r; // 164

  return (
    <svg
      viewBox="0 0 340 205"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Az x-tengelyt érintő kör O(4; 3) középponttal"
    >
      <line x1={40} y1={axisY} x2={310} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="310,164 302,160 302,168" fill={SLATE} />
      <text x={316} y={168} fontSize={12} fontWeight={700} fill={SLATE}>x</text>

      <line x1={90} y1={190} x2={90} y2={20} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="90,20 86,28 94,28" fill={SLATE} />
      <text x={78} y={26} fontSize={12} fontWeight={700} fill={SLATE}>y</text>

      <circle cx={ox} cy={oy} r={r} fill={EMERALD_BG} fillOpacity={0.4} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={ox} y2={axisY} stroke={ROSE} strokeWidth={2} strokeDasharray="4,3" />
      {rightAngleMark(ox, axisY, ox, oy, ox + 30, axisY, 11, SLATE)}

      <circle cx={ox} cy={oy} r={4.2} fill={INDIGO} />
      <text x={ox + 10} y={oy - 6} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>O(4; 3)</text>
      <circle cx={ox} cy={axisY} r={3.8} fill={ROSE} />
      <text x={ox + 8} y={(oy + axisY) / 2 + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>r = ?</text>
    </svg>
  );
}

/** 4. Kör r = 13 sugárral és d = 5 távolságra lévő AB húrral. */
export function QuizKozepChordFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 170;
  const oy = 112;
  const r = 78;
  const d = 30;
  const halfH = Math.sqrt(r * r - d * d);
  const fy = oy - d;

  return (
    <svg
      viewBox="0 0 340 212"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="13 sugarú körben az O középponttól 5 távolságra lévő AB húr"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ox - halfH} y1={fy} x2={ox + halfH} y2={fy} stroke={PURPLE} strokeWidth={2.8} />
      <line x1={ox} y1={oy} x2={ox} y2={fy} stroke={ROSE} strokeWidth={2} />
      <line x1={ox} y1={oy} x2={ox - halfH} y2={fy} stroke={EMERALD} strokeWidth={2} />
      {rightAngleMark(ox, fy, ox, oy, ox - 30, fy, 11, SLATE)}

      <circle cx={ox} cy={oy} r={4} fill={SLATE} />
      <text x={ox} y={oy + 17} fontSize={12} fontWeight={700} fill={SLATE} textAnchor="middle">O</text>
      <circle cx={ox - halfH} cy={fy} r={4} fill={PURPLE} />
      <text x={ox - halfH - 10} y={fy - 6} fontSize={12} fontWeight={700} fill={DARK_PURPLE} textAnchor="end">A</text>
      <circle cx={ox + halfH} cy={fy} r={4} fill={PURPLE} />
      <text x={ox + halfH + 10} y={fy - 6} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>B</text>

      <text x={ox + 8} y={(oy + fy) / 2 + 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>d = 5</text>
      <text x={ox - halfH / 2 - 14} y={(oy + fy) / 2 + 12} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>r = 13</text>
      <text x={ox + halfH / 2} y={fy - 10} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">AB = ?</text>
    </svg>
  );
}

/** 5. Origó középpontú kör és szelő egyenes két metszésponttal. */
export function QuizKozepSecantFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 170;
  const oy = 112;
  const r = 68;

  return (
    <svg
      viewBox="0 0 340 212"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Origó középpontú x² + y² = 25 kör és az y = x + 1 szelő egyenes metszéspontjai"
    >
      <line x1={40} y1={oy} x2={305} y2={oy} stroke={MUTED} strokeWidth={1.2} />
      <polygon points="305,112 298,108 298,116" fill={MUTED} />
      <text x={312} y={116} fontSize={12} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={196} x2={ox} y2={20} stroke={MUTED} strokeWidth={1.2} />
      <polygon points="170,20 166,27 174,27" fill={MUTED} />
      <text x={158} y={26} fontSize={12} fontWeight={700} fill={SLATE}>y</text>

      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.32} stroke={INDIGO} strokeWidth={2.2} />
      {/* y = x + 1 egyenes (skálázva: 1 egység = 13.6 px) */}
      <line x1={ox - 78} y1={oy + 64} x2={ox + 72} y2={oy - 86} stroke={AMBER} strokeWidth={2.4} />
      <text x={ox + 58} y={oy - 82} fontSize={11.5} fontWeight={700} fill={AMBER}>y = x + 1</text>

      {/* Metszéspontok (-4,-3) és (3,4) skálázva */}
      <circle cx={ox - 54.4} cy={oy + 40.8} r={4.2} fill={ROSE} />
      <text x={ox - 64} y={oy + 54} fontSize={12} fontWeight={700} fill={DARK_ROSE} textAnchor="end">A</text>
      <circle cx={ox + 40.8} cy={oy - 54.4} r={4.2} fill={ROSE} />
      <text x={ox + 48} y={oy - 56} fontSize={12} fontWeight={700} fill={DARK_ROSE}>B</text>
    </svg>
  );
}
