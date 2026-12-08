/** 8.3 Függvénytranszformációk – emelt szintű kvízábrák (megoldást nem eláruló, 0 nyers ^ és _). */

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

// 1. Felhajtott parabola |f(x)|: zérushelyek −1 és 3, lokális maximum (1; 4)
export function QuizAbsFoldedParabolaPrompt() {
  const ox = 132;
  const oy = 172;
  const sx = 34;
  const sy = 25;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const leftPts = samplePath((x) => (x - 1) * (x - 1) - 4, -2.0, -1, 25, toX, toY);
  const midPts = samplePath((x) => 4 - (x - 1) * (x - 1), -1, 3, 45, toX, toY);
  const rightPts = samplePath((x) => (x - 1) * (x - 1) - 4, 3, 4.0, 25, toX, toY);

  return (
    <svg
      viewBox="0 0 340 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Egy g függvény grafikonja: zérushelyei −1 és 3, a (−1; 3) szakaszon lokális maximuma az (1; 4) pontban van"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Adott a g függvény grafikonja
      </text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={34} x2={toX(xi)} y2={182} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={44} y1={toY(yi)} x2={292} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={38} y1={oy} x2={298} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`304,${oy} 295,${oy - 3.5} 295,${oy + 3.5}`} fill={SLATE} />
      <text x={308} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={186} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},24 ${ox - 3.5},33 ${ox + 3.5},33`} fill={SLATE} />
      <text x={ox - 12} y={34} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[2, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>{yi}</text>
      ))}

      <polyline points={leftPts} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={midPts} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={rightPts} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />

      <circle cx={toX(-1)} cy={toY(0)} r={4} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      <circle cx={toX(3)} cy={toY(0)} r={4} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      <circle cx={toX(1)} cy={toY(4)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(1)} y={toY(4) - 8} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        (1; 4)
      </text>
    </svg>
  );
}

// 2. Összenyomott szinusz: y = 2·sin(2x) a [0; 2π] intervallumon (képlet nélkül)
export function QuizSinCompressedPrompt() {
  const ox = 46;
  const oy = 114;
  const scaleX = 120 / Math.PI;
  const scaleY = 30;
  const toX = (x: number) => ox + x * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  const pts = samplePath((x) => 2 * Math.sin(2 * x), 0, 2 * Math.PI, 120, toX, toY);
  const ticks = [
    { v: Math.PI / 2, lbl: 'π/2' },
    { v: Math.PI, lbl: 'π' },
    { v: (3 * Math.PI) / 2, lbl: '3π/2' },
    { v: 2 * Math.PI, lbl: '2π' },
  ];

  return (
    <svg
      viewBox="0 0 340 202"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Periodikus trigonometrikus görbe: értékkészlete [−2; 2], legkisebb pozitív periódusa π, áthalad a (0; 0) és (π/4; 2) pontokon"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Melyik függvény grafikonja látható?
      </text>

      {ticks.map((t) => (
        <line key={t.lbl} x1={toX(t.v)} y1={38} x2={toX(t.v)} y2={186} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <line key={`gy-${yi}`} x1={ox} y1={toY(yi)} x2={toX(2 * Math.PI) + 12} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={ox - 12} y1={oy} x2={toX(2 * Math.PI) + 18} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${toX(2 * Math.PI) + 24},${oy} ${toX(2 * Math.PI) + 15},${oy - 3.5} ${toX(2 * Math.PI) + 15},${oy + 3.5}`} fill={SLATE} />
      <text x={toX(2 * Math.PI) + 28} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={190} x2={ox} y2={34} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},28 ${ox - 3.5},37 ${ox + 3.5},37`} fill={SLATE} />
      <text x={ox - 12} y={38} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {ticks.map((t) => (
        <text key={`tx-${t.lbl}`} x={toX(t.v)} y={oy + 15} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {t.lbl}
        </text>
      ))}
      {[-2, 2].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />

      <circle cx={toX(Math.PI / 4)} cy={toY(2)} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(Math.PI / 4)} y={toY(2) - 8} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        (π/4; 2)
      </text>
    </svg>
  );
}

// 3. Tükrözött négyzetgyök: kezdőpont (3; −1), balra nyílik, átmegy (2; 0) és (−1; 1)-en → √(3 − x) − 1
export function QuizReflectedSqrtPrompt() {
  const ox = 175;
  const oy = 128;
  const sx = 32;
  const sy = 30;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const pts = samplePath((x) => Math.sqrt(3 - x) - 1, -3.5, 3, 55, toX, toY);

  return (
    <svg
      viewBox="0 0 340 202"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Balra nyíló négyzetgyökfüggvény: kezdőpontja (3; −1), áthalad a (2; 0) és a (−1; 1) pontokon"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Tükrözött és eltolt gyökfüggvény
      </text>

      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={34} x2={toX(xi)} y2={182} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2].map((yi) => (
        <line key={`gy-${yi}`} x1={48} y1={toY(yi)} x2={292} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={42} y1={oy} x2={298} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`304,${oy} 295,${oy - 3.5} 295,${oy + 3.5}`} fill={SLATE} />
      <text x={308} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={186} x2={ox} y2={32} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},26 ${ox - 3.5},35 ${ox + 3.5},35`} fill={SLATE} />
      <text x={ox - 12} y={36} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {[-2, -1, 1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-1, 1, 2].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline points={pts} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />

      <circle cx={toX(3)} cy={toY(-1)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(3)} y={toY(-1) + 16} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        (3; −1)
      </text>

      <circle cx={toX(-1)} cy={toY(1)} r={4} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(-1)} y={toY(1) - 8} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
        (−1; 1)
      </text>
    </svg>
  );
}

// 4. Törtvonalas f(x) grafikon: (−2; −2) → (0; 2) → (4; −2), amelyből |f(x)| vagy f(|x|) kérdezhető
export function QuizPiecewiseBasePrompt() {
  const ox = 135;
  const oy = 114;
  const sx = 34;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox="0 0 340 202"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Egy f függvény grafikonja a [−2; 4] intervallumon: (−2; −2)-ből egyenesen (0; 2)-be, majd (4; −2)-be halad"
    >
      <text x={170} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Az f függvény grafikonja a [−2; 4] intervallumon
      </text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={182} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <line key={`gy-${yi}`} x1={48} y1={toY(yi)} x2={290} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={42} y1={oy} x2={296} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`302,${oy} 293,${oy - 3.5} 293,${oy + 3.5}`} fill={SLATE} />
      <text x={306} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>x</text>

      <line x1={ox} y1={186} x2={ox} y2={34} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},28 ${ox - 3.5},37 ${ox + 3.5},37`} fill={SLATE} />
      <text x={ox - 12} y={38} fontSize={11} fontWeight={700} fill={SLATE}>y</text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, 2].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 7} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline
        points={`${toX(-2)},${toY(-2)} ${toX(0)},${toY(2)} ${toX(4)},${toY(-2)}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.6}
        strokeLinecap="round"
      />

      <circle cx={toX(-2)} cy={toY(-2)} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(-2)} y={toY(-2) + 15} textAnchor="middle" fontSize={9.2} fontWeight={700} fill={INDIGO}>(−2; −2)</text>

      <circle cx={toX(0)} cy={toY(2)} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(0) + 18} y={toY(2) - 6} fontSize={9.2} fontWeight={700} fill={ROSE}>(0; 2)</text>

      <circle cx={toX(4)} cy={toY(-2)} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(4)} y={toY(-2) + 15} textAnchor="middle" fontSize={9.2} fontWeight={700} fill={INDIGO}>(4; −2)</text>
    </svg>
  );
}
