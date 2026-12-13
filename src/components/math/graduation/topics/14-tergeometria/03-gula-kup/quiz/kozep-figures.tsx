/** 14.3 Gúla, kúp és csonka testek – középszintű kvíz SVG ábrák (nem-spoileres, magyar derékszög-jelöléssel). */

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
const AMBER_BG = '#fef3c7';
const DARK_INDIGO = '#312e81';
const DARK_PURPLE = '#4c1d95';
const DARK_EMERALD = '#065f46';

function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 12,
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

/** 1. Négyzet alapú gúla a = 6 cm, m = 4 cm, m_o = ? */
export function QuizKozepPyramidFigure() {
  return (
    <svg
      viewBox="0 0 280 200"
      role="img"
      aria-label="Szabályos négyzet alapú gúla 6 cm alapéllel és 4 cm magassággal"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={272} height={192} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="56,162 184,162 224,126 96,126" fill={INDIGO_BG} fillOpacity={0.35} />
      <line x1={56} y1={162} x2={96} y2={126} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={96} y1={126} x2={224} y2={126} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={140} y1={34} x2={96} y2={126} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 4" />

      <polygon points="140,144 140,34 204,144" fill={EMERALD_BG} fillOpacity={0.55} />
      {rightAngleMark(140, 144, 140, 34, 204, 144, 11, INDIGO)}

      <line x1={56} y1={162} x2={184} y2={162} stroke={SLATE} strokeWidth={2} />
      <line x1={184} y1={162} x2={224} y2={126} stroke={SLATE} strokeWidth={2} />
      <line x1={140} y1={34} x2={56} y2={162} stroke={SLATE} strokeWidth={1.8} />
      <line x1={140} y1={34} x2={184} y2={162} stroke={SLATE} strokeWidth={1.8} />
      <line x1={140} y1={34} x2={224} y2={126} stroke={SLATE} strokeWidth={1.8} />

      <line x1={140} y1={34} x2={140} y2={144} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={140} y1={144} x2={204} y2={144} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={140} y1={34} x2={204} y2={144} stroke={ROSE} strokeWidth={2.4} />

      <text x={132} y={96} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>m = 4</text>
      <text x={120} y={178} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>a = 6</text>
      <text x={182} y={88} fontSize={12.5} fontWeight={700} fill={ROSE}>
        m<tspan dy="3" fontSize="9">o</tspan><tspan dy="-3"> = ?</tspan>
      </text>
    </svg>
  );
}

/** 2. Forgáskúp r = 3 cm, m = 4 cm, a = ? */
export function QuizKozepConeFigure() {
  return (
    <svg
      viewBox="0 0 260 200"
      role="img"
      aria-label="Forgáskúp r = 3 cm sugárral és m = 4 cm magassággal"
      style={{ width: '100%', maxWidth: 260, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={252} height={192} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <ellipse cx={130} cy={156} rx={68} ry={18} fill={INDIGO_BG} fillOpacity={0.45} />
      <path d="M 62 156 A 68 18 0 0 1 198 156" fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <path d="M 62 156 A 68 18 0 0 0 198 156" fill="none" stroke={SLATE} strokeWidth={2} />

      <polygon points="130,156 130,36 198,156" fill={AMBER_BG} fillOpacity={0.62} />
      {rightAngleMark(130, 156, 130, 36, 198, 156, 11, INDIGO)}

      <line x1={130} y1={36} x2={62} y2={156} stroke={SLATE} strokeWidth={2} />
      <line x1={130} y1={36} x2={198} y2={156} stroke={ROSE} strokeWidth={2.4} />
      <line x1={130} y1={36} x2={130} y2={156} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={130} y1={156} x2={198} y2={156} stroke={EMERALD} strokeWidth={2.4} />

      <text x={122} y={102} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>m = 4</text>
      <text x={165} y={170} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>r = 3</text>
      <text x={174} y={92} fontSize={12.5} fontWeight={700} fill={ROSE}>a = ?</text>
    </svg>
  );
}

/** 3. Kiterített kúp palástja: a = 10 cm, φ = 180° (félkör). */
export function QuizKozepSectorFigure() {
  return (
    <svg
      viewBox="0 0 280 185"
      role="img"
      aria-label="10 cm sugarú félkör alakú kiterített kúppalást"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={272} height={177} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <path d="M 52 138 A 88 88 0 0 1 228 138 Z" fill={LILAC} fillOpacity={0.72} stroke={PURPLE} strokeWidth={2.2} />
      <path d="M 116 138 A 24 24 0 0 1 164 138" fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <circle cx={140} cy={138} r={3.2} fill={DARK_PURPLE} />

      <text x={140} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>180°</text>
      <text x={184} y={154} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>R = 10 cm</text>
      <text x={140} y={36} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Kiterített kúppalást</text>
    </svg>
  );
}

/** 4. Csonka kúp tengelymetszete: R = 7 cm, r = 3 cm, m = 3 cm. */
export function QuizKozepFrustumConeFigure() {
  return (
    <svg
      viewBox="0 0 280 190"
      role="img"
      aria-label="Csonka kúp tengelymetszete R = 7 cm, r = 3 cm sugarakkal és m = 3 cm magassággal"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={272} height={182} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="48,148 232,148 192,56 88,56" fill={INDIGO_BG} fillOpacity={0.45} stroke={SLATE} strokeWidth={2} />
      <polygon points="192,56 192,148 232,148" fill={AMBER_BG} fillOpacity={0.75} />
      {rightAngleMark(192, 148, 192, 56, 232, 148, 11, INDIGO)}

      <line x1={140} y1={56} x2={140} y2={148} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={192} y1={56} x2={192} y2={148} stroke={INDIGO} strokeWidth={2.3} />
      <line x1={192} y1={56} x2={232} y2={148} stroke={ROSE} strokeWidth={2.4} />

      <text x={140} y={47} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r = 3 (átmérő 6)</text>
      <text x={115} y={166} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>R = 7 (átmérő 14)</text>
      <text x={184} y={106} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>m = 3</text>
      <text x={222} y={102} fontSize={12.5} fontWeight={700} fill={ROSE}>a = ?</text>
    </svg>
  );
}

/** 5. Csonka gúla trapéz oldallapja: a1 = 10, a2 = 4, m_o = 5. */
export function QuizKozepFrustumFaceFigure() {
  return (
    <svg
      viewBox="0 0 280 185"
      role="img"
      aria-label="Szabályos négyzet alapú csonka gúla trapéz oldallapja 10 cm és 4 cm alapokkal, 5 cm oldallap-magassággal"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={4} y={4} width={272} height={177} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="54,146 226,146 186,48 94,48" fill={LILAC} fillOpacity={0.55} stroke={SLATE} strokeWidth={2} />
      <line x1={94} y1={48} x2={94} y2={146} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5 3" />
      {rightAngleMark(94, 146, 94, 48, 226, 146, 11, ROSE)}

      <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        a<tspan dy="3" fontSize="9">2</tspan><tspan dy="-3"> = 4 cm</tspan>
      </text>
      <text x={140} y={165} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        a<tspan dy="3" fontSize="9">1</tspan><tspan dy="-3"> = 10 cm</tspan>
      </text>
      <text x={102} y={102} fontSize={12} fontWeight={700} fill={ROSE}>
        m<tspan dy="3" fontSize="9">o</tspan><tspan dy="-3"> = 5 cm</tspan>
      </text>
    </svg>
  );
}
