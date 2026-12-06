import { useId } from 'react';

/** 7.3 Háromszögek: fajták, belső és külső szögek – altéma-specifikus egyedi SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const BORDER = '#e2e8f0';

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 14,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  /** Irányvektor az 1. szár mentén */
  ux: number;
  uy: number;
  /** Irányvektor a 2. szár mentén (merőleges az 1.-re) */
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

/** Szögív két irányvektor (u -> w) között a kisebbik (< 180°) ívvel. */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 22,
  color = PURPLE,
  fill,
  strokeWidth = 1.7,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
}) {
  const lu = Math.hypot(ux, uy) || 1;
  const lw = Math.hypot(wx, wy) || 1;
  const nux = ux / lu;
  const nuy = uy / lu;
  const nwx = wx / lw;
  const nwy = wy / lw;

  const p1x = vx + r * nux;
  const p1y = vy + r * nuy;
  const p2x = vx + r * nwx;
  const p2y = vy + r * nwy;

  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  return (
    <g>
      {fill && (
        <path
          d={`M ${vx.toFixed(2)} ${vy.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`}
          fill={fill}
        />
      )}
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </g>
  );
}

/** Szakaszon egyenlőségjelölő kis vonások (1, 2 vagy 3 vonás). */
function TickMarks({
  x1,
  y1,
  x2,
  y2,
  count = 1,
  color = INDIGO,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  count?: 0 | 1 | 2 | 3;
  color?: string;
}) {
  if (!count) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const gap = 4.5;
  const halfTick = 5;

  const offsets = count === 1 ? [0] : count === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];

  return (
    <g>
      {offsets.map((off, idx) => {
        const cx = mx + off * tx;
        const cy = my + off * ty;
        return (
          <line
            key={idx}
            x1={cx - halfTick * nx}
            y1={cy - halfTick * ny}
            x2={cx + halfTick * nx}
            y2={cy + halfTick * ny}
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Háromszögek osztályozása az oldalak hossza szerint
// ─────────────────────────────────────────────────────────────

export function TriangleBySidesFigure({
  showAngleEqualities = true,
  hideLabels = false,
  ariaText,
  maxWidth = 540,
}: {
  /** 6–8. osztályban az egyenlő szögek ívei is látszanak; 4. osztályban csak az oldalak. */
  showAngleEqualities?: boolean;
  /** Kvíz módban elrejti a típusneveket és a fokértékeket a válaszszivárgás elkerülésére. */
  hideLabels?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 540;
  const H = hideLabels ? 165 : 195;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Háromszögek osztályozása oldalaik hossza szerint: általános, egyenlő szárú és egyenlő oldalú'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* 1. Általános háromszög */}
      <g>
        <text x={92} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {hideLabels ? 'Bal oldali' : 'Általános háromszög'}
        </text>
        <polygon points="28,136 156,136 116,48" fill="rgba(100,116,139,0.10)" stroke={SLATE} strokeWidth={2.2} strokeLinejoin="round" />
        <TickMarks x1={28} y1={136} x2={156} y2={136} count={1} color={MUTED} />
        <TickMarks x1={28} y1={136} x2={116} y2={48} count={2} color={MUTED} />
        <TickMarks x1={156} y1={136} x2={116} y2={48} count={3} color={MUTED} />
        {!hideLabels && (
          <>
            <text x={92} y={160} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
              3 különböző oldal
            </text>
            <text x={92} y={176} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {showAngleEqualities ? 'a ≠ b, b ≠ c, a ≠ c' : 'mind más hosszúságú'}
            </text>
          </>
        )}
      </g>

      <line x1={182} y1={24} x2={182} y2={H - 18} stroke={BORDER} strokeWidth={1.2} />

      {/* 2. Egyenlő szárú háromszög */}
      <g>
        <text x={270} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
          {hideLabels ? 'Középső' : 'Egyenlő szárú háromszög'}
        </text>
        <polygon points="214,136 326,136 270,42" fill="rgba(79,70,229,0.10)" stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
        <TickMarks x1={214} y1={136} x2={270} y2={42} count={1} color={INDIGO} />
        <TickMarks x1={326} y1={136} x2={270} y2={42} count={1} color={INDIGO} />
        {showAngleEqualities && (
          <>
            <AngleArc vx={214} vy={136} ux={112} uy={0} wx={56} wy={-94} r={20} color={ROSE} fill="rgba(225,29,72,0.12)" />
            <AngleArc vx={326} vy={136} ux={-56} uy={-94} wx={-112} wy={0} r={20} color={ROSE} fill="rgba(225,29,72,0.12)" />
          </>
        )}
        {!hideLabels && (
          <>
            <text x={227} y={84} textAnchor="end" fontSize={10.5} fontWeight={700} fill={INDIGO}>
              szár
            </text>
            <text x={313} y={84} textAnchor="start" fontSize={10.5} fontWeight={700} fill={INDIGO}>
              szár
            </text>
            <text x={270} y={152} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
              alap
            </text>
            <text x={270} y={172} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {showAngleEqualities ? '2 egyenlő oldal és 2 egyenlő alapszög' : 'Legalább 2 egyforma hosszú oldal'}
            </text>
          </>
        )}
      </g>

      <line x1={358} y1={24} x2={358} y2={H - 18} stroke={BORDER} strokeWidth={1.2} />

      {/* 3. Szabályos (egyenlő oldalú) háromszög */}
      <g>
        <text x={448} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
          {hideLabels ? 'Jobb oldali' : 'Egyenlő oldalú (szabályos)'}
        </text>
        <polygon points="396,136 500,136 448,46" fill="rgba(5,150,105,0.10)" stroke={EMERALD} strokeWidth={2.2} strokeLinejoin="round" />
        <TickMarks x1={396} y1={136} x2={500} y2={136} count={1} color={EMERALD} />
        <TickMarks x1={396} y1={136} x2={448} y2={46} count={1} color={EMERALD} />
        <TickMarks x1={500} y1={136} x2={448} y2={46} count={1} color={EMERALD} />
        {showAngleEqualities && (
          <>
            <AngleArc vx={396} vy={136} ux={104} uy={0} wx={52} wy={-90} r={18} color={EMERALD} />
            <AngleArc vx={500} vy={136} ux={-52} uy={-90} wx={-104} wy={0} r={18} color={EMERALD} />
            <AngleArc vx={448} vy={46} ux={-52} uy={90} wx={52} wy={90} r={18} color={EMERALD} />
            {!hideLabels && (
              <text x={448} y={84} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={EMERALD}>
                60°
              </text>
            )}
          </>
        )}
        {!hideLabels && (
          <>
            <text x={448} y={160} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
              Mind a 3 oldal egyenlő
            </text>
            <text x={448} y={176} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {showAngleEqualities ? 'Mindhárom szöge 60°' : 'Mindhárom szöge egyforma'}
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Háromszögek osztályozása a szögek szerint
// ─────────────────────────────────────────────────────────────

export function TriangleByAnglesFigure({
  hideLabels = false,
  ariaText,
  maxWidth = 540,
}: {
  /** Kvíz módban elrejti a típusneveket és a szöges magyarázatokat a válaszszivárgás elkerülésére. */
  hideLabels?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 540;
  const H = hideLabels ? 165 : 195;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Háromszögek osztályozása szögeik szerint: hegyesszögű, derékszögű és tompaszögű'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* 1. Hegyesszögű */}
      <g>
        <text x={90} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
          {hideLabels ? '1. ábra (bal)' : 'Hegyesszögű háromszög'}
        </text>
        <polygon points="34,136 146,136 102,48" fill="rgba(124,58,237,0.10)" stroke={PURPLE} strokeWidth={2.2} strokeLinejoin="round" />
        <AngleArc vx={34} vy={136} ux={112} uy={0} wx={68} wy={-88} r={18} color={PURPLE} fill="rgba(124,58,237,0.16)" />
        <AngleArc vx={146} vy={136} ux={-44} uy={-88} wx={-112} wy={0} r={18} color={PURPLE} fill="rgba(124,58,237,0.16)" />
        <AngleArc vx={102} vy={48} ux={-68} uy={88} wx={44} wy={88} r={18} color={PURPLE} fill="rgba(124,58,237,0.16)" />
        {!hideLabels && (
          <>
            <text x={90} y={160} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              Mind a 3 szöge hegyesszög
            </text>
            <text x={90} y={176} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              (mindegyik kisebb a derékszögnél)
            </text>
          </>
        )}
      </g>

      <line x1={180} y1={24} x2={180} y2={H - 18} stroke={BORDER} strokeWidth={1.2} />

      {/* 2. Derékszögű */}
      <g>
        <text x={270} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
          {hideLabels ? '2. ábra (közép)' : 'Derékszögű háromszög'}
        </text>
        <polygon points="212,136 330,136 212,50" fill="rgba(5,150,105,0.10)" stroke={EMERALD} strokeWidth={2.2} strokeLinejoin="round" />
        <RightAngleMark vx={212} vy={136} ux={1} uy={0} wx={0} wy={-1} r={16} color={EMERALD} />
        <AngleArc vx={330} vy={136} ux={-118} uy={-86} wx={-118} wy={0} r={20} color={MUTED} />
        <AngleArc vx={212} vy={50} ux={0} uy={86} wx={118} wy={86} r={18} color={MUTED} />
        {!hideLabels && (
          <>
            <text x={270} y={160} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              Van benne 1 derékszög
            </text>
            <text x={270} y={176} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              a másik két szög hegyesszög
            </text>
          </>
        )}
      </g>

      <line x1={360} y1={24} x2={360} y2={H - 18} stroke={BORDER} strokeWidth={1.2} />

      {/* 3. Tompaszögű */}
      <g>
        <text x={450} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
          {hideLabels ? '3. ábra (jobb)' : 'Tompaszögű háromszög'}
        </text>
        <polygon points="396,136 516,136 376,66" fill="rgba(225,29,72,0.10)" stroke={ROSE} strokeWidth={2.2} strokeLinejoin="round" />
        <AngleArc vx={396} vy={136} ux={120} uy={0} wx={-20} wy={-70} r={20} color={ROSE} fill="rgba(225,29,72,0.20)" />
        {!hideLabels && (
          <>
            <text x={450} y={160} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              Van benne 1 tompaszög
            </text>
            <text x={450} y={176} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              (nagyobb a derékszögnél)
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Összetett ábra háromszögek számolásához (4. osztály)
// ─────────────────────────────────────────────────────────────

export type CountingVariant =
  | 'fan-2'
  | 'fan-3'
  | 'fan-4'
  | 'two-tier'
  | 'two-tier-3'
  | 'rect-diagonals'
  | 'mid-triangle'
  | 'double-split';

export function TriangleCountingFigure({
  variant = 'fan-3',
  title,
  showRegionNumbers = false,
  maxWidth = 380,
}: {
  variant?: CountingVariant;
  title?: string;
  showRegionNumbers?: boolean;
  maxWidth?: number;
}) {
  const W = 420;
  const H = title ? 225 : 205;
  const dy = title ? 18 : 0;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Vonallal felosztott síkidom háromszögek számlálásához'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}
      <g transform="translate(50, 0)">

      {variant === 'fan-2' && (
        <g>
          <polygon points={`46,${178 + dy} 274,${178 + dy} 160,${34 + dy}`} fill="rgba(124,58,237,0.09)" stroke={PURPLE} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={160} y1={34 + dy} x2={152} y2={178 + dy} stroke={INDIGO} strokeWidth={2} />
          {showRegionNumbers && (
            <>
              <text x={118} y={145 + dy} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>1</text>
              <text x={198} y={145 + dy} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>2</text>
            </>
          )}
        </g>
      )}

      {variant === 'fan-3' && (
        <g>
          <polygon points={`40,${178 + dy} 280,${178 + dy} 165,${32 + dy}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={165} y1={32 + dy} x2={118} y2={178 + dy} stroke={PURPLE} strokeWidth={2} />
          <line x1={165} y1={32 + dy} x2={204} y2={178 + dy} stroke={PURPLE} strokeWidth={2} />
          {showRegionNumbers && (
            <>
              <text x={98} y={150 + dy} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>1</text>
              <text x={162} y={150 + dy} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>2</text>
              <text x={225} y={150 + dy} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>3</text>
            </>
          )}
        </g>
      )}

      {variant === 'fan-4' && (
        <g>
          <polygon points={`34,${178 + dy} 286,${178 + dy} 160,${32 + dy}`} fill="rgba(5,150,105,0.09)" stroke={EMERALD} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={160} y1={32 + dy} x2={97} y2={178 + dy} stroke={EMERALD} strokeWidth={1.9} />
          <line x1={160} y1={32 + dy} x2={160} y2={178 + dy} stroke={EMERALD} strokeWidth={1.9} />
          <line x1={160} y1={32 + dy} x2={223} y2={178 + dy} stroke={EMERALD} strokeWidth={1.9} />
          {showRegionNumbers && (
            <>
              <text x={82} y={152 + dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>1</text>
              <text x={135} y={152 + dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>2</text>
              <text x={185} y={152 + dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>3</text>
              <text x={238} y={152 + dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>4</text>
            </>
          )}
        </g>
      )}

      {variant === 'two-tier' && (
        <g>
          <polygon points={`46,${178 + dy} 274,${178 + dy} 160,${32 + dy}`} fill="rgba(124,58,237,0.09)" stroke={PURPLE} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={160} y1={32 + dy} x2={160} y2={178 + dy} stroke={INDIGO} strokeWidth={2} />
          <line x1={103} y1={105 + dy} x2={217} y2={105 + dy} stroke={ROSE} strokeWidth={2} />
          {showRegionNumbers && (
            <>
              <text x={138} y={92 + dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>1</text>
              <text x={182} y={92 + dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>2</text>
            </>
          )}
        </g>
      )}

      {variant === 'two-tier-3' && (
        <g>
          <polygon points={`40,${178 + dy} 280,${178 + dy} 160,${32 + dy}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={160} y1={32 + dy} x2={120} y2={178 + dy} stroke={PURPLE} strokeWidth={1.9} />
          <line x1={160} y1={32 + dy} x2={200} y2={178 + dy} stroke={PURPLE} strokeWidth={1.9} />
          <line x1={100} y1={105 + dy} x2={220} y2={105 + dy} stroke={ROSE} strokeWidth={2} />
        </g>
      )}

      {variant === 'rect-diagonals' && (
        <g>
          <polygon points={`54,${44 + dy} 266,${44 + dy} 266,${172 + dy} 54,${172 + dy}`} fill="rgba(5,150,105,0.09)" stroke={SLATE} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={54} y1={44 + dy} x2={266} y2={172 + dy} stroke={INDIGO} strokeWidth={2} />
          <line x1={266} y1={44 + dy} x2={54} y2={172 + dy} stroke={INDIGO} strokeWidth={2} />
          <RightAngleMark vx={54} vy={44 + dy} ux={1} uy={0} wx={0} wy={1} r={13} color={SLATE} />
          <RightAngleMark vx={266} vy={44 + dy} ux={0} uy={1} wx={-1} wy={0} r={13} color={SLATE} />
          <RightAngleMark vx={266} vy={172 + dy} ux={-1} uy={0} wx={0} wy={-1} r={13} color={SLATE} />
          <RightAngleMark vx={54} vy={172 + dy} ux={0} uy={-1} wx={1} wy={0} r={13} color={SLATE} />
        </g>
      )}

      {variant === 'mid-triangle' && (
        <g>
          <polygon points={`46,${176 + dy} 274,${176 + dy} 160,${32 + dy}`} fill="rgba(217,119,6,0.09)" stroke={AMBER} strokeWidth={2.3} strokeLinejoin="round" />
          <polygon points={`160,${176 + dy} 103,${104 + dy} 217,${104 + dy}`} fill="rgba(124,58,237,0.10)" stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
          {showRegionNumbers && (
            <>
              <text x={160} y={84 + dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={AMBER}>1</text>
              <text x={102} y={158 + dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={AMBER}>2</text>
              <text x={218} y={158 + dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={AMBER}>3</text>
              <text x={160} y={136 + dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>4</text>
            </>
          )}
        </g>
      )}

      {variant === 'double-split' && (
        <g>
          {/* A(160,32), B(48,176), C(272,176); D on AC (216,104), E on AB (104,104) */}
          <polygon points={`160,${32 + dy} 48,${176 + dy} 272,${176 + dy}`} fill="rgba(79,70,229,0.09)" stroke={SLATE} strokeWidth={2.3} strokeLinejoin="round" />
          <line x1={48} y1={176 + dy} x2={216} y2={104 + dy} stroke={PURPLE} strokeWidth={2} />
          <line x1={272} y1={176 + dy} x2={104} y2={104 + dy} stroke={ROSE} strokeWidth={2} />
        </g>
      )}
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Belső szögek összege = 180° (6. és 8. osztály)
// ─────────────────────────────────────────────────────────────

export function TriangleInteriorSumFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  const W = 420;
  const H = 225;
  // A(72, 182), B(348, 182), C(230, 56)
  const Ax = 72;
  const Ay = 182;
  const Bx = 348;
  const By = 182;
  const Cx = 230;
  const Cy = 56;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A háromszög belső szögeinek összege 180 fok, párhuzamos segédegyenessel szemléltetve"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Párhuzamos egyenes C-n át */}
      <line x1={62} y1={Cy} x2={364} y2={Cy} stroke={MUTED} strokeWidth={1.7} strokeDasharray="6 4" />
      <text x={368} y={Cy + 4} fontSize={11} fontWeight={700} fill={MUTED}>
        e ∥ AB
      </text>

      {/* Háromszög */}
      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
        fill="rgba(124,58,237,0.08)"
        stroke={SLATE}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* α az A csúcsnál és C bal oldalán */}
      <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Cx - Ax} wy={Cy - Ay} r={26} color={ROSE} fill="rgba(225,29,72,0.16)" />
      <AngleArc vx={Cx} vy={Cy} ux={Ax - Cx} uy={Ay - Cy} wx={-1} wy={0} r={26} color={ROSE} fill="rgba(225,29,72,0.16)" />
      <text x={112} y={169} fontSize={13} fontWeight={800} fill={ROSE}>α</text>
      <text x={191} y={73} fontSize={13} fontWeight={800} fill={ROSE}>α</text>

      {/* β a B csúcsnál és C jobb oldalán */}
      <AngleArc vx={Bx} vy={By} ux={Cx - Bx} uy={Cy - By} wx={Ax - Bx} wy={Ay - By} r={26} color={EMERALD} fill="rgba(5,150,105,0.16)" />
      <AngleArc vx={Cx} vy={Cy} ux={1} uy={0} wx={Bx - Cx} wy={By - Cy} r={26} color={EMERALD} fill="rgba(5,150,105,0.16)" />
      <text x={303} y={169} fontSize={13} fontWeight={800} fill={EMERALD}>β</text>
      <text x={265} y={73} fontSize={13} fontWeight={800} fill={EMERALD}>β</text>

      {/* γ a C csúcsnál */}
      <AngleArc vx={Cx} vy={Cy} ux={Bx - Cx} uy={By - Cy} wx={Ax - Cx} wy={Ay - Cy} r={24} color={INDIGO} fill="rgba(79,70,229,0.16)" />
      <text x={228} y={96} textAnchor="middle" fontSize={13} fontWeight={800} fill={INDIGO}>γ</text>

      {/* Csúcsbetűk */}
      <text x={58} y={196} fontSize={13} fontWeight={800} fill={SLATE}>A</text>
      <text x={354} y={196} fontSize={13} fontWeight={800} fill={SLATE}>B</text>
      <text x={230} y={42} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>C</text>

      <text x={W / 2} y={210} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        A C csúcsnál egy egyenesszöget alkotnak: α + γ + β = 180°
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Külső szög és a külsőszög-tétel (8. osztály)
// ─────────────────────────────────────────────────────────────

export function TriangleExteriorAngleFigure({
  hideFormula = false,
  ariaText,
  maxWidth = 420,
}: {
  /** Kvíz módban elrejti az összefüggés képletét a kép aljáról. */
  hideFormula?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = hideFormula ? 205 : 225;
  // A(56, 174), B(262, 174), C(188, 52), meghosszabbítva D(370, 174)-ig
  const Ax = 56;
  const Ay = 174;
  const Bx = 262;
  const By = 174;
  const Cx = 188;
  const Cy = 52;
  const Dx = 370;
  const Dy = 174;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'A háromszög külső szöge egyenlő a két nem mellette fekvő belső szög összegével'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Meghosszabbított alap */}
      <line x1={Bx} y1={By} x2={Dx} y2={Dy} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 3" />

      {/* Háromszög */}
      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
        fill="rgba(79,70,229,0.08)"
        stroke={SLATE}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* α és β */}
      <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Cx - Ax} wy={Cy - Ay} r={25} color={INDIGO} fill="rgba(79,70,229,0.16)" />
      <text x={95} y={161} fontSize={13} fontWeight={800} fill={INDIGO}>α</text>

      <AngleArc vx={Cx} vy={Cy} ux={Bx - Cx} uy={By - Cy} wx={Ax - Cx} wy={Ay - Cy} r={25} color={EMERALD} fill="rgba(5,150,105,0.16)" />
      <text x={184} y={94} textAnchor="middle" fontSize={13} fontWeight={800} fill={EMERALD}>γ</text>

      {/* β (belső) és β' (külső) */}
      <AngleArc vx={Bx} vy={By} ux={Cx - Bx} uy={Cy - By} wx={Ax - Bx} wy={Ay - By} r={22} color={MUTED} fill="rgba(100,116,139,0.14)" />
      <text x={228} y={161} fontSize={13} fontWeight={800} fill={MUTED}>β</text>

      <AngleArc vx={Bx} vy={By} ux={Dx - Bx} uy={Dy - By} wx={Cx - Bx} wy={Cy - By} r={29} color={ROSE} fill="rgba(225,29,72,0.16)" />
      <text x={295} y={156} fontSize={13.5} fontWeight={800} fill={ROSE}>β&apos;</text>

      {/* Csúcsok */}
      <text x={44} y={188} fontSize={13} fontWeight={800} fill={SLATE}>A</text>
      <text x={259} y={194} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>B</text>
      <text x={188} y={40} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>C</text>

      {!hideFormula && (
        <text x={W / 2} y={211} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          β + β&apos; = 180°   és   β&apos; = α + γ
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Háromszög-egyenlőtlenség (8. osztály)
// ─────────────────────────────────────────────────────────────

export function TriangleInequalityFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const W = 460;
  const H = 195;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A háromszög-egyenlőtlenség szemléltetése: mikor ér össze a két rövidebb oldal"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Bal oldal: NEM alkot háromszöget (3 + 4 < 9) */}
      <g>
        <text x={114} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
          Nem záródik be (3 + 4 &lt; 9)
        </text>
        {/* Alap: 9 egység (16px/egység = 144px) */}
        <line x1={42} y1={138} x2={186} y2={138} stroke={SLATE} strokeWidth={3} strokeLinecap="round" />
        <text x={114} y={155} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
          c = 9 cm
        </text>
        {/* Bal szár: 3 cm (48px) */}
        <line x1={42} y1={138} x2={82} y2={112} stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
        <text x={55} y={118} fontSize={11} fontWeight={800} fill={ROSE}>3 cm</text>
        {/* Jobb szár: 4 cm (64px) */}
        <line x1={186} y1={138} x2={132} y2={104} stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
        <text x={166} y={114} fontSize={11} fontWeight={800} fill={ROSE}>4 cm</text>
        <circle cx={82} cy={112} r={3.5} fill={ROSE} />
        <circle cx={132} cy={104} r={3.5} fill={ROSE} />
        <text x={114} y={177} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          A két rövidebb oldal túl rövid, nem ér össze!
        </text>
      </g>

      <line x1={230} y1={20} x2={230} y2={180} stroke={BORDER} strokeWidth={1.2} />

      {/* Jobb oldal: IGEN (5 + 6 > 8) */}
      <g>
        <text x={346} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
          Háromszöget alkot (5 + 6 &gt; 8)
        </text>
        <polygon points="274,138 418,138 334,64" fill="rgba(5,150,105,0.11)" stroke={EMERALD} strokeWidth={2.4} strokeLinejoin="round" />
        <text x={346} y={155} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
          c = 8 cm
        </text>
        <text x={294} y={95} textAnchor="end" fontSize={11.5} fontWeight={800} fill={EMERALD}>
          a = 5 cm
        </text>
        <text x={387} y={95} textAnchor="start" fontSize={11.5} fontWeight={800} fill={EMERALD}>
          b = 6 cm
        </text>
        <text x={346} y={177} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          A két rövidebb összege nagyobb a leghosszabbnál
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Rugalmas háromszög-ábra példákhoz és kvízkérdésekhez
// ─────────────────────────────────────────────────────────────

export type QuizTriangleKind = 'general' | 'isosceles' | 'equilateral' | 'right' | 'right-isosceles' | 'exterior';

export function TriangleQuizDiagramFigure({
  kind = 'general',
  vertices = ['A', 'B', 'C'],
  angles,
  sides,
  showRightAngle = false,
  exteriorLabel,
  tickSides,
  title,
  ariaText,
  maxWidth = 340,
}: {
  kind?: QuizTriangleKind;
  vertices?: [string, string, string];
  /** Szögfeliratok az A, B, C csúcsoknál (üres vagy undefined esetén nincs felirat) */
  angles?: [string?, string?, string?];
  /** Oldalfeliratok: [AB, BC, AC] */
  sides?: [string?, string?, string?];
  /** Csak akkor true, ha a derékszög adott, és NEM arra kérdez rá a feladat! */
  showRightAngle?: boolean;
  /** Külső szög felirata a B csúcsnál (csak kind === 'exterior' esetén) */
  exteriorLabel?: string;
  /** Egyenlő oldalak jelölése: [AB, BC, AC] */
  tickSides?: [0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2];
  title?: string;
  ariaText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const W = 420;
  const H = title ? 225 : 205;
  const dy = title ? 16 : 0;

  // Csúcskoordináták alakzat szerint
  let Ax = 56;
  let Ay = 166 + dy;
  let Bx = 284;
  let By = 166 + dy;
  let Cx = 192;
  let Cy = 44 + dy;

  if (kind === 'isosceles') {
    Ax = 74;
    Ay = 168 + dy;
    Bx = 266;
    By = 168 + dy;
    Cx = 170;
    Cy = 36 + dy;
  } else if (kind === 'equilateral') {
    Ax = 86;
    Ay = 168 + dy;
    Bx = 254;
    By = 168 + dy;
    Cx = 170;
    Cy = 40 + dy;
  } else if (kind === 'right') {
    Ax = 72;
    Ay = 168 + dy;
    Bx = 278;
    By = 168 + dy;
    Cx = 72;
    Cy = 46 + dy;
  } else if (kind === 'right-isosceles') {
    Ax = 96;
    Ay = 168 + dy;
    Bx = 228;
    By = 168 + dy;
    Cx = 96;
    Cy = 36 + dy;
  } else if (kind === 'exterior') {
    Ax = 46;
    Ay = 166 + dy;
    Bx = 226;
    By = 166 + dy;
    Cx = 158;
    Cy = 46 + dy;
  }

  const isIsosceles = kind === 'isosceles' || kind === 'right-isosceles';
  const defaultTicks: [0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2] =
    kind === 'equilateral'
      ? [1, 1, 1]
      : kind === 'isosceles'
        ? [0, 1, 1]
        : kind === 'right-isosceles'
          ? [1, 0, 1]
          : [0, 0, 0];
  const ticks = tickSides ?? defaultTicks;

  const isQuestion = (txt?: string) => Boolean(txt && (txt.includes('?') || txt === 'α' || txt === 'β' || txt === 'γ' || txt === 'x'));

  // Szögfelirat elhelyezése a csúcstól a szemközti oldal felezőpontja felé
  const angleLabelPos = (vx: number, vy: number, p1x: number, p1y: number, p2x: number, p2y: number, dist = 36) => {
    const u1x = p1x - vx;
    const u1y = p1y - vy;
    const u2x = p2x - vx;
    const u2y = p2y - vy;
    const l1 = Math.hypot(u1x, u1y) || 1;
    const l2 = Math.hypot(u2x, u2y) || 1;
    const bx = u1x / l1 + u2x / l2;
    const by = u1y / l1 + u2y / l2;
    const bl = Math.hypot(bx, by) || 1;
    return [vx + (dist * bx) / bl, vy + (dist * by) / bl];
  };

  const [aLx, aLy] = angleLabelPos(Ax, Ay, Bx, By, Cx, Cy, kind === 'right' || kind === 'right-isosceles' ? 30 : 38);
  const [bLx, bLy] = angleLabelPos(Bx, By, Ax, Ay, Cx, Cy, 38);
  const [cLx, cLy] = angleLabelPos(Cx, Cy, Ax, Ay, Bx, By, 38);

  return (
    <svg
      key={uid}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? title ?? 'Háromszög szögeinek és oldalainak vázlatos ábrája'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}
      <g transform="translate(40, 0)">

      {kind === 'exterior' && (
        <line x1={Bx} y1={By} x2={316} y2={By} stroke={ROSE} strokeWidth={2} strokeDasharray="6 3" />
      )}

      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
        fill="rgba(79,70,229,0.08)"
        stroke={SLATE}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* Oldalegyenlőség vonások */}
      {ticks[0] > 0 && <TickMarks x1={Ax} y1={Ay} x2={Bx} y2={By} count={ticks[0]} color={INDIGO} />}
      {ticks[1] > 0 && <TickMarks x1={Bx} y1={By} x2={Cx} y2={Cy} count={ticks[1]} color={INDIGO} />}
      {ticks[2] > 0 && <TickMarks x1={Ax} y1={Ay} x2={Cx} y2={Cy} count={ticks[2]} color={INDIGO} />}

      {/* Derékszög jelölés A-nál, ha kérték */}
      {showRightAngle && (kind === 'right' || kind === 'right-isosceles') && (
        <RightAngleMark vx={Ax} vy={Ay} ux={1} uy={0} wx={0} wy={-1} r={16} color={EMERALD} />
      )}

      {/* Szögívek és feliratok */}
      {angles?.[0] && !(showRightAngle && (kind === 'right' || kind === 'right-isosceles')) && (
        <AngleArc
          vx={Ax}
          vy={Ay}
          ux={Bx - Ax}
          uy={By - Ay}
          wx={Cx - Ax}
          wy={Cy - Ay}
          r={22}
          color={isQuestion(angles[0]) ? ROSE : INDIGO}
          fill={isQuestion(angles[0]) ? 'rgba(225,29,72,0.14)' : 'rgba(79,70,229,0.12)'}
        />
      )}
      {angles?.[0] && (
        <text
          x={aLx}
          y={aLy + 4}
          textAnchor="middle"
          fontSize={12}
          fontWeight={800}
          fill={isQuestion(angles[0]) ? ROSE : INDIGO}
        >
          {angles[0]}
        </text>
      )}

      {angles?.[1] && (
        <>
          <AngleArc
            vx={Bx}
            vy={By}
            ux={Cx - Bx}
            uy={Cy - By}
            wx={Ax - Bx}
            wy={Ay - By}
            r={22}
            color={isQuestion(angles[1]) ? ROSE : isIsosceles ? PURPLE : INDIGO}
            fill={isQuestion(angles[1]) ? 'rgba(225,29,72,0.14)' : 'rgba(124,58,237,0.12)'}
          />
          <text
            x={bLx}
            y={bLy + 4}
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill={isQuestion(angles[1]) ? ROSE : isIsosceles ? PURPLE : INDIGO}
          >
            {angles[1]}
          </text>
        </>
      )}

      {angles?.[2] && (
        <>
          <AngleArc
            vx={Cx}
            vy={Cy}
            ux={Bx - Cx}
            uy={By - Cy}
            wx={Ax - Cx}
            wy={Ay - Cy}
            r={22}
            color={isQuestion(angles[2]) ? ROSE : EMERALD}
            fill={isQuestion(angles[2]) ? 'rgba(225,29,72,0.14)' : 'rgba(5,150,105,0.12)'}
          />
          <text
            x={cLx}
            y={cLy + 4}
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill={isQuestion(angles[2]) ? ROSE : EMERALD}
          >
            {angles[2]}
          </text>
        </>
      )}

      {kind === 'exterior' && exteriorLabel && (
        <>
          <AngleArc
            vx={Bx}
            vy={By}
            ux={1}
            uy={0}
            wx={Cx - Bx}
            wy={Cy - By}
            r={26}
            color={isQuestion(exteriorLabel) ? ROSE : AMBER}
            fill={isQuestion(exteriorLabel) ? 'rgba(225,29,72,0.14)' : 'rgba(217,119,6,0.14)'}
          />
          <text
            x={Bx + 36}
            y={By - 14}
            textAnchor="start"
            fontSize={12.5}
            fontWeight={800}
            fill={isQuestion(exteriorLabel) ? ROSE : AMBER}
          >
            {exteriorLabel}
          </text>
        </>
      )}

      {/* Oldalfeliratok */}
      {sides?.[0] && (
        <text
          x={(Ax + Bx) / 2}
          y={Ay + 18}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={800}
          fill={isQuestion(sides[0]) ? ROSE : SLATE}
        >
          {sides[0]}
        </text>
      )}
      {sides?.[1] && (
        <text
          x={(Bx + Cx) / 2 + 12}
          y={(By + Cy) / 2}
          textAnchor="start"
          fontSize={11.5}
          fontWeight={800}
          fill={isQuestion(sides[1]) ? ROSE : SLATE}
        >
          {sides[1]}
        </text>
      )}
      {sides?.[2] && (
        <text
          x={(Ax + Cx) / 2 - 12}
          y={(Ay + Cy) / 2}
          textAnchor="end"
          fontSize={11.5}
          fontWeight={800}
          fill={isQuestion(sides[2]) ? ROSE : SLATE}
        >
          {sides[2]}
        </text>
      )}

      {/* Csúcsok nevei */}
      <text x={Ax - 14} y={Ay + 12} fontSize={13} fontWeight={800} fill={SLATE}>{vertices[0]}</text>
      <text x={Bx + 6} y={By + 12} fontSize={13} fontWeight={800} fill={SLATE}>{vertices[1]}</text>
      <text x={Cx} y={Cy - 10} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>{vertices[2]}</text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Különleges derékszögű háromszögek (45°-45°-90° és 30°-60°-90°)
// ─────────────────────────────────────────────────────────────

export function RightTriangleSpecialFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const W = 520;
  const H = 205;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Két nevezetes derékszögű háromszög: a 45-45-90 fokos egyenlő szárú és a 30-60-90 fokos fél szabályos háromszög"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Bal panel: 45°-45°-90° */}
      <g>
        <text x={128} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
          45°–45°–90°-os (fél négyzet)
        </text>
        {/* Szaggatott másik fél */}
        <polygon
          points="194,46 194,154 86,46"
          fill="none"
          stroke={BORDER}
          strokeWidth={1.6}
          strokeDasharray="5 4"
        />
        {/* Fő derékszögű egyenlő szárú háromszög */}
        <polygon
          points="86,154 194,154 86,46"
          fill="rgba(79,70,229,0.10)"
          stroke={INDIGO}
          strokeWidth={2.3}
          strokeLinejoin="round"
        />
        <RightAngleMark vx={86} vy={154} ux={1} uy={0} wx={0} wy={-1} r={16} color={INDIGO} />
        <TickMarks x1={86} y1={154} x2={194} y2={154} count={1} color={INDIGO} />
        <TickMarks x1={86} y1={154} x2={86} y2={46} count={1} color={INDIGO} />

        <AngleArc vx={194} vy={154} ux={-108} uy={-108} wx={-108} wy={0} r={22} color={ROSE} fill="rgba(225,29,72,0.14)" />
        <text x={160} y={145} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>45°</text>

        <AngleArc vx={86} vy={46} ux={0} uy={108} wx={108} wy={108} r={22} color={ROSE} fill="rgba(225,29,72,0.14)" />
        <text x={102} y={84} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>45°</text>

        <text x={140} y={172} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>befogó (a)</text>
        <text x={74} y={102} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>befogó (a)</text>
        <text x={128} y={191} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          Két egyenlő befogó, két 45°-os hegyesszög
        </text>
      </g>

      <line x1={260} y1={20} x2={260} y2={190} stroke={BORDER} strokeWidth={1.2} />

      {/* Jobb panel: 30°-60°-90° */}
      <g>
        <text x={390} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
          30°–60°–90°-os (fél szabályos)
        </text>
        {/* Szaggatott tükörfél */}
        <polygon
          points="324,154 390,42 390,154"
          fill="none"
          stroke={BORDER}
          strokeWidth={1.6}
          strokeDasharray="5 4"
        />
        {/* Fő 30-60-90 háromszög: A(390,154), B(456,154), C(390,42) */}
        <polygon
          points="390,154 456,154 390,42"
          fill="rgba(5,150,105,0.10)"
          stroke={EMERALD}
          strokeWidth={2.3}
          strokeLinejoin="round"
        />
        <RightAngleMark vx={390} vy={154} ux={1} uy={0} wx={0} wy={-1} r={15} color={EMERALD} />

        <AngleArc vx={456} vy={154} ux={-66} uy={-112} wx={-66} wy={0} r={22} color={PURPLE} fill="rgba(124,58,237,0.14)" />
        <text x={428} y={145} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={PURPLE}>60°</text>

        <AngleArc vx={390} vy={42} ux={0} uy={112} wx={66} wy={112} r={24} color={ROSE} fill="rgba(225,29,72,0.14)" />
        <text x={404} y={82} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>30°</text>

        <text x={423} y={171} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>a = c / 2</text>
        <text x={436} y={96} textAnchor="start" fontSize={11.5} fontWeight={800} fill={EMERALD}>átfogó (c)</text>
        <text x={390} y={191} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          A 30°-kal szemközti befogó az átfogó fele!
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Oldal–szög nagyságrendi összefüggés (8. osztály)
// ─────────────────────────────────────────────────────────────

export function TriangleSideAngleOrderFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const W = 440;
  const H = 210;
  // A(64, 158) -> 35°, B(368, 158) -> 65°, C(278, 46) -> 80°
  const Ax = 64;
  const Ay = 158;
  const Bx = 368;
  const By = 158;
  const Cx = 278;
  const Cy = 46;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Oldal-szög összefüggés: nagyobb szöggel szemben nagyobb oldal fekszik"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
        fill="rgba(79,70,229,0.07)"
        stroke={SLATE}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* A (35°) -> szemközti oldal a (BC) legrövidebb */}
      <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Cx - Ax} wy={Cy - Ay} r={28} color={EMERALD} fill="rgba(5,150,105,0.16)" />
      <text x={115} y={149} fontSize={12} fontWeight={800} fill={EMERALD}>35°</text>
      <line x1={Bx} y1={By} x2={Cx} y2={Cy} stroke={EMERALD} strokeWidth={3} />
      <text x={338} y={98} fontSize={12} fontWeight={800} fill={EMERALD}>a (legrövidebb)</text>

      {/* B (65°) -> szemközti oldal b (AC) középső */}
      <AngleArc vx={Bx} vy={By} ux={Cx - Bx} uy={Cy - By} wx={Ax - Bx} wy={Ay - By} r={25} color={INDIGO} fill="rgba(79,70,229,0.16)" />
      <text x={324} y={146} fontSize={12} fontWeight={800} fill={INDIGO}>65°</text>
      <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke={INDIGO} strokeWidth={3} />
      <text x={156} y={92} textAnchor="end" fontSize={12} fontWeight={800} fill={INDIGO}>b (középső)</text>

      {/* C (80°) -> szemközti oldal c (AB) leghosszabb */}
      <AngleArc vx={Cx} vy={Cy} ux={Bx - Cx} uy={By - Cy} wx={Ax - Cx} wy={Ay - Cy} r={24} color={ROSE} fill="rgba(225,29,72,0.16)" />
      <text x={270} y={84} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>80°</text>
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3.2} />
      <text x={216} y={176} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>c (leghosszabb)</text>

      {/* Csúcsok */}
      <text x={50} y={164} fontSize={13} fontWeight={800} fill={SLATE}>A</text>
      <text x={375} y={164} fontSize={13} fontWeight={800} fill={SLATE}>B</text>
      <text x={278} y={35} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>C</text>

      <text x={W / 2} y={198} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        35° &lt; 65° &lt; 80°   ⇔   a &lt; b &lt; c
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 10. Egész oldalhosszú háromszögek tartománya számegyenesen (8. o.)
// ─────────────────────────────────────────────────────────────

export function TriangleIntegerRangeFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const W = 460;
  const H = 135;
  // Tartomány: 3..17 -> 14 osztásköz, x = 34 + (v - 3) * 28
  const xOf = (v: number) => 34 + (v - 3) * 28;
  const yLine = 68;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A harmadik oldal lehetséges egész értékei a 6 cm és 10 cm oldalak mellett: 5-től 15-ig"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <text x={W / 2} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        Ha a = 6 cm és b = 10 cm, akkor 10 − 6 &lt; c &lt; 10 + 6, azaz 4 &lt; c &lt; 16
      </text>

      {/* Alapvonal (nyíl nélkül!) */}
      <line x1={22} y1={yLine} x2={438} y2={yLine} stroke={MUTED} strokeWidth={1.8} />

      {/* Megengedett nyílt intervallum kiemelése */}
      <line x1={xOf(4)} y1={yLine} x2={xOf(16)} y2={yLine} stroke={EMERALD} strokeWidth={4} />

      {/* Osztásjelek és számok */}
      {Array.from({ length: 15 }, (_, i) => i + 3).map((v) => {
        const x = xOf(v);
        const isBoundary = v === 4 || v === 16;
        const isValidInt = v >= 5 && v <= 15;
        return (
          <g key={v}>
            <line x1={x} y1={yLine - 6} x2={x} y2={yLine + 6} stroke={MUTED} strokeWidth={1.2} />
            {isBoundary && (
              <circle cx={x} cy={yLine} r={5.2} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />
            )}
            {isValidInt && (
              <circle cx={x} cy={yLine} r={4.2} fill={EMERALD} />
            )}
            <text
              x={x}
              y={yLine + 23}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={isBoundary || isValidInt ? 800 : 500}
              fill={isBoundary ? ROSE : isValidInt ? EMERALD : MUTED}
            >
              {v}
            </text>
          </g>
        );
      })}

      <text x={xOf(4)} y={48} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        |a−b| = 4 (nem jó)
      </text>
      <text x={xOf(16)} y={48} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        a+b = 16 (nem jó)
      </text>
      <text x={W / 2} y={116} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        11 lehetséges egész érték: 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15 cm
      </text>
    </svg>
  );
}
