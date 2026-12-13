/** 13.5 A parabola (emelt szint) – egyedi SVG ábrák. */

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
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** Nyílhegy (x1, y1) -> (x2, y2) szakaszhoz, a hegy (x2, y2)-nél áll. */
function arrowLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 1.6,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 7;
  const hy = y2 - uy * 7;
  const px = -uy * 3.6;
  const py = ux * 3.6;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={hx}
        y2={hy}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '5,4' : undefined}
      />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/**
 * Magyar derékszög-jelölés (negyedkörív + benne középponti pont).
 * (vx, vy): csúcs; (ux1, uy1) és (ux2, uy2): a két merőleges szár egységvektora a csúcstól kifelé.
 */
function hungarianRightAngle(
  vx: number,
  vy: number,
  ux1: number,
  uy1: number,
  ux2: number,
  uy2: number,
  r = 13,
  color = SLATE,
) {
  const ax = vx + ux1 * r;
  const ay = vy + uy1 * r;
  const bx = vx + ux2 * r;
  const by = vy + uy2 * r;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross > 0 ? 1 : 0;
  const mx = ux1 + ux2;
  const my = uy1 + uy2;
  const mlen = Math.hypot(mx, my) || 1;
  const dotX = vx + (mx / mlen) * (r * 0.56);
  const dotY = vy + (my / mlen) * (r * 0.56);

  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.35}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Két kis egyenlőség-vonás szakasz felezőpontjára. */
function equalTick(x1: number, y1: number, x2: number, y2: number, color: string) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy * 5.5;
  const ny = ux * 5.5;
  return (
    <g stroke={color} strokeWidth={1.6}>
      <line x1={mx - ux * 2.4 - nx} y1={my - uy * 2.4 - ny} x2={mx - ux * 2.4 + nx} y2={my - uy * 2.4 + ny} />
      <line x1={mx + ux * 2.4 - nx} y1={my + uy * 2.4 - ny} x2={mx + ux * 2.4 + nx} y2={my + uy * 2.4 + ny} />
    </g>
  );
}

/** Sima parabola SVG path generálása y = a(x - u)² + v egyenlethez. */
function buildParabolaPath(
  toX: (x: number) => number,
  toY: (y: number) => number,
  a: number,
  u: number,
  v: number,
  xMin: number,
  xMax: number,
  steps = 60,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = a * (x - u) * (x - u) + v;
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
  }
  return pts.join(' ');
}

/**
 * 1. A parabola mint ponthalmaz: PF = d(P, v), fókusz F, vezéregyenes v, tengely t, tengelypont T, paraméter p.
 */
export function ParabolaLocusDefinitionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 250;
  const oy = 186;
  const sc = 36;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // Parabola: x² = 2py, p = 2 => y = x² / 4, F(0; 1), v: y = -1, T(0; 0)
  const path = buildParabolaPath(toX, toY, 0.25, 0, 0, -4.1, 4.1);
  const px = 2.8;
  const py = (px * px) / 4; // 1.96
  const fx = 0;
  const fy = 1;
  const vy = -1;

  return (
    <svg
      viewBox="0 0 540 278"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="A parabola ponthalmaz-definíciója: minden P pont egyenlő távolságra van az F fókusztól és a v vezéregyenestől"
    >
      <rect x={0} y={0} width={540} height={278} rx={12} fill="#f8fafc" stroke={GRID} />

      {/* Tengely t (szimmetriatengely) */}
      <line x1={toX(0)} y1={18} x2={toX(0)} y2={258} stroke={MUTED} strokeWidth={1.3} strokeDasharray="6,4" />
      <text x={toX(0) + 8} y={32} fontSize={12} fontWeight={700} fill={MUTED}>
        t (tengely)
      </text>

      {/* Vezéregyenes v */}
      <line x1={38} y1={toY(vy)} x2={498} y2={toY(vy)} stroke={ROSE} strokeWidth={2.2} />
      <text x={450} y={toY(vy) + 18} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        v (vezéregyenes)
      </text>

      {/* Derékszög a tengely és a vezéregyenes metszéspontjánál */}
      {hungarianRightAngle(toX(0), toY(vy), 1, 0, 0, -1, 12, ROSE)}

      {/* Parabola görbe */}
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.8} />

      {/* PF és PQ egyenlő távolságok */}
      <line x1={toX(fx)} y1={toY(fy)} x2={toX(px)} y2={toY(py)} stroke={EMERALD} strokeWidth={2.1} />
      <line x1={toX(px)} y1={toY(py)} x2={toX(px)} y2={toY(vy)} stroke={EMERALD} strokeWidth={2.1} />
      {equalTick(toX(fx), toY(fy), toX(px), toY(py), EMERALD)}
      {equalTick(toX(px), toY(py), toX(px), toY(vy), EMERALD)}

      {/* Derékszög Q-nál (P merőleges vetülete v-n) */}
      {hungarianRightAngle(toX(px), toY(vy), -1, 0, 0, -1, 13, EMERALD)}

      {/* p és p/2 méretjelölés a tengely bal oldalán */}
      <line x1={toX(-0.9)} y1={toY(fy)} x2={toX(-0.9)} y2={toY(vy)} stroke={AMBER} strokeWidth={1.6} />
      <line x1={toX(-1.05)} y1={toY(fy)} x2={toX(-0.75)} y2={toY(fy)} stroke={AMBER} strokeWidth={1.6} />
      <line x1={toX(-1.05)} y1={toY(vy)} x2={toX(-0.75)} y2={toY(vy)} stroke={AMBER} strokeWidth={1.6} />
      <line x1={toX(-1.02)} y1={toY(0)} x2={toX(-0.78)} y2={toY(0)} stroke={AMBER} strokeWidth={1.3} />
      <text x={toX(-1.38)} y={(toY(fy) + toY(vy)) / 2 + 4} fontSize={13} fontWeight={700} fill={DARK_AMBER}>
        p
      </text>
      <text x={toX(-0.7)} y={(toY(fy) + toY(0)) / 2 + 4} fontSize={11} fontWeight={600} fill={DARK_AMBER}>
        p/2
      </text>
      <text x={toX(-0.7)} y={(toY(0) + toY(vy)) / 2 + 4} fontSize={11} fontWeight={600} fill={DARK_AMBER}>
        p/2
      </text>

      {/* Pontok: F, T, P, Q */}
      <circle cx={toX(fx)} cy={toY(fy)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(fx) + 9} y={toY(fy) - 6} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        F (fókusz)
      </text>

      <circle cx={toX(0)} cy={toY(0)} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(0) + 9} y={toY(0) + 15} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        T (tengelypont)
      </text>

      <circle cx={toX(px)} cy={toY(py)} r={5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(px) + 9} y={toY(py) - 4} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        P(x; y)
      </text>

      <circle cx={toX(px)} cy={toY(vy)} r={4.2} fill={EMERALD} />
      <text x={toX(px) + 8} y={toY(vy) + 16} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Q
      </text>

      {/* Képlet doboz */}
      <rect x={24} y={22} width={174} height={58} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={111} y={44} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        PF = PQ = d(P, v)
      </text>
      <text x={111} y={64} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        TF = d(T, v) = p/2
      </text>
    </svg>
  );
}

/**
 * 2. Origó tengelypontú parabola x² = 2py (felfelé) és x² = -2py (lefelé), fókusz, vezéregyenes, fókuszhúr (2p).
 */
export function ParabolaOriginCanonicalFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 250;
  const oy = 152;
  const sc = 34;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // p = 2 => x² = 4y (y = x²/4) és x² = -4y (y = -x²/4)
  const upPath = buildParabolaPath(toX, toY, 0.25, 0, 0, -3.7, 3.7);
  const downPath = buildParabolaPath(toX, toY, -0.25, 0, 0, -3.2, 3.2);

  return (
    <svg
      viewBox="0 0 540 286"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="Origó tengelypontú parabola: x négyzet egyenlő 2py felfelé nyíló és x négyzet egyenlő mínusz 2py lefelé nyíló alak"
    >
      <rect x={0} y={0} width={540} height={286} rx={12} fill="#f8fafc" stroke={GRID} />

      {/* Rács */}
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((gx) => (
        <line key={`gx${gx}`} x1={toX(gx)} y1={20} x2={toX(gx)} y2={266} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((gy) => (
        <line key={`gy${gy}`} x1={62} y1={toY(gy)} x2={446} y2={toY(gy)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {/* Tengelyek */}
      {arrowLine(56, oy, 456, oy, SLATE, 1.5)}
      {arrowLine(ox, 270, ox, 16, SLATE, 1.5)}
      <text x={462} y={oy + 4} fontSize={13} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 9} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Vezéregyenes y = -p/2 */}
      <line x1={66} y1={toY(-1)} x2={438} y2={toY(-1)} stroke={ROSE} strokeWidth={2} strokeDasharray="7,4" />
      <text x={338} y={toY(-1) - 6} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        v: y = −p/2
      </text>

      {/* Fókuszhúr (szélesség = 2p az y = p/2 magasságban) */}
      <line x1={toX(-2)} y1={toY(1)} x2={toX(2)} y2={toY(1)} stroke={AMBER} strokeWidth={2} />
      <circle cx={toX(-2)} cy={toY(1)} r={3.8} fill={AMBER} />
      <circle cx={toX(2)} cy={toY(1)} r={3.8} fill={AMBER} />
      <text x={toX(2) + 8} y={toY(1) + 4} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        (p; p/2)
      </text>
      <text x={toX(-2) - 56} y={toY(1) + 4} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        (−p; p/2)
      </text>
      <text x={toX(1.05)} y={toY(1) - 7} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        fókuszhúr: 2p
      </text>

      {/* Lefelé nyíló parabola (halvány szaggatott) */}
      <path d={downPath} fill="none" stroke={INDIGO} strokeWidth={2} strokeDasharray="6,4" opacity={0.75} />
      <text x={toX(2.45)} y={toY(-2.35)} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        x² = −2py
      </text>

      {/* Felfelé nyíló parabola */}
      <path d={upPath} fill="none" stroke={PURPLE} strokeWidth={2.8} />
      <text x={toX(2.65)} y={toY(2.85)} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        x² = 2py
      </text>

      {/* Pontok: T(0;0), F(0; p/2) */}
      <circle cx={ox} cy={oy} r={4.8} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={ox + 8} y={oy + 15} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        T(0; 0)
      </text>

      <circle cx={toX(0)} cy={toY(1)} r={4.8} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(0) - 66} y={toY(1) - 8} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        F(0; p/2)
      </text>

      {/* Összegző panel */}
      <rect x={16} y={18} width={148} height={68} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.1} />
      <text x={90} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        y = (1 / 2p) · x²
      </text>
      <text x={90} y={56} textAnchor="middle" fontSize={11} fill={SLATE}>
        F(0; p/2),  v: y = −p/2
      </text>
      <text x={90} y={74} textAnchor="middle" fontSize={11} fill={SLATE}>
        p &gt; 0 mindig pozitív!
      </text>
    </svg>
  );
}

/**
 * 3. Eltolt parabola két panelen: felfelé nyíló (x - u)² = 2p(y - v) és lefelé nyíló (x - u)² = -2p(y - v).
 */
export function ShiftedParabolaUpDownFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal panel: felfelé nyíló, T(u; v) = (1.5; 0.8), p = 1.6 => a = 1/(3.2) = 0.3125
  const ox1 = 92;
  const oy1 = 194;
  const sc = 28;
  const x1 = (x: number) => ox1 + x * sc;
  const y1 = (y: number) => oy1 - y * sc;
  const p1 = buildParabolaPath(x1, y1, 0.3125, 1.5, 0.8, -1.2, 4.2);

  // Jobb panel: lefelé nyíló, T(u; v) = (1.5; 3.0), p = 1.6 => a = -0.3125
  const ox2 = 358;
  const oy2 = 194;
  const x2 = (x: number) => ox2 + x * sc;
  const y2 = (y: number) => oy2 - y * sc;
  const p2 = buildParabolaPath(x2, y2, -0.3125, 1.5, 3.0, -1.2, 4.2);

  return (
    <svg
      viewBox="0 0 540 270"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="Eltolt parabola összehasonlítása: felfelé nyíló és lefelé nyíló eset, fókusz és vezéregyenes pozíciójával"
    >
      <rect x={0} y={0} width={540} height={270} rx={12} fill="#f8fafc" stroke={GRID} />
      <line x1={270} y1={14} x2={270} y2={256} stroke={GRID} strokeWidth={1.5} />

      {/* BAL PANEL: Felfelé nyíló */}
      <rect x={16} y={14} width={238} height={28} rx={6} fill={EMERALD_BG} />
      <text x={135} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Felfelé nyíló: (x − u)² = 2p(y − v)
      </text>

      {arrowLine(32, oy1, 246, oy1, SLATE, 1.3)}
      {arrowLine(ox1, 246, ox1, 52, SLATE, 1.3)}
      <text x={248} y={oy1 + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox1 + 6} y={60} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Tengely x = u */}
      <line x1={x1(1.5)} y1={56} x2={x1(1.5)} y2={236} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5,3" />
      {/* Vezéregyenes y = v - p/2 = 0.0 */}
      <line x1={46} y1={y1(0)} x2={236} y2={y1(0)} stroke={ROSE} strokeWidth={2} strokeDasharray="6,3" />
      <path d={p1} fill="none" stroke={EMERALD} strokeWidth={2.6} />

      <circle cx={x1(1.5)} cy={y1(0.8)} r={4.5} fill={EMERALD} stroke="#fff" strokeWidth={1.3} />
      <text x={x1(1.5) + 8} y={y1(0.8) + 4} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        T(u; v)
      </text>

      <circle cx={x1(1.5)} cy={y1(1.6)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={x1(1.5) + 8} y={y1(1.6) - 2} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        F(u; v + p/2)
      </text>
      <text x={150} y={y1(0) + 15} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        v: y = v − p/2
      </text>
      <text x={x1(1.5) - 18} y={248} fontSize={11} fill={MUTED}>
        x = u
      </text>

      {/* JOBB PANEL: Lefelé nyíló */}
      <rect x={286} y={14} width={238} height={28} rx={6} fill={ROSE_BG} />
      <text x={405} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Lefelé nyíló: (x − u)² = −2p(y − v)
      </text>

      {arrowLine(298, oy2, 514, oy2, SLATE, 1.3)}
      {arrowLine(ox2, 246, ox2, 52, SLATE, 1.3)}
      <text x={516} y={oy2 + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox2 + 6} y={60} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Tengely x = u */}
      <line x1={x2(1.5)} y1={56} x2={x2(1.5)} y2={236} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5,3" />
      {/* Vezéregyenes y = v + p/2 = 3.8 */}
      <line x1={312} y1={y2(3.8)} x2={504} y2={y2(3.8)} stroke={ROSE} strokeWidth={2} strokeDasharray="6,3" />
      <path d={p2} fill="none" stroke={ROSE} strokeWidth={2.6} />

      <circle cx={x2(1.5)} cy={y2(3.0)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={x2(1.5) + 8} y={y2(3.0) + 12} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        T(u; v)
      </text>

      <circle cx={x2(1.5)} cy={y2(2.2)} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      <text x={x2(1.5) + 8} y={y2(2.2) + 4} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        F(u; v − p/2)
      </text>
      <text x={392} y={y2(3.8) - 6} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        v: y = v + p/2
      </text>
      <text x={x2(1.5) - 18} y={248} fontSize={11} fill={MUTED}>
        x = u
      </text>
    </svg>
  );
}

/**
 * 4. Általános másodfokú alak y = (1/4)x² - x + 2 átalakítása (x - 2)² = 4(y - 1) alakra.
 */
export function QuadraticToCanonicalFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 86;
  const oy = 216;
  const sc = 32;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // y = 0.25(x - 2)² + 1 => T(2; 1), p = 2, F(2; 2), v: y = 0 (x-tengely)
  const path = buildParabolaPath(toX, toY, 0.25, 2, 1, -1.5, 5.5);

  return (
    <svg
      viewBox="0 0 540 268"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="Általános másodfokú alak és kanonikus parabolaegyenlet kapcsolata az y egyenlő negyed x négyzet mínusz x plusz 2 példán"
    >
      <rect x={0} y={0} width={540} height={268} rx={12} fill="#f8fafc" stroke={GRID} />

      {/* Rács a bal oldali koordinátarendszerben */}
      {[-1, 1, 2, 3, 4, 5].map((gx) => (
        <line key={`gx${gx}`} x1={toX(gx)} y1={24} x2={toX(gx)} y2={244} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[1, 2, 3, 4, 5].map((gy) => (
        <line key={`gy${gy}`} x1={32} y1={toY(gy)} x2={276} y2={toY(gy)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {/* Tengelyek */}
      {arrowLine(28, oy, 286, oy, SLATE, 1.5)}
      {arrowLine(ox, 248, ox, 18, SLATE, 1.5)}
      <text x={290} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={26} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Vezéregyenes: y = 0 (piros szaggatott az x-tengelyen) */}
      <line x1={36} y1={toY(0)} x2={272} y2={toY(0)} stroke={ROSE} strokeWidth={2.4} strokeDasharray="7,4" />
      <text x={208} y={toY(0) + 17} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        v: y = 0
      </text>

      {/* Szimmetriatengely x = 2 */}
      <line x1={toX(2)} y1={26} x2={toX(2)} y2={242} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5,4" />

      {/* Parabola */}
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.7} />

      {/* Pontok T(2;1), F(2;2), y-metszet (0;2) */}
      <circle cx={toX(2)} cy={toY(1)} r={4.8} fill={PURPLE} stroke="#fff" strokeWidth={1.4} />
      <text x={toX(2) + 8} y={toY(1) + 14} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        T(2; 1)
      </text>

      <circle cx={toX(2)} cy={toY(2)} r={4.8} fill={ROSE} stroke="#fff" strokeWidth={1.4} />
      <text x={toX(2) + 8} y={toY(2) - 6} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        F(2; 2)
      </text>

      <circle cx={toX(0)} cy={toY(2)} r={3.8} fill={INDIGO} />
      <text x={toX(0) - 44} y={toY(2) - 4} fontSize={11} fontWeight={600} fill={DARK_INDIGO}>
        (0; 2)
      </text>

      {/* Jobb oldali átalakítási folyamatábra */}
      <rect x={306} y={24} width={218} height={54} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={415} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        1. Általános alak
      </text>
      <text x={415} y={65} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        y = ¼x² − x + 2
      </text>

      {arrowLine(415, 78, 415, 102, INDIGO, 1.8)}

      <rect x={306} y={104} width={218} height={58} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={415} y={124} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        2. Teljes négyzetté alakítás
      </text>
      <text x={415} y={146} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        (x − 2)² = 4(y − 1)
      </text>

      {arrowLine(415, 162, 415, 186, PURPLE, 1.8)}

      <rect x={306} y={188} width={218} height={60} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={415} y={208} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        3. Adatok leolvasása (2p = 4 ⇒ p = 2)
      </text>
      <text x={415} y={226} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        T(2; 1),  F(2; 1 + 1) = (2; 2)
      </text>
      <text x={415} y={242} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        v: y = 1 − 1 = 0,  p = 1 / (2|a|)
      </text>
    </svg>
  );
}

/**
 * 5. Parabola és egyenes kölcsönös helyzete: metsző (D > 0), érintő (D = 0), kitérő (D < 0), függőleges x = c.
 */
export function ParabolaLineRelativePositionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 188;
  const oy = 210;
  const sc = 34;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // Parabola: y = 0.5 x²
  const path = buildParabolaPath(toX, toY, 0.5, 0, 0, -2.9, 2.9);

  return (
    <svg
      viewBox="0 0 540 276"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="Parabola és egyenes négy kölcsönös helyzete: metsző, érintő, kitérő és tengellyel párhuzamos függőleges egyenes"
    >
      <rect x={0} y={0} width={540} height={276} rx={12} fill="#f8fafc" stroke={GRID} />

      {/* Tengelyek */}
      {arrowLine(32, oy, 336, oy, SLATE, 1.4)}
      {arrowLine(ox, 256, ox, 18, SLATE, 1.4)}
      <text x={340} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={26} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Parabola */}
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.8} />

      {/* 1. Metsző egyenes: y = 0.5x + 1.5 -> 0.5x² = 0.5x + 1.5 => x² - x - 3 = 0 => x ≈ -1.30, 2.30 */}
      <line x1={toX(-2.8)} y1={toY(0.1)} x2={toX(3.0)} y2={toY(3.0)} stroke={EMERALD} strokeWidth={2} />
      <circle cx={toX(-1.303)} cy={toY(0.849)} r={4.2} fill={EMERALD} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(2.303)} cy={toY(2.651)} r={4.2} fill={EMERALD} stroke="#fff" strokeWidth={1.2} />
      <text x={toX(2.4)} y={toY(3.1)} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        e₁ (metsző)
      </text>

      {/* 2. Érintő egyenes: y = x - 0.5 (érintési pont (1; 0.5)) */}
      <line x1={toX(-1.2)} y1={toY(-1.7)} x2={toX(3.2)} y2={toY(2.7)} stroke={AMBER} strokeWidth={2.1} />
      <circle cx={toX(1)} cy={toY(0.5)} r={4.6} fill={AMBER} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(2.55)} y={toY(2.05)} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        e₂ (érintő)
      </text>

      {/* 3. Kitérő egyenes: y = 0.5x - 1.2 */}
      <line x1={toX(-2.2)} y1={toY(-2.3)} x2={toX(3.2)} y2={toY(0.4)} stroke={ROSE} strokeWidth={1.9} strokeDasharray="6,4" />
      <text x={toX(2.2)} y={toY(-0.55)} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        e₃ (nincs közös)
      </text>

      {/* 4. Függőleges egyenes: x = -2 (1 metszéspont: (-2; 2), NEM érintő!) */}
      <line x1={toX(-2)} y1={24} x2={toX(-2)} y2={252} stroke={INDIGO} strokeWidth={2} />
      <circle cx={toX(-2)} cy={toY(2)} r={4.5} fill={INDIGO} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(-2) - 42} y={40} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        x = c
      </text>

      {/* Jobb oldali jelmagyarázat */}
      <rect x={358} y={20} width={168} height={236} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={442} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Kölcsönös helyzetek
      </text>

      <rect x={368} y={54} width={148} height={42} rx={6} fill={EMERALD_BG} />
      <text x={376} y={71} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        e₁: D &gt; 0 (metsző)
      </text>
      <text x={376} y={87} fontSize={10.5} fill={SLATE}>
        2 különböző metszéspont
      </text>

      <rect x={368} y={104} width={148} height={42} rx={6} fill={AMBER_BG} />
      <text x={376} y={121} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        e₂: D = 0 (érintő)
      </text>
      <text x={376} y={137} fontSize={10.5} fill={SLATE}>
        1 közös pont (érintési pont)
      </text>

      <rect x={368} y={154} width={148} height={42} rx={6} fill={ROSE_BG} />
      <text x={376} y={171} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        e₃: D &lt; 0 (külső)
      </text>
      <text x={376} y={187} fontSize={10.5} fill={SLATE}>
        0 közös pont
      </text>

      <rect x={368} y={204} width={148} height={42} rx={6} fill={INDIGO_BG} />
      <text x={376} y={221} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        x = c (függőleges)
      </text>
      <text x={376} y={237} fontSize={10.5} fill={SLATE}>
        1 metszéspont, NEM érintő!
      </text>
    </svg>
  );
}

/**
 * 6. Érintő a parabola adott P₀(x₀; y₀) pontjában: x² = 2py esetén x₀x = p(y + y₀), y-tengelymetszet (0; -y₀).
 */
export function ParabolaTangentAtPointFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 190;
  const oy = 180;
  const sc = 36;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // x² = 4y => y = x²/4, p = 2; P₀(2; 1) => érintő: 2x = 2(y + 1) => y = x - 1
  const path = buildParabolaPath(toX, toY, 0.25, 0, 0, -3.5, 3.8);

  return (
    <svg
      viewBox="0 0 540 272"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="A parabola érintője adott P0 pontban, meredekség és y-tengelymetszet szemléltetésével"
    >
      <rect x={0} y={0} width={540} height={272} rx={12} fill="#f8fafc" stroke={GRID} />

      {/* Rács */}
      {[-3, -2, -1, 1, 2, 3, 4].map((gx) => (
        <line key={`gx${gx}`} x1={toX(gx)} y1={18} x2={toX(gx)} y2={254} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[-2, -1, 1, 2, 3, 4].map((gy) => (
        <line key={`gy${gy}`} x1={52} y1={toY(gy)} x2={346} y2={toY(gy)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {/* Tengelyek */}
      {arrowLine(46, oy, 354, oy, SLATE, 1.5)}
      {arrowLine(ox, 258, ox, 16, SLATE, 1.5)}
      <text x={358} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={24} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Parabola */}
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.7} />

      {/* Érintő: y = x - 1 */}
      <line x1={toX(-1.1)} y1={toY(-2.1)} x2={toX(4.2)} y2={toY(3.2)} stroke={ROSE} strokeWidth={2.4} />
      <text x={toX(3.3)} y={toY(2.65)} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        érintő e
      </text>

      {/* Segédvetítés: P₀(2; 1) -> (0; 1) és (0; -1) szimmetria */}
      <line x1={toX(2)} y1={toY(1)} x2={toX(0)} y2={toY(1)} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />
      <line x1={toX(2)} y1={toY(1)} x2={toX(2)} y2={toY(0)} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />
      {hungarianRightAngle(toX(2), toY(0), -1, 0, 0, -1, 11, MUTED)}

      {/* Meredekségi lépcső: Δx = 1, Δy = m */}
      <line x1={toX(2)} y1={toY(1)} x2={toX(3)} y2={toY(1)} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={toX(3)} y1={toY(1)} x2={toX(3)} y2={toY(2)} stroke={EMERALD} strokeWidth={1.8} />
      <text x={toX(2.42)} y={toY(1) + 14} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        1
      </text>
      <text x={toX(3) + 6} y={toY(1.5) + 4} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        m
      </text>

      {/* Pontok: P₀(x₀; y₀) és M(0; -y₀) */}
      <circle cx={toX(2)} cy={toY(1)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(2) - 52} y={toY(1) - 10} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        P₀(x₀; y₀)
      </text>

      <circle cx={toX(0)} cy={toY(-1)} r={4.5} fill={INDIGO} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(0) + 8} y={toY(-1) + 14} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        (0; −y₀)
      </text>

      {/* Képletkártyák jobbra */}
      <rect x={372} y={24} width={154} height={106} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={449} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Kanonikus érintőképlet
      </text>
      <text x={449} y={66} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        x₀ · x = p(y + y₀)
      </text>
      <text x={449} y={88} textAnchor="middle" fontSize={11} fill={SLATE}>
        meredekség: m = x₀ / p
      </text>
      <text x={449} y={108} textAnchor="middle" fontSize={11} fill={DARK_INDIGO}>
        y-metszet: (0; −y₀)
      </text>

      <rect x={372} y={146} width={154} height={96} rx={9} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={449} y={166} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Deriváltas módszer
      </text>
      <text x={449} y={188} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        y = ax² + bx + c
      </text>
      <text x={449} y={208} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        m = 2ax₀ + b
      </text>
      <text x={449} y={228} textAnchor="middle" fontSize={11} fill={SLATE}>
        y − y₀ = m(x − x₀)
      </text>
    </svg>
  );
}

/**
 * 7. Parabola és kör metszéspontjai: x² = 2y és x² + (y - 2)² = 4 -> (0; 0), (-2; 2), (2; 2).
 */
export function ParabolaCircleIntersectionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 192;
  const oy = 224;
  const sc = 42;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // Parabola: y = 0.5 x²; Kör: K(0; 2), r = 2
  const path = buildParabolaPath(toX, toY, 0.5, 0, 0, -2.9, 2.9);

  return (
    <svg
      viewBox="0 0 540 272"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="Parabola és kör metszéspontjai: x négyzet egyenlő 2y és a (0; 2) középpontú, 2 sugarú kör három közös pontja"
    >
      <rect x={0} y={0} width={540} height={272} rx={12} fill="#f8fafc" stroke={GRID} />

      {/* Rács */}
      {[-3, -2, -1, 1, 2, 3].map((gx) => (
        <line key={`gx${gx}`} x1={toX(gx)} y1={18} x2={toX(gx)} y2={252} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[1, 2, 3, 4].map((gy) => (
        <line key={`gy${gy}`} x1={48} y1={toY(gy)} x2={338} y2={toY(gy)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {/* Tengelyek */}
      {arrowLine(42, oy, 348, oy, SLATE, 1.5)}
      {arrowLine(ox, 256, ox, 16, SLATE, 1.5)}
      <text x={352} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={24} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Kör: K(0; 2), r = 2 */}
      <circle
        cx={toX(0)}
        cy={toY(2)}
        r={2 * sc}
        fill={INDIGO_BG}
        fillOpacity={0.35}
        stroke={INDIGO}
        strokeWidth={2.4}
      />
      <circle cx={toX(0)} cy={toY(2)} r={3.6} fill={INDIGO} />
      <text x={toX(0) + 8} y={toY(2) - 6} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        K(0; 2)
      </text>

      {/* Parabola */}
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.7} />

      {/* Közös pontok: O(0;0), A(-2;2), B(2;2) */}
      <circle cx={toX(0)} cy={toY(0)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(0) + 9} y={toY(0) + 16} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        O(0; 0)
      </text>

      <circle cx={toX(-2)} cy={toY(2)} r={5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(-2) - 56} y={toY(2) - 8} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        A(−2; 2)
      </text>

      <circle cx={toX(2)} cy={toY(2)} r={5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(2) + 8} y={toY(2) - 8} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        B(2; 2)
      </text>

      {/* Jobb oldali egyenletrendszer-doboz */}
      <rect x={364} y={24} width={162} height={224} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={445} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Behelyettesítéses módszer
      </text>

      <rect x={374} y={58} width={142} height={46} rx={6} fill={LILAC} />
      <text x={445} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        x² = 2y
      </text>
      <text x={445} y={94} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        x² + (y − 2)² = 4
      </text>

      <text x={445} y={124} textAnchor="middle" fontSize={11} fill={SLATE}>
        x² helyére 2y-t írva:
      </text>
      <text x={445} y={144} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        2y + y² − 4y + 4 = 4
      </text>
      <text x={445} y={164} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        y(y − 2) = 0
      </text>

      <rect x={374} y={178} width={142} height={58} rx={6} fill={EMERALD_BG} />
      <text x={445} y={197} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        y₁ = 0 ⇒ (0; 0) érintés
      </text>
      <text x={445} y={215} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        y₂ = 2 ⇒ (−2; 2), (2; 2)
      </text>
      <text x={445} y={230} textAnchor="middle" fontSize={10} fill={SLATE}>
        (y ≥ 0 feltétel teljesül!)
      </text>
    </svg>
  );
}

/**
 * 8. A parabola optikai/fókuszáló tulajdonsága: tengellyel párhuzamos sugarak mind az F fókuszba verődnek vissza.
 */
export function ParabolicMirrorOpticalFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 200;
  const oy = 232;
  const sc = 38;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // Parabola: y = 0.25 x² (p = 2, F(0; 1))
  const path = buildParabolaPath(toX, toY, 0.25, 0, 0, -3.5, 3.5);
  const rays = [-3.0, -1.8, 1.8, 3.0];

  return (
    <svg
      viewBox="0 0 540 268"
      style={{ width: '100%', maxWidth, height: 'auto' }}
      role="img"
      aria-label="Parabolatükör fókuszáló tulajdonsága: a tengellyel párhuzamosan érkező sugarak visszaverődve az F fókuszpontban találkoznak"
    >
      <rect x={0} y={0} width={540} height={268} rx={12} fill="#f8fafc" stroke={GRID} />

      {/* Szimmetriatengely */}
      <line x1={toX(0)} y1={18} x2={toX(0)} y2={248} stroke={MUTED} strokeWidth={1.3} strokeDasharray="6,4" />

      {/* Tükör külső sraffozott/vastag íve */}
      <path d={path} fill="none" stroke={INDIGO} strokeWidth={5.5} opacity={0.22} />
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={3} />

      {/* Párhuzamos beérkező sugarak és F-be visszaverődő sugarak */}
      {rays.map((rx) => {
        const ry = 0.25 * rx * rx;
        const topY = 26;
        const hitX = toX(rx);
        const hitY = toY(ry);
        return (
          <g key={`ray${rx}`}>
            {arrowLine(hitX, topY, hitX, hitY - 4, AMBER, 1.9)}
            {arrowLine(hitX, hitY, toX(0), toY(1), ROSE, 1.7)}
            <circle cx={hitX} cy={hitY} r={3.2} fill={PURPLE} />
          </g>
        );
      })}

      {/* Érintő a jobb oldali (3; 2.25) pontban */}
      <line x1={toX(1.6)} y1={toY(0.15)} x2={toX(3.8)} y2={toY(3.45)} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="5,3" />
      <text x={toX(3.3)} y={toY(3.55)} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        érintő (α = α)
      </text>

      {/* Fókuszpont F */}
      <circle cx={toX(0)} cy={toY(1)} r={6.5} fill={ROSE} stroke="#fff" strokeWidth={1.8} />
      <text x={toX(0) + 12} y={toY(1) + 5} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        F (fókusz)
      </text>

      {/* Tengelypont T */}
      <circle cx={toX(0)} cy={toY(0)} r={4.2} fill={PURPLE} />
      <text x={toX(0) + 9} y={toY(0) + 15} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        T
      </text>

      {/* Magyarázó kártya jobbra */}
      <rect x={360} y={24} width={166} height={218} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={443} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Fókuszáló tulajdonság
      </text>

      <rect x={370} y={58} width={146} height={54} rx={6} fill={AMBER_BG} />
      <text x={378} y={76} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        Beérkező nyaláb → F
      </text>
      <text x={378} y={93} fontSize={10.5} fill={SLATE}>
        Parabolaantenna,
      </text>
      <text x={378} y={106} fontSize={10.5} fill={SLATE}>
        naperőmű-tükör, távcső
      </text>

      <rect x={370} y={120} width={146} height={54} rx={6} fill={ROSE_BG} />
      <text x={378} y={138} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        F-ből induló fény → ∥
      </text>
      <text x={378} y={155} fontSize={10.5} fill={SLATE}>
        Autófényszóró, zseblámpa
      </text>
      <text x={378} y={168} fontSize={10.5} fill={SLATE}>
        (párhuzamos fénynyaláb)
      </text>

      <rect x={370} y={182} width={146} height={48} rx={6} fill={LILAC} />
      <text x={378} y={200} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        További megjelenések
      </text>
      <text x={378} y={217} fontSize={10.5} fill={SLATE}>
        Hídkábel, hajítópálya
      </text>
    </svg>
  );
}
