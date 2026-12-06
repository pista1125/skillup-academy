import { useId } from 'react';

/**
 * 8.3 Középpontos tükrözés, középpontos szimmetria – egyedi SVG geometriai ábrák.
 * Szigorú magyar jelölés: minden derékszög kizárólag negyedkörív + pont (RightAngleMark).
 * Egyeneseken, szakaszokon és szimmetriatengelyeken NINCS nyíl; nyíl csak forgatási irányíven (data-arrow-kind="rotation") jelenik meg.
 */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

const FILL_SOFT_PURPLE = 'rgba(124, 58, 237, 0.11)';
const FILL_SOFT_INDIGO = 'rgba(79, 70, 229, 0.11)';
const FILL_SOFT_EMERALD = 'rgba(5, 150, 105, 0.11)';
const FILL_SOFT_ROSE = 'rgba(225, 29, 72, 0.10)';
const FILL_SOFT_AMBER = 'rgba(217, 119, 6, 0.10)';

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

/** Szögív két irányvektor közötti kisebb (< 180°) szöghöz. */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 24,
  color = PURPLE,
  label,
  labelR,
  doubleArc = false,
  fill,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
  label?: string;
  labelR?: number;
  doubleArc?: boolean;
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

  const r2 = r + 4;
  const q1x = vx + r2 * nux;
  const q1y = vy + r2 * nuy;
  const q2x = vx + r2 * nwx;
  const q2y = vy + r2 * nwy;

  let bx = nux + nwx;
  let by = nuy + nwy;
  const bLen = Math.hypot(bx, by);
  if (bLen < 1e-4) {
    bx = -nuy;
    by = nux;
  } else {
    bx /= bLen;
    by /= bLen;
  }

  const lr = labelR ?? r + 14;
  const lx = vx + lr * bx;
  const ly = vy + lr * by;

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
        strokeWidth={1.7}
      />
      {doubleArc && (
        <path
          d={`M ${q1x.toFixed(2)} ${q1y.toFixed(2)} A ${r2} ${r2} 0 0 ${sweep} ${q2x.toFixed(2)} ${q2y.toFixed(2)}`}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
        />
      )}
      {label && (
        <text
          x={Number(lx.toFixed(2))}
          y={Number((ly + 4).toFixed(2))}
          fontSize="12.5"
          fontWeight="bold"
          textAnchor="middle"
          fill={color}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** Egyenlő szakaszok jelölése (1 vagy 2 merőleges vonás a szakasz felezőpontján). */
function EqualTick({
  x1,
  y1,
  x2,
  y2,
  count = 1,
  color = SLATE,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  count?: 1 | 2;
  color?: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const offsets = count === 1 ? [0] : [-3, 3];

  return (
    <g stroke={color} strokeWidth={1.7} strokeLinecap="round">
      {offsets.map((off, idx) => {
        const cx = mx + off * ux;
        const cy = my + off * uy;
        return (
          <line
            key={idx}
            x1={Number((cx - 5 * nx).toFixed(2))}
            y1={Number((cy - 5 * ny).toFixed(2))}
            x2={Number((cx + 5 * nx).toFixed(2))}
            y2={Number((cy + 5 * ny).toFixed(2))}
          />
        );
      })}
    </g>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 1. CentralReflectionPointFigure – Pont középpontos tükrözése és 180°-os forgatás
// ───────────────────────────────────────────────────────────────────────────

export interface CentralReflectionPointFigureProps {
  variant?: 'construction' | 'rotation-equiv' | 'distance-quiz';
  showCompassArc?: boolean;
  showRotationArc?: boolean;
  showTicks?: boolean;
  pointLabel?: string;
  centerLabel?: string;
  imageLabel?: string;
  distLeft?: string;
  distRight?: string;
  totalDist?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralReflectionPointFigure({
  variant = 'construction',
  showCompassArc = true,
  showRotationArc = false,
  showTicks = true,
  pointLabel = 'P',
  centerLabel = 'O',
  imageLabel = "P'",
  distLeft,
  distRight,
  totalDist,
  title,
  footer,
  ariaLabel = 'Pont középpontos tükrözésének szerkesztése',
  maxWidth = 480,
}: CentralReflectionPointFigureProps) {
  const rawUid = useId().replace(/:/g, '');
  const rotMarkerId = `kp-rot-${rawUid}`;
  const W = 480;
  const H = title || footer ? 248 : 216;

  const ox = 240;
  const oy = title ? 124 : 110;
  const px = 104;
  const py = oy + 26;
  const p1x = 2 * ox - px;
  const p1y = 2 * oy - py;

  const r = Math.hypot(px - ox, py - oy);
  const dx = (ox - px) / r;
  const dy = (oy - py) / r;

  const lineStartX = px - 26 * dx;
  const lineStartY = py - 26 * dy;
  const lineEndX = p1x + 26 * dx;
  const lineEndY = p1y + 26 * dy;

  const useRotation = showRotationArc || variant === 'rotation-equiv';

  // 180°-os félkörív P-ből P'-be O körül (felfelé ívelve, sweep = 1 az SVG koord.-ban)
  // Vektor O->P: (px - ox, py - oy); O->P': (p1x - ox, p1y - oy)
  const rotR = r * 0.72;
  const rStartX = ox + rotR * ((px - ox) / r);
  const rStartY = oy + rotR * ((py - oy) / r);
  const rEndX = ox + rotR * ((p1x - ox) / r);
  const rEndY = oy + rotR * ((p1y - oy) / r);

  // Körzőív P' körül (O középpontú, OP sugarú kis ív)
  const arcAngle = Math.atan2(p1y - oy, p1x - ox);
  const compA1 = arcAngle - 0.22;
  const compA2 = arcAngle + 0.22;
  const c1x = ox + r * Math.cos(compA1);
  const c1y = oy + r * Math.sin(compA1);
  const c2x = ox + r * Math.cos(compA2);
  const c2y = oy + r * Math.sin(compA2);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {useRotation && (
        <defs>
          <marker id={rotMarkerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 2 L 9 5 L 1 8 z" fill={EMERALD} />
          </marker>
        </defs>
      )}
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Segédegyenes P – O – P' */}
      <line
        x1={Number(lineStartX.toFixed(2))}
        y1={Number(lineStartY.toFixed(2))}
        x2={Number(lineEndX.toFixed(2))}
        y2={Number(lineEndY.toFixed(2))}
        stroke={MUTED}
        strokeWidth={1.6}
        strokeDasharray="6 4"
      />

      {/* Szakaszok PO és OP' */}
      <line x1={px} y1={py} x2={ox} y2={oy} stroke={INDIGO} strokeWidth={2.3} />
      <line x1={ox} y1={oy} x2={p1x} y2={p1y} stroke={PURPLE} strokeWidth={2.3} />

      {/* Egyenlőségi rovátkák */}
      {showTicks && (
        <>
          <EqualTick x1={px} y1={py} x2={ox} y2={oy} count={1} color={INDIGO} />
          <EqualTick x1={ox} y1={oy} x2={p1x} y2={p1y} count={1} color={PURPLE} />
        </>
      )}

      {/* Körzőív P'-nél */}
      {showCompassArc && variant === 'construction' && (
        <path
          d={`M ${c1x.toFixed(2)} ${c1y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${c2x.toFixed(2)} ${c2y.toFixed(2)}`}
          fill="none"
          stroke={PURPLE}
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
      )}

      {/* 180°-os forgatási ív (ha kért) */}
      {useRotation && (
        <g>
          <path
            d={`M ${rStartX.toFixed(2)} ${rStartY.toFixed(2)} A ${rotR.toFixed(2)} ${rotR.toFixed(2)} 0 0 1 ${rEndX.toFixed(2)} ${rEndY.toFixed(2)}`}
            fill="none"
            stroke={EMERALD}
            strokeWidth={2}
            strokeDasharray="5 3"
            markerEnd={`url(#${rotMarkerId})`}
            data-arrow-kind="rotation"
          />
          <text x={ox - 16} y={oy - rotR - 8} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
            180°
          </text>
        </g>
      )}

      {/* Távolságfeliratok */}
      {distLeft && (
        <text x={(px + ox) / 2 - 4} y={(py + oy) / 2 + 22} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
          {distLeft}
        </text>
      )}
      {distRight && (
        <text x={(ox + p1x) / 2 + 4} y={(oy + p1y) / 2 + 22} fontSize="12" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
          {distRight}
        </text>
      )}
      {totalDist && (
        <text x={ox} y={oy + 46} fontSize="12" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {totalDist}
        </text>
      )}

      {/* Pontok */}
      <circle cx={px} cy={py} r={4.5} fill={INDIGO} />
      <circle cx={ox} cy={oy} r={4.8} fill={ROSE} />
      <circle cx={p1x} cy={p1y} r={4.5} fill={PURPLE} />

      <text x={px - 10} y={py - 10} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
        {pointLabel}
      </text>
      <text x={ox} y={oy + 22} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>
        {centerLabel}
      </text>
      <text x={p1x + 10} y={p1y - 10} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
        {imageLabel}
      </text>

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 2. CentralReflectionTriangleFigure – Háromszög (és derékszögű háromszög) középpontos tükrözése
// ───────────────────────────────────────────────────────────────────────────

export interface CentralReflectionTriangleFigureProps {
  variant?: 'right-triangle' | 'general-triangle';
  showConstruction?: boolean;
  showRightAngles?: boolean;
  showTicks?: boolean;
  hideImageLabels?: boolean;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  angleA1?: string;
  angleB1?: string;
  angleC1?: string;
  sideAB?: string;
  sideA1B1?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralReflectionTriangleFigure({
  variant = 'right-triangle',
  showConstruction = true,
  showRightAngles = true,
  showTicks = false,
  hideImageLabels = false,
  angleA,
  angleB,
  angleC,
  angleA1,
  angleB1,
  angleC1,
  sideAB,
  sideA1B1,
  title,
  footer,
  ariaLabel = 'Háromszög középpontos tükrözése az O pontra',
  maxWidth = 480,
}: CentralReflectionTriangleFigureProps) {
  const W = 480;
  const H = title || footer ? 268 : 236;
  const ox = 240;
  const oy = title ? 132 : 118;

  const A = variant === 'right-triangle' ? { x: 88, y: oy + 52 } : { x: 82, y: oy + 46 };
  const B = variant === 'right-triangle' ? { x: 186, y: oy + 52 } : { x: 192, y: oy + 58 };
  const C = variant === 'right-triangle' ? { x: 88, y: oy - 48 } : { x: 122, y: oy - 50 };

  const refl = (p: { x: number; y: number }) => ({ x: 2 * ox - p.x, y: 2 * oy - p.y });
  const A1 = refl(A);
  const B1 = refl(B);
  const C1 = refl(C);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Szerkesztési szaggatott összekötők */}
      {showConstruction && (
        <g stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" opacity={0.75}>
          <line x1={A.x} y1={A.y} x2={A1.x} y2={A1.y} />
          <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} />
          <line x1={C.x} y1={C.y} x2={C1.x} y2={C1.y} />
        </g>
      )}

      {/* Eredeti ABC háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={FILL_SOFT_INDIGO}
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Kép A'B'C' háromszög */}
      <polygon
        points={`${A1.x},${A1.y} ${B1.x},${B1.y} ${C1.x},${C1.y}`}
        fill={FILL_SOFT_PURPLE}
        stroke={PURPLE}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Magyar derékszög-jelölések (ha derékszögű) */}
      {variant === 'right-triangle' && showRightAngles && (
        <>
          <RightAngleMark vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={14} color={INDIGO} />
          <RightAngleMark vx={A1.x} vy={A1.y} ux={B1.x - A1.x} uy={B1.y - A1.y} wx={C1.x - A1.x} wy={C1.y - A1.y} r={14} color={PURPLE} />
        </>
      )}

      {showTicks && (
        <>
          <EqualTick x1={A.x} y1={A.y} x2={B.x} y2={B.y} count={1} color={INDIGO} />
          <EqualTick x1={A1.x} y1={A1.y} x2={B1.x} y2={B1.y} count={1} color={PURPLE} />
          <EqualTick x1={B.x} y1={B.y} x2={C.x} y2={C.y} count={2} color={INDIGO} />
          <EqualTick x1={B1.x} y1={B1.y} x2={C1.x} y2={C1.y} count={2} color={PURPLE} />
        </>
      )}

      {/* Szögívek */}
      {angleA && (
        <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={22} labelR={36} color={INDIGO} label={angleA} />
      )}
      {angleB && (
        <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={A.x - B.x} wy={A.y - B.y} r={22} labelR={38} color={INDIGO} label={angleB} />
      )}
      {angleC && (
        <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={22} labelR={36} color={INDIGO} label={angleC} />
      )}
      {angleA1 && (
        <AngleArc vx={A1.x} vy={A1.y} ux={B1.x - A1.x} uy={B1.y - A1.y} wx={C1.x - A1.x} wy={C1.y - A1.y} r={22} labelR={36} color={PURPLE} label={angleA1} />
      )}
      {angleB1 && (
        <AngleArc vx={B1.x} vy={B1.y} ux={C1.x - B1.x} uy={C1.y - B1.y} wx={A1.x - B1.x} wy={A1.y - B1.y} r={22} labelR={38} color={PURPLE} label={angleB1} />
      )}
      {angleC1 && (
        <AngleArc vx={C1.x} vy={C1.y} ux={A1.x - C1.x} uy={A1.y - C1.y} wx={B1.x - C1.x} wy={B1.y - C1.y} r={22} labelR={36} color={PURPLE} label={angleC1} />
      )}

      {/* Oldalhossz-feliratok */}
      {sideAB && (
        <text x={(A.x + B.x) / 2} y={A.y + 18} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
          {sideAB}
        </text>
      )}
      {sideA1B1 && (
        <text x={(A1.x + B1.x) / 2} y={A1.y - 10} fontSize="12" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
          {sideA1B1}
        </text>
      )}

      {/* O középpont */}
      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} />
      <text x={ox + 2} y={oy - 10} fontSize="14" fontWeight="bold" textAnchor="middle" fill={ROSE}>
        O
      </text>

      {/* Csúcsbetűk */}
      <text x={A.x - 13} y={A.y + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>A</text>
      <text x={B.x + 12} y={B.y + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>B</text>
      <text x={C.x - 10} y={C.y - 8} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>C</text>

      {!hideImageLabels && (
        <>
          <text x={A1.x + 14} y={A1.y - 8} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>A'</text>
          <text x={B1.x - 14} y={B1.y - 8} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>B'</text>
          <text x={C1.x + 14} y={C1.y + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>C'</text>
        </>
      )}

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 3. CentralSymmetryShapesFigure – Középpontosan szimmetrikus és nem szimmetrikus síkidomok
// ───────────────────────────────────────────────────────────────────────────

export type SymmetryShapeKind =
  | 'parallelogram'
  | 'rectangle'
  | 'rhombus'
  | 'square'
  | 'regular-hexagon'
  | 'equilateral-triangle'
  | 'kite'
  | 'isosceles-trapezoid';

export interface CentralSymmetryShapesFigureProps {
  mode?: 'quad-comparison' | 'symmetry-contrast' | 'single';
  shape?: SymmetryShapeKind;
  showRightAngles?: boolean;
  showDiagonals?: boolean;
  showSymmetryAxes?: boolean;
  hideBadge?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralSymmetryShapesFigure({
  mode = 'quad-comparison',
  shape = 'rectangle',
  showRightAngles = true,
  showDiagonals = true,
  showSymmetryAxes = false,
  hideBadge = false,
  title,
  footer,
  ariaLabel = 'Középpontosan szimmetrikus és nem szimmetrikus alakzatok összehasonlítása',
  maxWidth = 480,
}: CentralSymmetryShapesFigureProps) {
  const W = 480;

  if (mode === 'quad-comparison') {
    const H = title || footer ? 276 : 242;
    const cy = title ? 114 : 98;
    const cards = [
      { cx: 66, name: 'Téglalap', badge: 'Középpontos ✓', ok: true },
      { cx: 182, name: 'Rombusz', badge: 'Középpontos ✓', ok: true },
      { cx: 298, name: 'Szab. hatszög', badge: 'Középpontos ✓', ok: true },
      { cx: 414, name: 'Szab. háromszög', badge: 'Nem középpontos ✗', ok: false },
    ];

    // 1. Téglalap (66, cy), 72x46
    const rx = 66;
    const rw = 36;
    const rh = 23;
    // 2. Rombusz (182, cy), dx=38, dy=26
    const rbx = 182;
    const rbdx = 38;
    const rbdy = 26;
    // 3. Szabályos hatszög (298, cy), R=32
    const hx = 298;
    const hr = 31;
    const hexPts = Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3;
      return `${(hx + hr * Math.cos(a)).toFixed(1)},${(cy + hr * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    // 4. Szabályos háromszög (414, cy)
    const tx = 414;
    const tTop = cy - 28;
    const tBot = cy + 24;
    const tHalf = 30;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {title && (
          <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        {/* 1. Téglalap */}
        <polygon
          points={`${rx - rw},${cy - rh} ${rx + rw},${cy - rh} ${rx + rw},${cy + rh} ${rx - rw},${cy + rh}`}
          fill={FILL_SOFT_INDIGO}
          stroke={INDIGO}
          strokeWidth={2}
        />
        <line x1={rx - rw} y1={cy - rh} x2={rx + rw} y2={cy + rh} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
        <line x1={rx + rw} y1={cy - rh} x2={rx - rw} y2={cy + rh} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
        <RightAngleMark vx={rx - rw} vy={cy + rh} ux={1} uy={0} wx={0} wy={-1} r={11} color={INDIGO} />
        <circle cx={rx} cy={cy} r={3.8} fill={ROSE} />
        <text x={rx + 8} y={cy - 6} fontSize="11.5" fontWeight="bold" fill={ROSE}>O</text>

        {/* 2. Rombusz */}
        <polygon
          points={`${rbx},${cy - rbdy} ${rbx + rbdx},${cy} ${rbx},${cy + rbdy} ${rbx - rbdx},${cy}`}
          fill={FILL_SOFT_PURPLE}
          stroke={PURPLE}
          strokeWidth={2}
        />
        <line x1={rbx - rbdx} y1={cy} x2={rbx + rbdx} y2={cy} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
        <line x1={rbx} y1={cy - rbdy} x2={rbx} y2={cy + rbdy} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
        <RightAngleMark vx={rbx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={10} color={PURPLE} />
        <circle cx={rbx} cy={cy} r={3.8} fill={ROSE} />
        <text x={rbx - 11} y={cy - 6} fontSize="11.5" fontWeight="bold" fill={ROSE}>O</text>

        {/* 3. Szabályos hatszög */}
        <polygon points={hexPts} fill={FILL_SOFT_EMERALD} stroke={EMERALD} strokeWidth={2} />
        {[0, 1, 2].map((i) => {
          const a = (i * Math.PI) / 3;
          return (
            <line
              key={i}
              x1={(hx + hr * Math.cos(a)).toFixed(1)}
              y1={(cy + hr * Math.sin(a)).toFixed(1)}
              x2={(hx - hr * Math.cos(a)).toFixed(1)}
              y2={(cy - hr * Math.sin(a)).toFixed(1)}
              stroke={MUTED}
              strokeWidth={1.1}
              strokeDasharray="3 3"
            />
          );
        })}
        <circle cx={hx} cy={cy} r={3.8} fill={ROSE} />
        <text x={hx + 9} y={cy - 7} fontSize="11.5" fontWeight="bold" fill={ROSE}>O</text>

        {/* 4. Szabályos háromszög (tengelyes IGEN, középpontos NEM) */}
        <polygon
          points={`${tx},${tTop} ${tx + tHalf},${tBot} ${tx - tHalf},${tBot}`}
          fill={FILL_SOFT_ROSE}
          stroke={ROSE}
          strokeWidth={2}
        />
        <line
          x1={tx}
          y1={tTop - 10}
          x2={tx}
          y2={tBot + 10}
          stroke={AMBER}
          strokeWidth={1.6}
          strokeDasharray="5 3"
          data-mirror-axis="true"
        />

        {/* Feliratok */}
        {cards.map((c) => (
          <g key={c.name}>
            <text x={c.cx} y={cy + 58} fontSize="12" fontWeight="bold" textAnchor="middle" fill={SLATE}>
              {c.name}
            </text>
            {!hideBadge && (
              <text
                x={c.cx}
                y={cy + 74}
                fontSize="10.5"
                fontWeight="bold"
                textAnchor="middle"
                fill={c.ok ? EMERALD : ROSE}
              >
                {c.badge}
              </text>
            )}
          </g>
        ))}

        {footer && (
          <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  if (mode === 'symmetry-contrast') {
    const H = title || footer ? 268 : 236;
    const cy = title ? 112 : 96;

    // 1. Általános paralelogramma (középpontos IGEN, tengelyes NEM)
    const px = 86;
    // 2. Téglalap (középpontos IGEN, tengelyes IGEN)
    const rx = 240;
    // 3. Deltoid (középpontos NEM, tengelyes IGEN)
    const kx = 394;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {title && (
          <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        {/* 1. Paralelogramma */}
        <polygon
          points={`${px - 34},${cy - 24} ${px + 48},${cy - 24} ${px + 34},${cy + 24} ${px - 48},${cy + 24}`}
          fill={FILL_SOFT_PURPLE}
          stroke={PURPLE}
          strokeWidth={2}
        />
        <line x1={px - 34} y1={cy - 24} x2={px + 34} y2={cy + 24} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
        <line x1={px + 48} y1={cy - 24} x2={px - 48} y2={cy + 24} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
        <circle cx={px} cy={cy} r={3.8} fill={ROSE} />
        <text x={px} y={cy + 50} fontSize="12" fontWeight="bold" textAnchor="middle" fill={SLATE}>Paralelogramma</text>
        {!hideBadge && (
          <>
            <text x={px} y={cy + 66} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>Középpontos: IGEN</text>
            <text x={px} y={cy + 81} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>Tengelyes: NEM</text>
          </>
        )}

        {/* 2. Téglalap */}
        <polygon
          points={`${rx - 40},${cy - 24} ${rx + 40},${cy - 24} ${rx + 40},${cy + 24} ${rx - 40},${cy + 24}`}
          fill={FILL_SOFT_INDIGO}
          stroke={INDIGO}
          strokeWidth={2}
        />
        <line x1={rx} y1={cy - 34} x2={rx} y2={cy + 34} stroke={AMBER} strokeWidth={1.5} strokeDasharray="5 3" data-mirror-axis="true" />
        <line x1={rx - 52} y1={cy} x2={rx + 52} y2={cy} stroke={AMBER} strokeWidth={1.5} strokeDasharray="5 3" data-mirror-axis="true" />
        <RightAngleMark vx={rx - 40} vy={cy + 24} ux={1} uy={0} wx={0} wy={-1} r={11} color={INDIGO} />
        <circle cx={rx} cy={cy} r={3.8} fill={ROSE} />
        <text x={rx} y={cy + 50} fontSize="12" fontWeight="bold" textAnchor="middle" fill={SLATE}>Téglalap</text>
        {!hideBadge && (
          <>
            <text x={rx} y={cy + 66} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>Középpontos: IGEN</text>
            <text x={rx} y={cy + 81} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>Tengelyes: IGEN (2)</text>
          </>
        )}

        {/* 3. Deltoid */}
        <polygon
          points={`${kx},${cy - 32} ${kx + 32},${cy - 4} ${kx},${cy + 34} ${kx - 32},${cy - 4}`}
          fill={FILL_SOFT_AMBER}
          stroke={AMBER}
          strokeWidth={2}
        />
        <line x1={kx} y1={cy - 42} x2={kx} y2={cy + 42} stroke={AMBER} strokeWidth={1.7} strokeDasharray="5 3" data-mirror-axis="true" />
        <line x1={kx - 32} y1={cy - 4} x2={kx + 32} y2={cy - 4} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
        <RightAngleMark vx={kx} vy={cy - 4} ux={1} uy={0} wx={0} wy={1} r={10} color={AMBER} />
        <text x={kx} y={cy + 50} fontSize="12" fontWeight="bold" textAnchor="middle" fill={SLATE}>Deltoid</text>
        {!hideBadge && (
          <>
            <text x={kx} y={cy + 66} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>Középpontos: NEM</text>
            <text x={kx} y={cy + 81} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>Tengelyes: IGEN (1)</text>
          </>
        )}

        {footer && (
          <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'single' mód: egyetlen síkidom kvízhez vagy kiemeléshez
  const H = title || footer ? 236 : 206;
  const cx = W / 2;
  const cy = title ? 116 : 102;

  const renderSingle = () => {
    switch (shape) {
      case 'parallelogram':
        return (
          <g>
            <polygon
              points={`${cx - 65},${cy - 42} ${cx + 95},${cy - 42} ${cx + 65},${cy + 42} ${cx - 95},${cy + 42}`}
              fill={FILL_SOFT_PURPLE}
              stroke={PURPLE}
              strokeWidth={2.2}
            />
            {showDiagonals && (
              <>
                <line x1={cx - 65} y1={cy - 42} x2={cx + 65} y2={cy + 42} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={cx + 95} y1={cy - 42} x2={cx - 95} y2={cy + 42} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <circle cx={cx} cy={cy} r={4} fill={ROSE} />
              </>
            )}
          </g>
        );
      case 'rectangle':
        return (
          <g>
            <polygon
              points={`${cx - 82},${cy - 44} ${cx + 82},${cy - 44} ${cx + 82},${cy + 44} ${cx - 82},${cy + 44}`}
              fill={FILL_SOFT_INDIGO}
              stroke={INDIGO}
              strokeWidth={2.2}
            />
            {showRightAngles && (
              <>
                <RightAngleMark vx={cx - 82} vy={cy + 44} ux={1} uy={0} wx={0} wy={-1} r={13} color={INDIGO} />
                <RightAngleMark vx={cx + 82} vy={cy - 44} ux={-1} uy={0} wx={0} wy={1} r={13} color={INDIGO} />
              </>
            )}
            {showDiagonals && (
              <>
                <line x1={cx - 82} y1={cy - 44} x2={cx + 82} y2={cy + 44} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={cx + 82} y1={cy - 44} x2={cx - 82} y2={cy + 44} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <circle cx={cx} cy={cy} r={4} fill={ROSE} />
              </>
            )}
          </g>
        );
      case 'rhombus':
        return (
          <g>
            <polygon
              points={`${cx},${cy - 54} ${cx + 88},${cy} ${cx},${cy + 54} ${cx - 88},${cy}`}
              fill={FILL_SOFT_PURPLE}
              stroke={PURPLE}
              strokeWidth={2.2}
            />
            {showDiagonals && (
              <>
                <line x1={cx - 88} y1={cy} x2={cx + 88} y2={cy} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={cx} y1={cy - 54} x2={cx} y2={cy + 54} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                {showRightAngles && <RightAngleMark vx={cx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={13} color={PURPLE} />}
                <circle cx={cx} cy={cy} r={4} fill={ROSE} />
              </>
            )}
          </g>
        );
      case 'square':
        return (
          <g>
            <polygon
              points={`${cx - 50},${cy - 50} ${cx + 50},${cy - 50} ${cx + 50},${cy + 50} ${cx - 50},${cy + 50}`}
              fill={FILL_SOFT_EMERALD}
              stroke={EMERALD}
              strokeWidth={2.2}
            />
            {showRightAngles && <RightAngleMark vx={cx - 50} vy={cy + 50} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />}
            {showDiagonals && (
              <>
                <line x1={cx - 50} y1={cy - 50} x2={cx + 50} y2={cy + 50} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={cx + 50} y1={cy - 50} x2={cx - 50} y2={cy + 50} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <circle cx={cx} cy={cy} r={4} fill={ROSE} />
              </>
            )}
          </g>
        );
      case 'regular-hexagon': {
        const R = 56;
        const pts = Array.from({ length: 6 }, (_, i) => {
          const a = (i * Math.PI) / 3;
          return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
        }).join(' ');
        return (
          <g>
            <polygon points={pts} fill={FILL_SOFT_EMERALD} stroke={EMERALD} strokeWidth={2.2} />
            {showDiagonals &&
              [0, 1, 2].map((i) => {
                const a = (i * Math.PI) / 3;
                return (
                  <line
                    key={i}
                    x1={(cx + R * Math.cos(a)).toFixed(1)}
                    y1={(cy + R * Math.sin(a)).toFixed(1)}
                    x2={(cx - R * Math.cos(a)).toFixed(1)}
                    y2={(cy - R * Math.sin(a)).toFixed(1)}
                    stroke={MUTED}
                    strokeWidth={1.3}
                    strokeDasharray="4 4"
                  />
                );
              })}
            <circle cx={cx} cy={cy} r={4} fill={ROSE} />
          </g>
        );
      }
      case 'equilateral-triangle':
        return (
          <g>
            <polygon
              points={`${cx},${cy - 54} ${cx + 62},${cy + 46} ${cx - 62},${cy + 46}`}
              fill={FILL_SOFT_ROSE}
              stroke={ROSE}
              strokeWidth={2.2}
            />
            {showSymmetryAxes && (
              <line x1={cx} y1={cy - 66} x2={cx} y2={cy + 60} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 3" data-mirror-axis="true" />
            )}
          </g>
        );
      case 'kite':
        return (
          <g>
            <polygon
              points={`${cx},${cy - 56} ${cx + 56},${cy - 10} ${cx},${cy + 58} ${cx - 56},${cy - 10}`}
              fill={FILL_SOFT_AMBER}
              stroke={AMBER}
              strokeWidth={2.2}
            />
            {showDiagonals && (
              <>
                <line x1={cx} y1={cy - 56} x2={cx} y2={cy + 58} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={cx - 56} y1={cy - 10} x2={cx + 56} y2={cy - 10} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
                {showRightAngles && <RightAngleMark vx={cx} vy={cy - 10} ux={1} uy={0} wx={0} wy={1} r={12} color={AMBER} />}
              </>
            )}
            {showSymmetryAxes && (
              <line x1={cx} y1={cy - 66} x2={cx} y2={cy + 68} stroke={AMBER} strokeWidth={1.7} strokeDasharray="5 3" data-mirror-axis="true" />
            )}
          </g>
        );
      case 'isosceles-trapezoid':
        return (
          <g>
            <polygon
              points={`${cx - 46},${cy - 44} ${cx + 46},${cy - 44} ${cx + 86},${cy + 44} ${cx - 86},${cy + 44}`}
              fill={FILL_SOFT_AMBER}
              stroke={AMBER}
              strokeWidth={2.2}
            />
            <EqualTick x1={cx - 46} y1={cy - 44} x2={cx - 86} y2={cy + 44} count={1} color={AMBER} />
            <EqualTick x1={cx + 46} y1={cy - 44} x2={cx + 86} y2={cy + 44} count={1} color={AMBER} />
            {showSymmetryAxes && (
              <line x1={cx} y1={cy - 58} x2={cx} y2={cy + 58} stroke={AMBER} strokeWidth={1.7} strokeDasharray="5 3" data-mirror-axis="true" />
            )}
          </g>
        );
    }
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}
      {renderSingle()}
      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 4. ParallelogramSymmetryFigure – A paralelogramma tulajdonságai a középpontos szimmetriából
// ───────────────────────────────────────────────────────────────────────────

export interface ParallelogramSymmetryFigureProps {
  showDiagonals?: boolean;
  showSideTicks?: boolean;
  showDiagTicks?: boolean;
  showAngleArcs?: boolean;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  angleD?: string;
  labelAB?: string;
  labelCD?: string;
  labelAD?: string;
  labelBC?: string;
  labelAO?: string;
  labelOC?: string;
  labelBO?: string;
  labelOD?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function ParallelogramSymmetryFigure({
  showDiagonals = true,
  showSideTicks = false,
  showDiagTicks = true,
  showAngleArcs = true,
  angleA,
  angleB,
  angleC,
  angleD,
  labelAB,
  labelCD,
  labelAD,
  labelBC,
  labelAO,
  labelOC,
  labelBO,
  labelOD,
  title,
  footer,
  ariaLabel = 'Paralelogramma középpontos szimmetriája az átlók O metszéspontjára',
  maxWidth = 480,
}: ParallelogramSymmetryFigureProps) {
  const W = 480;
  const H = title || footer ? 268 : 236;
  const cy = title ? 128 : 114;
  const cx = 240;

  // Paralelogramma: A (bal lent), B (jobb lent), C (jobb fent), D (bal fent)
  const A = { x: cx - 128, y: cy + 56 };
  const B = { x: cx + 72, y: cy + 56 };
  const C = { x: cx + 128, y: cy - 56 };
  const D = { x: cx - 72, y: cy - 56 };
  const O = { x: cx, y: cy };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={FILL_SOFT_PURPLE}
        stroke={SLATE}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {showDiagonals && (
        <g>
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={1.7} strokeDasharray="6 4" />
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={EMERALD} strokeWidth={1.7} strokeDasharray="6 4" />
          {showDiagTicks && (
            <>
              <EqualTick x1={A.x} y1={A.y} x2={O.x} y2={O.y} count={1} color={INDIGO} />
              <EqualTick x1={O.x} y1={O.y} x2={C.x} y2={C.y} count={1} color={INDIGO} />
              <EqualTick x1={B.x} y1={B.y} x2={O.x} y2={O.y} count={2} color={EMERALD} />
              <EqualTick x1={O.x} y1={O.y} x2={D.x} y2={D.y} count={2} color={EMERALD} />
            </>
          )}
          <circle cx={O.x} cy={O.y} r={4.5} fill={ROSE} />
          <text x={O.x} y={O.y - 12} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>
        </g>
      )}

      {showSideTicks && (
        <>
          <EqualTick x1={A.x} y1={A.y} x2={B.x} y2={B.y} count={1} color={PURPLE} />
          <EqualTick x1={D.x} y1={D.y} x2={C.x} y2={C.y} count={1} color={PURPLE} />
          <EqualTick x1={A.x} y1={A.y} x2={D.x} y2={D.y} count={2} color={AMBER} />
          <EqualTick x1={B.x} y1={B.y} x2={C.x} y2={C.y} count={2} color={AMBER} />
        </>
      )}

      {/* Szögek */}
      {showAngleArcs && angleA && (
        <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={D.x - A.x} wy={D.y - A.y} r={26} labelR={43} color={PURPLE} label={angleA} />
      )}
      {showAngleArcs && angleC && (
        <AngleArc vx={C.x} vy={C.y} ux={D.x - C.x} uy={D.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={26} labelR={43} color={PURPLE} label={angleC} />
      )}
      {showAngleArcs && angleB && (
        <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={A.x - B.x} wy={A.y - B.y} r={24} labelR={40} doubleArc color={AMBER} label={angleB} />
      )}
      {showAngleArcs && angleD && (
        <AngleArc vx={D.x} vy={D.y} ux={A.x - D.x} uy={A.y - D.y} wx={C.x - D.x} wy={C.y - D.y} r={24} labelR={40} doubleArc color={AMBER} label={angleD} />
      )}

      {/* Oldal- és átlófél-feliratok */}
      {labelAB && <text x={(A.x + B.x) / 2} y={A.y + 19} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>{labelAB}</text>}
      {labelCD && <text x={(C.x + D.x) / 2} y={C.y - 10} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>{labelCD}</text>}
      {labelAD && <text x={(A.x + D.x) / 2 - 22} y={(A.y + D.y) / 2} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>{labelAD}</text>}
      {labelBC && <text x={(B.x + C.x) / 2 + 22} y={(B.y + C.y) / 2} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>{labelBC}</text>}

      {labelAO && <text x={(A.x + O.x) / 2 - 4} y={(A.y + O.y) / 2 - 9} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>{labelAO}</text>}
      {labelOC && <text x={(O.x + C.x) / 2 - 4} y={(O.y + C.y) / 2 - 9} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>{labelOC}</text>}
      {labelBO && <text x={(B.x + O.x) / 2 + 12} y={(B.y + O.y) / 2 - 6} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>{labelBO}</text>}
      {labelOD && <text x={(O.x + D.x) / 2 - 12} y={(O.y + D.y) / 2 + 12} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>{labelOD}</text>}

      {/* Csúcsbetűk */}
      <text x={A.x - 14} y={A.y + 14} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>A</text>
      <text x={B.x + 14} y={B.y + 14} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>B</text>
      <text x={C.x + 14} y={C.y - 8} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
      <text x={D.x - 14} y={D.y - 8} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>D</text>

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 5. CentralSegmentParallelogramFigure – Szakasz tükörképe → párhuzamos, egyenlő szakasz & paralelogramma
// ───────────────────────────────────────────────────────────────────────────

export interface CentralSegmentParallelogramFigureProps {
  showParallelogramEdges?: boolean;
  showRightAngleAtO?: boolean;
  labelAB?: string;
  labelA1B1?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralSegmentParallelogramFigure({
  showParallelogramEdges = true,
  showRightAngleAtO = false,
  labelAB = 'AB',
  labelA1B1 = "A'B'",
  title,
  footer,
  ariaLabel = 'Szakasz középpontos tükörképe párhuzamos és egyenlő hosszúságú az eredetivel',
  maxWidth = 480,
}: CentralSegmentParallelogramFigureProps) {
  const W = 480;
  const H = title || footer ? 256 : 224;
  const ox = 240;
  const oy = title ? 126 : 112;

  // Ha showRightAngleAtO, válasszunk merőleges és egyenlő OA, OB átlófeleket (téglalap!)
  const A = showRightAngleAtO ? { x: ox - 70, y: oy - 70 } : { x: ox - 115, y: oy - 48 };
  const B = showRightAngleAtO ? { x: ox + 70, y: oy - 70 } : { x: ox + 65, y: oy - 62 };
  const A1 = { x: 2 * ox - A.x, y: 2 * oy - A.y };
  const B1 = { x: 2 * ox - B.x, y: 2 * oy - B.y };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {showParallelogramEdges && (
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${A1.x},${A1.y} ${B1.x},${B1.y}`}
          fill={FILL_SOFT_EMERALD}
          stroke={EMERALD}
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />
      )}

      {/* Átlók AA' és BB' */}
      <line x1={A.x} y1={A.y} x2={A1.x} y2={A1.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />

      {showRightAngleAtO && (
        <RightAngleMark vx={ox} vy={oy} ux={A.x - ox} uy={A.y - oy} wx={B.x - ox} wy={B.y - oy} r={13} color={ROSE} />
      )}

      {/* AB és A'B' szakaszok */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />
      <line x1={A1.x} y1={A1.y} x2={B1.x} y2={B1.y} stroke={PURPLE} strokeWidth={3} strokeLinecap="round" />

      <EqualTick x1={A.x} y1={A.y} x2={B.x} y2={B.y} count={1} color={INDIGO} />
      <EqualTick x1={A1.x} y1={A1.y} x2={B1.x} y2={B1.y} count={1} color={PURPLE} />

      {labelAB && (
        <text x={(A.x + B.x) / 2} y={A.y - 12} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
          {labelAB}
        </text>
      )}
      {labelA1B1 && (
        <text x={(A1.x + B1.x) / 2} y={A1.y + 20} fontSize="12" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
          {labelA1B1}
        </text>
      )}

      {/* Csúcsok és O */}
      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <circle cx={A1.x} cy={A1.y} r={4} fill={PURPLE} />
      <circle cx={B1.x} cy={B1.y} r={4} fill={PURPLE} />
      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} />

      <text x={A.x - 13} y={A.y - 6} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>A</text>
      <text x={B.x + 13} y={B.y - 6} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>B</text>
      <text x={A1.x + 14} y={A1.y + 15} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>A'</text>
      <text x={B1.x - 14} y={B1.y + 15} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>B'</text>
      <text x={ox + 14} y={oy + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 6. CentralQuizGridFigure – Négyzethálós kvíz- és példaábra (szabályos rács <line>-okkal)
// ───────────────────────────────────────────────────────────────────────────

export interface GridPointItem {
  pos: [number, number];
  label: string;
  color?: string;
  dx?: number;
  dy?: number;
}

export interface GridSegmentItem {
  from: [number, number];
  to: [number, number];
  color?: string;
  dashed?: boolean;
  width?: number;
}

export interface CentralQuizGridFigureProps {
  cols?: number;
  rows?: number;
  center?: [number, number];
  centerLabel?: string;
  polygon?: [number, number][];
  imagePolygon?: [number, number][];
  segments?: GridSegmentItem[];
  points?: GridPointItem[];
  rightAngles?: { vertex: [number, number]; u: [number, number]; w: [number, number]; color?: string }[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralQuizGridFigure({
  cols = 10,
  rows = 6,
  center,
  centerLabel = 'O',
  polygon,
  imagePolygon,
  segments,
  points,
  rightAngles,
  title,
  footer,
  ariaLabel = 'Középpontos tükrözés négyzethálón',
  maxWidth = 440,
}: CentralQuizGridFigureProps) {
  const u = 32;
  const padX = 28;
  const padTop = title ? 38 : 18;
  const padBot = footer ? 32 : 18;
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBot;
  const X = (gx: number) => padX + gx * u;
  const Y = (gy: number) => padTop + gy * u;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Négyzetháló (<line> elemekkel, kis <rect> nélkül) */}
      <g stroke={GRID} strokeWidth={1.1}>
        {Array.from({ length: cols + 1 }, (_, i) => (
          <line key={`v-${i}`} x1={X(i)} y1={Y(0)} x2={X(i)} y2={Y(rows)} />
        ))}
        {Array.from({ length: rows + 1 }, (_, j) => (
          <line key={`h-${j}`} x1={X(0)} y1={Y(j)} x2={X(cols)} y2={Y(j)} />
        ))}
      </g>

      {/* Eredeti sokszög */}
      {polygon && polygon.length >= 3 && (
        <polygon
          points={polygon.map(([gx, gy]) => `${X(gx)},${Y(gy)}`).join(' ')}
          fill={FILL_SOFT_INDIGO}
          stroke={INDIGO}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      )}

      {/* Kép sokszög */}
      {imagePolygon && imagePolygon.length >= 3 && (
        <polygon
          points={imagePolygon.map(([gx, gy]) => `${X(gx)},${Y(gy)}`).join(' ')}
          fill={FILL_SOFT_PURPLE}
          stroke={PURPLE}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      )}

      {/* Extra szakaszok */}
      {segments?.map((seg, idx) => (
        <line
          key={idx}
          x1={X(seg.from[0])}
          y1={Y(seg.from[1])}
          x2={X(seg.to[0])}
          y2={Y(seg.to[1])}
          stroke={seg.color ?? SLATE}
          strokeWidth={seg.width ?? 2}
          strokeDasharray={seg.dashed ? '5 4' : undefined}
          strokeLinecap="round"
        />
      ))}

      {/* Derékszögek */}
      {rightAngles?.map((ra, idx) => (
        <RightAngleMark
          key={idx}
          vx={X(ra.vertex[0])}
          vy={Y(ra.vertex[1])}
          ux={ra.u[0]}
          uy={ra.u[1]}
          wx={ra.w[0]}
          wy={ra.w[1]}
          r={12}
          color={ra.color ?? INDIGO}
        />
      ))}

      {/* Középpont */}
      {center && (
        <g>
          <circle cx={X(center[0])} cy={Y(center[1])} r={5} fill={ROSE} />
          <text x={X(center[0]) + 10} y={Y(center[1]) - 8} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>
            {centerLabel}
          </text>
        </g>
      )}

      {/* Jelölt pontok */}
      {points?.map((pt, idx) => {
        const cx = X(pt.pos[0]);
        const cy = Y(pt.pos[1]);
        const col = pt.color ?? SLATE;
        return (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={4.2} fill={col} />
            <text
              x={cx + (pt.dx ?? 0)}
              y={cy + (pt.dy ?? -10)}
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
              fill={col}
            >
              {pt.label}
            </text>
          </g>
        );
      })}

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 7. CentralFixLinesFigure – Fixpont (O), fix egyenesek (O-n átmenők) és párhuzamos kép (e ∥ e')
// ───────────────────────────────────────────────────────────────────────────

export interface CentralFixLinesFigureProps {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralFixLinesFigure({
  title,
  footer,
  ariaLabel = 'Fix egyenesek és nem O-n átmenő egyenes középpontos tükörképe',
  maxWidth = 480,
}: CentralFixLinesFigureProps) {
  const W = 480;
  const H = title || footer ? 268 : 236;
  const ox = 240;
  const oy = title ? 132 : 118;

  // Vízszintes párhuzamos egyenespár e (fent) és e' (lent), O-tól d = 54 távolságra
  const d = 54;
  const ey = oy - d;
  const e1y = oy + d;

  // O-n átmenő ferde fix egyenes f: meredeksége -0.45
  const fx1 = ox - 165;
  const fy1 = oy + 62;
  const fx2 = ox + 165;
  const fy2 = oy - 62;

  // Két pont az f egyenesen, amelyek helyet cserélnek
  const Q = { x: ox - 105, y: oy + 39.5 };
  const Q1 = { x: ox + 105, y: oy - 39.5 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* O-n átmenő fix egyenes f */}
      <line x1={fx1} y1={fy1} x2={fx2} y2={fy2} stroke={EMERALD} strokeWidth={2.2} />
      <text x={fx2 + 12} y={fy2 + 4} fontSize="13" fontWeight="bold" fill={EMERALD}>f = f&apos;</text>

      {/* e és e' párhuzamos egyenesek */}
      <line x1={58} y1={ey} x2={422} y2={ey} stroke={INDIGO} strokeWidth={2.4} />
      <text x={432} y={ey + 4} fontSize="13.5" fontWeight="bold" fill={INDIGO}>e</text>

      <line x1={58} y1={e1y} x2={422} y2={e1y} stroke={PURPLE} strokeWidth={2.4} />
      <text x={432} y={e1y + 4} fontSize="13.5" fontWeight="bold" fill={PURPLE}>e&apos;</text>

      {/* Merőleges távolság O-tól e-hez és e'-höz */}
      <line x1={ox} y1={ey} x2={ox} y2={e1y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <RightAngleMark vx={ox} vy={ey} ux={1} uy={0} wx={0} wy={1} r={12} color={INDIGO} />
      <RightAngleMark vx={ox} vy={e1y} ux={1} uy={0} wx={0} wy={-1} r={12} color={PURPLE} />
      <EqualTick x1={ox} y1={ey} x2={ox} y2={oy} count={1} color={INDIGO} />
      <EqualTick x1={ox} y1={oy} x2={ox} y2={e1y} count={1} color={PURPLE} />

      <text x={ox - 16} y={(ey + oy) / 2 + 4} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INDIGO}>d</text>
      <text x={ox - 16} y={(oy + e1y) / 2 + 4} fontSize="12" fontWeight="bold" textAnchor="middle" fill={PURPLE}>d</text>

      {/* Pontok Q és Q' az f fix egyenesen */}
      <circle cx={Q.x} cy={Q.y} r={4} fill={EMERALD} />
      <text x={Q.x - 4} y={Q.y + 17} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>Q</text>
      <circle cx={Q1.x} cy={Q1.y} r={4} fill={EMERALD} />
      <text x={Q1.x + 6} y={Q1.y - 10} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>Q&apos;</text>

      {/* O középpont */}
      <circle cx={ox} cy={oy} r={4.8} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={ox + 15} y={oy + 15} fontSize="14" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 8. CentralAngleAlternateFigure – Váltószögek és egybevágó háromszögek középpontos tükrözésnél
// ───────────────────────────────────────────────────────────────────────────

export interface CentralAngleAlternateFigureProps {
  angleA?: string;
  angleA1?: string;
  angleB?: string;
  angleO?: string;
  labelAB?: string;
  labelA1B1?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralAngleAlternateFigure({
  angleA = 'α',
  angleA1 = 'α',
  angleB,
  angleO,
  labelAB = 'a',
  labelA1B1 = 'a',
  title,
  footer,
  ariaLabel = 'Szögszámítás és váltószögek középpontos tükrözéssel',
  maxWidth = 480,
}: CentralAngleAlternateFigureProps) {
  const W = 480;
  const H = title || footer ? 268 : 236;
  const ox = 240;
  const oy = title ? 132 : 118;

  // OAB és OA'B' egybevágó háromszögek
  const A = { x: ox - 135, y: oy - 56 };
  const B = { x: ox + 35, y: oy - 56 };
  const A1 = { x: 2 * ox - A.x, y: 2 * oy - A.y };
  const B1 = { x: 2 * ox - B.x, y: 2 * oy - B.y };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* OAB és OA'B' háromszögek */}
      <polygon points={`${ox},${oy} ${A.x},${A.y} ${B.x},${B.y}`} fill={FILL_SOFT_INDIGO} stroke="none" />
      <polygon points={`${ox},${oy} ${A1.x},${A1.y} ${B1.x},${B1.y}`} fill={FILL_SOFT_PURPLE} stroke="none" />

      {/* Párhuzamos AB és A'B' szakaszok */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={A1.x} y1={A1.y} x2={B1.x} y2={B1.y} stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Átmetsző egyenesek AA' és BB' */}
      <line x1={A.x} y1={A.y} x2={A1.x} y2={A1.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} stroke={SLATE} strokeWidth={1.8} />

      {/* Egyenlőségi rovátkák */}
      <EqualTick x1={A.x} y1={A.y} x2={ox} y2={oy} count={1} color={SLATE} />
      <EqualTick x1={ox} y1={oy} x2={A1.x} y2={A1.y} count={1} color={SLATE} />
      <EqualTick x1={B.x} y1={B.y} x2={ox} y2={oy} count={2} color={EMERALD} />
      <EqualTick x1={ox} y1={oy} x2={B1.x} y2={B1.y} count={2} color={EMERALD} />

      {/* Váltószögek A-nál és A'-nél */}
      {angleA && (
        <AngleArc
          vx={A.x}
          vy={A.y}
          ux={B.x - A.x}
          uy={B.y - A.y}
          wx={ox - A.x}
          wy={oy - A.y}
          r={28}
          labelR={45}
          color={ROSE}
          label={angleA}
          fill={FILL_SOFT_ROSE}
        />
      )}
      {angleA1 && (
        <AngleArc
          vx={A1.x}
          vy={A1.y}
          ux={B1.x - A1.x}
          uy={B1.y - A1.y}
          wx={ox - A1.x}
          wy={oy - A1.y}
          r={28}
          labelR={45}
          color={ROSE}
          label={angleA1}
          fill={FILL_SOFT_ROSE}
        />
      )}
      {angleB && (
        <AngleArc
          vx={B.x}
          vy={B.y}
          ux={A.x - B.x}
          uy={A.y - B.y}
          wx={ox - B.x}
          wy={oy - B.y}
          r={22}
          labelR={38}
          doubleArc
          color={AMBER}
          label={angleB}
        />
      )}
      {angleO && (
        <AngleArc
          vx={ox}
          vy={oy}
          ux={A.x - ox}
          uy={A.y - oy}
          wx={B.x - ox}
          wy={B.y - oy}
          r={22}
          labelR={36}
          color={EMERALD}
          label={angleO}
        />
      )}

      {/* Szakaszfeliratok */}
      {labelAB && (
        <text x={(A.x + B.x) / 2} y={A.y - 10} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
          {labelAB}
        </text>
      )}
      {labelA1B1 && (
        <text x={(A1.x + B1.x) / 2} y={A1.y + 18} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
          {labelA1B1}
        </text>
      )}

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <circle cx={A1.x} cy={A1.y} r={4} fill={PURPLE} />
      <circle cx={B1.x} cy={B1.y} r={4} fill={PURPLE} />
      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />

      <text x={A.x - 13} y={A.y - 6} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>A</text>
      <text x={B.x + 13} y={B.y - 6} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>B</text>
      <text x={A1.x + 14} y={A1.y + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>A&apos;</text>
      <text x={B1.x - 14} y={B1.y + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>B&apos;</text>
      <text x={ox + 16} y={oy + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 9. TwoPerpendicularAxesFigure – Két merőleges tengelyre való tükrözés = középpontos tükrözés O-ra
// ───────────────────────────────────────────────────────────────────────────

export interface TwoPerpendicularAxesFigureProps {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function TwoPerpendicularAxesFigure({
  title,
  footer,
  ariaLabel = 'Két merőleges tengelyre való egymás utáni tükrözés egyenlő a metszéspontra való középpontos tükrözéssel',
  maxWidth = 480,
}: TwoPerpendicularAxesFigureProps) {
  const uid = useId().replace(/:/g, '');
  const rotId = `perp-rot-${uid}`;
  const W = 480;
  const H = title || footer ? 276 : 244;
  const ox = 240;
  const oy = title ? 138 : 122;

  const P = { x: ox - 110, y: oy - 56 };
  const P1 = { x: ox + 110, y: oy - 56 }; // t1 függőleges tengelyre tükrözve
  const P2 = { x: ox + 110, y: oy + 56 }; // t2 vízszintes tengelyre tükrözve (= középpontos tükörkép O-ra!)

  const r = Math.hypot(P.x - ox, P.y - oy);
  const rotR = r * 0.56;
  const sx = ox + rotR * ((P.x - ox) / r);
  const sy = oy + rotR * ((P.y - oy) / r);
  const ex = ox + rotR * ((P2.x - ox) / r);
  const ey = oy + rotR * ((P2.y - oy) / r);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={rotId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 2 L 9 5 L 1 8 z" fill={EMERALD} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* t1 (függőleges) és t2 (vízszintes) merőleges tükörtengelyek */}
      <line x1={ox} y1={title ? 42 : 24} x2={ox} y2={H - (footer ? 32 : 18)} stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" data-mirror-axis="true" />
      <line x1={62} y1={oy} x2={418} y2={oy} stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" data-mirror-axis="true" />
      <text x={ox + 12} y={title ? 54 : 36} fontSize="13" fontWeight="bold" fill={AMBER}>t₁</text>
      <text x={426} y={oy + 4} fontSize="13" fontWeight="bold" fill={AMBER}>t₂</text>

      {/* Derékszög a két tengely metszéspontjánál (O) */}
      <RightAngleMark vx={ox} vy={oy} ux={1} uy={0} wx={0} wy={-1} r={14} color={AMBER} />

      {/* 1. tükrözés P -> P1 (t1-re) */}
      <line x1={P.x} y1={P.y} x2={P1.x} y2={P1.y} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngleMark vx={ox} vy={P.y} ux={-1} uy={0} wx={0} wy={1} r={10} color={INDIGO} />
      <EqualTick x1={P.x} y1={P.y} x2={ox} y2={P.y} count={1} color={INDIGO} />
      <EqualTick x1={ox} y1={P.y} x2={P1.x} y2={P1.y} count={1} color={INDIGO} />

      {/* 2. tükrözés P1 -> P' (t2-re) */}
      <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngleMark vx={P1.x} vy={oy} ux={-1} uy={0} wx={0} wy={-1} r={10} color={PURPLE} />
      <EqualTick x1={P1.x} y1={P1.y} x2={P1.x} y2={oy} count={2} color={PURPLE} />
      <EqualTick x1={P1.x} y1={oy} x2={P2.x} y2={P2.y} count={2} color={PURPLE} />

      {/* Közvetlen P - O - P' összekötés */}
      <line x1={P.x} y1={P.y} x2={P2.x} y2={P2.y} stroke={EMERALD} strokeWidth={2.2} />

      {/* 180°-os forgatási ív P-ből P'-be O körül */}
      <path
        d={`M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${rotR.toFixed(2)} ${rotR.toFixed(2)} 0 0 0 ${ex.toFixed(2)} ${ey.toFixed(2)}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={1.8}
        strokeDasharray="4 3"
        markerEnd={`url(#${rotId})`}
        data-arrow-kind="rotation"
      />
      <text x={ox - rotR - 14} y={oy + 24} fontSize="12" fontWeight="bold" textAnchor="middle" fill={EMERALD}>180°</text>

      {/* Pontok */}
      <circle cx={P.x} cy={P.y} r={4.5} fill={INDIGO} />
      <circle cx={P1.x} cy={P1.y} r={4.5} fill={MUTED} />
      <circle cx={P2.x} cy={P2.y} r={4.5} fill={PURPLE} />
      <circle cx={ox} cy={oy} r={4.8} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />

      <text x={P.x - 13} y={P.y - 8} fontSize="14" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>
      <text x={P1.x + 14} y={P1.y - 8} fontSize="14" fontWeight="bold" textAnchor="middle" fill={MUTED}>P₁</text>
      <text x={P2.x + 14} y={P2.y + 15} fontSize="14" fontWeight="bold" textAnchor="middle" fill={PURPLE}>P&apos;</text>
      <text x={ox - 14} y={oy + 16} fontSize="14" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 10. CentralLettersSymmetryFigure – Négyes szimmetria-osztályozás nagybetűkkel (N, H, A, F)
// ───────────────────────────────────────────────────────────────────────────

export interface CentralLettersSymmetryFigureProps {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CentralLettersSymmetryFigure({
  title,
  footer,
  ariaLabel = 'Nagybetűk szimmetria-osztályozása: csak középpontos, mindkettő, csak tengelyes, egyik sem',
  maxWidth = 480,
}: CentralLettersSymmetryFigureProps) {
  const W = 480;
  const H = title || footer ? 248 : 216;
  const cy = title ? 108 : 92;
  const items = [
    { cx: 66, letter: 'N', central: true, axial: false, color: PURPLE },
    { cx: 182, letter: 'H', central: true, axial: true, color: EMERALD },
    { cx: 298, letter: 'A', central: false, axial: true, color: INDIGO },
    { cx: 414, letter: 'F', central: false, axial: false, color: SLATE },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {items.map((it) => (
        <g key={it.letter}>
          {/* Segéd tengelyek, ha tengelyesen szimmetrikus */}
          {it.letter === 'H' && (
            <>
              <line x1={it.cx} y1={cy - 40} x2={it.cx} y2={cy + 36} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" data-mirror-axis="true" />
              <line x1={it.cx - 34} y1={cy - 2} x2={it.cx + 34} y2={cy - 2} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" data-mirror-axis="true" />
            </>
          )}
          {it.letter === 'A' && (
            <line x1={it.cx} y1={cy - 40} x2={it.cx} y2={cy + 36} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" data-mirror-axis="true" />
          )}

          {/* Nagybetű */}
          <text
            x={it.cx}
            y={cy + 20}
            fontSize="60"
            fontWeight="bold"
            textAnchor="middle"
            fill={it.color}
            fontFamily="sans-serif"
          >
            {it.letter}
          </text>

          {/* Szimmetriaközéppont pontja */}
          {it.central && <circle cx={it.cx} cy={cy - 2} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />}

          {/* Címkék */}
          <text x={it.cx} y={cy + 54} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={it.central ? EMERALD : ROSE}>
            Középpontos: {it.central ? '✓' : '✗'}
          </text>
          <text x={it.cx} y={cy + 70} fontSize="10.5" fontWeight="bold" textAnchor="middle" fill={it.axial ? EMERALD : ROSE}>
            Tengelyes: {it.axial ? '✓' : '✗'}
          </text>
        </g>
      ))}

      {footer && (
        <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}
