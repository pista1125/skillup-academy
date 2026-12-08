/** 10.2 A derivált és a deriválási szabályok – emelt szintű kvíz ábrái (nem árulják el a megoldást). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const GRID = '#e2e8f0';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';
const DARK_INDIGO = '#312e81';

function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.5) {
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

/** Magyar derékszög-jelölés (negyedkörív + benne pont). */
function rightAngleCorner(cx: number, cy: number, dx: -1 | 1, dy: -1 | 1, r = 11, color = SLATE) {
  const ax = cx + dx * r;
  const ay = cy;
  const bx = cx;
  const by = cy + dy * r;
  const sweep = dx * dy > 0 ? 1 : 0;
  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={cx + dx * r * 0.45} cy={cy + dy * r * 0.45} r={2.2} fill={color} />
    </g>
  );
}

// 1. Szelő meredeksége P(1; 2) és Q(4; 8) között
export function QuizSecantSlopeFigure() {
  const ox = 48;
  const oy = 178;
  const sx = 46;
  const sy = 16;
  const X = (x: number) => ox + x * sx;
  const Y = (y: number) => oy - y * sy;

  // Görbe, amely átmegy (1; 2)-n és (4; 8)-on: pl. y = 0.4x² + 1.6 (x=1 -> 2, x=4 -> 8)
  const pts = Array.from({ length: 44 }, (_, i) => {
    const x = 0.2 + i * 0.1;
    return `${X(x).toFixed(1)},${Y(0.4 * x * x + 1.6).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 320 205"
      role="img"
      aria-label="Görbe és szelője a P(1; 2) és Q(4; 8) pontokon át, ismeretlen meredekséggel"
      style={{ maxWidth: 320 }}
    >
      <rect x={4} y={4} width={312} height={197} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(24, oy, 294, oy, SLATE)}
      {arrowLine(ox, 192, ox, 18, SLATE)}
      <text x={299} y={oy + 4} fontSize={11} fontWeight={600} fill={SLATE}>
        x
      </text>
      <text x={ox - 13} y={24} fontSize={11} fontWeight={600} fill={SLATE}>
        y
      </text>

      {/* Görbe */}
      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.3} />

      {/* Szelő és meredekség-háromszög */}
      <line x1={X(0.4)} y1={Y(0.8)} x2={X(4.4)} y2={Y(8.8)} stroke={ROSE} strokeWidth={1.9} />
      <line x1={X(1)} y1={Y(2)} x2={X(4)} y2={Y(2)} stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={X(4)} y1={Y(2)} x2={X(4)} y2={Y(8)} stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 3" />
      {rightAngleCorner(X(4), Y(2), -1, -1, 11, AMBER)}

      <circle cx={X(1)} cy={Y(2)} r={4} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={X(4)} cy={Y(8)} r={4} fill={ROSE} stroke="#fff" strokeWidth={1.3} />

      <text x={X(1) - 6} y={Y(2) - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        P(1; 2)
      </text>
      <text x={X(4) + 7} y={Y(8) + 4} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        Q(4; 8)
      </text>
      <text x={X(2.1)} y={Y(5.6)} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        m = ?
      </text>
    </svg>
  );
}

// 2. Érintő leolvasása: P(2; 3) és A(0; -1) ponton átmenő érintő
export function QuizTangentReadFigure() {
  const ox = 72;
  const oy = 148;
  const sx = 46;
  const sy = 26;
  const X = (x: number) => ox + x * sx;
  const Y = (y: number) => oy - y * sy;

  // Görbe: y = -0.35(x - 2)² + 2(x - 2) + 3 -> x=2: y=3, y'=2
  const pts = Array.from({ length: 46 }, (_, i) => {
    const x = 0.1 + i * 0.1;
    const y = -0.35 * (x - 2) * (x - 2) + 2 * (x - 2) + 3;
    return `${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 320 205"
      role="img"
      aria-label="Görbe és a P(2; 3) pontban húzott érintője, amely átmegy az A(0; -1) ponton"
      style={{ maxWidth: 320 }}
    >
      <rect x={4} y={4} width={312} height={197} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(26, oy, 294, oy, SLATE)}
      {arrowLine(ox, 192, ox, 16, SLATE)}
      <text x={299} y={oy + 4} fontSize={11} fontWeight={600} fill={SLATE}>
        x
      </text>
      <text x={ox - 13} y={22} fontSize={11} fontWeight={600} fill={SLATE}>
        y
      </text>

      {/* Görbe */}
      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.4} />

      {/* Érintő: y = 2x - 1 */}
      <line x1={X(-0.35)} y1={Y(-1.7)} x2={X(2.9)} y2={Y(4.8)} stroke={ROSE} strokeWidth={2.1} />

      {/* Segéd-derékszögű háromszög */}
      <line x1={X(0)} y1={Y(-1)} x2={X(2)} y2={Y(-1)} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={X(2)} y1={Y(-1)} x2={X(2)} y2={Y(3)} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      {rightAngleCorner(X(2), Y(-1), -1, -1, 11, MUTED)}

      <circle cx={X(0)} cy={Y(-1)} r={3.8} fill={AMBER} stroke="#fff" strokeWidth={1.2} />
      <circle cx={X(2)} cy={Y(3)} r={4.3} fill={ROSE} stroke="#fff" strokeWidth={1.4} />

      <text x={X(0) - 8} y={Y(-1) + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        A(0; −1)
      </text>
      <text x={X(2) + 8} y={Y(3) - 6} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        P(2; 3)
      </text>
      <text x={X(1.3)} y={Y(3.6)} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        f′(2) = ?
      </text>
    </svg>
  );
}

// 3. Folytonos, de nem differenciálható pont azonosítása
export function QuizNonDiffGraphFigure() {
  const ox = 98;
  const oy = 152;
  const sx = 38;
  const sy = 26;
  const X = (x: number) => ox + x * sx;
  const Y = (y: number) => oy - y * sy;

  // Bal sima ív [-2, 1]: y = 0.5(x+1)² + 1 -> x=1-nél y=3
  const leftPts = Array.from({ length: 31 }, (_, i) => {
    const x = -2 + i * 0.1;
    const y = 0.5 * (x + 1) * (x + 1) + 1;
    return `${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
  }).join(' ');

  // Középső egyenes [1, 3): y = -x + 4 -> x=1-nél y=3, x=3-nál y=1 (töréspont x=1-nél!)
  // Jobb sima ív [3, 5]: y = 3.5 - 0.5(x - 4)² -> x=3-nál y=3 (szakadás!), x=4-nél y=3.5
  const rightPts = Array.from({ length: 21 }, (_, i) => {
    const x = 3 + i * 0.1;
    const y = 3.5 - 0.5 * (x - 4) * (x - 4);
    return `${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label="Függvénygrafikon négy megjelölt x értékkel: -1, 1, 3 és 4"
      style={{ maxWidth: 320 }}
    >
      <rect x={4} y={4} width={312} height={192} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(18, oy, 302, oy, SLATE)}
      {arrowLine(ox, 184, ox, 18, SLATE)}
      <text x={306} y={oy + 4} fontSize={11} fontWeight={600} fill={SLATE}>
        x
      </text>

      {/* Tengelyosztások */}
      {[-1, 1, 3, 4].map((v) => (
        <g key={v}>
          <line x1={X(v)} y1={oy - 4} x2={X(v)} y2={oy + 4} stroke={SLATE} strokeWidth={1.3} />
          <text x={X(v)} y={oy + 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
            {v < 0 ? `−${Math.abs(v)}` : v}
          </text>
        </g>
      ))}

      {/* Grafikon ágai */}
      <polyline points={leftPts} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      <line x1={X(1)} y1={Y(3)} x2={X(3)} y2={Y(1)} stroke={INDIGO} strokeWidth={2.4} />
      <polyline points={rightPts} fill="none" stroke={INDIGO} strokeWidth={2.4} />

      {/* Szakadás jelölése x = 3-nál */}
      <circle cx={X(3)} cy={Y(1)} r={4} fill="#ffffff" stroke={INDIGO} strokeWidth={2} />
      <circle cx={X(3)} cy={Y(3)} r={4} fill={INDIGO} />

      {/* Kiemelt pontok */}
      <circle cx={X(-1)} cy={Y(1)} r={3.5} fill={PURPLE} />
      <circle cx={X(1)} cy={Y(3)} r={4} fill={ROSE} />
      <circle cx={X(4)} cy={Y(3.5)} r={3.5} fill={EMERALD} />
    </svg>
  );
}

// 4. Út-idő grafikon érintővel: (2; 5) és (4; 11)
export function QuizVelocityGraphFigure() {
  const ox = 46;
  const oy = 176;
  const sx = 52;
  const sy = 12;
  const X = (t: number) => ox + t * sx;
  const Y = (s: number) => oy - s * sy;

  // s(t) = 0.75t² + 2 -> t=2: s=5, v=s'(2)=3
  const pts = Array.from({ length: 42 }, (_, i) => {
    const t = i * 0.1;
    return `${X(t).toFixed(1)},${Y(0.75 * t * t + 2).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 320 205"
      role="img"
      aria-label="Út-idő grafikon a t = 2 pontban húzott érintővel, amely átmegy a (2; 5) és a (4; 11) ponton"
      style={{ maxWidth: 320 }}
    >
      <rect x={4} y={4} width={312} height={197} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(24, oy, 294, oy, SLATE)}
      {arrowLine(ox, 192, ox, 16, SLATE)}
      <text x={299} y={oy + 4} fontSize={11} fontWeight={600} fill={SLATE}>
        t (s)
      </text>
      <text x={ox - 34} y={24} fontSize={10.5} fontWeight={600} fill={SLATE}>
        s (m)
      </text>

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      {/* Érintő: s = 3t - 1 */}
      <line x1={X(0.5)} y1={Y(0.5)} x2={X(4.3)} y2={Y(11.9)} stroke={EMERALD} strokeWidth={2} />

      <line x1={X(2)} y1={Y(5)} x2={X(4)} y2={Y(5)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={X(4)} y1={Y(5)} x2={X(4)} y2={Y(11)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="4 3" />
      {rightAngleCorner(X(4), Y(5), -1, -1, 11, AMBER)}

      <circle cx={X(2)} cy={Y(5)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={X(4)} cy={Y(11)} r={3.8} fill={EMERALD} stroke="#fff" strokeWidth={1.2} />

      <text x={X(2) - 8} y={Y(5) - 6} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        (2; 5)
      </text>
      <text x={X(4) + 6} y={Y(11) + 4} fontSize={10.5} fontWeight={700} fill={EMERALD}>
        (4; 11)
      </text>
      <text x={X(1.1)} y={Y(10.2)} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        v(2) = ?
      </text>
    </svg>
  );
}

// 5. Külső pontból húzott érintők az y = x² parabolához A(0; -4)-ből
export function QuizExternalTangentFigure() {
  const ox = 160;
  const oy = 128;
  const sx = 42;
  const sy = 15;
  const X = (x: number) => ox + x * sx;
  const Y = (y: number) => oy - y * sy;

  const paraPts = Array.from({ length: 57 }, (_, i) => {
    const x = -2.8 + i * 0.1;
    return `${X(x).toFixed(1)},${Y(x * x).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 320 205"
      role="img"
      aria-label="Az y = x² parabola és az A(0; -4) külső pontból húzott két érintő ismeretlen érintési pontokkal"
      style={{ maxWidth: 320 }}
    >
      <rect x={4} y={4} width={312} height={197} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(24, oy, 296, oy, SLATE)}
      {arrowLine(ox, 196, ox, 14, SLATE)}
      <text x={300} y={oy + 4} fontSize={11} fontWeight={600} fill={SLATE}>
        x
      </text>
      <text x={ox - 13} y={20} fontSize={11} fontWeight={600} fill={SLATE}>
        y
      </text>

      <polyline points={paraPts} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      <text x={X(2.55)} y={Y(6.6)} fontSize={11} fontWeight={700} fill={INDIGO}>
        y = x²
      </text>

      {/* Két szaggatott érintő */}
      <line x1={X(-2.5)} y1={Y(6)} x2={X(0.35)} y2={Y(-5.4)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <line x1={X(-0.35)} y1={Y(-5.4)} x2={X(2.5)} y2={Y(6)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />

      <circle cx={X(-2)} cy={Y(4)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={X(2)} cy={Y(4)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={X(0)} cy={Y(-4)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.4} />

      <text x={X(-2) - 8} y={Y(4) + 3} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        T₁(−x₀; ?)
      </text>
      <text x={X(2) + 8} y={Y(4) + 3} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        T₂(x₀; ?)
      </text>
      <text x={X(0) + 9} y={Y(-4) + 4} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        A(0; −4)
      </text>
    </svg>
  );
}
