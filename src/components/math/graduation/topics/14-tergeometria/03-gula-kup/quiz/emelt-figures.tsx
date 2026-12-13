/** 14.3 Gúla, kúp és csonka testek – emelt szintű kvíz SVG ábrák (nem-spoileres, magyar derékszög-jelöléssel). */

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
const DARK_INDIGO = '#312e81';
const DARK_PURPLE = '#4c1d95';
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
  r = 11,
  color = INDIGO,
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
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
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
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
  if (fill !== 'none') {
    return (
      <g>
        <path
          d={`M ${vx} ${vy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.72}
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

/** 1. Csonka kúp kiegészítése teljes kúppá: R = 9, r = 3, m = 8, h = ? */
export function QuizEmeltCompletionFigure() {
  return (
    <svg
      viewBox="0 0 280 205"
      role="img"
      aria-label="Csonka kúp kiegészítése teljes kúppá R = 9, r = 3, m = 8 adatokkal"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={272} height={197} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="56,178 224,178 168,84 112,84" fill={INDIGO_BG} fillOpacity={0.55} stroke={SLATE} strokeWidth={2} />
      <polygon points="112,84 168,84 140,34" fill={AMBER_BG} fillOpacity={0.65} stroke={AMBER} strokeWidth={1.7} strokeDasharray="4 3" />

      <line x1={140} y1={34} x2={140} y2={178} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={140} y1={84} x2={168} y2={84} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={140} y1={178} x2={224} y2={178} stroke={EMERALD} strokeWidth={2.2} />
      {rightAngleMark(140, 84, 140, 34, 168, 84, 9, PURPLE)}
      {rightAngleMark(140, 178, 140, 84, 224, 178, 10, EMERALD)}

      <text x={132} y={66} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_AMBER}>h = ?</text>
      <text x={132} y={136} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>m = 8</text>
      <text x={156} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>r = 3</text>
      <text x={184} y={192} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>R = 9</text>
    </svg>
  );
}

/** 2. Négyzet alapú gúla: α = 45° oldallap-hajlásszög, a = 8. */
export function QuizEmeltPyramidTrigFigure() {
  return (
    <svg
      viewBox="0 0 280 200"
      role="img"
      aria-label="Szabályos négyzet alapú gúla a = 8 alapéllel és 45 fokos oldallap-hajlásszöggel"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={272} height={192} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="52,164 184,164 226,126 94,126" fill={INDIGO_BG} fillOpacity={0.35} />
      <line x1={52} y1={164} x2={94} y2={126} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={94} y1={126} x2={226} y2={126} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={139} y1={42} x2={94} y2={126} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 4" />

      <polygon points="139,145 139,42 205,145" fill={ROSE_BG} fillOpacity={0.55} />
      {rightAngleMark(139, 145, 139, 42, 205, 145, 11, INDIGO)}
      {angleArc(205, 145, 139, 145, 139, 42, 22, ROSE, ROSE_BG)}

      <line x1={52} y1={164} x2={184} y2={164} stroke={SLATE} strokeWidth={2} />
      <line x1={184} y1={164} x2={226} y2={126} stroke={SLATE} strokeWidth={2} />
      <line x1={139} y1={42} x2={52} y2={164} stroke={SLATE} strokeWidth={1.8} />
      <line x1={139} y1={42} x2={184} y2={164} stroke={SLATE} strokeWidth={1.8} />
      <line x1={139} y1={42} x2={226} y2={126} stroke={SLATE} strokeWidth={1.8} />

      <line x1={139} y1={42} x2={139} y2={145} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={139} y1={145} x2={205} y2={145} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={139} y1={42} x2={205} y2={145} stroke={ROSE} strokeWidth={2.4} />

      <text x={118} y={180} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>a = 8</text>
      <text x={131} y={102} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>m</text>
      <text x={180} y={138} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>α = 45°</text>
    </svg>
  );
}

/** 3. Csúcsával lefelé álló kúp alakú pohár vízszint-feladathoz. */
export function QuizEmeltWaterConeFigure() {
  return (
    <svg
      viewBox="0 0 260 200"
      role="img"
      aria-label="Csúcsával lefelé álló kúp alakú pohár, félig megtöltve a magasság feléig"
      style={{ width: '100%', maxWidth: 260, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={252} height={192} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      {/* Teljes kúp */}
      <polygon points="56,42 204,42 130,174" fill={INDIGO_BG} fillOpacity={0.25} stroke={SLATE} strokeWidth={1.8} />
      {/* Víz (alsó kúp, magasság x = M/2 -> y = 108) */}
      <polygon points="93,108 167,108 130,174" fill="#bae6fd" fillOpacity={0.85} stroke="#0284c7" strokeWidth={1.8} />
      <ellipse cx={130} cy={42} rx={74} ry={13} fill={LILAC} fillOpacity={0.4} stroke={SLATE} strokeWidth={1.8} />
      <ellipse cx={130} cy={108} rx={37} ry={7} fill="#7dd3fc" fillOpacity={0.75} stroke="#0284c7" strokeWidth={1.6} />

      <line x1={130} y1={42} x2={130} y2={174} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />
      <text x={218} y={112} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>M</text>
      <line x1={210} y1={42} x2={210} y2={174} stroke={INDIGO} strokeWidth={1.4} />
      <text x={130} y={146} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#0369a1">víz (x)</text>
    </svg>
  );
}

/** 4. Kúpba írt henger tengelymetszete. */
export function QuizEmeltInscribedCylFigure() {
  return (
    <svg
      viewBox="0 0 280 200"
      role="img"
      aria-label="R sugarú, M magasságú kúpba írt r sugarú, m magasságú henger tengelymetszete"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={272} height={192} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      {/* Kúp tengelymetszete */}
      <polygon points="46,166 234,166 140,28" fill={LILAC} fillOpacity={0.45} stroke={SLATE} strokeWidth={2} />
      {/* Beírt henger tengelymetszete */}
      <rect x={86} y={87} width={108} height={79} fill={EMERALD_BG} fillOpacity={0.75} stroke={EMERALD} strokeWidth={2} />
      <line x1={140} y1={28} x2={140} y2={166} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="5 3" />
      {rightAngleMark(140, 166, 140, 28, 234, 166, 10, INDIGO)}

      <text x={132} y={64} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>M − m</text>
      <text x={132} y={132} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>m</text>
      <text x={167} y={102} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={188} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>R</text>
    </svg>
  );
}

/** 5. Forgáskúp nyílásszöge (2ω) és kiterített palástja. */
export function QuizEmeltConeAngleFigure() {
  return (
    <svg
      viewBox="0 0 260 195"
      role="img"
      aria-label="Forgáskúp tengelymetszete 2ω csúcsszöggel, a alkotóval és r sugárral"
      style={{ width: '100%', maxWidth: 260, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={252} height={187} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="48,162 212,162 130,34" fill={INDIGO_BG} fillOpacity={0.45} stroke={SLATE} strokeWidth={2} />
      {angleArc(130, 34, 48, 162, 212, 162, 28, PURPLE, LILAC)}
      {rightAngleMark(130, 162, 130, 34, 212, 162, 11, INDIGO)}

      <line x1={130} y1={34} x2={130} y2={162} stroke={INDIGO} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={130} y1={34} x2={212} y2={162} stroke={ROSE} strokeWidth={2.4} />
      <line x1={130} y1={162} x2={212} y2={162} stroke={EMERALD} strokeWidth={2.4} />

      <text x={130} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>2ω</text>
      <text x={172} y={178} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={182} y={96} fontSize={12.5} fontWeight={700} fill={ROSE}>a</text>
      <text x={122} y={114} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>m</text>
    </svg>
  );
}
