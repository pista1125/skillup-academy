/** 13.5 A parabola – emelt szintű kvíz SVG ábrái (nem spoileres). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_ROSE = '#9f1239';
const DARK_EMERALD = '#065f46';
const DARK_INDIGO = '#312e81';
const DARK_AMBER = '#92400e';

function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 6.5;
  const hy = y2 - uy * 6.5;
  const px = -uy * 3.3;
  const py = ux * 3.3;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/** Magyar derékszög-jelölés (negyedkörív + benne középponti pont). */
function hungarianRightAngle(
  vx: number,
  vy: number,
  ux1: number,
  uy1: number,
  ux2: number,
  uy2: number,
  r = 11,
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
        strokeWidth={1.3}
      />
      <circle cx={dotX} cy={dotY} r={2} fill={color} />
    </g>
  );
}

function buildParabolaPath(
  toX: (x: number) => number,
  toY: (y: number) => number,
  a: number,
  u: number,
  v: number,
  xMin: number,
  xMax: number,
  steps = 50,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = a * (x - u) * (x - u) + v;
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
  }
  return pts.join(' ');
}

/** 1. Kvíz ábra: F(0; 2) fókusz és v: y = -2 vezéregyenes (nem spoileres). */
export function QuizParabolaFocusDirectrixFigure() {
  const ox = 170;
  const oy = 118;
  const sc = 22;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;
  const path = buildParabolaPath(toX, toY, 0.125, 0, 0, -5.2, 5.2);

  return (
    <svg
      viewBox="0 0 340 206"
      style={{ width: '100%', maxWidth: 340, height: 'auto' }}
      role="img"
      aria-label="Parabola az F(0; 2) fókusszal és az y egyenlő mínusz 2 vezéregyenessel"
    >
      <rect x={0} y={0} width={340} height={206} rx={10} fill="#f8fafc" stroke={GRID} />
      {[-4, -2, 2, 4].map((gx) => (
        <line key={`gx${gx}`} x1={toX(gx)} y1={16} x2={toX(gx)} y2={190} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[-2, 2, 4].map((gy) => (
        <line key={`gy${gy}`} x1={32} y1={toY(gy)} x2={308} y2={toY(gy)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {arrowLine(26, oy, 314, oy, SLATE, 1.3)}
      {arrowLine(ox, 194, ox, 14, SLATE, 1.3)}
      <text x={318} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={22} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Vezéregyenes y = -2 */}
      <line x1={36} y1={toY(-2)} x2={304} y2={toY(-2)} stroke={ROSE} strokeWidth={2} strokeDasharray="6,4" />
      {hungarianRightAngle(toX(0), toY(-2), 1, 0, 0, -1, 10, ROSE)}
      <text x={228} y={toY(-2) + 15} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        v: y = −2
      </text>

      {/* Parabola */}
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.5} />

      <circle cx={ox} cy={oy} r={4} fill={PURPLE} />
      <text x={ox + 7} y={oy + 14} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        T(0; 0)
      </text>

      <circle cx={toX(0)} cy={toY(2)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(0) + 8} y={toY(2) - 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        F(0; 2)
      </text>
    </svg>
  );
}

/** 2. Kvíz ábra: Eltolt parabola T(2; -1) tengelyponttal és A(4; 1) ponttal. */
export function QuizShiftedParabolaGraphFigure() {
  const ox = 98;
  const oy = 144;
  const sc = 26;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;
  const path = buildParabolaPath(toX, toY, 0.5, 2, -1, -0.8, 4.8);

  return (
    <svg
      viewBox="0 0 340 206"
      style={{ width: '100%', maxWidth: 340, height: 'auto' }}
      role="img"
      aria-label="Eltolt parabola T(2; -1) tengelyponttal, amely áthalad az A(4; 1) ponton"
    >
      <rect x={0} y={0} width={340} height={206} rx={10} fill="#f8fafc" stroke={GRID} />
      {[-1, 1, 2, 3, 4, 5].map((gx) => (
        <line key={`gx${gx}`} x1={toX(gx)} y1={16} x2={toX(gx)} y2={190} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[-1, 1, 2, 3, 4].map((gy) => (
        <line key={`gy${gy}`} x1={38} y1={toY(gy)} x2={302} y2={toY(gy)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {arrowLine(32, oy, 310, oy, SLATE, 1.3)}
      {arrowLine(ox, 194, ox, 14, SLATE, 1.3)}
      <text x={314} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={22} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      <line x1={toX(2)} y1={18} x2={toX(2)} y2={190} stroke={MUTED} strokeWidth={1.1} strokeDasharray="4,3" />
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.5} />

      <circle cx={toX(2)} cy={toY(-1)} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(2) + 8} y={toY(-1) + 12} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        T(2; −1)
      </text>

      <circle cx={toX(4)} cy={toY(1)} r={4.5} fill={EMERALD} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(4) + 8} y={toY(1) + 4} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        A(4; 1)
      </text>
    </svg>
  );
}

/** 3. Kvíz ábra: Parabola és három egyenes (e₁ metsző, e₂ függőleges x = c, e₃ érintő). */
export function QuizParabolaLineCasesFigure() {
  const ox = 164;
  const oy = 164;
  const sc = 26;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;
  const path = buildParabolaPath(toX, toY, 0.5, 0, 0, -2.9, 2.9);

  return (
    <svg
      viewBox="0 0 340 206"
      style={{ width: '100%', maxWidth: 340, height: 'auto' }}
      role="img"
      aria-label="Parabola és három egyenes: e1 két pontban metszi, e2 függőleges egyenes egy pontban metszi, e3 érinti"
    >
      <rect x={0} y={0} width={340} height={206} rx={10} fill="#f8fafc" stroke={GRID} />
      {arrowLine(26, oy, 312, oy, SLATE, 1.3)}
      {arrowLine(ox, 194, ox, 14, SLATE, 1.3)}
      <text x={316} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 6} y={22} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.5} />

      {/* e1: metsző */}
      <line x1={toX(-2.8)} y1={toY(1.2)} x2={toX(3.2)} y2={toY(3.6)} stroke={EMERALD} strokeWidth={1.9} />
      <text x={toX(-3.3)} y={toY(1.5)} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        e₁
      </text>

      {/* e2: függőleges x = -1.8 */}
      <line x1={toX(-1.8)} y1={18} x2={toX(-1.8)} y2={192} stroke={INDIGO} strokeWidth={1.9} />
      <circle cx={toX(-1.8)} cy={toY(1.62)} r={3.8} fill={INDIGO} />
      <text x={toX(-1.8) + 6} y={32} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        e₂
      </text>

      {/* e3: érintő y = x - 0.5 */}
      <line x1={toX(-0.6)} y1={toY(-1.1)} x2={toX(3.4)} y2={toY(2.9)} stroke={ROSE} strokeWidth={2} />
      <circle cx={toX(1)} cy={toY(0.5)} r={4} fill={ROSE} />
      <text x={toX(3.1)} y={toY(2.35)} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        e₃
      </text>
    </svg>
  );
}

/** 4. Kvíz ábra: y = 0.5x² parabola és érintője a P₀(2; 2) pontban (egyenlet nélkül). */
export function QuizParabolaTangentFigure() {
  const ox = 148;
  const oy = 152;
  const sc = 28;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;
  const path = buildParabolaPath(toX, toY, 0.5, 0, 0, -2.8, 3.0);

  return (
    <svg
      viewBox="0 0 340 206"
      style={{ width: '100%', maxWidth: 340, height: 'auto' }}
      role="img"
      aria-label="Az y egyenlő fél x négyzet parabola és a P0(2; 2) pontjában húzott érintője"
    >
      <rect x={0} y={0} width={340} height={206} rx={10} fill="#f8fafc" stroke={GRID} />
      {[-2, -1, 1, 2, 3].map((gx) => (
        <line key={`gx${gx}`} x1={toX(gx)} y1={14} x2={toX(gx)} y2={192} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[-1, 1, 2, 3, 4].map((gy) => (
        <line key={`gy${gy}`} x1={42} y1={toY(gy)} x2={302} y2={toY(gy)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {arrowLine(36, oy, 310, oy, SLATE, 1.3)}
      {arrowLine(ox, 194, ox, 14, SLATE, 1.3)}
      <text x={314} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 6} y={22} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      {/* Érintő y = 2x - 2 */}
      <line x1={toX(0.3)} y1={toY(-1.4)} x2={toX(3.2)} y2={toY(4.4)} stroke={ROSE} strokeWidth={2.2} />

      <circle cx={toX(2)} cy={toY(2)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(2) + 8} y={toY(2) + 12} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        P₀(2; 2)
      </text>
      <text x={toX(-2.6)} y={toY(3.6)} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        y = ½x²
      </text>
    </svg>
  );
}

/** 5. Kvíz ábra: Parabolaívű híd 12 m fesztávolsággal és 9 m legnagyobb magassággal. */
export function QuizParabolicArchFigure() {
  const ox = 170;
  const oy = 172;
  const scX = 20;
  const scY = 14;
  const toX = (x: number) => ox + x * scX;
  const toY = (y: number) => oy - y * scY;
  const path = buildParabolaPath(toX, toY, -0.25, 0, 9, -6, 6);

  return (
    <svg
      viewBox="0 0 340 206"
      style={{ width: '100%', maxWidth: 340, height: 'auto' }}
      role="img"
      aria-label="Parabolaívű híd 12 méter fesztávolsággal és 9 méter legnagyobb magassággal, x egyenlő 2 méternél keresett magassággal"
    >
      <rect x={0} y={0} width={340} height={206} rx={10} fill="#f8fafc" stroke={GRID} />

      {/* Talaj / vízfelszín */}
      <line x1={26} y1={oy} x2={314} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      {/* Tengely */}
      <line x1={ox} y1={22} x2={ox} y2={182} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5,4" />

      {/* Parabolaív */}
      <path d={path} fill="none" stroke={PURPLE} strokeWidth={3} />

      {/* Magasság középen (9 m) */}
      <circle cx={toX(0)} cy={toY(9)} r={4} fill={PURPLE} />
      <text x={toX(0) + 8} y={toY(9) - 4} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        9 m
      </text>

      {/* Keresett magasság x = 2 m-nél */}
      <line x1={toX(2)} y1={oy} x2={toX(2)} y2={toY(8)} stroke={AMBER} strokeWidth={2.2} strokeDasharray="4,3" />
      {hungarianRightAngle(toX(2), oy, -1, 0, 0, -1, 9, AMBER)}
      <circle cx={toX(2)} cy={toY(8)} r={4} fill={AMBER} />
      <text x={toX(2) + 6} y={toY(4.5)} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        h = ?
      </text>
      <text x={toX(1)} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        2 m
      </text>

      {/* Fesztávolság 12 m */}
      <circle cx={toX(-6)} cy={oy} r={3.5} fill={SLATE} />
      <circle cx={toX(6)} cy={oy} r={3.5} fill={SLATE} />
      <text x={toX(-6)} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        −6 m
      </text>
      <text x={toX(6)} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        +6 m
      </text>
    </svg>
  );
}
