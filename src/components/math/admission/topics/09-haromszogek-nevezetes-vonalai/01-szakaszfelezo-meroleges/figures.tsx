import type { ReactNode } from 'react';

/** 9.1 Szakaszfelező merőleges, a köré írt kör – egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

export type FigureTone = 'slate' | 'indigo' | 'purple' | 'emerald' | 'rose' | 'amber';

const TONE_COLOR: Record<FigureTone, string> = {
  slate: SLATE,
  indigo: INDIGO,
  purple: PURPLE,
  emerald: EMERALD,
  rose: ROSE,
  amber: AMBER,
};

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 13,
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

/** Kis szögiív két irányvektor között. */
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

  return (
    <g>
      <path
        d={`M ${vx.toFixed(2)} ${vy.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`}
        fill={fill}
        stroke="none"
      />
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
    </g>
  );
}

/**
 * 1. Szakaszfelező merőleges definíciója és ponthalmaz-tulajdonsága (PA = PB).
 */
export function PerpBisectorDefinitionFigure({
  showPointP = true,
  showDistances = true,
  showRightAngle = true,
  showEqualTicks = true,
  leftHalfLabel,
  rightHalfLabel,
  paLabel = 'PA',
  pbLabel = 'PB',
  showOffLinePointQ = false,
  offLineSide = 'B',
  title = 'A szakaszfelező merőleges (f) és pontjának tulajdonsága',
  footer,
  ariaLabel = 'AB szakasz és felezőmerőlegese P ponttal, PA = PB távolságokkal',
  maxWidth = 440,
}: {
  showPointP?: boolean;
  showDistances?: boolean;
  showRightAngle?: boolean;
  showEqualTicks?: boolean;
  leftHalfLabel?: string;
  rightHalfLabel?: string;
  paLabel?: string;
  pbLabel?: string;
  showOffLinePointQ?: boolean;
  offLineSide?: 'A' | 'B';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 250;
  const ax = 82;
  const bx = 358;
  const yAB = 178;
  const fx = (ax + bx) / 2;
  const px = fx;
  const py = 74;
  const qx = offLineSide === 'A' ? 135 : 305;
  const qy = 92;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* f felezőmerőleges (nyílmentes egyenes) */}
      <line x1={fx} y1={42} x2={fx} y2={212} stroke={ROSE} strokeWidth={2.3} />
      <text x={fx + 10} y={54} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        f
      </text>

      {/* AB szakasz */}
      <line x1={ax} y1={yAB} x2={bx} y2={yAB} stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      {showEqualTicks && (
        <>
          <TickMarks x1={ax} y1={yAB} x2={fx} y2={yAB} count={1} color={INDIGO} />
          <TickMarks x1={fx} y1={yAB} x2={bx} y2={yAB} count={1} color={INDIGO} />
        </>
      )}

      {showRightAngle && (
        <RightAngleMark vx={fx} vy={yAB} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
      )}

      {showPointP && (
        <>
          <line x1={px} y1={py} x2={ax} y2={yAB} stroke={PURPLE} strokeWidth={1.9} strokeDasharray="5 4" />
          <line x1={px} y1={py} x2={bx} y2={yAB} stroke={PURPLE} strokeWidth={1.9} strokeDasharray="5 4" />
          {showEqualTicks && (
            <>
              <TickMarks x1={px} y1={py} x2={ax} y2={yAB} count={2} color={PURPLE} />
              <TickMarks x1={px} y1={py} x2={bx} y2={yAB} count={2} color={PURPLE} />
            </>
          )}
          {showDistances && (
            <>
              <text x={(px + ax) / 2 - 14} y={(py + yAB) / 2 - 4} textAnchor="end" fontSize={12} fontWeight={700} fill={PURPLE}>
                {paLabel}
              </text>
              <text x={(px + bx) / 2 + 14} y={(py + yAB) / 2 - 4} textAnchor="start" fontSize={12} fontWeight={700} fill={PURPLE}>
                {pbLabel}
              </text>
            </>
          )}
          <circle cx={px} cy={py} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
          <text x={px - 10} y={py - 8} textAnchor="end" fontSize={13.5} fontWeight={700} fill={ROSE}>
            P
          </text>
        </>
      )}

      {showOffLinePointQ && (
        <>
          <line x1={qx} y1={qy} x2={ax} y2={yAB} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3 4" />
          <line x1={qx} y1={qy} x2={bx} y2={yAB} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3 4" />
          <circle cx={qx} cy={qy} r={4.2} fill={AMBER} stroke="#ffffff" strokeWidth={1} />
          <text
            x={offLineSide === 'A' ? qx - 10 : qx + 8}
            y={qy - 6}
            textAnchor={offLineSide === 'A' ? 'end' : 'start'}
            fontSize={13}
            fontWeight={700}
            fill={AMBER}
          >
            Q
          </text>
        </>
      )}

      {leftHalfLabel && (
        <text x={(ax + fx) / 2} y={yAB + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {leftHalfLabel}
        </text>
      )}
      {rightHalfLabel && (
        <text x={(fx + bx) / 2} y={yAB + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {rightHalfLabel}
        </text>
      )}

      {/* A, F, B pontok */}
      <circle cx={ax} cy={yAB} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={ax - 8} y={yAB + 18} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={fx} cy={yAB} r={3.8} fill={EMERALD} />
      <text x={fx + 10} y={yAB + 17} fontSize={12.5} fontWeight={700} fill={EMERALD}>
        F
      </text>
      <circle cx={bx} cy={yAB} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={bx + 8} y={yAB + 18} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        B
      </text>

      <text x={18} y={236} fontSize={11} fill={MUTED}>
        {footer ?? 'f ⊥ AB, AF = FB, és f minden P pontjára igaz, hogy PA = PB.'}
      </text>
    </svg>
  );
}

/**
 * 2. A szakaszfelező merőleges szerkesztése körzővel és vonalzóval.
 */
export function PerpBisectorConstructionFigure({
  showBisectorLine = true,
  showRightAngle = true,
  radiusLabel = 'r > AB / 2',
  title = 'Szerkesztés körzővel és vonalzóval',
  footer,
  ariaLabel = 'Szakaszfelező merőleges szerkesztése két egyenlő sugarú körívvel',
  maxWidth = 440,
}: {
  showBisectorLine?: boolean;
  showRightAngle?: boolean;
  radiusLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 284;
  const ax = 128;
  const bx = 312;
  const yAB = 140;
  const fx = (ax + bx) / 2; // 220
  const r = 134; // > 92
  const half = (bx - ax) / 2; // 92
  const dy = Math.sqrt(r * r - half * half); // ~97.45
  const m1y = yAB - dy;
  const m2y = yAB + dy;

  // Körív-részletek A és B középponttal (M1 és M2 környékén átnyúlva)
  const arcA1x = ax + r * Math.cos((-66 * Math.PI) / 180);
  const arcA1y = yAB + r * Math.sin((-66 * Math.PI) / 180);
  const arcA2x = ax + r * Math.cos((66 * Math.PI) / 180);
  const arcA2y = yAB + r * Math.sin((66 * Math.PI) / 180);

  const arcB1x = bx + r * Math.cos((-114 * Math.PI) / 180);
  const arcB1y = yAB + r * Math.sin((-114 * Math.PI) / 180);
  const arcB2x = bx + r * Math.cos((114 * Math.PI) / 180);
  const arcB2y = yAB + r * Math.sin((114 * Math.PI) / 180);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Körívek A és B középpontból (ugyanazzal az r sugárral) */}
      <path
        d={`M ${arcA1x.toFixed(1)} ${arcA1y.toFixed(1)} A ${r} ${r} 0 0 1 ${arcA2x.toFixed(1)} ${arcA2y.toFixed(1)}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={1.6}
        strokeDasharray="5 3"
      />
      <path
        d={`M ${arcB1x.toFixed(1)} ${arcB1y.toFixed(1)} A ${r} ${r} 0 0 0 ${arcB2x.toFixed(1)} ${arcB2y.toFixed(1)}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={1.6}
        strokeDasharray="5 3"
      />

      {/* Sugár jelzése */}
      <line x1={ax} y1={yAB} x2={fx} y2={m1y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />
      <text x={(ax + fx) / 2 - 22} y={(yAB + m1y) / 2 - 2} fontSize={11} fontWeight={600} fill={MUTED}>
        {radiusLabel}
      </text>

      {/* AB szakasz */}
      <line x1={ax} y1={yAB} x2={bx} y2={yAB} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />

      {/* Felezőmerőleges */}
      {showBisectorLine && (
        <>
          <line x1={fx} y1={32} x2={fx} y2={256} stroke={ROSE} strokeWidth={2.2} />
          <text x={fx + 10} y={44} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
            f
          </text>
          {showRightAngle && (
            <RightAngleMark vx={fx} vy={yAB} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
          )}
          <circle cx={fx} cy={yAB} r={3.5} fill={EMERALD} />
          <text x={fx + 10} y={yAB + 16} fontSize={12} fontWeight={700} fill={EMERALD}>
            F
          </text>
        </>
      )}

      {/* Metszéspontok M1 és M2 */}
      <circle cx={fx} cy={m1y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={fx - 10} y={m1y - 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        M₁
      </text>
      <circle cx={fx} cy={m2y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={fx - 10} y={m2y + 12} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        M₂
      </text>

      {/* A és B végpontok */}
      <circle cx={ax} cy={yAB} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={ax - 12} y={yAB + 5} textAnchor="end" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={bx} cy={yAB} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={bx + 12} y={yAB + 5} textAnchor="start" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        B
      </text>

      <text x={18} y={272} fontSize={11} fill={MUTED}>
        {footer ?? 'A-ból és B-ből azonos (r > AB/2) sugárral kapjuk M₁-et és M₂-t.'}
      </text>
    </svg>
  );
}

interface TriPts {
  A: { x: number; y: number };
  B: { x: number; y: number };
  C: { x: number; y: number };
}

function circumcenterOf(t: TriPts): { kx: number; ky: number; r: number } {
  const { A, B, C } = t;
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  const a2 = A.x * A.x + A.y * A.y;
  const b2 = B.x * B.x + B.y * B.y;
  const c2 = C.x * C.x + C.y * C.y;
  const kx = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d;
  const ky = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d;
  const r = Math.hypot(A.x - kx, A.y - ky);
  return { kx, ky, r };
}

function midpoint(p1: { x: number; y: number }, p2: { x: number; y: number }) {
  return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
}

function BisectorLineToK({
  p1,
  p2,
  kx,
  ky,
  color = ROSE,
  showRightAngle = true,
  markSize = 10,
}: {
  p1: { x: number; y: number };
  p2: { x: number; y: number };
  kx: number;
  ky: number;
  color?: string;
  showRightAngle?: boolean;
  markSize?: number;
}) {
  const m = midpoint(p1, p2);
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  // Unit tangent along side
  const tx = dx / len;
  const ty = dy / len;
  // Normal from M toward K (or perpendicular)
  let nx = kx - m.x;
  let ny = ky - m.y;
  const nLen = Math.hypot(nx, ny);
  if (nLen < 1e-3) {
    nx = -ty;
    ny = tx;
  } else {
    nx /= nLen;
    ny /= nLen;
  }
  const ex1 = m.x - 16 * nx;
  const ey1 = m.y - 16 * ny;
  const ex2 = kx + 18 * nx;
  const ey2 = ky + 18 * ny;

  return (
    <g>
      <line x1={ex1} y1={ey1} x2={ex2} y2={ey2} stroke={color} strokeWidth={1.6} strokeDasharray="5 3" />
      <circle cx={m.x} cy={m.y} r={2.8} fill={color} />
      {showRightAngle && (
        <RightAngleMark vx={m.x} vy={m.y} ux={tx} uy={ty} wx={nx} wy={ny} r={markSize} color={EMERALD} />
      )}
    </g>
  );
}

/**
 * 3. A három oldalfelező merőleges metszéspontja (K) és a köré írt kör:
 *    hegyesszögű, derékszögű és tompaszögű háromszögben.
 */
export function CircumcenterByTriangleTypeFigure({
  variant = 'all',
  showCircle = true,
  showRadii = false,
  showRightAngles = true,
  hideTypeLabels = false,
  title,
  footer,
  ariaLabel = 'A köré írt kör középpontjának helye hegyesszögű, derékszögű és tompaszögű háromszögben',
  maxWidth,
}: {
  variant?: 'all' | 'acute' | 'right' | 'obtuse';
  showCircle?: boolean;
  showRadii?: boolean;
  showRightAngles?: boolean;
  hideTypeLabels?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  if (variant === 'all') {
    const W = 540;
    const H = 225;

    const acute: TriPts = { A: { x: 34, y: 150 }, B: { x: 146, y: 150 }, C: { x: 102, y: 58 } };
    const right: TriPts = { A: { x: 212, y: 148 }, B: { x: 328, y: 148 }, C: { x: 212, y: 74 } };
    const obtuse: TriPts = { A: { x: 392, y: 112 }, B: { x: 506, y: 112 }, C: { x: 444, y: 80 } };

    const panels: { label: string; sub: string; tri: TriPts; tone: string }[] = [
      { label: 'Hegyesszögű', sub: 'K belül van', tri: acute, tone: INDIGO },
      { label: 'Derékszögű', sub: 'K az átfogó felezőpontja', tri: right, tone: EMERALD },
      { label: 'Tompaszögű', sub: 'K kívül van', tri: obtuse, tone: PURPLE },
    ];

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth: maxWidth ?? 540 }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={23} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Hol van a köré írt kör középpontja (K)?'}
        </text>

        <line x1={180} y1={34} x2={180} y2={208} stroke="#e2e8f0" strokeWidth={1.2} />
        <line x1={360} y1={34} x2={360} y2={208} stroke="#e2e8f0" strokeWidth={1.2} />

        {panels.map((p, idx) => {
          const { kx, ky, r } = circumcenterOf(p.tri);
          const { A, B, C } = p.tri;
          return (
            <g key={p.label}>
              <text x={90 + idx * 180} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={p.tone}>
                {hideTypeLabels ? `${idx + 1}. ábra` : p.label}
              </text>
              {showCircle && (
                <circle cx={kx} cy={ky} r={r} fill="none" stroke="rgba(124, 58, 237, 0.35)" strokeWidth={1.5} />
              )}
              <polygon
                points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
                fill="rgba(79, 70, 229, 0.1)"
                stroke={p.tone}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <BisectorLineToK p1={A} p2={B} kx={kx} ky={ky} showRightAngle={showRightAngles && idx === 0} markSize={9} />
              <BisectorLineToK p1={B} p2={C} kx={kx} ky={ky} showRightAngle={false} />
              <BisectorLineToK p1={C} p2={A} kx={kx} ky={ky} showRightAngle={false} />

              {idx === 1 && showRightAngles && (
                <RightAngleMark vx={A.x} vy={A.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
              )}

              <circle cx={kx} cy={ky} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
              <text x={kx + 7} y={ky + 13} fontSize={12} fontWeight={800} fill={ROSE}>
                K
              </text>

              {!hideTypeLabels && (
                <text x={90 + idx * 180} y={208} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
                  {p.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  const W = 420;
  const H = 252;
  const tri: TriPts =
    variant === 'acute'
      ? { A: { x: 100, y: 192 }, B: { x: 318, y: 192 }, C: { x: 238, y: 62 } }
      : variant === 'right'
        ? { A: { x: 112, y: 186 }, B: { x: 308, y: 186 }, C: { x: 112, y: 74 } }
        : { A: { x: 116, y: 120 }, B: { x: 304, y: 120 }, C: { x: 194, y: 76 } };

  const { kx, ky, r } = circumcenterOf(tri);
  const { A, B, C } = tri;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth: maxWidth ?? 420 }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'A három oldalfelező merőleges metszéspontja (K)'}
      </text>

      {showCircle && (
        <circle cx={kx} cy={ky} r={r} fill="none" stroke={PURPLE} strokeWidth={1.7} strokeDasharray="4 3" />
      )}

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.1)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {showRadii && (
        <>
          <line x1={kx} y1={ky} x2={A.x} y2={A.y} stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 3" />
          <line x1={kx} y1={ky} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 3" />
          <line x1={kx} y1={ky} x2={C.x} y2={C.y} stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 3" />
        </>
      )}

      <BisectorLineToK p1={A} p2={B} kx={kx} ky={ky} showRightAngle={showRightAngles} markSize={11} />
      <BisectorLineToK p1={B} p2={C} kx={kx} ky={ky} showRightAngle={showRightAngles} markSize={11} />
      <BisectorLineToK p1={C} p2={A} kx={kx} ky={ky} showRightAngle={showRightAngles} markSize={11} />

      {variant === 'right' && showRightAngles && (
        <RightAngleMark vx={A.x} vy={A.y} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
      )}

      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={B.x + 10} y={B.y + 15} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={C.x + 8} y={C.y - 8} fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <circle cx={kx} cy={ky} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={kx + 9} y={ky + 14} fontSize={13} fontWeight={800} fill={ROSE}>
        K
      </text>

      {footer && (
        <text x={18} y={240} fontSize={11} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

/**
 * 4. Köré írt kör középpontjával kapcsolatos szögszámítás / egyenlő szárú rész-háromszögek.
 */
export function CircumcenterAngleRadiusFigure({
  givenAngle = '35°',
  askedAngle = '?',
  mode = 'isosceles-radii',
  hypotenuseLabel = '14 cm',
  radiusLabel = '?',
  title = 'Köré írt kör: egyenlő sugarak (KA = KB = KC = R)',
  footer,
  ariaLabel = 'Háromszög köré írt körének sugaraival alkotott egyenlő szárú háromszögek',
  maxWidth = 420,
}: {
  givenAngle?: string;
  askedAngle?: string;
  mode?: 'isosceles-radii' | 'right-triangle-hypotenuse';
  hypotenuseLabel?: string;
  radiusLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 248;

  if (mode === 'right-triangle-hypotenuse') {
    const cx = 210;
    const cy = 166;
    const r = 110;
    const A = { x: cx - r, y: cy };
    const B = { x: cx + r, y: cy };
    const C = { x: cx - 44, y: cy - Math.sqrt(r * r - 44 * 44) };

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(124, 58, 237, 0.35)" strokeWidth={1.6} strokeDasharray="4 3" />

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(79, 70, 229, 0.1)"
          stroke={INDIGO}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        <RightAngleMark
          vx={C.x}
          vy={C.y}
          ux={A.x - C.x}
          uy={A.y - C.y}
          wx={B.x - C.x}
          wy={B.y - C.y}
          r={13}
          color={EMERALD}
        />

        <line x1={cx} y1={cy} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
        <TickMarks x1={A.x} y1={A.y} x2={cx} y2={cy} count={1} color={ROSE} />
        <TickMarks x1={cx} y1={cy} x2={B.x} y2={B.y} count={1} color={ROSE} />
        <TickMarks x1={cx} y1={cy} x2={C.x} y2={C.y} count={1} color={ROSE} />

        <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
        <text x={B.x + 10} y={B.y + 15} fontSize={13} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
        <text x={C.x - 6} y={C.y - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          C
        </text>
        <circle cx={cx} cy={cy} r={4.3} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
        <text x={cx} y={cy + 17} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
          K
        </text>

        <text x={cx + 68} y={cy + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          AB = {hypotenuseLabel}
        </text>
        <text x={(cx + C.x) / 2 + 12} y={(cy + C.y) / 2 - 4} fontSize={12} fontWeight={700} fill={ROSE}>
          R = {radiusLabel}
        </text>

        <text x={18} y={236} fontSize={11} fill={MUTED}>
          {footer ?? 'Derékszögű háromszögben K felezi AB-t, így R = AB / 2.'}
        </text>
      </svg>
    );
  }

  // isosceles-radii: hegyesszögű ABC, K középpont, KA, KB, KC sugarak
  const kx = 210;
  const ky = 134;
  const r = 82;
  const A = { x: kx + r * Math.cos((150 * Math.PI) / 180), y: ky + r * Math.sin((150 * Math.PI) / 180) };
  const B = { x: kx + r * Math.cos((30 * Math.PI) / 180), y: ky + r * Math.sin((30 * Math.PI) / 180) };
  const C = { x: kx + r * Math.cos((-72 * Math.PI) / 180), y: ky + r * Math.sin((-72 * Math.PI) / 180) };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <circle cx={kx} cy={ky} r={r} fill="none" stroke="rgba(124, 58, 237, 0.35)" strokeWidth={1.6} />

      <polygon
        points={`${A.x.toFixed(1)},${A.y.toFixed(1)} ${B.x.toFixed(1)},${B.y.toFixed(1)} ${C.x.toFixed(1)},${C.y.toFixed(1)}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      <line x1={kx} y1={ky} x2={A.x} y2={A.y} stroke={ROSE} strokeWidth={1.9} strokeDasharray="4 3" />
      <line x1={kx} y1={ky} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={1.9} strokeDasharray="4 3" />
      <line x1={kx} y1={ky} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={1.9} strokeDasharray="4 3" />

      <TickMarks x1={kx} y1={ky} x2={A.x} y2={A.y} count={1} color={ROSE} />
      <TickMarks x1={kx} y1={ky} x2={B.x} y2={B.y} count={1} color={ROSE} />
      <TickMarks x1={kx} y1={ky} x2={C.x} y2={C.y} count={1} color={ROSE} />

      <AngleArc
        vx={A.x}
        vy={A.y}
        ux={B.x - A.x}
        uy={B.y - A.y}
        wx={kx - A.x}
        wy={ky - A.y}
        r={24}
        color={AMBER}
      />
      <text x={A.x + 34} y={A.y - 6} fontSize={11.5} fontWeight={700} fill={AMBER}>
        {givenAngle}
      </text>

      <AngleArc
        vx={kx}
        vy={ky}
        ux={A.x - kx}
        uy={A.y - ky}
        wx={B.x - kx}
        wy={B.y - ky}
        r={20}
        color={PURPLE}
        fill="rgba(124, 58, 237, 0.14)"
      />
      <text x={kx} y={ky + 32} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {askedAngle}
      </text>

      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 8} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 8} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
      <text x={C.x + 6} y={C.y - 10} fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={kx} cy={ky} r={4.3} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={kx - 10} y={ky - 8} textAnchor="end" fontSize={13} fontWeight={800} fill={ROSE}>
        K
      </text>

      <text x={18} y={236} fontSize={11} fill={MUTED}>
        {footer ?? 'Mivel KA = KB = R, a KAB háromszög egyenlő szárú.'}
      </text>
    </svg>
  );
}

/**
 * 5. Kvízábra: több merőleges vagy felező egyenes közül melyik az AB szakasz felezőmerőlegese?
 */
export function BisectorCandidateLinesFigure({
  title = 'Melyik egyenes az AB szakasz felezőmerőlegese?',
  ariaLabel = 'AB szakasz több egyenessel (e, f, g, h) jelölve',
  maxWidth = 420,
}: {
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 220;
  const ax = 80;
  const bx = 340;
  const yAB = 128;
  const fx = (ax + bx) / 2; // 210

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* e: merőleges A-nál (nem felez) */}
      <line x1={124} y1={42} x2={124} y2={196} stroke={AMBER} strokeWidth={1.8} />
      <text x={124} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fontStyle="italic" fill={AMBER}>
        e
      </text>

      {/* f: áthalad F-en, de ferde (nem merőleges) */}
      <line x1={fx - 46} y1={196} x2={fx + 46} y2={42} stroke={PURPLE} strokeWidth={1.8} />
      <text x={fx + 52} y={46} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={PURPLE}>
        f
      </text>

      {/* g: valódi felezőmerőleges (F-nél merőleges, de nem rajzolunk rá derékszög-jelet, hogy ne árulja el) */}
      <line x1={fx} y1={42} x2={fx} y2={196} stroke={EMERALD} strokeWidth={2} />
      <text x={fx + 8} y={42} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={EMERALD}>
        g
      </text>

      {/* h: B-hez közelebbi merőleges */}
      <line x1={290} y1={42} x2={290} y2={196} stroke={ROSE} strokeWidth={1.8} />
      <text x={290} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        h
      </text>

      {/* AB szakasz */}
      <line x1={ax} y1={yAB} x2={bx} y2={yAB} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={ax} cy={yAB} r={4} fill={INDIGO} />
      <text x={ax - 10} y={yAB + 16} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={fx} cy={yAB} r={3.5} fill={SLATE} />
      <text x={fx - 12} y={yAB + 16} fontSize={12} fontWeight={700} fill={SLATE}>
        F
      </text>
      <circle cx={bx} cy={yAB} r={4} fill={INDIGO} />
      <text x={bx + 10} y={yAB + 16} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>

      <text x={18} y={210} fontSize={11} fill={MUTED}>
        Az F pont pontosan felezi az AB szakaszt (AF = FB).
      </text>
    </svg>
  );
}

/**
 * 6. Félsíkokra bontás: melyik végponthoz van közelebb egy pont? (QA < QB, PA = PB, RB < RA).
 */
export function PerpBisectorHalfPlanesFigure({
  title = 'A felezőmerőleges két félsíkra bontja a síkot',
  footer = 'Bal félsík: QA < QB (A-hoz közelebb). Az f egyenesen: PA = PB. Jobb félsík: RB < RA.',
  ariaLabel = 'AB szakasz felezőmerőlegese két félsíkra bontja a síkot Q, P és R pontokkal',
  maxWidth = 440,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 252;
  const ax = 90;
  const bx = 350;
  const yAB = 174;
  const fx = (ax + bx) / 2; // 220
  const Q = { x: 130, y: 92 };
  const P = { x: fx, y: 82 };
  const R = { x: 316, y: 98 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal és jobb félsík színezése */}
      <rect x={18} y={38} width={fx - 18} height={178} fill="rgba(79, 70, 229, 0.06)" stroke="none" />
      <rect x={fx} y={38} width={422 - fx} height={178} fill="rgba(217, 119, 6, 0.07)" stroke="none" />

      <text x={118} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        A-hoz közelebbi félsík
      </text>
      <text x={322} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        B-hez közelebbi félsík
      </text>

      {/* f felezőmerőleges */}
      <line x1={fx} y1={38} x2={fx} y2={216} stroke={ROSE} strokeWidth={2.2} />
      <text x={fx + 8} y={52} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
        f
      </text>

      {/* AB szakasz */}
      <line x1={ax} y1={yAB} x2={bx} y2={yAB} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
      <TickMarks x1={ax} y1={yAB} x2={fx} y2={yAB} count={1} color={INDIGO} />
      <TickMarks x1={fx} y1={yAB} x2={bx} y2={yAB} count={1} color={INDIGO} />
      <RightAngleMark vx={fx} vy={yAB} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />

      {/* Q (bal félsík) */}
      <line x1={Q.x} y1={Q.y} x2={ax} y2={yAB} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={Q.x} y1={Q.y} x2={bx} y2={yAB} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 4" />
      <circle cx={Q.x} cy={Q.y} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={Q.x - 10} y={Q.y - 6} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        Q
      </text>

      {/* P (az f egyenesen) */}
      <line x1={P.x} y1={P.y} x2={ax} y2={yAB} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <line x1={P.x} y1={P.y} x2={bx} y2={yAB} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <circle cx={P.x} cy={P.y} r={4.4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={P.x + 10} y={P.y - 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
        P
      </text>

      {/* R (jobb félsík) */}
      <line x1={R.x} y1={R.y} x2={bx} y2={yAB} stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={R.x} y1={R.y} x2={ax} y2={yAB} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 4" />
      <circle cx={R.x} cy={R.y} r={4.2} fill={AMBER} stroke="#ffffff" strokeWidth={1} />
      <text x={R.x + 10} y={R.y - 6} fontSize={12.5} fontWeight={700} fill={AMBER}>
        R
      </text>

      {/* A, F, B pontok */}
      <circle cx={ax} cy={yAB} r={4} fill={INDIGO} />
      <text x={ax - 10} y={yAB + 16} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={fx} cy={yAB} r={3.5} fill={EMERALD} />
      <text x={fx + 9} y={yAB + 16} fontSize={12} fontWeight={700} fill={EMERALD}>
        F
      </text>
      <circle cx={bx} cy={yAB} r={4} fill={INDIGO} />
      <text x={bx + 10} y={yAB + 16} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>

      <text x={18} y={238} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 7. Háromszög egyik oldalának felezőmerőlegese metszi a másik oldalt: EA = EC egyenlő szárú rész-háromszög.
 */
export function PerpBisectorTriangleSideFigure({
  angleCLabel = '40°',
  eaLabel = 'EA',
  ecLabel = 'EC',
  title = 'Oldalfelező merőleges a háromszögben: egyenlő szárú rész-háromszög',
  footer = 'E rajta van AC felezőmerőlegesén, ezért EA = EC (az AEC háromszög egyenlő szárú).',
  ariaLabel = 'ABC háromszög az AC oldal felezőmerőlegesével, amely E pontban metszi BC-t',
  maxWidth = 440,
}: {
  angleCLabel?: string;
  eaLabel?: string;
  ecLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 256;
  const A = { x: 96, y: 198 };
  const B = { x: 210, y: 198 };
  const C = { x: 354, y: 62 };

  const F = midpoint(A, C);
  const acx = C.x - A.x;
  const acy = C.y - A.y;
  const acLen = Math.hypot(acx, acy);
  // Egységnormális BC felé (jobbra-lefelé)
  const nx = -acy / acLen;
  const ny = acx / acLen;

  // F + s*n metszi C + t*(B - C) egyenest
  const bcx = B.x - C.x;
  const bcy = B.y - C.y;
  const det = nx * (-bcy) - ny * (-bcx);
  const rhsX = C.x - F.x;
  const rhsY = C.y - F.y;
  const s = (rhsX * (-bcy) - rhsY * (-bcx)) / det;
  const E = { x: F.x + s * nx, y: F.y + s * ny };

  const lineStart = { x: F.x - 28 * nx, y: F.y - 28 * ny };
  const lineEnd = { x: E.x + 24 * nx, y: E.y + 24 * ny };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* ABC háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* AC felezőmerőlegese (f) */}
      <line x1={lineStart.x} y1={lineStart.y} x2={lineEnd.x} y2={lineEnd.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <text x={lineEnd.x + 6} y={lineEnd.y + 4} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        f
      </text>

      <RightAngleMark vx={F.x} vy={F.y} ux={acx} uy={acy} wx={nx} wy={ny} r={11} color={EMERALD} />
      <TickMarks x1={A.x} y1={A.y} x2={F.x} y2={F.y} count={1} color={INDIGO} />
      <TickMarks x1={F.x} y1={F.y} x2={C.x} y2={C.y} count={1} color={INDIGO} />

      {/* EA szakasz (egyenlő EC-vel) */}
      <line x1={E.x} y1={E.y} x2={A.x} y2={A.y} stroke={PURPLE} strokeWidth={2.1} />
      <TickMarks x1={E.x} y1={E.y} x2={A.x} y2={A.y} count={2} color={PURPLE} />
      <TickMarks x1={E.x} y1={E.y} x2={C.x} y2={C.y} count={2} color={PURPLE} />

      {/* Alapszögek C-nél és A-nál (AEC egyenlő szárú) */}
      <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={E.x - C.x} wy={E.y - C.y} r={28} color={AMBER} />
      <AngleArc vx={A.x} vy={A.y} ux={E.x - A.x} uy={E.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={28} color={AMBER} />
      <text x={C.x - 42} y={C.y + 28} textAnchor="end" fontSize={11.5} fontWeight={700} fill={AMBER}>
        {angleCLabel}
      </text>

      <text x={(E.x + A.x) / 2 - 4} y={(E.y + A.y) / 2 + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {eaLabel}
      </text>
      <text x={(E.x + C.x) / 2 + 14} y={(E.y + C.y) / 2 + 8} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {ecLabel}
      </text>

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={F.x} cy={F.y} r={3.5} fill={EMERALD} />
      <text x={F.x - 12} y={F.y - 4} textAnchor="end" fontSize={12} fontWeight={700} fill={EMERALD}>
        F
      </text>
      <circle cx={E.x} cy={E.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={E.x + 12} y={E.y - 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
        E
      </text>

      <text x={18} y={242} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 8. Szöveges / szerkesztési feladatok:
 *    - mode="road-meeting" (6. o.): egy adott egyenes (út) pontja, amely egyenlő távol van A-tól és B-től.
 *    - mode="three-points" (8. o.): három nem egy egyenesen fekvő ponton átmenő kör szerkesztése.
 */
export function ThreePointsCircleConstructionFigure({
  mode = 'three-points',
  title,
  footer,
  ariaLabel = 'Egyenlő távolságra lévő pont szerkesztése szakaszfelező merőlegessel',
  maxWidth = 440,
}: {
  mode?: 'road-meeting' | 'three-points';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 260;

  if (mode === 'road-meeting') {
    const roadY = 192;
    const A = { x: 122, y: 78 };
    const B = { x: 314, y: 126 };
    const F = midpoint(A, B);
    const abx = B.x - A.x;
    const aby = B.y - A.y;
    // Normális lefelé az út felé: (-aby, abx)
    const nx = -aby;
    const ny = abx;
    const s = (roadY - F.y) / ny;
    const M = { x: F.x + s * nx, y: roadY };
    const nLen = Math.hypot(nx, ny);
    const unx = nx / nLen;
    const uny = ny / nLen;
    const fStart = { x: F.x - 42 * unx, y: F.y - 42 * uny };
    const fEnd = { x: M.x + 26 * unx, y: M.y + 26 * uny };

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Találkozási pont az úton: M egyenlő távol A-tól és B-től'}
        </text>

        {/* Egyenes út (e) */}
        <line x1={38} y1={roadY} x2={402} y2={roadY} stroke={SLATE} strokeWidth={2.6} strokeLinecap="round" />
        <text x={392} y={roadY - 8} textAnchor="end" fontSize={12} fontWeight={700} fontStyle="italic" fill={SLATE}>
          e (út)
        </text>

        {/* AB szakasz */}
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={2} strokeDasharray="4 3" />

        {/* AB felezőmerőlegese */}
        <line x1={fStart.x} y1={fStart.y} x2={fEnd.x} y2={fEnd.y} stroke={ROSE} strokeWidth={2.2} />
        <text x={fStart.x + 8} y={fStart.y + 8} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
          f
        </text>
        <RightAngleMark vx={F.x} vy={F.y} ux={abx} uy={aby} wx={unx} wy={uny} r={11} color={EMERALD} />

        {/* MA és MB távolságok */}
        <line x1={M.x} y1={M.y} x2={A.x} y2={A.y} stroke={PURPLE} strokeWidth={1.9} />
        <line x1={M.x} y1={M.y} x2={B.x} y2={B.y} stroke={PURPLE} strokeWidth={1.9} />
        <TickMarks x1={M.x} y1={M.y} x2={A.x} y2={A.y} count={2} color={PURPLE} />
        <TickMarks x1={M.x} y1={M.y} x2={B.x} y2={B.y} count={2} color={PURPLE} />

        <circle cx={A.x} cy={A.y} r={4.3} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
        <text x={A.x - 10} y={A.y - 6} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={4.3} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
        <text x={B.x + 10} y={B.y - 6} fontSize={13} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <circle cx={F.x} cy={F.y} r={3.5} fill={EMERALD} />
        <text x={F.x + 10} y={F.y - 6} fontSize={12} fontWeight={700} fill={EMERALD}>
          F
        </text>
        <circle cx={M.x} cy={M.y} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
        <text x={M.x - 12} y={M.y + 18} textAnchor="end" fontSize={13} fontWeight={800} fill={ROSE}>
          M
        </text>

        <text x={18} y={246} fontSize={10.8} fill={MUTED}>
          {footer ?? 'Az AB szakasz felezőmerőlegese az M pontban metszi az e utat: itt MA = MB.'}
        </text>
      </svg>
    );
  }

  // three-points mode (8. o.)
  const kx = 220;
  const ky = 142;
  const r = 76;
  const A = { x: kx + r * Math.cos((152 * Math.PI) / 180), y: ky + r * Math.sin((152 * Math.PI) / 180) };
  const B = { x: kx + r * Math.cos((24 * Math.PI) / 180), y: ky + r * Math.sin((24 * Math.PI) / 180) };
  const C = { x: kx + r * Math.cos((-78 * Math.PI) / 180), y: ky + r * Math.sin((-78 * Math.PI) / 180) };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'Három ponton átmenő kör megszerkesztése két felezőmerőlegessel'}
      </text>

      <circle cx={kx} cy={ky} r={r} fill="rgba(124, 58, 237, 0.05)" stroke={PURPLE} strokeWidth={1.9} />

      {/* AB és BC szakaszok */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={2} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={2} />

      {/* Két oldalfelező merőleges elég K megtalálásához! */}
      <BisectorLineToK p1={A} p2={B} kx={kx} ky={ky} color={ROSE} showRightAngle markSize={10} />
      <BisectorLineToK p1={B} p2={C} kx={kx} ky={ky} color={ROSE} showRightAngle markSize={10} />

      {/* Sugarak */}
      <line x1={kx} y1={ky} x2={A.x} y2={A.y} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={kx} y1={ky} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={kx} y1={ky} x2={C.x} y2={C.y} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" />

      <circle cx={A.x} cy={A.y} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={A.x - 10} y={A.y + 10} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={B.x + 10} y={B.y + 10} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={C.x + 6} y={C.y - 10} fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <circle cx={kx} cy={ky} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={kx - 10} y={ky - 8} textAnchor="end" fontSize={13} fontWeight={800} fill={ROSE}>
        K
      </text>

      <text x={18} y={246} fontSize={10.8} fill={MUTED}>
        {footer ?? 'Két szakaszfelező merőleges metszéspontja (K) egyenlő távol van A-tól, B-től és C-től.'}
      </text>
    </svg>
  );
}

/**
 * 9. Tompaszögű háromszög külső K középpontja és sugarakkal alkotott egyenlő szárú háromszögek.
 */
export function CircumcenterObtuseAngleFigure({
  gammaLabel = '115°',
  akbLabel = '130°',
  title = 'Tompaszögű háromszög: a K középpont a háromszögön kívül esik',
  footer = 'K az AB oldal C-vel átellenes oldalán van; KA = KB = KC = R.',
  ariaLabel = 'Tompaszögű ABC háromszög külső K köré írt kör középpontjával és sugaraival',
  maxWidth = 440,
}: {
  gammaLabel?: string;
  akbLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 258;
  const kx = 220;
  const ky = 152;
  const r = 74;
  const A = { x: kx + r * Math.cos((-155 * Math.PI) / 180), y: ky + r * Math.sin((-155 * Math.PI) / 180) };
  const B = { x: kx + r * Math.cos((-25 * Math.PI) / 180), y: ky + r * Math.sin((-25 * Math.PI) / 180) };
  const C = { x: kx + r * Math.cos((-102 * Math.PI) / 180), y: ky + r * Math.sin((-102 * Math.PI) / 180) };
  const F = midpoint(A, B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <circle cx={kx} cy={ky} r={r} fill="none" stroke="rgba(124, 58, 237, 0.35)" strokeWidth={1.7} strokeDasharray="4 3" />

      <polygon
        points={`${A.x.toFixed(1)},${A.y.toFixed(1)} ${B.x.toFixed(1)},${B.y.toFixed(1)} ${C.x.toFixed(1)},${C.y.toFixed(1)}`}
        fill="rgba(79, 70, 229, 0.1)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* AB felezőmerőlegese K-n át */}
      <line x1={F.x} y1={F.y - 16} x2={kx} y2={ky + 20} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4 3" />
      <RightAngleMark vx={F.x} vy={F.y} ux={1} uy={0} wx={0} wy={1} r={10} color={EMERALD} />

      {/* Sugarak KA, KB, KC */}
      <line x1={kx} y1={ky} x2={A.x} y2={A.y} stroke={ROSE} strokeWidth={1.9} />
      <line x1={kx} y1={ky} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={1.9} />
      <line x1={kx} y1={ky} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <TickMarks x1={kx} y1={ky} x2={A.x} y2={A.y} count={1} color={ROSE} />
      <TickMarks x1={kx} y1={ky} x2={B.x} y2={B.y} count={1} color={ROSE} />

      <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={18} color={AMBER} />
      <text x={C.x + 2} y={C.y + 30} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        {gammaLabel}
      </text>

      <AngleArc
        vx={kx}
        vy={ky}
        ux={B.x - kx}
        uy={B.y - ky}
        wx={A.x - kx}
        wy={A.y - ky}
        r={20}
        color={PURPLE}
        fill="rgba(124, 58, 237, 0.14)"
      />
      <text x={kx + 28} y={ky + 20} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {akbLabel}
      </text>

      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 6} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 6} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
      <text x={C.x - 8} y={C.y - 8} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={kx} cy={ky} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={kx - 12} y={ky + 16} textAnchor="end" fontSize={13} fontWeight={800} fill={ROSE}>
        K
      </text>

      <text x={18} y={244} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}
