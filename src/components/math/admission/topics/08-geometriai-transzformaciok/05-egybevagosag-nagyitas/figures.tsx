import { useId } from 'react';

/** 8.5 Egybevágóság, nagyítás és kicsinyítés – altéma-specifikus egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

/** Magyar derékszög-jelölés: negyedkörív + középponti pont (SOHA nem kis négyzet). */
function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 12,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
}) {
  const lenU = Math.hypot(ux, uy) || 1;
  const lenW = Math.hypot(wx, wy) || 1;
  const nux = ux / lenU;
  const nuy = uy / lenU;
  const nwx = wx / lenW;
  const nwy = wy / lenW;

  const p1x = vx + r * nux;
  const p1y = vy + r * nuy;
  const p2x = vx + r * nwx;
  const p2y = vy + r * nwy;

  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  const dx = vx + 0.35 * r * (nux + nwx);
  const dy = vy + 0.35 * r * (nuy + nwy);

  return (
    <g data-right-angle="mark">
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={Number(dx.toFixed(2))} cy={Number(dy.toFixed(2))} r={2} fill={color} />
    </g>
  );
}

/** Négyzetháló segédrács (kizárólag <line> elemekből). */
function SquareGridLines({
  x0,
  y0,
  cols,
  rows,
  cell,
}: {
  x0: number;
  y0: number;
  cols: number;
  rows: number;
  cell: number;
}) {
  const lines = [];
  for (let c = 0; c <= cols; c++) {
    const x = x0 + c * cell;
    lines.push(
      <line
        key={`v-${c}`}
        x1={x}
        y1={y0}
        x2={x}
        y2={y0 + rows * cell}
        stroke={GRID}
        strokeWidth={1}
      />,
    );
  }
  for (let r = 0; r <= rows; r++) {
    const y = y0 + r * cell;
    lines.push(
      <line
        key={`h-${r}`}
        x1={x0}
        y1={y}
        x2={x0 + cols * cell}
        y2={y}
        stroke={GRID}
        strokeWidth={1}
      />,
    );
  }
  return <g>{lines}</g>;
}

/**
 * 1. Egybevágó alakzatok négyzethálón:
 * - 'theory': két egybevágó derékszögű L-alakzat / háromszög (eltolva és elforgatva), megőrzött derékszögekkel.
 * - 'quiz-pick': 4 alakzat (A, B, C, D) a négyzethálón; a diák kiválasztja, melyik kettő egybevágó.
 * - 'quiz-triangle': két egybevágó derékszögű háromszög oldalhosszakkal és egy ismeretlen '?' oldallal.
 */
export function CongruentShapesGridFigure({
  mode = 'theory',
  unknownLabel = '?',
  maxWidth = 440,
  ariaLabel,
}: {
  mode?: 'theory' | 'quiz-pick' | 'quiz-triangle';
  unknownLabel?: string;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  if (mode === 'quiz-pick') {
    const W = 440;
    const H = 250;
    const cell = 20;
    const x0 = 20;
    const y0 = 25;
    // Rács: 20 oszlop × 10 sor
    // A: 3×2-es L-alakzat (4 négyzet) (c:1..3, r:1..3)
    const polyA = [
      [1, 1],
      [2, 1],
      [2, 3],
      [3, 3],
      [3, 4],
      [1, 4],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');
    // B: ugyanez elforgatva 90°-kal (4 négyzet) (c:6..9, r:1..3)
    const polyB = [
      [6, 1],
      [9, 1],
      [9, 2],
      [7, 2],
      [7, 3],
      [6, 3],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');
    // C: 5 négyzetből álló T-alakzat (NEM egybevágó) (c:11..14, r:1..3)
    const polyC = [
      [11, 1],
      [14, 1],
      [14, 2],
      [13, 2],
      [13, 4],
      [12, 4],
      [12, 2],
      [11, 2],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');
    // D: 2×2-es négyzet (4 négyzet, de más alakú) (c:16..18, r:1..3)
    const polyD = [
      [16, 1],
      [18, 1],
      [18, 3],
      [16, 3],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Négy alakzat négyzethálón: A, B, C és D jelöléssel'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        <SquareGridLines x0={x0} y0={y0} cols={20} rows={10} cell={cell} />

        <polygon points={polyA} fill="rgba(124, 58, 237, 0.22)" stroke={PURPLE} strokeWidth={2.2} />
        <RightAngleMark vx={x0 + 1 * cell} vy={y0 + 4 * cell} ux={1} uy={0} wx={0} wy={-1} r={10} color={PURPLE} />
        <text x={x0 + 2 * cell} y={y0 + 5.3 * cell} fontSize={13} fontWeight={700} fill={PURPLE} textAnchor="middle">
          A
        </text>

        <polygon points={polyB} fill="rgba(79, 70, 229, 0.22)" stroke={INDIGO} strokeWidth={2.2} />
        <RightAngleMark vx={x0 + 6 * cell} vy={y0 + 1 * cell} ux={1} uy={0} wx={0} wy={1} r={10} color={INDIGO} />
        <text x={x0 + 7.5 * cell} y={y0 + 5.3 * cell} fontSize={13} fontWeight={700} fill={INDIGO} textAnchor="middle">
          B
        </text>

        <polygon points={polyC} fill="rgba(5, 150, 105, 0.2)" stroke={EMERALD} strokeWidth={2.2} />
        <text x={x0 + 12.5 * cell} y={y0 + 5.3 * cell} fontSize={13} fontWeight={700} fill={EMERALD} textAnchor="middle">
          C
        </text>

        <polygon points={polyD} fill="rgba(217, 119, 6, 0.2)" stroke={AMBER} strokeWidth={2.2} />
        <RightAngleMark vx={x0 + 16 * cell} vy={y0 + 3 * cell} ux={1} uy={0} wx={0} wy={-1} r={10} color={AMBER} />
        <text x={x0 + 17 * cell} y={y0 + 5.3 * cell} fontSize={13} fontWeight={700} fill={AMBER} textAnchor="middle">
          D
        </text>

        <text x={W / 2} y={H - 18} fontSize={11.5} fill={MUTED} textAnchor="middle">
          Melyik két alakzat egybevágó a négyzethálón?
        </text>
      </svg>
    );
  }

  if (mode === 'quiz-triangle') {
    const W = 420;
    const H = 215;
    // Bal oldali derékszögű háromszög: A(50,165), B(160,165), C(50,65)
    // Jobb oldali egybevágó, elforgatott háromszög: A'(355,65), B'(355,175), C'(255,65)
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Két egybevágó derékszögű háromszög oldalhosszakkal'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

        {/* Bal háromszög */}
        <polygon points="55,162 165,162 55,62" fill="rgba(124, 58, 237, 0.14)" stroke={PURPLE} strokeWidth={2.2} />
        <RightAngleMark vx={55} vy={162} ux={1} uy={0} wx={0} wy={-1} r={13} color={PURPLE} />
        <text x={44} y={176} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
        <text x={170} y={176} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
        <text x={44} y={58} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
        <text x={110} y={178} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">6 cm</text>
        <text x={32} y={115} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">5 cm</text>

        {/* Jobb háromszög */}
        <polygon points="355,62 355,172 255,62" fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth={2.2} />
        <RightAngleMark vx={355} vy={62} ux={-1} uy={0} wx={0} wy={1} r={13} color={EMERALD} />
        <text x={364} y={58} fontSize={12} fontWeight={700} fill={SLATE}>A&apos;</text>
        <text x={364} y={182} fontSize={12} fontWeight={700} fill={SLATE}>B&apos;</text>
        <text x={242} y={58} fontSize={12} fontWeight={700} fill={SLATE}>C&apos;</text>
        <text x={305} y={52} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="middle">5 cm</text>
        <text x={378} y={120} fontSize={12.5} fontWeight={700} fill={ROSE} textAnchor="middle">{unknownLabel}</text>

        <text x={W / 2} y={202} fontSize={11.5} fill={MUTED} textAnchor="middle">
          Az ABC és az A&apos;B&apos;C&apos; háromszögek egybevágók
        </text>
      </svg>
    );
  }

  // 'theory': két egybevágó derékszögű háromszög négyzethálón (3×4-es befogók) + szögmegőrzés
  const W = 430;
  const H = 225;
  const cell = 22;
  const x0 = 23;
  const y0 = 24;
  // Bal: (1,1) -> (1,5) -> (4,5)
  const tri1 = [
    [1, 1],
    [1, 5],
    [4, 5],
  ]
    .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
    .join(' ');
  // Jobb (elforgatott és eltolt): (10,2) -> (14,2) -> (14,5)
  const tri2 = [
    [10, 2],
    [14, 2],
    [14, 5],
  ]
    .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Két egybevágó derékszögű háromszög négyzethálón'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <SquareGridLines x0={x0} y0={y0} cols={17} rows={7} cell={cell} />

      <polygon points={tri1} fill="rgba(124, 58, 237, 0.18)" stroke={PURPLE} strokeWidth={2.4} />
      <RightAngleMark vx={x0 + 1 * cell} vy={y0 + 5 * cell} ux={1} uy={0} wx={0} wy={-1} r={13} color={PURPLE} />
      <text x={x0 + 0.5 * cell} y={y0 + 3 * cell} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="end">
        4
      </text>
      <text x={x0 + 2.5 * cell} y={y0 + 5.75 * cell} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">
        3
      </text>
      <text x={x0 + 2.5 * cell} y={y0 + 6.7 * cell} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">
        F
      </text>

      <polygon points={tri2} fill="rgba(5, 150, 105, 0.18)" stroke={EMERALD} strokeWidth={2.4} />
      <RightAngleMark vx={x0 + 14 * cell} vy={y0 + 2 * cell} ux={-1} uy={0} wx={0} wy={1} r={13} color={EMERALD} />
      <text x={x0 + 12 * cell} y={y0 + 1.55 * cell} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="middle">
        4
      </text>
      <text x={x0 + 14.55 * cell} y={y0 + 3.6 * cell} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        3
      </text>
      <text x={x0 + 12 * cell} y={y0 + 6.7 * cell} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="middle">
        F&apos; (egybevágó!)
      </text>

      <text x={W / 2} y={H - 14} fontSize={11.5} fill={MUTED} textAnchor="middle">
        Az oldalak hossza (3 és 4 egység) és a derékszög is változatlan marad
      </text>
    </svg>
  );
}

/**
 * 2. Nagyítás és kicsinyítés négyzethálón:
 * - 'enlarge-2x': 2×3-as derékszögű háromszög kétszeres nagyítása (4×6-os), megőrzött derékszögekkel.
 * - 'reduce-half': 4×6-os téglalap kicsinyítése a felére (2×3-as), négyzetrácsban.
 * - 'quiz-scale': eredeti és nagyított/kicsinyített alakzat, ahol a kért adat '?' jelölésű.
 */
export function GridScalingFigure({
  mode = 'enlarge-2x',
  unknownSide = '?',
  maxWidth = 440,
  ariaLabel,
}: {
  mode?: 'enlarge-2x' | 'reduce-half' | 'quiz-scale';
  unknownSide?: string;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  if (mode === 'reduce-half') {
    const W = 440;
    const H = 225;
    const cell = 20;
    const x0 = 20;
    const y0 = 22;
    // Eredeti téglalap: 6×4 egység (c:1..7, r:2..6)
    const bigRect = [
      [1, 2],
      [7, 2],
      [7, 6],
      [1, 6],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');
    // Kicsinyített téglalap (fele): 3×2 egység (c:12..15, r:3..5)
    const smallRect = [
      [12, 3],
      [15, 3],
      [15, 5],
      [12, 5],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? '6-szor 4-es téglalap kicsinyítése a felére, 3-szor 2-es téglalapra'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        <SquareGridLines x0={x0} y0={y0} cols={20} rows={8} cell={cell} />

        <polygon points={bigRect} fill="rgba(79, 70, 229, 0.16)" stroke={INDIGO} strokeWidth={2.2} />
        <RightAngleMark vx={x0 + 1 * cell} vy={y0 + 6 * cell} ux={1} uy={0} wx={0} wy={-1} r={11} color={INDIGO} />
        <text x={x0 + 4 * cell} y={y0 + 1.55 * cell} fontSize={11.5} fontWeight={700} fill={INDIGO} textAnchor="middle">
          6 egység
        </text>
        <text x={x0 + 7.4 * cell} y={y0 + 4.2 * cell} fontSize={11.5} fontWeight={700} fill={INDIGO}>
          4
        </text>

        <polygon points={smallRect} fill="rgba(5, 150, 105, 0.2)" stroke={EMERALD} strokeWidth={2.2} />
        <RightAngleMark vx={x0 + 12 * cell} vy={y0 + 5 * cell} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
        <text x={x0 + 13.5 * cell} y={y0 + 2.55 * cell} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="middle">
          3 egység
        </text>
        <text x={x0 + 15.4 * cell} y={y0 + 4.2 * cell} fontSize={11.5} fontWeight={700} fill={EMERALD}>
          2
        </text>

        <text x={W / 2} y={H - 16} fontSize={11.5} fill={MUTED} textAnchor="middle">
          Felére kicsinyítés: az oldalak feleződnek (6 → 3, 4 → 2), a derékszögek megmaradnak
        </text>
      </svg>
    );
  }

  if (mode === 'quiz-scale') {
    const W = 430;
    const H = 225;
    const cell = 20;
    const x0 = 25;
    const y0 = 22;
    // Kis derékszögű háromszög: 2×3 (c:1..3, r:4..7)
    const triSmall = [
      [1, 4],
      [1, 7],
      [3, 7],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');
    // Nagyított: 4×6 (c:9..13, r:1..7)
    const triLarge = [
      [9, 1],
      [9, 7],
      [13, 7],
    ]
      .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
      .join(' ');

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Kis derékszögű háromszög és felnagyított képe négyzethálón'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {unknownSide === '?' ? (
          <SquareGridLines x0={x0} y0={y0 + 3 * cell} cols={4} rows={5} cell={cell} />
        ) : (
          <SquareGridLines x0={x0} y0={y0} cols={19} rows={8} cell={cell} />
        )}

        <polygon points={triSmall} fill="rgba(124, 58, 237, 0.18)" stroke={PURPLE} strokeWidth={2.2} />
        <RightAngleMark vx={x0 + 1 * cell} vy={y0 + 7 * cell} ux={1} uy={0} wx={0} wy={-1} r={10} color={PURPLE} />
        <text x={x0 + 0.55 * cell} y={y0 + 5.7 * cell} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="end">
          3
        </text>
        <text x={x0 + 2 * cell} y={y0 + 7.75 * cell} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">
          2
        </text>

        <polygon points={triLarge} fill="rgba(225, 29, 72, 0.14)" stroke={ROSE} strokeWidth={2.2} />
        <RightAngleMark vx={x0 + 9 * cell} vy={y0 + 7 * cell} ux={1} uy={0} wx={0} wy={-1} r={12} color={ROSE} />
        <text x={x0 + 8.45 * cell} y={y0 + 4.2 * cell} fontSize={12} fontWeight={700} fill={ROSE} textAnchor="end">
          {unknownSide}
        </text>
        <text x={x0 + 11 * cell} y={y0 + 7.75 * cell} fontSize={12} fontWeight={700} fill={ROSE} textAnchor="middle">
          4
        </text>

        <text x={W / 2} y={H - 14} fontSize={11.5} fill={MUTED} textAnchor="middle">
          Az eredeti és a felnagyított derékszögű háromszög
        </text>
      </svg>
    );
  }

  // 'enlarge-2x': 2×3-as derékszögű háromszög kétszeresére nagyítása (4×6-os)
  const W = 430;
  const H = 230;
  const cell = 21;
  const x0 = 26;
  const y0 = 22;
  const triSmall = [
    [1, 4],
    [1, 7],
    [3, 7],
  ]
    .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
    .join(' ');
  const triLarge = [
    [8, 1],
    [8, 7],
    [12, 7],
  ]
    .map(([c, r]) => `${x0 + c * cell},${y0 + r * cell}`)
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Derékszögű háromszög kétszeres nagyítása négyzethálón'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <SquareGridLines x0={x0} y0={y0} cols={18} rows={8} cell={cell} />

      <polygon points={triSmall} fill="rgba(124, 58, 237, 0.18)" stroke={PURPLE} strokeWidth={2.2} />
      <RightAngleMark vx={x0 + 1 * cell} vy={y0 + 7 * cell} ux={1} uy={0} wx={0} wy={-1} r={10} color={PURPLE} />
      <text x={x0 + 0.6 * cell} y={y0 + 5.7 * cell} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="end">
        3
      </text>
      <text x={x0 + 2 * cell} y={y0 + 7.75 * cell} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">
        2
      </text>

      <polygon points={triLarge} fill="rgba(5, 150, 105, 0.16)" stroke={EMERALD} strokeWidth={2.2} />
      <RightAngleMark vx={x0 + 8 * cell} vy={y0 + 7 * cell} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
      <text x={x0 + 7.55 * cell} y={y0 + 4.2 * cell} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="end">
        6
      </text>
      <text x={x0 + 10 * cell} y={y0 + 7.75 * cell} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="middle">
        4
      </text>

      <text x={x0 + 15.2 * cell} y={y0 + 3.4 * cell} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="middle">
        2× nagyítás
      </text>
      <text x={x0 + 15.2 * cell} y={y0 + 4.6 * cell} fontSize={11} fill={MUTED} textAnchor="middle">
        oldalak: 2×
      </text>
      <text x={x0 + 15.2 * cell} y={y0 + 5.6 * cell} fontSize={11} fill={MUTED} textAnchor="middle">
        szögek: változatlan
      </text>

      <text x={W / 2} y={H - 14} fontSize={11.5} fill={MUTED} textAnchor="middle">
        Minden oldalhossz kétszeresére nő, de a 90°-os szög és az alak változatlan marad
      </text>
    </svg>
  );
}

/**
 * 3. Egybevágóság mint transzformációk egymásutánja (8. osztály):
 * Eredeti ABC háromszög -> tengelyes tükrözés t egyenesre (A₁B₁C₁) -> eltolás v vektorral (A₂B₂C₂).
 * A tükörtengelyen data-mirror-axis="true" van (nyíl nélkül!), az eltolásvektoron data-arrow-kind="vector".
 */
export function CongruenceCompositionFigure({
  maxWidth = 440,
  ariaLabel,
}: {
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const markerId = `vec-${uid}`;
  const W = 440;
  const H = 235;

  // t tükörtengely x = 185 (függőleges)
  const tx = 185;
  // ABC derékszögű háromszög balra: A(65,155), B(135,155), C(65,75)
  const A = { x: 65, y: 155 };
  const B = { x: 135, y: 155 };
  const C = { x: 65, y: 75 };
  // A1B1C1 tükörkép: x' = 2*tx - x => A1(305,155), B1(235,155), C1(305,75)
  const A1 = { x: 305, y: 155 };
  const B1 = { x: 235, y: 155 };
  const C1 = { x: 305, y: 75 };
  // A2B2C2 eltolt: v = (+75, +28) => A2(380,183), B2(310,183), C2(380,103)
  const vx = 75;
  const vy = 28;
  const A2 = { x: A1.x + vx, y: A1.y + vy };
  const B2 = { x: B1.x + vx, y: B1.y + vy };
  const C2 = { x: C1.x + vx, y: C1.y + vy };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Egybevágóság mint tengelyes tükrözés és eltolás egymásutánja'}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 Z" fill={AMBER} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Tükörtengely t (NYÍL NÉLKÜL!) */}
      <line
        x1={tx}
        y1={24}
        x2={tx}
        y2={198}
        stroke={ROSE}
        strokeWidth={2}
        strokeDasharray="6 4"
        data-mirror-axis="true"
      />
      <text x={tx + 6} y={36} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        t
      </text>

      {/* Tükrözési segédvonal CC1 és derékszög */}
      <line x1={C.x} y1={C.y} x2={C1.x} y2={C1.y} stroke={GRID} strokeWidth={1.5} strokeDasharray="3 3" />
      <RightAngleMark vx={tx} vy={C.y} ux={-1} uy={0} wx={0} wy={1} r={10} color={ROSE} />

      {/* Eredeti ABC */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(124, 58, 237, 0.16)"
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <RightAngleMark vx={A.x} vy={A.y} ux={1} uy={0} wx={0} wy={-1} r={12} color={PURPLE} />
      <text x={A.x - 12} y={A.y + 12} fontSize={11.5} fontWeight={700} fill={PURPLE}>A</text>
      <text x={B.x + 6} y={B.y + 12} fontSize={11.5} fontWeight={700} fill={PURPLE}>B</text>
      <text x={C.x - 12} y={C.y - 4} fontSize={11.5} fontWeight={700} fill={PURPLE}>C</text>

      {/* Köztes A1B1C1 (szaggatott) */}
      <polygon
        points={`${A1.x},${A1.y} ${B1.x},${B1.y} ${C1.x},${C1.y}`}
        fill="rgba(79, 70, 229, 0.1)"
        stroke={INDIGO}
        strokeWidth={1.9}
        strokeDasharray="5 3"
      />
      <RightAngleMark vx={A1.x} vy={A1.y} ux={-1} uy={0} wx={0} wy={-1} r={11} color={INDIGO} />
      <text x={A1.x - 12} y={A1.y + 14} fontSize={11} fontWeight={700} fill={INDIGO}>A₁</text>
      <text x={B1.x - 16} y={B1.y + 14} fontSize={11} fontWeight={700} fill={INDIGO}>B₁</text>
      <text x={C1.x - 12} y={C1.y - 6} fontSize={11} fontWeight={700} fill={INDIGO}>C₁</text>

      {/* Végső A2B2C2 */}
      <polygon
        points={`${A2.x},${A2.y} ${B2.x},${B2.y} ${C2.x},${C2.y}`}
        fill="rgba(5, 150, 105, 0.18)"
        stroke={EMERALD}
        strokeWidth={2.2}
      />
      <RightAngleMark vx={A2.x} vy={A2.y} ux={-1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
      <text x={A2.x + 6} y={A2.y + 12} fontSize={11.5} fontWeight={700} fill={EMERALD}>A₂</text>
      <text x={B2.x - 16} y={B2.y + 16} fontSize={11.5} fontWeight={700} fill={EMERALD}>B₂</text>
      <text x={C2.x + 6} y={C2.y - 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>C₂</text>

      {/* Eltolásvektor C1 -> C2 */}
      <line
        x1={C1.x}
        y1={C1.y}
        x2={C2.x}
        y2={C2.y}
        stroke={AMBER}
        strokeWidth={2.2}
        data-arrow-kind="vector"
        markerEnd={`url(#${markerId})`}
      />
      <text x={(C1.x + C2.x) / 2 + 4} y={(C1.y + C2.y) / 2 - 9} fontSize={12} fontWeight={700} fill={AMBER}>
        v
      </text>

      <text x={W / 2} y={H - 12} fontSize={11.5} fill={MUTED} textAnchor="middle">
        Tengelyes tükrözés + eltolás: az ABC és A₂B₂C₂ háromszögek egybevágók
      </text>
    </svg>
  );
}

/**
 * 4. Terület és kerület változása nagyításkor:
 * - 'grid-squares': egy kis négyzet (1×1) vs 2×-es (2×2 = 4 kis négyzet) és 3×-os (3×3 = 9 kis négyzet),
 *   kizárólag <polygon> és <line> elemekkel (SOHA nem kis <rect>!).
 * - 'quiz-area': két hasonló háromszög, ahol a kért terület vagy arány '?' jelölésű.
 */
export function AreaScalingFigure({
  mode = 'grid-squares',
  leftLabel = 'T₁ = 12 cm²',
  rightLabel = '?',
  scaleLabel = 'k = 2',
  maxWidth = 440,
  ariaLabel,
}: {
  mode?: 'grid-squares' | 'quiz-area';
  leftLabel?: string;
  rightLabel?: string;
  scaleLabel?: string;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  if (mode === 'quiz-area') {
    const W = 420;
    const H = 205;
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Két hasonló derékszögű háromszög területének összehasonlítása'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

        {/* Kisebb háromszög */}
        <polygon points="55,152 135,152 55,92" fill="rgba(124, 58, 237, 0.16)" stroke={PURPLE} strokeWidth={2.2} />
        <RightAngleMark vx={55} vy={152} ux={1} uy={0} wx={0} wy={-1} r={11} color={PURPLE} />
        <text x={82} y={139} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">
          {leftLabel}
        </text>

        {/* Középen arány */}
        <text x={188} y={118} fontSize={13} fontWeight={700} fill={SLATE} textAnchor="middle">
          {scaleLabel}
        </text>

        {/* Nagyobb háromszög */}
        <polygon points="240,162 375,162 240,56" fill="rgba(5, 150, 105, 0.16)" stroke={EMERALD} strokeWidth={2.2} />
        <RightAngleMark vx={240} vy={162} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
        <text x={286} y={136} fontSize={13} fontWeight={700} fill={ROSE} textAnchor="middle">
          {rightLabel}
        </text>

        <text x={W / 2} y={192} fontSize={11.5} fill={MUTED} textAnchor="middle">
          A nagyobb háromszög minden oldala a kisebb megfelelő oldalának megfelelő arányú nagyítása
        </text>
      </svg>
    );
  }

  // 'grid-squares': 1×1, 2×2 (4 darab), 3×3 (9 darab) négyzet
  const W = 440;
  const H = 210;
  const u = 30;
  const renderTiledSquare = (ox: number, oy: number, n: number, fill: string, stroke: string) => {
    const size = n * u;
    const lines = [];
    for (let i = 1; i < n; i++) {
      lines.push(
        <line key={`v-${i}`} x1={ox + i * u} y1={oy} x2={ox + i * u} y2={oy + size} stroke={stroke} strokeWidth={1.2} strokeDasharray="3 2" />,
        <line key={`h-${i}`} x1={ox} y1={oy + i * u} x2={ox + size} y2={oy + i * u} stroke={stroke} strokeWidth={1.2} strokeDasharray="3 2" />,
      );
    }
    return (
      <g>
        <polygon
          points={`${ox},${oy} ${ox + size},${oy} ${ox + size},${oy + size} ${ox},${oy + size}`}
          fill={fill}
          stroke={stroke}
          strokeWidth={2.2}
        />
        {lines}
        <RightAngleMark vx={ox} vy={oy + size} ux={1} uy={0} wx={0} wy={-1} r={9} color={stroke} />
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Négyzet nagyítása 2-szeresére és 3-szorosára: a kis négyzetek száma 4-re és 9-re nő'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {renderTiledSquare(38, 92, 1, 'rgba(124, 58, 237, 0.18)', PURPLE)}
      <text x={53} y={142} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">k = 1</text>
      <text x={53} y={159} fontSize={11} fill={MUTED} textAnchor="middle">1 kis négyzet</text>

      {renderTiledSquare(135, 62, 2, 'rgba(79, 70, 229, 0.16)', INDIGO)}
      <text x={165} y={142} fontSize={12} fontWeight={700} fill={INDIGO} textAnchor="middle">k = 2</text>
      <text x={165} y={159} fontSize={11} fill={MUTED} textAnchor="middle">4 kis négyzet (2²)</text>

      {renderTiledSquare(275, 32, 3, 'rgba(5, 150, 105, 0.16)', EMERALD)}
      <text x={320} y={142} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="middle">k = 3</text>
      <text x={320} y={159} fontSize={11} fill={MUTED} textAnchor="middle">9 kis négyzet (3²)</text>

      <text x={W / 2} y={193} fontSize={11.5} fill={SLATE} textAnchor="middle">
        Az oldal k-szorosára nő, a terület pedig k²-szeresére változik
      </text>
    </svg>
  );
}

/**
 * 5. Két hasonló derékszögű háromszög oldalhosszakkal (6. és 8. osztályos kvízhez / példához).
 */
export function SimilarTrianglesQuizFigure({
  a1 = '3 cm',
  b1 = '4 cm',
  a2 = '9 cm',
  b2 = '?',
  maxWidth = 420,
  ariaLabel,
}: {
  a1?: string;
  b1?: string;
  a2?: string;
  b2?: string;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 420;
  const H = 205;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Két egymásból nagyítással kapott derékszögű háromszög oldalhosszakkal'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Kisebb */}
      <polygon points="55,152 135,152 55,92" fill="rgba(124, 58, 237, 0.15)" stroke={PURPLE} strokeWidth={2.2} />
      <RightAngleMark vx={55} vy={152} ux={1} uy={0} wx={0} wy={-1} r={11} color={PURPLE} />
      <text x={32} y={126} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">{a1}</text>
      <text x={95} y={170} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">{b1}</text>

      {/* Nagyobb */}
      <polygon points="225,162 365,162 225,52" fill="rgba(5, 150, 105, 0.15)" stroke={EMERALD} strokeWidth={2.2} />
      <RightAngleMark vx={225} vy={162} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
      <text x={198} y={112} fontSize={12.5} fontWeight={700} fill={EMERALD} textAnchor="middle">{a2}</text>
      <text x={295} y={181} fontSize={12.5} fontWeight={700} fill={ROSE} textAnchor="middle">{b2}</text>

      <text x={W / 2} y={197} fontSize={11.5} fill={MUTED} textAnchor="middle">
        A két háromszög azonos alakú (nagyítással keletkezett)
      </text>
    </svg>
  );
}

/**
 * 6. Háromszögek egybevágóságának 4 alapesete (OOO, OSO, SOS, OOSz – 8. osztály).
 * Tiszta, nyílmentes geometriai jelölések (egyforma oldalak vonáskával, egyforma szögek ívvel).
 */
export function TriangleCongruenceCasesFigure({
  maxWidth = 460,
  ariaLabel,
}: {
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 460;
  const H = 260;

  const drawTick = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    count: 1 | 2 | 3,
    color: string,
  ) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len;
    const ty = dy / len;
    const nx = -ty;
    const ny = tx;
    const offsets = count === 1 ? [0] : count === 2 ? [-3, 3] : [-5, 0, 5];
    return (
      <g>
        {offsets.map((off, i) => {
          const cx = mx + off * tx;
          const cy = my + off * ty;
          return (
            <line
              key={i}
              x1={cx - 4.5 * nx}
              y1={cy - 4.5 * ny}
              x2={cx + 4.5 * nx}
              y2={cy + 4.5 * ny}
              stroke={color}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    );
  };

  const drawAngleArc = (
    vx: number,
    vy: number,
    ax: number,
    ay: number,
    bx: number,
    by: number,
    r: number,
    color: string,
  ) => {
    const u1x = ax - vx;
    const u1y = ay - vy;
    const u2x = bx - vx;
    const u2y = by - vy;
    const l1 = Math.hypot(u1x, u1y) || 1;
    const l2 = Math.hypot(u2x, u2y) || 1;
    const p1x = vx + (u1x / l1) * r;
    const p1y = vy + (u1y / l1) * r;
    const p2x = vx + (u2x / l2) * r;
    const p2y = vy + (u2y / l2) * r;
    const cross = (u1x / l1) * (u2y / l2) - (u1y / l1) * (u2x / l2);
    const sweep = cross >= 0 ? 1 : 0;
    return (
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={2}
      />
    );
  };

  const panelBg = (x: number, y: number, w: number, h: number) => (
    <polygon
      points={`${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}`}
      fill="#f8fafc"
      stroke={GRID}
      strokeWidth={1.2}
    />
  );

  // Panel 1: OOO (bal felső)
  const p1A = [28, 102] as const;
  const p1B = [106, 102] as const;
  const p1C = [54, 44] as const;
  const p1A2 = [132, 102] as const;
  const p1B2 = [210, 102] as const;
  const p1C2 = [158, 44] as const;

  // Panel 2: OSO (jobb felső)
  const p2A = [254, 102] as const;
  const p2B = [332, 102] as const;
  const p2C = [280, 44] as const;
  const p2A2 = [358, 102] as const;
  const p2B2 = [436, 102] as const;
  const p2C2 = [384, 44] as const;

  // Panel 3: SOS (bal alsó)
  const p3A = [28, 228] as const;
  const p3B = [106, 228] as const;
  const p3C = [56, 172] as const;
  const p3A2 = [132, 228] as const;
  const p3B2 = [210, 228] as const;
  const p3C2 = [160, 172] as const;

  // Panel 4: OOSz (jobb alsó – két oldal és a nagyobbikkal szemközti szög)
  const p4A = [254, 228] as const;
  const p4B = [332, 228] as const;
  const p4C = [272, 170] as const;
  const p4A2 = [358, 228] as const;
  const p4B2 = [436, 228] as const;
  const p4C2 = [376, 170] as const;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Háromszögek egybevágóságának négy alapesete: OOO, OSO, SOS és OOSz'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* 1. OOO */}
      {panelBg(12, 12, 212, 112)}
      <text x={118} y={29} fontSize={12} fontWeight={800} fill={PURPLE} textAnchor="middle">
        1. OOO (három oldal)
      </text>
      <polygon points={`${p1A[0]},${p1A[1]} ${p1B[0]},${p1B[1]} ${p1C[0]},${p1C[1]}`} fill="rgba(124, 58, 237, 0.14)" stroke={PURPLE} strokeWidth={2} />
      <polygon points={`${p1A2[0]},${p1A2[1]} ${p1B2[0]},${p1B2[1]} ${p1C2[0]},${p1C2[1]}`} fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth={2} />
      {drawTick(p1A[0], p1A[1], p1B[0], p1B[1], 1, ROSE)}
      {drawTick(p1A2[0], p1A2[1], p1B2[0], p1B2[1], 1, ROSE)}
      {drawTick(p1A[0], p1A[1], p1C[0], p1C[1], 2, INDIGO)}
      {drawTick(p1A2[0], p1A2[1], p1C2[0], p1C2[1], 2, INDIGO)}
      {drawTick(p1B[0], p1B[1], p1C[0], p1C[1], 3, AMBER)}
      {drawTick(p1B2[0], p1B2[1], p1C2[0], p1C2[1], 3, AMBER)}
      <text x={118} y={118} fontSize={10.5} fill={MUTED} textAnchor="middle">
        Mindhárom megfelelő oldal egyenlő
      </text>

      {/* 2. OSO */}
      {panelBg(236, 12, 212, 112)}
      <text x={342} y={29} fontSize={12} fontWeight={800} fill={INDIGO} textAnchor="middle">
        2. OSO (két oldal + közbezárt szög)
      </text>
      <polygon points={`${p2A[0]},${p2A[1]} ${p2B[0]},${p2B[1]} ${p2C[0]},${p2C[1]}`} fill="rgba(79, 70, 229, 0.14)" stroke={INDIGO} strokeWidth={2} />
      <polygon points={`${p2A2[0]},${p2A2[1]} ${p2B2[0]},${p2B2[1]} ${p2C2[0]},${p2C2[1]}`} fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth={2} />
      {drawTick(p2A[0], p2A[1], p2B[0], p2B[1], 1, ROSE)}
      {drawTick(p2A2[0], p2A2[1], p2B2[0], p2B2[1], 1, ROSE)}
      {drawTick(p2A[0], p2A[1], p2C[0], p2C[1], 2, PURPLE)}
      {drawTick(p2A2[0], p2A2[1], p2C2[0], p2C2[1], 2, PURPLE)}
      {drawAngleArc(p2A[0], p2A[1], p2B[0], p2B[1], p2C[0], p2C[1], 15, AMBER)}
      {drawAngleArc(p2A2[0], p2A2[1], p2B2[0], p2B2[1], p2C2[0], p2C2[1], 15, AMBER)}
      <text x={342} y={118} fontSize={10.5} fill={MUTED} textAnchor="middle">
        Két oldal és a közbezárt szög egyenlő
      </text>

      {/* 3. SOS */}
      {panelBg(12, 136, 212, 112)}
      <text x={118} y={153} fontSize={12} fontWeight={800} fill={EMERALD} textAnchor="middle">
        3. SOS (egy oldal + két szög)
      </text>
      <polygon points={`${p3A[0]},${p3A[1]} ${p3B[0]},${p3B[1]} ${p3C[0]},${p3C[1]}`} fill="rgba(124, 58, 237, 0.14)" stroke={PURPLE} strokeWidth={2} />
      <polygon points={`${p3A2[0]},${p3A2[1]} ${p3B2[0]},${p3B2[1]} ${p3C2[0]},${p3C2[1]}`} fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth={2} />
      {drawTick(p3A[0], p3A[1], p3B[0], p3B[1], 1, ROSE)}
      {drawTick(p3A2[0], p3A2[1], p3B2[0], p3B2[1], 1, ROSE)}
      {drawAngleArc(p3A[0], p3A[1], p3B[0], p3B[1], p3C[0], p3C[1], 14, AMBER)}
      {drawAngleArc(p3A2[0], p3A2[1], p3B2[0], p3B2[1], p3C2[0], p3C2[1], 14, AMBER)}
      {drawAngleArc(p3B[0], p3B[1], p3C[0], p3C[1], p3A[0], p3A[1], 14, INDIGO)}
      {drawAngleArc(p3B2[0], p3B2[1], p3C2[0], p3C2[1], p3A2[0], p3A2[1], 14, INDIGO)}
      <text x={118} y={244} fontSize={10.5} fill={MUTED} textAnchor="middle">
        Egy oldal és a rajta fekvő két szög
      </text>

      {/* 4. OOSz */}
      {panelBg(236, 136, 212, 112)}
      <text x={342} y={153} fontSize={12} fontWeight={800} fill={AMBER} textAnchor="middle">
        4. OOSz (2 oldal + nagyobbikkal szemben)
      </text>
      <polygon points={`${p4A[0]},${p4A[1]} ${p4B[0]},${p4B[1]} ${p4C[0]},${p4C[1]}`} fill="rgba(217, 119, 6, 0.14)" stroke={AMBER} strokeWidth={2} />
      <polygon points={`${p4A2[0]},${p4A2[1]} ${p4B2[0]},${p4B2[1]} ${p4C2[0]},${p4C2[1]}`} fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth={2} />
      {drawTick(p4A[0], p4A[1], p4C[0], p4C[1], 1, INDIGO)}
      {drawTick(p4A2[0], p4A2[1], p4C2[0], p4C2[1], 1, INDIGO)}
      {drawTick(p4B[0], p4B[1], p4C[0], p4C[1], 2, ROSE)}
      {drawTick(p4B2[0], p4B2[1], p4C2[0], p4C2[1], 2, ROSE)}
      {drawAngleArc(p4A[0], p4A[1], p4B[0], p4B[1], p4C[0], p4C[1], 14, ROSE)}
      {drawAngleArc(p4A2[0], p4A2[1], p4B2[0], p4B2[1], p4C2[0], p4C2[1], 14, ROSE)}
      <text x={342} y={244} fontSize={10.5} fill={MUTED} textAnchor="middle">
        A nagyobbik oldallal szemközti szög!
      </text>
    </svg>
  );
}

/**
 * 7. Szögek változatlansága nagyításkor: 2× nagyításnál a befogók megduplázódnak,
 * a 90°, 35° és 55° szögek viszont pontosan ugyanazok maradnak.
 */
export function AngleInvarianceScalingFigure({
  labelMode = 'hatodik',
  maxWidth = 440,
  ariaLabel,
}: {
  labelMode?: 'hatodik' | 'nyolcadik';
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 440;
  const H = 215;

  // Kis derékszögű háromszög: A(48, 162), B(136, 162), C(48, 100)
  // Nagyított (2×): A'(220, 174), B'(396, 174), C'(220, 50)
  const scaleTag = labelMode === 'nyolcadik' ? 'k = 2' : '2× nagyítás';

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Derékszögű háromszög kétszeres nagyítása: az oldalak duplázódnak, a 35°, 55° és 90° szögek változatlanok'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Kis háromszög */}
      <polygon points="48,162 136,162 48,100" fill="rgba(124, 58, 237, 0.14)" stroke={PURPLE} strokeWidth={2.2} />
      <RightAngleMark vx={48} vy={162} ux={1} uy={0} wx={0} wy={-1} r={11} color={PURPLE} />
      {/* 35° ív a B(136,162) csúcsnál */}
      <path d="M 112 162 A 24 24 0 0 1 116.4 148.2" fill="none" stroke={AMBER} strokeWidth={2} />
      <text x={102} y={156} fontSize={10.5} fontWeight={700} fill={AMBER} textAnchor="end">35°</text>
      {/* 55° ív a C(48,100) csúcsnál */}
      <path d="M 48 122 A 22 22 0 0 0 66.0 112.7" fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={68} y={128} fontSize={10.5} fontWeight={700} fill={ROSE}>55°</text>
      <text x={32} y={134} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">3 cm</text>
      <text x={92} y={179} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">4,3 cm</text>

      {/* Középső jelző */}
      <text x={178} y={114} fontSize={12.5} fontWeight={800} fill={SLATE} textAnchor="middle">
        {scaleTag}
      </text>
      <text x={178} y={130} fontSize={10.5} fill={MUTED} textAnchor="middle">
        szögek = változatlan
      </text>

      {/* Nagyított háromszög */}
      <polygon points="220,174 396,174 220,50" fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth={2.2} />
      <RightAngleMark vx={220} vy={174} ux={1} uy={0} wx={0} wy={-1} r={14} color={EMERALD} />
      {/* 35° ív a B'(396,174) csúcsnál */}
      <path d="M 362 174 A 34 34 0 0 1 368.2 154.5" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <text x={352} y={166} fontSize={11.5} fontWeight={800} fill={AMBER} textAnchor="end">35°</text>
      {/* 55° ív a C'(220,50) csúcsnál */}
      <path d="M 220 80 A 30 30 0 0 0 244.6 67.3" fill="none" stroke={ROSE} strokeWidth={2.2} />
      <text x={246} y={90} fontSize={11.5} fontWeight={800} fill={ROSE}>55°</text>
      <text x={200} y={115} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="middle">6 cm</text>
      <text x={308} y={191} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="middle">8,6 cm</text>

      <text x={W / 2} y={207} fontSize={11} fill={MUTED} textAnchor="middle">
        Az oldalhosszak 2-szeresükre nőttek, a 35°, 55° és 90° szögek pontosan ugyanazok maradtak
      </text>
    </svg>
  );
}

/**
 * 8. Kerület és terület összehasonlítása 2× nagyításnál: 3×2-es téglalap (K=10, T=6)
 * vs. 6×4-es téglalap (K'=20 = 2·K, T'=24 = 4·T). Kizárólag <polygon> és <line> elemekből!
 */
export function PerimeterVsAreaComparisonFigure({
  maxWidth = 440,
  ariaLabel,
}: {
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 440;
  const H = 220;
  const u = 24;

  const renderRectGrid = (
    ox: number,
    oy: number,
    cols: number,
    rows: number,
    fill: string,
    stroke: string,
  ) => {
    const w = cols * u;
    const h = rows * u;
    const lines = [];
    for (let c = 1; c < cols; c++) {
      lines.push(
        <line
          key={`v-${c}`}
          x1={ox + c * u}
          y1={oy}
          x2={ox + c * u}
          y2={oy + h}
          stroke={stroke}
          strokeWidth={1}
          strokeDasharray="3 2"
        />,
      );
    }
    for (let r = 1; r < rows; r++) {
      lines.push(
        <line
          key={`h-${r}`}
          x1={ox}
          y1={oy + r * u}
          x2={ox + w}
          y2={oy + r * u}
          stroke={stroke}
          strokeWidth={1}
          strokeDasharray="3 2"
        />,
      );
    }
    return (
      <g>
        <polygon
          points={`${ox},${oy} ${ox + w},${oy} ${ox + w},${oy + h} ${ox},${oy + h}`}
          fill={fill}
          stroke={stroke}
          strokeWidth={2.3}
        />
        {lines}
        <RightAngleMark vx={ox} vy={oy + h} ux={1} uy={0} wx={0} wy={-1} r={9} color={stroke} />
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? '3-szor 2-es téglalap és kétszeres nagyítása, 6-szor 4-es téglalap: a kerület 2-szeres, a terület 4-szeres lesz'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Eredeti 3×2 */}
      {renderRectGrid(38, 86, 3, 2, 'rgba(124, 58, 237, 0.16)', PURPLE)}
      <text x={38 + 1.5 * u} y={76} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">3</text>
      <text x={28} y={86 + u + 4} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="end">2</text>
      <text x={38 + 1.5 * u} y={154} fontSize={11.5} fontWeight={800} fill={PURPLE} textAnchor="middle">K = 10</text>
      <text x={38 + 1.5 * u} y={170} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">T = 6 kis négyzet</text>

      {/* Középen szorzó */}
      <text x={162} y={102} fontSize={12.5} fontWeight={800} fill={INDIGO} textAnchor="middle">2× nagyítás</text>
      <text x={162} y={118} fontSize={10.5} fill={MUTED} textAnchor="middle">K → 2-szeres</text>
      <text x={162} y={132} fontSize={10.5} fill={ROSE} fontWeight={700} textAnchor="middle">T → 4-szeres!</text>

      {/* Nagyított 6×4 */}
      {renderRectGrid(224, 38, 6, 4, 'rgba(5, 150, 105, 0.15)', EMERALD)}
      <text x={224 + 3 * u} y={28} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="middle">6</text>
      <text x={214} y={38 + 2 * u + 4} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="end">4</text>
      <text x={224 + 3 * u} y={154} fontSize={11.5} fontWeight={800} fill={EMERALD} textAnchor="middle">K&apos; = 20 (= 2 · 10)</text>
      <text x={224 + 3 * u} y={170} fontSize={11.5} fontWeight={700} fill={ROSE} textAnchor="middle">T&apos; = 24 kis négyzet (= 4 · 6)</text>

      <text x={W / 2} y={204} fontSize={11.5} fill={MUTED} textAnchor="middle">
        A kerület az oldalakkal azonos arányban (2×), a terület viszont négyzetesen (2 · 2 = 4×) nő
      </text>
    </svg>
  );
}

/**
 * 9. Méretarány ábra (térkép / alaprajz): 1 : 50 000 lépték, ahol 4 cm a térképen
 * a valóságban 200 000 cm = 2 000 m = 2 km. Nyílmentes szakaszokkal és végpont-vonáskákkal.
 */
export function MapScaleFigure({
  maxWidth = 440,
  ariaLabel,
}: {
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 440;
  const H = 195;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Méretarány 1 : 50 000: 1 cm a térképen 500 m a valóságban, 4 cm pedig 2 km'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <text x={W / 2} y={26} fontSize={13} fontWeight={800} fill={SLATE} textAnchor="middle">
        Méretarány: 1 : 50 000
      </text>

      {/* Felső sáv: térkép (4 cm) */}
      <text x={28} y={66} fontSize={11.5} fontWeight={700} fill={PURPLE}>Térképen:</text>
      <line x1={118} y1={62} x2={318} y2={62} stroke={PURPLE} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 118 + i * 50;
        return (
          <g key={`m-${i}`}>
            <line x1={x} y1={54} x2={x} y2={70} stroke={PURPLE} strokeWidth={2} />
            <text x={x} y={84} fontSize={10.5} fontWeight={700} fill={PURPLE} textAnchor="middle">
              {`${i} cm`}
            </text>
          </g>
        );
      })}
      <text x={338} y={66} fontSize={12} fontWeight={800} fill={PURPLE}>4 cm</text>

      {/* Alsó sáv: valóság (2 km) */}
      <text x={28} y={132} fontSize={11.5} fontWeight={700} fill={EMERALD}>Valóságban:</text>
      <line x1={118} y1={128} x2={318} y2={128} stroke={EMERALD} strokeWidth={3} />
      {[
        { i: 0, lbl: '0 m' },
        { i: 1, lbl: '500 m' },
        { i: 2, lbl: '1 km' },
        { i: 3, lbl: '1,5 km' },
        { i: 4, lbl: '2 km' },
      ].map(({ i, lbl }) => {
        const x = 118 + i * 50;
        return (
          <g key={`r-${i}`}>
            <line x1={x} y1={120} x2={x} y2={136} stroke={EMERALD} strokeWidth={2} />
            <text x={x} y={151} fontSize={10.5} fontWeight={700} fill={EMERALD} textAnchor="middle">
              {lbl}
            </text>
          </g>
        );
      })}
      <text x={338} y={132} fontSize={12} fontWeight={800} fill={EMERALD}>2 km</text>

      {/* Összekötő szaggatott vonalak */}
      <line x1={118} y1={88} x2={118} y2={116} stroke={GRID} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={168} y1={88} x2={168} y2={116} stroke={GRID} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={318} y1={88} x2={318} y2={116} stroke={GRID} strokeWidth={1.4} strokeDasharray="3 3" />

      <text x={W / 2} y={180} fontSize={11} fill={MUTED} textAnchor="middle">
        1 cm a térképen = 50 000 cm = 500 m a valóságban → 4 cm = 2 000 m = 2 km
      </text>
    </svg>
  );
}
