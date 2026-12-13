/** 12.4 Trigonometrikus függvények és egyenletek – 8 egyedi SVG-ábra (0 nyers ^ és _). */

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
// 1. A sin x függvény grafikonja és fő jellemzői
// ─────────────────────────────────────────────────────────────

export function SinFunctionGraph() {
  const ox = 170;
  const oy = 128;
  const pxPerPi = 104;
  const sy = 56;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;

  const curvePts = samplePath(Math.sin, -Math.PI, 2.25 * Math.PI, 120, toX, toY);
  const ticks: Array<{ rad: number; label: string }> = [
    { rad: -Math.PI, label: '−π' },
    { rad: -Math.PI / 2, label: '−π/2' },
    { rad: Math.PI / 2, label: 'π/2' },
    { rad: Math.PI, label: 'π' },
    { rad: (3 * Math.PI) / 2, label: '3π/2' },
    { rad: 2 * Math.PI, label: '2π' },
  ];

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az y = sin x függvény grafikonja a [−π; 2π] tartományon, kiemelve a zérushelyeket, a maximumot, a minimumot és a 2π periódust"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Az y = sin x függvény grafikonja (T = 2π, R = [−1; 1])
      </text>

      {/* Értékkészlet sáv [-1; 1] */}
      <rect
        x={56}
        y={toY(1)}
        width={420}
        height={toY(-1) - toY(1)}
        fill={LILAC}
        opacity={0.32}
      />
      <line x1={56} y1={toY(1)} x2={476} y2={toY(1)} stroke={PURPLE} strokeWidth={1} strokeDasharray="4 4" opacity={0.5} />
      <line x1={56} y1={toY(-1)} x2={476} y2={toY(-1)} stroke={PURPLE} strokeWidth={1} strokeDasharray="4 4" opacity={0.5} />

      {/* Függőleges rácsvonalak */}
      {ticks.map((t) => (
        <line key={t.label} x1={toX(t.rad)} y1={44} x2={toX(t.rad)} y2={208} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={52} y1={oy} x2={482} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`488,${oy} 479,${oy - 4} 479,${oy + 4}`} fill={SLATE} />
      <text x={494} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={212} x2={ox} y2={42} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},36 ${ox - 4},45 ${ox + 4},45`} fill={SLATE} />
      <text x={ox - 14} y={46} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálafeliratok */}
      {ticks.map((t) => (
        <text key={`tx-${t.label}`} x={toX(t.rad)} y={oy + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {t.label}
        </text>
      ))}
      <text x={ox - 8} y={toY(1) + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={SLATE}>
        1
      </text>
      <text x={ox - 8} y={toY(-1) + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={SLATE}>
        −1
      </text>

      {/* Szinuszgörbe */}
      <polyline points={curvePts} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Kiemelt pontok: zérushelyek, max, min */}
      <circle cx={toX(0)} cy={toY(0)} r={4} fill={SLATE} />
      <circle cx={toX(Math.PI)} cy={toY(0)} r={4} fill={SLATE} />
      <circle cx={toX(2 * Math.PI)} cy={toY(0)} r={4} fill={SLATE} />

      <circle cx={toX(Math.PI / 2)} cy={toY(1)} r={4.5} fill={TEAL} />
      <text x={toX(Math.PI / 2)} y={toY(1) - 10} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        max (π/2; 1)
      </text>

      <circle cx={toX((3 * Math.PI) / 2)} cy={toY(-1)} r={4.5} fill={ROSE} />
      <text x={toX((3 * Math.PI) / 2)} y={toY(-1) + 18} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        min (3π/2; −1)
      </text>

      {/* Periódus jelölés */}
      <line x1={toX(0)} y1={226} x2={toX(2 * Math.PI)} y2={226} stroke={DARK_PURPLE} strokeWidth={1.6} />
      <line x1={toX(0)} y1={221} x2={toX(0)} y2={231} stroke={DARK_PURPLE} strokeWidth={1.6} />
      <line x1={toX(2 * Math.PI)} y1={221} x2={toX(2 * Math.PI)} y2={231} stroke={DARK_PURPLE} strokeWidth={1.6} />
      <rect x={toX(Math.PI) - 42} y={217} width={84} height={18} rx={4} fill={LILAC} />
      <text x={toX(Math.PI)} y={230} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        T = 2π periódus
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. A cos x függvény grafikonja és kapcsolata a sin x-szel
// ─────────────────────────────────────────────────────────────

export function CosFunctionGraph() {
  const ox = 170;
  const oy = 128;
  const pxPerPi = 104;
  const sy = 56;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;

  const cosPts = samplePath(Math.cos, -Math.PI, 2.25 * Math.PI, 120, toX, toY);
  const sinPts = samplePath(Math.sin, -Math.PI, 2.25 * Math.PI, 120, toX, toY);
  const ticks: Array<{ rad: number; label: string }> = [
    { rad: -Math.PI, label: '−π' },
    { rad: -Math.PI / 2, label: '−π/2' },
    { rad: Math.PI / 2, label: 'π/2' },
    { rad: Math.PI, label: 'π' },
    { rad: (3 * Math.PI) / 2, label: '3π/2' },
    { rad: 2 * Math.PI, label: '2π' },
  ];

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az y = cos x függvény grafikonja, páros szimmetriája az y-tengelyre és összehasonlítása a szaggatott sin x görbével"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Az y = cos x függvény grafikonja (páros, T = 2π)
      </text>

      <rect x={56} y={toY(1)} width={420} height={toY(-1) - toY(1)} fill={INDIGO_BG} opacity={0.32} />
      {ticks.map((t) => (
        <line key={t.label} x1={toX(t.rad)} y1={44} x2={toX(t.rad)} y2={208} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={52} y1={oy} x2={482} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`488,${oy} 479,${oy - 4} 479,${oy + 4}`} fill={SLATE} />
      <text x={494} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={212} x2={ox} y2={42} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},36 ${ox - 4},45 ${ox + 4},45`} fill={SLATE} />
      <text x={ox - 14} y={46} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {ticks.map((t) => (
        <text key={`tx-${t.label}`} x={toX(t.rad)} y={oy + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {t.label}
        </text>
      ))}
      <text x={ox - 8} y={toY(1) + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={SLATE}>
        1
      </text>
      <text x={ox - 8} y={toY(-1) + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={SLATE}>
        −1
      </text>

      {/* Halvány sin x összehasonlításnak */}
      <polyline points={sinPts} fill="none" stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.65} />

      {/* Koszinuszgörbe */}
      <polyline points={cosPts} fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />

      {/* Kiemelt pontok */}
      <circle cx={toX(0)} cy={toY(1)} r={4.5} fill={TEAL} />
      <text x={toX(0) + 36} y={toY(1) - 9} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        max (0; 1)
      </text>

      <circle cx={toX(Math.PI)} cy={toY(-1)} r={4.5} fill={ROSE} />
      <text x={toX(Math.PI)} y={toY(-1) + 18} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        min (π; −1)
      </text>

      <circle cx={toX(Math.PI / 2)} cy={toY(0)} r={4} fill={SLATE} />
      <circle cx={toX((3 * Math.PI) / 2)} cy={toY(0)} r={4} fill={SLATE} />

      {/* Jelmagyarázat */}
      <rect x={286} y={214} width={218} height={24} rx={5} fill="#f8fafc" stroke={GRID} />
      <line x1={296} y1={226} x2={318} y2={226} stroke={INDIGO} strokeWidth={2.6} />
      <text x={324} y={230} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        cos x
      </text>
      <line x1={374} y1={226} x2={396} y2={226} stroke={MUTED} strokeWidth={1.8} strokeDasharray="4 3" />
      <text x={402} y={230} fontSize={10.5} fill={MUTED}>
        sin x (eltolva π/2-vel)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. A sin x = 1/2 egyenlet megoldása egységkörön és grafikonon
// ─────────────────────────────────────────────────────────────

export function SinEquationGraph() {
  // Bal oldal: egységkör
  const cx = 112;
  const cy = 132;
  const r = 68;
  const a1 = Math.PI / 6;
  const a2 = (5 * Math.PI) / 6;
  const p1x = cx + r * Math.cos(a1);
  const p1y = cy - r * Math.sin(a1);
  const p2x = cx + r * Math.cos(a2);
  const p2y = cy - r * Math.sin(a2);

  // Jobb oldal: sin x grafikon [0; 2π]
  const ox = 250;
  const oy = 132;
  const pxPerPi = 118;
  const sy = 64;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const sinPts = samplePath(Math.sin, 0, 2 * Math.PI, 90, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A sin x = 1/2 egyenlet két megoldása [0; 2π]-n az egységkörön és a sin x grafikonon: π/6 és 5π/6"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        A sin x = 1/2 egyenlet két gyöke [0; 2π]-n: x₁ = π/6 és x₂ = π − π/6 = 5π/6
      </text>

      {/* Bal oldal: egységkör */}
      <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke={SLATE} strokeWidth={1.5} />
      <line x1={cx - r - 18} y1={cy} x2={cx + r + 18} y2={cy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={cx} y1={cy + r + 18} x2={cx} y2={cy - r - 18} stroke={SLATE} strokeWidth={1.3} />
      <text x={cx + r + 12} y={cy + 14} fontSize={10} fill={MUTED}>
        cos
      </text>
      <text x={cx + 6} y={cy - r - 10} fontSize={10} fill={MUTED}>
        sin
      </text>

      {/* Vízszintes y = 1/2 egyenes az egységkörön */}
      <line x1={cx - r - 14} y1={p1y} x2={cx + r + 14} y2={p1y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={cx - 4} y={p1y - 6} textAnchor="end" fontSize={10} fontWeight={700} fill={ROSE}>
        1/2
      </text>

      {/* Sugarak és szögek */}
      <line x1={cx} y1={cy} x2={p1x} y2={p1y} stroke={PURPLE} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={p2x} y2={p2y} stroke={TEAL} strokeWidth={2} />
      <circle cx={p1x} cy={p1y} r={4.5} fill={PURPLE} />
      <circle cx={p2x} cy={p2y} r={4.5} fill={TEAL} />

      <text x={p1x + 8} y={p1y - 4} fontSize={10.5} fontWeight={700} fill={PURPLE}>
        π/6
      </text>
      <text x={p2x - 8} y={p2y - 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TEAL}>
        5π/6
      </text>
      <text x={cx} y={226} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        y = 1/2 vízszintes egyenes
      </text>

      {/* Jobb oldal: grafikon */}
      <line x1={ox - 10} y1={oy} x2={toX(2 * Math.PI) + 18} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${toX(2 * Math.PI) + 23},${oy} ${toX(2 * Math.PI) + 15},${oy - 4} ${toX(2 * Math.PI) + 15},${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={oy + sy + 14} x2={ox} y2={oy - sy - 16} stroke={SLATE} strokeWidth={1.5} />

      <line x1={ox} y1={toY(0.5)} x2={toX(2 * Math.PI) + 8} y2={toY(0.5)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={ox - 6} y={toY(0.5) + 3.5} textAnchor="end" fontSize={10} fontWeight={700} fill={ROSE}>
        1/2
      </text>

      <polyline points={sinPts} fill="none" stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />

      {/* Metszéspontok vetítése */}
      <line x1={toX(a1)} y1={toY(0.5)} x2={toX(a1)} y2={oy} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={toX(a2)} y1={toY(0.5)} x2={toX(a2)} y2={oy} stroke={TEAL} strokeWidth={1.4} strokeDasharray="3 3" />
      <circle cx={toX(a1)} cy={toY(0.5)} r={4.5} fill={PURPLE} />
      <circle cx={toX(a2)} cy={toY(0.5)} r={4.5} fill={TEAL} />

      <text x={toX(a1)} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        π/6
      </text>
      <text x={toX(a2)} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        5π/6
      </text>
      <text x={toX(Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        π
      </text>
      <text x={toX(2 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        2π
      </text>
      <text x={toX(Math.PI)} y={226} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Metszéspontok az y = 1/2 egyenessel
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. A cos x = 1/2 egyenlet megoldása egységkörön és grafikonon
// ─────────────────────────────────────────────────────────────

export function CosEquationGraph() {
  const cx = 112;
  const cy = 132;
  const r = 68;
  const a1 = Math.PI / 3;
  const a2 = (5 * Math.PI) / 3;
  const p1x = cx + r * Math.cos(a1);
  const p1y = cy - r * Math.sin(a1);
  const p2x = cx + r * Math.cos(a2);
  const p2y = cy - r * Math.sin(a2);

  const ox = 250;
  const oy = 132;
  const pxPerPi = 118;
  const sy = 64;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const cosPts = samplePath(Math.cos, 0, 2 * Math.PI, 90, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A cos x = 1/2 egyenlet két megoldása [0; 2π]-n az egységkörön és a cos x grafikonon: π/3 és 5π/3"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        A cos x = 1/2 egyenlet két gyöke [0; 2π]-n: x₁ = π/3 és x₂ = 2π − π/3 = 5π/3
      </text>

      {/* Bal oldal: egységkör */}
      <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke={SLATE} strokeWidth={1.5} />
      <line x1={cx - r - 18} y1={cy} x2={cx + r + 18} y2={cy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={cx} y1={cy + r + 18} x2={cx} y2={cy - r - 18} stroke={SLATE} strokeWidth={1.3} />
      <text x={cx + r + 12} y={cy + 14} fontSize={10} fill={MUTED}>
        cos
      </text>
      <text x={cx + 6} y={cy - r - 10} fontSize={10} fill={MUTED}>
        sin
      </text>

      {/* Függőleges x = 1/2 egyenes az egységkörön */}
      <line x1={p1x} y1={cy - r - 12} x2={p1x} y2={cy + r + 12} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={p1x + 5} y={cy + 12} fontSize={10} fontWeight={700} fill={ROSE}>
        1/2
      </text>

      <line x1={cx} y1={cy} x2={p1x} y2={p1y} stroke={INDIGO} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={p2x} y2={p2y} stroke={AMBER} strokeWidth={2} />
      <circle cx={p1x} cy={p1y} r={4.5} fill={INDIGO} />
      <circle cx={p2x} cy={p2y} r={4.5} fill={AMBER} />

      <text x={p1x + 8} y={p1y - 4} fontSize={10.5} fontWeight={700} fill={INDIGO}>
        π/3
      </text>
      <text x={p2x + 8} y={p2y + 12} fontSize={10.5} fontWeight={700} fill={AMBER}>
        −π/3 (5π/3)
      </text>
      <text x={cx} y={226} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        x = 1/2 függőleges egyenes
      </text>

      {/* Jobb oldal: cos grafikon */}
      <line x1={ox - 10} y1={oy} x2={toX(2 * Math.PI) + 18} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${toX(2 * Math.PI) + 23},${oy} ${toX(2 * Math.PI) + 15},${oy - 4} ${toX(2 * Math.PI) + 15},${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={oy + sy + 14} x2={ox} y2={oy - sy - 16} stroke={SLATE} strokeWidth={1.5} />

      <line x1={ox} y1={toY(0.5)} x2={toX(2 * Math.PI) + 8} y2={toY(0.5)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={ox - 6} y={toY(0.5) + 3.5} textAnchor="end" fontSize={10} fontWeight={700} fill={ROSE}>
        1/2
      </text>

      <polyline points={cosPts} fill="none" stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />

      <line x1={toX(a1)} y1={toY(0.5)} x2={toX(a1)} y2={oy} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={toX(a2)} y1={toY(0.5)} x2={toX(a2)} y2={oy} stroke={AMBER} strokeWidth={1.4} strokeDasharray="3 3" />
      <circle cx={toX(a1)} cy={toY(0.5)} r={4.5} fill={INDIGO} />
      <circle cx={toX(a2)} cy={toY(0.5)} r={4.5} fill={AMBER} />

      <text x={toX(a1)} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        π/3
      </text>
      <text x={toX(Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        π
      </text>
      <text x={toX(a2)} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        5π/3
      </text>
      <text x={toX(2 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        2π
      </text>
      <text x={toX(Math.PI)} y={226} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Szimmetria x = π-re: x₁ + x₂ = 2π
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Nevezetes tengelypontok az egységkörön (0, 1, −1)
// ─────────────────────────────────────────────────────────────

export function SpecialValuesUnitCircleGraph() {
  const cx = 148;
  const cy = 128;
  const r = 74;

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az egységkör négy tengelypontja a 0, 1 és −1 értékű szinusz- és koszinuszegyenletek gyors leolvasásához"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Tengelypontok az egységkörön: sin x és cos x értékei 0, 1, −1
      </text>

      {/* Egységkör */}
      <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke={SLATE} strokeWidth={1.6} />
      <line x1={cx - r - 24} y1={cy} x2={cx + r + 24} y2={cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cx} y1={cy + r + 24} x2={cx} y2={cy - r - 24} stroke={SLATE} strokeWidth={1.4} />

      {/* 4 tengelypont */}
      <circle cx={cx + r} cy={cy} r={5.5} fill={INDIGO} />
      <text x={cx + r + 10} y={cy - 6} fontSize={11} fontWeight={700} fill={INDIGO}>
        (1; 0)
      </text>
      <text x={cx + r + 10} y={cy + 12} fontSize={10} fill={MUTED}>
        0 vagy 2π
      </text>

      <circle cx={cx} cy={cy - r} r={5.5} fill={TEAL} />
      <text x={cx + 10} y={cy - r - 6} fontSize={11} fontWeight={700} fill={TEAL}>
        (0; 1) → π/2
      </text>

      <circle cx={cx - r} cy={cy} r={5.5} fill={ROSE} />
      <text x={cx - r - 10} y={cy - 6} textAnchor="end" fontSize={11} fontWeight={700} fill={ROSE}>
        (−1; 0)
      </text>
      <text x={cx - r - 10} y={cy + 12} textAnchor="end" fontSize={10} fill={MUTED}>
        π (180°)
      </text>

      <circle cx={cx} cy={cy + r} r={5.5} fill={PURPLE} />
      <text x={cx + 10} y={cy + r + 16} fontSize={11} fontWeight={700} fill={PURPLE}>
        (0; −1) → 3π/2 (vagy −π/2)
      </text>

      {/* Jobb oldali gyors összefoglaló kártya */}
      <rect x={286} y={48} width={232} height={164} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={302} y={70} fontSize={11.5} fontWeight={700} fill={SLATE}>
        Egyetlen sorozat (nincs ± vagy π − α!):
      </text>
      <text x={302} y={94} fontSize={11} fill={TEAL} fontWeight={600}>
        sin x = 1   ⇔  x = π/2 + 2kπ
      </text>
      <text x={302} y={114} fontSize={11} fill={PURPLE} fontWeight={600}>
        sin x = −1  ⇔  x = −π/2 + 2kπ
      </text>
      <text x={302} y={134} fontSize={11} fill={SLATE} fontWeight={600}>
        sin x = 0   ⇔  x = kπ  (periódus: π!)
      </text>
      <line x1={302} y1={144} x2={502} y2={144} stroke={GRID} strokeWidth={1} />
      <text x={302} y={164} fontSize={11} fill={INDIGO} fontWeight={600}>
        cos x = 1   ⇔  x = 2kπ
      </text>
      <text x={302} y={184} fontSize={11} fill={ROSE} fontWeight={600}>
        cos x = −1  ⇔  x = π + 2kπ
      </text>
      <text x={302} y={204} fontSize={11} fill={SLATE} fontWeight={600}>
        cos x = 0   ⇔  x = π/2 + kπ  (periódus: π!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. A tg x függvény grafikonja, aszimptotái és a tg x = 1 egyenlet
// ─────────────────────────────────────────────────────────────

export function TanFunctionGraph() {
  const ox = 250;
  const oy = 132;
  const pxPerPi = 132;
  const sy = 28;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;

  const eps = 0.28;
  const branchLeft = samplePath(Math.tan, -1.5 * Math.PI + eps, -0.5 * Math.PI - eps, 50, toX, toY);
  const branchMid = samplePath(Math.tan, -0.5 * Math.PI + eps, 0.5 * Math.PI - eps, 50, toX, toY);
  const branchRight = samplePath(Math.tan, 0.5 * Math.PI + eps, 1.5 * Math.PI - eps, 50, toX, toY);
  const asymptotes = [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI];

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az y = tg x függvény grafikonja függőleges aszimptotákkal x = π/2 + kπ helyeken és a tg x = 1 egyenlet megoldásaival"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Az y = tg x függvény grafikonja (T = π, aszimptoták: π/2 + kπ)
      </text>

      {/* Aszimptoták */}
      {asymptotes.map((a, idx) => (
        <line
          key={`asym-${idx}`}
          x1={toX(a)}
          y1={36}
          x2={toX(a)}
          y2={216}
          stroke={ROSE}
          strokeWidth={1.5}
          strokeDasharray="5 4"
          opacity={0.75}
        />
      ))}

      {/* Tengelyek */}
      <line x1={38} y1={oy} x2={492} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`498,${oy} 489,${oy - 4} 489,${oy + 4}`} fill={SLATE} />
      <text x={504} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={218} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={42} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* y = 1 egyenes a tg x = 1 egyenlethez */}
      <line x1={42} y1={toY(1)} x2={486} y2={toY(1)} stroke={TEAL} strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={ox - 8} y={toY(1) - 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TEAL}>
        y = 1
      </text>

      {/* Tangens ágak */}
      <polyline points={branchLeft} fill="none" stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />
      <polyline points={branchMid} fill="none" stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />
      <polyline points={branchRight} fill="none" stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />

      {/* Metszéspontok: −3π/4, π/4, 5π/4 */}
      {[-0.75 * Math.PI, 0.25 * Math.PI, 1.25 * Math.PI].map((sol, idx) => (
        <circle key={`sol-${idx}`} cx={toX(sol)} cy={toY(1)} r={4.5} fill={TEAL} />
      ))}

      {/* Tengelyfeliratok */}
      <text x={toX(-Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        −π
      </text>
      <text x={toX(-0.5 * Math.PI) + 12} y={oy + 15} textAnchor="middle" fontSize={10} fontWeight={600} fill={ROSE}>
        −π/2
      </text>
      <text x={toX(0.5 * Math.PI) + 10} y={oy + 15} textAnchor="middle" fontSize={10} fontWeight={600} fill={ROSE}>
        π/2
      </text>
      <text x={toX(Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        π
      </text>
      <text x={toX(0.25 * Math.PI)} y={toY(1) - 10} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        π/4
      </text>
      <text x={toX(1.25 * Math.PI)} y={toY(1) - 10} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        5π/4
      </text>

      <rect x={148} y={220} width={244} height={22} rx={5} fill={TEAL_BG} />
      <text x={270} y={235} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        tg x = 1  ⇔  x = π/4 + kπ  (egyetlen sorozat!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Transzformált szinuszfüggvény: f(x) = 2·sin(2x) + 1
// ─────────────────────────────────────────────────────────────

export function TransformedSinGraph() {
  const ox = 86;
  const oy = 166;
  const pxPerPi = 185;
  const sy = 36;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;

  const basePts = samplePath(Math.sin, 0, 2 * Math.PI, 100, toX, toY);
  const transPts = samplePath((x) => 2 * Math.sin(2 * x) + 1, 0, 2 * Math.PI, 140, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A transzformált f(x) = 2·sin(2x) + 1 függvény grafikonja összehasonlítva a sin x görbével, amplitúdó A = 2, középvonal y = 1, periódus T = π"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Transzformált szinusz: f(x) = 2·sin(2x) + 1  (A = 2, T = π, d = 1)
      </text>

      {/* Értékkészlet sáv [-1; 3] */}
      <rect x={ox} y={toY(3)} width={toX(2 * Math.PI) - ox} height={toY(-1) - toY(3)} fill={LILAC} opacity={0.28} />
      {/* Középvonal y = 1 */}
      <line x1={ox} y1={toY(1)} x2={toX(2 * Math.PI) + 10} y2={toY(1)} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4" />
      <text x={toX(2 * Math.PI) + 14} y={toY(1) + 4} fontSize={10} fontWeight={700} fill={AMBER}>
        y = 1
      </text>

      {/* Tengelyek */}
      <line x1={58} y1={oy} x2={toX(2 * Math.PI) + 22} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${toX(2 * Math.PI) + 28},${oy} ${toX(2 * Math.PI) + 19},${oy - 4} ${toX(2 * Math.PI) + 19},${oy + 4}`} fill={SLATE} />
      <text x={toX(2 * Math.PI) + 32} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={220} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={42} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skála */}
      {[-1, 1, 2, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={SLATE}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}
      <text x={toX(Math.PI / 2)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        π/2
      </text>
      <text x={toX(Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        π
      </text>
      <text x={toX(1.5 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        3π/2
      </text>
      <text x={toX(2 * Math.PI)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
        2π
      </text>

      {/* Alap sin x */}
      <polyline points={basePts} fill="none" stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 4" />
      {/* Transzformált görbe */}
      <polyline points={transPts} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Amplitúdó nyíl */}
      <line x1={toX(Math.PI / 4)} y1={toY(1)} x2={toX(Math.PI / 4)} y2={toY(3)} stroke={TEAL} strokeWidth={2} />
      <circle cx={toX(Math.PI / 4)} cy={toY(3)} r={4} fill={TEAL} />
      <text x={toX(Math.PI / 4) + 10} y={toY(2.1)} fontSize={10.5} fontWeight={700} fill={TEAL}>
        A = 2
      </text>

      {/* Periódus T = π */}
      <line x1={toX(0)} y1={228} x2={toX(Math.PI)} y2={228} stroke={DARK_PURPLE} strokeWidth={1.6} />
      <line x1={toX(0)} y1={223} x2={toX(0)} y2={233} stroke={DARK_PURPLE} strokeWidth={1.6} />
      <line x1={toX(Math.PI)} y1={223} x2={toX(Math.PI)} y2={233} stroke={DARK_PURPLE} strokeWidth={1.6} />
      <rect x={toX(Math.PI / 2) - 48} y={219} width={96} height={18} rx={4} fill={LILAC} />
      <text x={toX(Math.PI / 2)} y={232} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        T = 2π/2 = π
      </text>

      {/* Értékkészlet címke */}
      <rect x={324} y={219} width={156} height={18} rx={4} fill={AMBER_BG} />
      <text x={402} y={232} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        R = [1−2; 1+2] = [−1; 3]
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Trigonometrikus egyenlőtlenség: sin x > 1/2 a [0; 2π]-n
// ─────────────────────────────────────────────────────────────

export function TrigInequalityGraph() {
  const cx = 112;
  const cy = 132;
  const r = 68;
  const a1 = Math.PI / 6;
  const a2 = (5 * Math.PI) / 6;
  const p1x = cx + r * Math.cos(a1);
  const p1y = cy - r * Math.sin(a1);
  const p2x = cx + r * Math.cos(a2);
  const p2y = cy - r * Math.sin(a2);

  // Ív az egységkörön π/6 és 5π/6 között
  const arcPath = `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;

  const ox = 250;
  const oy = 132;
  const pxPerPi = 118;
  const sy = 64;
  const toX = (rad: number) => ox + (rad / Math.PI) * pxPerPi;
  const toY = (y: number) => oy - y * sy;
  const sinPts = samplePath(Math.sin, 0, 2 * Math.PI, 90, toX, toY);
  const hiPts = samplePath(Math.sin, a1, a2, 40, toX, toY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A sin x > 1/2 egyenlőtlenség megoldáshalmaza [0; 2π]-n: a nyílt ]π/6; 5π/6[ intervallum az egységkörön és a grafikonon"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Egyenlőtlenség: sin x &gt; 1/2 a [0; 2π]-n  ⇒  x ∈ ]π/6; 5π/6[
      </text>

      {/* Bal oldal: egységkör */}
      <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke={GRID} strokeWidth={2} />
      <line x1={cx - r - 18} y1={cy} x2={cx + r + 18} y2={cy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={cx} y1={cy + r + 18} x2={cx} y2={cy - r - 18} stroke={SLATE} strokeWidth={1.3} />
      <line x1={cx - r - 14} y1={p1y} x2={cx + r + 14} y2={p1y} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />

      {/* Kiemelt felső ív */}
      <path d={arcPath} fill="none" stroke={TEAL} strokeWidth={4.2} strokeLinecap="round" />
      {/* Nyitott végpontok */}
      <circle cx={p1x} cy={p1y} r={4.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.2} />
      <circle cx={p2x} cy={p2y} r={4.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.2} />

      <text x={p1x + 8} y={p1y - 4} fontSize={10.5} fontWeight={700} fill={TEAL}>
        π/6
      </text>
      <text x={p2x - 8} y={p2y - 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TEAL}>
        5π/6
      </text>
      <text x={cx} y={226} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        y &gt; 1/2 feletti körív (nyitott)
      </text>

      {/* Jobb oldal: grafikon */}
      <rect x={toX(a1)} y={oy - sy - 8} width={toX(a2) - toX(a1)} height={sy + 8} fill={TEAL_BG} opacity={0.45} />
      <line x1={ox - 10} y1={oy} x2={toX(2 * Math.PI) + 18} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${toX(2 * Math.PI) + 23},${oy} ${toX(2 * Math.PI) + 15},${oy - 4} ${toX(2 * Math.PI) + 15},${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={oy + sy + 14} x2={ox} y2={oy - sy - 16} stroke={SLATE} strokeWidth={1.5} />

      <line x1={ox} y1={toY(0.5)} x2={toX(2 * Math.PI) + 8} y2={toY(0.5)} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <text x={ox - 6} y={toY(0.5) + 3.5} textAnchor="end" fontSize={10} fontWeight={700} fill={ROSE}>
        1/2
      </text>

      <polyline points={sinPts} fill="none" stroke={MUTED} strokeWidth={1.8} />
      <polyline points={hiPts} fill="none" stroke={TEAL} strokeWidth={3.2} strokeLinecap="round" />

      {/* Megoldásintervallum az x-tengelyen */}
      <line x1={toX(a1)} y1={oy} x2={toX(a2)} y2={oy} stroke={TEAL} strokeWidth={4} />
      <circle cx={toX(a1)} cy={toY(0.5)} r={4.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.2} />
      <circle cx={toX(a2)} cy={toY(0.5)} r={4.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.2} />
      <circle cx={toX(a1)} cy={oy} r={4} fill="#ffffff" stroke={TEAL} strokeWidth={2} />
      <circle cx={toX(a2)} cy={oy} r={4} fill="#ffffff" stroke={TEAL} strokeWidth={2} />

      <text x={toX(a1)} y={oy + 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        π/6
      </text>
      <text x={toX(a2)} y={oy + 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        5π/6
      </text>
      <text x={toX(Math.PI)} y={oy + 16} textAnchor="middle" fontSize={10} fill={MUTED}>
        π
      </text>
      <text x={toX(2 * Math.PI)} y={oy + 16} textAnchor="middle" fontSize={10} fill={MUTED}>
        2π
      </text>
      <rect x={toX(a1) - 6} y={214} width={toX(a2) - toX(a1) + 12} height={20} rx={4} fill={ROSE_BG} />
      <text x={toX(Math.PI / 2)} y={228} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        ]π/6; 5π/6[
      </text>
    </svg>
  );
}
