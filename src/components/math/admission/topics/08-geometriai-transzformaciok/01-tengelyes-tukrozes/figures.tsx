import type { ReactNode } from 'react';

/** 8.1 Tengelyes tükrözés, tengelyes szimmetria – egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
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

/** Kis szögiív két vektor között (SVG koordinátarendszerben). */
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
 * 1. A tengelyes tükrözés alapelve: tükörtengely (t), eredeti alakzat (ABC) és tükörkép (A'B'C'),
 * merőleges összekötő szakaszok magyar derékszög-jelöléssel és egyenlő távolságokkal.
 */
export function AxialReflectionPrincipleFigure({
  mode = 'triangle',
  hideImage = false,
  hideRightAngleMark = false,
  showDistances = true,
  distanceLeftLabel = 'd',
  distanceRightLabel = 'd',
  showFixedPoint = false,
  title = 'Tengelyes tükrözés a t tengelyre',
  footer,
  ariaLabel = 'Tengelyes tükrözés ábrája t tükörtengellyel és merőleges összekötő szakaszokkal',
  maxWidth = 450,
}: {
  mode?: 'triangle' | 'point';
  hideImage?: boolean;
  hideRightAngleMark?: boolean;
  showDistances?: boolean;
  distanceLeftLabel?: string;
  distanceRightLabel?: string;
  showFixedPoint?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = mode === 'point' ? 196 : 242;
  const axisX = 220;

  if (mode === 'point') {
    const py = 104;
    const px = 112;
    const ppx = 2 * axisX - px;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        <line
          data-mirror-axis="true"
          x1={axisX}
          y1={36}
          x2={axisX}
          y2={176}
          stroke={ROSE}
          strokeWidth={2.4}
          strokeDasharray="7 4"
        />
        <text x={axisX + 10} y={48} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
          t
        </text>

        <line
          x1={px}
          y1={py}
          x2={hideImage ? axisX : ppx}
          y2={py}
          stroke={EMERALD}
          strokeWidth={2}
          strokeDasharray="5 4"
        />
        {!hideRightAngleMark && (
          <RightAngleMark vx={axisX} vy={py} ux={-1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
        )}

        <circle cx={px} cy={py} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
        <text x={px} y={py - 12} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
          P
        </text>

        <circle cx={axisX} cy={py} r={3.6} fill={EMERALD} />
        <text x={axisX + 12} y={py + 16} fontSize={12.5} fontWeight={700} fill={EMERALD}>
          T
        </text>

        {!hideImage && (
          <>
            <circle cx={ppx} cy={py} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1} />
            <text x={ppx} y={py - 12} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PURPLE}>
              P&apos;
            </text>
          </>
        )}

        {showDistances && (
          <>
            <text x={(px + axisX) / 2} y={py + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
              {distanceLeftLabel}
            </text>
            {!hideImage && (
              <text x={(axisX + ppx) / 2} y={py + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
                {distanceRightLabel}
              </text>
            )}
          </>
        )}

        {showFixedPoint && (
          <>
            <circle cx={axisX} cy={146} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
            <text x={axisX - 12} y={150} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
              F = F&apos;
            </text>
          </>
        )}

        <text x={20} y={184} fontSize={11} fill={MUTED}>
          {footer ??
            (hideImage
              ? 'Merőleges a t tengelyre, és egyenlő távolságra van a túloldalon.'
              : "PP' ⊥ t, és PT = TP' (a t tengely felezi a PP' szakaszt).")}
        </text>
      </svg>
    );
  }

  const A = { x: 84, y: 68 };
  const B = { x: 164, y: 112 };
  const C = { x: 112, y: 184 };
  const Ap = { x: 2 * axisX - A.x, y: A.y };
  const Bp = { x: 2 * axisX - B.x, y: B.y };
  const Cp = { x: 2 * axisX - C.x, y: C.y };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Tükörtengely */}
      <line
        data-mirror-axis="true"
        x1={axisX}
        y1={36}
        x2={axisX}
        y2={208}
        stroke={ROSE}
        strokeWidth={2.4}
        strokeDasharray="7 4"
      />
      <text x={axisX + 10} y={48} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        t
      </text>

      {/* Összekötő merőleges szakaszok */}
      <line x1={A.x} y1={A.y} x2={hideImage ? axisX : Ap.x} y2={A.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 4" />
      <line x1={B.x} y1={B.y} x2={hideImage ? axisX : Bp.x} y2={B.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 4" />
      <line x1={C.x} y1={C.y} x2={hideImage ? axisX : Cp.x} y2={C.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 4" />

      <RightAngleMark vx={axisX} vy={A.y} ux={-1} uy={0} wx={0} wy={1} r={11} color={EMERALD} />
      <RightAngleMark vx={axisX} vy={C.y} ux={-1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      {/* Eredeti háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.14)"
        stroke={INDIGO}
        strokeWidth={2.4}
      />
      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 10} y={A.y - 6} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 8} y={B.y - 8} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x - 10} y={C.y + 12} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>

      {/* Tükörkép háromszög */}
      {!hideImage && (
        <g>
          <polygon
            points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`}
            fill="rgba(124, 58, 237, 0.14)"
            stroke={PURPLE}
            strokeWidth={2.4}
          />
          <circle cx={Ap.x} cy={Ap.y} r={3.8} fill={PURPLE} />
          <text x={Ap.x + 10} y={Ap.y - 6} fontSize={13} fontWeight={700} fill={PURPLE}>
            A&apos;
          </text>
          <circle cx={Bp.x} cy={Bp.y} r={3.8} fill={PURPLE} />
          <text x={Bp.x - 10} y={Bp.y - 8} textAnchor="end" fontSize={13} fontWeight={700} fill={PURPLE}>
            B&apos;
          </text>
          <circle cx={Cp.x} cy={Cp.y} r={3.8} fill={PURPLE} />
          <text x={Cp.x + 10} y={Cp.y + 12} fontSize={13} fontWeight={700} fill={PURPLE}>
            C&apos;
          </text>
        </g>
      )}

      {showFixedPoint && (
        <g>
          <circle cx={axisX} cy={148} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
          <text x={axisX + 10} y={152} fontSize={12} fontWeight={700} fill={ROSE}>
            F = F&apos;
          </text>
        </g>
      )}

      {showDistances && !hideImage && (
        <>
          <text x={(A.x + axisX) / 2} y={A.y - 7} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
            {distanceLeftLabel}
          </text>
          <text x={(axisX + Ap.x) / 2} y={Ap.y - 7} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
            {distanceRightLabel}
          </text>
        </>
      )}

      <text x={20} y={228} fontSize={11} fill={MUTED}>
        Minden pont tükörképe merőlegesen, ugyanakkora távolságra van a t tengely túloldalán.
      </text>
    </svg>
  );
}

export interface GridPointSpec {
  x: number;
  y: number;
  label?: string;
  dx?: number;
  dy?: number;
  tone?: FigureTone;
}

export interface GridSegmentSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  tone?: FigureTone;
}

export interface GridRightAngleSpec {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  color?: FigureTone;
}

/**
 * 2. Tengelyes tükrözés négyzethálón (függőleges, vízszintes vagy átlós tengellyel).
 * Támogatja az elrejtett tükörképet (showImage = false) és a jelöltpontokat (candidatePoints) kvízekhez.
 */
export function GridReflectionFigure({
  cols = 10,
  rows = 6,
  axis,
  axisLabel = 't',
  polygon,
  reflectedPolygon,
  showImage = true,
  points = [],
  candidatePoints = [],
  segments = [],
  rightAngles = [],
  title,
  footer,
  ariaLabel = 'Tengelyes tükrözés négyzethálón',
  maxWidth = 440,
}: {
  cols?: number;
  rows?: number;
  axis: { x1: number; y1: number; x2: number; y2: number };
  axisLabel?: string;
  polygon?: [number, number][];
  reflectedPolygon?: [number, number][];
  showImage?: boolean;
  points?: GridPointSpec[];
  candidatePoints?: GridPointSpec[];
  segments?: GridSegmentSpec[];
  rightAngles?: GridRightAngleSpec[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const u = 30;
  const padL = 26;
  const padR = 26;
  const gridW = cols * u + padL + padR;
  const W = title || footer ? Math.max(gridW, 420) : gridW;
  const shiftX = (W - gridW) / 2;
  const padT = title ? 36 : 20;
  const padB = footer ? 34 : 20;
  const H = rows * u + padT + padB;

  const X = (gx: number) => padL + shiftX + gx * u;
  const Y = (gy: number) => padT + (rows - gy) * u;

  const toPointsAttr = (pts: [number, number][]) => pts.map(([gx, gy]) => `${X(gx)},${Y(gy)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {title && (
        <text x={18} y={23} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Négyzetháló (<line> elemekkel, kis <rect> nélkül) */}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`gc-${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(rows)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line key={`gr-${j}`} x1={X(0)} x2={X(cols)} y1={Y(j)} y2={Y(j)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Segédszakaszok */}
      {segments.map((seg, i) => (
        <line
          key={`seg-${i}`}
          x1={X(seg.x1)}
          y1={Y(seg.y1)}
          x2={X(seg.x2)}
          y2={Y(seg.y2)}
          stroke={seg.tone ? TONE_COLOR[seg.tone] : MUTED}
          strokeWidth={1.8}
          strokeDasharray={seg.dashed ? '5 4' : undefined}
        />
      ))}

      {/* Eredeti sokszög */}
      {polygon && polygon.length >= 2 && (
        <polygon
          points={toPointsAttr(polygon)}
          fill="rgba(79, 70, 229, 0.16)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      )}

      {/* Tükörkép sokszög */}
      {showImage && reflectedPolygon && reflectedPolygon.length >= 2 && (
        <polygon
          points={toPointsAttr(reflectedPolygon)}
          fill="rgba(124, 58, 237, 0.16)"
          stroke={PURPLE}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      )}

      {/* Tükörtengely (szigorúan nyíl nélkül!) */}
      <line
        data-mirror-axis="true"
        x1={X(axis.x1)}
        y1={Y(axis.y1)}
        x2={X(axis.x2)}
        y2={Y(axis.y2)}
        stroke={ROSE}
        strokeWidth={2.6}
        strokeDasharray="7 4"
      />
      <text
        x={X(axis.x2) + 8}
        y={Y(axis.y2) + 12}
        fontSize={13.5}
        fontWeight={700}
        fontStyle="italic"
        fill={ROSE}
      >
        {axisLabel}
      </text>

      {/* Derékszög-jelölések */}
      {rightAngles.map((ra, idx) => (
        <RightAngleMark
          key={`ra-${idx}`}
          vx={X(ra.vx)}
          vy={Y(ra.vy)}
          ux={ra.ux}
          uy={-ra.uy}
          wx={ra.wx}
          wy={-ra.wy}
          r={12}
          color={TONE_COLOR[ra.color ?? 'emerald']}
        />
      ))}

      {/* Pontok */}
      {points.map((pt, idx) => {
        const c = TONE_COLOR[pt.tone ?? 'indigo'];
        return (
          <g key={`pt-${idx}`}>
            <circle cx={X(pt.x)} cy={Y(pt.y)} r={4.2} fill={c} stroke="#ffffff" strokeWidth={1} />
            {pt.label && (
              <text x={X(pt.x) + (pt.dx ?? 8)} y={Y(pt.y) + (pt.dy ?? -8)} fontSize={13} fontWeight={700} fill={c}>
                {pt.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Jelöltpontok kvízekhez */}
      {candidatePoints.map((pt, idx) => {
        const c = TONE_COLOR[pt.tone ?? 'emerald'];
        return (
          <g key={`cand-${idx}`}>
            <circle cx={X(pt.x)} cy={Y(pt.y)} r={4.4} fill={c} stroke="#ffffff" strokeWidth={1} />
            {pt.label && (
              <text x={X(pt.x) + (pt.dx ?? 8)} y={Y(pt.y) + (pt.dy ?? -8)} fontSize={13} fontWeight={700} fill={SLATE}>
                {pt.label}
              </text>
            )}
          </g>
        );
      })}

      {footer && (
        <text x={18} y={H - 10} fontSize={11} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

interface LetterSpec {
  draw: (cx: number, cy: number, s: number, stroke: string) => ReactNode;
  axes: ('v' | 'h')[];
}

const LETTER_SPECS: Record<string, LetterSpec> = {
  A: {
    axes: ['v'],
    draw: (cx, cy, s, stroke) => (
      <g stroke={stroke} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M ${cx - 0.55 * s} ${cy + 0.7 * s} L ${cx} ${cy - 0.7 * s} L ${cx + 0.55 * s} ${cy + 0.7 * s}`} />
        <line x1={cx - 0.34 * s} y1={cy + 0.2 * s} x2={cx + 0.34 * s} y2={cy + 0.2 * s} />
      </g>
    ),
  },
  B: {
    axes: ['h'],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.4 * s} ${cy - 0.7 * s} L ${cx - 0.4 * s} ${cy + 0.7 * s} M ${cx - 0.4 * s} ${cy - 0.7 * s} L ${cx + 0.1 * s} ${cy - 0.7 * s} A ${0.35 * s} ${0.35 * s} 0 0 1 ${cx + 0.1 * s} ${cy} L ${cx - 0.4 * s} ${cy} L ${cx + 0.1 * s} ${cy} A ${0.35 * s} ${0.35 * s} 0 0 1 ${cx + 0.1 * s} ${cy + 0.7 * s} L ${cx - 0.4 * s} ${cy + 0.7 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  C: {
    axes: ['h'],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx + 0.42 * s} ${cy - 0.48 * s} A ${0.58 * s} ${0.7 * s} 0 1 0 ${cx + 0.42 * s} ${cy + 0.48 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
    ),
  },
  D: {
    axes: ['h'],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.4 * s} ${cy - 0.7 * s} L ${cx - 0.4 * s} ${cy + 0.7 * s} L ${cx - 0.05 * s} ${cy + 0.7 * s} A ${0.65 * s} ${0.7 * s} 0 0 0 ${cx - 0.05 * s} ${cy - 0.7 * s} Z`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
    ),
  },
  E: {
    axes: ['h'],
    draw: (cx, cy, s, stroke) => (
      <g stroke={stroke} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M ${cx + 0.4 * s} ${cy - 0.7 * s} L ${cx - 0.4 * s} ${cy - 0.7 * s} L ${cx - 0.4 * s} ${cy + 0.7 * s} L ${cx + 0.4 * s} ${cy + 0.7 * s}`} />
        <line x1={cx - 0.4 * s} y1={cy} x2={cx + 0.25 * s} y2={cy} />
      </g>
    ),
  },
  F: {
    axes: [],
    draw: (cx, cy, s, stroke) => (
      <g stroke={stroke} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M ${cx + 0.4 * s} ${cy - 0.7 * s} L ${cx - 0.4 * s} ${cy - 0.7 * s} L ${cx - 0.4 * s} ${cy + 0.7 * s}`} />
        <line x1={cx - 0.4 * s} y1={cy} x2={cx + 0.25 * s} y2={cy} />
      </g>
    ),
  },
  H: {
    axes: ['v', 'h'],
    draw: (cx, cy, s, stroke) => (
      <g stroke={stroke} strokeWidth={3.2} strokeLinecap="round" fill="none">
        <line x1={cx - 0.45 * s} y1={cy - 0.7 * s} x2={cx - 0.45 * s} y2={cy + 0.7 * s} />
        <line x1={cx + 0.45 * s} y1={cy - 0.7 * s} x2={cx + 0.45 * s} y2={cy + 0.7 * s} />
        <line x1={cx - 0.45 * s} y1={cy} x2={cx + 0.45 * s} y2={cy} />
      </g>
    ),
  },
  I: {
    axes: ['v', 'h'],
    draw: (cx, cy, s, stroke) => (
      <g stroke={stroke} strokeWidth={3.2} strokeLinecap="round" fill="none">
        <line x1={cx} y1={cy - 0.7 * s} x2={cx} y2={cy + 0.7 * s} />
        <line x1={cx - 0.35 * s} y1={cy - 0.7 * s} x2={cx + 0.35 * s} y2={cy - 0.7 * s} />
        <line x1={cx - 0.35 * s} y1={cy + 0.7 * s} x2={cx + 0.35 * s} y2={cy + 0.7 * s} />
      </g>
    ),
  },
  L: {
    axes: [],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.38 * s} ${cy - 0.7 * s} L ${cx - 0.38 * s} ${cy + 0.7 * s} L ${cx + 0.42 * s} ${cy + 0.7 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  M: {
    axes: ['v'],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.55 * s} ${cy + 0.7 * s} L ${cx - 0.55 * s} ${cy - 0.7 * s} L ${cx} ${cy + 0.15 * s} L ${cx + 0.55 * s} ${cy - 0.7 * s} L ${cx + 0.55 * s} ${cy + 0.7 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  N: {
    axes: [],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.45 * s} ${cy + 0.7 * s} L ${cx - 0.45 * s} ${cy - 0.7 * s} L ${cx + 0.45 * s} ${cy + 0.7 * s} L ${cx + 0.45 * s} ${cy - 0.7 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  O: {
    axes: ['v', 'h'],
    draw: (cx, cy, s, stroke) => (
      <ellipse cx={cx} cy={cy} rx={0.48 * s} ry={0.7 * s} fill="none" stroke={stroke} strokeWidth={3.2} />
    ),
  },
  P: {
    axes: [],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.38 * s} ${cy + 0.7 * s} L ${cx - 0.38 * s} ${cy - 0.7 * s} L ${cx + 0.1 * s} ${cy - 0.7 * s} A ${0.35 * s} ${0.35 * s} 0 0 1 ${cx + 0.1 * s} ${cy} L ${cx - 0.38 * s} ${cy}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  R: {
    axes: [],
    draw: (cx, cy, s, stroke) => (
      <g fill="none" stroke={stroke} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M ${cx - 0.38 * s} ${cy + 0.7 * s} L ${cx - 0.38 * s} ${cy - 0.7 * s} L ${cx + 0.1 * s} ${cy - 0.7 * s} A ${0.35 * s} ${0.35 * s} 0 0 1 ${cx + 0.1 * s} ${cy} L ${cx - 0.38 * s} ${cy}`} />
        <line x1={cx + 0.02 * s} y1={cy} x2={cx + 0.42 * s} y2={cy + 0.7 * s} />
      </g>
    ),
  },
  S: {
    axes: [],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx + 0.36 * s} ${cy - 0.46 * s} C ${cx + 0.36 * s} ${cy - 0.76 * s}, ${cx - 0.38 * s} ${cy - 0.76 * s}, ${cx - 0.38 * s} ${cy - 0.36 * s} C ${cx - 0.38 * s} ${cy + 0.02 * s}, ${cx + 0.38 * s} ${cy - 0.02 * s}, ${cx + 0.38 * s} ${cy + 0.36 * s} C ${cx + 0.38 * s} ${cy + 0.76 * s}, ${cx - 0.38 * s} ${cy + 0.76 * s}, ${cx - 0.38 * s} ${cy + 0.46 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
    ),
  },
  T: {
    axes: ['v'],
    draw: (cx, cy, s, stroke) => (
      <g stroke={stroke} strokeWidth={3.2} strokeLinecap="round" fill="none">
        <line x1={cx - 0.52 * s} y1={cy - 0.7 * s} x2={cx + 0.52 * s} y2={cy - 0.7 * s} />
        <line x1={cx} y1={cy - 0.7 * s} x2={cx} y2={cy + 0.7 * s} />
      </g>
    ),
  },
  V: {
    axes: ['v'],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.5 * s} ${cy - 0.7 * s} L ${cx} ${cy + 0.7 * s} L ${cx + 0.5 * s} ${cy - 0.7 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  X: {
    axes: ['v', 'h'],
    draw: (cx, cy, s, stroke) => (
      <g stroke={stroke} strokeWidth={3.2} strokeLinecap="round" fill="none">
        <line x1={cx - 0.48 * s} y1={cy - 0.7 * s} x2={cx + 0.48 * s} y2={cy + 0.7 * s} />
        <line x1={cx + 0.48 * s} y1={cy - 0.7 * s} x2={cx - 0.48 * s} y2={cy + 0.7 * s} />
      </g>
    ),
  },
  Z: {
    axes: [],
    draw: (cx, cy, s, stroke) => (
      <path
        d={`M ${cx - 0.45 * s} ${cy - 0.7 * s} L ${cx + 0.45 * s} ${cy - 0.7 * s} L ${cx - 0.45 * s} ${cy + 0.7 * s} L ${cx + 0.45 * s} ${cy + 0.7 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
};

/**
 * 3. Nyomtatott nagybetűk tengelyes szimmetriája (szimmetriatengelyek megjeleníthetők vagy elrejthetők).
 */
export function SymmetricLettersFigure({
  letters = ['A', 'E', 'H', 'F', 'N'],
  showAxes = true,
  title = 'Nyomtatott nagybetűk szimmetriatengelyei',
  ariaLabel = 'Nyomtatott nagybetűk tengelyes szimmetriája',
  maxWidth = 450,
}: {
  letters?: string[];
  showAxes?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const count = Math.max(1, letters.length);
  const slotW = 78;
  const W = Math.max(260, 40 + count * slotW);
  const H = showAxes ? 168 : 146;
  const cy = 84;
  const s = 30;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {letters.map((ch, idx) => {
        const cx = 20 + slotW * idx + slotW / 2;
        const spec = LETTER_SPECS[ch.toUpperCase()] ?? LETTER_SPECS.A;
        const stroke = showAxes && spec.axes.length === 0 ? MUTED : INDIGO;
        return (
          <g key={`ltr-${ch}-${idx}`}>
            {spec.draw(cx, cy, s, stroke)}
            {showAxes && spec.axes.includes('v') && (
              <line
                data-mirror-axis="true"
                x1={cx}
                y1={cy - 30}
                x2={cx}
                y2={cy + 30}
                stroke={ROSE}
                strokeWidth={2}
                strokeDasharray="5 3"
              />
            )}
            {showAxes && spec.axes.includes('h') && (
              <line
                data-mirror-axis="true"
                x1={cx - 28}
                y1={cy}
                x2={cx + 28}
                y2={cy}
                stroke={ROSE}
                strokeWidth={2}
                strokeDasharray="5 3"
              />
            )}
            {showAxes && (
              <text x={cx} y={H - 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={spec.axes.length > 0 ? EMERALD : ROSE}>
                {spec.axes.length > 0 ? `${spec.axes.length} tengely` : 'nincs'}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export type PolygonSymmetryKind =
  | 'square'
  | 'rectangle'
  | 'equilateral-triangle'
  | 'isosceles-triangle'
  | 'scalene-triangle'
  | 'rhombus'
  | 'kite'
  | 'isosceles-trapezoid'
  | 'parallelogram'
  | 'regular-pentagon'
  | 'regular-hexagon'
  | 'circle';

/**
 * 4. Sokszögek és a kör szimmetriatengelyei (showAxes = false kvízekhez).
 * Minden sokszög <polygon> elemmel készül (tilos kis <rect>).
 */
export function PolygonSymmetryAxesFigure({
  shape = 'square',
  showAxes = true,
  showRightAngles = true,
  title,
  ariaLabel,
  maxWidth = 340,
}: {
  shape?: PolygonSymmetryKind;
  showAxes?: boolean;
  showRightAngles?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 320;
  const H = title ? 228 : 204;
  const cx = 160;
  const cy = title ? 122 : 104;

  const regularPolygonPoints = (n: number, r: number, startAngle = -Math.PI / 2): [number, number][] =>
    Array.from({ length: n }, (_, i) => {
      const a = startAngle + (2 * Math.PI * i) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    });

  const ptsAttr = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  const renderShape = (): { geom: ReactNode; axes: ReactNode; rightAngle: ReactNode; defaultTitle: string } => {
    switch (shape) {
      case 'square': {
        const d = 56;
        const pts: [number, number][] = [
          [cx - d, cy - d],
          [cx + d, cy - d],
          [cx + d, cy + d],
          [cx - d, cy + d],
        ];
        return {
          defaultTitle: 'Négyzet',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(79, 70, 229, 0.12)" stroke={INDIGO} strokeWidth={2.4} />,
          axes: (
            <g>
              <line data-mirror-axis="true" x1={cx} y1={cy - 76} x2={cx} y2={cy + 76} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
              <line data-mirror-axis="true" x1={cx - 76} y1={cy} x2={cx + 76} y2={cy} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
              <line data-mirror-axis="true" x1={cx - 72} y1={cy - 72} x2={cx + 72} y2={cy + 72} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
              <line data-mirror-axis="true" x1={cx - 72} y1={cy + 72} x2={cx + 72} y2={cy - 72} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
            </g>
          ),
          rightAngle: showRightAngles ? (
            <RightAngleMark vx={cx - d} vy={cy + d} ux={1} uy={0} wx={0} wy={-1} r={12} color={SLATE} />
          ) : null,
        };
      }
      case 'rectangle': {
        const rx = 74;
        const ry = 46;
        const pts: [number, number][] = [
          [cx - rx, cy - ry],
          [cx + rx, cy - ry],
          [cx + rx, cy + ry],
          [cx - rx, cy + ry],
        ];
        return {
          defaultTitle: 'Téglalap',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(79, 70, 229, 0.12)" stroke={INDIGO} strokeWidth={2.4} />,
          axes: (
            <g>
              <line data-mirror-axis="true" x1={cx} y1={cy - 68} x2={cx} y2={cy + 68} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
              <line data-mirror-axis="true" x1={cx - 94} y1={cy} x2={cx + 94} y2={cy} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
            </g>
          ),
          rightAngle: showRightAngles ? (
            <RightAngleMark vx={cx - rx} vy={cy + ry} ux={1} uy={0} wx={0} wy={-1} r={12} color={SLATE} />
          ) : null,
        };
      }
      case 'equilateral-triangle': {
        const pts = regularPolygonPoints(3, 68);
        return {
          defaultTitle: 'Szabályos háromszög',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(5, 150, 105, 0.12)" stroke={EMERALD} strokeWidth={2.4} />,
          axes: (
            <g>
              {pts.map(([px, py], i) => {
                const vx = px - cx;
                const vy = py - cy;
                const len = Math.hypot(vx, vy) || 1;
                const ux = vx / len;
                const uy = vy / len;
                return (
                  <line
                    key={`eq-ax-${i}`}
                    data-mirror-axis="true"
                    x1={cx + ux * 82}
                    y1={cy + uy * 82}
                    x2={cx - ux * 58}
                    y2={cy - uy * 58}
                    stroke={ROSE}
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />
                );
              })}
            </g>
          ),
          rightAngle: showAxes && showRightAngles ? (
            <RightAngleMark vx={cx} vy={pts[1][1]} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
          ) : null,
        };
      }
      case 'isosceles-triangle': {
        const top: [number, number] = [cx, cy - 64];
        const left: [number, number] = [cx - 48, cy + 52];
        const right: [number, number] = [cx + 48, cy + 52];
        return {
          defaultTitle: 'Egyenlő szárú háromszög',
          geom: <polygon points={ptsAttr([top, right, left])} fill="rgba(5, 150, 105, 0.12)" stroke={EMERALD} strokeWidth={2.4} />,
          axes: (
            <line data-mirror-axis="true" x1={cx} y1={cy - 80} x2={cx} y2={cy + 72} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
          ),
          rightAngle: showAxes && showRightAngles ? (
            <RightAngleMark vx={cx} vy={cy + 52} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
          ) : null,
        };
      }
      case 'scalene-triangle': {
        const pts: [number, number][] = [
          [cx - 32, cy - 58],
          [cx + 76, cy + 44],
          [cx - 66, cy + 52],
        ];
        return {
          defaultTitle: 'Általános háromszög',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(100, 116, 139, 0.12)" stroke={SLATE} strokeWidth={2.4} />,
          axes: null,
          rightAngle: null,
        };
      }
      case 'rhombus': {
        const pts: [number, number][] = [
          [cx, cy - 66],
          [cx + 48, cy],
          [cx, cy + 66],
          [cx - 48, cy],
        ];
        return {
          defaultTitle: 'Rombusz',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(124, 58, 237, 0.12)" stroke={PURPLE} strokeWidth={2.4} />,
          axes: (
            <g>
              <line data-mirror-axis="true" x1={cx} y1={cy - 82} x2={cx} y2={cy + 82} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
              <line data-mirror-axis="true" x1={cx - 70} y1={cy} x2={cx + 70} y2={cy} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
            </g>
          ),
          rightAngle: showAxes && showRightAngles ? (
            <RightAngleMark vx={cx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={12} color={PURPLE} />
          ) : null,
        };
      }
      case 'kite': {
        const pts: [number, number][] = [
          [cx, cy - 68],
          [cx + 50, cy - 12],
          [cx, cy + 68],
          [cx - 50, cy - 12],
        ];
        return {
          defaultTitle: 'Deltoid',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(217, 119, 6, 0.12)" stroke={AMBER} strokeWidth={2.4} />,
          axes: (
            <line data-mirror-axis="true" x1={cx} y1={cy - 84} x2={cx} y2={cy + 84} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
          ),
          rightAngle: showAxes && showRightAngles ? (
            <>
              <line x1={cx - 50} y1={cy - 12} x2={cx + 50} y2={cy - 12} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 4" />
              <RightAngleMark vx={cx} vy={cy - 12} ux={1} uy={0} wx={0} wy={1} r={11} color={AMBER} />
            </>
          ) : null,
        };
      }
      case 'isosceles-trapezoid': {
        const pts: [number, number][] = [
          [cx - 42, cy - 44],
          [cx + 42, cy - 44],
          [cx + 74, cy + 44],
          [cx - 74, cy + 44],
        ];
        return {
          defaultTitle: 'Egyenlő szárú (húr)trapéz',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(79, 70, 229, 0.12)" stroke={INDIGO} strokeWidth={2.4} />,
          axes: (
            <line data-mirror-axis="true" x1={cx} y1={cy - 66} x2={cx} y2={cy + 66} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
          ),
          rightAngle: showAxes && showRightAngles ? (
            <RightAngleMark vx={cx} vy={cy + 44} ux={1} uy={0} wx={0} wy={-1} r={11} color={INDIGO} />
          ) : null,
        };
      }
      case 'parallelogram': {
        const pts: [number, number][] = [
          [cx - 42, cy - 42],
          [cx + 74, cy - 42],
          [cx + 42, cy + 42],
          [cx - 74, cy + 42],
        ];
        return {
          defaultTitle: 'Általános paralelogramma',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(100, 116, 139, 0.12)" stroke={SLATE} strokeWidth={2.4} />,
          axes: null,
          rightAngle: null,
        };
      }
      case 'regular-pentagon': {
        const pts = regularPolygonPoints(5, 64);
        return {
          defaultTitle: 'Szabályos ötszög',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(79, 70, 229, 0.12)" stroke={INDIGO} strokeWidth={2.4} />,
          axes: (
            <g>
              {pts.map(([px, py], i) => {
                const vx = px - cx;
                const vy = py - cy;
                const len = Math.hypot(vx, vy) || 1;
                const ux = vx / len;
                const uy = vy / len;
                return (
                  <line
                    key={`p5-${i}`}
                    data-mirror-axis="true"
                    x1={cx + ux * 78}
                    y1={cy + uy * 78}
                    x2={cx - ux * 68}
                    y2={cy - uy * 68}
                    stroke={ROSE}
                    strokeWidth={1.8}
                    strokeDasharray="5 4"
                  />
                );
              })}
            </g>
          ),
          rightAngle: null,
        };
      }
      case 'regular-hexagon': {
        const pts = regularPolygonPoints(6, 66);
        const mids: [number, number][] = pts.map(([x1, y1], i) => {
          const [x2, y2] = pts[(i + 1) % 6];
          return [(x1 + x2) / 2, (y1 + y2) / 2];
        });
        return {
          defaultTitle: 'Szabályos hatszög',
          geom: <polygon points={ptsAttr(pts)} fill="rgba(5, 150, 105, 0.12)" stroke={EMERALD} strokeWidth={2.4} />,
          axes: (
            <g>
              {[0, 1, 2].map((i) => {
                const [x1, y1] = pts[i];
                const [x2, y2] = pts[i + 3];
                const dx = (x1 - cx) * 1.2;
                const dy = (y1 - cy) * 1.2;
                return (
                  <line
                    key={`h6v-${i}`}
                    data-mirror-axis="true"
                    x1={cx + dx}
                    y1={cy + dy}
                    x2={x2 - (x1 - cx) * 0.2}
                    y2={y2 - (y1 - cy) * 0.2}
                    stroke={ROSE}
                    strokeWidth={1.7}
                    strokeDasharray="5 4"
                  />
                );
              })}
              {[0, 1, 2].map((i) => {
                const [x1, y1] = mids[i];
                const dx = (x1 - cx) * 1.35;
                const dy = (y1 - cy) * 1.35;
                return (
                  <line
                    key={`h6m-${i}`}
                    data-mirror-axis="true"
                    x1={cx + dx}
                    y1={cy + dy}
                    x2={cx - dx}
                    y2={cy - dy}
                    stroke={PURPLE}
                    strokeWidth={1.6}
                    strokeDasharray="4 4"
                  />
                );
              })}
            </g>
          ),
          rightAngle: null,
        };
      }
      case 'circle': {
        const r = 60;
        const angles = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4];
        return {
          defaultTitle: 'Kör',
          geom: (
            <g>
              <circle cx={cx} cy={cy} r={r} fill="rgba(79, 70, 229, 0.1)" stroke={INDIGO} strokeWidth={2.4} />
              <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
            </g>
          ),
          axes: (
            <g>
              {angles.map((a, i) => (
                <line
                  key={`ca-${i}`}
                  data-mirror-axis="true"
                  x1={cx + 76 * Math.cos(a)}
                  y1={cy + 76 * Math.sin(a)}
                  x2={cx - 76 * Math.cos(a)}
                  y2={cy - 76 * Math.sin(a)}
                  stroke={ROSE}
                  strokeWidth={1.8}
                  strokeDasharray="5 4"
                />
              ))}
            </g>
          ),
          rightAngle: showAxes && showRightAngles ? (
            <RightAngleMark vx={cx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={12} color={ROSE} />
          ) : null,
        };
      }
    }
  };

  const { geom, axes, rightAngle, defaultTitle } = renderShape();

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? `${title ?? defaultTitle} ábrája`}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      {title && (
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      {geom}
      {showAxes && axes}
      {rightAngle}
    </svg>
  );
}

/**
 * 5. Tengelyes tükörkép szerkesztése körzővel és vonalzóval (6. és 8. osztály).
 */
export function CompassReflectionFigure({
  hideImage = false,
  title = 'Tükörkép szerkesztése merőleges állítással és körzővel',
  ariaLabel = 'Pont tengelyes tükörképének szerkesztése merőleges egyenessel és körzőívvel',
  maxWidth = 440,
}: {
  hideImage?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 228;
  const axisX = 220;
  const px = 122;
  const py = 118;
  const ppx = 2 * axisX - px; // 318
  const r = axisX - px; // 98

  const arcTopY = py - r * Math.sin(Math.PI / 5);
  const arcTopX1 = axisX + r * Math.cos(Math.PI / 5);
  const arcBotY = py + r * Math.sin(Math.PI / 5);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* t tükörtengely */}
      <line data-mirror-axis="true" x1={axisX} y1={38} x2={axisX} y2={192} stroke={ROSE} strokeWidth={2.4} strokeDasharray="7 4" />
      <text x={axisX + 10} y={48} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        t
      </text>

      {/* Merőleges segédegyenes */}
      <line x1={68} y1={py} x2={372} y2={py} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="5 4" />
      <RightAngleMark vx={axisX} vy={py} ux={1} uy={0} wx={0} wy={-1} r={14} color={EMERALD} />

      {/* Körzőív a T középpontból TP sugárral a t túloldalára */}
      {!hideImage && (
        <path
          d={`M ${arcTopX1.toFixed(1)} ${arcTopY.toFixed(1)} A ${r} ${r} 0 0 1 ${arcTopX1.toFixed(1)} ${arcBotY.toFixed(1)}`}
          fill="none"
          stroke={AMBER}
          strokeWidth={1.8}
          strokeDasharray="4 3"
        />
      )}

      {/* P és T pont */}
      <circle cx={px} cy={py} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={px} y={py - 12} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        P
      </text>

      <circle cx={axisX} cy={py} r={4} fill={EMERALD} />
      <text x={axisX + 12} y={py + 18} fontSize={12.5} fontWeight={700} fill={EMERALD}>
        T
      </text>

      {!hideImage ? (
        <g>
          <circle cx={ppx} cy={py} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1} />
          <text x={ppx} y={py - 12} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PURPLE}>
            P&apos;
          </text>
        </g>
      ) : (
        <text x={ppx} y={py - 12} textAnchor="middle" fontSize={14} fontWeight={700} fill={PURPLE}>
          ?
        </text>
      )}

      <text x={20} y={214} fontSize={11} fill={MUTED}>
        {hideImage
          ? '1. Merőleges állítása P-ből t-re (T talppont). 2. Körzőnyílás átmérése T-ből a túloldalra (?).'
          : '1. Merőleges állítása P-ből t-re (T talppont). 2. TP távolság átmérése körzővel a túloldalra.'}
      </text>
    </svg>
  );
}

/**
 * 6. Szögszámítás tengelyes szimmetriával (8. osztály).
 */
export function AxisAngleCalculationFigure({
  variant = 'isosceles-axis',
  givenLabel = '35°',
  askedLabel = '?',
  title,
  ariaLabel = 'Szögszámítás tengelyesen szimmetrikus alakzaton',
  maxWidth = 420,
}: {
  variant?: 'isosceles-axis' | 'kite-symmetry' | 'reflected-angle';
  givenLabel?: string;
  askedLabel?: string;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 228;

  if (variant === 'kite-symmetry') {
    const cx = 210;
    const A = { x: cx, y: 46 };
    const B = { x: cx - 78, y: 106 };
    const C = { x: cx, y: 194 };
    const D = { x: cx + 78, y: 106 };
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Deltoid szimmetriatengelye és szögei'}
        </text>

        <polygon
          points={`${A.x},${A.y} ${D.x},${D.y} ${C.x},${C.y} ${B.x},${B.y}`}
          fill="rgba(79, 70, 229, 0.1)"
          stroke={INDIGO}
          strokeWidth={2.4}
        />
        <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 4" />
        <line data-mirror-axis="true" x1={cx} y1={34} x2={cx} y2={208} stroke={ROSE} strokeWidth={2.2} strokeDasharray="7 4" />
        <text x={cx + 10} y={44} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
          t
        </text>

        <RightAngleMark vx={cx} vy={B.y} ux={1} uy={0} wx={0} wy={1} r={12} color={EMERALD} />
        <AngleArc vx={B.x} vy={B.y} ux={A.x - B.x} uy={A.y - B.y} wx={C.x - B.x} wy={C.y - B.y} r={24} color={AMBER} />
        <AngleArc
          vx={D.x}
          vy={D.y}
          ux={A.x - D.x}
          uy={A.y - D.y}
          wx={C.x - D.x}
          wy={C.y - D.y}
          r={24}
          color={PURPLE}
          fill="rgba(124, 58, 237, 0.14)"
        />

        <text x={A.x - 14} y={A.y + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
          A
        </text>
        <text x={B.x - 12} y={B.y + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
          B
        </text>
        <text x={C.x - 14} y={C.y + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
          C
        </text>
        <text x={D.x + 12} y={D.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>
          D
        </text>

        <text x={B.x + 30} y={B.y + 5} fontSize={12.5} fontWeight={700} fill={AMBER}>
          {givenLabel}
        </text>
        <text x={D.x - 32} y={D.y + 5} textAnchor="end" fontSize={12.5} fontWeight={700} fill={PURPLE}>
          {askedLabel}
        </text>
      </svg>
    );
  }

  if (variant === 'reflected-angle') {
    const axisX = 210;
    const A = { x: 88, y: 174 };
    const B = { x: 162, y: 74 };
    const C = { x: 168, y: 174 };
    const Ap = { x: 2 * axisX - A.x, y: A.y };
    const Bp = { x: 2 * axisX - B.x, y: B.y };
    const Cp = { x: 2 * axisX - C.x, y: C.y };
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Szögek tengelyes tükrözéskor'}
        </text>
        <line data-mirror-axis="true" x1={axisX} y1={36} x2={axisX} y2={204} stroke={ROSE} strokeWidth={2.2} strokeDasharray="7 4" />
        <text x={axisX + 10} y={48} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
          t
        </text>
        <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 4" />
        <RightAngleMark vx={axisX} vy={B.y} ux={-1} uy={0} wx={0} wy={1} r={11} color={EMERALD} />

        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79, 70, 229, 0.12)" stroke={INDIGO} strokeWidth={2.2} />
        <polygon points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`} fill="rgba(124, 58, 237, 0.12)" stroke={PURPLE} strokeWidth={2.2} />

        <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={26} color={AMBER} />
        <AngleArc
          vx={Ap.x}
          vy={Ap.y}
          ux={Bp.x - Ap.x}
          uy={Bp.y - Ap.y}
          wx={Cp.x - Ap.x}
          wy={Cp.y - Ap.y}
          r={26}
          color={PURPLE}
          fill="rgba(124, 58, 237, 0.14)"
        />

        <text x={A.x - 10} y={A.y + 14} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <text x={B.x - 8} y={B.y - 8} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <text x={C.x + 6} y={C.y + 14} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          C
        </text>
        <text x={Ap.x + 6} y={Ap.y + 14} fontSize={12.5} fontWeight={700} fill={PURPLE}>
          A&apos;
        </text>
        <text x={Bp.x + 6} y={Bp.y - 8} fontSize={12.5} fontWeight={700} fill={PURPLE}>
          B&apos;
        </text>
        <text x={Cp.x - 16} y={Cp.y + 14} fontSize={12.5} fontWeight={700} fill={PURPLE}>
          C&apos;
        </text>

        <text x={A.x + 30} y={A.y - 10} fontSize={12} fontWeight={700} fill={AMBER}>
          {givenLabel}
        </text>
        <text x={Ap.x - 32} y={Ap.y - 10} textAnchor="end" fontSize={12} fontWeight={700} fill={PURPLE}>
          {askedLabel}
        </text>
      </svg>
    );
  }

  // 'isosceles-axis'
  const cx = 210;
  const C = { x: cx, y: 52 };
  const A = { x: cx - 78, y: 184 };
  const B = { x: cx + 78, y: 184 };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'Egyenlő szárú háromszög szimmetriatengelye'}
      </text>

      <polygon points={`${C.x},${C.y} ${B.x},${B.y} ${A.x},${A.y}`} fill="rgba(5, 150, 105, 0.1)" stroke={EMERALD} strokeWidth={2.4} />
      <line data-mirror-axis="true" x1={cx} y1={36} x2={cx} y2={206} stroke={ROSE} strokeWidth={2.2} strokeDasharray="7 4" />
      <text x={cx + 10} y={48} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
        t
      </text>

      <RightAngleMark vx={cx} vy={A.y} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
      <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={0} wy={1} r={26} color={AMBER} />
      <AngleArc vx={A.x} vy={A.y} ux={C.x - A.x} uy={C.y - A.y} wx={1} wy={0} r={26} color={PURPLE} fill="rgba(124, 58, 237, 0.14)" />

      <text x={A.x - 10} y={A.y + 14} fontSize={13} fontWeight={700} fill={SLATE}>
        A
      </text>
      <text x={B.x + 6} y={B.y + 14} fontSize={13} fontWeight={700} fill={SLATE}>
        B
      </text>
      <text x={C.x - 16} y={C.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>
        C
      </text>
      <text x={cx + 12} y={A.y + 16} fontSize={12.5} fontWeight={700} fill={EMERALD}>
        T
      </text>

      <text x={cx - 18} y={C.y + 44} textAnchor="end" fontSize={12} fontWeight={700} fill={AMBER}>
        {givenLabel}
      </text>
      <text x={A.x + 34} y={A.y - 10} fontSize={12} fontWeight={700} fill={PURPLE}>
        {askedLabel}
      </text>
    </svg>
  );
}

/**
 * 7. Körüljárási irány megfordulása tengelyes tükrözéskor (8. osztály).
 * Nyílhegyek nélkül, számozott csúcssorrenddel (1 -> 2 -> 3) és belső körívvel mutatja a körüljárást.
 */
export function OrientationReversalFigure({
  title = 'A tengelyes tükrözés megfordítja a körüljárási irányt',
  footer = "Az ABC csúcsok sorrendje óramutatóval ellentétes, az A'B'C' tükörképen pedig óramutatóval megegyező.",
  ariaLabel = 'Háromszög körüljárási irányának megfordulása tengelyes tükrözéskor',
  maxWidth = 450,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 248;
  const axisX = 225;

  const A = { x: 76, y: 174 };
  const B = { x: 174, y: 174 };
  const C = { x: 112, y: 74 };
  const Ap = { x: 2 * axisX - A.x, y: A.y };
  const Bp = { x: 2 * axisX - B.x, y: B.y };
  const Cp = { x: 2 * axisX - C.x, y: C.y };

  const c1x = (A.x + B.x + C.x) / 3;
  const c1y = (A.y + B.y + C.y) / 3 + 6;
  const c2x = (Ap.x + Bp.x + Cp.x) / 3;
  const c2y = (Ap.y + Bp.y + Cp.y) / 3 + 6;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Tükörtengely */}
      <line
        data-mirror-axis="true"
        x1={axisX}
        y1={38}
        x2={axisX}
        y2={208}
        stroke={ROSE}
        strokeWidth={2.4}
        strokeDasharray="7 4"
      />
      <text x={axisX + 10} y={50} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        t
      </text>

      {/* Összekötő merőleges segédszakasz */}
      <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
      <RightAngleMark vx={axisX} vy={C.y} ux={-1} uy={0} wx={0} wy={1} r={11} color={EMERALD} />

      {/* Eredeti háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.13)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Tükörkép háromszög */}
      <polygon
        points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`}
        fill="rgba(124, 58, 237, 0.13)"
        stroke={PURPLE}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Belső körüljárási körívek (nyílhegy nélkül, kezdő- és végpont jelöléssel) */}
      <circle cx={c1x} cy={c1y} r={17} fill="none" stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={c1x} y={c1y + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        CCW
      </text>
      <text x={c1x} y={204} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        A → B → C (ellentétes)
      </text>

      <circle cx={c2x} cy={c2y} r={17} fill="none" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={c2x} y={c2y + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        CW
      </text>
      <text x={c2x} y={204} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        A&apos; → B&apos; → C&apos; (megegyező)
      </text>

      {/* Csúcsok */}
      {[
        { pt: A, label: 'A (1)', dx: -16, dy: 14, color: INDIGO },
        { pt: B, label: 'B (2)', dx: 12, dy: 14, color: INDIGO },
        { pt: C, label: 'C (3)', dx: -12, dy: -10, color: INDIGO },
        { pt: Ap, label: "A' (1)", dx: 16, dy: 14, color: PURPLE },
        { pt: Bp, label: "B' (2)", dx: -12, dy: 14, color: PURPLE },
        { pt: Cp, label: "C' (3)", dx: 14, dy: -10, color: PURPLE },
      ].map((v, idx) => (
        <g key={`ov-${idx}`}>
          <circle cx={v.pt.x} cy={v.pt.y} r={4} fill={v.color} stroke="#ffffff" strokeWidth={1} />
          <text x={v.pt.x + v.dx} y={v.pt.y + v.dy} textAnchor="middle" fontSize={12} fontWeight={700} fill={v.color}>
            {v.label}
          </text>
        </g>
      ))}

      <text x={18} y={234} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 8. A tükörtengely megtalálása két tükörképpontból: a PP' szakasz felezőmerőlegesének szerkesztése.
 */
export function AxisFinderPerpBisectorFigure({
  title = "Tükörtengely szerkesztése: a PP' szakasz felezőmerőlegese",
  footer = "A P és P' pontból azonos körzőnyílással húzott ívek M1 és M2 metszéspontja kijelöli a t tengelyt.",
  ariaLabel = 'Tükörtengely megtalálása szakaszfelező merőleges szerkesztésével',
  maxWidth = 440,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 236;
  const cx = 220;
  const cy = 122;
  const px = 124;
  const ppx = 316;
  const r = 114;
  // M1, M2 metszéspontok y-koordinátái: sqrt(114^2 - 96^2) = sqrt(12996 - 9216) = sqrt(3780) ≈ 61.5
  const dy = Math.sqrt(r * r - (cx - px) * (cx - px));
  const m1y = cy - dy;
  const m2y = cy + dy;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Körzőívek P-ből és P'-ből */}
      <path
        d={`M ${(cx - 18).toFixed(1)} ${(m1y - 12).toFixed(1)} A ${r} ${r} 0 0 1 ${(cx - 18).toFixed(1)} ${(m2y + 12).toFixed(1)}`}
        fill="none"
        stroke={AMBER}
        strokeWidth={1.6}
        strokeDasharray="4 3"
      />
      <path
        d={`M ${(cx + 18).toFixed(1)} ${(m1y - 12).toFixed(1)} A ${r} ${r} 0 0 0 ${(cx + 18).toFixed(1)} ${(m2y + 12).toFixed(1)}`}
        fill="none"
        stroke={AMBER}
        strokeWidth={1.6}
        strokeDasharray="4 3"
      />

      {/* PP' szakasz */}
      <line x1={px} y1={cy} x2={ppx} y2={cy} stroke={INDIGO} strokeWidth={2.2} />

      {/* Egyenlő távolság jelölése (felező rovátkák) */}
      <line x1={(px + cx) / 2} y1={cy - 6} x2={(px + cx) / 2} y2={cy + 6} stroke={EMERALD} strokeWidth={2} />
      <line x1={(cx + ppx) / 2} y1={cy - 6} x2={(cx + ppx) / 2} y2={cy + 6} stroke={EMERALD} strokeWidth={2} />

      {/* t tükörtengely (felezőmerőleges) */}
      <line data-mirror-axis="true" x1={cx} y1={38} x2={cx} y2={204} stroke={ROSE} strokeWidth={2.4} strokeDasharray="7 4" />
      <text x={cx + 10} y={48} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        t
      </text>

      <RightAngleMark vx={cx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />

      {/* Pontok */}
      <circle cx={px} cy={cy} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={px - 14} y={cy + 5} textAnchor="end" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        P
      </text>

      <circle cx={ppx} cy={cy} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1} />
      <text x={ppx + 14} y={cy + 5} fontSize={13.5} fontWeight={700} fill={PURPLE}>
        P&apos;
      </text>

      <circle cx={cx} cy={cy} r={3.6} fill={EMERALD} />
      <text x={cx + 12} y={cy + 16} fontSize={12} fontWeight={700} fill={EMERALD}>
        T
      </text>

      <circle cx={cx} cy={m1y} r={3.6} fill={AMBER} />
      <text x={cx + 12} y={m1y + 4} fontSize={12} fontWeight={700} fill={AMBER}>
        M1
      </text>

      <circle cx={cx} cy={m2y} r={3.6} fill={AMBER} />
      <text x={cx + 12} y={m2y + 4} fontSize={12} fontWeight={700} fill={AMBER}>
        M2
      </text>

      <text x={18} y={224} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 9. Két egymás utáni tengelyes tükrözés (párhuzamos tengelyek -> eltolás 2d; metsző tengelyek -> forgatás 2φ).
 */
export function DoubleReflectionFigure({
  mode = 'parallel',
  title,
  footer,
  ariaLabel = 'Két egymás utáni tengelyes tükrözés eredménye',
  maxWidth = 450,
}: {
  mode?: 'parallel' | 'intersecting';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 240;

  if (mode === 'intersecting') {
    const ox = 215;
    const oy = 188;
    // t1 vízszintes balra-jobbra, t2 35°-kal felfelé
    const phi = (35 * Math.PI) / 180;
    const L = 165;
    const t2x = ox + L * Math.cos(-phi);
    const t2y = oy + L * Math.sin(-phi);

    // P pont 15°-kal t1 alatt
    const rP = 115;
    const angP = (15 * Math.PI) / 180;
    const P = { x: ox + rP * Math.cos(angP), y: oy + rP * Math.sin(angP) };
    // P1: t1-re tükrözve -> -15°
    const angP1 = -angP;
    const P1 = { x: ox + rP * Math.cos(angP1), y: oy + rP * Math.sin(angP1) };
    // P2: t2-re tükrözve (-35° tengelyre) -> -2*35° - (-15°) = -55°
    const angP2 = -2 * phi - angP1;
    const P2 = { x: ox + rP * Math.cos(angP2), y: oy + rP * Math.sin(angP2) };

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Két metsző tengelyre tükrözés = forgatás 2φ szöggel'}
        </text>

        {/* t1 tengely */}
        <line data-mirror-axis="true" x1={ox - 50} y1={oy} x2={ox + L} y2={oy} stroke={ROSE} strokeWidth={2.2} strokeDasharray="7 4" />
        <text x={ox + L + 8} y={oy + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
          t1
        </text>

        {/* t2 tengely */}
        <line data-mirror-axis="true" x1={ox - 30 * Math.cos(phi)} y1={oy + 30 * Math.sin(phi)} x2={t2x} y2={t2y} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="7 4" />
        <text x={t2x + 8} y={t2y + 2} fontSize={13} fontWeight={700} fontStyle="italic" fill={PURPLE}>
          t2
        </text>

        {/* Sugarak O-ból */}
        <line x1={ox} y1={oy} x2={P.x} y2={P.y} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
        <line x1={ox} y1={oy} x2={P1.x} y2={P1.y} stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={ox} y1={oy} x2={P2.x} y2={P2.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />

        {/* Szögívek */}
        <AngleArc vx={ox} vy={oy} ux={1} uy={0} wx={Math.cos(-phi)} wy={Math.sin(-phi)} r={48} color={ROSE} fill="rgba(225, 29, 72, 0.10)" />
        <text x={ox + 56} y={oy - 12} fontSize={12} fontWeight={700} fill={ROSE}>
          φ
        </text>

        <AngleArc vx={ox} vy={oy} ux={Math.cos(angP)} uy={Math.sin(angP)} wx={Math.cos(angP2)} wy={Math.sin(angP2)} r={74} color={EMERALD} fill="rgba(5, 150, 105, 0.08)" />
        <text x={ox + 82} y={oy - 32} fontSize={12} fontWeight={700} fill={EMERALD}>
          2φ
        </text>

        {/* Pontok */}
        <circle cx={ox} cy={oy} r={4} fill={SLATE} />
        <text x={ox - 12} y={oy + 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          O
        </text>

        <circle cx={P.x} cy={P.y} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
        <text x={P.x + 10} y={P.y + 6} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          P
        </text>

        <circle cx={P1.x} cy={P1.y} r={4.2} fill={AMBER} stroke="#ffffff" strokeWidth={1} />
        <text x={P1.x + 10} y={P1.y - 4} fontSize={12.5} fontWeight={700} fill={AMBER}>
          P1
        </text>

        <circle cx={P2.x} cy={P2.y} r={4.5} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
        <text x={P2.x + 10} y={P2.y - 6} fontSize={12.5} fontWeight={700} fill={EMERALD}>
          P2
        </text>

        <text x={18} y={228} fontSize={11} fill={MUTED}>
          {footer ?? 'A t1 és t2 tengelyek φ szöget zárnak be; P → P1 → P2 összesen 2φ szögű elforgatás O körül.'}
        </text>
      </svg>
    );
  }

  // 'parallel' mode
  const t1x = 165;
  const t2x = 275; // d = 110
  const F = [
    { x: 64, y: 158 },
    { x: 118, y: 158 },
    { x: 84, y: 82 },
  ];
  const F1 = F.map((p) => ({ x: 2 * t1x - p.x, y: p.y }));
  const F2 = F1.map((p) => ({ x: 2 * t2x - p.x, y: p.y }));
  const poly = (pts: { x: number; y: number }[]) => pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'Két párhuzamos tengelyre tükrözés = eltolás 2d távolsággal'}
      </text>

      {/* t1 és t2 párhuzamos tengelyek */}
      <line data-mirror-axis="true" x1={t1x} y1={42} x2={t1x} y2={194} stroke={ROSE} strokeWidth={2.2} strokeDasharray="7 4" />
      <text x={t1x + 8} y={54} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
        t1
      </text>

      <line data-mirror-axis="true" x1={t2x} y1={42} x2={t2x} y2={194} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="7 4" />
      <text x={t2x + 8} y={54} fontSize={13} fontWeight={700} fontStyle="italic" fill={PURPLE}>
        t2
      </text>

      {/* d távolság jelölése */}
      <line x1={t1x} y1={182} x2={t2x} y2={182} stroke={SLATE} strokeWidth={1.6} />
      <RightAngleMark vx={t1x} vy={182} ux={1} uy={0} wx={0} wy={-1} r={10} color={SLATE} />
      <text x={(t1x + t2x) / 2} y={176} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        d
      </text>

      {/* 2d teljes elmozdulás jelölése */}
      <line x1={F[2].x} y1={66} x2={F2[2].x} y2={66} stroke={EMERALD} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={F[2].x} y1={60} x2={F[2].x} y2={72} stroke={EMERALD} strokeWidth={2} />
      <line x1={F2[2].x} y1={60} x2={F2[2].x} y2={72} stroke={EMERALD} strokeWidth={2} />
      <text x={(F[2].x + F2[2].x) / 2} y={59} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        eltolás: 2d
      </text>

      {/* Háromszögek */}
      <polygon points={poly(F)} fill="rgba(79, 70, 229, 0.14)" stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      <text x={88} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        F
      </text>

      <polygon points={poly(F1)} fill="rgba(217, 119, 6, 0.12)" stroke={AMBER} strokeWidth={2} strokeDasharray="5 3" strokeLinejoin="round" />
      <text x={242} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill={AMBER}>
        F1
      </text>

      <polygon points={poly(F2)} fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth={2.2} strokeLinejoin="round" />
      <text x={308} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        F2
      </text>

      <text x={18} y={224} fontSize={11} fill={MUTED}>
        {footer ?? 'F → F1 (t1-re) → F2 (t2-re): az F2 alakzat az F eltoltja 2d távolsággal, azonos körüljárással.'}
      </text>
    </svg>
  );
}

/**
 * 10. Számjegyek és mindennapi szimbólumok tengelyes szimmetriája (0, 3, 8, nyíl/pajzs).
 */
export function EverydaySymmetryFigure({
  title = 'Számjegyek és mindennapi formák szimmetriatengelyei',
  ariaLabel = 'Számjegyek és mindennapi formák szimmetriatengelyeinek ábrája',
  maxWidth = 440,
}: {
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 176;
  const cy = 90;
  const slots = [65, 165, 265, 365];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* 0: 2 tengely */}
      <g>
        <ellipse cx={slots[0]} cy={cy} rx={18} ry={28} fill="none" stroke={INDIGO} strokeWidth={3.2} />
        <line data-mirror-axis="true" x1={slots[0]} y1={cy - 38} x2={slots[0]} y2={cy + 38} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <line data-mirror-axis="true" x1={slots[0] - 28} y1={cy} x2={slots[0] + 28} y2={cy} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <text x={slots[0]} y={154} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
          0 (2 tengely)
        </text>
      </g>

      {/* 3: 1 vízszintes tengely */}
      <g>
        <path
          d={`M ${slots[1] - 14} ${cy - 24} A 16 12 0 1 1 ${slots[1] - 4} ${cy} A 16 12 0 1 1 ${slots[1] - 14} ${cy + 24}`}
          fill="none"
          stroke={INDIGO}
          strokeWidth={3.2}
          strokeLinecap="round"
        />
        <line data-mirror-axis="true" x1={slots[1] - 28} y1={cy} x2={slots[1] + 28} y2={cy} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <text x={slots[1]} y={154} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
          3 (1 tengely)
        </text>
      </g>

      {/* 8: 2 tengely */}
      <g>
        <circle cx={slots[2]} cy={cy - 14} r={14} fill="none" stroke={INDIGO} strokeWidth={3.2} />
        <circle cx={slots[2]} cy={cy + 14} r={14} fill="none" stroke={INDIGO} strokeWidth={3.2} />
        <line data-mirror-axis="true" x1={slots[2]} y1={cy - 38} x2={slots[2]} y2={cy + 38} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <line data-mirror-axis="true" x1={slots[2] - 28} y1={cy} x2={slots[2] + 28} y2={cy} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <text x={slots[2]} y={154} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
          8 (2 tengely)
        </text>
      </g>

      {/* Közlekedési tábla (háromszög/pajzs) - 1 függőleges tengely */}
      <g>
        <polygon
          points={`${slots[3] - 24},${cy - 24} ${slots[3] + 24},${cy - 24} ${slots[3] + 24},${cy + 4} ${slots[3]},${cy + 28} ${slots[3] - 24},${cy + 4}`}
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
        <line data-mirror-axis="true" x1={slots[3]} y1={cy - 38} x2={slots[3]} y2={cy + 38} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <text x={slots[3]} y={154} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
          Pajzs (1 tengely)
        </text>
      </g>
    </svg>
  );
}
