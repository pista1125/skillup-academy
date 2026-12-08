/** 8.4 Függvények jellemzése – emelt szintű kvízábrák (megoldást nem árulnak el, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const TEAL = '#0d9488';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';

function curvePath(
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
    parts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`);
  }
  return parts.join(' ');
}

/** 1. Paritás-csapda grafikon: y = x² − 1 a [−1; 2] intervallumon (nem szimmetrikus D) */
export function QuizAsymmetricDomainPrompt() {
  const ox = 150;
  const oy = 148;
  const sx = 46;
  const sy = 32;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const path = curvePath((x) => x * x - 1, -1, 2, 50, toX, toY);

  return (
    <svg
      viewBox="0 0 360 208"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Függvénygrafikon a [−1; 2] zárt intervallumon, (−1; 0) és (2; 3) zárt végpontokkal"
    >
      {[-2, -1, 1, 2, 3].map((xi) => (
        <line key={`agx-${xi}`} x1={toX(xi)} y1={22} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2, 3].map((yi) => (
        <line key={`agy-${yi}`} x1={48} y1={toY(yi)} x2={306} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={44} y1={oy} x2={312} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`318,${oy} 310,${oy - 3.5} 310,${oy + 3.5}`} fill={SLATE} />
      <text x={323} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={194} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 12} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3].map((xi) => (
        <text key={`atx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-1, 1, 2, 3].map((yi) => (
        <text key={`aty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={toX(-1)} cy={toY(0)} r={4.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={toX(2)} cy={toY(3)} r={4.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
    </svg>
  );
}

/** 2. Periodikus háromszöghullám: T = 4 (csúcsok x = 1, 5; mélypontok x = −1, 3) */
export function QuizPeriodicWavePrompt() {
  const ox = 112;
  const oy = 118;
  const sx = 32;
  const sy = 30;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const pts = [
    [-2, 0],
    [-1, -2],
    [1, 2],
    [3, -2],
    [5, 2],
    [6, 0],
  ]
    .map(([x, y]) => `${toX(x)},${toY(y)}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 360 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Periodikus háromszöghullám grafikonja a koordinátarendszerben"
    >
      {[-2, -1, 1, 2, 3, 4, 5, 6].map((xi) => (
        <line key={`pgx-${xi}`} x1={toX(xi)} y1={24} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <line key={`pgy-${yi}`} x1={38} y1={toY(yi)} x2={318} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={34} y1={oy} x2={324} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`330,${oy} 322,${oy - 3.5} 322,${oy + 3.5}`} fill={SLATE} />
      <text x={335} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={194} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},18 ${ox - 3.5},26 ${ox + 3.5},26`} fill={SLATE} />
      <text x={ox - 12} y={26} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3, 4, 5, 6].map((xi) => (
        <text key={`ptx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, 2].map((yi) => (
        <text key={`pty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinejoin="round" />
    </svg>
  );
}

/** 3. Korlátos haranggörbe: f(x) = 3 / (x² + 1) − 1 (aszimptota y = −1, maximum (0; 2)) */
export function QuizBoundedBellPrompt() {
  const ox = 180;
  const oy = 126;
  const sx = 34;
  const sy = 34;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const path = curvePath((x) => 3 / (x * x + 1) - 1, -4, 4, 90, toX, toY);

  return (
    <svg
      viewBox="0 0 360 202"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Haranggörbe grafikonja, maximuma (0; 2), alulról az y = −1 egyeneshez simul"
    >
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`bgx-${xi}`} x1={toX(xi)} y1={24} x2={toX(xi)} y2={186} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2].map((yi) => (
        <line key={`bgy-${yi}`} x1={34} y1={toY(yi)} x2={326} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Vízszintes aszimptota szaggatottan */}
      <line x1={34} y1={toY(-1)} x2={326} y2={toY(-1)} stroke={MUTED} strokeWidth={1.3} strokeDasharray="5,3" />

      <line x1={30} y1={oy} x2={330} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`336,${oy} 328,${oy - 3.5} 328,${oy + 3.5}`} fill={SLATE} />
      <text x={341} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={188} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},18 ${ox - 3.5},26 ${ox + 3.5},26`} fill={SLATE} />
      <text x={ox - 12} y={26} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <text key={`btx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-1, 1, 2].map((yi) => (
        <text key={`bty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
}

/** 4. Konvexitás-vizsgálat: f(x) = 0.25 x³ (balra konkáv, jobbra konvex, origóban inflexiós pont) */
export function QuizConvexitySwitchPrompt() {
  const ox = 180;
  const oy = 108;
  const sx = 38;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const path = curvePath((x) => 0.28 * x * x * x, -2.25, 2.25, 80, toX, toY);

  return (
    <svg
      viewBox="0 0 360 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Harmadfokú görbe, amely az origón halad át és ott görbületet vált"
    >
      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`cgx-${xi}`} x1={toX(xi)} y1={22} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((yi) => (
        <line key={`cgy-${yi}`} x1={48} y1={toY(yi)} x2={312} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={44} y1={oy} x2={318} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`324,${oy} 316,${oy - 3.5} 316,${oy + 3.5}`} fill={SLATE} />
      <text x={329} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={194} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 12} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2].map((xi) => (
        <text key={`ctx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, 2].map((yi) => (
        <text key={`cty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
}

/** 5. Trigonometrikus grafikon: f(x) = 2·sin(2x) + 1 a [−π/2; π] intervallumon */
export function QuizTrigGraphPrompt() {
  const ox = 132;
  const oy = 144;
  // π/4 = 44px => π = 176px
  const stepPi4 = 44;
  const sy = 32;
  const toX = (rad: number) => ox + (rad / (Math.PI / 4)) * stepPi4;
  const toY = (y: number) => oy - y * sy;
  const path = curvePath((x) => 2 * Math.sin(2 * x) + 1, -Math.PI / 2, Math.PI, 100, toX, toY);

  const ticks = [
    { v: -Math.PI / 2, lbl: '−π/2' },
    { v: Math.PI / 4, lbl: 'π/4' },
    { v: Math.PI / 2, lbl: 'π/2' },
    { v: (3 * Math.PI) / 4, lbl: '3π/4' },
    { v: Math.PI, lbl: 'π' },
  ];

  return (
    <svg
      viewBox="0 0 360 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Szinuszhullám grafikonja: értékkészlete [−1; 3], egy teljes periódusa π hosszú"
    >
      {ticks.map((t) => (
        <line key={t.lbl} x1={toX(t.v)} y1={24} x2={toX(t.v)} y2={190} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2, 3].map((yi) => (
        <line key={`tgy-${yi}`} x1={36} y1={toY(yi)} x2={322} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={32} y1={oy} x2={326} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`332,${oy} 324,${oy - 3.5} 324,${oy + 3.5}`} fill={SLATE} />
      <text x={337} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={192} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},18 ${ox - 3.5},26 ${ox + 3.5},26`} fill={SLATE} />
      <text x={ox - 12} y={26} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {ticks.map((t) => (
        <text key={`tl-${t.lbl}`} x={toX(t.v)} y={oy + 14} textAnchor="middle" fontSize={9.3} fill={MUTED}>
          {t.lbl}
        </text>
      ))}
      {[-1, 1, 3].map((yi) => (
        <text key={`tty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
}
