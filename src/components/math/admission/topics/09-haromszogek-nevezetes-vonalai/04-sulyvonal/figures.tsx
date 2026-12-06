/** 9.4 Súlyvonal, súlypont – egyedi geometriai SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const BORDER = '#e2e8f0';

interface Pt {
  x: number;
  y: number;
}

function midpoint(a: Pt, b: Pt): Pt {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function centroid(a: Pt, b: Pt, c: Pt): Pt {
  return { x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3 };
}

function projectPointToLine(p: Pt, a: Pt, b: Pt): Pt {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy || 1;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
  return { x: a.x + t * dx, y: a.y + t * dy };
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

/** Szakaszon egyenlőségjelölő kis vonások (1, 2 vagy 3 vonás). */
function TickMarks({
  a,
  b,
  count = 1,
  color = INDIGO,
}: {
  a: Pt;
  b: Pt;
  count?: 1 | 2 | 3;
  color?: string;
}) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const gap = 4.2;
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

/** Szögív két irányvektor (u -> w) között a kisebbik (< 180°) ívvel. */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 22,
  color = AMBER,
  fill = 'rgba(217, 119, 6, 0.14)',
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
      <path
        d={`M ${vx.toFixed(2)} ${vy.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`}
        fill={fill}
      />
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.7}
      />
    </g>
  );
}

/**
 * 1. A súlyvonal definíciója: a csúcsot a szemközti oldal felezőpontjával összekötő szakasz.
 */
export function MedianDefinitionFigure({
  medianLabel = 'sc',
  leftHalfLabel,
  rightHalfLabel,
  title = 'A háromszög súlyvonala (CFc)',
  footer = 'Fc az AB felezőpontja (AFc = FcB); CFc a c oldalhoz tartozó súlyvonal.',
  ariaLabel = 'ABC háromszög a C csúcsot az AB oldal Fc felezőpontjával összekötő súlyvonallal',
  maxWidth = 430,
}: {
  medianLabel?: string;
  leftHalfLabel?: string;
  rightHalfLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 232;
  const A: Pt = { x: 76, y: 178 };
  const B: Pt = { x: 356, y: 178 };
  const C: Pt = { x: 162, y: 54 };
  const Fc = midpoint(A, B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.09)"
        stroke={INDIGO}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* Súlyvonal */}
      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />

      {/* Felezés jelei */}
      <TickMarks a={A} b={Fc} count={1} color={EMERALD} />
      <TickMarks a={Fc} b={B} count={1} color={EMERALD} />

      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <circle cx={Fc.x} cy={Fc.y} r={4} fill={PURPLE} stroke="#ffffff" strokeWidth={1} />
      <text x={Fc.x} y={Fc.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        Fc
      </text>

      {medianLabel && (
        <text x={(C.x + Fc.x) / 2 + 12} y={(C.y + Fc.y) / 2 - 4} fontSize={13} fontWeight={700} fill={PURPLE}>
          {medianLabel}
        </text>
      )}
      {leftHalfLabel && (
        <text x={(A.x + Fc.x) / 2} y={A.y + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
          {leftHalfLabel}
        </text>
      )}
      {rightHalfLabel && (
        <text x={(Fc.x + B.x) / 2} y={B.y + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
          {rightHalfLabel}
        </text>
      )}

      <text x={18} y={216} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 2. A három súlyvonal metszéspontja, a súlypont (S) és a 2 : 1 harmadolási arány.
 */
export function CentroidTrisectionFigure({
  upperLabel = '2 egység (CS)',
  lowerLabel = '1 egység (SFc)',
  showSideMedians = true,
  title = 'A súlypont (S) 2 : 1 arányban osztja a súlyvonalakat',
  footer = 'A csúcstól az S súlypontig kétszer akkora a szakasz, mint az Fc-ig.',
  ariaLabel = 'ABC háromszög mindhárom súlyvonalával és az S súlyponttal, 2:1 osztási aránnyal',
  maxWidth = 440,
}: {
  upperLabel?: string;
  lowerLabel?: string;
  showSideMedians?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 248;
  const A: Pt = { x: 82, y: 192 };
  const B: Pt = { x: 358, y: 192 };
  const C: Pt = { x: 184, y: 50 };
  const Fa = midpoint(B, C);
  const Fb = midpoint(A, C);
  const Fc = midpoint(A, B);
  const S = centroid(A, B, C);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={2.2} />

      {showSideMedians && (
        <>
          <line x1={A.x} y1={A.y} x2={Fa.x} y2={Fa.y} stroke={MUTED} strokeWidth={1.7} strokeDasharray="5 4" />
          <line x1={B.x} y1={B.y} x2={Fb.x} y2={Fb.y} stroke={MUTED} strokeWidth={1.7} strokeDasharray="5 4" />
          <TickMarks a={B} b={Fa} count={2} color={MUTED} />
          <TickMarks a={Fa} b={C} count={2} color={MUTED} />
          <TickMarks a={A} b={Fb} count={3} color={MUTED} />
          <TickMarks a={Fb} b={C} count={3} color={MUTED} />
          <circle cx={Fa.x} cy={Fa.y} r={3.2} fill={MUTED} />
          <text x={Fa.x + 9} y={Fa.y - 4} fontSize={11.5} fontWeight={700} fill={MUTED}>
            Fa
          </text>
          <circle cx={Fb.x} cy={Fb.y} r={3.2} fill={MUTED} />
          <text x={Fb.x - 10} y={Fb.y - 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={MUTED}>
            Fb
          </text>
        </>
      )}

      {/* Kiemelt súlyvonal: CS (2 rész) és SFc (1 rész) */}
      <line x1={C.x} y1={C.y} x2={S.x} y2={S.y} stroke={ROSE} strokeWidth={2.9} strokeLinecap="round" />
      <line x1={S.x} y1={S.y} x2={Fc.x} y2={Fc.y} stroke={EMERALD} strokeWidth={2.9} strokeLinecap="round" />

      <TickMarks a={A} b={Fc} count={1} color={EMERALD} />
      <TickMarks a={Fc} b={B} count={1} color={EMERALD} />

      <circle cx={S.x} cy={S.y} r={4.8} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={S.x - 12} y={S.y + 4} textAnchor="end" fontSize={13.5} fontWeight={700} fill={ROSE}>
        S
      </text>

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x} y={C.y - 9} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={3.6} fill={EMERALD} />
      <text x={Fc.x} y={Fc.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        Fc
      </text>

      {/* Feliratok a 2:1 arányhoz */}
      <text x={(C.x + S.x) / 2 + 12} y={(C.y + S.y) / 2} fontSize={11.5} fontWeight={700} fill={ROSE}>
        {upperLabel}
      </text>
      <text x={(S.x + Fc.x) / 2 + 12} y={(S.y + Fc.y) / 2 + 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {lowerLabel}
      </text>

      <text x={18} y={230} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 3. Területfelezés és hatodolás súlyvonalakkal (egy súlyvonal: közös magasság -> 1:1; három súlyvonal -> 6 egyenlő rész).
 * A 'half' mód magyar derékszög-jelölést is tartalmaz a közös magasságon!
 */
export function MedianAreaHalvingFigure({
  mode = 'half',
  leftLabel = 'T/2',
  rightLabel = 'T/2',
  partLabel = 'T/6',
  title,
  footer,
  ariaLabel = 'A súlyvonal által létrehozott egyenlő területű részek',
  maxWidth = 440,
}: {
  mode?: 'half' | 'sixths';
  leftLabel?: string;
  rightLabel?: string;
  partLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 240;

  if (mode === 'sixths') {
    const A: Pt = { x: 80, y: 190 };
    const B: Pt = { x: 360, y: 190 };
    const C: Pt = { x: 198, y: 50 };
    const Fa = midpoint(B, C);
    const Fb = midpoint(A, C);
    const Fc = midpoint(A, B);
    const S = centroid(A, B, C);

    const sixths: [Pt, Pt, Pt, string][] = [
      [S, A, Fc, 'rgba(79, 70, 229, 0.13)'],
      [S, Fc, B, 'rgba(5, 150, 105, 0.13)'],
      [S, B, Fa, 'rgba(124, 58, 237, 0.13)'],
      [S, Fa, C, 'rgba(217, 119, 6, 0.14)'],
      [S, C, Fb, 'rgba(225, 29, 72, 0.12)'],
      [S, Fb, A, 'rgba(14, 165, 233, 0.13)'],
    ];

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'A három súlyvonal 6 egyenlő területű háromszögre oszt'}
        </text>

        {sixths.map(([p1, p2, p3, fill], idx) => {
          const ctr = centroid(p1, p2, p3);
          return (
            <g key={idx}>
              <polygon points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`} fill={fill} stroke="none" />
              <text x={ctr.x} y={ctr.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
                {partLabel}
              </text>
            </g>
          );
        })}

        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="none" stroke={INDIGO} strokeWidth={2.2} />
        <line x1={A.x} y1={A.y} x2={Fa.x} y2={Fa.y} stroke={PURPLE} strokeWidth={1.8} />
        <line x1={B.x} y1={B.y} x2={Fb.x} y2={Fb.y} stroke={PURPLE} strokeWidth={1.8} />
        <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={1.8} />

        <circle cx={S.x} cy={S.y} r={4.4} fill={ROSE} stroke="#ffffff" strokeWidth={1.1} />
        <text x={S.x + 9} y={S.y - 6} fontSize={12.5} fontWeight={700} fill={ROSE}>
          S
        </text>

        <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <text x={B.x + 10} y={B.y + 14} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          C
        </text>

        <text x={18} y={222} fontSize={10.8} fill={MUTED}>
          {footer ?? 'Mind a 6 kis háromszög az eredeti terület pontosan 1/6 része.'}
        </text>
      </svg>
    );
  }

  // mode === 'half' (közös magasság és egyenlő alap -> egyenlő terület)
  const A: Pt = { x: 64, y: 184 };
  const B: Pt = { x: 376, y: 184 };
  const C: Pt = { x: 156, y: 54 };
  const Fc = midpoint(A, B);
  const Tc = projectPointToLine(C, A, B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'A súlyvonal két egyenlő területű részre osztja a háromszöget'}
      </text>

      <polygon points={`${A.x},${A.y} ${Fc.x},${Fc.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.12)" stroke="none" />
      <polygon points={`${Fc.x},${Fc.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(5,150,105,0.12)" stroke="none" />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="none" stroke={INDIGO} strokeWidth={2.2} />

      {/* Közös magasság */}
      <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={ROSE} />
      <text x={Tc.x - 8} y={(C.y + Tc.y) / 2} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        mc
      </text>

      {/* Súlyvonal */}
      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={2.6} />

      <TickMarks a={A} b={Fc} count={1} color={EMERALD} />
      <TickMarks a={Fc} b={B} count={1} color={EMERALD} />

      <text x={(A.x + Fc.x + C.x) / 3 + 4} y={(A.y + Fc.y + C.y) / 3 + 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        {leftLabel}
      </text>
      <text x={(Fc.x + B.x + C.x) / 3} y={(Fc.y + B.y + C.y) / 3 + 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={EMERALD}>
        {rightLabel}
      </text>

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 14} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={3.8} fill={PURPLE} />
      <text x={Fc.x} y={Fc.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        Fc
      </text>

      <text x={18} y={222} fontSize={10.5} fill={MUTED}>
        {footer ?? 'Az alapok egyenlők (AFc = FcB) és a magasság közös (mc).'}
      </text>
    </svg>
  );
}

/**
 * 4. Súlyvonal vs. magasságvonal összehasonlítása (tartalmazza a magyar derékszög-jelölést a magasságon).
 */
export function MedianVsAltitudeFigure({
  title = 'Súlyvonal (CFc) és magasságvonal (CTc) összevetése',
  footer = 'CTc merőleges az AB oldalra, CFc pedig az Fc felezőpontba tart.',
  ariaLabel = 'Általános háromszög, amelyben a C csúcsból induló magasságvonal és súlyvonal két különböző szakasz',
  maxWidth = 430,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 234;
  const A: Pt = { x: 68, y: 180 };
  const B: Pt = { x: 362, y: 180 };
  const C: Pt = { x: 142, y: 54 };
  const Fc = midpoint(A, B);
  const Tc = projectPointToLine(C, A, B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={2.2} />

      {/* Magasságvonal (piros + derékszög) */}
      <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.4} />
      <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={ROSE} />

      {/* Súlyvonal (lila + felezőjel) */}
      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={2.5} />
      <TickMarks a={A} b={Fc} count={1} color={EMERALD} />
      <TickMarks a={Fc} b={B} count={1} color={EMERALD} />

      <circle cx={Tc.x} cy={Tc.y} r={3.6} fill={ROSE} />
      <text x={Tc.x} y={Tc.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        Tc
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={3.8} fill={PURPLE} />
      <text x={Fc.x + 4} y={Fc.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        Fc
      </text>

      <text x={Tc.x - 10} y={(C.y + Tc.y) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        mc
      </text>
      <text x={(C.x + Fc.x) / 2 + 12} y={(C.y + Fc.y) / 2 - 4} fontSize={12} fontWeight={700} fill={PURPLE}>
        sc
      </text>

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 14} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <text x={18} y={216} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 5. Derékszögű háromszög átfogóhoz tartozó súlyvonala (sc = c/2, magyar derékszög-jelöléssel a C csúcsnál).
 */
export function RightTriangleMedianFigure({
  hypotenuseLabel = 'c = 12 cm',
  medianLabel = 'sc = ?',
  angleALabel,
  askedAngleLabel,
  showMedianTicks = false,
  title = 'Derékszögű háromszög átfogóhoz tartozó súlyvonala',
  footer = 'Derékszögű háromszögben az átfogóra húzott súlyvonal CFc = c/2.',
  ariaLabel = 'Derékszögű ABC háromszög a C derékszögű csúcsból az AB átfogó Fc felezőpontjába húzott súlyvonallal',
  maxWidth = 430,
}: {
  hypotenuseLabel?: string;
  medianLabel?: string;
  angleALabel?: string;
  askedAngleLabel?: string;
  showMedianTicks?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 236;
  // Thales-körös derékszögű háromszög: AB átmérő (64, 178) -> (366, 178), Fc = (215, 178), r = 151
  // C = Fc + r * (-cos(54°), -sin(54°)) -> pontos 90° a C csúcsnál!
  const A: Pt = { x: 64, y: 178 };
  const B: Pt = { x: 366, y: 178 };
  const Fc = midpoint(A, B);
  const r = 151;
  const C: Pt = { x: Fc.x - r * Math.cos((56 * Math.PI) / 180), y: Fc.y - r * Math.sin((56 * Math.PI) / 180) };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={2.2} />
      <RightAngleMark vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={13} color={EMERALD} />

      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={2.6} />

      <TickMarks a={A} b={Fc} count={1} color={PURPLE} />
      <TickMarks a={Fc} b={B} count={1} color={PURPLE} />
      {showMedianTicks && <TickMarks a={C} b={Fc} count={1} color={PURPLE} />}

      {angleALabel && (
        <>
          <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={24} color={INDIGO} fill="rgba(79,70,229,0.16)" />
          <text x={A.x + 34} y={A.y - 10} fontSize={12.5} fontWeight={700} fill={INDIGO}>
            {angleALabel}
          </text>
        </>
      )}

      {askedAngleLabel && (
        <>
          <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={A.x - B.x} wy={A.y - B.y} r={28} color={ROSE} fill="rgba(225,29,72,0.15)" />
          <text x={B.x - 42} y={B.y - 8} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
            {askedAngleLabel}
          </text>
        </>
      )}

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 14} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x - 6} y={C.y - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={3.8} fill={PURPLE} />
      <text x={Fc.x} y={Fc.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        Fc
      </text>

      {medianLabel && (
        <text x={(C.x + Fc.x) / 2 + 10} y={(C.y + Fc.y) / 2 - 4} fontSize={12.5} fontWeight={700} fill={PURPLE}>
          {medianLabel}
        </text>
      )}
      {hypotenuseLabel && (
        <text x={Fc.x} y={Fc.y + 30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {hypotenuseLabel}
        </text>
      )}

      <text x={18} y={222} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 6. A súlypont (S) minden háromszögtípusban (hegyes-, derék- és tompaszögűben is) belül van.
 */
export function CentroidAlwaysInsideFigure({
  title = 'A súlypont (S) minden háromszögben belül található',
  footer = 'Akár hegyes-, derék- vagy tompaszögű a háromszög, a három súlyvonal mindig belül találkozik.',
  ariaLabel = 'Hegyesszögű, derékszögű és tompaszögű háromszög három-három súlyvonallal és a belső S súlyponttal',
  maxWidth = 540,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 540;
  const H = 224;

  // 1. Hegyesszögű
  const a1: Pt = { x: 30, y: 162 };
  const b1: Pt = { x: 160, y: 162 };
  const c1: Pt = { x: 86, y: 66 };
  const s1 = centroid(a1, b1, c1);
  const fa1 = midpoint(b1, c1);
  const fb1 = midpoint(a1, c1);
  const fc1 = midpoint(a1, b1);

  // 2. Derékszögű
  const c2: Pt = { x: 204, y: 162 };
  const b2: Pt = { x: 334, y: 162 };
  const a2: Pt = { x: 204, y: 66 };
  const s2 = centroid(a2, b2, c2);
  const fa2 = midpoint(b2, c2);
  const fb2 = midpoint(a2, c2);
  const fc2 = midpoint(a2, b2);

  // 3. Tompaszögű
  const a3: Pt = { x: 374, y: 162 };
  const b3: Pt = { x: 462, y: 162 };
  const c3: Pt = { x: 516, y: 74 };
  const s3 = centroid(a3, b3, c3);
  const fa3 = midpoint(b3, c3);
  const fb3 = midpoint(a3, c3);
  const fc3 = midpoint(a3, b3);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <line x1={180} y1={34} x2={180} y2={196} stroke={BORDER} strokeWidth={1} />
      <line x1={356} y1={34} x2={356} y2={196} stroke={BORDER} strokeWidth={1} />

      {/* 1. Hegyesszögű */}
      <text x={95} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Hegyesszögű
      </text>
      <polygon points={`${a1.x},${a1.y} ${b1.x},${b1.y} ${c1.x},${c1.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2} />
      <line x1={a1.x} y1={a1.y} x2={fa1.x} y2={fa1.y} stroke={PURPLE} strokeWidth={1.5} />
      <line x1={b1.x} y1={b1.y} x2={fb1.x} y2={fb1.y} stroke={PURPLE} strokeWidth={1.5} />
      <line x1={c1.x} y1={c1.y} x2={fc1.x} y2={fc1.y} stroke={PURPLE} strokeWidth={1.5} />
      <circle cx={s1.x} cy={s1.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={s1.x + 8} y={s1.y - 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        S
      </text>
      <text x={95} y={184} textAnchor="middle" fontSize={10.5} fill={EMERALD} fontWeight={700}>
        S belül van
      </text>

      {/* 2. Derékszögű */}
      <text x={268} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Derékszögű
      </text>
      <polygon points={`${a2.x},${a2.y} ${b2.x},${b2.y} ${c2.x},${c2.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2} />
      <RightAngleMark vx={c2.x} vy={c2.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <line x1={a2.x} y1={a2.y} x2={fa2.x} y2={fa2.y} stroke={PURPLE} strokeWidth={1.5} />
      <line x1={b2.x} y1={b2.y} x2={fb2.x} y2={fb2.y} stroke={PURPLE} strokeWidth={1.5} />
      <line x1={c2.x} y1={c2.y} x2={fc2.x} y2={fc2.y} stroke={PURPLE} strokeWidth={1.5} />
      <circle cx={s2.x} cy={s2.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={s2.x + 8} y={s2.y - 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        S
      </text>
      <text x={268} y={184} textAnchor="middle" fontSize={10.5} fill={EMERALD} fontWeight={700}>
        S belül van
      </text>

      {/* 3. Tompaszögű */}
      <text x={446} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Tompaszögű
      </text>
      <polygon points={`${a3.x},${a3.y} ${b3.x},${b3.y} ${c3.x},${c3.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2} />
      <line x1={a3.x} y1={a3.y} x2={fa3.x} y2={fa3.y} stroke={PURPLE} strokeWidth={1.5} />
      <line x1={b3.x} y1={b3.y} x2={fb3.x} y2={fb3.y} stroke={PURPLE} strokeWidth={1.5} />
      <line x1={c3.x} y1={c3.y} x2={fc3.x} y2={fc3.y} stroke={PURPLE} strokeWidth={1.5} />
      <circle cx={s3.x} cy={s3.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={s3.x - 10} y={s3.y - 5} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        S
      </text>
      <text x={446} y={184} textAnchor="middle" fontSize={10.5} fill={EMERALD} fontWeight={700}>
        S belül van
      </text>

      <text x={18} y={210} fontSize={10.2} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 7. Szögszámítás derékszögű háromszög átfogóhoz tartozó súlyvonalával (két egyenlő szárú háromszög + 2α külső szög).
 */
export function RightTriangleMedianAnglesFigure({
  alphaLabel = 'α',
  betaLabel = 'β',
  exteriorLabel = '2α',
  title = 'Szögek derékszögű háromszög átfogóhoz tartozó súlyvonalánál',
  footer = 'AFc = FcB = CFc miatt az AFcC és BFcC háromszögek egyenlő szárúak, így ∡CFcB = 2α.',
  ariaLabel = 'Derékszögű ABC háromszög az átfogóhoz tartozó CFc súlyvonallal és a keletkező egyenlő szárú háromszögek szögeivel',
  maxWidth = 440,
}: {
  alphaLabel?: string;
  betaLabel?: string;
  exteriorLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 240;
  const A: Pt = { x: 66, y: 182 };
  const B: Pt = { x: 374, y: 182 };
  const Fc = midpoint(A, B);
  const r = 154;
  // Pontos 90° a C csúcsnál a Thalész-körön
  const C: Pt = { x: Fc.x - r * Math.cos((62 * Math.PI) / 180), y: Fc.y - r * Math.sin((62 * Math.PI) / 180) };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${Fc.x},${Fc.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.09)" stroke="none" />
      <polygon points={`${Fc.x},${Fc.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(5,150,105,0.09)" stroke="none" />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="none" stroke={INDIGO} strokeWidth={2.2} />

      <RightAngleMark vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={13} color={SLATE} />
      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={2.6} />

      <TickMarks a={A} b={Fc} count={1} color={PURPLE} />
      <TickMarks a={Fc} b={B} count={1} color={PURPLE} />
      <TickMarks a={C} b={Fc} count={1} color={PURPLE} />

      {/* Alpha szögek */}
      <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={24} color={INDIGO} fill="rgba(79,70,229,0.16)" />
      <text x={A.x + 32} y={A.y - 11} fontSize={12} fontWeight={700} fill={INDIGO}>
        {alphaLabel}
      </text>

      <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={Fc.x - C.x} wy={Fc.y - C.y} r={26} color={INDIGO} fill="rgba(79,70,229,0.16)" />
      <text x={C.x - 4} y={C.y + 42} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {alphaLabel}
      </text>

      {/* Beta szögek */}
      <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={A.x - B.x} wy={A.y - B.y} r={30} color={EMERALD} fill="rgba(5,150,105,0.16)" />
      <text x={B.x - 44} y={B.y - 8} textAnchor="end" fontSize={12} fontWeight={700} fill={EMERALD}>
        {betaLabel}
      </text>

      {/* 2alpha külső szög Fc-nél */}
      <AngleArc vx={Fc.x} vy={Fc.y} ux={B.x - Fc.x} uy={B.y - Fc.y} wx={C.x - Fc.x} wy={C.y - Fc.y} r={24} color={ROSE} fill="rgba(225,29,72,0.16)" />
      <text x={Fc.x + 28} y={Fc.y - 16} fontSize={12} fontWeight={700} fill={ROSE}>
        {exteriorLabel}
      </text>

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x - 6} y={C.y - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={3.8} fill={PURPLE} />
      <text x={Fc.x} y={Fc.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        Fc
      </text>

      <text x={18} y={224} fontSize={10.2} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 8. Súlyvonalak egyenlő szárú háromszögben (szimmetriatengely + egyenlő szárakhoz tartozó súlyvonalak egyenlők).
 */
export function IsoscelesMediansFigure({
  title = 'Súlyvonalak egyenlő szárú háromszögben',
  footer = 'Az alaphoz tartozó CFc súlyvonal merőleges az alapra, a két szárhoz tartozó súlyvonal pedig egyenlő (sa = sb).',
  ariaLabel = 'Egyenlő szárú ABC háromszög mindhárom súlyvonalával és az S súlyponttal',
  maxWidth = 430,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 244;
  const A: Pt = { x: 102, y: 188 };
  const B: Pt = { x: 328, y: 188 };
  const C: Pt = { x: 215, y: 48 };
  const Fa = midpoint(B, C);
  const Fb = midpoint(A, C);
  const Fc = midpoint(A, B);
  const S = centroid(A, B, C);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={2.2} />

      {/* Egyenlő szárakhoz tartozó egyenlő súlyvonalak */}
      <line x1={A.x} y1={A.y} x2={Fa.x} y2={Fa.y} stroke={AMBER} strokeWidth={2.2} />
      <line x1={B.x} y1={B.y} x2={Fb.x} y2={Fb.y} stroke={AMBER} strokeWidth={2.2} />
      {/* Alaphoz tartozó súlyvonal = magasság = szögfelező */}
      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={2.6} />

      <RightAngleMark vx={Fc.x} vy={Fc.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <TickMarks a={A} b={Fc} count={1} color={EMERALD} />
      <TickMarks a={Fc} b={B} count={1} color={EMERALD} />
      <TickMarks a={A} b={Fb} count={2} color={INDIGO} />
      <TickMarks a={Fb} b={C} count={2} color={INDIGO} />
      <TickMarks a={B} b={Fa} count={2} color={INDIGO} />
      <TickMarks a={Fa} b={C} count={2} color={INDIGO} />

      <circle cx={S.x} cy={S.y} r={4.4} fill={ROSE} stroke="#ffffff" strokeWidth={1.1} />
      <text x={S.x + 10} y={S.y + 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
        S
      </text>

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x} y={C.y - 9} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={3.6} fill={PURPLE} />
      <text x={Fc.x} y={Fc.y + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        Fc
      </text>
      <circle cx={Fa.x} cy={Fa.y} r={3.4} fill={AMBER} />
      <text x={Fa.x + 10} y={Fa.y - 3} fontSize={11.5} fontWeight={700} fill={AMBER}>
        Fa
      </text>
      <circle cx={Fb.x} cy={Fb.y} r={3.4} fill={AMBER} />
      <text x={Fb.x - 10} y={Fb.y - 3} textAnchor="end" fontSize={11.5} fontWeight={700} fill={AMBER}>
        Fb
      </text>

      <text x={156} y={146} fontSize={11.5} fontWeight={700} fill={AMBER}>
        sa = sb
      </text>
      <text x={Fc.x - 10} y={96} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        sc = mc
      </text>

      <text x={18} y={228} fontSize={10.1} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 9. Kerületkülönbség súlyvonallal: K(ACFc) - K(BCFc) = |b - a|.
 */
export function MedianPerimeterDiffFigure({
  sideBLabel = 'b = 11 cm',
  sideALabel = 'a = 7 cm',
  medianLabel = 'sc (közös)',
  title = 'Kerületkülönbség a súlyvonal mentén',
  footer = 'Mivel AFc = FcB és CFc közös oldal, a két kerület különbsége pontosan |b - a|.',
  ariaLabel = 'ABC háromszög a CFc súlyvonallal két részháromszögre bontva a kerületkülönbség szemléltetéséhez',
  maxWidth = 430,
}: {
  sideBLabel?: string;
  sideALabel?: string;
  medianLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 236;
  const A: Pt = { x: 64, y: 180 };
  const B: Pt = { x: 358, y: 180 };
  const C: Pt = { x: 266, y: 54 };
  const Fc = midpoint(A, B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${Fc.x},${Fc.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.11)" stroke="none" />
      <polygon points={`${Fc.x},${Fc.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(5,150,105,0.11)" stroke="none" />

      {/* Oldalak kiemelve */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={2.7} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2.7} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={2.1} />

      {/* Közös súlyvonal */}
      <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={PURPLE} strokeWidth={2.6} strokeDasharray="6 3" />

      <TickMarks a={A} b={Fc} count={1} color={SLATE} />
      <TickMarks a={Fc} b={B} count={1} color={SLATE} />

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={EMERALD} />
      <text x={B.x + 10} y={B.y + 15} fontSize={12.5} fontWeight={700} fill={EMERALD}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={SLATE} />
      <text x={C.x + 6} y={C.y - 9} fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={3.8} fill={PURPLE} />
      <text x={Fc.x} y={Fc.y + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        Fc
      </text>

      <text x={(A.x + C.x) / 2 - 14} y={(A.y + C.y) / 2 - 6} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
        {sideBLabel}
      </text>
      <text x={(B.x + C.x) / 2 + 12} y={(B.y + C.y) / 2 - 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        {sideALabel}
      </text>
      <text x={(C.x + Fc.x) / 2 - 8} y={(C.y + Fc.y) / 2 + 10} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
        {medianLabel}
      </text>

      <text x={18} y={220} fontSize={10.3} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}
