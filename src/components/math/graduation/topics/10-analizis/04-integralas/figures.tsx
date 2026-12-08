/** 10.4 Integrálszámítás (emelt szint) – egyedi SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** Nyílhegy (x1, y1) -> (x2, y2) szakaszhoz, a hegy (x2, y2)-nél áll. */
function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.8) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 7;
  const hy = y2 - uy * 7;
  const px = -uy * 3.8;
  const py = ux * 3.8;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/** Sima görbe mintavételezése (xMin..xMax tartományon). */
function samplePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  steps = 60,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = fn(x);
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
  }
  return pts.join(' ');
}

/** Görbe alatti zárt poligon az x-tengelyig. */
function areaPath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  steps = 48,
): string {
  const y0 = toY(0).toFixed(1);
  const parts = [`M ${toX(xMin).toFixed(1)} ${y0}`];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    parts.push(`L ${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`);
  }
  parts.push(`L ${toX(xMax).toFixed(1)} ${y0} Z`);
  return parts.join(' ');
}

// ─────────────────────────────────────────────────────────────
// 1. Deriválás vs integrálás + F(x) + C függvénycsalád
// ─────────────────────────────────────────────────────────────

export function DerivativeIntegralFamilyFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 395;
  const oy = 148;
  const sx = 38;
  const sy = 16;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const cValues = [
    { c: 2, color: EMERALD, label: 'x² + 2' },
    { c: 0, color: PURPLE, label: 'x²' },
    { c: -2, color: INDIGO, label: 'x² − 2' },
  ];

  return (
    <svg
      viewBox="0 0 540 245"
      role="img"
      aria-label="Deriválás és integrálás kapcsolata, valamint az F(x) = x² + C primitív függvénycsalád függőleges eltolásai"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={229} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Bal panel: inverz műveletek */}
      <text x={130} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Egymás inverz műveletei
      </text>

      <rect x={30} y={50} width={200} height={46} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={130} y={70} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        F(x) = x² + C
      </text>
      <text x={130} y={86} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        primitív függvénycsalád
      </text>

      {/* Lefelé: deriválás */}
      {arrowLine(82, 98, 82, 152, ROSE, 2)}
      <text x={74} y={122} textAnchor="end" fontSize={11} fontWeight={700} fill={ROSE}>
        Deriválás
      </text>
      <text x={74} y={136} textAnchor="end" fontSize={10} fill={DARK_ROSE}>
        F′(x)
      </text>

      {/* Felfelé: integrálás */}
      {arrowLine(178, 152, 178, 98, EMERALD, 2)}
      <text x={186} y={122} textAnchor="start" fontSize={11} fontWeight={700} fill={EMERALD}>
        Integrálás
      </text>
      <text x={186} y={136} textAnchor="start" fontSize={10} fill={DARK_EMERALD}>
        ∫ 2x dx
      </text>

      <rect x={30} y={154} width={200} height={44} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={130} y={175} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        f(x) = 2x
      </text>
      <text x={130} y={190} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        integrandus (deriváltfüggvény)
      </text>

      <text x={130} y={220} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A konstans (+C) deriváltja 0!
      </text>

      {/* Elválasztó */}
      <line x1={256} y1={24} x2={256} y2={224} stroke={GRID} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Jobb panel: függvénycsalád */}
      <text x={395} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        F(x) = x² + C függőleges eltolásai
      </text>

      {/* Tengelyek */}
      {arrowLine(285, oy, 505, oy, SLATE, 1.4)}
      {arrowLine(ox, 218, ox, 44, SLATE, 1.4)}
      <text x={508} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={50} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Függőleges x = 1 segédvonal */}
      <line x1={toX(1)} y1={48} x2={toX(1)} y2={212} stroke={AMBER} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={toX(1)} y={224} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        x = 1 (m = 2)
      </text>

      {/* Parabolák és párhuzamos érintők x = 1-nél */}
      {cValues.map(({ c, color, label }) => {
        const d = samplePath((x) => x * x + c, -2.2, 2.2, toX, toY, 50);
        // Érintő x = 1-nél: y = 2(x - 1) + (1 + c)
        const tx1 = 0.35;
        const tx2 = 1.65;
        const ty1 = 2 * (tx1 - 1) + (1 + c);
        const ty2 = 2 * (tx2 - 1) + (1 + c);
        return (
          <g key={c}>
            <path d={d} fill="none" stroke={color} strokeWidth={2.2} />
            <line
              x1={toX(tx1)}
              y1={toY(ty1)}
              x2={toX(tx2)}
              y2={toY(ty2)}
              stroke={AMBER}
              strokeWidth={1.6}
            />
            <circle cx={toX(1)} cy={toY(1 + c)} r={3.2} fill={color} />
            <text x={toX(-2.15)} y={toY(4.2 + c) + 4} textAnchor="end" fontSize={10} fontWeight={700} fill={color}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Riemann-összeg szemléletesen (téglalapok → pontos terület)
// ─────────────────────────────────────────────────────────────

export function RiemannSumFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const fn = (x: number) => 0.22 * x * x + 0.55;
  const a = 0.2;
  const b = 3.2;

  const renderPanel = (offsetX: number, n: number, title: string, accent: string, bg: string) => {
    const ox = offsetX + 26;
    const oy = 178;
    const sx = 54;
    const sy = 44;
    const toX = (x: number) => ox + x * sx;
    const toY = (y: number) => oy - y * sy;
    const dx = (b - a) / n;

    const rects = Array.from({ length: n }, (_, i) => {
      const xLeft = a + i * dx;
      const xMid = xLeft + dx / 2;
      const h = fn(xMid);
      return {
        x: toX(xLeft),
        y: toY(h),
        w: dx * sx,
        h: oy - toY(h),
      };
    });

    return (
      <g>
        <text x={offsetX + 115} y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          {title}
        </text>
        {/* Téglalapok */}
        {rects.map((r, i) => (
          <rect
            key={i}
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            fill={bg}
            stroke={accent}
            strokeWidth={1.1}
            opacity={0.9}
          />
        ))}
        {/* Görbe */}
        <path d={samplePath(fn, 0, 3.45, toX, toY, 50)} fill="none" stroke={PURPLE} strokeWidth={2.4} />
        {/* Tengelyek */}
        {arrowLine(offsetX + 12, oy, offsetX + 216, oy, SLATE, 1.4)}
        {arrowLine(ox, 192, ox, 44, SLATE, 1.4)}
        <text x={toX(a)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          a
        </text>
        <text x={toX(b)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          b
        </text>
        <text x={toX(3.15)} y={toY(fn(3.15)) - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
          f(x)
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 540 225"
      role="img"
      aria-label="Riemann-összeg szemléltetése: 4 téglalaptól 12 téglalapig finomítva közelítjük a görbe alatti területet"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={209} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      {renderPanel(16, 4, 'Durva felosztás (n = 4)', INDIGO, INDIGO_BG)}
      {arrowLine(242, 118, 294, 118, EMERALD, 2.2)}
      <text x={268} y={108} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        n → ∞
      </text>
      <text x={268} y={135} textAnchor="middle" fontSize={10} fill={MUTED}>
        Δx → 0
      </text>
      {renderPanel(302, 12, 'Finom felosztás (n = 12)', EMERALD, EMERALD_BG)}
      <text x={270} y={208} textAnchor="middle" fontSize={11} fill={MUTED}>
        A téglalapok területeinek összege határértékben megadja a pontos görbe alatti területet: ∫ f(x) dx.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Határozott integrál mint előjeles terület (+ fölötte, − alatta)
// ─────────────────────────────────────────────────────────────

export function SignedAreaFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 56;
  const oy = 114;
  const sx = 92;
  const sy = 56;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const fn = (x: number) => Math.sin((Math.PI / 2) * x);

  return (
    <svg
      viewBox="0 0 540 225"
      role="img"
      aria-label="A határozott integrál mint előjeles terület: az x-tengely fölötti rész pozitív, az alatti negatív előjellel számít"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={209} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A határozott integrál előjeles terület!
      </text>

      {/* Pozitív terület [0; 2] */}
      <path d={areaPath(fn, 0, 2, toX, toY)} fill={EMERALD_BG} stroke="none" />
      {/* Negatív terület [2; 3.5] */}
      <path d={areaPath(fn, 2, 3.5, toX, toY)} fill={ROSE_BG} stroke="none" />

      {/* Határvonal b = 3.5-nél */}
      <line x1={toX(3.5)} y1={oy} x2={toX(3.5)} y2={toY(fn(3.5))} stroke={ROSE} strokeWidth={1.4} strokeDasharray="3 3" />

      {/* Görbe */}
      <path d={samplePath(fn, -0.2, 4.1, toX, toY, 80)} fill="none" stroke={PURPLE} strokeWidth={2.5} />

      {/* Tengelyek */}
      {arrowLine(34, oy, 496, oy, SLATE, 1.6)}
      {arrowLine(ox, 184, ox, 42, SLATE, 1.6)}
      <text x={502} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={48} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Pozitív / negatív feliratok */}
      <text x={toX(1)} y={oy - 22} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_EMERALD}>
        +T₁
      </text>
      <text x={toX(1)} y={oy - 8} textAnchor="middle" fontSize={10} fill={EMERALD}>
        (x-tengely fölött)
      </text>

      <text x={toX(2.85)} y={oy + 24} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_ROSE}>
        −T₂
      </text>
      <text x={toX(2.85)} y={oy + 38} textAnchor="middle" fontSize={10} fill={ROSE}>
        (x-tengely alatt)
      </text>

      {/* Pontok: a, c, b */}
      <circle cx={toX(0)} cy={oy} r={3.5} fill={SLATE} />
      <text x={toX(0) - 8} y={oy + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        a
      </text>
      <circle cx={toX(2)} cy={oy} r={3.5} fill={AMBER} />
      <text x={toX(2)} y={oy - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        c
      </text>
      <circle cx={toX(3.5)} cy={oy} r={3.5} fill={SLATE} />
      <text x={toX(3.5)} y={oy - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        b
      </text>

      {/* Összefoglaló sáv */}
      <rect x={76} y={182} width={388} height={26} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={270} y={199} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        ∫
        <tspan dy={3} fontSize={9}>
          a
        </tspan>
        <tspan dy={-7} fontSize={9}>
          b
        </tspan>
        <tspan dy={4} fontSize={12}>
          {' '}
          f(x) dx = T₁ − T₂ (előjeles) · Teljes terület: T = T₁ + T₂
        </tspan>
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Newton–Leibniz-tétel: görbe alatti terület = F(b) − F(a)
// ─────────────────────────────────────────────────────────────

export function NewtonLeibnizFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal panel: f(x) = 2x a [0.5; 2] intervallumon
  const ox1 = 44;
  const oy1 = 172;
  const sx1 = 68;
  const sy1 = 26;
  const toX1 = (x: number) => ox1 + x * sx1;
  const toY1 = (y: number) => oy1 - y * sy1;

  // Jobb panel: F(x) = x² a [0.5; 2] intervallumon
  const ox2 = 326;
  const oy2 = 172;
  const sx2 = 68;
  const sy2 = 26;
  const toX2 = (x: number) => ox2 + x * sx2;
  const toY2 = (y: number) => oy2 - y * sy2;

  return (
    <svg
      viewBox="0 0 540 228"
      role="img"
      aria-label="Newton–Leibniz-tétel: az f(x) görbe alatti terület az [a; b] intervallumon megegyezik az F(b) − F(a) növekménnyel"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={212} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Bal panel */}
      <text x={128} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Terület f(x) grafikonja alatt
      </text>
      <path d={areaPath((x) => 2 * x, 0.5, 2, toX1, toY1, 20)} fill={INDIGO_BG} stroke="none" />
      <line x1={toX1(0.5)} y1={oy1} x2={toX1(0.5)} y2={toY1(1)} stroke={INDIGO} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={toX1(2)} y1={oy1} x2={toX1(2)} y2={toY1(4)} stroke={INDIGO} strokeWidth={1.2} strokeDasharray="3 3" />
      <path d={samplePath((x) => 2 * x, 0, 2.25, toX1, toY1, 20)} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      {arrowLine(28, oy1, 214, oy1, SLATE, 1.4)}
      {arrowLine(ox1, 186, ox1, 46, SLATE, 1.4)}
      <text x={toX1(0.5)} y={oy1 + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        a
      </text>
      <text x={toX1(2)} y={oy1 + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        b
      </text>
      <text x={toX1(1.38)} y={oy1 - 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        ∫ f(x) dx
      </text>
      <text x={toX1(2.1)} y={toY1(4.2)} fontSize={11} fontWeight={700} fill={INDIGO}>
        f(x)
      </text>

      {/* Középső kapcsolat */}
      {arrowLine(226, 114, 294, 114, PURPLE, 2.2)}
      <text x={260} y={102} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        F′(x) = f(x)
      </text>
      <text x={260} y={132} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        egyenlő!
      </text>

      {/* Jobb panel */}
      <text x={412} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Primitív függvény növekménye
      </text>
      <path d={samplePath((x) => x * x, 0, 2.15, toX2, toY2, 40)} fill="none" stroke={PURPLE} strokeWidth={2.4} />
      {arrowLine(310, oy2, 496, oy2, SLATE, 1.4)}
      {arrowLine(ox2, 186, ox2, 46, SLATE, 1.4)}

      {/* Szaggatott vetítések */}
      <line x1={toX2(0.5)} y1={oy2} x2={toX2(0.5)} y2={toY2(0.25)} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={toX2(2)} y1={oy2} x2={toX2(2)} y2={toY2(4)} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={ox2} y1={toY2(0.25)} x2={toX2(2.25)} y2={toY2(0.25)} stroke={EMERALD} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={ox2} y1={toY2(4)} x2={toX2(2.25)} y2={toY2(4)} stroke={EMERALD} strokeWidth={1.1} strokeDasharray="3 3" />

      {/* Növekmény nyíl */}
      {arrowLine(toX2(2.22), toY2(0.25), toX2(2.22), toY2(4), EMERALD, 2.2)}
      <text x={toX2(2.28)} y={(toY2(0.25) + toY2(4)) / 2 + 4} textAnchor="start" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        F(b) − F(a)
      </text>

      <circle cx={toX2(0.5)} cy={toY2(0.25)} r={3.5} fill={PURPLE} />
      <circle cx={toX2(2)} cy={toY2(4)} r={3.5} fill={PURPLE} />
      <text x={toX2(0.5)} y={oy2 + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        a
      </text>
      <text x={toX2(2)} y={oy2 + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        b
      </text>
      <text x={ox2 - 6} y={toY2(4) + 4} textAnchor="end" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        F(b)
      </text>
      <text x={ox2 - 6} y={toY2(0.25) + 4} textAnchor="end" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        F(a)
      </text>

      {/* Alsó képlet */}
      <text x={270} y={208} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Newton–Leibniz-tétel: ∫
        <tspan dy={3} fontSize={9}>
          a
        </tspan>
        <tspan dy={-7} fontSize={9}>
          b
        </tspan>
        <tspan dy={4} fontSize={12}>
          {' '}
          f(x) dx = [F(x)]
        </tspan>
        <tspan dy={3} fontSize={9}>
          a
        </tspan>
        <tspan dy={-7} fontSize={9}>
          b
        </tspan>
        <tspan dy={4} fontSize={12}>
          {' '}
          = F(b) − F(a)
        </tspan>
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Előjelváltó függvény teljes területe (f(x) = x² − 1 a [0; 2]-n)
// ─────────────────────────────────────────────────────────────

export function SignChangeAreaFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 72;
  const oy = 152;
  const sx = 92;
  const sy = 34;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const fn = (x: number) => x * x - 1;

  return (
    <svg
      viewBox="0 0 540 230"
      role="img"
      aria-label="Az f(x) = x² − 1 függvény előjelváltása x = 1-nél a [0; 2] intervallumon: a valódi területhez bontani kell"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={214} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={175} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        f(x) = x² − 1 a [0; 2] intervallumon
      </text>

      {/* Satírozott területek */}
      <path d={areaPath(fn, 0, 1, toX, toY, 30)} fill={ROSE_BG} stroke="none" />
      <path d={areaPath(fn, 1, 2, toX, toY, 30)} fill={EMERALD_BG} stroke="none" />

      {/* Határvonal x = 2 */}
      <line x1={toX(2)} y1={oy} x2={toX(2)} y2={toY(3)} stroke={EMERALD} strokeWidth={1.4} strokeDasharray="3 3" />

      {/* Görbe */}
      <path d={samplePath(fn, -0.35, 2.15, toX, toY, 60)} fill="none" stroke={PURPLE} strokeWidth={2.5} />

      {/* Tengelyek */}
      {arrowLine(32, oy, 294, oy, SLATE, 1.5)}
      {arrowLine(ox, 206, ox, 40, SLATE, 1.5)}
      <text x={298} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={46} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Zérushely kiemelés */}
      <circle cx={toX(1)} cy={oy} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(1)} y={oy - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        x = 1 (zérushely)
      </text>

      <text x={toX(0) - 8} y={oy + 14} textAnchor="middle" fontSize={11} fill={SLATE}>
        0
      </text>
      <text x={toX(2)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        2
      </text>

      <text x={toX(0.38)} y={oy + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        −2/3
      </text>
      <text x={toX(1.62)} y={oy - 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        +4/3
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={316} y={42} width={202} height={164} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={417} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Bontás x = 1-nél!
      </text>

      <rect x={328} y={76} width={178} height={50} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.1} />
      <text x={417} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        Sima integrál (előjeles):
      </text>
      <text x={417} y={115} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        −2/3 + 4/3 = 2/3
      </text>

      <rect x={328} y={138} width={178} height={54} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.1} />
      <text x={417} y={158} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Valódi terület (abszolútérték):
      </text>
      <text x={417} y={178} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        T = |−2/3| + 4/3 = 2
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Két görbe közötti terület (g(x) = x + 2 és f(x) = x²)
// ─────────────────────────────────────────────────────────────

export function BetweenCurvesFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 152;
  const oy = 186;
  const sx = 66;
  const sy = 31;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const upper = (x: number) => x + 2;
  const lower = (x: number) => x * x;

  // Zárt tartomány [-1; 2] között
  const steps = 40;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = -1 + (3 * i) / steps;
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(upper(x)).toFixed(1)}`);
  }
  for (let i = steps; i >= 0; i--) {
    const x = -1 + (3 * i) / steps;
    pts.push(`L ${toX(x).toFixed(1)} ${toY(lower(x)).toFixed(1)}`);
  }
  pts.push('Z');

  return (
    <svg
      viewBox="0 0 540 235"
      role="img"
      aria-label="Két görbe közötti terület: a g(x) = x + 2 egyenes és az f(x) = x² parabola által közrezárt tartomány x = −1 és x = 2 között"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={219} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Közrezárt tartomány */}
      <path d={pts.join(' ')} fill={LILAC} stroke="none" />

      {/* Függőleges szelet x = 0.5-nél */}
      <line x1={toX(0.5)} y1={toY(upper(0.5))} x2={toX(0.5)} y2={toY(lower(0.5))} stroke={AMBER} strokeWidth={3} />
      <circle cx={toX(0.5)} cy={toY(upper(0.5))} r={3} fill={AMBER} />
      <circle cx={toX(0.5)} cy={toY(lower(0.5))} r={3} fill={AMBER} />

      {/* Tengelyek */}
      {arrowLine(32, oy, 332, oy, SLATE, 1.5)}
      {arrowLine(ox, 210, ox, 32, SLATE, 1.5)}
      <text x={336} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={38} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Vetítések */}
      <line x1={toX(-1)} y1={oy} x2={toX(-1)} y2={toY(1)} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={toX(2)} y1={oy} x2={toX(2)} y2={toY(4)} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />

      {/* Görbék */}
      <path d={samplePath(upper, -1.6, 2.5, toX, toY, 20)} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      <path d={samplePath(lower, -1.7, 2.25, toX, toY, 50)} fill="none" stroke={PURPLE} strokeWidth={2.4} />

      {/* Metszéspontok */}
      <circle cx={toX(-1)} cy={toY(1)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <circle cx={toX(2)} cy={toY(4)} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={toX(-1) - 6} y={toY(1) - 8} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        (−1; 1)
      </text>
      <text x={toX(2) + 6} y={toY(4) - 6} textAnchor="start" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        (2; 4)
      </text>

      <text x={toX(-1)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        −1
      </text>
      <text x={toX(2)} y={oy + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        2
      </text>

      <text x={toX(1.1)} y={toY(3.45)} fontSize={11} fontWeight={700} fill={INDIGO}>
        felső: g(x) = x + 2
      </text>
      <text x={toX(1.35)} y={toY(1.25)} fontSize={11} fontWeight={700} fill={PURPLE}>
        alsó: f(x) = x²
      </text>

      {/* Jobb oldali képlet doboz */}
      <rect x={352} y={40} width={166} height={154} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={435} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Két görbe közötti terület
      </text>
      <text x={435} y={84} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        1. Metszéspontok: f(x) = g(x)
      </text>
      <text x={435} y={102} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        a = −1, b = 2
      </text>
      <text x={435} y={124} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        2. Mindig felső − alsó:
      </text>
      <rect x={364} y={134} width={142} height={46} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={435} y={154} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        T = ∫ (felső − alsó) dx
      </text>
      <text x={435} y={171} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        = 9/2 = 4,5
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Forgástest térfogata (korongszeletek: V = π ∫ f²(x) dx)
// ─────────────────────────────────────────────────────────────

export function SolidOfRevolutionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 54;
  const oy = 116;
  const sx = 58;
  const sy = 36;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const fn = (x: number) => Math.sqrt(x);

  // Forgástest körvonala [0; 4]
  const upperPath = samplePath(fn, 0, 4, toX, toY, 50);
  const lowerPath = samplePath((x) => -fn(x), 0, 4, toX, toY, 50);

  // Korongszelet x0 = 2.2-nél
  const x0 = 2.2;
  const r0 = fn(x0) * sy;

  return (
    <svg
      viewBox="0 0 540 225"
      role="img"
      aria-label="Forgástest térfogata: az f(x) görbe x-tengely körüli megforgatása korongszeletekkel"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={209} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={176} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Forgatás az x-tengely körül
      </text>

      {/* Palást kitöltés */}
      <path
        d={`${upperPath} L ${toX(4).toFixed(1)} ${toY(-2).toFixed(1)} ${lowerPath.replace('M', 'L')} Z`}
        fill={LILAC}
        opacity={0.55}
      />

      {/* Korongszelet (vékony henger) */}
      <rect
        x={toX(x0) - 6}
        y={oy - r0}
        width={12}
        height={2 * r0}
        fill={AMBER_BG}
        stroke={AMBER}
        strokeWidth={1.4}
      />
      <ellipse cx={toX(x0) - 6} cy={oy} rx={8} ry={r0} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <ellipse cx={toX(x0) + 6} cy={oy} rx={8} ry={r0} fill="none" stroke={AMBER} strokeWidth={1.4} />

      {/* Záró ellipszis x = 4-nél */}
      <ellipse cx={toX(4)} cy={oy} rx={14} ry={2 * sy} fill={INDIGO_BG} fillOpacity={0.5} stroke={PURPLE} strokeWidth={1.6} />

      {/* Tengelyek */}
      {arrowLine(30, oy, 326, oy, SLATE, 1.5)}
      {arrowLine(ox, 196, ox, 38, SLATE, 1.5)}
      <text x={330} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 6} y={44} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Felső és alsó görbe */}
      <path d={upperPath} fill="none" stroke={PURPLE} strokeWidth={2.4} />
      <path d={lowerPath} fill="none" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />

      {/* Sugár r = f(x) */}
      <line x1={toX(x0) - 6} y1={oy} x2={toX(x0) - 6} y2={oy - r0} stroke={ROSE} strokeWidth={2} />
      <text x={toX(x0) - 12} y={oy - r0 / 2 + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        r = f(x)
      </text>
      <text x={toX(x0)} y={oy + r0 + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        dx
      </text>

      {/* Forgatás ív */}
      <path d="M 314 96 A 10 20 0 1 1 314 136" fill="none" stroke={EMERALD} strokeWidth={1.6} />
      <polygon points="314,96 309,102 318,101" fill={EMERALD} />

      {/* Jobb oldali képlet doboz */}
      <rect x={352} y={42} width={166} height={154} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={435} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Korongszelet-módszer
      </text>
      <text x={435} y={88} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Egy korong sugara: r = f(x)
      </text>
      <text x={435} y={106} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Keresztmetszet: A(x) = π · f²(x)
      </text>
      <rect x={364} y={122} width={142} height={58} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={435} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        V = π · ∫
        <tspan dy={3} fontSize={9}>
          a
        </tspan>
        <tspan dy={-7} fontSize={9}>
          b
        </tspan>
        <tspan dy={4} fontSize={12}>
          {' '}
          f²(x) dx
        </tspan>
      </text>
      <text x={435} y={166} textAnchor="middle" fontSize={10} fill={DARK_EMERALD}>
        (ne felejtsd a π-t és a négyzetet!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Szimmetria-trükkök a [−a; a] intervallumon (páros vs páratlan)
// ─────────────────────────────────────────────────────────────

export function SymmetryTrickFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal panel: páros f(x) = 0.5x² + 0.4 a [-2; 2]-n
  const ox1 = 138;
  const oy1 = 154;
  const sx1 = 44;
  const sy1 = 36;
  const toX1 = (x: number) => ox1 + x * sx1;
  const toY1 = (y: number) => oy1 - y * sy1;
  const evenFn = (x: number) => 0.45 * x * x + 0.4;

  // Jobb panel: páratlan f(x) = 0.35x³ a [-1.8; 1.8]-on
  const ox2 = 402;
  const oy2 = 122;
  const sx2 = 46;
  const sy2 = 28;
  const toX2 = (x: number) => ox2 + x * sx2;
  const toY2 = (y: number) => oy2 - y * sy2;
  const oddFn = (x: number) => 0.38 * x * x * x;

  return (
    <svg
      viewBox="0 0 540 220"
      role="img"
      aria-label="Szimmetrikus intervallumon való integrálás: páros függvénynél megduplázható, páratlan függvénynél nulla"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={204} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Bal panel: páros */}
      <text x={138} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Páros függvény: f(−x) = f(x)
      </text>
      <path d={areaPath(evenFn, -1.8, 0, toX1, toY1, 25)} fill={EMERALD_BG} stroke="none" />
      <path d={areaPath(evenFn, 0, 1.8, toX1, toY1, 25)} fill={EMERALD_BG} stroke="none" />
      <path d={samplePath(evenFn, -2.05, 2.05, toX1, toY1, 50)} fill="none" stroke={EMERALD} strokeWidth={2.4} />
      {arrowLine(32, oy1, 246, oy1, SLATE, 1.4)}
      {arrowLine(ox1, 174, ox1, 44, SLATE, 1.4)}
      <text x={toX1(-1.8)} y={oy1 + 14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        −a
      </text>
      <text x={toX1(1.8)} y={oy1 + 14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        a
      </text>
      <text x={toX1(-0.9)} y={oy1 - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        +T
      </text>
      <text x={toX1(0.9)} y={oy1 - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        +T
      </text>
      <text x={138} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        ∫
        <tspan dy={3} fontSize={8.5}>
          −a
        </tspan>
        <tspan dy={-6} fontSize={8.5}>
          a
        </tspan>
        <tspan dy={3} fontSize={11.5}>
          {' '}
          f(x) dx = 2 · ∫
        </tspan>
        <tspan dy={3} fontSize={8.5}>
          0
        </tspan>
        <tspan dy={-6} fontSize={8.5}>
          a
        </tspan>
        <tspan dy={3} fontSize={11.5}>
          {' '}
          f(x) dx
        </tspan>
      </text>

      {/* Elválasztó */}
      <line x1={270} y1={24} x2={270} y2={200} stroke={GRID} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Jobb panel: páratlan */}
      <text x={402} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Páratlan függvény: f(−x) = −f(x)
      </text>
      <path d={areaPath(oddFn, -1.75, 0, toX2, toY2, 25)} fill={ROSE_BG} stroke="none" />
      <path d={areaPath(oddFn, 0, 1.75, toX2, toY2, 25)} fill={EMERALD_BG} stroke="none" />
      <path d={samplePath(oddFn, -1.9, 1.9, toX2, toY2, 50)} fill="none" stroke={PURPLE} strokeWidth={2.4} />
      {arrowLine(294, oy2, 510, oy2, SLATE, 1.4)}
      {arrowLine(ox2, 180, ox2, 44, SLATE, 1.4)}
      <text x={toX2(-1.75)} y={oy2 - 6} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        −a
      </text>
      <text x={toX2(1.75)} y={oy2 + 14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        a
      </text>
      <text x={toX2(-1.15)} y={oy2 + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        −T
      </text>
      <text x={toX2(1.15)} y={oy2 - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        +T
      </text>
      <text x={402} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        ∫
        <tspan dy={3} fontSize={8.5}>
          −a
        </tspan>
        <tspan dy={-6} fontSize={8.5}>
          a
        </tspan>
        <tspan dy={3} fontSize={11.5}>
          {' '}
          f(x) dx = −T + T = 0
        </tspan>
      </text>
    </svg>
  );
}
