/** 10.3 Függvényvizsgálat és szélsőérték-feladatok (emelt szint) – egyedi SVG ábrák. */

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
function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.6) {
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

/**
 * Magyar derékszög-jelölés (negyedkörív + benne pont) a (cx, cy) csúcsnál.
 * dx, dy ∈ {-1, 1} adja meg, melyik negyedbe néz a sarok (pl. dx=1, dy=1: jobbra-lefelé).
 */
function rightAngleMark(cx: number, cy: number, dx: 1 | -1, dy: 1 | -1, r = 13, color = SLATE) {
  const x1 = cx + dx * r;
  const y1 = cy;
  const x2 = cx;
  const y2 = cy + dy * r;
  const sweep = dx * dy > 0 ? 1 : 0;
  const dotX = cx + dx * r * 0.42;
  const dotY = cy + dy * r * 0.42;
  return (
    <g>
      <path
        d={`M ${x1} ${y1} A ${r} ${r} 0 0 ${sweep} ${x2} ${y2}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Sima görbe poligonból (SVG path d attribútum). */
function buildCurvePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  steps = 80,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = fn(x);
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
  }
  return pts.join(' ');
}

// ─────────────────────────────────────────────────────────────
// 1. f(x) és f′(x) kapcsolata egymás alatt (monotonitás + vízszintes érintők)
// ─────────────────────────────────────────────────────────────

export function DerivativeMonotonicityFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // f(x) = x³ - 3x + 1, f′(x) = 3x² - 3
  const f = (x: number) => x * x * x - 3 * x + 1;
  const df = (x: number) => 3 * x * x - 3;

  const toX = (x: number) => 270 + x * 88;
  const toYTop = (y: number) => 112 - y * 18;
  const toYBot = (y: number) => 282 - y * 11;

  const incLeft = buildCurvePath(f, -2.05, -1, toX, toYTop, 40);
  const decMid = buildCurvePath(f, -1, 1, toX, toYTop, 40);
  const incRight = buildCurvePath(f, 1, 2.05, toX, toYTop, 40);

  const dfLeft = buildCurvePath(df, -1.9, -1, toX, toYBot, 35);
  const dfMid = buildCurvePath(df, -1, 1, toX, toYBot, 35);
  const dfRight = buildCurvePath(df, 1, 1.9, toX, toYBot, 35);

  return (
    <svg
      viewBox="0 0 540 355"
      role="img"
      aria-label="Az f(x) = x³ − 3x + 1 függvény és f′(x) = 3x² − 3 deriváltja egymás alatt: ahol f′ pozitív, f növekszik; ahol f′ negatív, f csökken; ahol f′ nulla, vízszintes az érintő"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={339} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Függőleges összekötő vonalak x = -1 és x = 1 helyen */}
      <line x1={toX(-1)} y1={34} x2={toX(-1)} y2={332} stroke={AMBER} strokeWidth={1.3} strokeDasharray="5 4" />
      <line x1={toX(1)} y1={34} x2={toX(1)} y2={332} stroke={AMBER} strokeWidth={1.3} strokeDasharray="5 4" />

      {/* Felső panel: f(x) */}
      <text x={24} y={30} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Eredeti függvény: f(x) = x³ − 3x + 1
      </text>
      {arrowLine(58, toYTop(0), 488, toYTop(0), MUTED, 1.3)}
      {arrowLine(toX(0), 178, toX(0), 34, MUTED, 1.3)}
      <text x={494} y={toYTop(0) + 4} fontSize={11} fill={MUTED}>x</text>
      <text x={toX(0) + 7} y={42} fontSize={11} fill={MUTED}>y</text>

      {/* Színezett f(x) szakaszok */}
      <path d={incLeft} fill="none" stroke={EMERALD} strokeWidth={2.8} strokeLinecap="round" />
      <path d={decMid} fill="none" stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
      <path d={incRight} fill="none" stroke={EMERALD} strokeWidth={2.8} strokeLinecap="round" />

      {/* Vízszintes érintők */}
      <line x1={toX(-1) - 34} y1={toYTop(3)} x2={toX(-1) + 34} y2={toYTop(3)} stroke={AMBER} strokeWidth={2} />
      <line x1={toX(1) - 34} y1={toYTop(-1)} x2={toX(1) + 34} y2={toYTop(-1)} stroke={AMBER} strokeWidth={2} />

      {/* Lokális szélsőérték pontok */}
      <circle cx={toX(-1)} cy={toYTop(3)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(1)} cy={toYTop(-1)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(-1) - 8} y={toYTop(3) - 10} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        lok. max (−1; 3)
      </text>
      <text x={toX(1) + 10} y={toYTop(-1) + 16} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        lok. min (1; −1)
      </text>

      {/* Monotonitás feliratok */}
      <rect x={68} y={56} width={76} height={22} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1} />
      <text x={106} y={71} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>↗ növekvő</text>

      <rect x={232} y={56} width={76} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={270} y={71} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>↘ csökkenő</text>

      <rect x={396} y={56} width={76} height={22} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1} />
      <text x={434} y={71} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>↗ növekvő</text>

      {/* Elválasztó vonal */}
      <line x1={24} y1={190} x2={516} y2={190} stroke={GRID} strokeWidth={1.4} />

      {/* Alsó panel: f′(x) */}
      <text x={24} y={210} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Első derivált: f′(x) = 3x² − 3
      </text>
      {arrowLine(58, toYBot(0), 488, toYBot(0), MUTED, 1.3)}
      {arrowLine(toX(0), 334, toX(0), 216, MUTED, 1.3)}
      <text x={494} y={toYBot(0) + 4} fontSize={11} fill={MUTED}>x</text>
      <text x={toX(0) + 7} y={224} fontSize={11} fill={MUTED}>f′(x)</text>

      {/* f′(x) görbe */}
      <path d={dfLeft} fill="none" stroke={EMERALD} strokeWidth={2.6} strokeLinecap="round" />
      <path d={dfMid} fill="none" stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
      <path d={dfRight} fill="none" stroke={EMERALD} strokeWidth={2.6} strokeLinecap="round" />

      {/* Zérushelyek */}
      <circle cx={toX(-1)} cy={toYBot(0)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(1)} cy={toYBot(0)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(-1) - 10} y={toYBot(0) + 16} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        x = −1
      </text>
      <text x={toX(1) + 10} y={toYBot(0) + 16} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        x = 1
      </text>

      {/* Előjel jelvények */}
      <rect x={82} y={244} width={58} height={22} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1} />
      <text x={111} y={259} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>f′ &gt; 0 (+)</text>

      <rect x={239} y={295} width={62} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={270} y={310} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>f′ &lt; 0 (−)</text>

      <rect x={400} y={244} width={58} height={22} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1} />
      <text x={429} y={259} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>f′ &gt; 0 (+)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Előjelváltásos szélsőérték-teszt (+ → − max, − → + min, + → + nyeregpont x³)
// ─────────────────────────────────────────────────────────────

export function SignChangeExtremumFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 225"
      role="img"
      aria-label="Az első derivált előjelváltása stacionárius pontban: pozitívból negatívba lokális maximum, negatívból pozitívba lokális minimum, előjelváltás nélkül nyeregpont például x³ esetén"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={209} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* 1. kártya: Lokális maximum */}
      <rect x={20} y={22} width={158} height={181} rx={10} fill="#ffffff" stroke={EMERALD} strokeWidth={1.5} />
      <rect x={20} y={22} width={158} height={28} rx={10} fill={EMERALD_BG} />
      <text x={99} y={40} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        + → − : Lokális max
      </text>
      <path d="M 42 132 Q 99 44 156 132" fill="none" stroke={EMERALD} strokeWidth={2.6} />
      <line x1={65} y1={88} x2={133} y2={88} stroke={AMBER} strokeWidth={2} />
      <circle cx={99} cy={88} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.4} />
      <text x={55} y={108} fontSize={11} fontWeight={700} fill={EMERALD}>f′ &gt; 0 ↗</text>
      <text x={115} y={108} fontSize={11} fontWeight={700} fill={ROSE}>↘ f′ &lt; 0</text>
      <text x={99} y={76} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>f′(x₀) = 0</text>
      <text x={99} y={160} textAnchor="middle" fontSize={11} fill={SLATE}>Előbb nő, majd csökken</text>
      <text x={99} y={178} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        Van lokális maximum!
      </text>

      {/* 2. kártya: Lokális minimum */}
      <rect x={191} y={22} width={158} height={181} rx={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={191} y={22} width={158} height={28} rx={10} fill={INDIGO_BG} />
      <text x={270} y={40} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        − → + : Lokális min
      </text>
      <path d="M 213 76 Q 270 164 327 76" fill="none" stroke={INDIGO} strokeWidth={2.6} />
      <line x1={236} y1={120} x2={304} y2={120} stroke={AMBER} strokeWidth={2} />
      <circle cx={270} cy={120} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.4} />
      <text x={208} y={105} fontSize={11} fontWeight={700} fill={ROSE}>f′ &lt; 0 ↘</text>
      <text x={294} y={105} fontSize={11} fontWeight={700} fill={EMERALD}>↗ f′ &gt; 0</text>
      <text x={270} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>f′(x₀) = 0</text>
      <text x={270} y={160} textAnchor="middle" fontSize={11} fill={SLATE}>Előbb csökken, majd nő</text>
      <text x={270} y={178} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Van lokális minimum!
      </text>

      {/* 3. kártya: Nyeregpont (f(x) = x³) */}
      <rect x={362} y={22} width={158} height={181} rx={10} fill="#ffffff" stroke={ROSE} strokeWidth={1.5} />
      <rect x={362} y={22} width={158} height={28} rx={10} fill={ROSE_BG} />
      <text x={441} y={40} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        + → + : Nyeregpont (x³)
      </text>
      <path d="M 386 138 C 414 134, 424 102, 441 102 C 458 102, 468 70, 496 66" fill="none" stroke={ROSE} strokeWidth={2.6} />
      <line x1={410} y1={102} x2={472} y2={102} stroke={AMBER} strokeWidth={2} />
      <circle cx={441} cy={102} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.4} />
      <text x={378} y={124} fontSize={10.5} fontWeight={700} fill={EMERALD}>f′ &gt; 0 ↗</text>
      <text x={463} y={90} fontSize={10.5} fontWeight={700} fill={EMERALD}>↗ f′ &gt; 0</text>
      <text x={441} y={118} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>f′(0) = 0</text>
      <text x={441} y={160} textAnchor="middle" fontSize={11} fill={SLATE}>Nincs előjelváltás!</text>
      <text x={441} y={178} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        NINCS szélsőérték!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Második derivált, konvexitás és inflexiós pont
// ─────────────────────────────────────────────────────────────

export function ConvexityInflectionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // f(x) = x³ - 3x + 1, f″(x) = 6x -> x < 0 konkáv (f″ < 0), x = 0 inflexió (0; 1), x > 0 konvex (f″ > 0)
  const f = (x: number) => x * x * x - 3 * x + 1;
  const toX = (x: number) => 270 + x * 95;
  const toY = (y: number) => 145 - y * 24;

  const concavePart = buildCurvePath(f, -1.9, 0, toX, toY, 45);
  const convexPart = buildCurvePath(f, 0, 1.9, toX, toY, 45);

  // Inflexiós érintő x = 0-nál: y = -3x + 1
  const infT1x = toX(-0.9);
  const infT1y = toY(-3 * -0.9 + 1);
  const infT2x = toX(0.9);
  const infT2y = toY(-3 * 0.9 + 1);

  return (
    <svg
      viewBox="0 0 540 265"
      role="img"
      aria-label="Konkáv és konvex szakaszok, valamint inflexiós pont az f(x) = x³ − 3x + 1 görbén: x < 0 esetén f″ < 0 konkáv, x = 0-nál inflexiós pont ahol az érintő átmetszi a görbét, x > 0 esetén f″ > 0 konvex"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={249} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Háttérzónák: balra konkáv, jobbra konvex */}
      <rect x={40} y={24} width={230} height={206} fill={ROSE_BG} opacity={0.35} />
      <rect x={270} y={24} width={230} height={206} fill={INDIGO_BG} opacity={0.35} />

      {/* Tengelyek */}
      {arrowLine(40, toY(0), 506, toY(0), MUTED, 1.3)}
      {arrowLine(toX(0), 238, toX(0), 22, MUTED, 1.3)}
      <text x={512} y={toY(0) + 4} fontSize={11} fill={MUTED}>x</text>
      <text x={toX(0) + 7} y={30} fontSize={11} fill={MUTED}>y</text>

      {/* Görbe két ága */}
      <path d={concavePart} fill="none" stroke={ROSE} strokeWidth={3} strokeLinecap="round" />
      <path d={convexPart} fill="none" stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />

      {/* Inflexiós érintő (átmetszi a görbét) */}
      <line x1={infT1x} y1={infT1y} x2={infT2x} y2={infT2y} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="6 4" />

      {/* Inflexiós pont */}
      <circle cx={toX(0)} cy={toY(1)} r={5.5} fill={PURPLE} stroke="#fff" strokeWidth={1.8} />
      <rect x={294} y={88} width={156} height={38} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={372} y={104} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Inflexiós pont (0; 1)
      </text>
      <text x={372} y={119} textAnchor="middle" fontSize={10.5} fill={DARK_PURPLE}>
        f″(0) = 0, előjelváltás − → +
      </text>
      {arrowLine(294, 114, toX(0) + 8, toY(1) - 2, PURPLE, 1.4)}

      {/* Bal zóna címke: konkáv */}
      <rect x={52} y={32} width={154} height={42} rx={8} fill="#ffffff" stroke={ROSE} strokeWidth={1.3} />
      <text x={129} y={49} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Konkáv (f″(x) &lt; 0)
      </text>
      <text x={129} y={65} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        a görbe az érintők alatt van
      </text>

      {/* Jobb zóna címke: konvex */}
      <rect x={334} y={180} width={156} height={42} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.3} />
      <text x={412} y={197} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Konvex (f″(x) &gt; 0)
      </text>
      <text x={412} y={213} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        a görbe az érintők felett van
      </text>

      <text x={270} y={248} textAnchor="middle" fontSize={11} fill={MUTED}>
        Az inflexiós pontban az érintő (szaggatott) egyik oldalon alul, a másikon felül halad – átmetszi a görbét.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Zárt [a; b] intervallumon felvett abszolút szélsőérték
// ─────────────────────────────────────────────────────────────

export function ClosedIntervalAbsExtremumFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // f(x) = x³ - 3x² + 3 a [-0.8; 3.2] intervallumon:
  // f(-0.8) = 0.568, f(0) = 3 (lok max), f(2) = -1 (lok min = absz min), f(3.2) = 5.048 (végpont = absz max)
  const f = (x: number) => x * x * x - 3 * x * x + 3;
  const toX = (x: number) => 145 + x * 92;
  const toY = (y: number) => 178 - y * 24;

  const curve = buildCurvePath(f, -0.8, 3.2, toX, toY, 90);

  return (
    <svg
      viewBox="0 0 540 260"
      role="img"
      aria-label="Abszolút szélsőérték zárt [a; b] intervallumon: a belső kritikus pontokat és az a, b végpontokat együtt kell összehasonlítani; itt az abszolút minimum belső pontban, az abszolút maximum a b végpontban van"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={244} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Zárt intervallum kiemelés */}
      <rect x={toX(-0.8)} y={26} width={toX(3.2) - toX(-0.8)} height={186} fill={LILAC} opacity={0.28} />
      <line x1={toX(-0.8)} y1={26} x2={toX(-0.8)} y2={212} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={toX(3.2)} y1={26} x2={toX(3.2)} y2={212} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="5 4" />

      {/* Tengelyek */}
      {arrowLine(32, toY(0), 506, toY(0), MUTED, 1.3)}
      {arrowLine(toX(0), 226, toX(0), 24, MUTED, 1.3)}
      <text x={512} y={toY(0) + 4} fontSize={11} fill={MUTED}>x</text>
      <text x={toX(0) + 6} y={32} fontSize={11} fill={MUTED}>y</text>

      {/* Görbe a zárt intervallumon */}
      <path d={curve} fill="none" stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />

      {/* 4 jelölt pont: a végpont, lok max, lok min (= absz min), b végpont (= absz max) */}
      {/* Bal végpont a */}
      <circle cx={toX(-0.8)} cy={toY(f(-0.8))} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(-0.8)} y={228} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>a</text>
      <text x={toX(-0.8) - 4} y={toY(f(-0.8)) - 12} textAnchor="middle" fontSize={10.5} fill={SLATE}>végpont f(a)</text>

      {/* Belső lokális max x₁ */}
      <circle cx={toX(0)} cy={toY(3)} r={5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(0) + 10} y={toY(3) - 8} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        lok. max f(x₁)
      </text>
      <text x={toX(0) + 10} y={toY(3) + 6} fontSize={10} fill={MUTED}>(nem abszolút!)</text>

      {/* Belső lokális min = abszolút min x₂ */}
      <circle cx={toX(2)} cy={toY(-1)} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.6} />
      <rect x={toX(2) - 62} y={toY(-1) + 11} width={124} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={toX(2)} y={toY(-1) + 27} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        ABSZ. MIN = f(x₂)
      </text>

      {/* Jobb végpont b = abszolút max */}
      <circle cx={toX(3.2)} cy={toY(f(3.2))} r={5.5} fill={EMERALD} stroke="#fff" strokeWidth={1.6} />
      <text x={toX(3.2)} y={228} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>b</text>
      <rect x={toX(3.2) - 134} y={toY(f(3.2)) - 13} width={122} height={24} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={toX(3.2) - 73} y={toY(f(3.2)) + 3} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        ABSZ. MAX = f(b)
      </text>

      <text x={270} y={245} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Minden jelöltet össze kell hasonlítani: f(a), f(b) és a belső f′(x) = 0 helyek értékeit!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Teljes függvényvizsgálati előjeltáblázat (x, f′, f″, f)
// ─────────────────────────────────────────────────────────────

export function SignTableFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // f(x) = x³ - 3x + 1, f′ = 3(x-1)(x+1), f″ = 6x
  const cols = [16, 86, 152, 206, 268, 326, 390, 444, 524];
  const rows = [38, 72, 108, 144, 212];

  return (
    <svg
      viewBox="0 0 540 232"
      role="img"
      aria-label="Függvényvizsgálati előjeltáblázat az f(x) = x³ − 3x + 1 függvényre: x, f′(x), f″(x) és f(x) sorokkal, jelölve a lokális maximumot, az inflexiós pontot és a lokális minimumot"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={216} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={270} y={27} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Függvényvizsgálati előjeltáblázat: f(x) = x³ − 3x + 1
      </text>

      {/* Táblázat háttérsávok */}
      <rect x={16} y={38} width={508} height={34} fill={LILAC} opacity={0.55} />
      <rect x={16} y={72} width={70} height={140} fill="#f1f5f9" />

      {/* Vízszintes vonalak */}
      {rows.map((y, idx) => (
        <line key={idx} x1={16} y1={y} x2={524} y2={y} stroke={SLATE} strokeWidth={idx === 0 || idx === rows.length - 1 ? 1.5 : 1} />
      ))}
      {/* Függőleges vonalak */}
      {cols.map((x, idx) => (
        <line
          key={idx}
          x1={x}
          y1={38}
          x2={x}
          y2={212}
          stroke={idx === 0 || idx === 1 || idx === cols.length - 1 ? SLATE : GRID}
          strokeWidth={idx === 0 || idx === 1 || idx === cols.length - 1 ? 1.5 : 1}
        />
      ))}

      {/* Sorcímkék */}
      <text x={51} y={60} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>x</text>
      <text x={51} y={95} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>f′(x)</text>
      <text x={51} y={131} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>f″(x)</text>
      <text x={51} y={182} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>f(x)</text>

      {/* x sor értékei */}
      <text x={119} y={60} textAnchor="middle" fontSize={11} fill={SLATE}>(−∞; −1)</text>
      <text x={179} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>−1</text>
      <text x={237} y={60} textAnchor="middle" fontSize={11} fill={SLATE}>(−1; 0)</text>
      <text x={297} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>0</text>
      <text x={358} y={60} textAnchor="middle" fontSize={11} fill={SLATE}>(0; 1)</text>
      <text x={417} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>1</text>
      <text x={484} y={60} textAnchor="middle" fontSize={11} fill={SLATE}>(1; +∞)</text>

      {/* f′(x) sor */}
      <text x={119} y={95} textAnchor="middle" fontSize={14} fontWeight={700} fill={EMERALD}>+</text>
      <text x={179} y={95} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_AMBER}>0</text>
      <text x={237} y={95} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>−</text>
      <text x={297} y={95} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>−3</text>
      <text x={358} y={95} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>−</text>
      <text x={417} y={95} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_AMBER}>0</text>
      <text x={484} y={95} textAnchor="middle" fontSize={14} fontWeight={700} fill={EMERALD}>+</text>

      {/* f″(x) sor */}
      <text x={119} y={131} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>−</text>
      <text x={179} y={131} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>−6</text>
      <text x={237} y={131} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>−</text>
      <text x={297} y={131} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>0</text>
      <text x={358} y={131} textAnchor="middle" fontSize={14} fontWeight={700} fill={INDIGO}>+</text>
      <text x={417} y={131} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>+6</text>
      <text x={484} y={131} textAnchor="middle" fontSize={14} fontWeight={700} fill={INDIGO}>+</text>

      {/* f(x) sor: nyilak, konvexitás ívek, értékek */}
      <text x={119} y={172} textAnchor="middle" fontSize={15} fontWeight={700} fill={EMERALD}>↗</text>
      <text x={119} y={194} textAnchor="middle" fontSize={10.5} fill={DARK_ROSE}>konkáv ∩</text>

      <rect x={156} y={154} width={46} height={46} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.1} />
      <text x={179} y={173} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>max</text>
      <text x={179} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>3</text>

      <text x={237} y={172} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>↘</text>
      <text x={237} y={194} textAnchor="middle" fontSize={10.5} fill={DARK_ROSE}>konkáv ∩</text>

      <rect x={272} y={154} width={50} height={46} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.1} />
      <text x={297} y={173} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>infl.</text>
      <text x={297} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>1</text>

      <text x={358} y={172} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>↘</text>
      <text x={358} y={194} textAnchor="middle" fontSize={10.5} fill={DARK_INDIGO}>konvex ∪</text>

      <rect x={394} y={154} width={46} height={46} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.1} />
      <text x={417} y={173} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>min</text>
      <text x={417} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>−1</text>

      <text x={484} y={172} textAnchor="middle" fontSize={15} fontWeight={700} fill={EMERALD}>↗</text>
      <text x={484} y={194} textAnchor="middle" fontSize={10.5} fill={DARK_INDIGO}>konvex ∪</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Klasszikus optimalizálás 1: kivágott sarkú nyitott doboz (magyar derékszöggel!)
// ─────────────────────────────────────────────────────────────

export function OpenBoxOptimizationFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 235"
      role="img"
      aria-label="Kivágott sarkú nyitott doboz optimalizálása: bal oldalon az a × b méretű kartonlap négy x × x méretű kivágott sarokkal és magyar derékszög-jelöléssel, jobb oldalon a felhajtott nyitott doboz"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={219} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Bal oldal: kiterített lap */}
      <text x={145} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        1. Kiterített kartonlap (a × b)
      </text>

      {/* Teljes lap körvonala */}
      <rect x={44} y={48} width={202} height={134} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />

      {/* 4 kivágott sarok (x × x) */}
      <rect x={44} y={48} width={34} height={34} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <rect x={212} y={48} width={34} height={34} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <rect x={44} y={148} width={34} height={34} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <rect x={212} y={148} width={34} height={34} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Belső alaplap (hajtásvonalak) */}
      <rect x={78} y={82} width={134} height={66} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="5 3" />

      {/* Magyar derékszög-jelölések a belső alap és a sarok metszésénél */}
      {rightAngleMark(78, 82, 1, 1, 13, DARK_PURPLE)}
      {rightAngleMark(44, 182, 1, -1, 12, SLATE)}

      {/* Méretfeliratok */}
      <text x={61} y={69} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>x</text>
      <text x={229} y={69} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>x</text>
      <text x={145} y={119} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        (a − 2x) × (b − 2x)
      </text>
      <text x={145} y={202} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>a</text>
      <text x={28} y={119} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>b</text>
      <text x={61} y={43} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>x</text>

      {/* Nyíl a 3D doboz felé */}
      {arrowLine(260, 115, 304, 115, PURPLE, 2.2)}
      <text x={282} y={104} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>felhajtás</text>

      {/* Jobb oldal: 3D nyitott doboz */}
      <text x={415} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        2. Nyitott doboz (magasság: x)
      </text>

      {/* Hátsó lapok */}
      <polygon points="354,72 486,72 486,118 354,118" fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <polygon points="322,102 354,72 354,118 322,148" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      {/* Alap */}
      <polygon points="322,148 454,148 486,118 354,118" fill="#e2e8f0" stroke={SLATE} strokeWidth={1.2} strokeDasharray="4 3" />
      {/* Elülső és jobb oldali fal */}
      <polygon points="322,102 454,102 454,148 322,148" fill="#ffffff" fillOpacity={0.85} stroke={INDIGO} strokeWidth={2} />
      <polygon points="454,102 486,72 486,118 454,148" fill={INDIGO_BG} fillOpacity={0.9} stroke={INDIGO} strokeWidth={2} />

      {/* Magyar derékszög az elülső fal bal alsó sarkában */}
      {rightAngleMark(322, 148, 1, -1, 13, SLATE)}

      <text x={388} y={166} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>a − 2x</text>
      <text x={486} y={142} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>b − 2x</text>
      <text x={312} y={128} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_ROSE}>x</text>

      {/* Célfüggvény doboz */}
      <rect x={316} y={180} width={202} height={36} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.3} />
      <text x={417} y={196} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        V(x) = x · (a − 2x) · (b − 2x)
      </text>
      <text x={417} y={211} textAnchor="middle" fontSize={10.5} fill={DARK_EMERALD}>
        0 &lt; x &lt; min(a/2; b/2)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Klasszikus optimalizálás 2: fal melletti kerítés (magyar derékszöggel!)
// ─────────────────────────────────────────────────────────────

export function FenceOptimizationFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 220"
      role="img"
      aria-label="Fal melletti téglalap alakú kerítés optimalizálása: a meglévő falhoz merőleges két x oldal és a fallal párhuzamos y oldal, magyar derékszög-jelölésekkel"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={204} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Meglévő fal sraffozva */}
      <rect x={44} y={28} width={250} height={18} fill="#cbd5e1" stroke={SLATE} strokeWidth={1.6} />
      {[56, 76, 96, 116, 136, 156, 176, 196, 216, 236, 256, 276].map((hx) => (
        <line key={hx} x1={hx} y1={46} x2={hx + 10} y2={28} stroke={SLATE} strokeWidth={1.1} />
      ))}
      <text x={169} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Meglévő egyenes fal (ide nem kell kerítés)
      </text>

      {/* Bekerített téglalap */}
      <rect x={76} y={46} width={186} height={116} fill={EMERALD_BG} fillOpacity={0.65} />
      {/* 3 oldalon kerítés */}
      <polyline points="76,46 76,162 262,162 262,46" fill="none" stroke={EMERALD} strokeWidth={3.2} />

      {/* Magyar derékszög-jelölések a sarkoknál */}
      {rightAngleMark(76, 46, 1, 1, 13, SLATE)}
      {rightAngleMark(262, 46, -1, 1, 13, SLATE)}
      {rightAngleMark(76, 162, 1, -1, 13, DARK_EMERALD)}

      {/* Méretfeliratok */}
      <text x={60} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>x</text>
      <text x={278} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>x</text>
      <text x={169} y={182} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>y = K − 2x</text>
      <text x={169} y={110} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        T = x · y
      </text>

      {/* Jobb oldali képletkártya */}
      <rect x={312} y={36} width={206} height={154} rx={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={415} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Optimalizálási modell
      </text>
      <line x1={328} y1={68} x2={502} y2={68} stroke={GRID} strokeWidth={1.2} />

      <text x={326} y={90} fontSize={11.5} fontWeight={700} fill={SLATE}>Mellékfeltétel:</text>
      <text x={326} y={107} fontSize={11.5} fill={DARK_EMERALD}>2x + y = K  ⇒  y = K − 2x</text>

      <text x={326} y={130} fontSize={11.5} fontWeight={700} fill={SLATE}>Célfüggvény:</text>
      <text x={326} y={147} fontSize={11.5} fill={DARK_INDIGO}>T(x) = x · (K − 2x) = Kx − 2x²</text>

      <text x={326} y={170} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        T′(x) = K − 4x = 0 ⇒ x = K/4, y = K/2
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Gazdasági profit/költség optimalizálás (határbevétel = határköltség)
// ─────────────────────────────────────────────────────────────

export function ProfitOptimizationFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // R(x) = 10x - 0.5x², C(x) = 8 + 2x + 0.3x² -> P(x) = -0.8x² + 8x - 8
  // P′(x) = -1.6x + 8 = 0 => x* = 5, R(5) = 37.5, C(5) = 25.5, P(5) = 12
  const R = (x: number) => 10 * x - 0.5 * x * x;
  const C = (x: number) => 8 + 2 * x + 0.3 * x * x;

  const toX = (x: number) => 56 + x * 42;
  const toY = (y: number) => 206 - y * 3.1;

  const rPath = buildCurvePath(R, 0, 9.6, toX, toY, 70);
  const cPath = buildCurvePath(C, 0, 9.2, toX, toY, 70);

  // Párhuzamos érintők x* = 5-nél (meredekség m = 5)
  const rT1x = toX(3.3);
  const rT1y = toY(R(5) + 5 * (3.3 - 5));
  const rT2x = toX(6.7);
  const rT2y = toY(R(5) + 5 * (6.7 - 5));

  const cT1x = toX(3.3);
  const cT1y = toY(C(5) + 5 * (3.3 - 5));
  const cT2x = toX(6.7);
  const cT2y = toY(C(5) + 5 * (6.7 - 5));

  return (
    <svg
      viewBox="0 0 540 250"
      role="img"
      aria-label="Gazdasági profitoptimalizálás: a bevételi görbe R(x) és a költséggörbe C(x) közötti legnagyobb függőleges távolság az x* optimális mennyiségnél van, ahol a két érintő párhuzamos, tehát R′(x*) = C′(x*)"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={234} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Tengelyek */}
      {arrowLine(46, toY(0), 494, toY(0), MUTED, 1.4)}
      {arrowLine(toX(0), 216, toX(0), 26, MUTED, 1.4)}
      <text x={500} y={toY(0) + 4} fontSize={11} fill={MUTED}>x (db)</text>
      <text x={toX(0) + 8} y={32} fontSize={11} fill={MUTED}>Ft</text>

      {/* Görbék */}
      <path d={rPath} fill="none" stroke={EMERALD} strokeWidth={2.8} strokeLinecap="round" />
      <path d={cPath} fill="none" stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Párhuzamos érintők x*-nál */}
      <line x1={rT1x} y1={rT1y} x2={rT2x} y2={rT2y} stroke={PURPLE} strokeWidth={1.7} strokeDasharray="5 4" />
      <line x1={cT1x} y1={cT1y} x2={cT2x} y2={cT2y} stroke={PURPLE} strokeWidth={1.7} strokeDasharray="5 4" />

      {/* Optimális x* függőleges szakasz = P_max */}
      <line x1={toX(5)} y1={toY(0)} x2={toX(5)} y2={toY(C(5))} stroke={AMBER} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={toX(5)} y1={toY(C(5))} x2={toX(5)} y2={toY(R(5))} stroke={AMBER} strokeWidth={3} />
      <circle cx={toX(5)} cy={toY(R(5))} r={4.5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(5)} cy={toY(C(5))} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={toX(5)} y={toY(0) + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>x*</text>

      {/* Címkék */}
      <text x={toX(8.3)} y={toY(R(8.3)) - 10} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Bevétel R(x)
      </text>
      <text x={toX(8.0)} y={toY(C(8.0)) - 10} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Költség C(x)
      </text>

      {/* Profit doboz */}
      <rect x={282} y={96} width={96} height={24} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={330} y={112} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        max profit P(x*)
      </text>
      {arrowLine(282, 108, toX(5) + 5, toY((R(5) + C(5)) / 2), AMBER, 1.4)}

      {/* Határbevétel = Határköltség magyarázat */}
      <rect x={282} y={134} width={224} height={54} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={394} y={152} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P(x) = R(x) − C(x) maximális, ha:
      </text>
      <text x={394} y={168} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P′(x*) = 0  ⇔  R′(x*) = C′(x*)
      </text>
      <text x={394} y={182} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        (párhuzamos érintők: határbevétel = határköltség)
      </text>
    </svg>
  );
}
