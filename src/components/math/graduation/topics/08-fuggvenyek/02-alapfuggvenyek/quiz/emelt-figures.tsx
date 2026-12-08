/** 8.2 Alapfüggvények – emelt szintű kvíz ábrái (nem árulják el a megoldást; 0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const TEAL = '#0d9488';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const ROSE = '#e11d48';

function samplePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = fn(x);
    parts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
  }
  return parts.join(' ');
}

/** 1. Koszinusz-hullám felismerése a [0; 2π] intervallumon. */
export function QuizTrigWavePrompt() {
  const ox = 54;
  const oy = 104;
  const sx = 62; // π/2 -> 62px
  const sy = 56;
  const toX = (r: number) => ox + (r / (Math.PI / 2)) * sx;
  const toY = (y: number) => oy - y * sy;
  const path = samplePath((x) => Math.cos(x), 0, 2 * Math.PI, 80, toX, toY);

  const ticks = [
    { val: Math.PI / 2, label: 'π/2' },
    { val: Math.PI, label: 'π' },
    { val: (3 * Math.PI) / 2, label: '3π/2' },
    { val: 2 * Math.PI, label: '2π' },
  ];

  return (
    <svg
      viewBox="0 0 340 206"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Periodikus hullámgörbe a [0; 2π] intervallumon, amely (0; 1)-ből indul, π-nél −1, 2π-nél ismét 1"
    >
      {ticks.map((t) => (
        <line key={t.label} x1={toX(t.val)} y1={24} x2={toX(t.val)} y2={182} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={40} y1={toY(1)} x2={314} y2={toY(1)} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={40} y1={toY(-1)} x2={314} y2={toY(-1)} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

      <line x1={36} y1={oy} x2={316} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`322,${oy} 314,${oy - 3.5} 314,${oy + 3.5}`} fill={SLATE} />
      <line x1={ox} y1={186} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />

      {ticks.map((t) => (
        <text key={`lb-${t.label}`} x={toX(t.val)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {t.label}
        </text>
      ))}
      <text x={ox - 8} y={toY(1) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
        1
      </text>
      <text x={ox - 8} y={toY(-1) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
        −1
      </text>

      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.6} />
      <circle cx={toX(0)} cy={toY(1)} r={4} fill={ROSE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(Math.PI)} cy={toY(-1)} r={4} fill={ROSE} stroke="#fff" strokeWidth={1.2} />
    </svg>
  );
}

/** 2. Tangensfüggvény aszimptotákkal. */
export function QuizTanAsymptotePrompt() {
  const ox = 112;
  const oy = 104;
  const sx = 64;
  const sy = 26;
  const toX = (r: number) => ox + (r / (Math.PI / 2)) * sx;
  const toY = (y: number) => oy - y * sy;
  const b1 = samplePath((x) => Math.tan(x), -1.2, 1.2, 50, toX, toY);
  const b2 = samplePath((x) => Math.tan(x), Math.PI - 1.2, Math.PI + 1.2, 50, toX, toY);

  return (
    <svg
      viewBox="0 0 340 206"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Kétágú növekvő periodikus görbe függőleges aszimptotákkal −π/2, π/2 és 3π/2 helyeken"
    >
      {[-Math.PI / 2, Math.PI / 2, (3 * Math.PI) / 2].map((a) => (
        <line key={a} x1={toX(a)} y1={22} x2={toX(a)} y2={184} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      ))}
      <line x1={30} y1={oy} x2={316} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`322,${oy} 314,${oy - 3.5} 314,${oy + 3.5}`} fill={SLATE} />
      <line x1={ox} y1={188} x2={ox} y2={20} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},14 ${ox - 3.5},22 ${ox + 3.5},22`} fill={SLATE} />

      <text x={toX(-Math.PI / 2)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={ROSE}>
        −π/2
      </text>
      <text x={toX(Math.PI / 2)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={ROSE}>
        π/2
      </text>
      <text x={toX(Math.PI)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        π
      </text>
      <text x={toX((3 * Math.PI) / 2)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={ROSE}>
        3π/2
      </text>

      <path d={b1} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <path d={b2} fill="none" stroke={INDIGO} strokeWidth={2.5} />
    </svg>
  );
}

/** 3. Törtlineáris függvény: aszimptoták x = 1 és y = 2, f(x) = 2 + 1/(x − 1). */
export function QuizFracLinearPrompt() {
  const ox = 136;
  const oy = 148;
  const s = 28;
  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;
  const b1 = samplePath((x) => 2 + 1 / (x - 1), 1.38, 4.5, 50, toX, toY);
  const b2 = samplePath((x) => 2 + 1 / (x - 1), -2.5, 0.62, 50, toX, toY);

  return (
    <svg
      viewBox="0 0 340 212"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Eltolt hiperbola függőleges aszimptotával x = 1 és vízszintes aszimptotával y = 2 helyen"
    >
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={18} x2={toX(xi)} y2={196} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2, 3, 4].map((yi) => (
        <line key={`y-${yi}`} x1={52} y1={toY(yi)} x2={284} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      {/* Aszimptoták */}
      <line x1={toX(1)} y1={18} x2={toX(1)} y2={196} stroke={ROSE} strokeWidth={1.7} strokeDasharray="5 3" />
      <line x1={52} y1={toY(2)} x2={284} y2={toY(2)} stroke={ROSE} strokeWidth={1.7} strokeDasharray="5 3" />

      <line x1={46} y1={oy} x2={290} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`296,${oy} 288,${oy - 3.5} 288,${oy + 3.5}`} fill={SLATE} />
      <line x1={ox} y1={198} x2={ox} y2={16} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},10 ${ox - 3.5},18 ${ox + 3.5},18`} fill={SLATE} />

      {[1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi}
        </text>
      ))}
      {[1, 2, 3, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi}
        </text>
      ))}

      <path d={b1} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <path d={b2} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <circle cx={toX(2)} cy={toY(3)} r={3.8} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(0)} cy={toY(1)} r={3.8} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
    </svg>
  );
}

/** 4. Eltolt logaritmus: x = 1 függőleges aszimptota, átmegy (2; 0) és (3; 1) pontokon. */
export function QuizLogShiftPrompt() {
  const ox = 72;
  const oy = 114;
  const sx = 42;
  const sy = 36;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const path = samplePath((x) => Math.log2(x - 1), 1.18, 5.2, 70, toX, toY);

  return (
    <svg
      viewBox="0 0 340 212"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Növekvő logaritmusgörbe x = 1 függőleges aszimptotával, a (2; 0) és (3; 1) pontokon áthaladva"
    >
      {[1, 2, 3, 4, 5].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={20} x2={toX(xi)} y2={196} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <line key={`y-${yi}`} x1={50} y1={toY(yi)} x2={296} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={toX(1)} y1={20} x2={toX(1)} y2={196} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />

      <line x1={46} y1={oy} x2={302} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`308,${oy} 300,${oy - 3.5} 300,${oy + 3.5}`} fill={SLATE} />
      <line x1={ox} y1={198} x2={ox} y2={18} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},12 ${ox - 3.5},20 ${ox + 3.5},20`} fill={SLATE} />

      {[1, 2, 3, 4, 5].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi}
        </text>
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={TEAL} strokeWidth={2.6} />
      <circle cx={toX(2)} cy={toY(0)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(3)} cy={toY(1)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(5)} cy={toY(2)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />
    </svg>
  );
}

/** 5. Grafikus egyenlőtlenség: f(x) = x² − 1 (lila) és g(x) = x + 1 (zöld), metszéspontok (−1; 0) és (2; 3). */
export function QuizInequalityGraphPrompt() {
  const ox = 152;
  const oy = 148;
  const sx = 40;
  const sy = 32;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const para = samplePath((x) => x * x - 1, -2.1, 2.35, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 340 214"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="A lila f(x) parabola és a zöld g(x) egyenes a (−1; 0) és (2; 3) pontokban metszi egymást"
    >
      {[-2, -1, 1, 2, 3].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={20} x2={toX(xi)} y2={196} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2, 3, 4].map((yi) => (
        <line key={`y-${yi}`} x1={54} y1={toY(yi)} x2={284} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={48} y1={oy} x2={290} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`296,${oy} 288,${oy - 3.5} 288,${oy + 3.5}`} fill={SLATE} />
      <line x1={ox} y1={198} x2={ox} y2={18} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},12 ${ox - 3.5},20 ${ox + 3.5},20`} fill={SLATE} />

      {[-2, -1, 1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-1, 1, 2, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={para} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <line x1={toX(-2)} y1={toY(-1)} x2={toX(2.7)} y2={toY(3.7)} stroke={TEAL} strokeWidth={2.3} />
      <circle cx={toX(-1)} cy={toY(0)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(2)} cy={toY(3)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(-1.8)} y={toY(2.6)} fontSize={10.5} fontWeight={700} fill={PURPLE}>
        f
      </text>
      <text x={toX(2.55)} y={toY(3.3)} fontSize={10.5} fontWeight={700} fill={TEAL}>
        g
      </text>
    </svg>
  );
}
