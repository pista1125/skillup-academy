/** 10.4 Integrálszámítás – megoldást nem eláruló kvízábrák (emelt szint). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';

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

function samplePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  steps = 48,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function areaPath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  steps = 40,
): string {
  const y0 = toY(0).toFixed(1);
  const parts = [`M ${toX(xMin).toFixed(1)} ${y0}`];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    parts.push(`L ${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`);
  }
  parts.push(`L ${toX(xMax).toFixed(1)} ${y0} Z`);
  return parts.join(' ');
}

// 1. Előjeles terület adott T₁ = 7 (fölött) és T₂ = 4 (alatt) értékekkel
export function QuizSignedAreaFigure() {
  const ox = 42;
  const oy = 96;
  const sx = 82;
  const sy = 50;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const fn = (x: number) => Math.sin((Math.PI / 2) * x);

  return (
    <svg
      viewBox="0 0 380 185"
      role="img"
      aria-label="Görbe az x-tengely fölött T₁ = 7, alatta T₂ = 4 területtel az [a; b] intervallumon"
      style={{ maxWidth: 380 }}
    >
      <rect x={6} y={6} width={368} height={173} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <path d={areaPath(fn, 0, 2, toX, toY)} fill={EMERALD_BG} />
      <path d={areaPath(fn, 2, 3.6, toX, toY)} fill={ROSE_BG} />
      <path d={samplePath(fn, -0.15, 3.85, toX, toY)} fill="none" stroke={PURPLE} strokeWidth={2.4} />
      {arrowLine(24, oy, 358, oy, SLATE, 1.5)}
      {arrowLine(ox, 166, ox, 24, SLATE, 1.5)}
      <text x={362} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={30} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={toX(1)} y={oy - 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        T₁ = 7
      </text>
      <text x={toX(2.85)} y={oy + 28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        T₂ = 4
      </text>
      <circle cx={toX(0)} cy={oy} r={3} fill={SLATE} />
      <circle cx={toX(2)} cy={oy} r={3} fill={AMBER} />
      <circle cx={toX(3.6)} cy={oy} r={3} fill={SLATE} />
      <text x={toX(0) - 8} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        a
      </text>
      <text x={toX(2)} y={oy - 7} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        c
      </text>
      <text x={toX(3.6)} y={oy - 7} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        b
      </text>
    </svg>
  );
}

// 2. Két görbe közötti terület: g(x) = 2x és f(x) = x² (T = ?)
export function QuizBetweenCurvesFigure() {
  const ox = 64;
  const oy = 156;
  const sx = 96;
  const sy = 28;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const upper = (x: number) => 2 * x;
  const lower = (x: number) => x * x;

  const steps = 36;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (2 * i) / steps;
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(upper(x)).toFixed(1)}`);
  }
  for (let i = steps; i >= 0; i--) {
    const x = (2 * i) / steps;
    pts.push(`L ${toX(x).toFixed(1)} ${toY(lower(x)).toFixed(1)}`);
  }
  pts.push('Z');

  return (
    <svg
      viewBox="0 0 360 190"
      role="img"
      aria-label="A g(x) = 2x egyenes és az f(x) = x² parabola által közrezárt tartomány, T = ?"
      style={{ maxWidth: 360 }}
    >
      <rect x={6} y={6} width={348} height={178} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <path d={pts.join(' ')} fill={LILAC} />
      {arrowLine(32, oy, 326, oy, SLATE, 1.5)}
      {arrowLine(ox, 174, ox, 22, SLATE, 1.5)}
      <path d={samplePath(upper, -0.25, 2.35, toX, toY, 20)} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <path d={samplePath(lower, -0.4, 2.2, toX, toY, 45)} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <line x1={toX(2)} y1={oy} x2={toX(2)} y2={toY(4)} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
      <circle cx={toX(0)} cy={toY(0)} r={3.5} fill={ROSE} />
      <circle cx={toX(2)} cy={toY(4)} r={3.5} fill={ROSE} />
      <text x={toX(2)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        2
      </text>
      <text x={toX(0) - 8} y={oy + 14} textAnchor="middle" fontSize={11} fill={SLATE}>
        0
      </text>
      <text x={toX(1.08)} y={toY(1.55)} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        T = ?
      </text>
      <text x={toX(1.15)} y={toY(2.95)} fontSize={11} fontWeight={700} fill={INDIGO}>
        y = 2x
      </text>
      <text x={toX(1.62)} y={toY(1.4)} fontSize={11} fontWeight={700} fill={PURPLE}>
        y = x²
      </text>
    </svg>
  );
}

// 3. Előjelváltó függvény f(x) = 2x − 4 a [0; 3]-on (T = ?)
export function QuizSignChangeFigure() {
  const ox = 64;
  const oy = 84;
  const sx = 82;
  const sy = 18;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const fn = (x: number) => 2 * x - 4;

  return (
    <svg
      viewBox="0 0 360 185"
      role="img"
      aria-label="Az f(x) = 2x − 4 függvény és az x-tengely közötti tartomány a [0; 3] intervallumon, T = ?"
      style={{ maxWidth: 360 }}
    >
      <rect x={6} y={6} width={348} height={173} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <path d={areaPath(fn, 0, 2, toX, toY, 10)} fill={ROSE_BG} />
      <path d={areaPath(fn, 2, 3, toX, toY, 10)} fill={EMERALD_BG} />
      <line x1={toX(3)} y1={oy} x2={toX(3)} y2={toY(2)} stroke={EMERALD} strokeWidth={1.3} strokeDasharray="3 3" />
      <path d={samplePath(fn, -0.2, 3.25, toX, toY, 16)} fill="none" stroke={PURPLE} strokeWidth={2.3} />
      {arrowLine(32, oy, 336, oy, SLATE, 1.5)}
      {arrowLine(ox, 170, ox, 22, SLATE, 1.5)}
      <circle cx={toX(2)} cy={oy} r={3.8} fill={AMBER} />
      <text x={toX(2)} y={oy - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        2
      </text>
      <text x={toX(3)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        3
      </text>
      <text x={ox - 10} y={toY(-4) + 4} textAnchor="end" fontSize={10.5} fill={SLATE}>
        −4
      </text>
      <text x={toX(0.75)} y={oy + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        ?
      </text>
      <text x={toX(2.65)} y={oy - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        ?
      </text>
      <text x={toX(2.4)} y={38} fontSize={11} fontWeight={700} fill={PURPLE}>
        f(x) = 2x − 4
      </text>
    </svg>
  );
}

// 4. Páratlan függvény szimmetrikus [-4; 4] intervallumon
export function QuizSymmetryFigure() {
  const ox = 180;
  const oy = 96;
  const sx = 34;
  const sy = 14;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const fn = (x: number) => 0.08 * x * x * x;

  return (
    <svg
      viewBox="0 0 360 185"
      role="img"
      aria-label="Origóra szimmetrikus (páratlan) függvény a [−4; 4] intervallumon"
      style={{ maxWidth: 360 }}
    >
      <rect x={6} y={6} width={348} height={173} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <path d={areaPath(fn, -4, 0, toX, toY, 24)} fill={ROSE_BG} />
      <path d={areaPath(fn, 0, 4, toX, toY, 24)} fill={EMERALD_BG} />
      <path d={samplePath(fn, -4.15, 4.15, toX, toY, 50)} fill="none" stroke={PURPLE} strokeWidth={2.3} />
      {arrowLine(24, oy, 338, oy, SLATE, 1.5)}
      {arrowLine(ox, 170, ox, 22, SLATE, 1.5)}
      <text x={toX(-4)} y={oy - 7} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        −4
      </text>
      <text x={toX(4)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        4
      </text>
      <text x={toX(-2.6)} y={oy + 26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        ?
      </text>
      <text x={toX(2.6)} y={oy - 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        ?
      </text>
      <text x={286} y={34} fontSize={11} fontWeight={700} fill={PURPLE}>
        f(−x) = −f(x)
      </text>
    </svg>
  );
}

// 5. Sebesség–idő grafikon v(t) = 4 − t a [0; 6] intervallumon
export function QuizVelocityFigure() {
  const ox = 54;
  const oy = 112;
  const sx = 46;
  const sy = 18;
  const toX = (t: number) => ox + t * sx;
  const toY = (v: number) => oy - v * sy;
  const fn = (t: number) => 4 - t;

  return (
    <svg
      viewBox="0 0 360 185"
      role="img"
      aria-label="Sebesség–idő grafikon: v(t) = 4 − t a [0; 6] időintervallumon"
      style={{ maxWidth: 360 }}
    >
      <rect x={6} y={6} width={348} height={173} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <path d={areaPath(fn, 0, 4, toX, toY, 10)} fill={EMERALD_BG} />
      <path d={areaPath(fn, 4, 6, toX, toY, 10)} fill={ROSE_BG} />
      <line x1={toX(6)} y1={oy} x2={toX(6)} y2={toY(-2)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <path d={samplePath(fn, 0, 6.2, toX, toY, 16)} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      {arrowLine(32, oy, 344, oy, SLATE, 1.5)}
      {arrowLine(ox, 168, ox, 22, SLATE, 1.5)}
      <text x={346} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        t
      </text>
      <text x={ox + 7} y={28} fontSize={11} fontWeight={700} fill={SLATE}>
        v(t)
      </text>
      <circle cx={toX(4)} cy={oy} r={3.6} fill={AMBER} />
      <text x={toX(4)} y={oy - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        4
      </text>
      <text x={toX(6)} y={oy - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        6
      </text>
      <text x={ox - 10} y={toY(4) + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>
        4
      </text>
      <text x={toX(1.4)} y={oy - 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        s₁ = ?
      </text>
      <text x={toX(5.2)} y={oy + 22} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        s₂ = ?
      </text>
      <text x={toX(2.4)} y={toY(3.3)} fontSize={11} fontWeight={700} fill={INDIGO}>
        v(t) = 4 − t
      </text>
    </svg>
  );
}
