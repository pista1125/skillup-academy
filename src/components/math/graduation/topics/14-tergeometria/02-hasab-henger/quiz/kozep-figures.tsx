/** 14.2 Hasáb és henger – középszintű kvíz ábrák (nem-spoileres, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const INDIGO_BG = '#e0e7ff';
const LILAC = '#ede9fe';
const SKY_BG = '#e0f2fe';
const EMERALD_BG = '#d1fae5';
const DARK_INDIGO = '#312e81';
const DARK_PURPLE = '#4c1d95';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';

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

/** 1. Téglatest adott 3 cm, 4 cm, 12 cm élekkel (testátló feladathoz). */
export function QuizKozepCuboidFigure() {
  return (
    <svg
      viewBox="0 0 280 185"
      className="w-full max-w-[280px] h-auto mx-auto block"
      role="img"
      aria-label="Téglatest 3 cm, 4 cm és 12 cm élekkel, berajzolt testátlóval"
    >
      <line x1={92} y1={124} x2={92} y2={38} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />
      <line x1={92} y1={124} x2={212} y2={124} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />
      <line x1={54} y1={154} x2={92} y2={124} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />

      <polygon points="54,68 174,68 174,154 54,154" fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={2} />
      <polygon points="174,68 212,38 212,124 174,154" fill={LILAC} fillOpacity={0.7} stroke={INDIGO} strokeWidth={2} />
      <polygon points="54,68 92,38 212,38 174,68" fill={SKY_BG} fillOpacity={0.7} stroke={INDIGO} strokeWidth={2} />

      <line x1={54} y1={154} x2={212} y2={38} stroke={ROSE} strokeWidth={2.3} />
      {rightAngleMark(174, 154, 54, 154, 174, 68, 11, INDIGO)}

      <text x={114} y={172} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>a = 3 cm</text>
      <text x={208} y={150} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>b = 4 cm</text>
      <text x={238} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>c = 12 cm</text>
      <text x={122} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>D = ?</text>
    </svg>
  );
}

/** 2. Forgáshenger d = 10 cm átmérővel és m = 8 cm magassággal. */
export function QuizKozepCylinderFigure() {
  return (
    <svg
      viewBox="0 0 260 185"
      className="w-full max-w-[260px] h-auto mx-auto block"
      role="img"
      aria-label="Forgáshenger 10 cm átmérővel és 8 cm magassággal"
    >
      <path d="M 68 46 L 68 144 A 58 16 0 0 0 184 144 L 184 46 Z" fill={INDIGO_BG} fillOpacity={0.55} />
      <path d="M 68 144 A 58 16 0 0 1 184 144" fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />
      <path d="M 68 144 A 58 16 0 0 0 184 144" fill="none" stroke={INDIGO} strokeWidth={2} />
      <line x1={68} y1={46} x2={68} y2={144} stroke={INDIGO} strokeWidth={2} />
      <line x1={184} y1={46} x2={184} y2={144} stroke={INDIGO} strokeWidth={2} />
      <ellipse cx={126} cy={46} rx={58} ry={16} fill={SKY_BG} stroke={INDIGO} strokeWidth={2} />

      {/* Átmérő d = 10 cm */}
      <line x1={68} y1={144} x2={184} y2={144} stroke={EMERALD} strokeWidth={2} />
      <line x1={126} y1={46} x2={126} y2={144} stroke={ROSE} strokeWidth={1.5} strokeDasharray="4,3" />
      {rightAngleMark(126, 144, 126, 46, 184, 144, 11, ROSE)}

      <text x={126} y={174} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>d = 10 cm</text>
      <text x={214} y={100} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>m = 8 cm</text>
    </svg>
  );
}

/** 3. Derékszögű háromszög alapú egyenes hasáb (3, 4, 5 cm alap, 10 cm magasság). */
export function QuizKozepTriPrismFigure() {
  return (
    <svg
      viewBox="0 0 280 185"
      className="w-full max-w-[280px] h-auto mx-auto block"
      role="img"
      aria-label="Derékszögű háromszög alapú egyenes hasáb 3 cm, 4 cm, 5 cm alapélekkel és 10 cm magassággal"
    >
      {/* Alap: (62,150), (192,150), (112,118) */}
      <polygon points="62,150 192,150 112,118" fill={EMERALD_BG} fillOpacity={0.55} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4,3" />
      <line x1={112} y1={118} x2={112} y2={36} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />

      <polygon points="62,68 192,68 192,150 62,150" fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={2} />
      <polygon points="62,68 192,68 112,36" fill={EMERALD_BG} fillOpacity={0.85} stroke={EMERALD} strokeWidth={2} />

      {/* Derékszög az alapháromszög csúcsánál (112, 36) */}
      {rightAngleMark(112, 36, 62, 68, 192, 68, 11, EMERALD)}
      {/* Derékszög az oldalélnél */}
      {rightAngleMark(192, 150, 62, 150, 192, 68, 11, INDIGO)}

      <text x={78} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>3 cm</text>
      <text x={162} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>4 cm</text>
      <text x={127} y={168} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>5 cm</text>
      <text x={225} y={114} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>m = 10 cm</text>
    </svg>
  );
}

/** 4. Henger kiterített palásttéglalapja (12π cm × 5 cm). */
export function QuizKozepNetFigure() {
  return (
    <svg
      viewBox="0 0 280 155"
      className="w-full max-w-[280px] h-auto mx-auto block"
      role="img"
      aria-label="Henger kiterített palástja, 12π cm széles és 5 cm magas téglalap"
    >
      <rect x={36} y={32} width={186} height={82} fill={LILAC} fillOpacity={0.75} stroke={PURPLE} strokeWidth={2} />
      {rightAngleMark(36, 114, 222, 114, 36, 32, 12, PURPLE)}

      <text x={129} y={78} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_PURPLE}>
        Kiterített hengerpalást
      </text>
      <text x={129} y={134} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        12π cm
      </text>
      <text x={248} y={78} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        5 cm
      </text>
    </svg>
  );
}

/** 5. Üreges cső keresztmetszete (R = 5 cm, r = 3 cm). */
export function QuizKozepPipeFigure() {
  return (
    <svg
      viewBox="0 0 240 180"
      className="w-full max-w-[240px] h-auto mx-auto block"
      role="img"
      aria-label="Üreges cső körgyűrű keresztmetszete R = 5 cm külső és r = 3 cm belső sugárral"
    >
      <circle cx={120} cy={92} r={66} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={120} cy={92} r={39} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
      <circle cx={120} cy={92} r={2.5} fill={SLATE} />

      <line x1={120} y1={92} x2={186} y2={92} stroke={INDIGO} strokeWidth={2} />
      <line x1={120} y1={92} x2={93} y2={65} stroke={ROSE} strokeWidth={2} />

      <text x={165} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>R = 5 cm</text>
      <text x={94} y={108} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>r = 3 cm</text>
    </svg>
  );
}
