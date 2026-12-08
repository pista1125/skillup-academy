/** 8.5 Összetett és inverz függvény – emelt szintű kvíz ábrák (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';

function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 6.5;
  const hy = y2 - uy * 6.5;
  const px = -uy * 3.5;
  const py = ux * 3.5;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/** Magyar derékszög-jelölés (negyedkörív + benne pont) a 45°-os y = x tengelynél. */
function diagonalRightAngle(fx: number, fy: number, r = 12, color = SLATE) {
  const s = r * Math.SQRT1_2;
  const ax = fx + s;
  const ay = fy - s;
  const bx = fx + s;
  const by = fy + s;
  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={fx + r * 0.56} cy={fy} r={2.2} fill={color} />
    </g>
  );
}

// 1. Tükrözés az y = x egyenesre: P(-1; 3) -> P'(?)
export function QuizReflectionFigure() {
  const ox = 130;
  const oy = 148;
  const u = 32;
  const px = (x: number) => ox + x * u;
  const py = (y: number) => oy - y * u;

  return (
    <svg
      viewBox="0 0 340 220"
      role="img"
      aria-label="A P(−1; 3) pont tükrözése az y = x egyenesre, a tükörkép koordinátái ismeretlenek"
      style={{ maxWidth: 340 }}
    >
      <rect x={6} y={6} width={328} height={208} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {[-2, -1, 1, 2, 3, 4].map((i) => (
        <line key={`qx-${i}`} x1={px(i)} y1={18} x2={px(i)} y2={200} stroke={GRID} strokeWidth={0.8} />
      ))}
      {[-1, 1, 2, 3].map((i) => (
        <line key={`qy-${i}`} x1={48} y1={py(i)} x2={290} y2={py(i)} stroke={GRID} strokeWidth={0.8} />
      ))}

      {arrowLine(44, oy, 296, oy, SLATE)}
      {arrowLine(ox, 202, ox, 16, SLATE)}
      <text x={292} y={oy + 14} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* y = x */}
      <line x1={px(-1.5)} y1={py(-1.5)} x2={px(3.8)} y2={py(3.8)} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="6 4" />
      <text x={px(3.55)} y={py(3.75)} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        y = x
      </text>

      {/* Összekötő szakasz (-1; 3) -> (3; -1), felezőpont (1; 1) */}
      <line x1={px(-1)} y1={py(3)} x2={px(3)} y2={py(-1)} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      {diagonalRightAngle(px(1), py(1), 12, ROSE)}

      <circle cx={px(-1)} cy={py(3)} r={4.8} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={px(-1) + 9} y={py(3) - 4} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P(−1; 3) ∈ f
      </text>

      <circle cx={px(3)} cy={py(-1)} r={5.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={px(3) + 10} y={py(-1) + 4} fontSize={12} fontWeight={800} fill={DARK_ROSE}>
        P′(?; ?) ∈ f⁻¹
      </text>
    </svg>
  );
}

// 2. Harmadfokú görbe: szűkítés monoton ágra
export function QuizHorizontalTestFigure() {
  const ox = 165;
  const oy = 112;
  const ux = 48;
  const uy = 26;
  const px = (x: number) => ox + x * ux;
  const py = (y: number) => oy - y * uy;

  const pts: string[] = [];
  for (let x = -2.15; x <= 2.15; x += 0.05) {
    const y = x * x * x - 3 * x;
    if (y >= -3.6 && y <= 3.6) pts.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 330 220"
      role="img"
      aria-label="Harmadfokú függvény grafikonja lokális maximummal x = −1 helyen és lokális minimummal x = 1 helyen"
      style={{ maxWidth: 330 }}
    >
      <rect x={6} y={6} width={318} height={208} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {[-2, -1, 1, 2].map((i) => (
        <g key={`hx-${i}`}>
          <line x1={px(i)} y1={18} x2={px(i)} y2={202} stroke={GRID} strokeWidth={0.8} />
          <text x={px(i)} y={oy + 14} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {i}
          </text>
        </g>
      ))}
      {[-2, 2].map((i) => (
        <g key={`hy-${i}`}>
          <line x1={26} y1={py(i)} x2={304} y2={py(i)} stroke={GRID} strokeWidth={0.8} />
          <text x={ox - 9} y={py(i) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
            {i}
          </text>
        </g>
      ))}

      {arrowLine(24, oy, 308, oy, SLATE)}
      {arrowLine(ox, 204, ox, 16, SLATE)}
      <text x={302} y={oy + 14} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      <polyline points={pts.join(' ')} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <circle cx={px(-1)} cy={py(2)} r={4} fill={AMBER} stroke="#ffffff" strokeWidth={1.4} />
      <text x={px(-1) - 6} y={py(2) - 8} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
        (−1; 2)
      </text>
      <circle cx={px(1)} cy={py(-2)} r={4} fill={AMBER} stroke="#ffffff" strokeWidth={1.4} />
      <text x={px(1) + 7} y={py(-2) + 14} fontSize={10.5} fontWeight={700} fill={SLATE}>
        (1; −2)
      </text>
    </svg>
  );
}

// 3. Lineáris függvény f(x) = 2x + 4 grafikonja (inverz érték leolvasása)
export function QuizLinearInverseFigure() {
  const ox = 160;
  const oy = 148;
  const u = 28;
  const px = (x: number) => ox + x * u;
  const py = (y: number) => oy - y * u;

  return (
    <svg
      viewBox="0 0 320 216"
      role="img"
      aria-label="Egyenes grafikonja a (−2; 0) és (0; 4) pontokon keresztül"
      style={{ maxWidth: 320 }}
    >
      <rect x={6} y={6} width={308} height={204} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {[-3, -2, -1, 1, 2, 3].map((i) => (
        <g key={`lx-${i}`}>
          <line x1={px(i)} y1={18} x2={px(i)} y2={198} stroke={GRID} strokeWidth={0.8} />
          <text x={px(i)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
            {i}
          </text>
        </g>
      ))}
      {[-1, 1, 2, 3, 4].map((i) => (
        <g key={`ly-${i}`}>
          <line x1={38} y1={py(i)} x2={284} y2={py(i)} stroke={GRID} strokeWidth={0.8} />
          <text x={ox - 9} y={py(i) + 4} textAnchor="end" fontSize={10} fill={MUTED}>
            {i}
          </text>
        </g>
      ))}

      {arrowLine(36, oy, 290, oy, SLATE)}
      {arrowLine(ox, 200, ox, 16, SLATE)}
      <text x={286} y={oy + 14} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* f(x) = 2x + 4 */}
      <line x1={px(-2.8)} y1={py(-1.6)} x2={px(0.35)} y2={py(4.7)} stroke={PURPLE} strokeWidth={2.5} />
      <circle cx={px(-2)} cy={py(0)} r={4} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={px(0)} cy={py(4)} r={4} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={px(-2.2)} y={py(0) - 9} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        (−2; 0)
      </text>
      <text x={px(0) + 8} y={py(4) + 4} fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        (0; 4)
      </text>
      <text x={px(-1.4)} y={py(3.2)} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        f
      </text>
    </svg>
  );
}

// 4. Eltolt parabola csúcsponttal (2; -3)
export function QuizParabolaVertexFigure() {
  const ox = 110;
  const oy = 110;
  const u = 26;
  const px = (x: number) => ox + x * u;
  const py = (y: number) => oy - y * u;

  const pts: string[] = [];
  for (let x = -0.6; x <= 4.6; x += 0.08) {
    const y = (x - 2) * (x - 2) - 3;
    if (y <= 3.5) pts.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 320 216"
      role="img"
      aria-label="Felfelé nyíló parabola, amelynek csúcspontja a (2; −3) pontban van"
      style={{ maxWidth: 320 }}
    >
      <rect x={6} y={6} width={308} height={204} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {[-1, 1, 2, 3, 4, 5].map((i) => (
        <line key={`px-${i}`} x1={px(i)} y1={18} x2={px(i)} y2={198} stroke={GRID} strokeWidth={0.8} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((i) => (
        <line key={`py-${i}`} x1={38} y1={py(i)} x2={284} y2={py(i)} stroke={GRID} strokeWidth={0.8} />
      ))}

      {arrowLine(36, oy, 290, oy, SLATE)}
      {arrowLine(ox, 200, ox, 16, SLATE)}
      <text x={286} y={oy + 14} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Szimmetriatengely x = 2 */}
      <line x1={px(2)} y1={22} x2={px(2)} y2={196} stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 3" />
      <text x={px(2) + 5} y={34} fontSize={10.5} fontWeight={700} fill={MUTED}>
        x = 2
      </text>

      <polyline points={pts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <circle cx={px(2)} cy={py(-3)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={px(2) + 8} y={py(-3) + 4} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        Csúcs: (2; −3)
      </text>
    </svg>
  );
}

// 5. Szigorúan csökkenő, y = x-re szimmetrikus görbe: f(x) = 4/x (x > 0)
export function QuizSymmetricCurveFigure() {
  const ox = 56;
  const oy = 186;
  const u = 34;
  const px = (x: number) => ox + x * u;
  const py = (y: number) => oy - y * u;

  const pts: string[] = [];
  for (let x = 0.85; x <= 5.2; x += 0.08) {
    const y = 4 / x;
    if (y <= 4.7) pts.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 320 216"
      role="img"
      aria-label="Az f(x) = 4/x (x > 0) hiperbolaág és az y = x egyenes a (2; 2) közös ponttal"
      style={{ maxWidth: 320 }}
    >
      <rect x={6} y={6} width={308} height={204} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {[1, 2, 3, 4, 5].map((i) => (
        <g key={`sx-${i}`}>
          <line x1={px(i)} y1={18} x2={px(i)} y2={192} stroke={GRID} strokeWidth={0.8} />
          <text x={px(i)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
            {i}
          </text>
        </g>
      ))}
      {[1, 2, 3, 4].map((i) => (
        <g key={`sy-${i}`}>
          <line x1={48} y1={py(i)} x2={278} y2={py(i)} stroke={GRID} strokeWidth={0.8} />
          <text x={ox - 9} y={py(i) + 4} textAnchor="end" fontSize={10} fill={MUTED}>
            {i}
          </text>
        </g>
      ))}

      {arrowLine(44, oy, 286, oy, SLATE)}
      {arrowLine(ox, 198, ox, 16, SLATE)}
      <text x={282} y={oy + 14} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* y = x */}
      <line x1={px(0)} y1={py(0)} x2={px(4.7)} y2={py(4.7)} stroke={MUTED} strokeWidth={1.5} strokeDasharray="6 4" />
      <text x={px(4.35)} y={py(4.6)} fontSize={11} fontWeight={700} fill={MUTED}>
        y = x
      </text>

      {/* f(x) = 4/x */}
      <polyline points={pts.join(' ')} fill="none" stroke={EMERALD} strokeWidth={2.6} />
      <text x={px(3.5)} y={py(1.5)} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        f(x) = 4/x
      </text>

      {/* (2; 2) pont */}
      <circle cx={px(2)} cy={py(2)} r={4.5} fill={AMBER} stroke="#ffffff" strokeWidth={1.4} />
      <text x={px(2) + 8} y={py(2) - 6} fontSize={11} fontWeight={700} fill={SLATE}>
        (2; 2)
      </text>
    </svg>
  );
}
