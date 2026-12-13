/** 13.3 Az egyenes egyenlete – emelt szintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const EMERALD_BG = '#d1fae5';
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

/** 1. Két metsző egyenes közötti φ hajlásszög. */
export function QuizEmeltAngleFigure() {
  const M = { x: 165, y: 105 };
  return (
    <svg
      viewBox="0 0 340 190"
      role="img"
      aria-label="Két metsző egyenes közötti φ hajlásszög"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {angleArc(M.x, M.y, 295, 72, 235, 25, 40, EMERALD, EMERALD_BG)}
      <line x1={35} y1={138} x2={295} y2={72} stroke={INDIGO} strokeWidth={2.4} />
      <text x={298} y={76} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>e₁</text>
      <line x1={95} y1={185} x2={235} y2={25} stroke={PURPLE} strokeWidth={2.4} />
      <text x={242} y={32} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>e₂</text>
      <text x={214} y={84} fontSize={14} fontWeight={700} fill={DARK_EMERALD}>φ</text>
      <circle cx={M.x} cy={M.y} r={4} fill={SLATE} />
    </svg>
  );
}

/** 2. Pont távolsága egyenestől (merőleges talpponttal). */
export function QuizEmeltDistFigure() {
  // e: (40, 155) -> (300, 95), T(185, 121.5), merőleges felfelé P(165, 35)
  const T = { x: 185, y: 122 };
  const P = { x: 165, y: 36 };
  return (
    <svg
      viewBox="0 0 340 185"
      role="img"
      aria-label="Egy P pont merőleges távolsága az e egyenestől"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <line x1={35} y1={157} x2={305} y2={94} stroke={INDIGO} strokeWidth={2.5} />
      <text x={308} y={97} fontSize={14} fontWeight={700} fill={DARK_INDIGO} fontStyle="italic">e</text>
      <line x1={P.x} y1={P.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      {rightAngleMark(T.x, T.y, 305, 94, P.x, P.y, 13, SLATE)}
      <text x={184} y={78} fontSize={14} fontWeight={700} fill={DARK_ROSE}>d = ?</text>
      <circle cx={P.x} cy={P.y} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={P.x - 18} y={P.y + 4} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>P</text>
      <circle cx={T.x} cy={T.y} r={4} fill={EMERALD} />
    </svg>
  );
}

/** 3. Két metsző egyenes merőleges szögfelezői. */
export function QuizEmeltBisectorFigure() {
  const M = { x: 170, y: 98 };
  return (
    <svg
      viewBox="0 0 340 195"
      role="img"
      aria-label="Két metsző egyenes két merőleges szögfelező egyenese"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <line x1={45} y1={98} x2={295} y2={98} stroke={SLATE} strokeWidth={2.2} />
      <text x={298} y={102} fontSize={12} fontWeight={700} fill={SLATE}>x</text>
      <line x1={170} y1={18} x2={170} y2={178} stroke={SLATE} strokeWidth={2.2} />
      <text x={176} y={24} fontSize={12} fontWeight={700} fill={SLATE}>y</text>

      <line x1={90} y1={178} x2={250} y2={18} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 3" />
      <text x={254} y={28} fontSize={12} fontWeight={700} fill={DARK_ROSE}>s₁</text>
      <line x1={90} y1={18} x2={250} y2={178} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="6 3" />
      <text x={254} y={176} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>s₂</text>

      {rightAngleMark(M.x, M.y, 250, 18, 90, 18, 14, PURPLE)}
      <circle cx={M.x} cy={M.y} r={4} fill={SLATE} />
    </svg>
  );
}

/** 4. Pont tükörképe egyenesre (ismeretlen P'). */
export function QuizEmeltReflectFigure() {
  const T = { x: 170, y: 100 };
  const P = { x: 140, y: 40 };
  const Pp = { x: 200, y: 160 };
  return (
    <svg
      viewBox="0 0 340 195"
      role="img"
      aria-label="P pont tükörképe az e egyenesre a T talpponton keresztül"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <line x1={45} y1={162} x2={295} y2={38} stroke={INDIGO} strokeWidth={2.5} />
      <text x={298} y={42} fontSize={14} fontWeight={700} fill={DARK_INDIGO} fontStyle="italic">e</text>
      <line x1={P.x} y1={P.y} x2={Pp.x} y2={Pp.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      {rightAngleMark(T.x, T.y, 295, 38, P.x, P.y, 13, SLATE)}
      <circle cx={P.x} cy={P.y} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={P.x + 10} y={P.y + 4} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>P</text>
      <circle cx={T.x} cy={T.y} r={4.5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />
      <text x={T.x + 11} y={T.y + 15} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>T</text>
      <circle cx={Pp.x} cy={Pp.y} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={Pp.x + 10} y={Pp.y + 5} fontSize={13} fontWeight={700} fill={DARK_ROSE}>P′(?; ?)</text>
    </svg>
  );
}

/** 5. Paraméteres egyenessereg közös Q fixponttal. */
export function QuizEmeltPencilFigure() {
  const Q = { x: 175, y: 98 };
  return (
    <svg
      viewBox="0 0 340 190"
      role="img"
      aria-label="Közös Q fixponton átmenő egyenessereg"
      style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <line x1={40} y1={142} x2={305} y2={56} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={75} y1={24} x2={275} y2={172} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={125} y1={178} x2={225} y2={18} stroke={AMBER} strokeWidth={2.2} />
      <text x={294} y={48} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>e₁</text>
      <text x={280} y={175} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>e₂</text>
      <text x={230} y={24} fontSize={12} fontWeight={700} fill={DARK_AMBER}>e₃</text>
      <circle cx={Q.x} cy={Q.y} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.6} />
      <text x={Q.x + 12} y={Q.y + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>Q(?; ?)</text>
    </svg>
  );
}
