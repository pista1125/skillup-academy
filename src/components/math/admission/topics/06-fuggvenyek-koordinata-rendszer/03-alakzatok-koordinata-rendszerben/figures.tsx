import { useId } from 'react';

/** 6.3 Alakzatok a koordináta-rendszerben – altéma-specifikus egyedi SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const AXIS = '#334155';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

export interface GridPoint {
  name: string;
  x: number;
  y: number;
  dx?: number;
  dy?: number;
  color?: string;
  showCoord?: boolean;
  isUnknown?: boolean;
}

function makePlaneGeometry(xMin: number, xMax: number, yMin: number, yMax: number, targetSize = 380) {
  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const padL = 28;
  const padR = 26;
  const padT = 26;
  const padB = 28;
  const u = Math.min(34, Math.max(22, Math.floor((targetSize - padL - padR) / Math.max(cols, rows))));
  const W = cols * u + padL + padR;
  const H = rows * u + padT + padB;
  const X = (x: number) => padL + (x - xMin) * u;
  const Y = (y: number) => padT + (yMax - y) * u;
  return { cols, rows, u, W, H, X, Y };
}

function GridAxes({
  xMin,
  xMax,
  yMin,
  yMax,
  u,
  X,
  Y,
  arrowId,
  tickStep = 1,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  u: number;
  X: (x: number) => number;
  Y: (y: number) => number;
  arrowId: string;
  tickStep?: number;
}) {
  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const hasXAxis = yMin <= 0 && yMax >= 0;
  const hasYAxis = xMin <= 0 && xMax >= 0;
  const xAxisY = hasXAxis ? Y(0) : Y(yMin);
  const yAxisX = hasYAxis ? X(0) : X(xMin);

  return (
    <g>
      {Array.from({ length: cols + 1 }, (_, i) => {
        const xv = xMin + i;
        const isZero = xv === 0;
        return (
          <line
            key={`vx-${xv}`}
            x1={X(xv)}
            x2={X(xv)}
            y1={Y(yMax)}
            y2={Y(yMin)}
            stroke={isZero ? '#94a3b8' : GRID}
            strokeWidth={isZero ? 1.1 : 1}
          />
        );
      })}
      {Array.from({ length: rows + 1 }, (_, i) => {
        const yv = yMin + i;
        const isZero = yv === 0;
        return (
          <line
            key={`hy-${yv}`}
            x1={X(xMin)}
            x2={X(xMax)}
            y1={Y(yv)}
            y2={Y(yv)}
            stroke={isZero ? '#94a3b8' : GRID}
            strokeWidth={isZero ? 1.1 : 1}
          />
        );
      })}

      {/* x-tengely */}
      <line
        x1={X(xMin) - 4}
        x2={X(xMax) + 12}
        y1={xAxisY}
        y2={xAxisY}
        stroke={AXIS}
        strokeWidth={1.7}
        markerEnd={`url(#${arrowId})`}
      />
      <text x={X(xMax) + 14} y={xAxisY + 4} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={AXIS}>
        x
      </text>

      {/* y-tengely */}
      <line
        x1={yAxisX}
        x2={yAxisX}
        y1={Y(yMin) + 4}
        y2={Y(yMax) - 12}
        stroke={AXIS}
        strokeWidth={1.7}
        markerEnd={`url(#${arrowId})`}
      />
      <text x={yAxisX + 7} y={Y(yMax) - 9} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={AXIS}>
        y
      </text>

      {/* x-beosztások */}
      {Array.from({ length: cols + 1 }, (_, i) => {
        const xv = xMin + i;
        if (xv === 0 && hasYAxis) return null;
        if (xv % tickStep !== 0) return null;
        return (
          <g key={`tx-${xv}`}>
            <line x1={X(xv)} x2={X(xv)} y1={xAxisY - 3} y2={xAxisY + 3} stroke={AXIS} strokeWidth={1.2} />
            <text
              x={X(xv)}
              y={xAxisY + (u >= 26 ? 14 : 12)}
              textAnchor="middle"
              fontSize={10}
              fontWeight={600}
              fill={MUTED}
            >
              {xv}
            </text>
          </g>
        );
      })}

      {/* y-beosztások */}
      {Array.from({ length: rows + 1 }, (_, i) => {
        const yv = yMin + i;
        if (yv === 0) return null;
        if (yv % tickStep !== 0) return null;
        return (
          <g key={`ty-${yv}`}>
            <line x1={yAxisX - 3} x2={yAxisX + 3} y1={Y(yv)} y2={Y(yv)} stroke={AXIS} strokeWidth={1.2} />
            <text
              x={yAxisX - 6}
              y={Y(yv) + 3.5}
              textAnchor="end"
              fontSize={10}
              fontWeight={600}
              fill={MUTED}
            >
              {yv}
            </text>
          </g>
        );
      })}

      {/* 0 az origónál */}
      {hasXAxis && hasYAxis && (
        <text x={yAxisX - 6} y={xAxisY + 13} textAnchor="end" fontSize={10} fontWeight={700} fill={SLATE}>
          0
        </text>
      )}
    </g>
  );
}

function RightAngleMarker({
  vx,
  vy,
  p1x,
  p1y,
  p2x,
  p2y,
  size = 14,
  color = INDIGO,
}: {
  vx: number;
  vy: number;
  p1x: number;
  p1y: number;
  p2x: number;
  p2y: number;
  size?: number;
  color?: string;
}) {
  const dx1 = p1x - vx;
  const dy1 = p1y - vy;
  const len1 = Math.hypot(dx1, dy1) || 1;
  const u1x = dx1 / len1;
  const u1y = dy1 / len1;

  const dx2 = p2x - vx;
  const dy2 = p2y - vy;
  const len2 = Math.hypot(dx2, dy2) || 1;
  const u2x = dx2 / len2;
  const u2y = dy2 / len2;

  const ax = vx + u1x * size;
  const ay = vy + u1y * size;
  const bx = vx + u2x * size;
  const by = vy + u2y * size;

  const cross = u1x * u2y - u1y * u2x;
  const sweep = cross >= 0 ? 1 : 0;

  const mx = u1x + u2x;
  const my = u1y + u2y;
  const mlen = Math.hypot(mx, my) || 1;
  const dotX = vx + (mx / mlen) * (size * 0.52);
  const dotY = vy + (my / mlen) * (size * 0.52);

  return (
    <g>
      <path
        d={`M ${ax} ${ay} A ${size} ${size} 0 0 ${sweep} ${bx} ${by}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={dotX} cy={dotY} r={1.8} fill={color} />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Általános sokszög a koordináta-rendszerben
// ─────────────────────────────────────────────────────────────

export function PolygonGridFigure({
  xMin = -4,
  xMax = 5,
  yMin = -3,
  yMax = 5,
  points,
  extraPoints,
  polygon = true,
  diagonals,
  splitLines,
  rightAngles,
  sideLabels,
  fill = 'rgba(124, 58, 237, 0.14)',
  stroke = PURPLE,
  tickStep = 1,
  ariaText,
  maxWidth = 440,
}: {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  points: GridPoint[];
  extraPoints?: GridPoint[];
  polygon?: boolean;
  diagonals?: [number, number][];
  splitLines?: { x1: number; y1: number; x2: number; y2: number; color?: string }[];
  rightAngles?: { x: number; y: number; to1: [number, number]; to2: [number, number]; size?: number; color?: string }[];
  sideLabels?: { x: number; y: number; text: string; dx?: number; dy?: number; color?: string }[];
  fill?: string;
  stroke?: string;
  tickStep?: number;
  ariaText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `pgf-arr-${uid}`;
  const { u, W, H, X, Y } = makePlaneGeometry(xMin, xMax, yMin, yMax, 400);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Alakzat ábrázolása a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={AXIS} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <GridAxes xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} u={u} X={X} Y={Y} arrowId={arrowId} tickStep={tickStep} />

      {polygon && points.length >= 3 && (
        <polygon
          points={points.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ')}
          fill={fill}
          stroke={stroke}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      )}

      {diagonals?.map(([i, j], idx) => {
        const a = points[i];
        const b = points[j];
        if (!a || !b) return null;
        return (
          <line
            key={`diag-${idx}`}
            x1={X(a.x)}
            y1={Y(a.y)}
            x2={X(b.x)}
            y2={Y(b.y)}
            stroke={INDIGO}
            strokeWidth={1.6}
            strokeDasharray="5 4"
          />
        );
      })}

      {splitLines?.map((ln, idx) => (
        <line
          key={`spl-${idx}`}
          x1={X(ln.x1)}
          y1={Y(ln.y1)}
          x2={X(ln.x2)}
          y2={Y(ln.y2)}
          stroke={ln.color ?? ROSE}
          strokeWidth={1.8}
          strokeDasharray="5 3"
        />
      ))}

      {rightAngles?.map((ra, idx) => (
        <RightAngleMarker
          key={`ra-${idx}`}
          vx={X(ra.x)}
          vy={Y(ra.y)}
          p1x={X(ra.to1[0])}
          p1y={Y(ra.to1[1])}
          p2x={X(ra.to2[0])}
          p2y={Y(ra.to2[1])}
          size={ra.size ?? 14}
          color={ra.color ?? INDIGO}
        />
      ))}

      {sideLabels?.map((sl, idx) => (
        <g key={`sl-${idx}`}>
          <rect
            x={X(sl.x) + (sl.dx ?? 0) - 22}
            y={Y(sl.y) + (sl.dy ?? 0) - 10}
            width={44}
            height={17}
            rx={4}
            fill="#ffffff"
            fillOpacity={0.9}
          />
          <text
            x={X(sl.x) + (sl.dx ?? 0)}
            y={Y(sl.y) + (sl.dy ?? 0) + 2}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={800}
            fill={sl.color ?? INDIGO}
          >
            {sl.text}
          </text>
        </g>
      ))}

      {points.map((p, idx) => {
        const col = p.isUnknown ? ROSE : p.color ?? PURPLE;
        const label = p.showCoord ? `${p.name}(${p.x}; ${p.y})` : p.name;
        const dx = p.dx ?? 7;
        const dy = p.dy ?? -7;
        return (
          <g key={`pt-${idx}`}>
            <circle cx={X(p.x)} cy={Y(p.y)} r={4.2} fill={col} stroke="#ffffff" strokeWidth={1.4} />
            <text
              x={X(p.x) + dx}
              y={Y(p.y) + dy}
              fontSize={12}
              fontWeight={800}
              fill={p.isUnknown ? ROSE : SLATE}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {label}
            </text>
          </g>
        );
      })}

      {extraPoints?.map((p, idx) => {
        const col = p.color ?? ROSE;
        const label = p.showCoord ? `${p.name}(${p.x}; ${p.y})` : p.name;
        const dx = p.dx ?? 7;
        const dy = p.dy ?? -7;
        return (
          <g key={`ept-${idx}`}>
            <circle cx={X(p.x)} cy={Y(p.y)} r={4.2} fill={col} stroke="#ffffff" strokeWidth={1.4} />
            <text
              x={X(p.x) + dx}
              y={Y(p.y) + dy}
              fontSize={11.5}
              fontWeight={800}
              fill={col}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Rácssokszög területe befoglaló téglalappal (8. osztály)
// ─────────────────────────────────────────────────────────────

export interface CornerTriangle {
  points: [number, number][];
  label?: string;
  labelPos?: [number, number];
  fill?: string;
}

export function EnclosingBoxAreaFigure({
  xMin = -4,
  xMax = 5,
  yMin = -3,
  yMax = 5,
  polygon,
  box,
  cornerTriangles = [],
  boxLabels,
  hideSubAreas = false,
  hideDimensions = false,
  ariaText,
  maxWidth = 440,
}: {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  polygon: GridPoint[];
  box: { x1: number; y1: number; x2: number; y2: number };
  cornerTriangles?: CornerTriangle[];
  boxLabels?: { widthText?: string; heightText?: string };
  hideSubAreas?: boolean;
  hideDimensions?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `eba-arr-${uid}`;
  const { u, W, H, X, Y } = makePlaneGeometry(xMin, xMax, yMin, yMax, 400);

  const bx1 = Math.min(box.x1, box.x2);
  const bx2 = Math.max(box.x1, box.x2);
  const by1 = Math.min(box.y1, box.y2);
  const by2 = Math.max(box.y1, box.y2);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Rácssokszög a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={AXIS} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <GridAxes xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} u={u} X={X} Y={Y} arrowId={arrowId} />

      {/* Sarok-háromszögek színezése */}
      {cornerTriangles.map((tri, idx) => (
        <g key={`tri-${idx}`}>
          <polygon
            points={tri.points.map(([px, py]) => `${X(px)},${Y(py)}`).join(' ')}
            fill={tri.fill ?? 'rgba(245, 158, 11, 0.18)'}
            stroke="none"
          />
          {!hideSubAreas && tri.label && tri.labelPos && (
            <text
              x={X(tri.labelPos[0])}
              y={Y(tri.labelPos[1]) + 4}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={800}
              fill={AMBER}
            >
              {tri.label}
            </text>
          )}
        </g>
      ))}

      {/* Befoglaló téglalap szaggatott kerete */}
      <rect
        x={X(bx1)}
        y={Y(by2)}
        width={X(bx2) - X(bx1)}
        height={Y(by1) - Y(by2)}
        fill="none"
        stroke={ROSE}
        strokeWidth={1.8}
        strokeDasharray="6 4"
      />

      {/* A vizsgált rácssokszög */}
      <polygon
        points={polygon.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ')}
        fill="rgba(124, 58, 237, 0.2)"
        stroke={PURPLE}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* Befoglaló téglalap méretei */}
      {!hideDimensions && boxLabels?.widthText && (
        <text
          x={(X(bx1) + X(bx2)) / 2}
          y={Y(by2) - 6}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={800}
          fill={ROSE}
        >
          {boxLabels.widthText}
        </text>
      )}
      {!hideDimensions && boxLabels?.heightText && (
        <text
          x={X(bx2) + 8}
          y={(Y(by1) + Y(by2)) / 2 + 4}
          textAnchor="start"
          fontSize={10.5}
          fontWeight={800}
          fill={ROSE}
        >
          {boxLabels.heightText}
        </text>
      )}

      {/* Csúcspontok */}
      {polygon.map((p, idx) => (
        <g key={`v-${idx}`}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={4.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
          <text
            x={X(p.x) + (p.dx ?? 7)}
            y={Y(p.y) + (p.dy ?? -7)}
            fontSize={12}
            fontWeight={800}
            fill={SLATE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {p.showCoord ? `${p.name}(${p.x}; ${p.y})` : p.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Hiányzó negyedik csúcs meghatározása (lépésnyilakkal vagy ? móddal)
// ─────────────────────────────────────────────────────────────

export function MissingVertexFigure({
  xMin = -4,
  xMax = 6,
  yMin = -3,
  yMax = 6,
  A,
  B,
  C,
  D,
  hideD = false,
  showSteps = false,
  stepLabelBA,
  stepLabelCD,
  drawDiagonals = false,
  ariaText,
  maxWidth = 440,
}: {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  A: GridPoint;
  B: GridPoint;
  C: GridPoint;
  D?: GridPoint;
  hideD?: boolean;
  showSteps?: boolean;
  stepLabelBA?: string;
  stepLabelCD?: string;
  drawDiagonals?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `mvf-arr-${uid}`;
  const stepArrId = `mvf-step-${uid}`;
  const { u, W, H, X, Y } = makePlaneGeometry(xMin, xMax, yMin, yMax, 400);

  const knownPts = [A, B, C];
  const showCompletedD = Boolean(D) && !hideD;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Három adott csúcspont a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={AXIS} />
        </marker>
        <marker id={stepArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <GridAxes xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} u={u} X={X} Y={Y} arrowId={arrowId} />

      {/* Ha D ismert és megjeleníthető, kirajzoljuk a teljes négyszöget */}
      {showCompletedD && D ? (
        <polygon
          points={`${X(A.x)},${Y(A.y)} ${X(B.x)},${Y(B.y)} ${X(C.x)},${Y(C.y)} ${X(D.x)},${Y(D.y)}`}
          fill="rgba(124, 58, 237, 0.13)"
          stroke={PURPLE}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      ) : (
        <polyline
          points={`${X(A.x)},${Y(A.y)} ${X(B.x)},${Y(B.y)} ${X(C.x)},${Y(C.y)}`}
          fill="none"
          stroke={PURPLE}
          strokeWidth={2.3}
          strokeLinejoin="round"
        />
      )}

      {showCompletedD && D && drawDiagonals && (
        <g stroke={INDIGO} strokeWidth={1.4} strokeDasharray="5 4">
          <line x1={X(A.x)} y1={Y(A.y)} x2={X(C.x)} y2={Y(C.y)} />
          <line x1={X(B.x)} y1={Y(B.y)} x2={X(D.x)} y2={Y(D.y)} />
        </g>
      )}

      {/* Lépésnyilak elmélethez / megoldáshoz (B → A és C → D) */}
      {showSteps && showCompletedD && D && (
        <g>
          <line
            x1={X(B.x)}
            y1={Y(B.y)}
            x2={X(A.x)}
            y2={Y(A.y)}
            stroke={EMERALD}
            strokeWidth={2.4}
            markerEnd={`url(#${stepArrId})`}
          />
          <line
            x1={X(C.x)}
            y1={Y(C.y)}
            x2={X(D.x)}
            y2={Y(D.y)}
            stroke={EMERALD}
            strokeWidth={2.4}
            strokeDasharray="5 3"
            markerEnd={`url(#${stepArrId})`}
          />
          {stepLabelBA && (
            <text
              x={(X(B.x) + X(A.x)) / 2 - 4}
              y={(Y(B.y) + Y(A.y)) / 2 - 8}
              textAnchor="middle"
              fontSize={10}
              fontWeight={800}
              fill={EMERALD}
            >
              {stepLabelBA}
            </text>
          )}
          {stepLabelCD && (
            <text
              x={(X(C.x) + X(D.x)) / 2 + 4}
              y={(Y(C.y) + Y(D.y)) / 2 - 8}
              textAnchor="middle"
              fontSize={10}
              fontWeight={800}
              fill={EMERALD}
            >
              {stepLabelCD}
            </text>
          )}
        </g>
      )}

      {/* A, B, C csúcsok */}
      {knownPts.map((p) => (
        <g key={p.name}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={4.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
          <text
            x={X(p.x) + (p.dx ?? 7)}
            y={Y(p.y) + (p.dy ?? -7)}
            fontSize={12}
            fontWeight={800}
            fill={SLATE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {p.showCoord ? `${p.name}(${p.x}; ${p.y})` : p.name}
          </text>
        </g>
      ))}

      {/* D csúcs (csak ha nincs elrejtve!) */}
      {showCompletedD && D && (
        <g>
          <circle cx={X(D.x)} cy={Y(D.y)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
          <text
            x={X(D.x) + (D.dx ?? 7)}
            y={Y(D.y) + (D.dy ?? -7)}
            fontSize={12}
            fontWeight={800}
            fill={ROSE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {D.showCoord ? `${D.name}(${D.x}; ${D.y})` : D.name}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Tengelypárhuzamos összetett alakzat (L-alakzat, felbontás 6. oszt.)
// ─────────────────────────────────────────────────────────────

export function CompositeRectGridFigure({
  xMin = -1,
  xMax = 7,
  yMin = -1,
  yMax = 6,
  points,
  splitLines = [],
  regionLabels = [],
  hideLengths = false,
  ariaText,
  maxWidth = 440,
}: {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  points: GridPoint[];
  splitLines?: { x1: number; y1: number; x2: number; y2: number }[];
  regionLabels?: { x: number; y: number; text: string; color?: string }[];
  hideLengths?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `crg-arr-${uid}`;
  const { u, W, H, X, Y } = makePlaneGeometry(xMin, xMax, yMin, yMax, 400);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Tengelypárhuzamos sokszög a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={AXIS} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <GridAxes xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} u={u} X={X} Y={Y} arrowId={arrowId} />

      <polygon
        points={points.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ')}
        fill="rgba(5, 150, 105, 0.14)"
        stroke={EMERALD}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {splitLines.map((ln, idx) => (
        <line
          key={`sp-${idx}`}
          x1={X(ln.x1)}
          y1={Y(ln.y1)}
          x2={X(ln.x2)}
          y2={Y(ln.y2)}
          stroke={ROSE}
          strokeWidth={1.8}
          strokeDasharray="5 3"
        />
      ))}

      {!hideLengths &&
        regionLabels.map((rl, idx) => (
          <text
            key={`rl-${idx}`}
            x={X(rl.x)}
            y={Y(rl.y) + 4}
            textAnchor="middle"
            fontSize={11}
            fontWeight={800}
            fill={rl.color ?? INDIGO}
          >
            {rl.text}
          </text>
        ))}

      {points.map((p, idx) => (
        <g key={`cp-${idx}`}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={3.8} fill={EMERALD} stroke="#ffffff" strokeWidth={1.3} />
          {p.name && (
            <text
              x={X(p.x) + (p.dx ?? 6)}
              y={Y(p.y) + (p.dy ?? -6)}
              fontSize={11.5}
              fontWeight={800}
              fill={SLATE}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {p.showCoord ? `${p.name}(${p.x}; ${p.y})` : p.name}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Adott területű háromszög több lehetséges csúcsa (8. oszt.)
// ─────────────────────────────────────────────────────────────

export function GivenAreaSolutionsFigure({
  xMin = -3,
  xMax = 7,
  yMin = -5,
  yMax = 6,
  baseA,
  baseB,
  candidateLinesY,
  solutions,
  heightLabel,
  ariaText,
  maxWidth = 440,
}: {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  baseA: GridPoint;
  baseB: GridPoint;
  candidateLinesY: number[];
  solutions: GridPoint[];
  heightLabel?: { x: number; y1: number; y2: number; text: string };
  ariaText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `gas-arr-${uid}`;
  const { u, W, H, X, Y } = makePlaneGeometry(xMin, xMax, yMin, yMax, 400);
  const fills = ['rgba(124, 58, 237, 0.14)', 'rgba(5, 150, 105, 0.14)', 'rgba(225, 29, 72, 0.13)'];
  const strokes = [PURPLE, EMERALD, ROSE];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Adott területű háromszög több lehetséges harmadik csúcsa'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={AXIS} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <GridAxes xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} u={u} X={X} Y={Y} arrowId={arrowId} />

      {/* Párhuzamos egyenesek, amelyeken a harmadik csúcs feküdhet */}
      {candidateLinesY.map((cy, idx) => (
        <g key={`cl-${idx}`}>
          <line
            x1={X(xMin)}
            y1={Y(cy)}
            x2={X(xMax)}
            y2={Y(cy)}
            stroke={AMBER}
            strokeWidth={1.8}
            strokeDasharray="6 4"
          />
          <text
            x={X(xMax) - 4}
            y={Y(cy) - 5}
            textAnchor="end"
            fontSize={10}
            fontWeight={800}
            fill={AMBER}
            stroke="#ffffff"
            strokeWidth={2.5}
            paintOrder="stroke"
          >
            {`y = ${cy}`}
          </text>
        </g>
      ))}

      {/* Megoldásháromszögek */}
      {solutions.map((sol, idx) => (
        <polygon
          key={`tri-${idx}`}
          points={`${X(baseA.x)},${Y(baseA.y)} ${X(baseB.x)},${Y(baseB.y)} ${X(sol.x)},${Y(sol.y)}`}
          fill={fills[idx % fills.length]}
          stroke={sol.color ?? strokes[idx % strokes.length]}
          strokeWidth={1.9}
          strokeLinejoin="round"
        />
      ))}

      {/* Alap kiemelése */}
      <line x1={X(baseA.x)} y1={Y(baseA.y)} x2={X(baseB.x)} y2={Y(baseB.y)} stroke={INDIGO} strokeWidth={2.8} />

      {/* Magasság jelölése magyar derékszöggel */}
      {heightLabel && (
        <g>
          <line
            x1={X(heightLabel.x)}
            y1={Y(heightLabel.y1)}
            x2={X(heightLabel.x)}
            y2={Y(heightLabel.y2)}
            stroke={SLATE}
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
          <RightAngleMarker
            vx={X(heightLabel.x)}
            vy={Y(heightLabel.y1)}
            p1x={X(baseB.x)}
            p1y={Y(baseB.y)}
            p2x={X(heightLabel.x)}
            p2y={Y(heightLabel.y2)}
            size={12}
            color={SLATE}
          />
          <text
            x={X(heightLabel.x) + 18}
            y={(Y(heightLabel.y1) + Y(heightLabel.y2)) / 2 + 4}
            fontSize={10.5}
            fontWeight={800}
            fill={SLATE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {heightLabel.text}
          </text>
        </g>
      )}

      {/* Alap végpontjai */}
      {[baseA, baseB].map((p) => (
        <g key={p.name}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={4.3} fill={INDIGO} stroke="#ffffff" strokeWidth={1.4} />
          <text
            x={X(p.x) + (p.dx ?? 6)}
            y={Y(p.y) + (p.dy ?? 14)}
            fontSize={11.5}
            fontWeight={800}
            fill={SLATE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {p.showCoord ? `${p.name}(${p.x}; ${p.y})` : p.name}
          </text>
        </g>
      ))}

      {/* Megoldáscsúcsok */}
      {solutions.map((p, idx) => {
        const col = p.color ?? strokes[idx % strokes.length];
        return (
          <g key={`sol-${idx}`}>
            <circle cx={X(p.x)} cy={Y(p.y)} r={4.3} fill={col} stroke="#ffffff" strokeWidth={1.4} />
            <text
              x={X(p.x) + (p.dx ?? 6)}
              y={Y(p.y) + (p.dy ?? -7)}
              fontSize={11.5}
              fontWeight={800}
              fill={col}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {p.showCoord ? `${p.name}(${p.x}; ${p.y})` : p.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
