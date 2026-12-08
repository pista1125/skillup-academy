/** 11.7 Síkidomok kerülete és területe – altéma-specifikus ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_TEAL = '#115e59';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne pont.
 * (vx, vy): a derékszög csúcsa; (dx1, dy1) és (dx2, dy2): a két szár irányvektora.
 */
function RightAngle({
  vx,
  vy,
  dx1,
  dy1,
  dx2,
  dy2,
  r = 14,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  r?: number;
  color?: string;
}) {
  const len1 = Math.hypot(dx1, dy1) || 1;
  const len2 = Math.hypot(dx2, dy2) || 1;
  const ux1 = dx1 / len1;
  const uy1 = dy1 / len1;
  const ux2 = dx2 / len2;
  const uy2 = dy2 / len2;
  const x1 = vx + r * ux1;
  const y1 = vy + r * uy1;
  const x2 = vx + r * ux2;
  const y2 = vy + r * uy2;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross >= 0 ? 1 : 0;
  const bx = ux1 + ux2;
  const by = uy1 + uy2;
  const blen = Math.hypot(bx, by) || 1;
  const dotX = vx + (r * 0.54 * bx) / blen;
  const dotY = vy + (r * 0.54 * by) / blen;
  return (
    <g>
      <path d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`} fill="none" stroke={color} strokeWidth={1.6} />
      <circle cx={dotX.toFixed(1)} cy={dotY.toFixed(1)} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív (vx, vy) csúcsnál (dx1, dy1) és (dx2, dy2) irányok között, rövidebb íven. */
function AngleArc({
  vx,
  vy,
  dx1,
  dy1,
  dx2,
  dy2,
  r = 20,
  color = PURPLE,
  fill = 'none',
}: {
  vx: number;
  vy: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  r?: number;
  color?: string;
  fill?: string;
}) {
  const len1 = Math.hypot(dx1, dy1) || 1;
  const len2 = Math.hypot(dx2, dy2) || 1;
  const ux1 = dx1 / len1;
  const uy1 = dy1 / len1;
  const ux2 = dx2 / len2;
  const uy2 = dy2 / len2;
  const x1 = vx + r * ux1;
  const y1 = vy + r * uy1;
  const x2 = vx + r * ux2;
  const y2 = vy + r * uy2;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross >= 0 ? 1 : 0;
  const fillPath = fill !== 'none' ? `M ${vx} ${vy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)} Z` : '';
  return (
    <g>
      {fillPath && <path d={fillPath} fill={fill} />}
      <path d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`} fill="none" stroke={color} strokeWidth={1.7} />
    </g>
  );
}

/** 1. Háromszög 4 területképlete: magasságos, trigonometrikus, Hérón és beírt körös (T = r · s). */
export function TriangleAreaFormulasFigure({ maxWidth = 580 }: { maxWidth?: number }) {
  // Panel 1: magasság + trigonometrikus
  // A=(35,148), B=(185,148), C=(125,46), talppont T=(125,148)
  // Panel 2: Hérón (a, b, c, félkerület s)
  // Panel 3: beírt körös T = r · s
  // A3=(395,148), B3=(545,148), C3=(455,48) -> beírt kör kiszámítva:
  // a = |BC| = hypot(90, -100) = 134.54, b = |AC| = hypot(60, -100) = 116.62, c = |AB| = 150
  // kerület = 401.16, I = (a*A + b*B + c*C)/K:
  // Ix = (134.54*395 + 116.62*545 + 150*455)/401.16 = (53143 + 63558 + 68250)/401.16 = 461.0
  // Iy = (134.54*148 + 116.62*148 + 150*48)/401.16 = (19912 + 17260 + 7200)/401.16 = 110.6
  // r = 148 - 110.6 = 37.4
  return (
    <svg viewBox="0 0 580 218" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="A háromszög négy területképlete: alap és magasság, két oldal és közbezárt szög, Hérón-képlet és beírt körös képlet">
      {/* 1. panel: Magasság + szinuszos */}
      <rect x={8} y={8} width={182} height={202} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={99} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Magasság és szinusz
      </text>
      <polygon points="28,142 170,142 118,52" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={118} y1={52} x2={118} y2={142} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <RightAngle vx={118} vy={142} dx1={0} dy1={-1} dx2={-1} dy2={0} r={12} color={ROSE} />
      <AngleArc vx={118} vy={52} dx1={28 - 118} dy1={142 - 52} dx2={170 - 118} dy2={142 - 52} r={20} color={PURPLE} fill={LILAC} />
      <text x={118} y={82} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>γ</text>
      <text x={128} y={108} fontSize={12} fontWeight={700} fill={ROSE}>
        m<tspan dy={3} fontSize={9}>c</tspan>
      </text>
      <text x={99} y={157} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>c</text>
      <text x={60} y={93} fontSize={12} fontWeight={700} fill={INDIGO}>b</text>
      <text x={151} y={93} fontSize={12} fontWeight={700} fill={INDIGO}>a</text>
      <text x={99} y={180} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        T = (c · m<tspan dy={2} fontSize={8.5}>c</tspan><tspan dy={-2}>) / 2</tspan>
      </text>
      <text x={99} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        T = (a · b · sin γ) / 2
      </text>

      {/* 2. panel: Hérón-képlet */}
      <rect x={199} y={8} width={182} height={202} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={290} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>
        Hérón-képlet (3 oldal)
      </text>
      <polygon points="222,140 360,140 278,52" fill={TEAL_BG} stroke={TEAL} strokeWidth={2.2} strokeLinejoin="round" />
      <text x={291} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>c</text>
      <text x={238} y={93} fontSize={12} fontWeight={700} fill={DARK_TEAL}>b</text>
      <text x={328} y={93} fontSize={12} fontWeight={700} fill={DARK_TEAL}>a</text>
      <text x={290} y={178} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        s = (a + b + c) / 2
      </text>
      <text x={290} y={198} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        T = √(s(s−a)(s−b)(s−c))
      </text>

      {/* 3. panel: Beírt körös T = r · s */}
      <rect x={390} y={8} width={182} height={202} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={481} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Beírt kör sugara (r)
      </text>
      <polygon points="410,144 552,144 468,50" fill={ROSE_BG} stroke={ROSE} strokeWidth={2.2} strokeLinejoin="round" />
      {/* Beírt kör: a=hypot(84,-94)=126.1, b=hypot(58,-94)=110.5, c=142, K=378.6 -> Ix=473.1, Iy=108.7, r=35.3 */}
      <circle cx={473.1} cy={108.7} r={35.3} fill="#ffffff" fillOpacity={0.75} stroke={PURPLE} strokeWidth={1.8} />
      <line x1={473.1} y1={108.7} x2={473.1} y2={144} stroke={PURPLE} strokeWidth={1.8} />
      <RightAngle vx={473.1} vy={144} dx1={0} dy1={-1} dx2={1} dy2={0} r={11} color={PURPLE} />
      <circle cx={473.1} cy={108.7} r={2.8} fill={PURPLE} />
      <text x={483} y={129} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r</text>
      <text x={481} y={159} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>c</text>
      <text x={428} y={96} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>b</text>
      <text x={519} y={96} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>a</text>
      <text x={481} y={181} textAnchor="middle" fontSize={11} fill={MUTED}>
        3 kis háromszög összege
      </text>
      <text x={481} y={198} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        T = r · s
      </text>
    </svg>
  );
}

/** 2. Négyszögek területképleteinek átdarabolásos levezetése: paralelogramma, trapéz, deltoid/rombusz. */
export function QuadAreaDissectionFigure({ maxWidth = 580 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 580 220" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="Négyszögek területképleteinek átdarabolásos levezetése: paralelogramma, trapéz és deltoid">
      {/* 1. panel: Paralelogramma -> Téglalap */}
      <rect x={8} y={8} width={182} height={204} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={99} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Paralelogramma → téglalap
      </text>
      {/* Fő rész (trapéz) */}
      <polygon points="56,142 136,142 170,66 56,66" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      {/* Levágott bal oldali háromszög */}
      <polygon points="22,142 56,142 56,66" fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      {/* Áthelyezett jobb oldali háromszög (szaggatott) */}
      <polygon points="136,142 170,142 170,66" fill={ROSE_BG} fillOpacity={0.55} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngle vx={56} vy={142} dx1={0} dy1={-1} dx2={1} dy2={0} r={11} color={ROSE} />
      <RightAngle vx={170} vy={142} dx1={0} dy1={-1} dx2={-1} dy2={0} r={11} color={ROSE} />
      {/* Áthelyezési nyíl */}
      <path d="M 42 56 Q 100 36 154 56" fill="none" stroke={ROSE} strokeWidth={1.6} strokeDasharray="3 2" />
      <polygon points="158,58 149,58 153,51" fill={ROSE} />
      <text x={66} y={108} fontSize={11.5} fontWeight={700} fill={ROSE}>
        m<tspan dy={2} fontSize={8.5}>a</tspan>
      </text>
      <text x={80} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>a</text>
      <text x={99} y={182} textAnchor="middle" fontSize={11} fill={MUTED}>átdarabolva a × m téglalap</text>
      <text x={99} y={200} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        T = a · m<tspan dy={2} fontSize={9}>a</tspan>
      </text>

      {/* 2. panel: Trapéz két háromszögre bontva */}
      <rect x={199} y={8} width={182} height={204} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={290} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>
        Trapéz = 2 háromszög
      </text>
      {/* Alsó háromszög (a alap) */}
      <polygon points="218,142 362,142 330,66" fill={TEAL_BG} stroke={TEAL} strokeWidth={2} strokeLinejoin="round" />
      {/* Felső háromszög (c alap) */}
      <polygon points="218,142 254,66 330,66" fill={AMBER_BG} stroke={AMBER} strokeWidth={2} strokeLinejoin="round" />
      {/* Átló kiemelve */}
      <line x1={218} y1={142} x2={330} y2={66} stroke={SLATE} strokeWidth={1.8} strokeDasharray="5 3" />
      {/* Magasság */}
      <line x1={254} y1={66} x2={254} y2={142} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <RightAngle vx={254} vy={142} dx1={0} dy1={-1} dx2={1} dy2={0} r={11} color={ROSE} />
      <text x={264} y={110} fontSize={11.5} fontWeight={700} fill={ROSE}>m</text>
      <text x={290} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>a</text>
      <text x={292} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>c</text>
      <text x={290} y={181} textAnchor="middle" fontSize={10.5} fill={MUTED}>T = am/2 + cm/2</text>
      <text x={290} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>
        T = (a + c) · m / 2
      </text>

      {/* 3. panel: Deltoid / Rombusz -> e · f / 2 */}
      <rect x={390} y={8} width={182} height={204} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={481} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Deltoid és rombusz
      </text>
      {/* Befoglaló téglalap (szaggatott) */}
      <rect x={422} y={50} width={118} height={102} fill="none" stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
      {/* Deltoid */}
      <polygon points="481,50 540,94 481,152 422,94" fill={LILAC} stroke={PURPLE} strokeWidth={2.2} strokeLinejoin="round" />
      {/* Merőleges átlók */}
      <line x1={481} y1={50} x2={481} y2={152} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={422} y1={94} x2={540} y2={94} stroke={ROSE} strokeWidth={1.8} />
      <RightAngle vx={481} vy={94} dx1={1} dy1={0} dx2={0} dy2={-1} r={12} color={SLATE} />
      <text x={470} y={76} fontSize={12} fontWeight={700} fill={INDIGO}>e</text>
      <text x={516} y={88} fontSize={12} fontWeight={700} fill={ROSE}>f</text>
      <text x={481} y={178} textAnchor="middle" fontSize={10.5} fill={MUTED}>befoglaló téglalap fele</text>
      <text x={481} y={199} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        T = (e · f) / 2
      </text>
    </svg>
  );
}

/** 3. Szabályos háromszög és szabályos hatszög felbontása. */
export function RegularTriangleHexagonFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Szabályos hatszög középpontja (405, 112), R = 64
  const cx = 405;
  const cy = 112;
  const R = 64;
  const hexPts = Array.from({ length: 6 }, (_, i) => {
    const ang = (i * Math.PI) / 3;
    return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)] as const;
  });
  const hexStr = hexPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 540 220" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="Szabályos háromszög magassága és területe, valamint a szabályos hatszög hat szabályos háromszögre bontása">
      {/* Bal panel: szabályos háromszög */}
      <rect x={10} y={8} width={245} height={204} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={132} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Szabályos háromszög
      </text>
      {/* Csúcsok: A=(60,158), B=(204,158), C=(132,33.3) -> a=144, m=124.7 */}
      <polygon points="60,158 204,158 132,46" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={132} y1={46} x2={132} y2={158} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <RightAngle vx={132} vy={158} dx1={0} dy1={-1} dx2={1} dy2={0} r={13} color={ROSE} />
      <AngleArc vx={60} vy={158} dx1={1} dy1={0} dx2={72} dy2={-112} r={22} color={PURPLE} fill={LILAC} />
      <text x={87} y={149} fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>60°</text>
      <text x={140} y={108} fontSize={11.5} fontWeight={700} fill={ROSE}>m = a√3 / 2</text>
      <text x={96} y={173} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>a/2</text>
      <text x={168} y={173} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>a/2</text>
      <text x={84} y={96} fontSize={12} fontWeight={700} fill={INDIGO}>a</text>
      <text x={132} y={199} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        T = a²√3 / 4
      </text>

      {/* Jobb panel: szabályos hatszög */}
      <rect x={275} y={8} width={255} height={204} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={402} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>
        Szabályos hatszög = 6 sz. háromszög
      </text>
      <polygon points={hexStr} fill={TEAL_BG} stroke={TEAL} strokeWidth={2.2} strokeLinejoin="round" />
      {/* Egy kiemelt szabályos háromszög */}
      <polygon
        points={`${cx},${cy} ${hexPts[0][0].toFixed(1)},${hexPts[0][1].toFixed(1)} ${hexPts[1][0].toFixed(1)},${hexPts[1][1].toFixed(1)}`}
        fill={AMBER_BG}
        stroke={AMBER}
        strokeWidth={2}
      />
      {/* Sugarak a középpontból */}
      {hexPts.map(([x, y], i) => (
        <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={TEAL} strokeWidth={1.4} strokeDasharray="4 3" />
      ))}
      <circle cx={cx} cy={cy} r={3} fill={DARK_TEAL} />
      <text x={cx + 31} y={cy - 4} fontSize={11} fontWeight={700} fill={DARK_AMBER}>a</text>
      <text x={cx + 55} y={cy + 36} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>a</text>
      <text x={cx + 15} y={cy + 27} fontSize={10} fontWeight={700} fill={DARK_AMBER}>60°</text>
      <text x={cx - 48} y={cy - 34} fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>a</text>
      <text x={402} y={199} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>
        T = 6 · (a²√3 / 4) = 3a²√3 / 2
      </text>
    </svg>
  );
}

/** 4. Kör, körcikk, körszelet és körgyűrű területe és kerülete. */
export function CirclePartsAreaFigure({ maxWidth = 580 }: { maxWidth?: number }) {
  // Körcikk: O1=(99, 108), r=52, szög 110° (-145°..-35°)
  const o1x = 99;
  const o1y = 114;
  const r1 = 54;
  const a1 = (-140 * Math.PI) / 180;
  const a2 = (-40 * Math.PI) / 180;
  const p1x = o1x + r1 * Math.cos(a1);
  const p1y = o1y + r1 * Math.sin(a1);
  const p2x = o1x + r1 * Math.cos(a2);
  const p2y = o1y + r1 * Math.sin(a2);

  // Körszelet: O2=(290, 114), r=54, ugyanaz a szög
  const o2x = 290;
  const o2y = 114;
  const q1x = o2x + r1 * Math.cos(a1);
  const q1y = o2y + r1 * Math.sin(a1);
  const q2x = o2x + r1 * Math.cos(a2);
  const q2y = o2y + r1 * Math.sin(a2);

  // Körgyűrű: O3=(481, 106), R=52, r=30
  const o3x = 481;
  const o3y = 104;

  return (
    <svg viewBox="0 0 580 218" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="Körcikk, körszelet és körgyűrű területe és kerülete">
      {/* 1. panel: Körcikk */}
      <rect x={8} y={8} width={182} height={202} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={99} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Körcikk és körív
      </text>
      <circle cx={o1x} cy={o1y} r={r1} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="4 3" />
      <path
        d={`M ${o1x} ${o1y} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r1} ${r1} 0 0 1 ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
        fill={INDIGO_BG}
        stroke={INDIGO}
        strokeWidth={2}
      />
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r1} ${r1} 0 0 1 ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={3}
      />
      <AngleArc vx={o1x} vy={o1y} dx1={p1x - o1x} dy1={p1y - o1y} dx2={p2x - o1x} dy2={p2y - o1y} r={18} color={PURPLE} />
      <circle cx={o1x} cy={o1y} r={2.6} fill={SLATE} />
      <text x={o1x} y={o1y - 23} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>α</text>
      <text x={o1x} y={o1y - r1 - 5} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>i</text>
      <text x={o1x + 27} y={o1y - 9} fontSize={11.5} fontWeight={700} fill={INDIGO}>r</text>
      <text x={99} y={182} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        i = 2rπ · (α / 360°)
      </text>
      <text x={99} y={199} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        T = r²π · (α / 360°) = r·i/2
      </text>

      {/* 2. panel: Körszelet */}
      <rect x={199} y={8} width={182} height={202} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={290} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>
        Körszelet
      </text>
      <circle cx={o2x} cy={o2y} r={r1} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="4 3" />
      {/* Háromszög része */}
      <polygon points={`${o2x},${o2y} ${q1x.toFixed(1)},${q1y.toFixed(1)} ${q2x.toFixed(1)},${q2y.toFixed(1)}`} fill="#f1f5f9" stroke={MUTED} strokeWidth={1.5} />
      {/* Körszelet kiemelve */}
      <path
        d={`M ${q1x.toFixed(1)} ${q1y.toFixed(1)} A ${r1} ${r1} 0 0 1 ${q2x.toFixed(1)} ${q2y.toFixed(1)} Z`}
        fill={TEAL_BG}
        stroke={TEAL}
        strokeWidth={2.2}
      />
      <circle cx={o2x} cy={o2y} r={2.6} fill={SLATE} />
      <text x={o2x} y={o2y - 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>α</text>
      <text x={o2x + 25} y={o2y - 8} fontSize={11} fontWeight={700} fill={MUTED}>r</text>
      <text x={290} y={182} textAnchor="middle" fontSize={10.5} fill={MUTED}>körcikk − háromszög</text>
      <text x={290} y={199} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_TEAL}>
        T = r²π·(α/360°) − r²sin α / 2
      </text>

      {/* 3. panel: Körgyűrű */}
      <rect x={390} y={8} width={182} height={202} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={481} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Körgyűrű
      </text>
      <circle cx={o3x} cy={o3y} r={52} fill={ROSE_BG} stroke={ROSE} strokeWidth={2.2} />
      <circle cx={o3x} cy={o3y} r={28} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
      <circle cx={o3x} cy={o3y} r={2.6} fill={SLATE} />
      <line x1={o3x} y1={o3y} x2={o3x + 52} y2={o3y} stroke={ROSE} strokeWidth={1.8} />
      <line x1={o3x} y1={o3y} x2={o3x - 20} y2={o3y - 19.6} stroke={PURPLE} strokeWidth={1.8} />
      <text x={o3x + 36} y={o3y - 5} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>R</text>
      <text x={o3x - 18} y={o3y - 12} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>r</text>
      <text x={481} y={181} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        K = 2π(R + r)
      </text>
      <text x={481} y={199} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        T = π(R² − r²)
      </text>
    </svg>
  );
}

/** 5. Összetett síkidom felbontása és kiegészítése: négyzetből kivágott négy negyedkör. */
export function CompositeShapeFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal oldal: négyzet (a=120) sarkainál 4 negyedkör (r=60), középen a satírozott csillag
  const x0 = 52;
  const y0 = 44;
  const a = 120;
  const r = 60;
  // Jobb oldal: 4 negyedkör összeillesztve = 1 teljes r=60 kör
  const cx = 398;
  const cy = 104;

  return (
    <svg viewBox="0 0 540 212" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="Összetett síkidom kiegészítéssel: négyzetből kivágott négy negyedkör egy teljes kört alkot">
      {/* Bal panel: négyzet + 4 negyedkör */}
      <rect x={10} y={8} width={235} height={196} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={127} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Kiegészítéses módszer
      </text>
      {/* Négyzet háttér (= a maradék csillag színe) */}
      <rect x={x0} y={y0} width={a} height={a} fill={INDIGO_BG} stroke={SLATE} strokeWidth={1.8} strokeDasharray="4 3" />
      {/* 4 negyedkör fehérrel/világos rózsaszínnel kivágva */}
      <path d={`M ${x0} ${y0} L ${x0 + r} ${y0} A ${r} ${r} 0 0 1 ${x0} ${y0 + r} Z`} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <path d={`M ${x0 + a} ${y0} L ${x0 + a} ${y0 + r} A ${r} ${r} 0 0 1 ${x0 + r} ${y0} Z`} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <path d={`M ${x0 + a} ${y0 + a} L ${x0 + r} ${y0 + a} A ${r} ${r} 0 0 1 ${x0 + a} ${y0 + r} Z`} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <path d={`M ${x0} ${y0 + a} L ${x0} ${y0 + r} A ${r} ${r} 0 0 1 ${x0 + r} ${y0 + a} Z`} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      {/* Magyar derékszögek a négyzet 4 sarkában */}
      <RightAngle vx={x0} vy={y0} dx1={1} dy1={0} dx2={0} dy2={1} r={11} color={SLATE} />
      <RightAngle vx={x0 + a} vy={y0} dx1={-1} dy1={0} dx2={0} dy2={1} r={11} color={SLATE} />
      <RightAngle vx={x0 + a} vy={y0 + a} dx1={-1} dy1={0} dx2={0} dy2={-1} r={11} color={SLATE} />
      <RightAngle vx={x0} vy={y0 + a} dx1={1} dy1={0} dx2={0} dy2={-1} r={11} color={SLATE} />
      <text x={x0 + r} y={y0 + a + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>a = 2r</text>
      <text x={x0 - 14} y={y0 + r + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>a</text>
      <text x={x0 + r} y={y0 + r + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>T</text>

      {/* Középen nyíl */}
      <text x={265} y={108} textAnchor="middle" fontSize={22} fontWeight={700} fill={MUTED}>⇒</text>

      {/* Jobb panel: 4 negyedkör = 1 teljes kör */}
      <rect x={285} y={8} width={245} height={196} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={407} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        4 negyedkör = 1 teljes kör
      </text>
      <circle cx={cx} cy={cy} r={46} fill={ROSE_BG} stroke={ROSE} strokeWidth={2} />
      <line x1={cx - 46} y1={cy} x2={cx + 46} y2={cy} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={cx} y1={cy - 46} x2={cx} y2={cy + 46} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <RightAngle vx={cx} vy={cy} dx1={1} dy1={0} dx2={0} dy2={-1} r={11} color={ROSE} />
      <text x={cx + 22} y={cy - 12} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>r = a/2</text>
      <text x={407} y={173} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        T = a² − r²π = a²(1 − π/4)
      </text>
      <text x={407} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        K = 4 · (2rπ / 4) = 2rπ = aπ
      </text>
    </svg>
  );
}

/** 6. Közös magasságú háromszögek területaránya (= alapok aránya) + súlyvonal esete. */
export function CommonHeightRatioFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 210" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="Közös magasságú háromszögek területaránya megegyezik az alapjaik arányával">
      {/* Bal panel: általános felosztás a1 : a2 */}
      <rect x={10} y={8} width={270} height={194} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={145} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Közös magasság: T₁ : T₂ = a₁ : a₂
      </text>
      {/* A=(34,148), D=(114,148), B=(254,148), C=(164,50) */}
      <polygon points="34,148 114,148 164,50" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <polygon points="114,148 254,148 164,50" fill={TEAL_BG} stroke={TEAL} strokeWidth={2} strokeLinejoin="round" />
      <line x1={164} y1={50} x2={164} y2={148} stroke={ROSE} strokeWidth={1.9} strokeDasharray="5 3" />
      <RightAngle vx={164} vy={148} dx1={0} dy1={-1} dx2={1} dy2={0} r={12} color={ROSE} />
      <text x={174} y={108} fontSize={12} fontWeight={700} fill={ROSE}>m</text>
      <text x={97} y={124} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>T₁</text>
      <text x={197} y={124} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>T₂</text>
      <text x={74} y={165} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>a₁</text>
      <text x={184} y={165} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>a₂</text>
      <text x={28} y={156} fontSize={11.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={114} y={165} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>D</text>
      <text x={259} y={156} fontSize={11.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={164} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={145} y={189} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        T₁ / T₂ = (a₁·m/2) / (a₂·m/2) = a₁ / a₂
      </text>

      {/* Jobb panel: súlyvonal felezi a területet */}
      <rect x={292} y={8} width={238} height={194} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={411} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Speciális eset: súlyvonal
      </text>
      {/* A=(316,148), F=(411,148), B=(506,148), C=(382,52) */}
      <polygon points="316,148 411,148 382,52" fill={LILAC} stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
      <polygon points="411,148 506,148 382,52" fill={AMBER_BG} stroke={AMBER} strokeWidth={2} strokeLinejoin="round" />
      {/* Felezés jelölése */}
      <line x1={363} y1={143} x2={363} y2={153} stroke={SLATE} strokeWidth={1.8} />
      <line x1={459} y1={143} x2={459} y2={153} stroke={SLATE} strokeWidth={1.8} />
      <circle cx={411} cy={148} r={3} fill={SLATE} />
      <text x={370} y={122} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>T/2</text>
      <text x={436} y={122} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>T/2</text>
      <text x={411} y={165} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>F (felezőpont)</text>
      <text x={411} y={189} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        A súlyvonal felezi a területet!
      </text>
    </svg>
  );
}

/** 7. Trapéz átlói által létrehozott 4 háromszög területei. */
export function TrapezoidDiagonalsAreaFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Trapéz: A=(55,168), B=(315,168) [a=260], D=(115,48), C=(245,48) [c=130 -> a:c = 2:1]
  // Átlók metszéspontja M: AC: (55,168)->(245,48), BD: (315,168)->(115,48)
  // t = 2/3 alulról: Mx = 55 + (2/3)*190 = 181.7, My = 168 - (2/3)*120 = 88.0
  // Ellenőrzés BD: 315 + (2/3)*(-200) = 181.7, 168 - 80 = 88.0. Pontos!
  const Ax = 55;
  const Ay = 168;
  const Bx = 315;
  const By = 168;
  const Cx = 245;
  const Cy = 48;
  const Dx = 115;
  const Dy = 48;
  const Mx = 181.7;
  const My = 88.0;

  return (
    <svg viewBox="0 0 520 212" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="Trapéz átlói által létrehozott négy háromszög területei és összefüggései">
      <rect x={8} y={8} width={504} height={196} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      {/* 4 háromszög */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Mx},${My}`} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <polygon points={`${Dx},${Dy} ${Cx},${Cy} ${Mx},${My}`} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <polygon points={`${Ax},${Ay} ${Dx},${Dy} ${Mx},${My}`} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <polygon points={`${Bx},${By} ${Cx},${Cy} ${Mx},${My}`} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      {/* Átlók */}
      <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke={SLATE} strokeWidth={1.8} />
      <line x1={Bx} y1={By} x2={Dx} y2={Dy} stroke={SLATE} strokeWidth={1.8} />
      <circle cx={Mx} cy={My} r={3.2} fill={SLATE} />

      {/* Feliratok a trapézon */}
      <text x={185} y={144} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>T₁</text>
      <text x={181} y={71} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>T₂</text>
      <text x={122} y={114} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>T₃</text>
      <text x={242} y={114} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>T₄</text>
      <text x={185} y={186} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>a (alsó alap)</text>
      <text x={180} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>c (felső alap)</text>
      <text x={42} y={173} fontSize={11.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={322} y={173} fontSize={11.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={252} y={48} fontSize={11.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={100} y={48} fontSize={11.5} fontWeight={700} fill={SLATE}>D</text>
      <text x={Mx} y={My + 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>M</text>

      {/* Jobb oldali képletkártya */}
      <rect x={342} y={24} width={156} height={164} rx={8} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={420} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        4 kulcsösszefüggés
      </text>
      <text x={420} y={72} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>
        T₃ = T₄
      </text>
      <text x={420} y={90} textAnchor="middle" fontSize={10} fill={MUTED}>(két oldalsó egyenlő)</text>
      <text x={420} y={115} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        T₁ : T₂ = a² : c²
      </text>
      <text x={420} y={133} textAnchor="middle" fontSize={10} fill={MUTED}>(ABM ∼ CDM)</text>
      <text x={420} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        T₃ = T₄ = √(T₁ · T₂)
      </text>
      <text x={420} y={176} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        T = (√T₁ + √T₂)²
      </text>
    </svg>
  );
}

/** 8. Érintőnégyszög területe (T = r · s) négy háromszögre bontással, magyar derékszögekkel. */
export function TangentialQuadAreaFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Beírt kör O=(165, 112), r=54
  // 4 érintési pont a körön (szögek: 90° alul, -15° jobb, -100° felül, 195° bal)
  // Kényelmes, szép érintőnégyszög:
  // Alul vízszintes érintő: y = 166, érintési pont E1=(165, 166)
  // Felül vízszinteshez közeli: θ2 = -90° -> E3=(165, 58) (érintő húrtrapéz / általánosabb legyen: θ3 = -105°)
  // Számoljuk ki pontosan 4 szögből az érintők metszéspontjait!
  const ox = 165;
  const oy = 112;
  const r = 52;
  const angles = [Math.PI / 2, -0.18, -Math.PI / 2 - 0.22, Math.PI + 0.24]; // 90°, -10.3°, -102.6°, 193.8°
  const touchPts = angles.map((t) => [ox + r * Math.cos(t), oy + r * Math.sin(t)] as const);
  // Két érintő metszéspontja: cos(t1)*(x-ox)+sin(t1)*(y-oy)=r és ugyanez t2-re
  const intersect = (t1: number, t2: number) => {
    const c1 = Math.cos(t1);
    const s1 = Math.sin(t1);
    const c2 = Math.cos(t2);
    const s2 = Math.sin(t2);
    const det = c1 * s2 - s1 * c2;
    const dx = (r * s2 - s1 * r) / det;
    const dy = (c1 * r - r * c2) / det;
    return [ox + dx, oy + dy] as const;
  };
  const V = [
    intersect(angles[3], angles[0]), // A (bal alsó)
    intersect(angles[0], angles[1]), // B (jobb alsó)
    intersect(angles[1], angles[2]), // C (jobb felső)
    intersect(angles[2], angles[3]), // D (bal felső)
  ];
  const polyStr = V.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 520 214" style={{ maxWidth, width: '100%' }} className="mx-auto block" role="img" aria-label="Érintőnégyszög területének levezetése négy, r magasságú háromszög összegeként: T = r · s">
      <rect x={8} y={8} width={504} height={198} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      {/* 4 háromszög különböző pasztell színekkel */}
      <polygon points={`${ox},${oy} ${V[0][0].toFixed(1)},${V[0][1].toFixed(1)} ${V[1][0].toFixed(1)},${V[1][1].toFixed(1)}`} fill={INDIGO_BG} />
      <polygon points={`${ox},${oy} ${V[1][0].toFixed(1)},${V[1][1].toFixed(1)} ${V[2][0].toFixed(1)},${V[2][1].toFixed(1)}`} fill={TEAL_BG} />
      <polygon points={`${ox},${oy} ${V[2][0].toFixed(1)},${V[2][1].toFixed(1)} ${V[3][0].toFixed(1)},${V[3][1].toFixed(1)}`} fill={AMBER_BG} />
      <polygon points={`${ox},${oy} ${V[3][0].toFixed(1)},${V[3][1].toFixed(1)} ${V[0][0].toFixed(1)},${V[0][1].toFixed(1)}`} fill={LILAC} />
      {/* Négyszög kerete */}
      <polygon points={polyStr} fill="none" stroke={SLATE} strokeWidth={2.2} strokeLinejoin="round" />
      {/* Csúcsokba húzott szakaszok */}
      {V.map(([vx, vy], i) => (
        <line key={i} x1={ox} y1={oy} x2={vx} y2={vy} stroke={SLATE} strokeWidth={1.2} strokeDasharray="4 3" />
      ))}
      {/* Beírt kör */}
      <circle cx={ox} cy={oy} r={r} fill="none" stroke={ROSE} strokeWidth={2} />
      {/* 4 sugár az érintési pontokhoz + magyar derékszögek */}
      {touchPts.map(([tx, ty], i) => {
        // Az oldal érintőiránya merőleges a sugárra
        const rx = ox - tx;
        const ry = oy - ty;
        const sideDx = V[(i + 1) % 4][0] - tx;
        const sideDy = V[(i + 1) % 4][1] - ty;
        return (
          <g key={i}>
            <line x1={ox} y1={oy} x2={tx} y2={ty} stroke={ROSE} strokeWidth={1.8} />
            <RightAngle vx={tx} vy={ty} dx1={rx} dy1={ry} dx2={sideDx} dy2={sideDy} r={10} color={ROSE} />
          </g>
        );
      })}
      <circle cx={ox} cy={oy} r={3} fill={ROSE} />
      <text x={ox + 9} y={oy + 30} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>r</text>
      <text x={ox} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={242} y={114} fontSize={12} fontWeight={700} fill={DARK_TEAL}>b</text>
      <text x={150} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>c</text>
      <text x={96} y={108} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>d</text>

      {/* Jobb oldali levezetés */}
      <rect x={286} y={24} width={212} height={166} rx={8} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={392} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Érintőnégyszög területe
      </text>
      <text x={392} y={70} textAnchor="middle" fontSize={11} fill={SLATE}>
        4 háromszög, mindnek m = r:
      </text>
      <text x={392} y={94} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        T = (a·r + b·r + c·r + d·r) / 2
      </text>
      <text x={392} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        T = r · (a + b + c + d) / 2 = r · s
      </text>
      <line x1={308} y1={134} x2={476} y2={134} stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={392} y={154} textAnchor="middle" fontSize={11} fill={MUTED}>
        Mivel a + c = b + d = s:
      </text>
      <text x={392} y={175} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        T = r · (a + c) = r · (b + d)
      </text>
    </svg>
  );
}
