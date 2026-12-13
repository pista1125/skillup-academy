/** 14.2 Hasáb és henger – emelt szintű kvíz ábrák (nem-spoileres, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const LILAC = '#ede9fe';
const SKY_BG = '#e0f2fe';
const EMERALD_BG = '#d1fae5';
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
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
  const dotX = vx + 0.38 * r * (uAx + uBx);
  const dotY = vy + 0.38 * r * (uAy + uBy);

  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Ferde hasáb b = 10 cm oldaléllel és 30° hajlásszöggel. */
export function QuizEmeltObliquePrismFigure() {
  return (
    <svg
      viewBox="0 0 280 175"
      className="w-full max-w-[280px] h-auto mx-auto block"
      role="img"
      aria-label="Ferde hasáb 10 cm oldaléllel és 30 fokos hajlásszöggel az alapsíkhoz"
    >
      <line x1={26} y1={142} x2={256} y2={142} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4,3" />

      <polygon points="44,142 156,142 212,56 100,56" fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      <polygon points="100,56 212,56 236,36 124,36" fill={SKY_BG} fillOpacity={0.8} stroke={INDIGO} strokeWidth={1.7} />
      <polygon points="156,142 180,122 236,36 212,56" fill={LILAC} fillOpacity={0.7} stroke={INDIGO} strokeWidth={1.7} />

      <line x1={212} y1={56} x2={212} y2={142} stroke={ROSE} strokeWidth={2} strokeDasharray="5,3" />
      {rightAngleMark(212, 142, 156, 142, 212, 56, 12, ROSE)}

      <path d="M 178 142 A 22 22 0 0 0 168 124" fill="none" stroke={EMERALD} strokeWidth={2} />
      <text x={188} y={134} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>30°</text>
      <text x={165} y={96} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>b = 10 cm</text>
      <text x={228} y={102} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>m</text>
      <text x={100} y={160} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        T<tspan dy={3} fontSize={8.5}>a</tspan><tspan dy={-3}> = 18 cm²</tspan>
      </text>
    </svg>
  );
}

/** 2. Henger felülnézete r = 10 cm sugárral és tengelytől t = 6 cm távolságra lévő síkmetszet húrjával. */
export function QuizEmeltCylinderSliceFigure() {
  return (
    <svg
      viewBox="0 0 240 185"
      className="w-full max-w-[240px] h-auto mx-auto block"
      role="img"
      aria-label="Henger alapköre r = 10 cm sugárral és a középponttól t = 6 cm távolságra húzott metszethúrral"
    >
      <circle cx={120} cy={92} r={70} fill={SKY_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      {/* t = 6 -> 42px lefelé: y = 134, félhúr = sqrt(70^2 - 42^2) = 56px */}
      <line x1={64} y1={134} x2={176} y2={134} stroke={ROSE} strokeWidth={2.5} />
      <line x1={120} y1={92} x2={120} y2={134} stroke={EMERALD} strokeWidth={2} />
      <line x1={120} y1={92} x2={176} y2={134} stroke={PURPLE} strokeWidth={2} />
      <circle cx={120} cy={92} r={3} fill={SLATE} />

      {rightAngleMark(120, 134, 176, 134, 120, 92, 11, EMERALD)}

      <text x={104} y={118} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>t = 6</text>
      <text x={156} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r = 10</text>
      <text x={120} y={152} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>h = ?</text>
    </svg>
  );
}

/** 3. Hengerbe írt négyzet felülnézete (r = 6 cm). */
export function QuizEmeltInscribedSquareFigure() {
  return (
    <svg
      viewBox="0 0 230 185"
      className="w-full max-w-[230px] h-auto mx-auto block"
      role="img"
      aria-label="r = 6 cm sugarú körbe írt négyzet, a hengerbe írt négyzet alapú hasáb felülnézete"
    >
      <circle cx={115} cy={92} r={68} fill={SKY_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      <rect x={67} y={44} width={96} height={96} fill={INDIGO_BG} fillOpacity={0.75} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={115} y1={92} x2={163} y2={44} stroke={ROSE} strokeWidth={2.2} />
      <circle cx={115} cy={92} r={3} fill={ROSE} />

      {rightAngleMark(163, 140, 67, 140, 163, 44, 11, PURPLE)}

      <text x={152} y={76} fontSize={12} fontWeight={700} fill={DARK_ROSE}>r = 6</text>
      <text x={115} y={156} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>a = ?</text>
    </svg>
  );
}

/** 4. Félhenger tetejű csarnok keresztmetszete (8 m széles, 4 m magas falak + r = 4 m félkör). */
export function QuizEmeltHalfCylRoofFigure() {
  return (
    <svg
      viewBox="0 0 260 185"
      className="w-full max-w-[260px] h-auto mx-auto block"
      role="img"
      aria-label="Félhenger tetejű raktárcsarnok keresztmetszete: 8 m széles, 4 m magas téglalap és r = 4 m sugarú félkör"
    >
      {/* Félkör: cx=130, cy=96, r=60 */}
      <path d="M 70 96 A 60 60 0 0 1 190 96 Z" fill={SKY_BG} fillOpacity={0.8} stroke={INDIGO} strokeWidth={2} />
      {/* Téglalap: x=70..190, y=96..156 */}
      <rect x={70} y={96} width={120} height={60} fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      <line x1={70} y1={96} x2={190} y2={96} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={130} y1={96} x2={130} y2={36} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4,3" />

      {rightAngleMark(70, 156, 190, 156, 70, 96, 11, INDIGO)}

      <text x={146} y={70} fontSize={12} fontWeight={700} fill={DARK_ROSE}>r = 4 m</text>
      <text x={130} y={174} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>8 m</text>
      <text x={212} y={130} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>4 m</text>
    </svg>
  );
}

/** 5. Négyzet alakú lemez sarokkivágással (nyitott doboz optimalizálásához). */
export function QuizEmeltBoxCutFigure() {
  return (
    <svg
      viewBox="0 0 230 185"
      className="w-full max-w-[230px] h-auto mx-auto block"
      role="img"
      aria-label="Négyzet alakú lemez, amelynek négy sarkából x oldalú négyzeteket vágunk ki"
    >
      {/* Nagy négyzet: 45..185 (140x140), sarokkivágás: 26x26 */}
      <rect x={45} y={22} width={140} height={140} fill={EMERALD_BG} fillOpacity={0.55} stroke={EMERALD} strokeWidth={2} />

      {/* 4 kivágott sarok */}
      <rect x={45} y={22} width={26} height={26} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3,2" />
      <rect x={159} y={22} width={26} height={26} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3,2" />
      <rect x={45} y={136} width={26} height={26} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3,2" />
      <rect x={159} y={136} width={26} height={26} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3,2" />

      {/* Hajtásvonalak */}
      <rect x={71} y={48} width={88} height={88} fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="4,3" />
      {rightAngleMark(71, 136, 159, 136, 71, 48, 10, INDIGO)}

      <text x={58} y={39} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>x</text>
      <text x={115} y={96} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a − 2x</text>
      <text x={115} y={178} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>a = 30 cm</text>
    </svg>
  );
}
