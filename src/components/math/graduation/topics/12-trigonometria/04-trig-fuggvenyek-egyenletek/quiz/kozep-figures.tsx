/** 12.4 Trigonometrikus függvények és egyenletek – középszintű kvíz SVG-ábrák (nem spoileresek, 0 nyers ^ és _). */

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

/** 1. Kvíz ábra: cos x görbe [0; 2π]-n képlet nélkül. */
export function QuizSinCosIdentifyPrompt() {
  const ox = 56;
  const oy = 104;
  const pxPerPi = 148;
  const sy = 56;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const pts = samplePath(Math.cos, 0, 2 * Math.PI, 80, toX, toY);

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="Trigonometrikus függvény grafikonja a [0; 2π] intervallumon, (0; 1) pontból indulva">
      {[0.5, 1, 1.5, 2].map((k) => (
        <line key={k} x1={toX(k * Math.PI)} y1={32} x2={toX(k * Math.PI)} y2={170} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={32} y1={oy} x2={372} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`378,${oy} 369,${oy - 4} 369,${oy + 4}`} fill={SLATE} />
      <text x={384} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={174} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},24 ${ox - 4},33 ${ox + 4},33`} fill={SLATE} />
      <text x={ox - 12} y={34} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      <text x={ox - 8} y={toY(1) + 4} textAnchor="end" fontSize={10} fill={SLATE}>1</text>
      <text x={ox - 8} y={toY(-1) + 4} textAnchor="end" fontSize={10} fill={SLATE}>−1</text>
      <text x={toX(0.5 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>π/2</text>
      <text x={toX(Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>π</text>
      <text x={toX(1.5 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>3π/2</text>
      <text x={toX(2 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>2π</text>

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={toX(0)} cy={toY(1)} r={4} fill={INDIGO} />
      <circle cx={toX(Math.PI)} cy={toY(-1)} r={4} fill={INDIGO} />
    </svg>
  );
}

/** 2. Kvíz ábra: 2·sin x + 1 grafikonja képlet nélkül. */
export function QuizShiftedSinPrompt() {
  const ox = 56;
  const oy = 136;
  const pxPerPi = 148;
  const sy = 32;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const pts = samplePath((x) => 2 * Math.sin(x) + 1, 0, 2 * Math.PI, 80, toX, toY);

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="Eltolt és nyújtott szinuszgörbe grafikonja, maximuma 3, minimuma −1">
      {[-1, 1, 2, 3].map((yi) => (
        <line key={yi} x1={48} y1={toY(yi)} x2={366} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={32} y1={oy} x2={372} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`378,${oy} 369,${oy - 4} 369,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={178} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},18 ${ox - 4},27 ${ox + 4},27`} fill={SLATE} />

      {[-1, 1, 2, 3].map((yi) => (
        <text key={`l-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={SLATE}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}
      <text x={toX(0.5 * Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>π/2</text>
      <text x={toX(Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>π</text>
      <text x={toX(1.5 * Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>3π/2</text>
      <text x={toX(2 * Math.PI)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>2π</text>

      <polyline points={pts} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={toX(0)} cy={toY(1)} r={3.8} fill={PURPLE} />
      <circle cx={toX(0.5 * Math.PI)} cy={toY(3)} r={3.8} fill={TEAL} />
      <circle cx={toX(1.5 * Math.PI)} cy={toY(-1)} r={3.8} fill={ROSE} />
    </svg>
  );
}

/** 3. Kvíz ábra: sin x és y = 0,6 vízszintes egyenes metszéspontjai [0; 2π]-n. */
export function QuizSinLineIntersectPrompt() {
  const ox = 56;
  const oy = 104;
  const pxPerPi = 148;
  const sy = 56;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const pts = samplePath(Math.sin, 0, 2 * Math.PI, 80, toX, toY);

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="A sin x grafikonja a [0; 2π] intervallumon az y = 0,6 vízszintes egyenessel">
      <line x1={32} y1={oy} x2={372} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`378,${oy} 369,${oy - 4} 369,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={174} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},24 ${ox - 4},33 ${ox + 4},33`} fill={SLATE} />

      <line x1={ox} y1={toY(0.6)} x2={366} y2={toY(0.6)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={ox - 6} y={toY(0.6) + 3.5} textAnchor="end" fontSize={10} fontWeight={700} fill={ROSE}>0,6</text>
      <text x={ox - 6} y={toY(1) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>1</text>
      <text x={ox - 6} y={toY(-1) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>−1</text>
      <text x={toX(Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>π</text>
      <text x={toX(2 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>2π</text>

      <polyline points={pts} fill="none" stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  );
}

/** 4. Kvíz ábra: Egységkör függőleges x = −1/2 egyenessel (szögfelirat nélkül). */
export function QuizCosUnitCirclePrompt() {
  const cx = 200;
  const cy = 96;
  const r = 64;
  const xLine = cx - r * 0.5;
  const yOff = r * (Math.sqrt(3) / 2);

  return (
    <svg viewBox="0 0 400 190" className="w-full max-w-md mx-auto block" role="img" aria-label="Egységkör az x = −1/2 függőleges egyenessel és a két metszésponttal">
      <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke={SLATE} strokeWidth={1.6} />
      <line x1={cx - r - 28} y1={cy} x2={cx + r + 28} y2={cy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={cx} y1={cy + r + 22} x2={cx} y2={cy - r - 22} stroke={SLATE} strokeWidth={1.3} />
      <line x1={xLine} y1={cy - r - 14} x2={xLine} y2={cy + r + 14} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={xLine - 6} y={cy + 14} textAnchor="end" fontSize={10.5} fontWeight={700} fill={ROSE}>−1/2</text>

      <line x1={cx} y1={cy} x2={xLine} y2={cy - yOff} stroke={INDIGO} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={xLine} y2={cy + yOff} stroke={TEAL} strokeWidth={2} />
      <circle cx={xLine} cy={cy - yOff} r={4.5} fill={INDIGO} />
      <circle cx={xLine} cy={cy + yOff} r={4.5} fill={TEAL} />
      <text x={xLine - 10} y={cy - yOff - 4} textAnchor="end" fontSize={11} fontWeight={700} fill={INDIGO}>?</text>
      <text x={xLine - 10} y={cy + yOff + 14} textAnchor="end" fontSize={11} fontWeight={700} fill={TEAL}>?</text>
    </svg>
  );
}
