/** 10.5 Háromszög, paralelogramma, trapéz, deltoid területe – egyedi SVG-ábrák (szigorúan nyílmentes). */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const BORDER = '#e2e8f0';

function wrapFooterLines(text: string | undefined, boxW: number): string[] {
  if (!text) return [];
  const maxChars = Math.max(24, Math.floor((boxW - 36) / 6.0));
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const candidate = cur ? `${cur} ${w}` : w;
    if (candidate.length <= maxChars) {
      cur = candidate;
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function getTitleFontSize(text: string, boxW: number): number {
  return text.length * 6.5 > boxW - 36 ? 11.0 : 12.5;
}

interface Pt {
  x: number;
  y: number;
}

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 12,
  color = EMERALD,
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

/**
 * 1. A háromszög területe: levezetés kétszerezéssel, derékszögű háromszög, tompaszögű háromszög külső magassággal.
 */
export function TriangleAreaFigure({
  variant = 'doubled',
  baseLabel = 'a',
  heightLabel = 'm',
  heightSub = 'a',
  title,
  footer,
  ariaLabel = 'Háromszög területe az alappal és a hozzá tartozó magassággal',
  maxWidth = 460,
}: {
  variant?: 'doubled' | 'right' | 'obtuse' | 'acute-quiz';
  baseLabel?: string;
  heightLabel?: string;
  heightSub?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;

  if (variant === 'right') {
    const C: Pt = { x: 118, y: 174 };
    const B: Pt = { x: 332, y: 174 };
    const A: Pt = { x: 118, y: 58 };
    const titleText = title ?? 'Derékszögű háromszög területe: a befogók fele szorzata';
    const footerLines = wrapFooterLines(
      footer ?? 'Derékszögű háromszögben az egyik befogó az alap, a másik a hozzá tartozó magasság: T = (a · b) / 2.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Kiegészített téglalap szaggatottal */}
        <polygon
          points={`${A.x},${A.y} ${B.x},${A.y} ${B.x},${B.y}`}
          fill="rgba(124, 58, 237, 0.06)"
          stroke={MUTED}
          strokeWidth={1.6}
          strokeDasharray="5 4"
        />
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(79, 70, 229, 0.13)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <RightAngleMark vx={C.x} vy={C.y} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />

        <text x={(C.x + B.x) / 2} y={C.y + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {baseLabel}
        </text>
        <text x={C.x - 12} y={(C.y + A.y) / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={ROSE}>
          {heightLabel}
        </text>
        <text x={244} y={96} fontSize={11.5} fontWeight={600} fill={MUTED}>
          Téglalap fele
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (variant === 'obtuse') {
    const A: Pt = { x: 86, y: 174 };
    const B: Pt = { x: 246, y: 174 };
    const C: Pt = { x: 356, y: 64 };
    const Tc: Pt = { x: C.x, y: A.y };
    const titleText = title ?? 'Tompaszögű háromszög területe: külső magassággal';
    const footerLines = wrapFooterLines(
      footer ?? 'Akkor is csak az AB alapszakasz hosszát szorozzuk a külső magassággal (nem a meghosszabbítást!).',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <line x1={B.x} y1={B.y} x2={382} y2={B.y} stroke={MUTED} strokeWidth={1.7} strokeDasharray="5 4" />
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(79, 70, 229, 0.13)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.5} />
        <RightAngleMark vx={Tc.x} vy={Tc.y} ux={-1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={(A.x + B.x) / 2} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {baseLabel}
        </text>
        <text x={Tc.x + 10} y={(C.y + Tc.y) / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>
          {heightLabel}
          {heightSub && <tspan dy={3} fontSize={9.5}>{heightSub}</tspan>}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (variant === 'acute-quiz') {
    const A: Pt = { x: 84, y: 176 };
    const B: Pt = { x: 368, y: 176 };
    const C: Pt = { x: 204, y: 58 };
    const Tc: Pt = { x: C.x, y: A.y };
    const titleText = title ?? 'Háromszög alappal és a hozzá tartozó magassággal';
    const footerLines = wrapFooterLines(
      footer ?? 'T = (alap · hozzá tartozó magasság) / 2.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.4} />
        <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={(A.x + B.x) / 2 + 24} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {baseLabel}
        </text>
        <text x={Tc.x - 10} y={(C.y + Tc.y) / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={ROSE}>
          {heightLabel}
          {heightSub && <tspan dy={3} fontSize={9.5}>{heightSub}</tspan>}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // variant === 'doubled': Háromszög megkettőzése paralelogrammává
  const A: Pt = { x: 76, y: 174 };
  const B: Pt = { x: 276, y: 174 };
  const C: Pt = { x: 166, y: 58 };
  const D: Pt = { x: 366, y: 58 };
  const Tc: Pt = { x: C.x, y: A.y };
  const titleText = title ?? 'A háromszög területképletének levezetése kétszerezéssel';
  const footerLines = wrapFooterLines(
    footer ?? 'Két egybevágó háromszögből egy a · ma területű paralelogramma áll össze, így egy háromszög feleannyi.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Kiegészítő egybevágó háromszög szaggatottal */}
      <polygon
        points={`${B.x},${B.y} ${D.x},${D.y} ${C.x},${C.y}`}
        fill="rgba(124, 58, 237, 0.08)"
        stroke={PURPLE}
        strokeWidth={1.8}
        strokeDasharray="5 4"
      />
      {/* Eredeti háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.14)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.5} />
      <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={(A.x + B.x) / 2 + 12} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        {baseLabel}
      </text>
      <text x={Tc.x - 10} y={(C.y + Tc.y) / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={ROSE}>
        {heightLabel}
        {heightSub && <tspan dy={3} fontSize={9.5}>{heightSub}</tspan>}
      </text>
      <text x={282} y={114} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        + egybevágó másolat
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 2. Paralelogramma területe átdarabolással (a bal oldali derékszögű háromszög áthelyezése jobbra).
 */
export function ParallelogramCutFigure({
  mode = 'derivation',
  baseLabel = 'a',
  heightLabel = 'm',
  heightSub = 'a',
  sideLabel,
  title,
  footer,
  ariaLabel = 'Paralelogramma átdarabolása téglalappá a magasság mentén',
  maxWidth = 460,
}: {
  mode?: 'derivation' | 'quiz';
  baseLabel?: string;
  heightLabel?: string;
  heightSub?: string;
  sideLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 232;
  const A: Pt = { x: 86, y: 172 };
  const B: Pt = { x: 296, y: 172 };
  const D: Pt = { x: 146, y: 58 };
  const C: Pt = { x: 356, y: 58 };
  const T: Pt = { x: D.x, y: A.y };

  if (mode === 'quiz') {
    const titleText = title ?? 'Paralelogramma alapja és magassága';
    const footerLines = wrapFooterLines(
      footer ?? 'T = alap · hozzá tartozó magasság (nem a ferde oldal!).',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <line x1={D.x} y1={D.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.4} />
        <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={(A.x + B.x) / 2 + 12} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {baseLabel}
        </text>
        <text x={T.x + 10} y={(D.y + T.y) / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>
          {heightLabel}
          {heightSub && <tspan dy={3} fontSize={9.5}>{heightSub}</tspan>}
        </text>
        {sideLabel && (
          <text x={(A.x + D.x) / 2 - 10} y={(A.y + D.y) / 2} textAnchor="end" fontSize={12.5} fontWeight={700} fill={MUTED}>
            {sideLabel}
          </text>
        )}

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={214 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  const T2: Pt = { x: C.x, y: B.y };
  const titleText = title ?? 'Paralelogramma átdarabolása téglalappá: T = a · ma';
  const footerLines = wrapFooterLines(
    footer ?? 'A bal oldali piros derékszögű háromszöget jobbra tolva egy a · ma területű téglalapot kapunk.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Jobb oldalra áthelyezett háromszög szaggatottal */}
      <polygon
        points={`${B.x},${B.y} ${T2.x},${T2.y} ${C.x},${C.y}`}
        fill="rgba(5, 150, 105, 0.14)"
        stroke={EMERALD}
        strokeWidth={1.9}
        strokeDasharray="5 3"
      />
      {/* Bal oldali levágott háromszög */}
      <polygon
        points={`${A.x},${A.y} ${T.x},${T.y} ${D.x},${D.y}`}
        fill="rgba(225, 29, 72, 0.14)"
        stroke={ROSE}
        strokeWidth={1.8}
      />
      {/* Teljes paralelogramma */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="rgba(79, 70, 229, 0.09)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      <line x1={D.x} y1={D.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.5} />
      <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <RightAngleMark vx={T2.x} vy={T2.y} ux={-1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={(A.x + B.x) / 2 + 12} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        {baseLabel}
      </text>
      <text x={T.x + 10} y={(D.y + T.y) / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>
        {heightLabel}
        {heightSub && <tspan dy={3} fontSize={9.5}>{heightSub}</tspan>}
      </text>
      <text x={324} y={136} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        áthelyezve
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={214 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. Trapéz területe: kétszerezés vagy középvonal (k = (a+c)/2).
 */
export function TrapezoidAreaFigure({
  mode = 'doubled',
  aLabel = 'a',
  cLabel = 'c',
  mLabel = 'm',
  kLabel = 'k',
  title,
  footer,
  ariaLabel = 'Trapéz területe és a középvonal szemléltetése',
  maxWidth = 480,
}: {
  mode?: 'doubled' | 'midline' | 'quiz';
  aLabel?: string;
  cLabel?: string;
  mLabel?: string;
  kLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 236;

  if (mode === 'midline') {
    const A: Pt = { x: 96, y: 172 };
    const B: Pt = { x: 384, y: 172 };
    const C: Pt = { x: 312, y: 60 };
    const D: Pt = { x: 152, y: 60 };
    const K1: Pt = { x: (A.x + D.x) / 2, y: (A.y + D.y) / 2 };
    const K2: Pt = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
    const T: Pt = { x: D.x, y: A.y };
    const titleText = title ?? 'Trapéz középvonala és területe: T = k · m';
    const footerLines = wrapFooterLines(
      footer ?? 'A szárak felezőpontját összekötő középvonal hossza k = (a + c) / 2, így T = k · m.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
          fill="rgba(79, 70, 229, 0.11)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        {/* Középvonal */}
        <line x1={K1.x} y1={K1.y} x2={K2.x} y2={K2.y} stroke={AMBER} strokeWidth={2.6} />
        {/* Magasság */}
        <line x1={D.x} y1={D.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.3} />
        <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={(A.x + B.x) / 2} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {aLabel}
        </text>
        <text x={(C.x + D.x) / 2} y={D.y - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {cLabel}
        </text>
        <text x={(K1.x + K2.x) / 2 + 24} y={K1.y - 7} textAnchor="middle" fontSize={13} fontWeight={700} fill={AMBER}>
          {kLabel}
        </text>
        <text x={T.x + 10} y={142} fontSize={13} fontWeight={700} fill={ROSE}>
          {mLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'quiz') {
    const A: Pt = { x: 96, y: 174 };
    const B: Pt = { x: 384, y: 174 };
    const C: Pt = { x: 316, y: 60 };
    const D: Pt = { x: 156, y: 60 };
    const T: Pt = { x: D.x, y: A.y };
    const titleText = title ?? 'Trapéz alapjai és magassága';
    const footerLines = wrapFooterLines(footer ?? 'T = ((a + c) / 2) · m.', W);
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <line x1={D.x} y1={D.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.4} />
        <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={(A.x + B.x) / 2 + 12} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {aLabel}
        </text>
        <text x={(C.x + D.x) / 2} y={D.y - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {cLabel}
        </text>
        <text x={T.x + 10} y={(D.y + T.y) / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>
          {mLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'doubled': Két egybevágó trapézból (a + c) alapú paralelogramma
  const A: Pt = { x: 54, y: 172 };
  const B: Pt = { x: 254, y: 172 };
  const C: Pt = { x: 214, y: 60 };
  const D: Pt = { x: 104, y: 60 };
  const E: Pt = { x: 364, y: 172 };
  const F: Pt = { x: 414, y: 60 };
  const T: Pt = { x: D.x, y: A.y };
  const titleText = title ?? 'A trapéz területképletének levezetése kétszerezéssel';
  const footerLines = wrapFooterLines(
    footer ?? 'Két egybevágó trapéz együtt egy (a + c) alapú, m magasságú paralelogrammát ad: T = ((a + c) · m) / 2.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Megfordított második trapéz */}
      <polygon
        points={`${B.x},${B.y} ${E.x},${E.y} ${F.x},${F.y} ${C.x},${C.y}`}
        fill="rgba(124, 58, 237, 0.08)"
        stroke={PURPLE}
        strokeWidth={1.9}
        strokeDasharray="5 4"
      />
      {/* Eredeti trapéz */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="rgba(79, 70, 229, 0.14)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <line x1={D.x} y1={D.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.4} />
      <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={(A.x + B.x) / 2} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        {aLabel}
      </text>
      <text x={(C.x + D.x) / 2} y={D.y - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        {cLabel}
      </text>
      <text x={(B.x + E.x) / 2} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        {cLabel}
      </text>
      <text x={(C.x + F.x) / 2} y={D.y - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        {aLabel}
      </text>
      <text x={T.x + 10} y={(D.y + T.y) / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>
        {mLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 4. Rombusz és deltoid területe a merőleges átlókkal (T = e · f / 2).
 */
export function KiteRhombusDiagonalsFigure({
  variant = 'kite-box',
  eLabel = 'e',
  fLabel = 'f',
  title,
  footer,
  ariaLabel = 'Deltoid és rombusz területe a merőleges átlókkal',
  maxWidth = 460,
}: {
  variant?: 'kite-box' | 'rhombus-quiz' | 'kite-quiz';
  eLabel?: string;
  fLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 248;

  if (variant === 'rhombus-quiz') {
    const cx = 230;
    const cy = 116;
    const rx = 104;
    const ry = 76;
    const titleText = title ?? 'Rombusz átlói merőlegesen felezik egymást';
    const footerLines = wrapFooterLines(
      footer ?? 'Rombusz területe: T = (e · f) / 2 (vagy T = a · ma).',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points={`${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`}
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <line x1={cx - rx} y1={cy} x2={cx + rx} y2={cy} stroke={ROSE} strokeWidth={2.2} />
        <line x1={cx} y1={cy - ry} x2={cx} y2={cy + ry} stroke={AMBER} strokeWidth={2.2} />
        <RightAngleMark vx={cx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={cx + 50} y={cy - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
          {eLabel}
        </text>
        <text x={cx - 12} y={cy + 42} textAnchor="end" fontSize={13} fontWeight={700} fill={AMBER}>
          {fLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={228 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // kite-box or kite-quiz: Deltoid az e×f befoglaló téglalapban (e függőleges tengely hosszabb, f vízszintes rövidebb)
  const top: Pt = { x: 230, y: 38 };
  const right: Pt = { x: 290, y: 90 };
  const bottom: Pt = { x: 230, y: 202 };
  const left: Pt = { x: 170, y: 90 };
  const inter: Pt = { x: 230, y: 90 };
  const titleText = title ?? 'Deltoid területe a merőleges átlókkal: T = (e · f) / 2';
  const footerLines = wrapFooterLines(
    footer ?? 'Mind a 4 kis derékszögű háromszögből pontosan két egybevágó van a befoglaló téglalapban: T = (e · f) / 2.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {variant === 'kite-box' && (
        <rect
          x={left.x}
          y={top.y}
          width={right.x - left.x}
          height={bottom.y - top.y}
          fill="rgba(124, 58, 237, 0.05)"
          stroke={MUTED}
          strokeWidth={1.6}
          strokeDasharray="5 4"
        />
      )}

      <polygon
        points={`${top.x},${top.y} ${right.x},${right.y} ${bottom.x},${bottom.y} ${left.x},${left.y}`}
        fill="rgba(79, 70, 229, 0.13)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <line x1={left.x} y1={left.y} x2={right.x} y2={right.y} stroke={ROSE} strokeWidth={2.2} />
      <line x1={top.x} y1={top.y} x2={bottom.x} y2={bottom.y} stroke={AMBER} strokeWidth={2.2} />
      <RightAngleMark vx={inter.x} vy={inter.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={inter.x + 34} y={inter.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {fLabel}
      </text>
      <text x={inter.x - 10} y={inter.y + 58} textAnchor="end" fontSize={12.5} fontWeight={700} fill={AMBER}>
        {eLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={230 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 5. Összetett sokszögek területe (házikó = téglalap + háromszög; vagy trapéz + háromszög / nyíl).
 */
export function CompositePolygonAreaFigure({
  mode = 'house',
  wLabel = '10 cm',
  hRectLabel = '6 cm',
  hTriLabel = '4 cm',
  title,
  footer,
  ariaLabel = 'Összetett sokszög felbontása ismert síkidomokra',
  maxWidth = 460,
}: {
  mode?: 'house' | 'trapezoid-rect' | 'arrow';
  wLabel?: string;
  hRectLabel?: string;
  hTriLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;

  if (mode === 'arrow') {
    // Nyíl alakú ötszög = bal oldali téglalap + jobb oldali hegyes háromszög (teljesen azonos a szétválasztással, de nyílhegy mérete nagy: > 80 px)
    const titleText = title ?? 'Összetett ötszög felbontása téglalapra és háromszögre';
    const footerLines = wrapFooterLines(
      footer ?? 'Szaggatott vonallal bontsd téglalapra és háromszögre, majd add össze a két területet!',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Ötszög: téglalap + jobb oldali csúcs */}
        <polygon
          points="96,76 266,76 356,120 266,164 96,164"
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <line x1={266} y1={76} x2={266} y2={164} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
        {/* Háromszög magassága */}
        <line x1={266} y1={120} x2={356} y2={120} stroke={AMBER} strokeWidth={2} />
        <RightAngleMark vx={96} vy={164} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
        <RightAngleMark vx={266} vy={120} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={181} y={184} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {wLabel}
        </text>
        <text x={86} y={124} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {hRectLabel}
        </text>
        <text x={312} y={113} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={AMBER}>
          {hTriLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'trapezoid-rect') {
    // Téglalap + tetején trapéz / levágott sarkú téglalap
    const titleText = title ?? 'Összetett síkidom felbontása téglalapra és trapézra';
    const footerLines = wrapFooterLines(
      footer ?? 'Alsó rész téglalap, felső rész trapéz (vagy befoglaló téglalapból két sarokháromszög levonva).',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points="120,176 340,176 340,116 286,58 174,58 120,116"
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <line x1={120} y1={116} x2={340} y2={116} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
        <line x1={174} y1={58} x2={174} y2={116} stroke={AMBER} strokeWidth={2} />
        <RightAngleMark vx={120} vy={176} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
        <RightAngleMark vx={174} vy={116} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={230} y={196} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {wLabel}
        </text>
        <text x={110} y={150} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {hRectLabel}
        </text>
        <text x={230} y={50} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
          {hTriLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={220 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'house': Házikó (téglalap + tetején háromszög)
  const titleText = title ?? 'Összetett síkidom: téglalap és háromszög összege';
  const footerLines = wrapFooterLines(
    footer ?? 'Teljes terület = T(téglalap) + T(háromszög).',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <polygon
        points="146,178 314,178 314,106 230,48 146,106"
        fill="rgba(79, 70, 229, 0.12)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <line x1={146} y1={106} x2={314} y2={106} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={230} y1={48} x2={230} y2={106} stroke={AMBER} strokeWidth={2.1} />
      <RightAngleMark vx={146} vy={178} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <RightAngleMark vx={230} vy={106} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={230} y={198} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {wLabel}
      </text>
      <text x={136} y={146} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {hRectLabel}
      </text>
      <text x={238} y={82} fontSize={12.5} fontWeight={700} fill={AMBER}>
        {hTriLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={220 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 6. Paralelogramma kétféle magassága: T = a · ma = b · mb.
 */
export function ParallelogramTwoHeightsFigure({
  title,
  footer,
  ariaLabel = 'Paralelogramma mindkét oldalához tartozó magasságának szemléltetése',
  maxWidth = 460,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;
  const A: Pt = { x: 96, y: 174 };
  const B: Pt = { x: 296, y: 174 };
  const D: Pt = { x: 156, y: 62 };
  const C: Pt = { x: 356, y: 62 };
  const Ta: Pt = { x: D.x, y: A.y };
  // Vetület D-ből BC-re: BC irányvektor = (60, -112), egységvektor ~ (0.472, -0.881)
  // D - B = (-140, -112); (D-B)·u = -140*0.472 + 112*0.881 = -66.08 + 98.67 = 32.59
  const ux = 60 / Math.hypot(60, -112);
  const uy = -112 / Math.hypot(60, -112);
  const proj = (D.x - B.x) * ux + (D.y - B.y) * uy;
  const Tb: Pt = { x: B.x + proj * ux, y: B.y + proj * uy };
  const titleText = title ?? 'Paralelogramma kétféle magassága: T = a · ma = b · mb';
  const footerLines = wrapFooterLines(
    footer ?? 'Ugyanazt a területet megkapod az a oldallal és ma-val, illetve a b oldallal és mb-vel is.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="rgba(79, 70, 229, 0.1)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* ma magasság */}
      <line x1={D.x} y1={D.y} x2={Ta.x} y2={Ta.y} stroke={ROSE} strokeWidth={2.4} />
      <RightAngleMark vx={Ta.x} vy={Ta.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      {/* mb magasság (D-ből BC-re) */}
      <line x1={D.x} y1={D.y} x2={Tb.x} y2={Tb.y} stroke={AMBER} strokeWidth={2.4} />
      <RightAngleMark
        vx={Tb.x}
        vy={Tb.y}
        ux={D.x - Tb.x}
        uy={D.y - Tb.y}
        wx={C.x - Tb.x}
        wy={C.y - Tb.y}
        r={11}
        color={EMERALD}
      />

      <text x={(A.x + B.x) / 2 + 12} y={A.y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        a
      </text>
      <text x={(B.x + C.x) / 2 + 16} y={(B.y + C.y) / 2 + 14} fontSize={13} fontWeight={700} fill={PURPLE}>
        b
      </text>
      <text x={Ta.x - 10} y={(D.y + Ta.y) / 2 + 10} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
        m<tspan dy={3} fontSize={9.5}>a</tspan>
      </text>
      <text x={(D.x + Tb.x) / 2 + 8} y={(D.y + Tb.y) / 2 - 8} fontSize={12.5} fontWeight={700} fill={AMBER}>
        m<tspan dy={3} fontSize={9.5}>b</tspan>
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 7. Derékszögű trapéz: az egyik szár maga a magasság, a másik oldalon derékszögű háromszög keletkezik.
 */
export function RightTrapezoidFigure({
  aLabel = 'a = 14 cm',
  cLabel = 'c = 8 cm',
  mLabel = 'm = 8 cm',
  legLabel = '10 cm',
  title,
  footer,
  ariaLabel = 'Derékszögű trapéz alapjai, magassága és levágott derékszögű háromszöge',
  maxWidth = 460,
}: {
  aLabel?: string;
  cLabel?: string;
  mLabel?: string;
  legLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;
  const A: Pt = { x: 112, y: 174 };
  const B: Pt = { x: 344, y: 174 };
  const C: Pt = { x: 256, y: 62 };
  const D: Pt = { x: 112, y: 62 };
  const T: Pt = { x: C.x, y: A.y };
  const titleText = title ?? 'Derékszögű trapéz: a merőleges szár maga a magasság';
  const footerLines = wrapFooterLines(
    footer ?? 'A jobb oldali magasságvonal egy téglalapra és egy (a − c) befogójú derékszögű háromszögre bontja.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="rgba(79, 70, 229, 0.12)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5 3" />
      <RightAngleMark vx={A.x} vy={A.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <RightAngleMark vx={D.x} vy={D.y} ux={1} uy={0} wx={0} wy={1} r={11} color={EMERALD} />
      <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={(A.x + B.x) / 2} y={A.y + 19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {aLabel}
      </text>
      <text x={(C.x + D.x) / 2} y={D.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {cLabel}
      </text>
      <text x={A.x - 10} y={(A.y + D.y) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {mLabel}
      </text>
      <text x={(B.x + C.x) / 2 + 12} y={(B.y + C.y) / 2 - 2} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {legLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 8. Négyzetrácson lévő ferde háromszög területe befoglaló téglalapból való kivonással.
 */
export function GridPolygonBoundingBoxFigure({
  title,
  footer,
  ariaLabel = 'Négyzetrácson lévő ferde háromszög területe a befoglaló téglalapból három derékszögű háromszög levonásával',
  maxWidth = 460,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 244;
  const cell = 28;
  const cols = 5;
  const rows = 4;
  const ox = 64;
  const oy = 52;

  // Háromszög csúcsai rács-koordinátákban: A=(0,4), B=(5,3), C=(2,0)
  const A: Pt = { x: ox + 0 * cell, y: oy + 4 * cell };
  const B: Pt = { x: ox + 5 * cell, y: oy + 3 * cell };
  const C: Pt = { x: ox + 2 * cell, y: oy + 0 * cell };
  const TL: Pt = { x: ox, y: oy };
  const TR: Pt = { x: ox + 5 * cell, y: oy };
  const BR: Pt = { x: ox + 5 * cell, y: oy + 4 * cell };

  const titleText = title ?? 'Ferde sokszög a rácson: befoglaló téglalap − sarokháromszögek';
  const footerLines = wrapFooterLines(
    footer ?? 'T = 5·4 − (2·4/2 + 3·3/2 + 5·1/2) = 20 − (4 + 4,5 + 2,5) = 9 egységnégyzet.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Négyzetrács */}
      {Array.from({ length: cols + 1 }).map((_, c) => (
        <line key={`v-${c}`} x1={ox + c * cell} y1={oy} x2={ox + c * cell} y2={oy + rows * cell} stroke="#e2e8f0" strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }).map((_, r) => (
        <line key={`h-${r}`} x1={ox} y1={oy + r * cell} x2={ox + cols * cell} y2={oy + r * cell} stroke="#e2e8f0" strokeWidth={1} />
      ))}

      {/* Három levonandó sarokháromszög */}
      <polygon points={`${TL.x},${TL.y} ${C.x},${C.y} ${A.x},${A.y}`} fill="rgba(225, 29, 72, 0.12)" stroke="none" />
      <polygon points={`${C.x},${C.y} ${TR.x},${TR.y} ${B.x},${B.y}`} fill="rgba(225, 29, 72, 0.12)" stroke="none" />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${BR.x},${BR.y}`} fill="rgba(225, 29, 72, 0.12)" stroke="none" />

      {/* Befoglaló téglalap szaggatottal */}
      <rect
        x={ox}
        y={oy}
        width={cols * cell}
        height={rows * cell}
        fill="none"
        stroke={MUTED}
        strokeWidth={1.8}
        strokeDasharray="5 3"
      />
      <RightAngleMark vx={TL.x} vy={TL.y} ux={1} uy={0} wx={0} wy={1} r={9} color={EMERALD} />
      <RightAngleMark vx={TR.x} vy={TR.y} ux={-1} uy={0} wx={0} wy={1} r={9} color={EMERALD} />

      {/* Keresett háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.2)"
        stroke={INDIGO}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />

      <text x={ox + 20} y={oy + 38} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={8.5}>1</tspan>
      </text>
      <text x={ox + 114} y={oy + 32} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={8.5}>2</tspan>
      </text>
      <text x={ox + 118} y={oy + 106} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={8.5}>3</tspan>
      </text>

      {/* Jobb oldali összegzés */}
      <text x={232} y={76} fontSize={12} fontWeight={700} fill={SLATE}>
        Befoglaló téglalap: 5 × 4 = 20
      </text>
      <text x={232} y={102} fontSize={11.5} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={8.5}>1</tspan><tspan dy={-3}> = (2 · 4) / 2 = 4</tspan>
      </text>
      <text x={232} y={124} fontSize={11.5} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={8.5}>2</tspan><tspan dy={-3}> = (3 · 3) / 2 = 4,5</tspan>
      </text>
      <text x={232} y={146} fontSize={11.5} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={8.5}>3</tspan><tspan dy={-3}> = (5 · 1) / 2 = 2,5</tspan>
      </text>
      <text x={232} y={172} fontSize={12} fontWeight={700} fill={INDIGO}>
        T = 20 − 11 = 9
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={224 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 9. Terület és Pitagorasz-tétel együtt: egyenlő szárú háromszög, húrtrapéz, rombusz.
 */
export function PythagorasAreaFigure({
  mode = 'isosceles-triangle',
  title,
  footer,
  ariaLabel = 'Hiányzó magasság vagy átló kiszámítása Pitagorasz-tétellel a területhez',
  maxWidth = 460,
}: {
  mode?: 'isosceles-triangle' | 'isosceles-trapezoid' | 'rhombus-half';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;

  if (mode === 'isosceles-trapezoid') {
    const A: Pt = { x: 86, y: 172 };
    const B: Pt = { x: 374, y: 172 };
    const C: Pt = { x: 314, y: 66 };
    const D: Pt = { x: 146, y: 66 };
    const T1: Pt = { x: D.x, y: A.y };
    const T2: Pt = { x: C.x, y: A.y };
    const titleText = title ?? 'Húrtrapéz magassága Pitagorasz-tétellel';
    const footerLines = wrapFooterLines(
      footer ?? 'A két levágott szakasz egyenlő: (16 − 10) / 2 = 3 cm. Így m² + 3² = 5² → m = 4 cm.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
          fill="rgba(79, 70, 229, 0.1)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        {/* Kiemelt bal oldali derékszögű háromszög */}
        <polygon
          points={`${A.x},${A.y} ${T1.x},${T1.y} ${D.x},${D.y}`}
          fill="rgba(225, 29, 72, 0.14)"
          stroke={ROSE}
          strokeWidth={1.8}
        />
        <line x1={D.x} y1={D.y} x2={T1.x} y2={T1.y} stroke={ROSE} strokeWidth={2.4} />
        <line x1={C.x} y1={C.y} x2={T2.x} y2={T2.y} stroke={MUTED} strokeWidth={1.8} strokeDasharray="5 3" />
        <RightAngleMark vx={T1.x} vy={T1.y} ux={-1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={(D.x + C.x) / 2} y={D.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          c = 10 cm
        </text>
        <text x={(A.x + T1.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
          3 cm
        </text>
        <text x={(T1.x + T2.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          10 cm
        </text>
        <text x={(T2.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
          3 cm
        </text>
        <text x={(A.x + D.x) / 2 - 10} y={(A.y + D.y) / 2} textAnchor="end" fontSize={12.5} fontWeight={700} fill={PURPLE}>
          5 cm
        </text>
        <text x={T1.x + 8} y={(D.y + T1.y) / 2 + 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
          m = ?
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'rhombus-half') {
    const cx = 230;
    const cy = 114;
    const rx = 106;
    const ry = 70;
    const titleText = title ?? 'Rombusz négy egybevágó derékszögű háromszögre bomlik';
    const footerLines = wrapFooterLines(
      footer ?? 'A félátlók (e/2 és f/2) befogók, a rombusz a oldala pedig az átfogó: (e/2)² + (f/2)² = a².',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon
          points={`${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`}
          fill="rgba(79, 70, 229, 0.08)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        {/* Jobb felső derékszögű háromszög kiemelve */}
        <polygon
          points={`${cx},${cy} ${cx + rx},${cy} ${cx},${cy - ry}`}
          fill="rgba(225, 29, 72, 0.15)"
          stroke={ROSE}
          strokeWidth={2}
        />
        <line x1={cx - rx} y1={cy} x2={cx + rx} y2={cy} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 3" />
        <line x1={cx} y1={cy - ry} x2={cx} y2={cy + ry} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 3" />
        <RightAngleMark vx={cx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={cx + rx / 2} y={cy + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          e / 2 = 8 cm
        </text>
        <text x={cx - 10} y={cy - ry / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={AMBER}>
          f / 2 = ?
        </text>
        <text x={cx + rx / 2 + 18} y={cy - ry / 2 - 4} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          a = 10 cm
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'isosceles-triangle'
  const A: Pt = { x: 124, y: 174 };
  const B: Pt = { x: 336, y: 174 };
  const C: Pt = { x: 230, y: 56 };
  const M: Pt = { x: 230, y: 174 };
  const titleText = title ?? 'Egyenlő szárú háromszög magassága Pitagorasz-tétellel';
  const footerLines = wrapFooterLines(
    footer ?? 'A magasság felezi az alapot (10 / 2 = 5 cm), így m² + 5² = 13² → m = 12 cm, T = 60 cm².',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.1)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <polygon
        points={`${M.x},${M.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(225, 29, 72, 0.13)"
        stroke="none"
      />
      <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} stroke={ROSE} strokeWidth={2.4} />
      <RightAngleMark vx={M.x} vy={M.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={(A.x + M.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        5 cm
      </text>
      <text x={(M.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        5 cm
      </text>
      <text x={(B.x + C.x) / 2 + 12} y={(B.y + C.y) / 2} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        13 cm
      </text>
      <text x={(A.x + C.x) / 2 - 12} y={(A.y + C.y) / 2} textAnchor="end" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        13 cm
      </text>
      <text x={M.x - 10} y={(C.y + M.y) / 2 + 8} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
        m = ?
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}
