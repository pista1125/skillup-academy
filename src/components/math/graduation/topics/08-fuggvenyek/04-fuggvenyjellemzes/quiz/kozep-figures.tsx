/** 8.4 Függvények jellemzése – középszintű kvízábrák (megoldást nem árulnak el, 0 nyers ^ és _). */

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

/** 1. Töröttvonalas függvény grafikonja [-3; 4] intervallumon: (-3; -2) -> (-1; 3) -> (2; 3) -> (4; -1) */
export function QuizPiecewiseGraphPrompt() {
  const ox = 160;
  const oy = 128;
  const sx = 34;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox="0 0 360 210"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Töröttvonalas függvény grafikonja a [−3; 4] intervallumon"
    >
      {[-3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={24} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <line key={`gy-${yi}`} x1={40} y1={toY(yi)} x2={316} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={36} y1={oy} x2={322} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`328,${oy} 320,${oy - 3.5} 320,${oy + 3.5}`} fill={SLATE} />
      <text x={333} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={196} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},18 ${ox - 3.5},26 ${ox + 3.5},26`} fill={SLATE} />
      <text x={ox - 12} y={26} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline
        points={`${toX(-3)},${toY(-2)} ${toX(-1)},${toY(3)} ${toX(2)},${toY(3)} ${toX(4)},${toY(-1)}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <circle cx={toX(-3)} cy={toY(-2)} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={toX(4)} cy={toY(-1)} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1.4} />
    </svg>
  );
}

/** 2. Lefelé nyíló parabola: f(x) = -(x - 1)^2 + 4 (zérushelyek: -1 és 3, csúcs: (1; 4)) */
export function QuizParabolaPrompt() {
  const ox = 148;
  const oy = 142;
  const sx = 34;
  const sy = 24;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const path = curvePath((x) => -((x - 1) * (x - 1)) + 4, -1.65, 3.65, 70, toX, toY);

  return (
    <svg
      viewBox="0 0 360 214"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Lefelé nyíló parabola grafikonja a koordinátarendszerben"
    >
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`pgx-${xi}`} x1={toX(xi)} y1={22} x2={toX(xi)} y2={198} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3, 4].map((yi) => (
        <line key={`pgy-${yi}`} x1={54} y1={toY(yi)} x2={306} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={50} y1={oy} x2={314} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`320,${oy} 312,${oy - 3.5} 312,${oy + 3.5}`} fill={SLATE} />
      <text x={325} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={200} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 12} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`ptx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, -1, 1, 2, 3, 4].map((yi) => (
        <text key={`pty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
}

/** 3. Abszolútérték-függvény grafikonja: g(x) = |x + 2| - 3 (csúcs: (-2; -3), zérushelyek: -5 és 1) */
export function QuizAbsValuePrompt() {
  const ox = 232;
  const oy = 112;
  const sx = 30;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox="0 0 360 212"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="V-alakú abszolútérték-függvény grafikonja a koordinátarendszerben"
    >
      {[-6, -5, -4, -3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`agx-${xi}`} x1={toX(xi)} y1={22} x2={toX(xi)} y2={198} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((yi) => (
        <line key={`agy-${yi}`} x1={38} y1={toY(yi)} x2={330} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={34} y1={oy} x2={334} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`340,${oy} 332,${oy - 3.5} 332,${oy + 3.5}`} fill={SLATE} />
      <text x={345} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={200} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 12} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-5, -4, -3, -2, -1, 1, 2].map((xi) => (
        <text key={`atx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-3, -2, -1, 1, 2].map((yi) => (
        <text key={`aty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline
        points={`${toX(-6)},${toY(1)} ${toX(-2)},${toY(-3)} ${toX(2.5)},${toY(1.5)}`}
        fill="none"
        stroke={TEAL}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 4. Előjelvizsgálathoz: 3 zérushelyes görbe (-2, 1, 3), címkék nélkül */
export function QuizSignCurvePrompt() {
  const ox = 152;
  const oy = 114;
  const sx = 38;
  const sy = 22;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const path = curvePath((x) => ((x + 2) * (x - 1) * (x - 3)) / 3, -2.5, 3.55, 80, toX, toY);

  return (
    <svg
      viewBox="0 0 360 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Harmadfokú görbe az x-tengelyt −2, 1 és 3 helyeken metszve"
    >
      {[-3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`sgx-${xi}`} x1={toX(xi)} y1={22} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((yi) => (
        <line key={`sgy-${yi}`} x1={32} y1={toY(yi)} x2={318} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={28} y1={oy} x2={324} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`330,${oy} 322,${oy - 3.5} 322,${oy + 3.5}`} fill={SLATE} />
      <text x={335} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={194} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 12} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3].map((xi) => (
        <text key={`stx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, 2].map((yi) => (
        <text key={`sty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={path} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
}

/** 5. Nyílt/zárt végpontos grafikon: (-2; 1) üres karika -> (1; -2) -> (3; 3) teli karika */
export function QuizOpenClosedEndpointPrompt() {
  const ox = 152;
  const oy = 122;
  const sx = 38;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox="0 0 360 206"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Függvénygrafikon bal oldalon nyílt (−2; 1), jobb oldalon zárt (3; 3) végponttal, közben (1; −2) minimumponttal"
    >
      {[-3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`ogx-${xi}`} x1={toX(xi)} y1={22} x2={toX(xi)} y2={192} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <line key={`ogy-${yi}`} x1={32} y1={toY(yi)} x2={318} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={28} y1={oy} x2={324} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`330,${oy} 322,${oy - 3.5} 322,${oy + 3.5}`} fill={SLATE} />
      <text x={335} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={194} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},16 ${ox - 3.5},24 ${ox + 3.5},24`} fill={SLATE} />
      <text x={ox - 12} y={24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3].map((xi) => (
        <text key={`otx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <text key={`oty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <polyline
        points={`${toX(-2)},${toY(1)} ${toX(1)},${toY(-2)} ${toX(3)},${toY(3)}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      {/* Bal végpont: üres karika */}
      <circle cx={toX(-2)} cy={toY(1)} r={4.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
      {/* Jobb végpont: teli karika */}
      <circle cx={toX(3)} cy={toY(3)} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
    </svg>
  );
}
