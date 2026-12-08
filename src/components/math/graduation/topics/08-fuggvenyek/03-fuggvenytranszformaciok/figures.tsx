/** 8.3 Függvénytranszformációk – 8 egyedi SVG-ábra (0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

/** Segédfüggvény: sima függvénygörbe SVG polyline pontokká alakítása. */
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

// ─────────────────────────────────────────────────────────────
// 1. Függőleges eltolás: f(x) + c
// ─────────────────────────────────────────────────────────────

export function VerticalShiftGraph() {
  const ox = 230;
  const oy = 148;
  const sx = 34;
  const sy = 20;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const basePts = samplePath((x) => x * x, -2.35, 2.35, 60, toX, toY);
  const upPts = samplePath((x) => x * x + 2, -1.9, 1.9, 60, toX, toY);
  const downPts = samplePath((x) => x * x - 3, -2.6, 2.6, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Függőleges eltolás: f(x) = x² grafikonja 2 egységgel felfelé (x² + 2) és 3 egységgel lefelé (x² − 3) tolva"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Függőleges eltolás: y = f(x) + c
      </text>

      {/* Rácsvonalak */}
      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={34} x2={toX(xi)} y2={224} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={115} y1={toY(yi)} x2={345} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={112} y1={oy} x2={352} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`358,${oy} 349,${oy - 4} 349,${oy + 4}`} fill={SLATE} />
      <text x={362} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={228} x2={ox} y2={34} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},28 ${ox - 4},37 ${ox + 4},37`} fill={SLATE} />
      <text x={ox - 14} y={38} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {[-2, -1, 1, 2].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-3, 2, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      {/* Görbék */}
      <polyline points={basePts} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="5 4" />
      <polyline points={upPts} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={downPts} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />

      {/* Eltolási nyilak x = 0-nál */}
      <line x1={ox + 10} y1={toY(0) - 2} x2={ox + 10} y2={toY(2) + 4} stroke={TEAL} strokeWidth={2} />
      <polygon points={`${ox + 10},${toY(2) + 1} ${ox + 6},${toY(2) + 8} ${ox + 14},${toY(2) + 8}`} fill={TEAL} />
      <text x={ox + 18} y={toY(1) + 4} fontSize={10.5} fontWeight={700} fill={TEAL}>
        +2 fel
      </text>

      <line x1={ox - 10} y1={toY(0) + 2} x2={ox - 10} y2={toY(-3) - 4} stroke={PURPLE} strokeWidth={2} />
      <polygon points={`${ox - 10},${toY(-3) - 1} ${ox - 14},${toY(-3) - 8} ${ox - 6},${toY(-3) - 8}`} fill={PURPLE} />
      <text x={ox - 18} y={toY(-1.5) + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        −3 le
      </text>

      {/* Csúcspontok */}
      <circle cx={toX(0)} cy={toY(0)} r={4} fill={MUTED} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={toX(0)} cy={toY(2)} r={4.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={toX(0)} cy={toY(-3)} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.3} />

      {/* Jelmagyarázat doboz */}
      <rect x={378} y={48} width={150} height={134} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={390} y={68} fontSize={11} fontWeight={700} fill={SLATE}>
        Görbék és csúcsok
      </text>

      <line x1={390} y1={86} x2={412} y2={86} stroke={TEAL} strokeWidth={2.6} />
      <text x={418} y={90} fontSize={11} fontWeight={700} fill={TEAL}>
        y = x² + 2
      </text>
      <text x={418} y={103} fontSize={9.5} fill={MUTED}>
        csúcs: (0; 2)
      </text>

      <line x1={390} y1={122} x2={412} y2={122} stroke={MUTED} strokeWidth={2} strokeDasharray="4 3" />
      <text x={418} y={126} fontSize={11} fontWeight={600} fill={SLATE}>
        y = x² (alap)
      </text>
      <text x={418} y={139} fontSize={9.5} fill={MUTED}>
        csúcs: (0; 0)
      </text>

      <line x1={390} y1={158} x2={412} y2={158} stroke={PURPLE} strokeWidth={2.6} />
      <text x={418} y={162} fontSize={11} fontWeight={700} fill={PURPLE}>
        y = x² − 3
      </text>
      <text x={418} y={175} fontSize={9.5} fill={MUTED}>
        csúcs: (0; −3)
      </text>

      {/* Összefoglaló csík */}
      <rect x={378} y={192} width={150} height={36} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1} />
      <text x={453} y={208} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        (x; y) → (x; y + c)
      </text>
      <text x={453} y={221} textAnchor="middle" fontSize={9.5} fill={SLATE}>
        x marad, y változik
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Vízszintes eltolás: f(x + c) („ellenkező irányba!”)
// ─────────────────────────────────────────────────────────────

export function HorizontalShiftGraph() {
  const ox = 250;
  const oy = 186;
  const sx = 36;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const basePts = samplePath((x) => x * x, -2.25, 2.25, 60, toX, toY);
  const rightPts = samplePath((x) => (x - 2) * (x - 2), -0.25, 4.25, 60, toX, toY);
  const leftPts = samplePath((x) => (x + 3) * (x + 3), -5.25, -0.75, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Vízszintes eltolás: (x − 2)² jobbra 2 egységgel, (x + 3)² balra 3 egységgel tolódik az x² alapfüggvényhez képest"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Vízszintes eltolás: y = f(x + c) — ellenkező irányba!
      </text>

      {/* Rácsvonalak */}
      {[-5, -4, -3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={42} x2={toX(xi)} y2={200} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={52} y1={toY(yi)} x2={420} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={48} y1={oy} x2={428} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`434,${oy} 425,${oy - 4} 425,${oy + 4}`} fill={SLATE} />
      <text x={438} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={206} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={42} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[2, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi}
        </text>
      ))}

      {/* Görbék */}
      <polyline points={basePts} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="5 4" />
      <polyline points={rightPts} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={leftPts} fill="none" stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />

      {/* Eltolási nyilak */}
      <line x1={toX(0) + 4} y1={oy + 28} x2={toX(2) - 4} y2={oy + 28} stroke={INDIGO} strokeWidth={2.2} />
      <polygon points={`${toX(2)},${oy + 28} ${toX(2) - 8},${oy + 24} ${toX(2) - 8},${oy + 32}`} fill={INDIGO} />
      <text x={toX(1)} y={oy + 44} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        (x − 2)² → jobbra 2
      </text>

      <line x1={toX(0) - 4} y1={oy + 28} x2={toX(-3) + 4} y2={oy + 28} stroke={ROSE} strokeWidth={2.2} />
      <polygon points={`${toX(-3)},${oy + 28} ${toX(-3) + 8},${oy + 24} ${toX(-3) + 8},${oy + 32}`} fill={ROSE} />
      <text x={toX(-1.5)} y={oy + 44} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        (x + 3)² → balra 3
      </text>

      {/* Csúcspontok */}
      <circle cx={toX(0)} cy={toY(0)} r={4} fill={MUTED} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={toX(2)} cy={toY(0)} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={toX(-3)} cy={toY(0)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />

      {/* Feliratok a görbék mellett */}
      <rect x={446} y={48} width={86} height={116} rx={9} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={489} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Képlet → irány
      </text>
      <text x={489} y={88} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
        f(x − 2)
      </text>
      <text x={489} y={101} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        jobbra 2 (+2)
      </text>
      <text x={489} y={124} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        f(x + 3)
      </text>
      <text x={489} y={137} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        balra 3 (−3)
      </text>
      <text x={489} y={156} textAnchor="middle" fontSize={9} fontWeight={700} fill={DARK_PURPLE}>
        (x; y)→(x−c; y)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Függőleges nyújtás és összenyomás: c · f(x)
// ─────────────────────────────────────────────────────────────

export function VerticalStretchGraph() {
  const ox = 200;
  const oy = 198;
  const sx = 34;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox="0 0 540 242"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Függőleges nyújtás és összenyomás: y = |x|, y = 2|x| és y = 0,5|x| grafikonjai, ahol a (2; 2) pont (2; 4)-be illetve (2; 1)-be kerül"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Függőleges nyújtás és összenyomás: y = c · f(x) (c &gt; 0)
      </text>

      {/* Rácsvonalak */}
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={208} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={58} y1={toY(yi)} x2={346} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={52} y1={oy} x2={352} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`358,${oy} 349,${oy - 4} 349,${oy + 4}`} fill={SLATE} />
      <text x={362} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={212} x2={ox} y2={36} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},30 ${ox - 4},39 ${ox + 4},39`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[1, 2, 3, 4, 5].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi}
        </text>
      ))}

      {/* Függőleges segédvonal x = 2-nél */}
      <line x1={toX(2)} y1={oy} x2={toX(2)} y2={toY(4)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />

      {/* Görbék */}
      {/* y = |x| */}
      <polyline points={`${toX(-4)},${toY(4)} ${toX(0)},${toY(0)} ${toX(4)},${toY(4)}`} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="5 4" />
      {/* y = 2|x| */}
      <polyline points={`${toX(-2.6)},${toY(5.2)} ${toX(0)},${toY(0)} ${toX(2.6)},${toY(5.2)}`} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
      {/* y = 0,5|x| */}
      <polyline points={`${toX(-4)},${toY(2)} ${toX(0)},${toY(0)} ${toX(4)},${toY(2)}`} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />

      {/* Kiemelt pontok x = 2-nél */}
      <circle cx={toX(2)} cy={toY(4)} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(2) + 8} y={toY(4) + 3} fontSize={10} fontWeight={700} fill={PURPLE}>
        (2; 4)
      </text>

      <circle cx={toX(2)} cy={toY(2)} r={4} fill={MUTED} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(2) + 8} y={toY(2) + 3} fontSize={10} fontWeight={600} fill={SLATE}>
        (2; 2)
      </text>

      <circle cx={toX(2)} cy={toY(1)} r={4.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(2) + 8} y={toY(1) + 4} fontSize={10} fontWeight={700} fill={TEAL}>
        (2; 1)
      </text>

      {/* Fix zérushely */}
      <circle cx={toX(0)} cy={toY(0)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(0)} y={oy + 28} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        Zérushely fix: (0; 0)
      </text>

      {/* Jelmagyarázat */}
      <rect x={378} y={44} width={150} height={172} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={390} y={64} fontSize={11} fontWeight={700} fill={SLATE}>
        Szorzó hatása
      </text>

      <line x1={390} y1={84} x2={412} y2={84} stroke={PURPLE} strokeWidth={2.6} />
      <text x={418} y={88} fontSize={11} fontWeight={700} fill={PURPLE}>
        y = 2 · |x|
      </text>
      <text x={418} y={101} fontSize={9.5} fill={MUTED}>
        c &gt; 1: nyújtás (2×)
      </text>

      <line x1={390} y1={120} x2={412} y2={120} stroke={MUTED} strokeWidth={2} strokeDasharray="4 3" />
      <text x={418} y={124} fontSize={11} fontWeight={600} fill={SLATE}>
        y = |x| (alap)
      </text>

      <line x1={390} y1={148} x2={412} y2={148} stroke={TEAL} strokeWidth={2.6} />
      <text x={418} y={152} fontSize={11} fontWeight={700} fill={TEAL}>
        y = 0,5 · |x|
      </text>
      <text x={418} y={165} fontSize={9.5} fill={MUTED}>
        0 &lt; c &lt; 1: összenyomás
      </text>

      <rect x={388} y={178} width={130} height={28} rx={6} fill={LILAC} />
      <text x={453} y={196} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        (x; y) → (x; c · y)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Parabola csúcspontos alakja: a(x − u)² + v
// ─────────────────────────────────────────────────────────────

export function ParabolaVertexFormGraph() {
  const ox = 160;
  const oy = 148;
  const sx = 36;
  const sy = 20;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const basePts = samplePath((x) => x * x, -2.2, 2.2, 50, toX, toY);
  const finalPts = samplePath((x) => 2 * (x - 2) * (x - 2) - 3, 0.02, 3.98, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Parabola csúcspontos alakja: f(x) = 2(x − 2)² − 3 csúcspontja C(2; −3), tengelye x = 2"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Csúcspontos alak: g(x) = a · (x − u)² + v
      </text>

      {/* Rácsvonalak */}
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={224} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={76} y1={toY(yi)} x2={326} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={72} y1={oy} x2={334} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`340,${oy} 331,${oy - 4} 331,${oy + 4}`} fill={SLATE} />
      <text x={344} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={228} x2={ox} y2={36} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},30 ${ox - 4},39 ${ox + 4},39`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-3, -1, 2, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      {/* Szimmetriatengely x = 2 */}
      <line x1={toX(2)} y1={40} x2={toX(2)} y2={224} stroke={AMBER} strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={toX(2) + 5} y={54} fontSize={10} fontWeight={700} fill={AMBER}>
        x = 2
      </text>

      {/* Görbék */}
      <polyline points={basePts} fill="none" stroke={MUTED} strokeWidth={1.8} strokeDasharray="5 4" />
      <polyline points={finalPts} fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />

      {/* Kiemelt pontok */}
      <circle cx={toX(0)} cy={toY(0)} r={3.8} fill={MUTED} stroke="#ffffff" strokeWidth={1.2} />
      <circle cx={toX(2)} cy={toY(-3)} r={5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={toX(2) + 10} y={toY(-3) + 4} fontSize={10.5} fontWeight={700} fill={ROSE}>
        C(2; −3)
      </text>

      <circle cx={toX(1)} cy={toY(-1)} r={3.8} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
      <circle cx={toX(3)} cy={toY(-1)} r={3.8} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(3) + 8} y={toY(-1) + 4} fontSize={9.5} fontWeight={600} fill={INDIGO}>
        (3; −1)
      </text>

      {/* Paraméterkártya */}
      <rect x={366} y={44} width={162} height={184} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={447} y={64} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        g(x) = 2(x − 2)² − 3
      </text>

      <rect x={376} y={76} width={142} height={34} rx={7} fill={LILAC} />
      <text x={384} y={91} fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        a = 2 (nyújtás 2×)
      </text>
      <text x={384} y={104} fontSize={9.5} fill={SLATE}>
        a &gt; 0 → felfelé nyílik
      </text>

      <rect x={376} y={118} width={142} height={34} rx={7} fill={INDIGO_BG} />
      <text x={384} y={133} fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        u = 2 (jobbra 2)
      </text>
      <text x={384} y={146} fontSize={9.5} fill={SLATE}>
        szimmetriatengely: x = 2
      </text>

      <rect x={376} y={160} width={142} height={34} rx={7} fill={ROSE_BG} />
      <text x={384} y={175} fontSize={10} fontWeight={700} fill={ROSE}>
        v = −3 (lefelé 3)
      </text>
      <text x={384} y={188} fontSize={9.5} fill={SLATE}>
        minimuma: −3 (x = 2-nél)
      </text>

      <text x={447} y={214} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
        Csúcs: C(u; v) = (2; −3)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Tükrözések: −f(x) az x-tengelyre vs f(−x) az y-tengelyre
// ─────────────────────────────────────────────────────────────

export function AxisReflectionsGraph() {
  const ox = 215;
  const oy = 132;
  const sx = 34;
  const sy = 25;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const basePts = samplePath((x) => Math.sqrt(x) + 1, 0, 4.2, 60, toX, toY);
  const negOuterPts = samplePath((x) => -(Math.sqrt(x) + 1), 0, 4.2, 60, toX, toY);
  const negInnerPts = samplePath((x) => Math.sqrt(-x) + 1, -4.2, 0, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Tengelyes tükrözések: f(x) = √x + 1 görbéjének tükrözése az x-tengelyre (−f(x)) és az y-tengelyre (f(−x))"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Tükrözések: −f(x) az x-tengelyre, f(−x) az y-tengelyre
      </text>

      {/* Rácsvonalak */}
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={40} x2={toX(xi)} y2={224} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((yi) => (
        <line key={`gy-${yi}`} x1={68} y1={toY(yi)} x2={364} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={62} y1={oy} x2={370} y2={oy} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`376,${oy} 367,${oy - 4} 367,${oy + 4}`} fill={SLATE} />
      <text x={380} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={228} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={42} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {[-4, -2, 2, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-3, -1, 1, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      {/* Tükrözési összekötő vonalak (4; 3) → (4; −3) és (−4; 3) */}
      <line x1={toX(4)} y1={toY(3)} x2={toX(4)} y2={toY(-3)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={toX(4)} y1={toY(3)} x2={toX(-4)} y2={toY(3)} stroke={TEAL} strokeWidth={1.3} strokeDasharray="3 3" />

      {/* Görbék */}
      <polyline points={basePts} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={negOuterPts} fill="none" stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={negInnerPts} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />

      {/* Kiemelt pontok */}
      <circle cx={toX(4)} cy={toY(3)} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(4) - 4} y={toY(3) - 8} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
        (4; 3)
      </text>

      <circle cx={toX(4)} cy={toY(-3)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(4) - 4} y={toY(-3) + 15} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        (4; −3)
      </text>

      <circle cx={toX(-4)} cy={toY(3)} r={4.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(-4) + 6} y={toY(3) - 8} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        (−4; 3)
      </text>

      <circle cx={toX(0)} cy={toY(1)} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
      <circle cx={toX(0)} cy={toY(-1)} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />

      {/* Kártya jobbra */}
      <rect x={392} y={44} width={140} height={180} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={462} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Kétféle tükrözés
      </text>

      <rect x={400} y={74} width={124} height={36} rx={7} fill={INDIGO_BG} />
      <text x={408} y={89} fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        f(x) = √x + 1
      </text>
      <text x={408} y={102} fontSize={9.5} fill={SLATE}>
        kiinduló függvény
      </text>

      <rect x={400} y={118} width={124} height={44} rx={7} fill={ROSE_BG} />
      <text x={408} y={133} fontSize={10} fontWeight={700} fill={ROSE}>
        −f(x) (x-tengelyre)
      </text>
      <text x={408} y={146} fontSize={9.5} fill={SLATE}>
        (x; y) → (x; −y)
      </text>
      <text x={408} y={157} fontSize={9} fill={MUTED}>
        y előjele vált
      </text>

      <rect x={400} y={170} width={124} height={44} rx={7} fill={TEAL_BG} />
      <text x={408} y={185} fontSize={10} fontWeight={700} fill={TEAL}>
        f(−x) (y-tengelyre)
      </text>
      <text x={408} y={198} fontSize={9.5} fill={SLATE}>
        (x; y) → (−x; y)
      </text>
      <text x={408} y={209} fontSize={9} fill={MUTED}>
        x előjele vált
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Vízszintes nyújtás és összenyomás: f(c · x) (sin x vs sin 2x)
// ─────────────────────────────────────────────────────────────

export function HorizontalStretchSinGraph() {
  const ox = 56;
  const oy = 132;
  // x: 0..2π → 320px (π = 160px)
  const scaleX = 160 / Math.PI;
  const scaleY = 58;
  const toX = (x: number) => ox + x * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  const sin1 = samplePath((x) => Math.sin(x), 0, 2 * Math.PI, 100, toX, toY);
  const sin2 = samplePath((x) => Math.sin(2 * x), 0, 2 * Math.PI, 120, toX, toY);
  const sinHalf = samplePath((x) => Math.sin(0.5 * x), 0, 2 * Math.PI, 80, toX, toY);

  const ticks = [
    { val: Math.PI / 2, label: 'π/2' },
    { val: Math.PI, label: 'π' },
    { val: (3 * Math.PI) / 2, label: '3π/2' },
    { val: 2 * Math.PI, label: '2π' },
  ];

  return (
    <svg
      viewBox="0 0 540 242"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Vízszintes nyújtás és összenyomás: sin(x), sin(2x) és sin(0,5x) a [0; 2π] intervallumon"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Vízszintes összenyomás és nyújtás: y = f(c · x) (c &gt; 0)
      </text>

      {/* Rácsvonalak */}
      {ticks.map((t) => (
        <line key={t.label} x1={toX(t.val)} y1={48} x2={toX(t.val)} y2={212} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1].map((yi) => (
        <line key={`gy-${yi}`} x1={ox} y1={toY(yi)} x2={toX(2 * Math.PI) + 12} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={ox - 14} y1={oy} x2={toX(2 * Math.PI) + 18} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${toX(2 * Math.PI) + 24},${oy} ${toX(2 * Math.PI) + 15},${oy - 4} ${toX(2 * Math.PI) + 15},${oy + 4}`} fill={SLATE} />
      <text x={toX(2 * Math.PI) + 28} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={216} x2={ox} y2={44} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},38 ${ox - 4},47 ${ox + 4},47`} fill={SLATE} />
      <text x={ox - 14} y={48} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {ticks.map((t) => (
        <text key={`lbl-${t.label}`} x={toX(t.val)} y={oy + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {t.label}
        </text>
      ))}
      <text x={ox - 8} y={toY(1) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
        1
      </text>
      <text x={ox - 8} y={toY(-1) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
        −1
      </text>

      {/* Görbék */}
      <polyline points={sin1} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="5 4" />
      <polyline points={sin2} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={sinHalf} fill="none" stroke={TEAL} strokeWidth={2.4} strokeLinecap="round" />

      {/* Első maximum pontok kiemelése */}
      <circle cx={toX(Math.PI / 4)} cy={toY(1)} r={4.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(Math.PI / 4)} y={toY(1) - 9} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={PURPLE}>
        (π/4; 1)
      </text>

      <circle cx={toX(Math.PI / 2)} cy={toY(1)} r={4} fill={MUTED} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(Math.PI / 2)} y={toY(1) - 9} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={SLATE}>
        (π/2; 1)
      </text>

      <circle cx={toX(Math.PI)} cy={toY(1)} r={4.2} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(Math.PI)} y={toY(1) - 9} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
        (π; 1)
      </text>

      {/* Jelmagyarázat */}
      <rect x={410} y={44} width={122} height={176} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={471} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Periódus: T = 2π / c
      </text>

      <line x1={420} y1={84} x2={440} y2={84} stroke={PURPLE} strokeWidth={2.6} />
      <text x={446} y={88} fontSize={10.5} fontWeight={700} fill={PURPLE}>
        sin(2x)
      </text>
      <text x={420} y={102} fontSize={9.2} fill={MUTED}>
        összenyomás ½× (T = π)
      </text>

      <line x1={420} y1={122} x2={440} y2={122} stroke={MUTED} strokeWidth={2} strokeDasharray="4 3" />
      <text x={446} y={126} fontSize={10.5} fontWeight={600} fill={SLATE}>
        sin(x)
      </text>
      <text x={420} y={140} fontSize={9.2} fill={MUTED}>
        alapfüggvény (T = 2π)
      </text>

      <line x1={420} y1={160} x2={440} y2={160} stroke={TEAL} strokeWidth={2.4} />
      <text x={446} y={164} fontSize={10.5} fontWeight={700} fill={TEAL}>
        sin(0,5x)
      </text>
      <text x={420} y={178} fontSize={9.2} fill={MUTED}>
        nyújtás 2× (T = 4π)
      </text>

      <rect x={418} y={188} width={106} height={24} rx={6} fill={LILAC} />
      <text x={471} y={204} textAnchor="middle" fontSize={9.8} fontWeight={700} fill={DARK_PURPLE}>
        (x; y) → (x/c; y)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. |f(x)| transzformáció (az x-tengely alatti rész felhajtása — 2024-es emelt!)
// ─────────────────────────────────────────────────────────────

export function AbsOuterTransformGraph() {
  const ox = 165;
  const oy = 140;
  const sx = 38;
  const sy = 19;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const origBelow = samplePath((x) => (x - 1) * (x - 1) - 4, -1, 3, 50, toX, toY);
  const foldedUp = samplePath((x) => Math.abs((x - 1) * (x - 1) - 4), -1, 3, 50, toX, toY);
  const leftBranch = samplePath((x) => (x - 1) * (x - 1) - 4, -2.05, -1, 30, toX, toY);
  const rightBranch = samplePath((x) => (x - 1) * (x - 1) - 4, 3, 4.05, 30, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Abszolútérték-transzformáció: y = |x² − 2x − 3| grafikonja, az x-tengely alatti (−1; 3) szakasz felhajtása az x-tengelyre"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        y = |f(x)|: az x-tengely alatti rész felhajtása (2024-es emelt!)
      </text>

      {/* Rácsvonalak */}
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={36} x2={toX(xi)} y2={228} stroke={GRID} strokeWidth={1} />
      ))}
      {[-4, -3, -2, -1, 1, 2, 3, 4, 5].map((yi) => (
        <line key={`gy-${yi}`} x1={76} y1={toY(yi)} x2={330} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={70} y1={oy} x2={336} y2={oy} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`342,${oy} 333,${oy - 4} 333,${oy + 4}`} fill={SLATE} />
      <text x={346} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={232} x2={ox} y2={36} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`${ox},30 ${ox - 4},39 ${ox + 4},39`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-4, -2, 2, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      {/* Eredeti negatív rész (szaggatott rózsaszín) */}
      <polyline points={origBelow} fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5 4" />

      {/* Felhajtási nyíl (1; −4) → (1; 4) */}
      <line x1={toX(1)} y1={toY(-3.5)} x2={toX(1)} y2={toY(3.3)} stroke={AMBER} strokeWidth={2} />
      <polygon points={`${toX(1)},${toY(3.7)} ${toX(1) - 4.5},${toY(2.9)} ${toX(1) + 4.5},${toY(2.9)}`} fill={AMBER} />

      {/* Végleges |f(x)| görbe */}
      <polyline points={leftBranch} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />
      <polyline points={foldedUp} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />
      <polyline points={rightBranch} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Kiemelt pontok */}
      <circle cx={toX(-1)} cy={toY(0)} r={4.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={toX(3)} cy={toY(0)} r={4.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={toX(1)} cy={toY(-4)} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(1) + 10} y={toY(-4) + 4} fontSize={10} fontWeight={700} fill={ROSE}>
        (1; −4)
      </text>
      <circle cx={toX(1)} cy={toY(4)} r={4.8} fill={PURPLE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={toX(1) + 10} y={toY(4) - 4} fontSize={10} fontWeight={700} fill={PURPLE}>
        (1; 4)
      </text>

      {/* Magyarázó kártya */}
      <rect x={368} y={44} width={160} height={184} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={448} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        y = |x² − 2x − 3|
      </text>

      <rect x={378} y={76} width={140} height={42} rx={7} fill={LILAC} />
      <text x={386} y={91} fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        Ha f(x) ≥ 0: marad!
      </text>
      <text x={386} y={104} fontSize={9.3} fill={SLATE}>
        x ≤ −1 és x ≥ 3 ágak
      </text>
      <text x={386} y={114} fontSize={9.3} fill={SLATE}>
        változatlanok
      </text>

      <rect x={378} y={126} width={140} height={42} rx={7} fill={ROSE_BG} />
      <text x={386} y={141} fontSize={10} fontWeight={700} fill={ROSE}>
        Ha f(x) &lt; 0: tükrözés!
      </text>
      <text x={386} y={154} fontSize={9.3} fill={SLATE}>
        az x-tengelyre felhajtjuk
      </text>
      <text x={386} y={164} fontSize={9.3} fill={SLATE}>
        (1; −4) → (1; 4)
      </text>

      <rect x={378} y={176} width={140} height={40} rx={7} fill={TEAL_BG} />
      <text x={386} y={191} fontSize={10} fontWeight={700} fill={TEAL}>
        Töréspontok:
      </text>
      <text x={386} y={205} fontSize={9.3} fill={SLATE}>
        zérushelyeken (−1 és 3)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Több transzformáció sorrendje: f(2x − 4) = f(2(x − 2))
// ─────────────────────────────────────────────────────────────

export function TransformOrderFactoringGraph() {
  const ox = 66;
  const oy = 186;
  const sx = 42;
  const sy = 36;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const basePts = samplePath((x) => Math.sqrt(x), 0, 6.2, 60, toX, toY);
  const rightPts = samplePath((x) => Math.sqrt(2 * (x - 2)), 2, 6.2, 60, toX, toY);
  const wrongPts = samplePath((x) => Math.sqrt(2 * (x - 4)), 4, 6.2, 40, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Több transzformáció sorrendje: √(2x − 4) = √(2(x − 2)) kezdőpontja (2; 0), nem pedig (4; 0)"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Kiemelés fontossága: f(2x − 4) = f(2 · (x − 2))
      </text>

      {/* Rácsvonalak */}
      {[1, 2, 3, 4, 5, 6].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={44} x2={toX(xi)} y2={200} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3].map((yi) => (
        <line key={`gy-${yi}`} x1={ox} y1={toY(yi)} x2={toX(6.3)} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={ox - 14} y1={oy} x2={toX(6.4)} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${toX(6.4) + 6},${oy} ${toX(6.4) - 3},${oy - 4} ${toX(6.4) - 3},${oy + 4}`} fill={SLATE} />
      <text x={toX(6.4) + 10} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={204} x2={ox} y2={42} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},36 ${ox - 4},45 ${ox + 4},45`} fill={SLATE} />
      <text x={ox - 14} y={46} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {[1, 2, 3, 4, 5, 6].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi}
        </text>
      ))}
      {[1, 2, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi}
        </text>
      ))}

      {/* Görbék */}
      <polyline points={basePts} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="5 4" />
      <polyline points={rightPts} fill="none" stroke={TEAL} strokeWidth={2.8} strokeLinecap="round" />
      <polyline points={wrongPts} fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="4 4" />

      {/* Kezdőpontok */}
      <circle cx={toX(0)} cy={toY(0)} r={4} fill={MUTED} stroke="#ffffff" strokeWidth={1.2} />
      <circle cx={toX(2)} cy={toY(0)} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={1.4} />
      <text x={toX(2)} y={oy + 30} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Helyes: (2; 0)
      </text>

      <circle cx={toX(4)} cy={toY(0)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={toX(4)} y={oy + 30} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        Hibás: (4; 0)
      </text>

      {/* Kiemelt pont (4; 2) a helyes görbén */}
      <circle cx={toX(4)} cy={toY(2)} r={4.2} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      <text x={toX(4) - 8} y={toY(2) - 8} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TEAL}>
        (4; 2)
      </text>

      {/* Magyarázó panel jobbra */}
      <rect x={364} y={44} width={164} height={186} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={446} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Két helyes lépéssor
      </text>

      <rect x={374} y={74} width={144} height={54} rx={7} fill={TEAL_BG} />
      <text x={382} y={89} fontSize={10} fontWeight={700} fill={TEAL}>
        1. módszer (kiemelés):
      </text>
      <text x={382} y={103} fontSize={9.3} fill={SLATE}>
        √x → √(2x) (összenyom ½×)
      </text>
      <text x={382} y={117} fontSize={9.3} fill={SLATE}>
        → √(2(x − 2)) (jobbra 2)
      </text>

      <rect x={374} y={136} width={144} height={46} rx={7} fill={AMBER_BG} />
      <text x={382} y={151} fontSize={10} fontWeight={700} fill={AMBER}>
        Ellenőrzés behelyettesítéssel:
      </text>
      <text x={382} y={165} fontSize={9.3} fill={SLATE}>
        2x − 4 = 0 ⇒ x = 2 ✓
      </text>
      <text x={382} y={177} fontSize={9.3} fill={SLATE}>
        x = 4 ⇒ √(8 − 4) = 2 ✓
      </text>

      <text x={446} y={204} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        Szaggatott piros: √(2(x − 4))
      </text>
      <text x={446} y={217} textAnchor="middle" fontSize={9} fill={MUTED}>
        (a −4 nem 4 egység eltolás!)
      </text>
    </svg>
  );
}
