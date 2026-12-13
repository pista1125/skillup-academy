/** 12.4 Trigonometrikus függvények és egyenletek – emelt szintű kvíz SVG-ábrák (nem spoileresek, 0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const GRID = '#e2e8f0';

function samplePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    pts.push(`${toX(x).toFixed(1)},${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(' ');
}

/** 1. Emelt kvíz ábra: tg(2x) görbe képlet nélkül, aszimptoták −π/4, π/4, 3π/4. */
export function QuizTanAsymptotePrompt() {
  const ox = 152;
  const oy = 96;
  const pxPerPi = 170;
  const sy = 20;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;

  const eps = 0.14;
  const b1 = samplePath((x) => Math.tan(2 * x), -0.75 * Math.PI + eps, -0.25 * Math.PI - eps, 40, toX, toY);
  const b2 = samplePath((x) => Math.tan(2 * x), -0.25 * Math.PI + eps, 0.25 * Math.PI - eps, 40, toX, toY);
  const b3 = samplePath((x) => Math.tan(2 * x), 0.25 * Math.PI + eps, 0.75 * Math.PI - eps, 40, toX, toY);
  const asym = [-0.75 * Math.PI, -0.25 * Math.PI, 0.25 * Math.PI, 0.75 * Math.PI];

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="Összenyomott tangensfüggvény grafikonja aszimptotákkal −π/4 és π/4 helyeken">
      {asym.map((a, i) => (
        <line key={i} x1={toX(a)} y1={24} x2={toX(a)} y2={166} stroke={ROSE} strokeWidth={1.3} strokeDasharray="4 4" opacity={0.75} />
      ))}
      <line x1={22} y1={oy} x2={372} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`378,${oy} 369,${oy - 4} 369,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={172} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},18 ${ox - 4},27 ${ox + 4},27`} fill={SLATE} />

      <polyline points={b1} fill="none" stroke={PURPLE} strokeWidth={2.4} strokeLinecap="round" />
      <polyline points={b2} fill="none" stroke={PURPLE} strokeWidth={2.4} strokeLinecap="round" />
      <polyline points={b3} fill="none" stroke={PURPLE} strokeWidth={2.4} strokeLinecap="round" />

      <text x={toX(-0.25 * Math.PI)} y={oy + 16} textAnchor="middle" fontSize={9.5} fill={ROSE}>−π/4</text>
      <text x={toX(0.25 * Math.PI)} y={oy + 16} textAnchor="middle" fontSize={9.5} fill={ROSE}>π/4</text>
      <text x={toX(0.5 * Math.PI)} y={oy + 16} textAnchor="middle" fontSize={9.5} fill={SLATE}>π/2</text>
      <text x={toX(0.75 * Math.PI)} y={oy + 16} textAnchor="middle" fontSize={9.5} fill={ROSE}>3π/4</text>
    </svg>
  );
}

/** 2. Emelt kvíz ábra: 3·cos(2x) − 1 grafikonja [0; 2π]-n képlet nélkül. */
export function QuizTransformedWavePrompt() {
  const ox = 56;
  const oy = 76;
  const pxPerPi = 148;
  const sy = 21;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const pts = samplePath((x) => 3 * Math.cos(2 * x) - 1, 0, 2 * Math.PI, 120, toX, toY);

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="Transzformált hullámfüggvény grafikonja, maximuma 2, minimuma −4, két teljes hullám [0; 2π]-n">
      {[-4, -2, -1, 2].map((yi) => (
        <line key={yi} x1={48} y1={toY(yi)} x2={366} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={32} y1={oy} x2={372} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`378,${oy} 369,${oy - 4} 369,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={174} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},16 ${ox - 4},25 ${ox + 4},25`} fill={SLATE} />

      {[-4, -1, 2].map((yi) => (
        <text key={`y-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={SLATE}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}
      <text x={toX(0.5 * Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>π/2</text>
      <text x={toX(Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>π</text>
      <text x={toX(1.5 * Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>3π/2</text>
      <text x={toX(2 * Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>2π</text>

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={toX(0)} cy={toY(2)} r={3.8} fill={TEAL} />
      <circle cx={toX(Math.PI)} cy={toY(2)} r={3.8} fill={TEAL} />
      <circle cx={toX(0.5 * Math.PI)} cy={toY(-4)} r={3.8} fill={ROSE} />
    </svg>
  );
}

/** 3. Emelt kvíz ábra: Egységkörön kiemelt ív x ≥ −1/2 (zárt végpontok). */
export function QuizInequalityArcPrompt() {
  const cx = 200;
  const cy = 96;
  const r = 64;
  const xLine = cx - r * 0.5;
  const yOff = r * (Math.sqrt(3) / 2);
  // Jobb oldali nagy ív a (−1/2, −√3/2)-től az óramutatóval ellentétesen (−1/2, +√3/2)-ig
  const arcPath = `M ${xLine.toFixed(1)} ${(cy + yOff).toFixed(1)} A ${r} ${r} 0 1 0 ${xLine.toFixed(1)} ${(cy - yOff).toFixed(1)}`;

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="Egységkörön a −1/2 függőleges egyenestől jobbra eső zárt körív kiemelve">
      <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke={GRID} strokeWidth={2} />
      <line x1={cx - r - 28} y1={cy} x2={cx + r + 28} y2={cy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={cx} y1={cy + r + 22} x2={cx} y2={cy - r - 22} stroke={SLATE} strokeWidth={1.3} />
      <line x1={xLine} y1={cy - r - 14} x2={xLine} y2={cy + r + 14} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <text x={xLine - 6} y={cy + 14} textAnchor="end" fontSize={10.5} fontWeight={700} fill={ROSE}>−1/2</text>

      <path d={arcPath} fill="none" stroke={TEAL} strokeWidth={4.2} strokeLinecap="round" />
      <circle cx={xLine} cy={cy - yOff} r={4.5} fill={TEAL} />
      <circle cx={xLine} cy={cy + yOff} r={4.5} fill={TEAL} />
    </svg>
  );
}

/** 4. Emelt kvíz ábra: sin x és cos x metszéspontjai [0; 2π]-n. */
export function QuizSinCosIntersectionPrompt() {
  const ox = 56;
  const oy = 104;
  const pxPerPi = 148;
  const sy = 56;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const sinPts = samplePath(Math.sin, 0, 2 * Math.PI, 80, toX, toY);
  const cosPts = samplePath(Math.cos, 0, 2 * Math.PI, 80, toX, toY);

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="A sin x és a cos x függvények grafikonjainak két metszéspontja a [0; 2π] intervallumon">
      <line x1={32} y1={oy} x2={372} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`378,${oy} 369,${oy - 4} 369,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={174} x2={ox} y2={28} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},22 ${ox - 4},31 ${ox + 4},31`} fill={SLATE} />

      <text x={toX(Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>π</text>
      <text x={toX(2 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>2π</text>

      <polyline points={sinPts} fill="none" stroke={PURPLE} strokeWidth={2.3} />
      <polyline points={cosPts} fill="none" stroke={INDIGO} strokeWidth={2.3} strokeDasharray="5 3" />

      <circle cx={toX(0.25 * Math.PI)} cy={toY(Math.SQRT1_2)} r={4.5} fill={ROSE} />
      <circle cx={toX(1.25 * Math.PI)} cy={toY(-Math.SQRT1_2)} r={4.5} fill={ROSE} />
    </svg>
  );
}
