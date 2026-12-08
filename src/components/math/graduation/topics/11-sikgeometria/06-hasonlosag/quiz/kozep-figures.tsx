/** 11.6 Hasonlóság – középszintű kvízábrák (megoldást nem eláruló, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const EMERALD_BG = '#d1fae5';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';
const DARK_EMERALD = '#065f46';

/** Magyar derékszög-jelölés: negyedkörív + pont. */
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
      <circle cx={dotX} cy={dotY} r={2.1} fill={color} />
    </g>
  );
}

/** 1. Két hasonló háromszög ismeretlen oldallal (?). */
export function QuizKozepSimilarFigure() {
  return (
    <svg
      viewBox="0 0 360 150"
      className="w-full max-w-[360px] mx-auto block"
      role="img"
      aria-label="Két hasonló háromszög adott oldalakkal és egy ismeretlen oldallal"
    >
      {/* Kis háromszög */}
      <polygon points="24,122 114,122 52,58" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={69} y={138} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>6 cm</text>
      <text x={24} y={84} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>4 cm</text>
      <text x={42} y={115} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={92} y={115} fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>β</text>

      {/* Nagy háromszög */}
      <polygon points="175,126 320,126 220,24" fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={248} y={142} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_ROSE}>?</text>
      <text x={175} y={70} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>6 cm</text>
      <text x={198} y={119} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={294} y={119} fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>β</text>
    </svg>
  );
}

/** 2. Magasságtétel ábra (q = 4 cm, p = 9 cm, m = ?). */
export function QuizKozepAltitudeFigure() {
  const A2 = { x: 45, y: 132 };
  const B2 = { x: 305, y: 132 };
  const D2 = { x: 125, y: 132 };
  const C2 = { x: 125, y: 12 };

  return (
    <svg
      viewBox="0 0 350 160"
      className="w-full max-w-[350px] mx-auto block"
      role="img"
      aria-label="Derékszögű háromszög magasságtételhez, 4 cm és 9 cm szeletekkel, ismeretlen magassággal"
    >
      <polygon points={`${A2.x},${A2.y} ${B2.x},${B2.y} ${C2.x},${C2.y}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2.1} />
      <line x1={C2.x} y1={C2.y} x2={D2.x} y2={D2.y} stroke={ROSE} strokeWidth={2.6} />
      {rightAngleMark(C2.x, C2.y, A2.x, A2.y, B2.x, B2.y, 13, SLATE)}
      {rightAngleMark(D2.x, D2.y, C2.x, C2.y, B2.x, B2.y, 12, ROSE)}

      <text x={85} y={149} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>4 cm</text>
      <text x={215} y={149} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>9 cm</text>
      <text x={138} y={80} fontSize={14} fontWeight={800} fill={DARK_ROSE}>m = ?</text>
    </svg>
  );
}

/** 3. Párhuzamos szelők A-alak (AD = 4, DB = 6, BC = 15, DE = ?). */
export function QuizKozepParallelAFigure() {
  return (
    <svg
      viewBox="0 0 330 175"
      className="w-full max-w-[330px] mx-auto block"
      role="img"
      aria-label="A-alakú párhuzamos szelők ábra: AD egyenlő 4, DB egyenlő 6, BC egyenlő 15, DE ismeretlen"
    >
      <polygon points="155,20 45,148 285,148" fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2} />
      <line x1={111} y1={71} x2={207} y2={71} stroke={ROSE} strokeWidth={2.5} />
      <line x1={45} y1={148} x2={285} y2={148} stroke={ROSE} strokeWidth={2.5} />

      <text x={155} y={14} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={33} y={154} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={291} y={154} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={96} y={71} fontSize={12} fontWeight={700} fill={DARK_ROSE}>D</text>
      <text x={213} y={71} fontSize={12} fontWeight={700} fill={DARK_ROSE}>E</text>

      <text x={118} y={44} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>4 cm</text>
      <text x={52} y={114} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>6 cm</text>
      <text x={165} y={166} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>15 cm</text>
      <text x={159} y={64} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_ROSE}>DE = ?</text>
    </svg>
  );
}

/** 4. Párhuzamos szelők X-alak (AD = 6, AB = 9, DE = 8, BC = ?). */
export function QuizKozepParallelXFigure() {
  return (
    <svg
      viewBox="0 0 330 175"
      className="w-full max-w-[330px] mx-auto block"
      role="img"
      aria-label="X-alakú párhuzamos szelők ábra: AD egyenlő 6, AB egyenlő 9, DE egyenlő 8, BC ismeretlen"
    >
      <polygon points="165,78 110,24 220,24" fill={EMERALD_BG} fillOpacity={0.7} stroke={EMERALD} strokeWidth={2} />
      <polygon points="165,78 247,158 83,158" fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
      <line x1={110} y1={24} x2={220} y2={24} stroke={ROSE} strokeWidth={2.4} />
      <line x1={83} y1={158} x2={247} y2={158} stroke={ROSE} strokeWidth={2.4} />

      <text x={176} y={82} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={97} y={24} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>D</text>
      <text x={226} y={24} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>E</text>
      <text x={70} y={163} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>C</text>
      <text x={253} y={163} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>B</text>

      <text x={165} y={17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>8 cm</text>
      <text x={118} y={60} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>6 cm</text>
      <text x={213} y={116} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>9 cm</text>
      <text x={165} y={172} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_ROSE}>BC = ?</text>
    </svg>
  );
}

/** 5. Befogótétel ábra (q = 9 cm, p = 16 cm, a = ?). */
export function QuizKozepLegFigure() {
  // Pontos derékszögű 3-4-5: A=(45,134), B=(295,134), c=250, q=90, p=160, m=120 -> D=(135,134), C=(135,14)
  const A = { x: 45, y: 134 };
  const B = { x: 295, y: 134 };
  const D = { x: 135, y: 134 };
  const C = { x: 135, y: 14 };

  return (
    <svg
      viewBox="0 0 340 162"
      className="w-full max-w-[340px] mx-auto block"
      role="img"
      aria-label="Derékszögű háromszög befogótételhez, 9 cm és 16 cm szeletekkel, ismeretlen befogóval"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke="#94a3b8" strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={3.2} />
      <line x1={D.x} y1={D.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={3.2} />

      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 13, SLATE)}
      {rightAngleMark(D.x, D.y, C.x, C.y, B.x, B.y, 12, '#64748b')}

      <text x={90} y={152} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>9 cm</text>
      <text x={215} y={152} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>16 cm</text>
      <text x={228} y={66} fontSize={14} fontWeight={800} fill={DARK_ROSE}>a = ?</text>
    </svg>
  );
}
