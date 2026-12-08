/** 8.1 A függvény fogalma – emelt szintű kvíz saját ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const GRID = '#e2e8f0';

/** 1. Kétdarabos grafikon nyílt/zárt végpontokkal (Df és Rf uniójának leolvasásához). */
export function EmeltDomainGraph({ maxWidth = 380 }: { maxWidth?: number }) {
  // x ∈ [-5, 5], y ∈ [-3, 4]
  const sc = 32;
  const ox = 36 + 5 * sc; // 196
  const oy = 22 + 4 * sc; // 150
  const px = (x: number) => ox + x * sc;
  const py = (y: number) => oy - y * sc;

  return (
    <svg viewBox="0 0 392 250" role="img" aria-label="Két részből álló függvény grafikonja" style={{ maxWidth }}>
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
        <line key={`v${xv}`} x1={px(xv)} y1={py(4)} x2={px(xv)} y2={py(-3)} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 0, 1, 2, 3, 4].map((yv) => (
        <line key={`h${yv}`} x1={px(-5)} y1={py(yv)} x2={px(5)} y2={py(yv)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={px(-5) - 6} y1={oy} x2={px(5) + 12} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <line x1={ox} y1={py(-3) + 6} x2={ox} y2={py(4) - 10} stroke={SLATE} strokeWidth={1.6} />
      <text x={px(5) + 16} y={oy + 4} fontSize={12.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={py(4) - 2} fontSize={12.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((xv) => (
        <text key={`tx${xv}`} x={px(xv)} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {String(xv).replace('-', '−')}
        </text>
      ))}
      {[-2, -1, 1, 2, 3].map((yv) => (
        <text key={`ty${yv}`} x={ox - 9} y={py(yv) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {String(yv).replace('-', '−')}
        </text>
      ))}
      {/* Bal ág: (-4, 1) teli -> (-1, 3) üres */}
      <line x1={px(-4)} y1={py(1)} x2={px(-1)} y2={py(3)} stroke={INDIGO} strokeWidth={2.7} />
      <circle cx={px(-4)} cy={py(1)} r={5} fill={INDIGO} />
      <circle cx={px(-1)} cy={py(3)} r={5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.4} />
      {/* Jobb ág: (1, -2) teli -> (4, 1) teli */}
      <line x1={px(1)} y1={py(-2)} x2={px(4)} y2={py(1)} stroke={INDIGO} strokeWidth={2.7} />
      <circle cx={px(1)} cy={py(-2)} r={5} fill={INDIGO} />
      <circle cx={px(4)} cy={py(1)} r={5} fill={INDIGO} />
    </svg>
  );
}

/** 2. Számegyenes [-1; 3) ∪ (3; 5) tartomány jelölésével. */
export function EmeltNumberLine({ maxWidth = 420 }: { maxWidth?: number }) {
  const px = (x: number) => 56 + (x + 2) * 44;
  return (
    <svg viewBox="0 0 420 96" role="img" aria-label="Számegyenes értelmezési tartománnyal" style={{ maxWidth }}>
      <line x1={26} y1={46} x2={394} y2={46} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="398,46 390,42 390,50" fill={SLATE} />
      {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={41} x2={px(t)} y2={51} stroke={SLATE} strokeWidth={1.2} />
          <text x={px(t)} y={68} textAnchor="middle" fontSize={11.5} fill={SLATE}>
            {String(t).replace('-', '−')}
          </text>
        </g>
      ))}
      <line x1={px(-1)} y1={46} x2={px(3) - 5} y2={46} stroke={PURPLE} strokeWidth={6} />
      <line x1={px(3) + 5} y1={46} x2={px(5) - 5} y2={46} stroke={PURPLE} strokeWidth={6} />
      <circle cx={px(-1)} cy={46} r={5.2} fill={PURPLE} />
      <circle cx={px(3)} cy={46} r={5.2} fill="#ffffff" stroke={PURPLE} strokeWidth={2.4} />
      <circle cx={px(5)} cy={46} r={5.2} fill="#ffffff" stroke={PURPLE} strokeWidth={2.4} />
    </svg>
  );
}

/** 3. Hiperbola függőleges (x = 2) és vízszintes (y = -1) aszimptotával. */
export function EmeltRationalGraph({ maxWidth = 360 }: { maxWidth?: number }) {
  // f(x) = -1 + 2 / (x - 2), x ∈ [-3, 7], y ∈ [-5, 4]
  const sc = 30;
  const ox = 36 + 3 * sc; // 126
  const oy = 18 + 4 * sc; // 138
  const px = (x: number) => ox + x * sc;
  const py = (y: number) => oy - y * sc;

  const leftBranch = Array.from({ length: 36 }, (_, i) => {
    const xv = -3 + (i / 35) * 4.5; // -3 .. 1.5
    const yv = -1 + 2 / (xv - 2);
    return `${px(xv).toFixed(1)},${py(yv).toFixed(1)}`;
  }).join(' ');

  const rightBranch = Array.from({ length: 36 }, (_, i) => {
    const xv = 2.4 + (i / 35) * 4.6; // 2.4 .. 7
    const yv = -1 + 2 / (xv - 2);
    return `${px(xv).toFixed(1)},${py(yv).toFixed(1)}`;
  }).join(' ');

  return (
    <svg viewBox="0 0 366 285" role="img" aria-label="Törtlineáris függvény grafikonja aszimptotákkal" style={{ maxWidth }}>
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((xv) => (
        <line key={`v${xv}`} x1={px(xv)} y1={py(4)} x2={px(xv)} y2={py(-5)} stroke={GRID} strokeWidth={1} />
      ))}
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4].map((yv) => (
        <line key={`h${yv}`} x1={px(-3)} y1={py(yv)} x2={px(7)} y2={py(yv)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={px(-3) - 6} y1={oy} x2={px(7) + 10} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <line x1={ox} y1={py(-5) + 6} x2={ox} y2={py(4) - 8} stroke={SLATE} strokeWidth={1.6} />
      {/* Aszimptoták */}
      <line x1={px(2)} y1={py(4)} x2={px(2)} y2={py(-5)} stroke={ROSE} strokeWidth={1.5} strokeDasharray="5,4" />
      <line x1={px(-3)} y1={py(-1)} x2={px(7)} y2={py(-1)} stroke={ROSE} strokeWidth={1.5} strokeDasharray="5,4" />
      <text x={px(2) + 5} y={py(3.4)} fontSize={11} fontWeight={700} fill={ROSE}>
        x = 2
      </text>
      <text x={px(5.2)} y={py(-1) - 6} fontSize={11} fontWeight={700} fill={ROSE}>
        y = −1
      </text>
      <polyline points={leftBranch} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <polyline points={rightBranch} fill="none" stroke={INDIGO} strokeWidth={2.5} />
    </svg>
  );
}

/** 4. Lyukas egyenes y = x - 2, üres karikával a (2; 0) pontban. */
export function EmeltHoleGraph({ maxWidth = 340 }: { maxWidth?: number }) {
  const sc = 32;
  const ox = 128;
  const oy = 126;
  const px = (x: number) => ox + x * sc;
  const py = (y: number) => oy - y * sc;
  return (
    <svg viewBox="0 0 320 230" role="img" aria-label="Egyenes grafikon egyetlen üres karikával" style={{ maxWidth }}>
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
        <line key={`v${xv}`} x1={px(xv)} y1={py(3)} x2={px(xv)} y2={py(-3)} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 0, 1, 2, 3].map((yv) => (
        <line key={`h${yv}`} x1={px(-3)} y1={py(yv)} x2={px(5)} y2={py(yv)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={px(-3) - 6} y1={oy} x2={px(5) + 10} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <line x1={ox} y1={py(-3) + 6} x2={ox} y2={py(3) - 8} stroke={SLATE} strokeWidth={1.6} />
      {[-2, -1, 1, 2, 3, 4].map((xv) => (
        <text key={`tx${xv}`} x={px(xv)} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {String(xv).replace('-', '−')}
        </text>
      ))}
      {[-2, -1, 1, 2].map((yv) => (
        <text key={`ty${yv}`} x={ox - 9} y={py(yv) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {String(yv).replace('-', '−')}
        </text>
      ))}
      <line x1={px(-1)} y1={py(-3)} x2={px(5)} y2={py(3)} stroke={PURPLE} strokeWidth={2.6} />
      <circle cx={px(2)} cy={py(0)} r={5.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.5} />
    </svg>
  );
}

/** 5. Szűkített parabola f(x) = -x² + 2x + 3 a [-2; 3] intervallumon. */
export function EmeltParabolaRestricted({ maxWidth = 340 }: { maxWidth?: number }) {
  const sc = 26;
  const ox = 130;
  const oy = 128;
  const px = (x: number) => ox + x * sc;
  const py = (y: number) => oy - y * sc;
  const pts = Array.from({ length: 41 }, (_, i) => {
    const xv = -2 + (i / 40) * 5;
    const yv = -xv * xv + 2 * xv + 3;
    return `${px(xv).toFixed(1)},${py(yv).toFixed(1)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 280" role="img" aria-label="Korlátozott intervallumon értelmezett parabola grafikonja" style={{ maxWidth }}>
      {[-3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
        <line key={`v${xv}`} x1={px(xv)} y1={py(5)} x2={px(xv)} y2={py(-5)} stroke={GRID} strokeWidth={1} />
      ))}
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((yv) => (
        <line key={`h${yv}`} x1={px(-3)} y1={py(yv)} x2={px(4)} y2={py(yv)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={px(-3) - 6} y1={oy} x2={px(4) + 10} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <line x1={ox} y1={py(-5) + 6} x2={ox} y2={py(5) - 8} stroke={SLATE} strokeWidth={1.6} />
      {[-2, -1, 1, 2, 3].map((xv) => (
        <text key={`tx${xv}`} x={px(xv)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {String(xv).replace('-', '−')}
        </text>
      ))}
      {[-5, -3, -1, 2, 4].map((yv) => (
        <text key={`ty${yv}`} x={ox - 8} y={py(yv) + 4} textAnchor="end" fontSize={10} fill={MUTED}>
          {String(yv).replace('-', '−')}
        </text>
      ))}
      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.6} />
      <circle cx={px(-2)} cy={py(-5)} r={4.8} fill={INDIGO} />
      <circle cx={px(1)} cy={py(4)} r={4.2} fill={INDIGO} />
      <circle cx={px(3)} cy={py(0)} r={4.8} fill={INDIGO} />
    </svg>
  );
}
