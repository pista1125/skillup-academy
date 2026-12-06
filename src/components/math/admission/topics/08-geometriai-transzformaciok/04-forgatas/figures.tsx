import { useId } from 'react';

/**
 * 8.4 Forgatás – altéma-specifikus egyedi SVG geometriai ábrák.
 * Szigorú magyar jelölés:
 *  - Minden derékszög kizárólag negyedkörív + belső pont (RightAngleMark, data-right-angle="mark").
 *  - Tilos kis (<=24×24) vagy elforgatott <rect>.
 *  - Egyeneseken, félegyeneseken, szakaszokon SOHA nincs nyíl.
 *  - Nyíl kizárólag forgatási irányíven (data-arrow-kind="rotation", <marker> + markerEnd, orient="auto").
 */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

const FILL_SOFT_PURPLE = 'rgba(124, 58, 237, 0.10)';
const FILL_SOFT_INDIGO = 'rgba(79, 70, 229, 0.11)';
const FILL_SOFT_EMERALD = 'rgba(5, 150, 105, 0.11)';
const FILL_SOFT_AMBER = 'rgba(217, 119, 6, 0.11)';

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

/** Szögív két irányvektor közötti kisebb (< 180°) szöghöz, opcionális felirattal. */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 26,
  color = PURPLE,
  label,
  labelR,
  ticks = 0,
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
  ticks?: 0 | 1 | 2;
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

  const tx = -by;
  const ty = bx;
  const lr = labelR ?? r + 15;
  const lx = vx + lr * bx;
  const ly = vy + lr * by;

  const tickOffsets = ticks === 1 ? [0] : ticks === 2 ? [-2.6, 2.6] : [];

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
      {tickOffsets.map((off, idx) => {
        const cx = vx + r * bx + off * tx;
        const cy = vy + r * by + off * ty;
        return (
          <line
            key={idx}
            x1={(cx - 4.2 * bx).toFixed(2)}
            y1={(cy - 4.2 * by).toFixed(2)}
            x2={(cx + 4.2 * bx).toFixed(2)}
            y2={(cy + 4.2 * by).toFixed(2)}
            stroke={color}
            strokeWidth={1.6}
          />
        );
      })}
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
            x1={(cx - 5.5 * nx).toFixed(2)}
            y1={(cy - 5.5 * ny).toFixed(2)}
            x2={(cx + 5.5 * nx).toFixed(2)}
            y2={(cy + 5.5 * ny).toFixed(2)}
          />
        );
      })}
    </g>
  );
}

/**
 * Forgatás SVG képernyő-koordinátákban:
 *  angleDeg > 0 → pozitív irány (óramutató járásával ellentétes, CCW)
 *  angleDeg < 0 → negatív irány (óramutató járásával megegyező, CW)
 */
function rotateSvgVec(dx: number, dy: number, angleDeg: number): [number, number] {
  const rad = (-angleDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [dx * c - dy * s, dx * s + dy * c];
}

/** Körív-útvonal (forgatási irányívhez), abs(angleDeg) <= 350. */
function buildRotationArcPath(
  cx: number,
  cy: number,
  startDx: number,
  startDy: number,
  r: number,
  angleDeg: number,
): { d: string; midX: number; midY: number } {
  const len = Math.hypot(startDx, startDy) || 1;
  const ux = startDx / len;
  const uy = startDy / len;
  const [ex, ey] = rotateSvgVec(ux, uy, angleDeg);
  const [mx, my] = rotateSvgVec(ux, uy, angleDeg / 2);

  const x1 = cx + r * ux;
  const y1 = cy + r * uy;
  const x2 = cx + r * ex;
  const y2 = cy + r * ey;

  const absDeg = Math.abs(angleDeg);
  const largeArc = absDeg > 180 ? 1 : 0;
  // SVG képernyő-koordinátákban: angleDeg > 0 (CCW) => sweep = 0; angleDeg < 0 (CW) => sweep = 1
  const sweep = angleDeg >= 0 ? 0 : 1;

  return {
    d: `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    midX: cx + (r + 16) * mx,
    midY: cy + (r + 16) * my,
  };
}

// ───────────────────────────────────────────────────────────────────────────
// 1. RotationDefinitionFigure – A forgatás fogalma: O középpont, α szög, OP = OP'
// ───────────────────────────────────────────────────────────────────────────

export interface RotationDefinitionFigureProps {
  /** Elforgatási szög fokban (+ pozitív/CCW, - negatív/CW), pl. 90, -90, 60, 120, 180 */
  angleDeg?: number;
  /** Kezdőpont szöge vízszintestől CCW fokban (rajzi elhelyezéshez, default 10) */
  startDeg?: number;
  pointLabel?: string;
  imageLabel?: string;
  angleLabel?: string;
  hideImage?: boolean;
  showDirectionArc?: boolean;
  showDistanceCircle?: boolean;
  showEqualTicks?: boolean;
  /** Kvízkérdésekhez választható jelölt pontok (pl. A, B, C, D) */
  candidates?: { label: string; angleFromStartDeg: number; radiusScale?: number; color?: string }[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function RotationDefinitionFigure({
  angleDeg = 90,
  startDeg = 12,
  pointLabel = 'P',
  imageLabel = "P'",
  angleLabel,
  hideImage = false,
  showDirectionArc = true,
  showDistanceCircle = true,
  showEqualTicks = true,
  candidates = [],
  title,
  footer,
  ariaLabel = 'Pont forgatása adott O középpont körül',
  maxWidth = 460,
}: RotationDefinitionFigureProps) {
  const uid = useId().replace(/:/g, '');
  const rotArrId = `rot-def-${uid}`;

  const W = 460;
  const H = title || footer ? 275 : 245;
  const ox = 205;
  const oy = title ? 150 : 138;
  const R = 104;

  const [ux, uy] = rotateSvgVec(1, 0, startDeg);
  const px = ox + R * ux;
  const py = oy + R * uy;

  const [wx, wy] = rotateSvgVec(ux, uy, angleDeg);
  const ppx = ox + R * wx;
  const ppy = oy + R * wy;

  const isRightAngle = Math.abs(Math.abs(angleDeg) - 90) < 0.01;
  const defaultAngleText = angleDeg > 0 ? `+${angleDeg}°` : `${angleDeg}°`;
  const effectiveAngleLabel = angleLabel !== undefined ? angleLabel : defaultAngleText;

  const arcRadius = isRightAngle ? 56 : 52;
  const arcInfo = buildRotationArcPath(ox, oy, ux, uy, arcRadius, angleDeg);

  // Címkepozíciók P és P' számára sugárirányban kifelé
  const pLabX = ox + (R + 17) * ux;
  const pLabY = oy + (R + 17) * uy + 4;
  const ppLabX = ox + (R + 17) * wx;
  const ppLabY = oy + (R + 17) * wy + 4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {showDirectionArc && (
        <defs>
          <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
          </marker>
        </defs>
      )}

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Segédkör az O középpont körül */}
      {showDistanceCircle && (
        <circle cx={ox} cy={oy} r={R} fill="none" stroke={GRID} strokeWidth={1.5} strokeDasharray="5 4" />
      )}

      {/* OP szakasz (nyíl nélkül!) */}
      <line x1={ox} y1={oy} x2={px} y2={py} stroke={INDIGO} strokeWidth={2.2} />
      {showEqualTicks && !hideImage && <EqualTick x1={ox} y1={oy} x2={px} y2={py} count={1} color={INDIGO} />}

      {/* OP' szakasz (nyíl nélkül!) */}
      {!hideImage && (
        <>
          <line x1={ox} y1={oy} x2={ppx} y2={ppy} stroke={EMERALD} strokeWidth={2.2} />
          {showEqualTicks && <EqualTick x1={ox} y1={oy} x2={ppx} y2={ppy} count={1} color={EMERALD} />}
        </>
      )}

      {/* Derékszög-jelölés (magyar: negyedkörív + pont) ha 90°-os a forgatás */}
      {!hideImage && isRightAngle && (
        <RightAngleMark vx={ox} vy={oy} ux={ux} uy={uy} wx={wx} wy={wy} r={18} color={SLATE} />
      )}

      {/* Forgatási irányív (markerEnd + data-arrow-kind="rotation") */}
      {showDirectionArc && (
        <g>
          <path
            d={arcInfo.d}
            fill="none"
            stroke={PURPLE}
            strokeWidth={2.1}
            markerEnd={`url(#${rotArrId})`}
            data-arrow-kind="rotation"
          />
          {effectiveAngleLabel && (
            <text
              x={Number(arcInfo.midX.toFixed(1))}
              y={Number((arcInfo.midY + 4).toFixed(1))}
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
              fill={PURPLE}
            >
              {effectiveAngleLabel}
            </text>
          )}
        </g>
      )}

      {/* Jelölt pontok kvízkérdésekhez */}
      {candidates.map((cand) => {
        const [cxu, cyu] = rotateSvgVec(ux, uy, cand.angleFromStartDeg);
        const cr = R * (cand.radiusScale ?? 1);
        const cx = ox + cr * cxu;
        const cy = oy + cr * cyu;
        const clx = ox + (cr + 16) * cxu;
        const cly = oy + (cr + 16) * cyu + 4;
        const cColor = cand.color ?? AMBER;
        return (
          <g key={cand.label}>
            <line x1={ox} y1={oy} x2={cx} y2={cy} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
            <circle cx={cx} cy={cy} r={4.5} fill={cColor} stroke="#ffffff" strokeWidth={1.3} />
            <text x={clx} y={cly} fontSize="13" fontWeight="bold" textAnchor="middle" fill={cColor}>
              {cand.label}
            </text>
          </g>
        );
      })}

      {/* O, P, P' pontok és betűk */}
      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={ox - 12} y={oy + 16} fontSize="14" fontWeight="bold" textAnchor="middle" fill={ROSE}>
        O
      </text>

      <circle cx={px} cy={py} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.4} />
      <text x={pLabX} y={pLabY} fontSize="14" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
        {pointLabel}
      </text>

      {!hideImage && (
        <>
          <circle cx={ppx} cy={ppy} r={4.5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.4} />
          <text x={ppLabX} y={ppLabY} fontSize="14" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
            {imageLabel}
          </text>
        </>
      )}

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 2. GridRotationFigure – Forgatás négyzethálón 90°-kal és 180°-kal
// ───────────────────────────────────────────────────────────────────────────

export interface GridPointSpec {
  x: number;
  y: number;
  label?: string;
}

export interface GridRotationFigureProps {
  cols?: number;
  rows?: number;
  /** Forgatási középpont rács-koordinátája (x jobbra, y felfelé) */
  origin?: [number, number];
  /** Eredeti sokszög csúcsai rács-koordinátában */
  shape?: GridPointSpec[];
  /** Forgatás szöge: 90 (+CCW), -90 (CW), 180 */
  angleDeg?: 90 | -90 | 180;
  showImage?: boolean;
  /** Melyik csúcshoz rajzolja be az O→A és O→A' segédlépéseket + derékszöget */
  showStepsForVertex?: number;
  showRotationArc?: boolean;
  arcLabel?: string;
  /** Kvízkérdésekhez alternatív pontok (pl. 1, 2, 3, 4 vagy K, L, M, N) */
  candidatePoints?: { x: number; y: number; label: string; color?: string }[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

function rotateGridPoint(x: number, y: number, ox: number, oy: number, angleDeg: 90 | -90 | 180): [number, number] {
  const dx = x - ox;
  const dy = y - oy;
  if (angleDeg === 90) return [ox - dy, oy + dx];
  if (angleDeg === -90) return [ox + dy, oy - dx];
  return [ox - dx, oy - dy];
}

export function GridRotationFigure({
  cols = 10,
  rows = 8,
  origin = [5, 4],
  shape = [
    { x: 7, y: 5, label: 'A' },
    { x: 9, y: 5, label: 'B' },
    { x: 8, y: 7, label: 'C' },
  ],
  angleDeg = 90,
  showImage = true,
  showStepsForVertex = 0,
  showRotationArc = true,
  arcLabel,
  candidatePoints = [],
  title,
  footer,
  ariaLabel = 'Alakzat forgatása négyzethálón az O pont körül',
  maxWidth = 460,
}: GridRotationFigureProps) {
  const uid = useId().replace(/:/g, '');
  const rotArrId = `grid-rot-${uid}`;

  const u = 34;
  const padX = 28;
  const padTop = title ? 38 : 18;
  const padBot = footer ? 30 : 18;
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBot;

  // Rácskoordináta -> SVG koordináta (y felfelé nő a matematikában!)
  const X = (gx: number) => padX + gx * u;
  const Y = (gy: number) => padTop + (rows - gy) * u;

  const [ox, oy] = origin;
  const Ox = X(ox);
  const Oy = Y(oy);

  const imageShape = shape.map((pt) => {
    const [ix, iy] = rotateGridPoint(pt.x, pt.y, ox, oy, angleDeg);
    return {
      x: ix,
      y: iy,
      label: pt.label ? `${pt.label}'` : undefined,
    };
  });

  const origPtsStr = shape.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ');
  const imgPtsStr = imageShape.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ');

  // Lépcsős segédvonalak és derékszög-jelölés a kiválasztott csúcshoz
  const stepVertex =
    showStepsForVertex !== undefined && showStepsForVertex >= 0 && showStepsForVertex < shape.length
      ? shape[showStepsForVertex]
      : undefined;
  const stepImage =
    stepVertex && showStepsForVertex !== undefined ? imageShape[showStepsForVertex] : undefined;

  // Forgatási irányív az O pont körül
  const refPt = stepVertex ?? shape[0];
  const refDx = X(refPt.x) - Ox;
  const refDy = Y(refPt.y) - Oy;
  const arcR = 26;
  const arcInfo = buildRotationArcPath(Ox, Oy, refDx, refDy, arcR, angleDeg);
  const defaultArcText = angleDeg === 90 ? '+90°' : angleDeg === -90 ? '−90°' : '180°';
  const effectiveArcText = arcLabel !== undefined ? arcLabel : defaultArcText;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {showRotationArc && (
        <defs>
          <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
          </marker>
        </defs>
      )}

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Négyzetháló vonalai (kizárólag <line>, nincs kis <rect>) */}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line
          key={`vg-${i}`}
          x1={X(i)}
          y1={Y(rows)}
          x2={X(i)}
          y2={Y(0)}
          stroke={GRID}
          strokeWidth={1.1}
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line
          key={`hg-${j}`}
          x1={X(0)}
          y1={Y(j)}
          x2={X(cols)}
          y2={Y(j)}
          stroke={GRID}
          strokeWidth={1.1}
        />
      ))}

      {/* Segédlépések és OA, OA' szakaszok (ha kérték) */}
      {stepVertex && stepImage && (
        <g>
          {/* Lépések O -> A (vízszintes, majd függőleges) */}
          <polyline
            points={`${Ox},${Oy} ${X(stepVertex.x)},${Oy} ${X(stepVertex.x)},${Y(stepVertex.y)}`}
            fill="none"
            stroke={INDIGO}
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
          <line x1={Ox} y1={Oy} x2={X(stepVertex.x)} y2={Y(stepVertex.y)} stroke={INDIGO} strokeWidth={1.5} opacity={0.65} />

          {showImage && (
            <>
              <polyline
                points={`${Ox},${Oy} ${X(stepImage.x)},${Oy} ${X(stepImage.x)},${Y(stepImage.y)}`}
                fill="none"
                stroke={EMERALD}
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
              <line x1={Ox} y1={Oy} x2={X(stepImage.x)} y2={Y(stepImage.y)} stroke={EMERALD} strokeWidth={1.5} opacity={0.65} />
              {(angleDeg === 90 || angleDeg === -90) && (
                <RightAngleMark
                  vx={Ox}
                  vy={Oy}
                  ux={X(stepVertex.x) - Ox}
                  uy={Y(stepVertex.y) - Oy}
                  wx={X(stepImage.x) - Ox}
                  wy={Y(stepImage.y) - Oy}
                  r={14}
                  color={SLATE}
                />
              )}
            </>
          )}
        </g>
      )}

      {/* Eredeti alakzat */}
      {shape.length >= 3 ? (
        <polygon points={origPtsStr} fill={FILL_SOFT_INDIGO} stroke={INDIGO} strokeWidth={2.3} strokeLinejoin="round" />
      ) : shape.length === 2 ? (
        <line
          x1={X(shape[0].x)}
          y1={Y(shape[0].y)}
          x2={X(shape[1].x)}
          y2={Y(shape[1].y)}
          stroke={INDIGO}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      ) : null}

      {/* Elforgatott kép alakzat */}
      {showImage &&
        (imageShape.length >= 3 ? (
          <polygon points={imgPtsStr} fill={FILL_SOFT_EMERALD} stroke={EMERALD} strokeWidth={2.3} strokeLinejoin="round" />
        ) : imageShape.length === 2 ? (
          <line
            x1={X(imageShape[0].x)}
            y1={Y(imageShape[0].y)}
            x2={X(imageShape[1].x)}
            y2={Y(imageShape[1].y)}
            stroke={EMERALD}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        ) : null)}

      {/* Forgatási irányív */}
      {showRotationArc && (
        <g>
          <path
            d={arcInfo.d}
            fill="none"
            stroke={PURPLE}
            strokeWidth={2}
            markerEnd={`url(#${rotArrId})`}
            data-arrow-kind="rotation"
          />
          {effectiveArcText && (
            <text
              x={Number(arcInfo.midX.toFixed(1))}
              y={Number((arcInfo.midY + 4).toFixed(1))}
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
              fill={PURPLE}
            >
              {effectiveArcText}
            </text>
          )}
        </g>
      )}

      {/* Eredeti csúcsok */}
      {shape.map((pt, idx) => (
        <g key={`orig-${idx}`}>
          <circle cx={X(pt.x)} cy={Y(pt.y)} r={3.8} fill={INDIGO} stroke="#ffffff" strokeWidth={1.2} />
          {pt.label && (
            <text
              x={X(pt.x) + (pt.x >= ox ? 10 : -10)}
              y={Y(pt.y) + (pt.y >= oy ? -7 : 14)}
              fontSize="12.5"
              fontWeight="bold"
              textAnchor="middle"
              fill={INDIGO}
            >
              {pt.label}
            </text>
          )}
        </g>
      ))}

      {/* Kép csúcsok */}
      {showImage &&
        imageShape.map((pt, idx) => (
          <g key={`img-${idx}`}>
            <circle cx={X(pt.x)} cy={Y(pt.y)} r={3.8} fill={EMERALD} stroke="#ffffff" strokeWidth={1.2} />
            {pt.label && (
              <text
                x={X(pt.x) + (pt.x >= ox ? 11 : -11)}
                y={Y(pt.y) + (pt.y >= oy ? -7 : 15)}
                fontSize="12.5"
                fontWeight="bold"
                textAnchor="middle"
                fill={EMERALD}
              >
                {pt.label}
              </text>
            )}
          </g>
        ))}

      {/* Kvíz jelölt pontok */}
      {candidatePoints.map((cp) => {
        const cColor = cp.color ?? AMBER;
        return (
          <g key={cp.label}>
            <circle cx={X(cp.x)} cy={Y(cp.y)} r={4.5} fill={cColor} stroke="#ffffff" strokeWidth={1.2} />
            <text
              x={X(cp.x) + 11}
              y={Y(cp.y) - 6}
              fontSize="12.5"
              fontWeight="bold"
              textAnchor="middle"
              fill={cColor}
            >
              {cp.label}
            </text>
          </g>
        );
      })}

      {/* O középpont */}
      <circle cx={Ox} cy={Oy} r={4.8} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={Ox - 11} y={Oy + 15} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>
        O
      </text>

      {footer && (
        <text x={W / 2} y={H - 9} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 3. RotationPropertiesTriangleFigure – Egybevágóság, körüljárás és 90°-os merőlegesség
// ───────────────────────────────────────────────────────────────────────────

export interface RotationPropertiesTriangleFigureProps {
  mode?: 'right-triangle-congruence' | 'perpendicular-segments';
  angleDeg?: number;
  showAngleLabel?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function RotationPropertiesTriangleFigure({
  mode = 'right-triangle-congruence',
  angleDeg = 90,
  showAngleLabel = true,
  title,
  footer,
  ariaLabel = 'Háromszög forgatásának tulajdonságai és merőleges megfelelő szakaszok',
  maxWidth = 460,
}: RotationPropertiesTriangleFigureProps) {
  const uid = useId().replace(/:/g, '');
  const rotArrId = `prop-rot-${uid}`;

  const W = 460;
  const H = title || footer ? 278 : 248;

  if (mode === 'perpendicular-segments') {
    // AB szakasz elforgatva O körül +90°-kal (CCW) A'B'-be: AB ⊥ A'B' a M metszéspontban!
    const ox = 225;
    const oy = title ? 172 : 158;
    const Ax = ox + 55;
    const Ay = oy + 20;
    const Bx = ox + 135;
    const By = oy - 50;

    // +90° CCW forgatás az O körül: (dx, dy) -> (dy, -dx)
    const [adx, ady] = rotateSvgVec(Ax - ox, Ay - oy, 90);
    const [bdx, bdy] = rotateSvgVec(Bx - ox, By - oy, 90);
    const Apx = ox + adx;
    const Apy = oy + ady;
    const Bpx = ox + bdx;
    const Bpy = oy + bdy;

    // AB és A'B' egyeneseinek M metszéspontja
    const v1x = Bx - Ax;
    const v1y = By - Ay;
    const v2x = Bpx - Apx;
    const v2y = Bpy - Apy;
    const det = v1x * (-v2y) - v1y * (-v2x);
    const t = ((Apx - Ax) * (-v2y) - (Apy - Ay) * (-v2x)) / (det || 1);
    const Mx = Ax + t * v1x;
    const My = Ay + t * v1y;

    const arcInfo = buildRotationArcPath(ox, oy, Ax - ox, Ay - oy, 30, 90);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <defs>
          <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
          </marker>
        </defs>

        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

        {title && (
          <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        {/* O-ból induló segédsugarak (nyíl nélkül) */}
        <line x1={ox} y1={oy} x2={Ax} y2={Ay} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
        <line x1={ox} y1={oy} x2={Apx} y2={Apy} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />

        {/* Meghosszabbított egyenesek az M metszéspontig */}
        <line x1={Mx} y1={My} x2={Bx} y2={By} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="5 4" />
        <line x1={Mx} y1={My} x2={Apx} y2={Apy} stroke={EMERALD} strokeWidth={1.4} strokeDasharray="5 4" />

        {/* Eredeti AB és elforgatott A'B' szakasz */}
        <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={Apx} y1={Apy} x2={Bpx} y2={Bpy} stroke={EMERALD} strokeWidth={2.8} strokeLinecap="round" />
        <EqualTick x1={Ax} y1={Ay} x2={Bx} y2={By} count={1} color={INDIGO} />
        <EqualTick x1={Apx} y1={Apy} x2={Bpx} y2={Bpy} count={1} color={EMERALD} />

        {/* Derékszög-jelölések: O-nál (AOA'=90°) és M-nél (AB ⊥ A'B') */}
        <RightAngleMark vx={ox} vy={oy} ux={Ax - ox} uy={Ay - oy} wx={Apx - ox} wy={Apy - oy} r={14} color={SLATE} />
        <RightAngleMark vx={Mx} vy={My} ux={Bx - Mx} uy={By - My} wx={Apx - Mx} wy={Apy - My} r={14} color={ROSE} />

        {/* Forgatási irányív */}
        <path
          d={arcInfo.d}
          fill="none"
          stroke={PURPLE}
          strokeWidth={1.9}
          markerEnd={`url(#${rotArrId})`}
          data-arrow-kind="rotation"
        />
        {showAngleLabel && (
          <text
            x={Number(arcInfo.midX.toFixed(1))}
            y={Number((arcInfo.midY + 3).toFixed(1))}
            fontSize="12"
            fontWeight="bold"
            textAnchor="middle"
            fill={PURPLE}
          >
            +90°
          </text>
        )}

        {/* Pontok */}
        <circle cx={ox} cy={oy} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
        <text x={ox - 12} y={oy + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>
          O
        </text>

        <circle cx={Mx} cy={My} r={3.5} fill={SLATE} />
        <text x={Mx - 4} y={My - 12} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          M
        </text>

        <circle cx={Ax} cy={Ay} r={3.8} fill={INDIGO} />
        <text x={Ax - 4} y={Ay + 17} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
          A
        </text>
        <circle cx={Bx} cy={By} r={3.8} fill={INDIGO} />
        <text x={Bx + 12} y={By + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
          B
        </text>

        <circle cx={Apx} cy={Apy} r={3.8} fill={EMERALD} />
        <text x={Apx - 14} y={Apy + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
          A&apos;
        </text>
        <circle cx={Bpx} cy={Bpy} r={3.8} fill={EMERALD} />
        <text x={Bpx - 12} y={Bpy - 8} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
          B&apos;
        </text>

        {footer && (
          <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'right-triangle-congruence': Derékszögű ABC háromszög elforgatva O körül
  const ox = 228;
  const oy = title ? 174 : 160;
  // A(ox+36, oy+22), B(ox+116, oy+22), C(ox+36, oy-38) -> B? Nem, A-nál derékszög!
  const Ax = ox + 42;
  const Ay = oy + 20;
  const Bx = ox + 128;
  const By = oy + 20;
  const Cx = ox + 42;
  const Cy = oy - 42;

  const [adx, ady] = rotateSvgVec(Ax - ox, Ay - oy, angleDeg);
  const [bdx, bdy] = rotateSvgVec(Bx - ox, By - oy, angleDeg);
  const [cdx, cdy] = rotateSvgVec(Cx - ox, Cy - oy, angleDeg);

  const Apx = ox + adx;
  const Apy = oy + ady;
  const Bpx = ox + bdx;
  const Bpy = oy + bdy;
  const Cpx = ox + cdx;
  const Cpy = oy + cdy;

  const arcInfo = buildRotationArcPath(ox, oy, Ax - ox, Ay - oy, 28, angleDeg);
  const rotText = angleDeg > 0 ? `+${angleDeg}°` : `${angleDeg}°`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* O-ból A-ba és A'-be mutató szakaszok */}
      <line x1={ox} y1={oy} x2={Ax} y2={Ay} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={ox} y1={oy} x2={Apx} y2={Apy} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Háromszögek */}
      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
        fill={FILL_SOFT_INDIGO}
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <polygon
        points={`${Apx},${Apy} ${Bpx},${Bpy} ${Cpx},${Cpy}`}
        fill={FILL_SOFT_EMERALD}
        stroke={EMERALD}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Derékszög-jelölések az A és A' csúcsnál */}
      <RightAngleMark vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Cx - Ax} wy={Cy - Ay} r={13} color={INDIGO} />
      <RightAngleMark
        vx={Apx}
        vy={Apy}
        ux={Bpx - Apx}
        uy={Bpy - Apy}
        wx={Cpx - Apx}
        wy={Cpy - Apy}
        r={13}
        color={EMERALD}
      />

      {/* Egyenlő átfogók */}
      <EqualTick x1={Bx} y1={By} x2={Cx} y2={Cy} count={2} color={INDIGO} />
      <EqualTick x1={Bpx} y1={Bpy} x2={Cpx} y2={Cpy} count={2} color={EMERALD} />

      {/* Forgatási irányív */}
      <path
        d={arcInfo.d}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2}
        markerEnd={`url(#${rotArrId})`}
        data-arrow-kind="rotation"
      />
      {showAngleLabel && (
        <text
          x={Number(arcInfo.midX.toFixed(1))}
          y={Number((arcInfo.midY + 4).toFixed(1))}
          fontSize="12"
          fontWeight="bold"
          textAnchor="middle"
          fill={PURPLE}
        >
          {rotText}
        </text>
      )}

      {/* Csúcsbetűk */}
      <circle cx={ox} cy={oy} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={ox - 12} y={oy + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>
        O
      </text>

      <text x={Ax - 9} y={Ay + 16} fontSize="13" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
        A
      </text>
      <text x={Bx + 11} y={By + 5} fontSize="13" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
        B
      </text>
      <text x={Cx} y={Cy - 8} fontSize="13" fontWeight="bold" textAnchor="middle" fill={INDIGO}>
        C
      </text>

      <text x={Apx - 14} y={Apy + 6} fontSize="13" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
        A&apos;
      </text>
      <text x={Bpx + 2} y={Bpy - 10} fontSize="13" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
        B&apos;
      </text>
      <text x={Cpx - 14} y={Cpy + 4} fontSize="13" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
        C&apos;
      </text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 4. RotationalSymmetryFigure – Forgásszimmetrikus alakzatok és legkisebb forgásszög
// ───────────────────────────────────────────────────────────────────────────

export type SymmetryShapeKind =
  | 'equilateral'
  | 'square'
  | 'pentagon'
  | 'hexagon'
  | 'octagon'
  | 'parallelogram'
  | 'rectangle'
  | 'pinwheel';

export interface RotationalSymmetryFigureProps {
  shape?: SymmetryShapeKind;
  showCenterAngle?: boolean;
  angleLabel?: string;
  showRotationArc?: boolean;
  showRightAngles?: boolean;
  showCenterRightAngle?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function RotationalSymmetryFigure({
  shape = 'pentagon',
  showCenterAngle = true,
  angleLabel,
  showRotationArc = true,
  showRightAngles = true,
  showCenterRightAngle,
  title,
  footer,
  ariaLabel = 'Forgásszimmetrikus alakzat a középpontjával és a legkisebb forgásszöggel',
  maxWidth = 420,
}: RotationalSymmetryFigureProps) {
  const effectiveShowCenterRightAngle = showCenterRightAngle ?? angleLabel !== '?';
  const uid = useId().replace(/:/g, '');
  const rotArrId = `sym-rot-${uid}`;

  const W = 420;
  const H = title || footer ? 268 : 238;
  const cx = W / 2;
  const cy = title ? 138 : 124;
  const R = 80;

  let vertices: [number, number][] = [];
  let minAngleDeg = 90;
  let defaultLabel = '90°';

  if (shape === 'equilateral' || shape === 'square' || shape === 'pentagon' || shape === 'hexagon' || shape === 'octagon') {
    const n = shape === 'equilateral' ? 3 : shape === 'square' ? 4 : shape === 'pentagon' ? 5 : shape === 'hexagon' ? 6 : 8;
    minAngleDeg = 360 / n;
    defaultLabel = `${minAngleDeg}°`;
    const offsetDeg = shape === 'square' ? -45 : -90;
    vertices = Array.from({ length: n }, (_, i) => {
      const deg = offsetDeg + i * (360 / n);
      const rad = (deg * Math.PI) / 180;
      return [cx + R * Math.cos(rad), cy + R * Math.sin(rad)];
    });
  } else if (shape === 'rectangle') {
    minAngleDeg = 180;
    defaultLabel = '180°';
    const hw = 94;
    const hh = 56;
    vertices = [
      [cx - hw, cy - hh],
      [cx + hw, cy - hh],
      [cx + hw, cy + hh],
      [cx - hw, cy + hh],
    ];
  } else if (shape === 'parallelogram') {
    minAngleDeg = 180;
    defaultLabel = '180°';
    vertices = [
      [cx - 56, cy - 52],
      [cx + 96, cy - 52],
      [cx + 56, cy + 52],
      [cx - 96, cy + 52],
    ];
  } else {
    // 'pinwheel': 4 szárnyú szélkerék (90°-os forgásszimmetria, de nincs szimmetriatengelye!)
    minAngleDeg = 90;
    defaultLabel = '90°';
  }

  const effectiveAngleText = angleLabel !== undefined ? angleLabel : defaultLabel;

  // Irányív a szélkeréknél vagy sokszögeknél
  const ray1 =
    vertices.length >= 2
      ? [vertices[0][0] - cx, vertices[0][1] - cy]
      : [0, -R];
  const ray2 =
    vertices.length >= 2
      ? [vertices[1][0] - cx, vertices[1][1] - cy]
      : [-R, 0];

  const arcInfo = buildRotationArcPath(cx, cy, ray1[0], ray1[1], 38, minAngleDeg);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {showRotationArc && (
        <defs>
          <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
          </marker>
        </defs>
      )}

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {shape === 'pinwheel' ? (
        <g>
          {[0, 90, 180, 270].map((deg) => {
            const [x1, y1] = rotateSvgVec(0, -78, deg);
            const [x2, y2] = rotateSvgVec(46, -54, deg);
            return (
              <polygon
                key={deg}
                points={`${cx},${cy} ${(cx + x1).toFixed(1)},${(cy + y1).toFixed(1)} ${(cx + x2).toFixed(1)},${(cy + y2).toFixed(1)}`}
                fill={FILL_SOFT_INDIGO}
                stroke={INDIGO}
                strokeWidth={2}
                strokeLinejoin="round"
              />
            );
          })}
        </g>
      ) : (
        <polygon
          points={vertices.map(([vx, vy]) => `${vx.toFixed(1)},${vy.toFixed(1)}`).join(' ')}
          fill={FILL_SOFT_INDIGO}
          stroke={INDIGO}
          strokeWidth={2.3}
          strokeLinejoin="round"
        />
      )}

      {/* Középponti szög sugarai (nyíl nélkül!) */}
      {showCenterAngle && vertices.length >= 2 && (
        <g>
          <line x1={cx} y1={cy} x2={vertices[0][0]} y2={vertices[0][1]} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
          <line
            x1={cx}
            y1={cy}
            x2={shape === 'rectangle' || shape === 'parallelogram' ? vertices[2][0] : vertices[1][0]}
            y2={shape === 'rectangle' || shape === 'parallelogram' ? vertices[2][1] : vertices[1][1]}
            stroke={MUTED}
            strokeWidth={1.4}
            strokeDasharray="4 3"
          />
        </g>
      )}

      {/* Derékszög-jelölés négyzet / téglalap / szélkerék esetén */}
      {showRightAngles && effectiveShowCenterRightAngle && shape === 'square' && showCenterAngle && (
        <RightAngleMark
          vx={cx}
          vy={cy}
          ux={vertices[0][0] - cx}
          uy={vertices[0][1] - cy}
          wx={vertices[1][0] - cx}
          wy={vertices[1][1] - cy}
          r={15}
          color={SLATE}
        />
      )}
      {showRightAngles && (shape === 'square' || shape === 'rectangle') && (
        <RightAngleMark
          vx={vertices[0][0]}
          vy={vertices[0][1]}
          ux={vertices[1][0] - vertices[0][0]}
          uy={vertices[1][1] - vertices[0][1]}
          wx={vertices[3][0] - vertices[0][0]}
          wy={vertices[3][1] - vertices[0][1]}
          r={13}
          color={INDIGO}
        />
      )}
      {showRightAngles && effectiveShowCenterRightAngle && shape === 'pinwheel' && (
        <RightAngleMark vx={cx} vy={cy} ux={0} uy={-1} wx={-1} wy={0} r={14} color={SLATE} />
      )}

      {/* Forgatási irányív */}
      {showRotationArc && (
        <g>
          <path
            d={arcInfo.d}
            fill="none"
            stroke={PURPLE}
            strokeWidth={2}
            markerEnd={`url(#${rotArrId})`}
            data-arrow-kind="rotation"
          />
          {effectiveAngleText && (
            <text
              x={Number(arcInfo.midX.toFixed(1))}
              y={Number((arcInfo.midY + 4).toFixed(1))}
              fontSize="12.5"
              fontWeight="bold"
              textAnchor="middle"
              fill={PURPLE}
            >
              {effectiveAngleText}
            </text>
          )}
        </g>
      )}

      {/* Szimmetriaközéppont O */}
      <circle cx={cx} cy={cy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={cx + 12} y={cy + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>
        O
      </text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 5. RotatedAngleFigure – Szögszámítás forgatás után
// ───────────────────────────────────────────────────────────────────────────

export interface RotatedAngleFigureProps {
  variant?: 'isosceles-sweep' | 'triangle-around-vertex' | 'square-on-side';
  angleDeg?: number;
  alphaLabel?: string;
  baseAngleLabel?: string;
  extraAngleLabel?: string;
  showRightAngleAtPivot?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function RotatedAngleFigure({
  variant = 'isosceles-sweep',
  angleDeg = 50,
  alphaLabel,
  baseAngleLabel,
  extraAngleLabel,
  showRightAngleAtPivot,
  title,
  footer,
  ariaLabel = 'Szögszámítás elforgatott szakasz vagy háromszög segítségével',
  maxWidth = 460,
}: RotatedAngleFigureProps) {
  const uid = useId().replace(/:/g, '');
  const rotArrId = `ang-rot-${uid}`;

  const W = 460;
  const H = title || footer ? 275 : 245;

  if (variant === 'square-on-side') {
    // Klasszikus 8.-os feladat: ABCD négyzet, P belső pont, ABP△ elforgatása A körül +90°-kal ADP'△-be!
    const Ax = 165;
    const Ay = title ? 215 : 200;
    const side = 135;
    const Bx = Ax + side;
    const By = Ay;
    const Cx = Bx;
    const Cy = Ay - side;
    const Dx = Ax;
    const Dy = Ay - side;

    // P belső pont az ABCD négyzetben
    const Px = Ax + 74;
    const Py = Ay - 44;
    // +90° (CCW) forgatás A körül: (dx, dy) -> (dy, -dx)
    const [pdx, pdy] = rotateSvgVec(Px - Ax, Py - Ay, 90);
    const Ppx = Ax + pdx;
    const Ppy = Ay + pdy;

    const arcInfo = buildRotationArcPath(Ax, Ay, Px - Ax, Py - Ay, 32, 90);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <defs>
          <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
          </marker>
        </defs>

        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

        {title && (
          <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        {/* ABCD négyzet (<polygon>, nem <rect>!) */}
        <polygon
          points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`}
          fill="rgba(241, 245, 249, 0.55)"
          stroke={SLATE}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {/* Négyzet B csúcsánál lévő derékszög */}
        <RightAngleMark vx={Bx} vy={By} ux={Ax - Bx} uy={Ay - By} wx={Cx - Bx} wy={Cy - By} r={12} color={SLATE} />

        {/* ABP és ADP' háromszögek */}
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Px},${Py}`} fill={FILL_SOFT_INDIGO} stroke={INDIGO} strokeWidth={2} />
        <polygon points={`${Ax},${Ay} ${Dx},${Dy} ${Ppx},${Ppy}`} fill={FILL_SOFT_EMERALD} stroke={EMERALD} strokeWidth={2} />

        {/* P–P' összekötés (derékszögű egyenlő szárú APP'△) */}
        <line x1={Px} y1={Py} x2={Ppx} y2={Ppy} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
        <EqualTick x1={Ax} y1={Ay} x2={Px} y2={Py} count={1} color={INDIGO} />
        <EqualTick x1={Ax} y1={Ay} x2={Ppx} y2={Ppy} count={1} color={EMERALD} />

        {/* PAP' = 90° derékszög */}
        <RightAngleMark vx={Ax} vy={Ay} ux={Px - Ax} uy={Py - Ay} wx={Ppx - Ax} wy={Ppy - Ay} r={17} color={PURPLE} />

        {/* Forgatási irányív */}
        <path
          d={arcInfo.d}
          fill="none"
          stroke={PURPLE}
          strokeWidth={1.9}
          markerEnd={`url(#${rotArrId})`}
          data-arrow-kind="rotation"
        />
        {alphaLabel && (
          <text
            x={Number(arcInfo.midX.toFixed(1))}
            y={Number((arcInfo.midY + 3).toFixed(1))}
            fontSize="12"
            fontWeight="bold"
            textAnchor="middle"
            fill={PURPLE}
          >
            {alphaLabel}
          </text>
        )}

        {baseAngleLabel && (
          <AngleArc
            vx={Px}
            vy={Py}
            ux={Ax - Px}
            uy={Ay - Py}
            wx={Ppx - Px}
            wy={Ppy - Py}
            r={20}
            labelR={35}
            color={ROSE}
            label={baseAngleLabel}
          />
        )}

        {extraAngleLabel && (
          <AngleArc
            vx={Px}
            vy={Py}
            ux={Ax - Px}
            uy={Ay - Py}
            wx={Bx - Px}
            wy={By - Py}
            r={20}
            labelR={34}
            color={INDIGO}
            label={extraAngleLabel}
          />
        )}

        {/* Csúcsbetűk */}
        <circle cx={Ax} cy={Ay} r={4} fill={ROSE} />
        <text x={Ax - 12} y={Ay + 15} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>A</text>
        <text x={Bx + 12} y={By + 15} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>B</text>
        <text x={Cx + 12} y={Cy - 6} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
        <text x={Dx - 12} y={Dy - 6} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>D</text>

        <circle cx={Px} cy={Py} r={4} fill={INDIGO} />
        <text x={Px + 12} y={Py + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>

        <circle cx={Ppx} cy={Ppy} r={4} fill={EMERALD} />
        <text x={Ppx - 14} y={Ppy + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>P&apos;</text>

        {footer && (
          <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  if (variant === 'triangle-around-vertex') {
    // ABC△ elforgatva C csúcs körül angleDeg szöggel A'B'C△-be
    const Cx = 230;
    const Cy = title ? 198 : 184;
    const Ax = 345;
    const Ay = Cy - 18;
    const Bx = 300;
    const By = Cy - 104;

    const [adx, ady] = rotateSvgVec(Ax - Cx, Ay - Cy, angleDeg);
    const [bdx, bdy] = rotateSvgVec(Bx - Cx, By - Cy, angleDeg);
    const Apx = Cx + adx;
    const Apy = Cy + ady;
    const Bpx = Cx + bdx;
    const Bpy = Cy + bdy;

    const isPivotRight = showRightAngleAtPivot ?? Math.abs(Math.abs(angleDeg) - 90) < 0.01;
    const arcInfo = buildRotationArcPath(Cx, Cy, Ax - Cx, Ay - Cy, 38, angleDeg);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <defs>
          <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
          </marker>
        </defs>

        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

        {title && (
          <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        {/* ABC és A'B'C háromszögek */}
        <polygon points={`${Cx},${Cy} ${Ax},${Ay} ${Bx},${By}`} fill={FILL_SOFT_INDIGO} stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
        <polygon points={`${Cx},${Cy} ${Apx},${Apy} ${Bpx},${Bpy}`} fill={FILL_SOFT_EMERALD} stroke={EMERALD} strokeWidth={2.2} strokeLinejoin="round" />

        {/* AA' összekötés */}
        <line x1={Ax} y1={Ay} x2={Apx} y2={Apy} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 3" />
        <EqualTick x1={Cx} y1={Cy} x2={Ax} y2={Ay} count={1} color={INDIGO} />
        <EqualTick x1={Cx} y1={Cy} x2={Apx} y2={Apy} count={1} color={EMERALD} />

        {isPivotRight && (
          <RightAngleMark vx={Cx} vy={Cy} ux={Ax - Cx} uy={Ay - Cy} wx={Apx - Cx} wy={Apy - Cy} r={16} color={SLATE} />
        )}

        {/* Forgatási irányív */}
        <path
          d={arcInfo.d}
          fill="none"
          stroke={PURPLE}
          strokeWidth={2}
          markerEnd={`url(#${rotArrId})`}
          data-arrow-kind="rotation"
        />
        {alphaLabel && (
          <text
            x={Number(arcInfo.midX.toFixed(1))}
            y={Number((arcInfo.midY + 4).toFixed(1))}
            fontSize="12.5"
            fontWeight="bold"
            textAnchor="middle"
            fill={PURPLE}
          >
            {alphaLabel}
          </text>
        )}

        {baseAngleLabel && (
          <AngleArc
            vx={Ax}
            vy={Ay}
            ux={Cx - Ax}
            uy={Cy - Ay}
            wx={Apx - Ax}
            wy={Apy - Ay}
            r={22}
            labelR={38}
            color={ROSE}
            label={baseAngleLabel}
          />
        )}

        {extraAngleLabel && (
          <AngleArc
            vx={Cx}
            vy={Cy}
            ux={Ax - Cx}
            uy={Ay - Cy}
            wx={Bx - Cx}
            wy={By - Cy}
            r={22}
            labelR={36}
            color={INDIGO}
            label={extraAngleLabel}
          />
        )}

        {/* Csúcsbetűk */}
        <circle cx={Cx} cy={Cy} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
        <text x={Cx} y={Cy + 17} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>C</text>

        <text x={Ax + 12} y={Ay + 5} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>A</text>
        <text x={Bx + 10} y={By - 8} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>B</text>

        <text x={Apx - 13} y={Apy + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>A&apos;</text>
        <text x={Bpx - 10} y={Bpy - 8} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>B&apos;</text>

        {footer && (
          <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'isosceles-sweep': OP szakasz elforgatva O körül α szöggel OP'-be → egyenlő szárú OPP'△
  const ox = 230;
  const oy = title ? 196 : 182;
  const R = 132;
  const startDeg = 18;
  const [ux, uy] = rotateSvgVec(1, 0, startDeg);
  const [wx, wy] = rotateSvgVec(ux, uy, angleDeg);

  const Px = ox + R * ux;
  const Py = oy + R * uy;
  const Ppx = ox + R * wx;
  const Ppy = oy + R * wy;

  const isRight = Math.abs(Math.abs(angleDeg) - 90) < 0.01;
  const arcInfo = buildRotationArcPath(ox, oy, ux, uy, 40, angleDeg);
  const effectiveAlpha = alphaLabel ?? (angleDeg > 0 ? `+${angleDeg}°` : `${angleDeg}°`);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={rotArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* OPP' egyenlő szárú háromszög */}
      <polygon
        points={`${ox},${oy} ${Px},${Py} ${Ppx},${Ppy}`}
        fill={FILL_SOFT_AMBER}
        stroke="none"
      />
      <line x1={ox} y1={oy} x2={Px} y2={Py} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={ox} y1={oy} x2={Ppx} y2={Ppy} stroke={EMERALD} strokeWidth={2.4} />
      <line x1={Px} y1={Py} x2={Ppx} y2={Ppy} stroke={SLATE} strokeWidth={2} />

      <EqualTick x1={ox} y1={oy} x2={Px} y2={Py} count={1} color={INDIGO} />
      <EqualTick x1={ox} y1={oy} x2={Ppx} y2={Ppy} count={1} color={EMERALD} />

      {isRight && (
        <RightAngleMark vx={ox} vy={oy} ux={ux} uy={uy} wx={wx} wy={wy} r={16} color={SLATE} />
      )}

      <path
        d={arcInfo.d}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2}
        markerEnd={`url(#${rotArrId})`}
        data-arrow-kind="rotation"
      />
      {effectiveAlpha && (
        <text
          x={Number(arcInfo.midX.toFixed(1))}
          y={Number((arcInfo.midY + 4).toFixed(1))}
          fontSize="12.5"
          fontWeight="bold"
          textAnchor="middle"
          fill={PURPLE}
        >
          {effectiveAlpha}
        </text>
      )}

      {baseAngleLabel && (
        <AngleArc
          vx={Px}
          vy={Py}
          ux={ox - Px}
          uy={oy - Py}
          wx={Ppx - Px}
          wy={Ppy - Py}
          r={24}
          labelR={40}
          color={ROSE}
          label={baseAngleLabel}
        />
      )}

      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={ox - 10} y={oy + 16} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      <circle cx={Px} cy={Py} r={4.2} fill={INDIGO} />
      <text x={Px + 14} y={Py + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>

      <circle cx={Ppx} cy={Ppy} r={4.2} fill={EMERALD} />
      <text x={Ppx + (Ppx >= ox ? 12 : -12)} y={Ppy - 10} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>P&apos;</text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 6. SuccessiveRotationFigure – Egymás utáni forgatások ugyanazon O pont körül
// ───────────────────────────────────────────────────────────────────────────

export interface SuccessiveRotationFigureProps {
  angle1Deg?: number;
  angle2Deg?: number;
  label1?: string;
  label2?: string;
  totalLabel?: string;
  hideFinal?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function SuccessiveRotationFigure({
  angle1Deg = 55,
  angle2Deg = 35,
  label1,
  label2,
  totalLabel,
  hideFinal = false,
  title,
  footer,
  ariaLabel = 'Egymás utáni forgatások az O pont körül',
  maxWidth = 460,
}: SuccessiveRotationFigureProps) {
  const uid = useId().replace(/:/g, '');
  const arr1Id = `succ1-${uid}`;
  const arr2Id = `succ2-${uid}`;

  const W = 460;
  const H = title || footer ? 275 : 245;
  const ox = 215;
  const oy = title ? 175 : 162;
  const R = 112;

  const [ux, uy] = rotateSvgVec(1, 0, 10);
  const [vx1, vy1] = rotateSvgVec(ux, uy, angle1Deg);
  const [vx2, vy2] = rotateSvgVec(vx1, vy1, angle2Deg);

  const px = ox + R * ux;
  const py = oy + R * uy;
  const p1x = ox + R * vx1;
  const p1y = oy + R * vy1;
  const p2x = ox + R * vx2;
  const p2y = oy + R * vy2;

  const totalDeg = angle1Deg + angle2Deg;
  const isTotalRight = Math.abs(Math.abs(totalDeg) - 90) < 0.01;

  const arc1 = buildRotationArcPath(ox, oy, ux, uy, 48, angle1Deg);
  const arc2 = buildRotationArcPath(ox, oy, vx1, vy1, 68, angle2Deg);
  const txt1 = label1 ?? (angle1Deg > 0 ? `+${angle1Deg}°` : `${angle1Deg}°`);
  const txt2 = label2 ?? (angle2Deg > 0 ? `+${angle2Deg}°` : `${angle2Deg}°`);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arr1Id} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
        </marker>
        <marker id={arr2Id} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={AMBER} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <circle cx={ox} cy={oy} r={R} fill="none" stroke={GRID} strokeWidth={1.4} strokeDasharray="5 4" />

      {/* OP, OP', OP'' sugarak (nyíl nélkül) */}
      <line x1={ox} y1={oy} x2={px} y2={py} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={p1x} y2={p1y} stroke={PURPLE} strokeWidth={2} strokeDasharray="5 3" />
      {!hideFinal && <line x1={ox} y1={oy} x2={p2x} y2={p2y} stroke={EMERALD} strokeWidth={2.2} />}

      {!hideFinal && isTotalRight && (
        <RightAngleMark vx={ox} vy={oy} ux={ux} uy={uy} wx={vx2} wy={vy2} r={16} color={SLATE} />
      )}

      {/* 1. forgatási irányív */}
      <path
        d={arc1.d}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2}
        markerEnd={`url(#${arr1Id})`}
        data-arrow-kind="rotation"
      />
      {txt1 && (
        <text x={Number(arc1.midX.toFixed(1))} y={Number((arc1.midY + 4).toFixed(1))} fontSize="12" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
          {txt1}
        </text>
      )}

      {/* 2. forgatási irányív */}
      <path
        d={arc2.d}
        fill="none"
        stroke={AMBER}
        strokeWidth={2}
        markerEnd={`url(#${arr2Id})`}
        data-arrow-kind="rotation"
      />
      {txt2 && (
        <text x={Number(arc2.midX.toFixed(1))} y={Number((arc2.midY + 4).toFixed(1))} fontSize="12" fontWeight="bold" textAnchor="middle" fill={AMBER}>
          {txt2}
        </text>
      )}

      {totalLabel && (
        <text x={W - 76} y={title ? 52 : 34} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>
          {totalLabel}
        </text>
      )}

      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={ox - 12} y={oy + 16} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      <circle cx={px} cy={py} r={4.2} fill={INDIGO} />
      <text x={ox + (R + 16) * ux} y={oy + (R + 16) * uy + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>

      <circle cx={p1x} cy={p1y} r={4.2} fill={PURPLE} />
      <text x={ox + (R + 16) * vx1} y={oy + (R + 16) * vy1 + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>P&apos;</text>

      {!hideFinal && (
        <>
          <circle cx={p2x} cy={p2y} r={4.2} fill={EMERALD} />
          <text x={ox + (R + 16) * vx2} y={oy + (R + 16) * vy2 + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>P&apos;&apos;</text>
        </>
      )}

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 7. RotationDirectionCompareFigure – Pozitív (+90°) és negatív (−90°) irány összevetése
// ───────────────────────────────────────────────────────────────────────────

export interface RotationDirectionCompareFigureProps {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function RotationDirectionCompareFigure({
  title,
  footer,
  ariaLabel = 'Pozitív (+90°) és negatív (−90°) forgatási irány összehasonlítása',
  maxWidth = 480,
}: RotationDirectionCompareFigureProps) {
  const uid = useId().replace(/:/g, '');
  const posArrId = `dir-pos-${uid}`;
  const negArrId = `dir-neg-${uid}`;

  const W = 480;
  const H = title || footer ? 256 : 226;
  const cy = title ? 136 : 122;
  const R = 74;

  // Bal oldali ábra: +90° (CCW)
  const ox1 = 115;
  const p1x = ox1 + R;
  const p1y = cy;
  const pp1x = ox1;
  const pp1y = cy - R;
  const arc1 = buildRotationArcPath(ox1, cy, 1, 0, 40, 90);

  // Jobb oldali ábra: -90° (CW)
  const ox2 = 345;
  const p2x = ox2 + R;
  const p2y = cy;
  const pp2x = ox2;
  const pp2y = cy + R;
  const arc2 = buildRotationArcPath(ox2, cy, 1, 0, 40, -90);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={posArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={EMERALD} />
        </marker>
        <marker id={negArrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={ROSE} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Elválasztó vonal */}
      <line x1={W / 2} y1={title ? 40 : 20} x2={W / 2} y2={H - (footer ? 30 : 16)} stroke={GRID} strokeWidth={1.4} strokeDasharray="4 4" />

      {/* BAL: Pozitív (+90°) */}
      <line x1={ox1} y1={cy} x2={p1x} y2={p1y} stroke={INDIGO} strokeWidth={2.3} />
      <line x1={ox1} y1={cy} x2={pp1x} y2={pp1y} stroke={EMERALD} strokeWidth={2.3} />
      <EqualTick x1={ox1} y1={cy} x2={p1x} y2={p1y} count={1} color={INDIGO} />
      <EqualTick x1={ox1} y1={cy} x2={pp1x} y2={pp1y} count={1} color={EMERALD} />
      <RightAngleMark vx={ox1} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={14} color={SLATE} />
      <path d={arc1.d} fill="none" stroke={EMERALD} strokeWidth={2.1} markerEnd={`url(#${posArrId})`} data-arrow-kind="rotation" />
      <text x={Number(arc1.midX.toFixed(1))} y={Number((arc1.midY + 3).toFixed(1))} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>+90°</text>

      <circle cx={ox1} cy={cy} r={4.2} fill={ROSE} />
      <circle cx={p1x} cy={p1y} r={4} fill={INDIGO} />
      <circle cx={pp1x} cy={pp1y} r={4} fill={EMERALD} />
      <text x={ox1 - 12} y={cy + 14} fontSize="13" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>
      <text x={p1x + 12} y={p1y + 4} fontSize="13" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>
      <text x={pp1x} y={pp1y - 10} fontSize="13" fontWeight="bold" textAnchor="middle" fill={EMERALD}>P&apos;</text>
      <text x={ox1 + 14} y={cy + 46} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>Pozitív (óra elleni)</text>

      {/* JOBB: Negatív (−90°) */}
      <line x1={ox2} y1={cy} x2={p2x} y2={p2y} stroke={INDIGO} strokeWidth={2.3} />
      <line x1={ox2} y1={cy} x2={pp2x} y2={pp2y} stroke={ROSE} strokeWidth={2.3} />
      <EqualTick x1={ox2} y1={cy} x2={p2x} y2={p2y} count={1} color={INDIGO} />
      <EqualTick x1={ox2} y1={cy} x2={pp2x} y2={pp2y} count={1} color={ROSE} />
      <RightAngleMark vx={ox2} vy={cy} ux={1} uy={0} wx={0} wy={1} r={14} color={SLATE} />
      <path d={arc2.d} fill="none" stroke={ROSE} strokeWidth={2.1} markerEnd={`url(#${negArrId})`} data-arrow-kind="rotation" />
      <text x={Number(arc2.midX.toFixed(1))} y={Number((arc2.midY + 4).toFixed(1))} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>−90°</text>

      <circle cx={ox2} cy={cy} r={4.2} fill={ROSE} />
      <circle cx={p2x} cy={p2y} r={4} fill={INDIGO} />
      <circle cx={pp2x} cy={pp2y} r={4} fill={ROSE} />
      <text x={ox2 - 12} y={cy - 10} fontSize="13" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>
      <text x={p2x + 12} y={p2y + 4} fontSize="13" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>
      <text x={pp2x} y={pp2y + 16} fontSize="13" fontWeight="bold" textAnchor="middle" fill={ROSE}>P&apos;</text>
      <text x={ox2 + 14} y={cy - 44} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>Negatív (óra szerinti)</text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 8. Rotation270EquivFigure – +270° = −90° és 180° = középpontos tükrözés
// ───────────────────────────────────────────────────────────────────────────

export interface Rotation270EquivFigureProps {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function Rotation270EquivFigure({
  title,
  footer,
  ariaLabel = 'A +270°-os és a −90°-os forgatás ugyanarra a pontra viszi P-t, a 180°-os pedig középpontos tükrözés',
  maxWidth = 460,
}: Rotation270EquivFigureProps) {
  const uid = useId().replace(/:/g, '');
  const arr270Id = `rot270-${uid}`;
  const arr90Id = `rotm90-${uid}`;

  const W = 460;
  const H = title || footer ? 276 : 246;
  const ox = 230;
  const oy = title ? 142 : 128;
  const R = 88;

  const px = ox + R;
  const py = oy;
  const p180x = ox - R;
  const p180y = oy;
  const p270x = ox;
  const p270y = oy + R;

  const arc270 = buildRotationArcPath(ox, oy, 1, 0, 52, 270);
  const arcM90 = buildRotationArcPath(ox, oy, 1, 0, 32, -90);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arr270Id} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
        </marker>
        <marker id={arr90Id} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={AMBER} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <circle cx={ox} cy={oy} r={R} fill="none" stroke={GRID} strokeWidth={1.5} strokeDasharray="5 4" />

      {/* OP, OP180, OP270 sugarak */}
      <line x1={p180x} y1={p180y} x2={px} y2={py} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={p270x} y2={p270y} stroke={EMERALD} strokeWidth={2.4} />

      <RightAngleMark vx={ox} vy={oy} ux={1} uy={0} wx={0} wy={1} r={14} color={SLATE} />

      {/* +270° hosszú ív */}
      <path d={arc270.d} fill="none" stroke={PURPLE} strokeWidth={2} markerEnd={`url(#${arr270Id})`} data-arrow-kind="rotation" />
      <text x={ox - 54} y={oy - 44} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>+270°</text>

      {/* -90° rövid ív */}
      <path d={arcM90.d} fill="none" stroke={AMBER} strokeWidth={2} markerEnd={`url(#${arr90Id})`} data-arrow-kind="rotation" />
      <text x={ox + 44} y={oy + 38} fontSize="12" fontWeight="bold" textAnchor="middle" fill={AMBER}>−90°</text>

      {/* Pontok */}
      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={ox - 12} y={oy - 10} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      <circle cx={px} cy={py} r={4.5} fill={INDIGO} />
      <text x={px + 14} y={py + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>

      <circle cx={p180x} cy={p180y} r={4.2} fill={SLATE} />
      <text x={p180x - 22} y={p180y + 4} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>P₁₈₀</text>

      <circle cx={p270x} cy={p270y} r={4.8} fill={EMERALD} />
      <text x={p270x + 22} y={p270y + 14} fontSize="13" fontWeight="bold" textAnchor="middle" fill={EMERALD}>P&apos;</text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 9. EquilateralRotation60Figure – 60°-os forgatás → szabályos OPP' háromszög!
// ───────────────────────────────────────────────────────────────────────────

export interface EquilateralRotation60FigureProps {
  sideLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function EquilateralRotation60Figure({
  sideLabel = 'r',
  title,
  footer,
  ariaLabel = '60°-os elforgatásnál az OPP\' háromszög szabályos háromszög',
  maxWidth = 460,
}: EquilateralRotation60FigureProps) {
  const uid = useId().replace(/:/g, '');
  const arrId = `eq60-${uid}`;

  const W = 460;
  const H = title || footer ? 268 : 238;
  const ox = 175;
  const oy = title ? 200 : 186;
  const R = 136;

  const [ux, uy] = rotateSvgVec(1, 0, 8);
  const [wx, wy] = rotateSvgVec(ux, uy, 60);
  const Px = ox + R * ux;
  const Py = oy + R * uy;
  const Ppx = ox + R * wx;
  const Ppy = oy + R * wy;

  const arc = buildRotationArcPath(ox, oy, ux, uy, 44, 60);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <polygon points={`${ox},${oy} ${Px},${Py} ${Ppx},${Ppy}`} fill={FILL_SOFT_EMERALD} stroke="none" />
      <line x1={ox} y1={oy} x2={Px} y2={Py} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={ox} y1={oy} x2={Ppx} y2={Ppy} stroke={EMERALD} strokeWidth={2.4} />
      <line x1={Px} y1={Py} x2={Ppx} y2={Ppy} stroke={PURPLE} strokeWidth={2.4} />

      <EqualTick x1={ox} y1={oy} x2={Px} y2={Py} count={1} color={INDIGO} />
      <EqualTick x1={ox} y1={oy} x2={Ppx} y2={Ppy} count={1} color={EMERALD} />
      <EqualTick x1={Px} y1={Py} x2={Ppx} y2={Ppy} count={1} color={PURPLE} />

      {/* 60°-os forgatási ív */}
      <path d={arc.d} fill="none" stroke={PURPLE} strokeWidth={2} markerEnd={`url(#${arrId})`} data-arrow-kind="rotation" />
      <text x={Number(arc.midX.toFixed(1))} y={Number((arc.midY + 4).toFixed(1))} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
        +60°
      </text>

      {/* Alapszögek 60° */}
      <AngleArc vx={Px} vy={Py} ux={ox - Px} uy={oy - Py} wx={Ppx - Px} wy={Ppy - Py} r={22} labelR={38} color={ROSE} label="60°" />
      <AngleArc vx={Ppx} vy={Ppy} ux={ox - Ppx} uy={oy - Ppy} wx={Px - Ppx} wy={Py - Ppy} r={22} labelR={38} color={ROSE} label="60°" />

      {/* Oldalfeliratok */}
      {sideLabel && (
        <>
          <text x={(ox + Px) / 2 + 4} y={(oy + Py) / 2 + 19} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INDIGO}>{sideLabel}</text>
          <text x={(ox + Ppx) / 2 - 16} y={(oy + Ppy) / 2 - 2} fontSize="12" fontWeight="bold" textAnchor="middle" fill={EMERALD}>{sideLabel}</text>
          <text x={(Px + Ppx) / 2 + 18} y={(Py + Ppy) / 2 - 4} fontSize="12" fontWeight="bold" textAnchor="middle" fill={PURPLE}>{sideLabel}</text>
        </>
      )}

      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={ox - 12} y={oy + 14} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      <circle cx={Px} cy={Py} r={4.2} fill={INDIGO} />
      <text x={Px + 14} y={Py + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>

      <circle cx={Ppx} cy={Ppy} r={4.2} fill={EMERALD} />
      <text x={Ppx} y={Ppy - 11} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>P&apos;</text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 10. TwoIntersectingAxesRotationFigure – Két metsző tengelyre tükrözés = 2α forgatás O körül
// ───────────────────────────────────────────────────────────────────────────

export interface TwoIntersectingAxesRotationFigureProps {
  axisAngleDeg?: number;
  axisAngleLabel?: string;
  rotAngleLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function TwoIntersectingAxesRotationFigure({
  axisAngleDeg = 40,
  axisAngleLabel = '40°',
  rotAngleLabel = '+80°',
  title,
  footer,
  ariaLabel = 'Két metsző tengelyre való egymás utáni tükrözés a metszéspont körüli kétszeres szögű forgatás',
  maxWidth = 460,
}: TwoIntersectingAxesRotationFigureProps) {
  const uid = useId().replace(/:/g, '');
  const arrId = `axes-rot-${uid}`;

  const W = 460;
  const H = title || footer ? 276 : 246;
  const ox = 165;
  const oy = title ? 196 : 182;
  const axisLen = 175;
  const R = 122;

  // t1 tengely 15°-on, t2 tengely (15 + axisAngleDeg)°-on
  const t1Deg = 15;
  const t2Deg = t1Deg + axisAngleDeg;
  const [t1x, t1y] = rotateSvgVec(1, 0, t1Deg);
  const [t2x, t2y] = rotateSvgVec(1, 0, t2Deg);

  // P pont 0°-on -> t1-re tükrözve 30°-on (P1) -> t2-re tükrözve (2*t2Deg - 30) = 2*axisAngleDeg = 80°-on (P')
  const pDeg = 0;
  const p1Deg = 2 * t1Deg - pDeg;
  const p2Deg = 2 * t2Deg - p1Deg;

  const [pxu, pyu] = rotateSvgVec(1, 0, pDeg);
  const [p1xu, p1yu] = rotateSvgVec(1, 0, p1Deg);
  const [p2xu, p2yu] = rotateSvgVec(1, 0, p2Deg);

  const P = { x: ox + R * pxu, y: oy + R * pyu };
  const P1 = { x: ox + R * p1xu, y: oy + R * p1yu };
  const P2 = { x: ox + R * p2xu, y: oy + R * p2yu };

  const rotArc = buildRotationArcPath(ox, oy, pxu, pyu, 62, p2Deg - pDeg);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arrId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={23} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Segédkör */}
      <circle cx={ox} cy={oy} r={R} fill="none" stroke={GRID} strokeWidth={1.3} strokeDasharray="5 4" />

      {/* t1 és t2 tengelyek (nyíl nélkül) */}
      <line x1={ox - 34 * t1x} y1={oy - 34 * t1y} x2={ox + axisLen * t1x} y2={oy + axisLen * t1y} stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" data-mirror-axis="true" />
      <line x1={ox - 34 * t2x} y1={oy - 34 * t2y} x2={ox + axisLen * t2x} y2={oy + axisLen * t2y} stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" data-mirror-axis="true" />
      <text x={ox + (axisLen + 12) * t1x} y={oy + (axisLen + 12) * t1y + 4} fontSize="12.5" fontWeight="bold" fill={AMBER}>t₁</text>
      <text x={ox + (axisLen + 12) * t2x} y={oy + (axisLen + 12) * t2y + 4} fontSize="12.5" fontWeight="bold" fill={AMBER}>t₂</text>

      {/* Tengelyek közti α szög */}
      <AngleArc vx={ox} vy={oy} ux={t1x} uy={t1y} wx={t2x} wy={t2y} r={34} labelR={48} color={AMBER} label={axisAngleLabel} />

      {/* OP, OP1, OP' sugarak */}
      <line x1={ox} y1={oy} x2={P.x} y2={P.y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={P1.x} y2={P1.y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={ox} y1={oy} x2={P2.x} y2={P2.y} stroke={EMERALD} strokeWidth={2.2} />

      {/* Tükrözési összekötők */}
      <line x1={P.x} y1={P.y} x2={P1.x} y2={P1.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />

      {/* 2α forgatási irányív */}
      <path d={rotArc.d} fill="none" stroke={PURPLE} strokeWidth={2} markerEnd={`url(#${arrId})`} data-arrow-kind="rotation" />
      <text x={Number((rotArc.midX + 10).toFixed(1))} y={Number((rotArc.midY + 2).toFixed(1))} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>
        {rotAngleLabel}
      </text>

      {/* Pontok */}
      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={ox - 12} y={oy + 15} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>O</text>

      <circle cx={P.x} cy={P.y} r={4.2} fill={INDIGO} />
      <text x={P.x + 14} y={P.y + 4} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={INDIGO}>P</text>

      <circle cx={P1.x} cy={P1.y} r={3.8} fill={MUTED} />
      <text x={P1.x + 14} y={P1.y - 4} fontSize="13" fontWeight="bold" textAnchor="middle" fill={MUTED}>P₁</text>

      <circle cx={P2.x} cy={P2.y} r={4.2} fill={EMERALD} />
      <text x={P2.x + 2} y={P2.y - 12} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={EMERALD}>P&apos;</text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}
