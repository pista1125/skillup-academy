/** 8.2 Alapfüggvények – középszintű kvíz ábrái (nem árulják el a megoldást; 0 nyers ^ és _). */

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

/** 1. Lineáris függvény leolvasása: átmegy (0; 2) és (2; −2) pontokon (f(x) = −2x + 2). */
export function QuizLinearReadPrompt() {
  const ox = 160;
  const oy = 112;
  const s = 32;
  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;

  return (
    <svg
      viewBox="0 0 340 216"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Egyenes koordinátarendszerben, amely áthalad a (0; 2) és (1; 0) pontokon"
    >
      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={16} x2={toX(xi)} y2={200} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <line key={`y-${yi}`} x1={48} y1={toY(yi)} x2={276} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={42} y1={oy} x2={284} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`290,${oy} 282,${oy - 3.5} 282,${oy + 3.5}`} fill={SLATE} />
      <text x={295} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={ox} y1={204} x2={ox} y2={16} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},10 ${ox - 3.5},18 ${ox + 3.5},18`} fill={SLATE} />
      <text x={ox - 13} y={20} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <line x1={toX(-0.6)} y1={toY(3.2)} x2={toX(2.3)} y2={toY(-2.6)} stroke={PURPLE} strokeWidth={2.6} />
      <circle cx={toX(0)} cy={toY(2)} r={4.2} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(1)} cy={toY(0)} r={4.2} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(2)} cy={toY(-2)} r={4.2} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
    </svg>
  );
}

/** 2. Parabola csúcspontja és értékkészlete: V(1; −3), a = 1. */
export function QuizParabolaReadPrompt() {
  const ox = 136;
  const oy = 96;
  const s = 30;
  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;
  const path = samplePath((x) => (x - 1) * (x - 1) - 3, -1.4, 3.4, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 340 216"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Felfelé nyíló parabola, amelynek csúcspontja az (1; −3) pontban van"
    >
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={16} x2={toX(xi)} y2={200} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2].map((yi) => (
        <line key={`y-${yi}`} x1={54} y1={toY(yi)} x2={276} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={48} y1={oy} x2={284} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`290,${oy} 282,${oy - 3.5} 282,${oy + 3.5}`} fill={SLATE} />
      <text x={295} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={ox} y1={204} x2={ox} y2={16} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},10 ${ox - 3.5},18 ${ox + 3.5},18`} fill={SLATE} />
      <text x={ox - 13} y={20} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-1, 1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-3, -2, -1, 1, 2].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={INDIGO} strokeWidth={2.6} />
      <circle cx={toX(1)} cy={toY(-3)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(0)} cy={toY(-2)} r={3.5} fill={INDIGO} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(2)} cy={toY(-2)} r={3.5} fill={INDIGO} stroke="#fff" strokeWidth={1.2} />
    </svg>
  );
}

/** 3. Csökkenő exponenciális görbe felismerése: (0; 1), (−1; 2), (−2; 4). */
export function QuizExpLogIdentifyPrompt() {
  const ox = 166;
  const oy = 176;
  const sx = 42;
  const sy = 34;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const path = samplePath((x) => Math.pow(0.5, x), -2.1, 2.5, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 340 216"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Szigorúan csökkenő, pozitív értékű görbe a (0; 1), (−1; 2) és (−2; 4) pontokon áthaladva"
    >
      {[-2, -1, 1, 2].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={24} x2={toX(xi)} y2={196} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4].map((yi) => (
        <line key={`y-${yi}`} x1={52} y1={toY(yi)} x2={284} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={46} y1={oy} x2={290} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`296,${oy} 288,${oy - 3.5} 288,${oy + 3.5}`} fill={SLATE} />
      <text x={301} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={ox} y1={202} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 13} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[1, 2, 3, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={TEAL} strokeWidth={2.6} />
      <circle cx={toX(0)} cy={toY(1)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(-1)} cy={toY(2)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(-2)} cy={toY(4)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />
    </svg>
  );
}

/** 4. Hiperbola: átmegy (1; 3) és (3; 1) pontokon (f(x) = 3/x). */
export function QuizHyperbolaReadPrompt() {
  const ox = 166;
  const oy = 108;
  const s = 26;
  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;
  const p1 = samplePath((x) => 3 / x, 0.85, 4.2, 50, toX, toY);
  const p2 = samplePath((x) => 3 / x, -4.2, -0.85, 50, toX, toY);

  return (
    <svg
      viewBox="0 0 340 216"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Kétágú hiperbola az I. és III. síknegyedben, amely átmegy az (1; 3) és (3; 1) pontokon"
    >
      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={18} x2={toX(xi)} y2={198} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((yi) => (
        <line key={`y-${yi}`} x1={52} y1={toY(yi)} x2={284} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={46} y1={oy} x2={290} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`296,${oy} 288,${oy - 3.5} 288,${oy + 3.5}`} fill={SLATE} />
      <line x1={ox} y1={202} x2={ox} y2={16} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},10 ${ox - 3.5},18 ${ox + 3.5},18`} fill={SLATE} />

      {[-3, -1, 1, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-3, -1, 1, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={p1} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <path d={p2} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <circle cx={toX(1)} cy={toY(3)} r={4} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(3)} cy={toY(1)} r={4} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(-1)} cy={toY(-3)} r={4} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
    </svg>
  );
}

/** 5. Grafikus egyenletmegoldás: |x − 1| = 2 metszéspontok (−1; 2) és (3; 2). */
export function QuizGraphicalSolvePrompt() {
  const ox = 136;
  const oy = 170;
  const s = 34;
  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;

  return (
    <svg
      viewBox="0 0 340 216"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Az f(x) = |x − 1| V-alakú grafikon és a g(x) = 2 vízszintes egyenes két metszéspontja"
    >
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`x-${xi}`} x1={toX(xi)} y1={24} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4].map((yi) => (
        <line key={`y-${yi}`} x1={52} y1={toY(yi)} x2={284} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={46} y1={oy} x2={290} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`296,${oy} 288,${oy - 3.5} 288,${oy + 3.5}`} fill={SLATE} />
      <text x={301} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={ox} y1={196} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 13} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[1, 2, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi}
        </text>
      ))}

      {/* f(x) = |x - 1| */}
      <polyline
        points={`${toX(-2.2)},${toY(3.2)} ${toX(1)},${toY(0)} ${toX(4.2)},${toY(3.2)}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.5}
      />
      {/* g(x) = 2 */}
      <line x1={52} y1={toY(2)} x2={284} y2={toY(2)} stroke={TEAL} strokeWidth={2.2} />
      <circle cx={toX(-1)} cy={toY(2)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(3)} cy={toY(2)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
    </svg>
  );
}
