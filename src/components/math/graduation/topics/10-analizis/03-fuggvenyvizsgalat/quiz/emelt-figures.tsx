/** 10.3 Függvényvizsgálat és szélsőérték-feladatok – emelt kvíz ábrák (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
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

/** Magyar derékszög-jelölés (negyedkörív + benne pont). */
function rightAngleMark(cx: number, cy: number, dx: 1 | -1, dy: 1 | -1, r = 12, color = SLATE) {
  const x1 = cx + dx * r;
  const y1 = cy;
  const x2 = cx;
  const y2 = cy + dy * r;
  const sweep = dx * dy > 0 ? 1 : 0;
  return (
    <g>
      <path d={`M ${x1} ${y1} A ${r} ${r} 0 0 ${sweep} ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={1.3} />
      <circle cx={cx + dx * r * 0.42} cy={cy + dy * r * 0.42} r={2.2} fill={color} />
    </g>
  );
}

function buildCurvePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  steps = 70,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(' ');
}

// 1. Az f′(x) derivált grafikonja (zérushelyek: -2 és 3)
export function QuizDerivSignFigure() {
  const df = (x: number) => 0.4 * (x + 2) * (x - 3);
  const toX = (x: number) => 165 + x * 44;
  const toY = (y: number) => 104 - y * 24;
  const curve = buildCurvePath(df, -3.2, 4.2, toX, toY, 70);

  return (
    <svg
      viewBox="0 0 380 190"
      role="img"
      aria-label="Egy f′(x) deriváltfüggvény grafikonja, amely az x-tengelyt x = −2 és x = 3 helyeken metszi"
      style={{ maxWidth: 380 }}
    >
      <rect x={6} y={6} width={368} height={178} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(24, toY(0), 356, toY(0), MUTED)}
      {arrowLine(toX(0), 174, toX(0), 18, MUTED)}
      <text x={360} y={toY(0) + 4} fontSize={11} fill={MUTED}>x</text>
      <text x={toX(0) + 7} y={26} fontSize={11.5} fontWeight={700} fill={INDIGO}>y = f′(x)</text>

      <path d={curve} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      <circle cx={toX(-2)} cy={toY(0)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.4} />
      <circle cx={toX(3)} cy={toY(0)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.4} />
      <text x={toX(-2) - 4} y={toY(0) + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>−2</text>
      <text x={toX(3) + 4} y={toY(0) + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>3</text>
    </svg>
  );
}

// 2. Harmadfokú görbe A, B, C, D jelölt pontokkal (inflexió / konvexitás felismerése)
export function QuizInflectionGraphFigure() {
  const f = (x: number) => x * x * x - 3 * x;
  const toX = (x: number) => 185 + x * 64;
  const toY = (y: number) => 98 - y * 22;
  const curve = buildCurvePath(f, -2.0, 2.0, toX, toY, 80);

  const pts = [
    { label: 'A', x: -1, y: f(-1), dx: -12, dy: -10 },
    { label: 'B', x: 0, y: f(0), dx: 12, dy: -8 },
    { label: 'C', x: 1, y: f(1), dx: 12, dy: 14 },
    { label: 'D', x: 1.75, y: f(1.75), dx: -14, dy: -6 },
  ];

  return (
    <svg
      viewBox="0 0 380 190"
      role="img"
      aria-label="Egy harmadfokú függvény grafikonja négy megjelölt ponttal: A, B, C és D"
      style={{ maxWidth: 380 }}
    >
      <rect x={6} y={6} width={368} height={178} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(24, toY(0), 356, toY(0), MUTED)}
      {arrowLine(toX(0), 174, toX(0), 18, MUTED)}
      <text x={360} y={toY(0) + 4} fontSize={11} fill={MUTED}>x</text>
      <text x={toX(0) + 7} y={26} fontSize={11} fill={MUTED}>y</text>

      <path d={curve} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />

      {pts.map((p) => (
        <g key={p.label}>
          <circle cx={toX(p.x)} cy={toY(p.y)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
          <text x={toX(p.x) + p.dx} y={toY(p.y) + p.dy} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

// 3. Zárt [-1; 4] intervallumon felvett görbe A, B, C, D pontokkal
export function QuizClosedIntervalFigure() {
  // f(x) = 0.5x³ - 1.5x² + 2 a [-1; 3.5] intervallumon (skálázva)
  const f = (x: number) => 0.45 * x * x * x - 1.35 * x * x + 1.8;
  const toX = (x: number) => 122 + x * 56;
  const toY = (y: number) => 122 - y * 16;
  const curve = buildCurvePath(f, -1, 3.6, toX, toY, 80);

  return (
    <svg
      viewBox="0 0 380 190"
      role="img"
      aria-label="Függvénygrafikon zárt intervallumon négy megjelölt ponttal: A bal végpont, B belső lokális maximum, C belső lokális minimum és D jobb végpont"
      style={{ maxWidth: 380 }}
    >
      <rect x={6} y={6} width={368} height={178} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      {arrowLine(24, toY(0), 356, toY(0), MUTED)}
      {arrowLine(toX(0), 174, toX(0), 18, MUTED)}
      <text x={360} y={toY(0) + 4} fontSize={11} fill={MUTED}>x</text>
      <text x={toX(0) + 7} y={26} fontSize={11} fill={MUTED}>y</text>

      <path d={curve} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      <circle cx={toX(-1)} cy={toY(f(-1))} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.4} />
      <text x={toX(-1) - 10} y={toY(f(-1)) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>A</text>

      <circle cx={toX(0)} cy={toY(f(0))} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.4} />
      <text x={toX(0) + 11} y={toY(f(0)) - 6} fontSize={12} fontWeight={700} fill={SLATE}>B</text>

      <circle cx={toX(2)} cy={toY(f(2))} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.4} />
      <text x={toX(2)} y={toY(f(2)) + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>

      <circle cx={toX(3.6)} cy={toY(f(3.6))} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.4} />
      <text x={toX(3.6) + 10} y={toY(f(3.6)) + 4} fontSize={12} fontWeight={700} fill={SLATE}>D</text>
    </svg>
  );
}

// 4. Fal melletti kerítés vázlata (magyar derékszöggel, ismeretlen x = ?)
export function QuizFenceDiagramFigure() {
  return (
    <svg
      viewBox="0 0 360 175"
      role="img"
      aria-label="Fal melletti téglalap alakú kerítés vázlata x és y oldalakkal, magyar derékszög-jelöléssel"
      style={{ maxWidth: 360 }}
    >
      <rect x={6} y={6} width={348} height={163} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Fal */}
      <rect x={44} y={24} width={272} height={16} fill="#cbd5e1" stroke={SLATE} strokeWidth={1.4} />
      {[56, 78, 100, 122, 144, 166, 188, 210, 232, 254, 276, 298].map((hx) => (
        <line key={hx} x1={hx} y1={40} x2={hx + 9} y2={24} stroke={SLATE} strokeWidth={1} />
      ))}
      <text x={180} y={19} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>Meglévő fal</text>

      {/* Kerített téglalap */}
      <rect x={82} y={40} width={196} height={96} fill={EMERALD_BG} fillOpacity={0.65} />
      <polyline points="82,40 82,136 278,136 278,40" fill="none" stroke={EMERALD} strokeWidth={3} />

      {/* Magyar derékszög-jelölések */}
      {rightAngleMark(82, 40, 1, 1, 12, SLATE)}
      {rightAngleMark(278, 40, -1, 1, 12, SLATE)}
      {rightAngleMark(82, 136, 1, -1, 12, DARK_EMERALD)}

      <text x={66} y={92} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>x = ?</text>
      <text x={294} y={92} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>x</text>
      <text x={180} y={155} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>y</text>
      <text x={180} y={92} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>T → max</text>
    </svg>
  );
}

// 5. Kiterített kartonlap kivágott x × x sarkokkal (magyar derékszöggel, ismeretlen x = ?)
export function QuizOpenBoxDiagramFigure() {
  return (
    <svg
      viewBox="0 0 340 190"
      role="img"
      aria-label="Négyzet alakú kartonlap sarkainál kivágott x oldalú négyzetekkel és magyar derékszög-jelöléssel"
      style={{ maxWidth: 340 }}
    >
      <rect x={6} y={6} width={328} height={178} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <rect x={95} y={24} width={150} height={134} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <rect x={95} y={24} width={28} height={28} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <rect x={217} y={24} width={28} height={28} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <rect x={95} y={130} width={28} height={28} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <rect x={217} y={130} width={28} height={28} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />

      <rect x={123} y={52} width={94} height={78} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Magyar derékszög-jelölések */}
      {rightAngleMark(123, 52, 1, 1, 11, PURPLE)}
      {rightAngleMark(95, 158, 1, -1, 11, SLATE)}

      <text x={109} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>x</text>
      <text x={231} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>x</text>
      <text x={170} y={95} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>alaplap</text>
      <text x={170} y={174} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>18 cm (x = ?)</text>
      <text x={72} y={95} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>18 cm</text>
    </svg>
  );
}
