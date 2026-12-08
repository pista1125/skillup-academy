/** 8.3 Függvénytranszformációk – középszintű kvízábrák (megoldást nem eláruló, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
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
    const y = fn(x);
    pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
  }
  return pts.join(' ');
}

// 1. Eltolt parabola: csúcs (2; −1), átmegy (3; 1)-en → g(x) = 2(x − 2)² − 1 (a képlet nincs ráírva!)
export function QuizShiftedParabolaPrompt() {
  const ox = 120;
  const oy = 148;
  const sx = 34;
  const sy = 22;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const pts = samplePath((x) => 2 * (x - 2) * (x - 2) - 1, 0.25, 3.75, 50, toX, toY);

  return (
    <svg
      viewBox="0 0 340 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Ismeretlen képletű parabola: csúcspontja (2; −1), és áthalad a (3; 1) ponton"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Melyik függvény grafikonja látható?
      </text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={32} x2={toX(xi)} y2={190} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={40} y1={toY(yi)} x2={290} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={36} y1={oy} x2={296} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`302,${oy} 293,${oy - 3.5} 293,${oy + 3.5}`} fill={SLATE} />
      <text x={306} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={194} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},24 ${ox - 3.5},33 ${ox + 3.5},33`} fill={SLATE} />
      <text x={ox - 12} y={34} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {[1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>{xi}</text>
      ))}
      {[-1, 1, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      <circle cx={toX(2)} cy={toY(-1)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(2) + 8} y={toY(-1) + 12} fontSize={9.5} fontWeight={700} fill={ROSE}>
        C(2; −1)
      </text>

      <circle cx={toX(3)} cy={toY(1)} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(3) + 8} y={toY(1) + 3} fontSize={9.5} fontWeight={700} fill={INDIGO}>
        (3; 1)
      </text>
    </svg>
  );
}

// 2. Lefelé nyíló abszolútérték-függvény: töréspont (1; 3), áthalad (2; 1)-en → g(x) = −2|x − 1| + 3
export function QuizAbsVGraphPrompt() {
  const ox = 135;
  const oy = 138;
  const sx = 34;
  const sy = 24;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox="0 0 340 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Lefelé nyíló V-alakú abszolútérték-függvény grafikonja, töréspontja (1; 3), és áthalad a (2; 1) ponton"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Adja meg a grafikonhoz tartozó képletet!
      </text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={34} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3, 4].map((yi) => (
        <line key={`gy-${yi}`} x1={48} y1={toY(yi)} x2={290} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={42} y1={oy} x2={296} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`302,${oy} 293,${oy - 3.5} 293,${oy + 3.5}`} fill={SLATE} />
      <text x={306} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={194} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},24 ${ox - 3.5},33 ${ox + 3.5},33`} fill={SLATE} />
      <text x={ox - 12} y={34} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {[-1, 1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-1, 1, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline
        points={`${toX(-1.5)},${toY(-2)} ${toX(1)},${toY(3)} ${toX(3.5)},${toY(-2)}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.6}
        strokeLinecap="round"
      />

      <circle cx={toX(1)} cy={toY(3)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(1) + 8} y={toY(3) - 6} fontSize={9.5} fontWeight={700} fill={ROSE}>
        (1; 3)
      </text>

      <circle cx={toX(2)} cy={toY(1)} r={4} fill={PURPLE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(2) + 8} y={toY(1) + 3} fontSize={9.5} fontWeight={700} fill={PURPLE}>
        (2; 1)
      </text>
    </svg>
  );
}

// 3. Eltolt négyzetgyökfüggvény: kezdőpont (−3; 2), áthalad (1; 4)-en → g(x) = √(x + 3) + 2
export function QuizSqrtGraphPrompt() {
  const ox = 160;
  const oy = 172;
  const sx = 30;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const pts = samplePath((x) => Math.sqrt(x + 3) + 2, -3, 3.5, 50, toX, toY);

  return (
    <svg
      viewBox="0 0 340 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Eltolt négyzetgyökfüggvény grafikonja, kezdőpontja (−3; 2), és áthalad az (1; 4) ponton"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Eltolt négyzetgyökfüggvény grafikonja
      </text>

      {[-4, -3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={34} x2={toX(xi)} y2={184} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={38} y1={toY(yi)} x2={290} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={34} y1={oy} x2={296} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`302,${oy} 293,${oy - 3.5} 293,${oy + 3.5}`} fill={SLATE} />
      <text x={306} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={188} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},24 ${ox - 3.5},33 ${ox + 3.5},33`} fill={SLATE} />
      <text x={ox - 12} y={34} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {[-3, -1, 1, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[2, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>{yi}</text>
      ))}

      <polyline points={pts} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />

      <circle cx={toX(-3)} cy={toY(2)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(-3)} y={toY(2) + 15} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        (−3; 2)
      </text>

      <circle cx={toX(1)} cy={toY(4)} r={4} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(1)} y={toY(4) - 8} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
        (1; 4)
      </text>
    </svg>
  );
}

// 4. Eltolt exponenciális görbe: vízszintes aszimptota y = −2, átmegy (0; −1) és (2; 2)-n → 2ˣ − 2
export function QuizExpAsymptotePrompt() {
  const ox = 155;
  const oy = 122;
  const sx = 36;
  const sy = 22;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const pts = samplePath((x) => Math.pow(2, x) - 2, -3.2, 2.55, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 340 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Eltolt exponenciális függvény grafikonja, vízszintes aszimptotája y = −2, és áthalad a (0; −1) valamint a (1; 0) ponton"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Eltolt exponenciális függvény grafikonja
      </text>

      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={32} x2={toX(xi)} y2={188} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3, 4].map((yi) => (
        <line key={`gy-${yi}`} x1={40} y1={toY(yi)} x2={290} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Aszimptota y = −2 */}
      <line x1={40} y1={toY(-2)} x2={290} y2={toY(-2)} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 4" />
      <text x={244} y={toY(-2) + 14} fontSize={9.5} fontWeight={700} fill={ROSE}>
        y = −2
      </text>

      <line x1={36} y1={oy} x2={296} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`302,${oy} 293,${oy - 3.5} 293,${oy + 3.5}`} fill={SLATE} />
      <text x={306} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={192} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},24 ${ox - 3.5},33 ${ox + 3.5},33`} fill={SLATE} />
      <text x={ox - 12} y={34} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {[-2, -1, 1, 2].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, 2].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      <circle cx={toX(0)} cy={toY(-1)} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(0) - 8} y={toY(-1) - 6} textAnchor="end" fontSize={9.5} fontWeight={700} fill={INDIGO}>
        (0; −1)
      </text>

      <circle cx={toX(1)} cy={toY(0)} r={4} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(1) + 12} y={toY(0) + 14} fontSize={9.5} fontWeight={700} fill={TEAL}>
        (1; 0)
      </text>
    </svg>
  );
}
