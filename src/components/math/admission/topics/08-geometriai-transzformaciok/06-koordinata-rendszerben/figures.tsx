import { useId } from 'react';

/**
 * 8.6 Transzformációk a koordináta-rendszerben – egyedi SVG-ábrák.
 *
 * Szigorú magyar geometriai és SVG-jelölési szabályok:
 * - Derékszög jelölése kizárólag negyedkörív + pont (<g data-right-angle="mark">).
 * - Tükörtengelyek / egyenesek nyílmentesek (data-mirror-axis="true", markerEnd nélkül).
 * - Nyílhegy kizárólag <marker> + markerEnd segítségével jelenhet meg az alábbi három esetben:
 *   1. data-arrow-kind="axis" (koordináta-tengelyek pozitív vége: x2 > x1 vagy y2 < y1),
 *   2. data-arrow-kind="vector" (eltolásvektor),
 *   3. data-arrow-kind="rotation" (forgatási irányív).
 * - Nincs markerStart, markerMid, orient="auto-start-reverse", manuális nyílhegy vagy kis/elforgatott <rect>.
 */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';

const LILAC = '#ede9fe';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const SOFT_ROSE = '#ffe4e6';
const SOFT_INDIGO = '#e0e7ff';

export type CoordColor = 'purple' | 'emerald' | 'indigo' | 'amber' | 'rose' | 'slate';

function colorPalette(c: CoordColor = 'purple'): {
  fill: string;
  text: string;
  soft: string;
} {
  switch (c) {
    case 'purple':
      return { fill: PURPLE, text: '#4c1d95', soft: LILAC };
    case 'emerald':
      return { fill: EMERALD, text: '#065f46', soft: SOFT_EMERALD };
    case 'indigo':
      return { fill: INDIGO, text: '#312e81', soft: SOFT_INDIGO };
    case 'amber':
      return { fill: AMBER, text: '#92400e', soft: SOFT_AMBER };
    case 'rose':
      return { fill: ROSE, text: '#9f1239', soft: SOFT_ROSE };
    case 'slate':
      return { fill: SLATE, text: SLATE, soft: '#f1f5f9' };
  }
}

const fmt = (n: number): string => String(Number(n.toFixed(2))).replace('.', ',');
const r2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * Magyar derékszög-jelölés: negyedkörív + középponti pont.
 * (vx, vy) a csúcs, (ux, uy) és (wx, wy) a két merőleges szár iránya SVG koordinátákban.
 */
function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 11,
  stroke = SLATE,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  stroke?: string;
}) {
  const lu = Math.hypot(ux, uy) || 1;
  const lw = Math.hypot(wx, wy) || 1;
  const nux = ux / lu;
  const nuy = uy / lu;
  const nwx = wx / lw;
  const nwy = wy / lw;

  const x1 = r2(vx + r * nux);
  const y1 = r2(vy + r * nuy);
  const x2 = r2(vx + r * nwx);
  const y2 = r2(vy + r * nwy);
  const sweep = nux * nwy - nuy * nwx >= 0 ? 1 : 0;
  const dotX = r2(vx + 0.35 * r * (nux + nwx));
  const dotY = r2(vy + 0.35 * r * (nuy + nwy));

  return (
    <g data-right-angle="mark">
      <path
        d={`M ${x1} ${y1} A ${r} ${r} 0 0 ${sweep} ${x2} ${y2}`}
        fill="none"
        stroke={stroke}
        strokeWidth={1.35}
      />
      <circle cx={dotX} cy={dotY} r={2} fill={stroke} />
    </g>
  );
}

interface GridSetup {
  W: number;
  H: number;
  X: (x: number) => number;
  Y: (y: number) => number;
  xTicks: number[];
  yTicks: number[];
}

function makeGrid(
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  hasTitle: boolean,
  maxWidth = 440,
): GridSetup {
  const cols = Math.max(xMax - xMin, 1);
  const rows = Math.max(yMax - yMin, 1);
  const padX = 28;
  const padTop = hasTitle ? 34 : 18;
  const padBottom = 22;
  const u = Math.min(34, Math.max(20, Math.floor((maxWidth - padX * 2) / cols)));
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBottom;
  const X = (x: number) => padX + (x - xMin) * u;
  const Y = (y: number) => padTop + (yMax - y) * u;
  const xTicks = Array.from({ length: cols + 1 }, (_, i) => xMin + i);
  const yTicks = Array.from({ length: rows + 1 }, (_, i) => yMin + i);
  return { W, H, X, Y, xTicks, yTicks };
}

function CoordGridBase({
  xMin,
  xMax,
  yMin,
  yMax,
  grid,
  axisMarkerId,
  title,
  showOriginRightAngle = true,
  highlightXColor,
  highlightYColor,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  grid: GridSetup;
  axisMarkerId: string;
  title?: string;
  showOriginRightAngle?: boolean;
  highlightXColor?: string;
  highlightYColor?: string;
}) {
  const { W, X, Y, xTicks, yTicks } = grid;
  const hasOrigin = xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0;
  const originInside = xMin < 0 && xMax > 0 && yMin < 0 && yMax > 0;

  return (
    <>
      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rács */}
      {xTicks.map((tx) => (
        <line
          key={`vx-${tx}`}
          x1={X(tx)}
          x2={X(tx)}
          y1={Y(yMax)}
          y2={Y(yMin)}
          stroke={GRID}
          strokeWidth={1}
        />
      ))}
      {yTicks.map((ty) => (
        <line
          key={`hy-${ty}`}
          x1={X(xMin)}
          x2={X(xMax)}
          y1={Y(ty)}
          y2={Y(ty)}
          stroke={GRID}
          strokeWidth={1}
        />
      ))}

      {/* Derékszög az origóban (x ⊥ y) */}
      {showOriginRightAngle && originInside && (
        <RightAngleMark vx={X(0)} vy={Y(0)} ux={1} uy={0} wx={0} wy={-1} r={11} stroke={MUTED} />
      )}

      {/* Tengelyek (nyíl kizárólag a pozitív végen!) */}
      {yMin <= 0 && yMax >= 0 && (
        <line
          data-arrow-kind="axis"
          x1={X(xMin) - 6}
          y1={Y(0)}
          x2={X(xMax) + 11}
          y2={Y(0)}
          stroke={highlightXColor ?? SLATE}
          strokeWidth={highlightXColor ? 2.4 : 1.7}
          markerEnd={`url(#${axisMarkerId})`}
        />
      )}
      {xMin <= 0 && xMax >= 0 && (
        <line
          data-arrow-kind="axis"
          x1={X(0)}
          y1={Y(yMin) + 6}
          x2={X(0)}
          y2={Y(yMax) - 11}
          stroke={highlightYColor ?? SLATE}
          strokeWidth={highlightYColor ? 2.4 : 1.7}
          markerEnd={`url(#${axisMarkerId})`}
        />
      )}

      {/* Tengelynevek */}
      {yMin <= 0 && yMax >= 0 && (
        <text
          x={X(xMax) + 14}
          y={Y(0) + 4}
          fontSize={12.5}
          fontWeight={800}
          fontStyle="italic"
          fill={highlightXColor ?? SLATE}
        >
          x
        </text>
      )}
      {xMin <= 0 && xMax >= 0 && (
        <text
          x={X(0) + 9}
          y={Y(yMax) - 4}
          fontSize={12.5}
          fontWeight={800}
          fontStyle="italic"
          fill={highlightYColor ?? SLATE}
        >
          y
        </text>
      )}

      {/* Beosztások */}
      {yMin <= 0 &&
        yMax >= 0 &&
        xTicks.map(
          (tx) =>
            tx !== 0 && (
              <g key={`xt-${tx}`}>
                <line
                  x1={X(tx)}
                  x2={X(tx)}
                  y1={Y(0) - 2.5}
                  y2={Y(0) + 2.5}
                  stroke={SLATE}
                  strokeWidth={1.1}
                />
                <text
                  x={X(tx)}
                  y={Y(0) + 13}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight={600}
                  fill={MUTED}
                >
                  {tx}
                </text>
              </g>
            ),
        )}
      {xMin <= 0 &&
        xMax >= 0 &&
        yTicks.map(
          (ty) =>
            ty !== 0 && (
              <g key={`yt-${ty}`}>
                <line
                  x1={X(0) - 2.5}
                  x2={X(0) + 2.5}
                  y1={Y(ty)}
                  y2={Y(ty)}
                  stroke={SLATE}
                  strokeWidth={1.1}
                />
                <text
                  x={X(0) - 6}
                  y={Y(ty) + 3.5}
                  textAnchor="end"
                  fontSize={10}
                  fontWeight={600}
                  fill={MUTED}
                >
                  {ty}
                </text>
              </g>
            ),
        )}
      {hasOrigin && (
        <text x={X(0) - 6} y={Y(0) + 13} textAnchor="end" fontSize={10} fontWeight={700} fill={SLATE}>
          0
        </text>
      )}
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Pont / alakzat tükrözése tengelyekre vagy az origóra
// ─────────────────────────────────────────────────────────────

export function CoordAxesReflectionFigure({
  px = 3,
  py = 2,
  mode = 'all',
  xMax = 4,
  yMax = 3,
  hideImage = false,
  hideReflectedCoords = false,
  showRightAngles = true,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  px?: number;
  py?: number;
  mode?: 'x' | 'y' | 'origin' | 'all';
  xMax?: number;
  yMax?: number;
  /** Ha igaz, a tükörkép egyáltalán nem látható (csak a kiindulási pont és a tükörtengely/középpont) */
  hideImage?: boolean;
  /** Ha igaz, a tükörkép pontja látszik, de a koordinátája helyett '?' szerepel */
  hideReflectedCoords?: boolean;
  showRightAngles?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `car-ax-${uid}`;
  const xMin = -xMax;
  const yMin = -yMax;
  const grid = makeGrid(xMin, xMax, yMin, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  const showX = mode === 'x' || mode === 'all';
  const showY = mode === 'y' || mode === 'all';
  const showO = mode === 'origin' || mode === 'all';

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title ?? 'Pont tükrözése a koordináta-tengelyekre és az origóra'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      <CoordGridBase
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
        showOriginRightAngle={showRightAngles}
        highlightXColor={mode === 'x' ? EMERALD : undefined}
        highlightYColor={mode === 'y' ? INDIGO : undefined}
      />

      {/* Nyílmentes tükörtengely-kiemelés (data-mirror-axis="true") */}
      {mode === 'x' && (
        <line
          data-mirror-axis="true"
          x1={X(xMin)}
          y1={Y(0)}
          x2={X(xMax)}
          y2={Y(0)}
          stroke={EMERALD}
          strokeWidth={2.4}
          strokeDasharray="6 3"
        />
      )}
      {mode === 'y' && (
        <line
          data-mirror-axis="true"
          x1={X(0)}
          y1={Y(yMin)}
          x2={X(0)}
          y2={Y(yMax)}
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeDasharray="6 3"
        />
      )}

      {/* Összekötők és derékszög-jelölés a tengelyre */}
      {!hideImage && showX && (
        <>
          <line
            x1={X(px)}
            y1={Y(py)}
            x2={X(px)}
            y2={Y(-py)}
            stroke={EMERALD}
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />
          {showRightAngles && px !== 0 && py !== 0 && (
            <RightAngleMark
              vx={X(px)}
              vy={Y(0)}
              ux={px > 0 ? -1 : 1}
              uy={0}
              wx={0}
              wy={py > 0 ? -1 : 1}
              r={9}
              stroke={EMERALD}
            />
          )}
        </>
      )}
      {!hideImage && showY && (
        <>
          <line
            x1={X(px)}
            y1={Y(py)}
            x2={X(-px)}
            y2={Y(py)}
            stroke={INDIGO}
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />
          {showRightAngles && px !== 0 && py !== 0 && (
            <RightAngleMark
              vx={X(0)}
              vy={Y(py)}
              ux={px > 0 ? 1 : -1}
              uy={0}
              wx={0}
              wy={py > 0 ? 1 : -1}
              r={9}
              stroke={INDIGO}
            />
          )}
        </>
      )}
      {!hideImage && showO && (
        <line
          x1={X(px)}
          y1={Y(py)}
          x2={X(-px)}
          y2={Y(-py)}
          stroke={AMBER}
          strokeWidth={1.6}
          strokeDasharray="4 3"
        />
      )}

      {/* Origó középpont kiemelése */}
      <circle cx={X(0)} cy={Y(0)} r={mode === 'origin' ? 4.8 : 3} fill={mode === 'origin' ? AMBER : SLATE} />
      <text x={X(0) + 6} y={Y(0) + 13} fontSize={10} fontWeight={800} fill={mode === 'origin' ? '#92400e' : SLATE}>
        O
      </text>

      {/* Eredeti P pont */}
      <circle cx={X(px)} cy={Y(py)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(px) + (px >= 0 ? 8 : -8)}
        y={Y(py) + (py >= 0 ? -8 : 15)}
        textAnchor={px >= 0 ? 'start' : 'end'}
        fontSize={12}
        fontWeight={800}
        fill="#4c1d95"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {`P(${fmt(px)}; ${fmt(py)})`}
      </text>

      {/* Kérdőjeles doboz, ha a képpont rejtett */}
      {hideImage && (
        <text
          x={X(mode === 'y' ? -px : mode === 'origin' ? -px : px)}
          y={Y(mode === 'x' ? -py : mode === 'origin' ? -py : py) + 5}
          textAnchor="middle"
          fontSize={16}
          fontWeight={900}
          fill={ROSE}
          stroke="#ffffff"
          strokeWidth={3.5}
          paintOrder="stroke"
        >
          ?
        </text>
      )}

      {/* Tükörképek */}
      {!hideImage && showX && (
        <g>
          <circle cx={X(px)} cy={Y(-py)} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
          <text
            x={X(px) + (px >= 0 ? 8 : -8)}
            y={Y(-py) + (-py >= 0 ? -8 : 16)}
            textAnchor={px >= 0 ? 'start' : 'end'}
            fontSize={11.5}
            fontWeight={800}
            fill="#065f46"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {hideReflectedCoords ? "P' = ?" : `Px(${fmt(px)}; ${fmt(-py)})`}
          </text>
        </g>
      )}
      {!hideImage && showY && (
        <g>
          <circle cx={X(-px)} cy={Y(py)} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.6} />
          <text
            x={X(-px) + (-px >= 0 ? 8 : -8)}
            y={Y(py) + (py >= 0 ? -8 : 16)}
            textAnchor={-px >= 0 ? 'start' : 'end'}
            fontSize={11.5}
            fontWeight={800}
            fill="#312e81"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {hideReflectedCoords ? "P' = ?" : `Py(${fmt(-px)}; ${fmt(py)})`}
          </text>
        </g>
      )}
      {!hideImage && showO && (
        <g>
          <circle cx={X(-px)} cy={Y(-py)} r={5} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
          <text
            x={X(-px) + (-px >= 0 ? 8 : -8)}
            y={Y(-py) + (-py >= 0 ? -8 : 16)}
            textAnchor={-px >= 0 ? 'start' : 'end'}
            fontSize={11.5}
            fontWeight={800}
            fill="#92400e"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {hideReflectedCoords ? "P' = ?" : `Po(${fmt(-px)}; ${fmt(-py)})`}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Tükrözés tengelypárhuzamos egyenesre (x = a vagy y = b) vagy C(a; b) pontra
// ─────────────────────────────────────────────────────────────

export function CoordMirrorLineFigure({
  px = -1,
  py = 2,
  mirrorKind = 'vertical',
  mirrorValue = 2,
  centerPoint,
  xMin = -3,
  xMax = 6,
  yMin = -2,
  yMax = 4,
  hideImage = false,
  hideImageCoords = false,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  px?: number;
  py?: number;
  mirrorKind?: 'vertical' | 'horizontal' | 'center';
  /** x = mirrorValue (vertical) vagy y = mirrorValue (horizontal) */
  mirrorValue?: number;
  centerPoint?: { x: number; y: number; label?: string };
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  hideImage?: boolean;
  hideImageCoords?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `cml-ax-${uid}`;
  const grid = makeGrid(xMin, xMax, yMin, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  let qx = px;
  let qy = py;
  if (mirrorKind === 'vertical') {
    qx = 2 * mirrorValue - px;
  } else if (mirrorKind === 'horizontal') {
    qy = 2 * mirrorValue - py;
  } else if (centerPoint) {
    qx = 2 * centerPoint.x - px;
    qy = 2 * centerPoint.y - py;
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title ?? 'Tükrözés tengellyel párhuzamos egyenesre vagy középpontra'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      <CoordGridBase
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
      />

      {/* Nyílmentes tükörtengely (x = a vagy y = b) */}
      {mirrorKind === 'vertical' && (
        <g>
          <line
            data-mirror-axis="true"
            x1={X(mirrorValue)}
            y1={Y(yMin)}
            x2={X(mirrorValue)}
            y2={Y(yMax)}
            stroke={ROSE}
            strokeWidth={2.4}
            strokeDasharray="6 4"
          />
          <text
            x={X(mirrorValue) + 6}
            y={Y(yMax) + 12}
            fontSize={11.5}
            fontWeight={800}
            fill={ROSE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {`t: x = ${fmt(mirrorValue)}`}
          </text>
        </g>
      )}
      {mirrorKind === 'horizontal' && (
        <g>
          <line
            data-mirror-axis="true"
            x1={X(xMin)}
            y1={Y(mirrorValue)}
            x2={X(xMax)}
            y2={Y(mirrorValue)}
            stroke={ROSE}
            strokeWidth={2.4}
            strokeDasharray="6 4"
          />
          <text
            x={X(xMax) - 6}
            y={Y(mirrorValue) - 7}
            textAnchor="end"
            fontSize={11.5}
            fontWeight={800}
            fill={ROSE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {`t: y = ${fmt(mirrorValue)}`}
          </text>
        </g>
      )}

      {/* Összekötő szakasz és derékszög a tükörtengelyen */}
      {!hideImage && (
        <line
          x1={X(px)}
          y1={Y(py)}
          x2={X(qx)}
          y2={Y(qy)}
          stroke={EMERALD}
          strokeWidth={1.6}
          strokeDasharray="4 3"
        />
      )}
      {!hideImage && mirrorKind === 'vertical' && px !== mirrorValue && (
        <RightAngleMark
          vx={X(mirrorValue)}
          vy={Y(py)}
          ux={px < mirrorValue ? -1 : 1}
          uy={0}
          wx={0}
          wy={-1}
          r={10}
          stroke={ROSE}
        />
      )}
      {!hideImage && mirrorKind === 'horizontal' && py !== mirrorValue && (
        <RightAngleMark
          vx={X(px)}
          vy={Y(mirrorValue)}
          ux={1}
          uy={0}
          wx={0}
          wy={py > mirrorValue ? -1 : 1}
          r={10}
          stroke={ROSE}
        />
      )}

      {/* Középpont C(a; b) */}
      {mirrorKind === 'center' && centerPoint && (
        <g>
          <circle cx={X(centerPoint.x)} cy={Y(centerPoint.y)} r={5} fill={AMBER} stroke="#ffffff" strokeWidth={1.5} />
          <text
            x={X(centerPoint.x) + 7}
            y={Y(centerPoint.y) - 7}
            fontSize={11.5}
            fontWeight={800}
            fill="#92400e"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {`${centerPoint.label ?? 'C'}(${fmt(centerPoint.x)}; ${fmt(centerPoint.y)})`}
          </text>
        </g>
      )}

      {/* Eredeti P pont */}
      <circle cx={X(px)} cy={Y(py)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(px) + (px <= qx ? -8 : 8)}
        y={Y(py) - 8}
        textAnchor={px <= qx ? 'end' : 'start'}
        fontSize={12}
        fontWeight={800}
        fill="#4c1d95"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {`P(${fmt(px)}; ${fmt(py)})`}
      </text>

      {/* Kép vagy '?' */}
      {hideImage ? (
        <text
          x={X(qx)}
          y={Y(qy) + 5}
          textAnchor="middle"
          fontSize={16}
          fontWeight={900}
          fill={ROSE}
          stroke="#ffffff"
          strokeWidth={3.5}
          paintOrder="stroke"
        >
          ?
        </text>
      ) : (
        <g>
          <circle cx={X(qx)} cy={Y(qy)} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
          <text
            x={X(qx) + (qx >= px ? 8 : -8)}
            y={Y(qy) + (qy <= py ? 15 : -8)}
            textAnchor={qx >= px ? 'start' : 'end'}
            fontSize={11.5}
            fontWeight={800}
            fill="#065f46"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {hideImageCoords ? "P' = ?" : `P'(${fmt(qx)}; ${fmt(qy)})`}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Eltolás vektorral a koordináta-rendszerben
// ─────────────────────────────────────────────────────────────

export interface CoordPointInput {
  label: string;
  x: number;
  y: number;
  dx?: number;
  dy?: number;
}

export function CoordTranslationFigure({
  points = [
    { label: 'A', x: -3, y: 1, dx: -10, dy: -8 },
    { label: 'B', x: -1, y: 3, dx: 0, dy: -10 },
    { label: 'C', x: 0, y: 0, dx: -10, dy: 14 },
  ],
  vx = 4,
  vy = -2,
  xMin = -4,
  xMax = 5,
  yMin = -3,
  yMax = 4,
  showComponentSteps = true,
  hideImage = false,
  hideVectorLabel = false,
  hideImageCoords = false,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  points?: CoordPointInput[];
  vx?: number;
  vy?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  showComponentSteps?: boolean;
  hideImage?: boolean;
  hideVectorLabel?: boolean;
  hideImageCoords?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `ctr-ax-${uid}`;
  const vecId = `ctr-vc-${uid}`;
  const grid = makeGrid(xMin, xMax, yMin, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  const isPolygon = points.length >= 3;
  const origPoly = points.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ');
  const imgPoly = points.map((p) => `${X(p.x + vx)},${Y(p.y + vy)}`).join(' ');

  const anchor = points[0];
  const vxText = vx >= 0 ? `+${fmt(vx)}` : fmt(vx);
  const vyText = vy >= 0 ? `+${fmt(vy)}` : fmt(vy);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title ?? 'Eltolás vektorral a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        {((yMin <= 0 && yMax >= 0) || (xMin <= 0 && xMax >= 0)) && (
          <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
          </marker>
        )}
        {points.length > 0 && (
          <marker id={vecId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={AMBER} />
          </marker>
        )}
      </defs>

      <CoordGridBase
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
      />

      {/* Eredeti alakzat */}
      {isPolygon && (
        <polygon points={origPoly} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2.2} />
      )}
      {points.length === 2 && (
        <line
          x1={X(points[0].x)}
          y1={Y(points[0].y)}
          x2={X(points[1].x)}
          y2={Y(points[1].y)}
          stroke={PURPLE}
          strokeWidth={2.4}
        />
      )}

      {/* Eltolt alakzat */}
      {!hideImage && isPolygon && (
        <polygon points={imgPoly} fill={SOFT_EMERALD} fillOpacity={0.65} stroke={EMERALD} strokeWidth={2.2} />
      )}
      {!hideImage && points.length === 2 && (
        <line
          x1={X(points[0].x + vx)}
          y1={Y(points[0].y + vy)}
          x2={X(points[1].x + vx)}
          y2={Y(points[1].y + vy)}
          stroke={EMERALD}
          strokeWidth={2.4}
        />
      )}

      {/* Komponens-lépcső (x, majd y) az első ponthoz */}
      {!hideImage && showComponentSteps && anchor && (
        <g>
          {vx !== 0 && (
            <line
              x1={X(anchor.x)}
              y1={Y(anchor.y)}
              x2={X(anchor.x + vx)}
              y2={Y(anchor.y)}
              stroke={INDIGO}
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
          )}
          {vy !== 0 && (
            <line
              x1={X(anchor.x + vx)}
              y1={Y(anchor.y)}
              x2={X(anchor.x + vx)}
              y2={Y(anchor.y + vy)}
              stroke={INDIGO}
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
          )}
          {vx !== 0 && vy !== 0 && (
            <RightAngleMark
              vx={X(anchor.x + vx)}
              vy={Y(anchor.y)}
              ux={vx > 0 ? -1 : 1}
              uy={0}
              wx={0}
              wy={vy > 0 ? -1 : 1}
              r={9}
              stroke={INDIGO}
            />
          )}
        </g>
      )}

      {/* Eltolásvektorok a csúcsok között */}
      {!hideImage &&
        points.map((p, idx) => (
          <line
            key={`vec-${p.label}`}
            data-arrow-kind="vector"
            x1={X(p.x)}
            y1={Y(p.y)}
            x2={X(p.x + vx)}
            y2={Y(p.y + vy)}
            stroke={AMBER}
            strokeWidth={idx === 0 ? 2.4 : 1.5}
            strokeDasharray={idx === 0 ? undefined : '4 3'}
            markerEnd={`url(#${vecId})`}
          />
        ))}

      {/* Ha a kép rejtve van, csak az origóból vagy külön mutatjuk a v vektort, ha kell */}
      {hideImage && anchor && (
        <line
          data-arrow-kind="vector"
          x1={X(xMin + 0.5)}
          y1={Y(yMax - 0.5)}
          x2={X(xMin + 0.5 + vx)}
          y2={Y(yMax - 0.5 + vy)}
          stroke={AMBER}
          strokeWidth={2.4}
          markerEnd={`url(#${vecId})`}
        />
      )}

      {/* Vektor címke */}
      {!hideVectorLabel && anchor && (
        <text
          x={
            hideImage
              ? X(xMin + 0.5 + vx / 2)
              : (X(anchor.x) + X(anchor.x + vx)) / 2
          }
          y={
            hideImage
              ? Y(yMax - 0.5 + vy / 2) - 8
              : (Y(anchor.y) + Y(anchor.y + vy)) / 2 - 8
          }
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={800}
          fill="#92400e"
          stroke="#ffffff"
          strokeWidth={3.5}
          paintOrder="stroke"
        >
          {`v(${vxText}; ${vyText})`}
        </text>
      )}

      {/* Eredeti pontok */}
      {points.map((p) => (
        <g key={`orig-${p.label}`}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={4.6} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
          <text
            x={X(p.x) + (p.dx ?? -10)}
            y={Y(p.y) + (p.dy ?? -8)}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={800}
            fill="#4c1d95"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {points.length === 1 ? `${p.label}(${fmt(p.x)}; ${fmt(p.y)})` : p.label}
          </text>
        </g>
      ))}

      {/* Eltolt pontok */}
      {!hideImage &&
        points.map((p) => {
          const nx = p.x + vx;
          const ny = p.y + vy;
          const labelTxt =
            points.length === 1
              ? hideImageCoords
                ? `${p.label}' = ?`
                : `${p.label}'(${fmt(nx)}; ${fmt(ny)})`
              : `${p.label}'`;
          return (
            <g key={`img-${p.label}`}>
              <circle cx={X(nx)} cy={Y(ny)} r={4.6} fill={EMERALD} stroke="#ffffff" strokeWidth={1.5} />
              <text
                x={X(nx) + (p.dx ? -p.dx : 12)}
                y={Y(ny) + (p.dy ?? 14)}
                textAnchor="middle"
                fontSize={11.5}
                fontWeight={800}
                fill="#065f46"
                stroke="#ffffff"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {labelTxt}
              </text>
            </g>
          );
        })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Forgatás a koordináta-rendszerben (90° és 180°)
// ─────────────────────────────────────────────────────────────

export function CoordRotationFigure({
  px = 3,
  py = 1,
  cx = 0,
  cy = 0,
  angleDeg = 90,
  xMax = 4,
  yMax = 4,
  hideImage = false,
  hideImageCoords = false,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  px?: number;
  py?: number;
  cx?: number;
  cy?: number;
  /** +90 (pozitív / óra elleni), -90 (negatív / óramutatóval egyező), 180 */
  angleDeg?: 90 | -90 | 180;
  xMax?: number;
  yMax?: number;
  hideImage?: boolean;
  hideImageCoords?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `crot-ax-${uid}`;
  const rotId = `crot-rt-${uid}`;
  const xMin = -xMax;
  const yMin = -yMax;
  const grid = makeGrid(xMin, xMax, yMin, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  const dx = px - cx;
  const dy = py - cy;
  let qx = px;
  let qy = py;
  if (angleDeg === 90) {
    qx = cx - dy;
    qy = cy + dx;
  } else if (angleDeg === -90) {
    qx = cx + dy;
    qy = cy - dx;
  } else {
    qx = cx - dx;
    qy = cy - dy;
  }

  // Irányív az origó / C körül
  const v1x = X(px) - X(cx);
  const v1y = Y(py) - Y(cy);
  const v2x = X(qx) - X(cx);
  const v2y = Y(qy) - Y(cy);
  const dist = Math.hypot(v1x, v1y) || 1;
  const arcR = Math.min(36, Math.max(22, dist * 0.45));
  const a1x = r2(X(cx) + (v1x / dist) * arcR);
  const a1y = r2(Y(cy) + (v1y / dist) * arcR);
  const a2x = r2(X(cx) + (v2x / dist) * arcR);
  const a2y = r2(Y(cy) + (v2y / dist) * arcR);

  // SVG-ben y lefelé nő, ezért matematikai +90° (CCW) sweep=0, -90° (CW) sweep=1
  const sweepFlag = angleDeg === -90 ? 1 : 0;
  const angleLabel = angleDeg === 90 ? '+90°' : angleDeg === -90 ? '−90°' : '180°';

  // Köztes pont a 180°-os félkörívhez (így biztosan egyértelmű az irány)
  const midMathX = cx + (angleDeg === 180 ? -dy : 0);
  const midMathY = cy + (angleDeg === 180 ? dx : 0);
  const m1x = X(midMathX) - X(cx);
  const m1y = Y(midMathY) - Y(cy);
  const md = Math.hypot(m1x, m1y) || 1;
  const amx = r2(X(cx) + (m1x / md) * arcR);
  const amy = r2(Y(cy) + (m1y / md) * arcR);

  const arcPath =
    angleDeg === 180
      ? `M ${a1x} ${a1y} A ${arcR} ${arcR} 0 0 0 ${amx} ${amy} A ${arcR} ${arcR} 0 0 0 ${a2x} ${a2y}`
      : `M ${a1x} ${a1y} A ${arcR} ${arcR} 0 0 ${sweepFlag} ${a2x} ${a2y}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title ?? 'Pont forgatása a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        {((yMin <= 0 && yMax >= 0) || (xMin <= 0 && xMax >= 0)) && (
          <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
          </marker>
        )}
        {dist > 1 && (
          <marker id={rotId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={AMBER} />
          </marker>
        )}
      </defs>

      <CoordGridBase
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
        showOriginRightAngle={angleDeg !== 90 && angleDeg !== -90}
      />

      {/* Sugarak és derékszög */}
      <line x1={X(cx)} y1={Y(cy)} x2={X(px)} y2={Y(py)} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="4 3" />
      {!hideImage && (
        <line x1={X(cx)} y1={Y(cy)} x2={X(qx)} y2={Y(qy)} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />
      )}

      {!hideImage && (angleDeg === 90 || angleDeg === -90) && dist > 1 && (
        <RightAngleMark
          vx={X(cx)}
          vy={Y(cy)}
          ux={v1x}
          uy={v1y}
          wx={v2x}
          wy={v2y}
          r={12}
          stroke={AMBER}
        />
      )}

      {/* Forgatási irányív */}
      {dist > 1 && (
        <path
          data-arrow-kind="rotation"
          d={arcPath}
          fill="none"
          stroke={AMBER}
          strokeWidth={2.2}
          markerEnd={`url(#${rotId})`}
        />
      )}
      <text
        x={X(cx) + (angleDeg === 90 ? 18 : -22)}
        y={Y(cy) - 20}
        textAnchor="middle"
        fontSize={11}
        fontWeight={800}
        fill="#92400e"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {angleLabel}
      </text>

      {/* Forgatási középpont */}
      <circle cx={X(cx)} cy={Y(cy)} r={4.6} fill={AMBER} stroke="#ffffff" strokeWidth={1.5} />
      <text
        x={X(cx) + 7}
        y={Y(cy) + 14}
        fontSize={10.5}
        fontWeight={800}
        fill="#92400e"
      >
        {cx === 0 && cy === 0 ? 'O' : `C(${fmt(cx)}; ${fmt(cy)})`}
      </text>

      {/* Eredeti pont */}
      <circle cx={X(px)} cy={Y(py)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(px) + (px >= cx ? 8 : -8)}
        y={Y(py) + (py >= cy ? -8 : 15)}
        textAnchor={px >= cx ? 'start' : 'end'}
        fontSize={12}
        fontWeight={800}
        fill="#4c1d95"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {`P(${fmt(px)}; ${fmt(py)})`}
      </text>

      {/* Képpont vagy '?' */}
      {hideImage ? (
        <text
          x={X(qx)}
          y={Y(qy) + 5}
          textAnchor="middle"
          fontSize={16}
          fontWeight={900}
          fill={ROSE}
          stroke="#ffffff"
          strokeWidth={3.5}
          paintOrder="stroke"
        >
          ?
        </text>
      ) : (
        <g>
          <circle cx={X(qx)} cy={Y(qy)} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
          <text
            x={X(qx) + (qx >= cx ? 8 : -8)}
            y={Y(qy) + (qy >= cy ? -8 : 16)}
            textAnchor={qx >= cx ? 'start' : 'end'}
            fontSize={11.5}
            fontWeight={800}
            fill="#065f46"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {hideImageCoords ? "P' = ?" : `P'(${fmt(qx)}; ${fmt(qy)})`}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Sokszög transzformálása (tükrözés tengelyre/origóra/egyenesre vagy forgatás)
// ─────────────────────────────────────────────────────────────

export function CoordPolygonTransformFigure({
  vertices = [
    { label: 'A', x: 1, y: 1, dx: -10, dy: 14 },
    { label: 'B', x: 4, y: 1, dx: 12, dy: 14 },
    { label: 'C', x: 2, y: 4, dx: 0, dy: -10 },
  ],
  transform = 'y-axis',
  mirrorLineValue = 0,
  vector = { x: 0, y: 0 },
  xMin = -5,
  xMax = 5,
  yMin = -2,
  yMax = 5,
  hideImage = false,
  mysteryVertexIndex,
  showCoordsOnOriginal = true,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  vertices?: CoordPointInput[];
  transform?: 'x-axis' | 'y-axis' | 'origin' | 'x-line' | 'y-line' | 'translate' | 'rot90ccw';
  mirrorLineValue?: number;
  vector?: { x: number; y: number };
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  hideImage?: boolean;
  /** Ha megadva, csak ennél az indexű képpontnál jelenik meg '?' */
  mysteryVertexIndex?: number;
  showCoordsOnOriginal?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `cpt-ax-${uid}`;
  const vecId = `cpt-vc-${uid}`;
  const grid = makeGrid(xMin, xMax, yMin, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  const mapPt = (x: number, y: number): { x: number; y: number } => {
    switch (transform) {
      case 'x-axis':
        return { x, y: -y };
      case 'y-axis':
        return { x: -x, y };
      case 'origin':
        return { x: -x, y: -y };
      case 'x-line':
        return { x: 2 * mirrorLineValue - x, y };
      case 'y-line':
        return { x, y: 2 * mirrorLineValue - y };
      case 'translate':
        return { x: x + vector.x, y: y + vector.y };
      case 'rot90ccw':
        return { x: -y, y: x };
    }
  };

  const transformed = vertices.map((v) => ({ ...v, ...mapPt(v.x, v.y) }));
  const origPointsAttr = vertices.map((v) => `${X(v.x)},${Y(v.y)}`).join(' ');
  const imgPointsAttr = transformed.map((v) => `${X(v.x)},${Y(v.y)}`).join(' ');
  const showVecArrow = !hideImage && transform === 'translate' && vertices.length > 0;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title ?? 'Sokszög transzformációja a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
        {showVecArrow && (
          <marker id={vecId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={AMBER} />
          </marker>
        )}
      </defs>

      <CoordGridBase
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
        highlightXColor={transform === 'x-axis' ? EMERALD : undefined}
        highlightYColor={transform === 'y-axis' ? INDIGO : undefined}
      />

      {/* Nyílmentes tükörtengely */}
      {transform === 'x-axis' && (
        <line
          data-mirror-axis="true"
          x1={X(xMin)}
          y1={Y(0)}
          x2={X(xMax)}
          y2={Y(0)}
          stroke={EMERALD}
          strokeWidth={2.3}
          strokeDasharray="6 3"
        />
      )}
      {transform === 'y-axis' && (
        <line
          data-mirror-axis="true"
          x1={X(0)}
          y1={Y(yMin)}
          x2={X(0)}
          y2={Y(yMax)}
          stroke={INDIGO}
          strokeWidth={2.3}
          strokeDasharray="6 3"
        />
      )}
      {transform === 'x-line' && (
        <line
          data-mirror-axis="true"
          x1={X(mirrorLineValue)}
          y1={Y(yMin)}
          x2={X(mirrorLineValue)}
          y2={Y(yMax)}
          stroke={ROSE}
          strokeWidth={2.3}
          strokeDasharray="6 3"
        />
      )}
      {transform === 'y-line' && (
        <line
          data-mirror-axis="true"
          x1={X(xMin)}
          y1={Y(mirrorLineValue)}
          x2={X(xMax)}
          y2={Y(mirrorLineValue)}
          stroke={ROSE}
          strokeWidth={2.3}
          strokeDasharray="6 3"
        />
      )}

      {/* Eredeti sokszög */}
      <polygon points={origPointsAttr} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2.2} />

      {/* Kép sokszög */}
      {!hideImage && (
        <polygon points={imgPointsAttr} fill={SOFT_EMERALD} fillOpacity={0.65} stroke={EMERALD} strokeWidth={2.2} />
      )}

      {/* Eltolásvektor az első csúcsra */}
      {showVecArrow && (
        <line
          data-arrow-kind="vector"
          x1={X(vertices[0].x)}
          y1={Y(vertices[0].y)}
          x2={X(transformed[0].x)}
          y2={Y(transformed[0].y)}
          stroke={AMBER}
          strokeWidth={2.2}
          markerEnd={`url(#${vecId})`}
        />
      )}

      {/* Eredeti csúcsok */}
      {vertices.map((v) => (
        <g key={`ov-${v.label}`}>
          <circle cx={X(v.x)} cy={Y(v.y)} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
          <text
            x={X(v.x) + (v.dx ?? 0)}
            y={Y(v.y) + (v.dy ?? -9)}
            textAnchor="middle"
            fontSize={11}
            fontWeight={800}
            fill="#4c1d95"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {showCoordsOnOriginal ? `${v.label}(${fmt(v.x)}; ${fmt(v.y)})` : v.label}
          </text>
        </g>
      ))}

      {/* Kép csúcsok */}
      {!hideImage &&
        transformed.map((v, idx) => (
          <g key={`iv-${v.label}`}>
            <circle
              cx={X(v.x)}
              cy={Y(v.y)}
              r={4.5}
              fill={mysteryVertexIndex === idx ? ROSE : EMERALD}
              stroke="#ffffff"
              strokeWidth={1.4}
            />
            <text
              x={X(v.x) + (v.dx ? -v.dx : 0)}
              y={Y(v.y) + (v.dy ?? -9)}
              textAnchor="middle"
              fontSize={11}
              fontWeight={800}
              fill={mysteryVertexIndex === idx ? ROSE : '#065f46'}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {mysteryVertexIndex === idx ? `${v.label}' = ?` : `${v.label}'`}
            </text>
          </g>
        ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Tükrözés az y = x egyenesre (koordináták felcserélése)
// ─────────────────────────────────────────────────────────────

export function CoordDiagonalReflectionFigure({
  px = 4,
  py = 1,
  xMin = -1,
  xMax = 5,
  yMin = -1,
  yMax = 5,
  title = 'Tükrözés az y = x egyenesre: (x; y) → (y; x)',
  ariaLabel,
  maxWidth = 430,
}: {
  px?: number;
  py?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `cdiag-ax-${uid}`;
  const grid = makeGrid(xMin, xMax, yMin, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  const qx = py;
  const qy = px;
  const mx = (px + qx) / 2;
  const my = (py + qy) / 2;
  const dMin = Math.max(xMin, yMin);
  const dMax = Math.min(xMax, yMax);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      <CoordGridBase
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
      />

      {/* Nyílmentes y = x tükörtengely */}
      <line
        data-mirror-axis="true"
        x1={X(dMin)}
        y1={Y(dMin)}
        x2={X(dMax)}
        y2={Y(dMax)}
        stroke={ROSE}
        strokeWidth={2.4}
        strokeDasharray="6 4"
      />
      <text
        x={X(dMax) - 8}
        y={Y(dMax) + 16}
        textAnchor="end"
        fontSize={11.5}
        fontWeight={800}
        fill={ROSE}
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        y = x
      </text>

      {/* Összekötő szakasz és derékszög a tengelyen */}
      <line
        x1={X(px)}
        y1={Y(py)}
        x2={X(qx)}
        y2={Y(qy)}
        stroke={EMERALD}
        strokeWidth={1.7}
        strokeDasharray="4 3"
      />
      {px !== py && (
        <RightAngleMark
          vx={X(mx)}
          vy={Y(my)}
          ux={1}
          uy={-1}
          wx={px > py ? 1 : -1}
          wy={px > py ? 1 : -1}
          r={10}
          stroke={ROSE}
        />
      )}

      {/* Eredeti P pont */}
      <circle cx={X(px)} cy={Y(py)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(px) + 8}
        y={Y(py) + 15}
        textAnchor="start"
        fontSize={12}
        fontWeight={800}
        fill="#4c1d95"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {`P(${fmt(px)}; ${fmt(py)})`}
      </text>

      {/* Kép P' pont */}
      <circle cx={X(qx)} cy={Y(qy)} r={5.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(qx) + 8}
        y={Y(qy) - 8}
        textAnchor="start"
        fontSize={12}
        fontWeight={800}
        fill="#065f46"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {`P'(${fmt(qx)}; ${fmt(qy)})`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Origó körüli +90°, -90° és 180° forgatások egy ábrán (síknegyedekkel)
// ─────────────────────────────────────────────────────────────

export function CoordOriginRotationsAllFigure({
  px = 3,
  py = 1,
  xMax = 4,
  yMax = 4,
  title = 'Origó körüli forgatások: +90°, −90° és 180°',
  ariaLabel,
  maxWidth = 440,
}: {
  px?: number;
  py?: number;
  xMax?: number;
  yMax?: number;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `cora-ax-${uid}`;
  const rotCcwId = `cora-ccw-${uid}`;
  const rotCwId = `cora-cw-${uid}`;
  const grid = makeGrid(-xMax, xMax, -yMax, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  const p90 = { x: -py, y: px };
  const p180 = { x: -px, y: -py };
  const pm90 = { x: py, y: -px };

  const ox = X(0);
  const oy = Y(0);
  const v0x = X(px) - ox;
  const v0y = Y(py) - oy;
  const d = Math.hypot(v0x, v0y) || 1;
  const rCcw = 28;
  const rCw = 22;

  const a0x = r2(ox + (v0x / d) * rCcw);
  const a0y = r2(oy + (v0y / d) * rCcw);
  const v90x = X(p90.x) - ox;
  const v90y = Y(p90.y) - oy;
  const a90x = r2(ox + (v90x / d) * rCcw);
  const a90y = r2(oy + (v90y / d) * rCcw);

  const b0x = r2(ox + (v0x / d) * rCw);
  const b0y = r2(oy + (v0y / d) * rCw);
  const vm90x = X(pm90.x) - ox;
  const vm90y = Y(pm90.y) - oy;
  const bm90x = r2(ox + (vm90x / d) * rCw);
  const bm90y = r2(oy + (vm90y / d) * rCw);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
        <marker id={rotCcwId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={EMERALD} />
        </marker>
        <marker id={rotCwId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={ROSE} />
        </marker>
      </defs>

      <CoordGridBase
        xMin={-xMax}
        xMax={xMax}
        yMin={-yMax}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
        showOriginRightAngle={false}
      />

      {/* Síknegyed jelölések halványan */}
      <text x={X(xMax - 0.5)} y={Y(yMax - 0.6)} fontSize={13} fontWeight={800} fill="#cbd5e1" textAnchor="end">I.</text>
      <text x={X(-xMax + 0.5)} y={Y(yMax - 0.6)} fontSize={13} fontWeight={800} fill="#cbd5e1" textAnchor="start">II.</text>
      <text x={X(-xMax + 0.5)} y={Y(-yMax + 0.6)} fontSize={13} fontWeight={800} fill="#cbd5e1" textAnchor="start">III.</text>
      <text x={X(xMax - 0.5)} y={Y(-yMax + 0.6)} fontSize={13} fontWeight={800} fill="#cbd5e1" textAnchor="end">IV.</text>

      {/* Sugarak */}
      <line x1={ox} y1={oy} x2={X(px)} y2={Y(py)} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={ox} y1={oy} x2={X(p90.x)} y2={Y(p90.y)} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={ox} y1={oy} x2={X(p180.x)} y2={Y(p180.y)} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={ox} y1={oy} x2={X(pm90.x)} y2={Y(pm90.y)} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />

      {/* Forgatási ívek */}
      <path
        data-arrow-kind="rotation"
        d={`M ${a0x} ${a0y} A ${rCcw} ${rCcw} 0 0 0 ${a90x} ${a90y}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={2}
        markerEnd={`url(#${rotCcwId})`}
      />
      <path
        data-arrow-kind="rotation"
        d={`M ${b0x} ${b0y} A ${rCw} ${rCw} 0 0 1 ${bm90x} ${bm90y}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={2}
        markerEnd={`url(#${rotCwId})`}
      />

      {/* Pontok */}
      <circle cx={X(px)} cy={Y(py)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(px) + 7} y={Y(py) - 8} fontSize={11.5} fontWeight={800} fill="#4c1d95" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        {`P(${fmt(px)}; ${fmt(py)})`}
      </text>

      <circle cx={X(p90.x)} cy={Y(p90.y)} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(p90.x) - 7} y={Y(p90.y) - 8} textAnchor="end" fontSize={11} fontWeight={800} fill="#065f46" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        {`+90°: (${fmt(p90.x)}; ${fmt(p90.y)})`}
      </text>

      <circle cx={X(p180.x)} cy={Y(p180.y)} r={5} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(p180.x) - 7} y={Y(p180.y) + 16} textAnchor="end" fontSize={11} fontWeight={800} fill="#92400e" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        {`180°: (${fmt(p180.x)}; ${fmt(p180.y)})`}
      </text>

      <circle cx={X(pm90.x)} cy={Y(pm90.y)} r={5} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(pm90.x) + 7} y={Y(pm90.y) + 15} textAnchor="start" fontSize={11} fontWeight={800} fill="#9f1239" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        {`−90°: (${fmt(pm90.x)}; ${fmt(pm90.y)})`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Középpontos tükrözés tetszőleges C(x0; y0) pontra (felezőponti lépés)
// ─────────────────────────────────────────────────────────────

export function CoordPointReflectionCenterFigure({
  px = -1,
  py = 3,
  cx = 2,
  cy = 1,
  xMin = -2,
  xMax = 6,
  yMin = -2,
  yMax = 4,
  title = 'Középpontos tükrözés a C(2; 1) pontra',
  ariaLabel,
  maxWidth = 440,
}: {
  px?: number;
  py?: number;
  cx?: number;
  cy?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `cprc-ax-${uid}`;
  const grid = makeGrid(xMin, xMax, yMin, yMax, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  const dx = cx - px;
  const dy = cy - py;
  const qx = cx + dx;
  const qy = cy + dy;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      <CoordGridBase
        xMin={xMin}
        xMax={xMax}
        yMin={yMin}
        yMax={yMax}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
      />

      {/* Lépcsők: P -> C és C -> P' */}
      <line x1={X(px)} y1={Y(py)} x2={X(cx)} y2={Y(py)} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={X(cx)} y1={Y(py)} x2={X(cx)} y2={Y(cy)} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="4 3" />
      <RightAngleMark vx={X(cx)} vy={Y(py)} ux={dx > 0 ? -1 : 1} uy={0} wx={0} wy={dy > 0 ? -1 : 1} r={9} stroke={INDIGO} />

      <line x1={X(cx)} y1={Y(cy)} x2={X(qx)} y2={Y(cy)} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={X(qx)} y1={Y(cy)} x2={X(qx)} y2={Y(qy)} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4 3" />
      <RightAngleMark vx={X(qx)} vy={Y(cy)} ux={dx > 0 ? -1 : 1} uy={0} wx={0} wy={dy > 0 ? -1 : 1} r={9} stroke={EMERALD} />

      {/* Összekötő szakasz PP' */}
      <line x1={X(px)} y1={Y(py)} x2={X(qx)} y2={Y(qy)} stroke={AMBER} strokeWidth={2} />

      {/* Lépés címkék */}
      <text x={(X(px) + X(cx)) / 2} y={Y(py) - 6} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO} stroke="#ffffff" strokeWidth={2.5} paintOrder="stroke">
        {dx >= 0 ? `+${fmt(dx)}` : fmt(dx)}
      </text>
      <text x={X(cx) + 12} y={(Y(py) + Y(cy)) / 2 + 3} textAnchor="start" fontSize={10.5} fontWeight={700} fill={INDIGO} stroke="#ffffff" strokeWidth={2.5} paintOrder="stroke">
        {dy >= 0 ? `+${fmt(dy)}` : fmt(dy)}
      </text>
      <text x={(X(cx) + X(qx)) / 2} y={Y(cy) - 6} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={EMERALD} stroke="#ffffff" strokeWidth={2.5} paintOrder="stroke">
        {dx >= 0 ? `+${fmt(dx)}` : fmt(dx)}
      </text>
      <text x={X(qx) + 12} y={(Y(cy) + Y(qy)) / 2 + 3} textAnchor="start" fontSize={10.5} fontWeight={700} fill={EMERALD} stroke="#ffffff" strokeWidth={2.5} paintOrder="stroke">
        {dy >= 0 ? `+${fmt(dy)}` : fmt(dy)}
      </text>

      {/* Pontok */}
      <circle cx={X(px)} cy={Y(py)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(px) - 7} y={Y(py) - 8} textAnchor="end" fontSize={11.5} fontWeight={800} fill="#4c1d95" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        {`P(${fmt(px)}; ${fmt(py)})`}
      </text>

      <circle cx={X(cx)} cy={Y(cy)} r={5.2} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(cx) - 8} y={Y(cy) + 15} textAnchor="end" fontSize={11.5} fontWeight={800} fill="#92400e" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        {`C(${fmt(cx)}; ${fmt(cy)})`}
      </text>

      <circle cx={X(qx)} cy={Y(qy)} r={5.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(qx) - 8} y={Y(qy) + 16} textAnchor="end" fontSize={11.5} fontWeight={800} fill="#065f46" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        {`P'(${fmt(qx)}; ${fmt(qy)})`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Transzformációk összetétele: a sorrend NEM felcserélhető!
//    P(1; 2): (1) x-tengelyre tükrözés -> (1; -2), majd v(0; +3) -> A(1; 1)
//             (2) v(0; +3) -> (1; 5), majd x-tengelyre tükrözés -> B(1; -5)
// ─────────────────────────────────────────────────────────────

export function CoordCompositionOrderFigure({
  title = 'A sorrend számít: tükrözés + eltolás ≠ eltolás + tükrözés',
  ariaLabel,
  maxWidth = 440,
}: {
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisId = `cco-ax-${uid}`;
  const vecAId = `cco-va-${uid}`;
  const vecBId = `cco-vb-${uid}`;
  const grid = makeGrid(-3, 5, -5, 5, Boolean(title), maxWidth);
  const { W, H, X, Y } = grid;

  // Út 1 (zöld, balra eltolva x = 1): P(1;2) -> P1(1;-2) -> A(1;1)
  // Út 2 (piros, szemléltetéshez P(3;2) -> Q1(3;5) -> B(3;-5) — vagy ugyanabból P(1;2) kis vízszintes eltolás nélkül x=1-en,
  // de a jobb olvashatóság kedvéért az 1. utat P(1;2)-n, a 2. utat pedig mellette P(1;2)-ből enyhén jobbra ívelés helyett két külön kiindulópont nélkül x=1-en)
  // Let's use x = 2 for P(2; 2), route 1 uses x = 2 slightly offset visually? Better: exact coordinates!
  // Let's use P(1; 2) -> x-tengely -> (1; -2) -> v(2; 3) -> A(3; 1)
  // vs. P(1; 2) -> v(2; 3) -> (3; 5) -> x-tengely -> B(3; -5)!
  // That has ZERO overlap and exact mathematical coordinates!
  const P = { x: 1, y: 2 };
  const P1 = { x: 1, y: -2 };
  const A = { x: 3, y: 1 };
  const Q1 = { x: 3, y: 5 };
  const B = { x: 3, y: -5 };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
        <marker id={vecAId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={EMERALD} />
        </marker>
        <marker id={vecBId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={ROSE} />
        </marker>
      </defs>

      <CoordGridBase
        xMin={-3}
        xMax={5}
        yMin={-5}
        yMax={5}
        grid={grid}
        axisMarkerId={axisId}
        title={title}
        highlightXColor={INDIGO}
      />

      {/* Nyílmentes x-tengely kiemelés */}
      <line
        data-mirror-axis="true"
        x1={X(-3)}
        y1={Y(0)}
        x2={X(5)}
        y2={Y(0)}
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeDasharray="6 3"
      />

      {/* 1. sorrend (zöld): előbb x-tengelyre tükrözés, majd v(2; 3) eltolás */}
      <line x1={X(P.x)} y1={Y(P.y)} x2={X(P1.x)} y2={Y(P1.y)} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />
      <line
        data-arrow-kind="vector"
        x1={X(P1.x)}
        y1={Y(P1.y)}
        x2={X(A.x)}
        y2={Y(A.y)}
        stroke={EMERALD}
        strokeWidth={2.2}
        markerEnd={`url(#${vecAId})`}
      />

      {/* 2. sorrend (rózsaszín): előbb v(2; 3) eltolás, majd x-tengelyre tükrözés */}
      <line
        data-arrow-kind="vector"
        x1={X(P.x)}
        y1={Y(P.y)}
        x2={X(Q1.x)}
        y2={Y(Q1.y)}
        stroke={ROSE}
        strokeWidth={2.2}
        markerEnd={`url(#${vecBId})`}
      />
      <line x1={X(Q1.x)} y1={Y(Q1.y)} x2={X(B.x)} y2={Y(B.y)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />

      {/* Pontok */}
      <circle cx={X(P.x)} cy={Y(P.y)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(P.x) - 8} y={Y(P.y) - 8} textAnchor="end" fontSize={11.5} fontWeight={800} fill="#4c1d95" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        P(1; 2)
      </text>

      <circle cx={X(P1.x)} cy={Y(P1.y)} r={4.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1.4} />
      <text x={X(P1.x) - 8} y={Y(P1.y) + 14} textAnchor="end" fontSize={10.5} fontWeight={700} fill="#065f46" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        P₁(1; -2)
      </text>

      <circle cx={X(A.x)} cy={Y(A.y)} r={5.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(A.x) + 8} y={Y(A.y) - 6} textAnchor="start" fontSize={11.5} fontWeight={800} fill="#065f46" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        1.: A(3; 1)
      </text>

      <circle cx={X(Q1.x)} cy={Y(Q1.y)} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={X(Q1.x) + 8} y={Y(Q1.y) + 4} textAnchor="start" fontSize={10.5} fontWeight={700} fill="#9f1239" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        Q₁(3; 5)
      </text>

      <circle cx={X(B.x)} cy={Y(B.y)} r={5.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={X(B.x) + 8} y={Y(B.y) + 4} textAnchor="start" fontSize={11.5} fontWeight={800} fill="#9f1239" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        2.: B(3; -5)
      </text>
    </svg>
  );
}
