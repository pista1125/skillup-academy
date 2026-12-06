import { useId } from 'react';

/** 6.2 A derékszögű koordináta-rendszer, pontok ábrázolása – altéma-specifikus SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const GRID_HALF = '#f1f5f9';

const LILAC = '#ede9fe';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const SOFT_ROSE = '#ffe4e6';
const SOFT_INDIGO = '#e0e7ff';

export type PointColor = 'purple' | 'emerald' | 'indigo' | 'amber' | 'rose' | 'slate';

function colorHex(c: PointColor = 'purple'): { fill: string; text: string; soft: string } {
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

export interface PlottedPoint {
  label: string;
  x: number;
  y: number;
  color?: PointColor;
  /** Megjelenjen-e a (x; y) koordinátapár a pont mellett? Kvízben állítsd false-ra, ha kérdezzük! */
  showCoords?: boolean;
  /** Címke vízszintes eltolása px-ben */
  dx?: number;
  /** Címke függőleges eltolása px-ben */
  dy?: number;
  /** Ha igaz, szaggatott vetítővonalat húz a tengelyekhez */
  project?: boolean;
  /** Kérdőjeles/ismeretlen kiemelt pont */
  isMystery?: boolean;
}

// ─────────────────────────────────────────────────────────────
// 1. Teljes derékszögű koordináta-rendszer pontokkal és síknegyedekkel
// ─────────────────────────────────────────────────────────────

export function CoordPlaneFigure({
  xMin = -5,
  xMax = 5,
  yMin = -4,
  yMax = 4,
  points = [],
  showQuadrants = false,
  showQuadrantSigns = false,
  halfGrid = false,
  stepFromOrigin,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  points?: PlottedPoint[];
  showQuadrants?: boolean;
  showQuadrantSigns?: boolean;
  halfGrid?: boolean;
  /** Lépcsőzetes nyíl az origóból a megadott pontig (előbb x, majd y irányban) */
  stepFromOrigin?: { x: number; y: number; xText?: string; yText?: string };
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisArrId = `cp-ax-${uid}`;
  const stepArrId = `cp-st-${uid}`;

  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const padX = 28;
  const padTop = title ? 34 : 18;
  const padBottom = 22;
  const u = Math.min(34, Math.floor((440 - padX * 2) / Math.max(cols, 1)));
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBottom;

  const X = (x: number) => padX + (x - xMin) * u;
  const Y = (y: number) => padTop + (yMax - y) * u;

  const xTicks = Array.from({ length: cols + 1 }, (_, i) => xMin + i);
  const yTicks = Array.from({ length: rows + 1 }, (_, i) => yMin + i);

  // Síknegyed-feliratok középpontjai
  const q1x = X((Math.max(0, xMin) + xMax) / 2);
  const q2x = X((xMin + Math.min(0, xMax)) / 2);
  const qTopY = Y((Math.max(0, yMin) + yMax) / 2);
  const qBotY = Y((yMin + Math.min(0, yMax)) / 2);

  const quadrantBadges = [
    { roman: 'I.', signs: '(+; +)', cx: q1x, cy: qTopY, color: 'emerald' as PointColor },
    { roman: 'II.', signs: '(−; +)', cx: q2x, cy: qTopY, color: 'indigo' as PointColor },
    { roman: 'III.', signs: '(−; −)', cx: q2x, cy: qBotY, color: 'amber' as PointColor },
    { roman: 'IV.', signs: '(+; −)', cx: q1x, cy: qBotY, color: 'rose' as PointColor },
  ];

  const fmtCoord = (n: number) => String(n).replace('.', ',');

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title ?? 'Derékszögű koordináta-rendszer'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
        <marker id={stepArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={PURPLE} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Feles segédrács */}
      {halfGrid &&
        Array.from({ length: cols }, (_, i) => {
          const hx = xMin + i + 0.5;
          return (
            <line
              key={`hv-${i}`}
              x1={X(hx)}
              x2={X(hx)}
              y1={Y(yMax)}
              y2={Y(yMin)}
              stroke={GRID_HALF}
              strokeWidth={1}
              strokeDasharray="2 2"
            />
          );
        })}
      {halfGrid &&
        Array.from({ length: rows }, (_, i) => {
          const hy = yMin + i + 0.5;
          return (
            <line
              key={`hh-${i}`}
              x1={X(xMin)}
              x2={X(xMax)}
              y1={Y(hy)}
              y2={Y(hy)}
              stroke={GRID_HALF}
              strokeWidth={1}
              strokeDasharray="2 2"
            />
          );
        })}

      {/* Egész négyzetháló */}
      {xTicks.map((tx) => (
        <line key={`vx-${tx}`} x1={X(tx)} x2={X(tx)} y1={Y(yMax)} y2={Y(yMin)} stroke={GRID} strokeWidth={1} />
      ))}
      {yTicks.map((ty) => (
        <line key={`hy-${ty}`} x1={X(xMin)} x2={X(xMax)} y1={Y(ty)} y2={Y(ty)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Síknegyed címkék */}
      {showQuadrants &&
        quadrantBadges.map((q) => {
          const th = colorHex(q.color);
          const boxH = showQuadrantSigns ? 38 : 22;
          return (
            <g key={q.roman} opacity={0.92}>
              <rect
                x={q.cx - 28}
                y={q.cy - boxH / 2}
                width={56}
                height={boxH}
                rx={8}
                fill={th.soft}
                stroke={th.fill}
                strokeWidth={1.2}
              />
              <text
                x={q.cx}
                y={showQuadrantSigns ? q.cy - 2 : q.cy + 4.5}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={800}
                fill={th.text}
              >
                {q.roman}
              </text>
              {showQuadrantSigns && (
                <text x={q.cx} y={q.cy + 13} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={th.text}>
                  {q.signs}
                </text>
              )}
            </g>
          );
        })}

      {/* Tengelyek */}
      {yMin <= 0 && yMax >= 0 && (
        <line
          x1={X(xMin) - 6}
          x2={X(xMax) + 12}
          y1={Y(0)}
          y2={Y(0)}
          stroke={SLATE}
          strokeWidth={1.8}
          markerEnd={`url(#${axisArrId})`}
        />
      )}
      {xMin <= 0 && xMax >= 0 && (
        <line
          x1={X(0)}
          x2={X(0)}
          y1={Y(yMin) + 6}
          y2={Y(yMax) - 12}
          stroke={SLATE}
          strokeWidth={1.8}
          markerEnd={`url(#${axisArrId})`}
        />
      )}

      {/* Tengelynevek */}
      {yMin <= 0 && yMax >= 0 && (
        <text x={X(xMax) + 15} y={Y(0) + 4} fontSize={13} fontWeight={800} fontStyle="italic" fill={SLATE}>
          x
        </text>
      )}
      {xMin <= 0 && xMax >= 0 && (
        <text x={X(0) + 9} y={Y(yMax) - 6} fontSize={13} fontWeight={800} fontStyle="italic" fill={SLATE}>
          y
        </text>
      )}

      {/* Beosztások (0, és minden egész a tengelyeken) */}
      {xTicks.map((tx) => {
        if (tx === 0) return null;
        return (
          <g key={`xt-${tx}`}>
            <line x1={X(tx)} x2={X(tx)} y1={Y(0) - 3} y2={Y(0) + 3} stroke={SLATE} strokeWidth={1.2} />
            <text x={X(tx)} y={Y(0) + 14} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
              {tx}
            </text>
          </g>
        );
      })}
      {yTicks.map((ty) => {
        if (ty === 0) return null;
        return (
          <g key={`yt-${ty}`}>
            <line x1={X(0) - 3} x2={X(0) + 3} y1={Y(ty)} y2={Y(ty)} stroke={SLATE} strokeWidth={1.2} />
            <text x={X(0) - 7} y={Y(ty) + 3.5} textAnchor="end" fontSize={10.5} fontWeight={600} fill={MUTED}>
              {ty}
            </text>
          </g>
        );
      })}
      {xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0 && (
        <text x={X(0) - 7} y={Y(0) + 14} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
          0
        </text>
      )}

      {/* Lépés-útvonal az origóból (pl. x irányban majd y irányban) */}
      {stepFromOrigin && (
        <g>
          {stepFromOrigin.x !== 0 && (
            <g>
              <line
                x1={X(0)}
                y1={Y(0)}
                x2={X(stepFromOrigin.x) + (stepFromOrigin.x > 0 ? -4 : 4)}
                y2={Y(0)}
                stroke={PURPLE}
                strokeWidth={2.4}
                markerEnd={`url(#${stepArrId})`}
              />
              {stepFromOrigin.xText && (
                <text
                  x={(X(0) + X(stepFromOrigin.x)) / 2}
                  y={Y(0) - 7}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={800}
                  fill="#4c1d95"
                >
                  {stepFromOrigin.xText}
                </text>
              )}
            </g>
          )}
          {stepFromOrigin.y !== 0 && (
            <g>
              <line
                x1={X(stepFromOrigin.x)}
                y1={Y(0)}
                x2={X(stepFromOrigin.x)}
                y2={Y(stepFromOrigin.y) + (stepFromOrigin.y > 0 ? 4 : -4)}
                stroke={EMERALD}
                strokeWidth={2.4}
                strokeDasharray="4 2"
                markerEnd={`url(#${stepArrId})`}
              />
              {stepFromOrigin.yText && (
                <text
                  x={X(stepFromOrigin.x) + (stepFromOrigin.x >= 0 ? 8 : -8)}
                  y={(Y(0) + Y(stepFromOrigin.y)) / 2 + 4}
                  textAnchor={stepFromOrigin.x >= 0 ? 'start' : 'end'}
                  fontSize={10.5}
                  fontWeight={800}
                  fill="#065f46"
                >
                  {stepFromOrigin.yText}
                </text>
              )}
            </g>
          )}
        </g>
      )}

      {/* Pontok és vetítővonalak */}
      {points.map((pt) => {
        const th = colorHex(pt.color ?? (pt.isMystery ? 'rose' : 'purple'));
        const px = X(pt.x);
        const py = Y(pt.y);
        const lx = px + (pt.dx ?? 8);
        const ly = py + (pt.dy ?? -8);
        const labelStr = pt.showCoords ? `${pt.label}(${fmtCoord(pt.x)}; ${fmtCoord(pt.y)})` : pt.label;

        return (
          <g key={`${pt.label}-${pt.x}-${pt.y}`}>
            {pt.project && (
              <g stroke={th.fill} strokeWidth={1.3} strokeDasharray="3 3" opacity={0.75}>
                <line x1={px} y1={py} x2={px} y2={Y(0)} />
                <line x1={px} y1={py} x2={X(0)} y2={py} />
              </g>
            )}
            <circle cx={px} cy={py} r={5} fill={th.fill} stroke="#ffffff" strokeWidth={1.6} />
            <text
              x={lx}
              y={ly}
              fontSize={12}
              fontWeight={800}
              fill={th.text}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {labelStr}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Ponttükrözés x-tengelyre, y-tengelyre és origóra (8. osztály)
// ─────────────────────────────────────────────────────────────

export function PointSymmetryFigure({
  px = 3,
  py = 2,
  mode = 'all',
  hideReflectedCoords = false,
  xMax = 4,
  yMax = 3,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  px?: number;
  py?: number;
  mode?: 'x' | 'y' | 'origin' | 'all';
  /** Kvízben true-ra állítva a tükörképek koordinátái és nevei helyett '?' jelenik meg */
  hideReflectedCoords?: boolean;
  xMax?: number;
  yMax?: number;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisArrId = `ps-ax-${uid}`;

  const xMin = -xMax;
  const yMin = -yMax;
  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const padX = 28;
  const padTop = title ? 32 : 16;
  const padBottom = 20;
  const u = Math.min(34, Math.floor((440 - padX * 2) / cols));
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBottom;

  const X = (x: number) => padX + (x - xMin) * u;
  const Y = (y: number) => padTop + (yMax - y) * u;

  const fmt = (n: number) => String(n).replace('.', ',');
  const showXMirror = mode === 'x' || mode === 'all';
  const showYMirror = mode === 'y' || mode === 'all';
  const showOMirror = mode === 'origin' || mode === 'all';

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title ?? 'Pont tükrözése a koordináta-tengelyekre és az origóra'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rács */}
      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map((tx) => (
        <line key={`vx-${tx}`} x1={X(tx)} x2={X(tx)} y1={Y(yMax)} y2={Y(yMin)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map((ty) => (
        <line key={`hy-${ty}`} x1={X(xMin)} x2={X(xMax)} y1={Y(ty)} y2={Y(ty)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek (kiemelve, ha tükörtengely) */}
      <line
        x1={X(xMin) - 6}
        x2={X(xMax) + 10}
        y1={Y(0)}
        y2={Y(0)}
        stroke={mode === 'x' ? EMERALD : SLATE}
        strokeWidth={mode === 'x' ? 2.6 : 1.7}
        markerEnd={`url(#${axisArrId})`}
      />
      <line
        x1={X(0)}
        x2={X(0)}
        y1={Y(yMin) + 6}
        y2={Y(yMax) - 10}
        stroke={mode === 'y' ? INDIGO : SLATE}
        strokeWidth={mode === 'y' ? 2.6 : 1.7}
        markerEnd={`url(#${axisArrId})`}
      />
      <text x={X(xMax) + 13} y={Y(0) + 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
        x
      </text>
      <text x={X(0) + 8} y={Y(yMax) - 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
        y
      </text>

      {/* Egész osztások */}
      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map(
        (tx) =>
          tx !== 0 && (
            <text key={`xt-${tx}`} x={X(tx)} y={Y(0) + 13} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
              {tx}
            </text>
          ),
      )}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map(
        (ty) =>
          ty !== 0 && (
            <text key={`yt-${ty}`} x={X(0) - 6} y={Y(ty) + 3.5} textAnchor="end" fontSize={10} fontWeight={600} fill={MUTED}>
              {ty}
            </text>
          ),
      )}

      {/* Szimmetria-összekötők */}
      {showXMirror && (
        <line x1={X(px)} y1={Y(py)} x2={X(px)} y2={Y(-py)} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 3" />
      )}
      {showYMirror && (
        <line x1={X(px)} y1={Y(py)} x2={X(-px)} y2={Y(py)} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
      )}
      {showOMirror && (
        <line x1={X(px)} y1={Y(py)} x2={X(-px)} y2={Y(-py)} stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 3" />
      )}

      {/* Origó jelölés */}
      <circle cx={X(0)} cy={Y(0)} r={mode === 'origin' ? 4.5 : 3} fill={mode === 'origin' ? AMBER : SLATE} />
      <text x={X(0) - 7} y={Y(0) + 13} textAnchor="end" fontSize={10} fontWeight={800} fill={SLATE}>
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

      {/* x-tengelyre tükrözött */}
      {showXMirror && (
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

      {/* y-tengelyre tükrözött */}
      {showYMirror && (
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

      {/* Origóra tükrözött */}
      {showOMirror && (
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
// 3. Két pont távolsága rácson és a szakasz felezőpontja (8. o.)
// ─────────────────────────────────────────────────────────────

export function GridDistanceMidpointFigure({
  ax = -2,
  ay = 2,
  bx = 4,
  by = 2,
  xMin = -4,
  xMax = 5,
  yMin = -2,
  yMax = 4,
  showDistance = false,
  hideDistance = false,
  showMidpoint = true,
  hideMidpointCoords = false,
  showPointCoords = true,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  ax?: number;
  ay?: number;
  bx?: number;
  by?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  showDistance?: boolean;
  hideDistance?: boolean;
  showMidpoint?: boolean;
  hideMidpointCoords?: boolean;
  showPointCoords?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisArrId = `dm-ax-${uid}`;

  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const padX = 28;
  const padTop = title ? 32 : 16;
  const padBottom = 22;
  const u = Math.min(34, Math.floor((440 - padX * 2) / cols));
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBottom;

  const X = (x: number) => padX + (x - xMin) * u;
  const Y = (y: number) => padTop + (yMax - y) * u;

  const fx = (ax + bx) / 2;
  const fy = (ay + by) / 2;
  const fmt = (n: number) => String(n).replace('.', ',');
  const dist = Math.abs(bx - ax) + Math.abs(by - ay);
  const isHorizontal = ay === by;
  const isVertical = ax === bx;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title ?? 'Szakasz és felezőpont a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rács */}
      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map((tx) => (
        <line key={`vx-${tx}`} x1={X(tx)} x2={X(tx)} y1={Y(yMax)} y2={Y(yMin)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map((ty) => (
        <line key={`hy-${ty}`} x1={X(xMin)} x2={X(xMax)} y1={Y(ty)} y2={Y(ty)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      {yMin <= 0 && yMax >= 0 && (
        <line
          x1={X(xMin) - 6}
          x2={X(xMax) + 10}
          y1={Y(0)}
          y2={Y(0)}
          stroke={SLATE}
          strokeWidth={1.7}
          markerEnd={`url(#${axisArrId})`}
        />
      )}
      {xMin <= 0 && xMax >= 0 && (
        <line
          x1={X(0)}
          x2={X(0)}
          y1={Y(yMin) + 6}
          y2={Y(yMax) - 10}
          stroke={SLATE}
          strokeWidth={1.7}
          markerEnd={`url(#${axisArrId})`}
        />
      )}
      {yMin <= 0 && yMax >= 0 && (
        <text x={X(xMax) + 13} y={Y(0) + 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
          x
        </text>
      )}
      {xMin <= 0 && xMax >= 0 && (
        <text x={X(0) + 8} y={Y(yMax) - 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
          y
        </text>
      )}

      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map(
        (tx) =>
          tx !== 0 && (
            <text key={`xt-${tx}`} x={X(tx)} y={Y(0) + 13} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
              {tx}
            </text>
          ),
      )}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map(
        (ty) =>
          ty !== 0 && (
            <text key={`yt-${ty}`} x={X(0) - 6} y={Y(ty) + 3.5} textAnchor="end" fontSize={10} fontWeight={600} fill={MUTED}>
              {ty}
            </text>
          ),
      )}
      <text x={X(0) - 6} y={Y(0) + 13} textAnchor="end" fontSize={10} fontWeight={700} fill={SLATE}>
        0
      </text>

      {/* AB szakasz */}
      <line x1={X(ax)} y1={Y(ay)} x2={X(bx)} y2={Y(by)} stroke={PURPLE} strokeWidth={2.8} />

      {/* Távolság-kapocs tengelypárhuzamos szakasznál */}
      {showDistance && isHorizontal && (
        <g>
          <path
            d={`M ${X(Math.min(ax, bx))} ${Y(ay) - 8} L ${X(Math.min(ax, bx))} ${Y(ay) - 16} L ${X(Math.max(ax, bx))} ${Y(ay) - 16} L ${X(Math.max(ax, bx))} ${Y(ay) - 8}`}
            fill="none"
            stroke={AMBER}
            strokeWidth={1.6}
          />
          <rect
            x={(X(ax) + X(bx)) / 2 - 44}
            y={Y(ay) - 38}
            width={88}
            height={20}
            rx={8}
            fill={SOFT_AMBER}
            stroke={AMBER}
            strokeWidth={1.2}
          />
          <text
            x={(X(ax) + X(bx)) / 2}
            y={Y(ay) - 24}
            textAnchor="middle"
            fontSize={11}
            fontWeight={800}
            fill="#92400e"
          >
            {hideDistance ? 'd = ?' : `d = ${dist} egység`}
          </text>
        </g>
      )}
      {showDistance && isVertical && (
        <g>
          <path
            d={`M ${X(ax) + 8} ${Y(Math.max(ay, by))} L ${X(ax) + 16} ${Y(Math.max(ay, by))} L ${X(ax) + 16} ${Y(Math.min(ay, by))} L ${X(ax) + 8} ${Y(Math.min(ay, by))}`}
            fill="none"
            stroke={AMBER}
            strokeWidth={1.6}
          />
          <rect
            x={X(ax) + 21}
            y={(Y(ay) + Y(by)) / 2 - 10}
            width={82}
            height={20}
            rx={8}
            fill={SOFT_AMBER}
            stroke={AMBER}
            strokeWidth={1.2}
          />
          <text
            x={X(ax) + 62}
            y={(Y(ay) + Y(by)) / 2 + 4}
            textAnchor="middle"
            fontSize={11}
            fontWeight={800}
            fill="#92400e"
          >
            {hideDistance ? 'd = ?' : `d = ${dist} egység`}
          </text>
        </g>
      )}

      {/* A és B pontok */}
      <circle cx={X(ax)} cy={Y(ay)} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(ax) - 6}
        y={Y(ay) + 16}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill="#312e81"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {showPointCoords ? `A(${fmt(ax)}; ${fmt(ay)})` : 'A'}
      </text>

      <circle cx={X(bx)} cy={Y(by)} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(bx) + 6}
        y={Y(by) + 16}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill="#312e81"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {showPointCoords ? `B(${fmt(bx)}; ${fmt(by)})` : 'B'}
      </text>

      {/* Felezőpont F */}
      {showMidpoint && (
        <g>
          <circle
            cx={X(fx)}
            cy={Y(fy)}
            r={5.2}
            fill={hideMidpointCoords ? ROSE : EMERALD}
            stroke="#ffffff"
            strokeWidth={1.6}
          />
          <text
            x={X(fx)}
            y={Y(fy) - 10}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={800}
            fill={hideMidpointCoords ? '#9f1239' : '#065f46'}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {hideMidpointCoords ? 'F = ?' : `F(${fmt(fx)}; ${fmt(fy)})`}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Tengelypárhuzamos egyenesek (x = c és y = c) ábrája
// ─────────────────────────────────────────────────────────────

export function ParallelLinesFigure({
  xMin = -4,
  xMax = 5,
  yMin = -3,
  yMax = 4,
  vLines = [],
  hLines = [],
  points = [],
  polygon,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  vLines?: { x: number; label?: string; color?: PointColor }[];
  hLines?: { y: number; label?: string; color?: PointColor }[];
  points?: PlottedPoint[];
  polygon?: [number, number][];
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisArrId = `pl-ax-${uid}`;

  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const padX = 28;
  const padTop = title ? 32 : 16;
  const padBottom = 22;
  const u = Math.min(34, Math.floor((440 - padX * 2) / Math.max(cols, 1)));
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBottom;

  const X = (x: number) => padX + (x - xMin) * u;
  const Y = (y: number) => padTop + (yMax - y) * u;
  const fmt = (n: number) => String(n).replace('.', ',');

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title ?? 'Tengelypárhuzamos egyenesek a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rács */}
      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map((tx) => (
        <line key={`vx-${tx}`} x1={X(tx)} x2={X(tx)} y1={Y(yMax)} y2={Y(yMin)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map((ty) => (
        <line key={`hy-${ty}`} x1={X(xMin)} x2={X(xMax)} y1={Y(ty)} y2={Y(ty)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Opcionális sokszög (pl. téglalap) */}
      {polygon && polygon.length >= 3 && (
        <polygon
          points={polygon.map(([px, py]) => `${X(px)},${Y(py)}`).join(' ')}
          fill={SOFT_INDIGO}
          fillOpacity={0.5}
          stroke={INDIGO}
          strokeWidth={2}
        />
      )}

      {/* Tengelyek */}
      {yMin <= 0 && yMax >= 0 && (
        <line x1={X(xMin) - 6} x2={X(xMax) + 10} y1={Y(0)} y2={Y(0)} stroke={SLATE} strokeWidth={1.7} markerEnd={`url(#${axisArrId})`} />
      )}
      {xMin <= 0 && xMax >= 0 && (
        <line x1={X(0)} x2={X(0)} y1={Y(yMin) + 6} y2={Y(yMax) - 10} stroke={SLATE} strokeWidth={1.7} markerEnd={`url(#${axisArrId})`} />
      )}
      {yMin <= 0 && yMax >= 0 && (
        <text x={X(xMax) + 13} y={Y(0) + 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
          x
        </text>
      )}
      {xMin <= 0 && xMax >= 0 && (
        <text x={X(0) + 8} y={Y(yMax) - 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
          y
        </text>
      )}

      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map(
        (tx) =>
          tx !== 0 && (
            <text key={`xt-${tx}`} x={X(tx)} y={Y(0) + 13} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
              {tx}
            </text>
          ),
      )}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map(
        (ty) =>
          ty !== 0 && (
            <text key={`yt-${ty}`} x={X(0) - 6} y={Y(ty) + 3.5} textAnchor="end" fontSize={10} fontWeight={600} fill={MUTED}>
              {ty}
            </text>
          ),
      )}

      {/* Függőleges egyenesek (x = c) */}
      {vLines.map((vl, idx) => {
        const th = colorHex(vl.color ?? 'indigo');
        return (
          <g key={`vl-${idx}`}>
            <line x1={X(vl.x)} y1={Y(yMax) - 4} x2={X(vl.x)} y2={Y(yMin) + 4} stroke={th.fill} strokeWidth={2.4} strokeDasharray="6 3" />
            {vl.label && (
              <text
                x={X(vl.x) + 6}
                y={Y(yMax) + 12}
                fontSize={11.5}
                fontWeight={800}
                fill={th.text}
                stroke="#ffffff"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {vl.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Vízszintes egyenesek (y = c) */}
      {hLines.map((hl, idx) => {
        const th = colorHex(hl.color ?? 'emerald');
        return (
          <g key={`hl-${idx}`}>
            <line x1={X(xMin) - 4} y1={Y(hl.y)} x2={X(xMax) + 4} y2={Y(hl.y)} stroke={th.fill} strokeWidth={2.4} strokeDasharray="6 3" />
            {hl.label && (
              <text
                x={X(xMax) - 4}
                y={Y(hl.y) - 6}
                textAnchor="end"
                fontSize={11.5}
                fontWeight={800}
                fill={th.text}
                stroke="#ffffff"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {hl.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Pontok */}
      {points.map((pt) => {
        const th = colorHex(pt.color ?? 'purple');
        const px = X(pt.x);
        const py = Y(pt.y);
        const labelStr = pt.showCoords ? `${pt.label}(${fmt(pt.x)}; ${fmt(pt.y)})` : pt.label;
        return (
          <g key={`${pt.label}-${pt.x}-${pt.y}`}>
            <circle cx={px} cy={py} r={5} fill={th.fill} stroke="#ffffff" strokeWidth={1.6} />
            <text
              x={px + (pt.dx ?? 8)}
              y={py + (pt.dy ?? -8)}
              fontSize={11.5}
              fontWeight={800}
              fill={th.text}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {labelStr}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Ferde szakasz hossza derékszögű segédháromszöggel (8. o.)
// ─────────────────────────────────────────────────────────────

export function DiagonalDistanceFigure({
  ax = -1,
  ay = -1,
  bx = 3,
  by = 2,
  xMin = -3,
  xMax = 5,
  yMin = -2,
  yMax = 4,
  labelA = 'A',
  labelB = 'B',
  showLegs = true,
  showHypotenuseLabel = true,
  hypotenuseText,
  title,
  ariaLabel,
  maxWidth = 440,
}: {
  ax?: number;
  ay?: number;
  bx?: number;
  by?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  labelA?: string;
  labelB?: string;
  showLegs?: boolean;
  showHypotenuseLabel?: boolean;
  hypotenuseText?: string;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axisArrId = `dd-ax-${uid}`;

  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const padX = 28;
  const padTop = title ? 32 : 16;
  const padBottom = 22;
  const u = Math.min(34, Math.floor((440 - padX * 2) / Math.max(cols, 1)));
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBottom;

  const X = (x: number) => padX + (x - xMin) * u;
  const Y = (y: number) => padTop + (yMax - y) * u;
  const fmt = (n: number) => String(n).replace('.', ',');

  const dx = Math.abs(bx - ax);
  const dy = Math.abs(by - ay);
  const dist = Math.hypot(dx, dy);
  const distStr = hypotenuseText ?? (Number.isInteger(dist) ? `d = ${dist}` : `d = √${dx * dx + dy * dy}`);

  // Derékszög csúcsa: C(bx; ay)
  const cx = X(bx);
  const cy = Y(ay);
  const sx = ax < bx ? -1 : 1;
  const sy = by > ay ? -1 : 1;
  const raR = Math.min(14, u * 0.48);
  const sweep = sx * sy === 1 ? 1 : 0;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title ?? 'Ferde szakasz távolsága a koordináta-rendszerben'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axisArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={SLATE} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rács */}
      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map((tx) => (
        <line key={`vx-${tx}`} x1={X(tx)} x2={X(tx)} y1={Y(yMax)} y2={Y(yMin)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map((ty) => (
        <line key={`hy-${ty}`} x1={X(xMin)} x2={X(xMax)} y1={Y(ty)} y2={Y(ty)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      {yMin <= 0 && yMax >= 0 && (
        <line x1={X(xMin) - 6} x2={X(xMax) + 10} y1={Y(0)} y2={Y(0)} stroke={SLATE} strokeWidth={1.7} markerEnd={`url(#${axisArrId})`} />
      )}
      {xMin <= 0 && xMax >= 0 && (
        <line x1={X(0)} x2={X(0)} y1={Y(yMin) + 6} y2={Y(yMax) - 10} stroke={SLATE} strokeWidth={1.7} markerEnd={`url(#${axisArrId})`} />
      )}
      {yMin <= 0 && yMax >= 0 && (
        <text x={X(xMax) + 13} y={Y(0) + 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
          x
        </text>
      )}
      {xMin <= 0 && xMax >= 0 && (
        <text x={X(0) + 8} y={Y(yMax) - 4} fontSize={12.5} fontWeight={800} fontStyle="italic" fill={SLATE}>
          y
        </text>
      )}
      {Array.from({ length: cols + 1 }, (_, i) => xMin + i).map(
        (tx) =>
          tx !== 0 && (
            <text key={`xt-${tx}`} x={X(tx)} y={Y(0) + 13} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
              {tx}
            </text>
          ),
      )}
      {Array.from({ length: rows + 1 }, (_, i) => yMin + i).map(
        (ty) =>
          ty !== 0 && (
            <text key={`yt-${ty}`} x={X(0) - 6} y={Y(ty) + 3.5} textAnchor="end" fontSize={10} fontWeight={600} fill={MUTED}>
              {ty}
            </text>
          ),
      )}

      {/* Segédháromszög befogói és magyar derékszögjel (negyedkörív + pont) */}
      {showLegs && dx > 0 && dy > 0 && (
        <g>
          <polygon
            points={`${X(ax)},${Y(ay)} ${X(bx)},${Y(ay)} ${X(bx)},${Y(by)}`}
            fill={SOFT_EMERALD}
            fillOpacity={0.35}
          />
          <line x1={X(ax)} y1={Y(ay)} x2={X(bx)} y2={Y(ay)} stroke={EMERALD} strokeWidth={2.2} strokeDasharray="5 3" />
          <line x1={X(bx)} y1={Y(ay)} x2={X(bx)} y2={Y(by)} stroke={INDIGO} strokeWidth={2.2} strokeDasharray="5 3" />

          {/* Magyar derékszögjel: negyedkörív + középponti pont */}
          <path
            d={`M ${cx + sx * raR} ${cy} A ${raR} ${raR} 0 0 ${sweep} ${cx} ${cy + sy * raR}`}
            fill="none"
            stroke={SLATE}
            strokeWidth={1.6}
          />
          <circle cx={cx + sx * raR * 0.42} cy={cy + sy * raR * 0.42} r={1.8} fill={SLATE} />

          {/* Befogók feliratai */}
          <text
            x={(X(ax) + X(bx)) / 2}
            y={Y(ay) + (by > ay ? 16 : -8)}
            textAnchor="middle"
            fontSize={11}
            fontWeight={800}
            fill="#065f46"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {`Δx = ${fmt(dx)}`}
          </text>
          <text
            x={X(bx) + (bx > ax ? 10 : -10)}
            y={(Y(ay) + Y(by)) / 2 + 4}
            textAnchor={bx > ax ? 'start' : 'end'}
            fontSize={11}
            fontWeight={800}
            fill="#312e81"
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            {`Δy = ${fmt(dy)}`}
          </text>
        </g>
      )}

      {/* Ferde AB szakasz (átfogó) */}
      <line x1={X(ax)} y1={Y(ay)} x2={X(bx)} y2={Y(by)} stroke={PURPLE} strokeWidth={2.8} />

      {showHypotenuseLabel && (
        <text
          x={(X(ax) + X(bx)) / 2 - (bx > ax ? 14 : -14)}
          y={(Y(ay) + Y(by)) / 2 - 8}
          textAnchor="middle"
          fontSize={12}
          fontWeight={800}
          fill="#4c1d95"
          stroke="#ffffff"
          strokeWidth={3.5}
          paintOrder="stroke"
        >
          {distStr}
        </text>
      )}

      {/* A és B pont */}
      <circle cx={X(ax)} cy={Y(ay)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(ax) + (ax <= bx ? -8 : 8)}
        y={Y(ay) + (ay <= by ? 15 : -8)}
        textAnchor={ax <= bx ? 'end' : 'start'}
        fontSize={11.5}
        fontWeight={800}
        fill="#4c1d95"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {`${labelA}(${fmt(ax)}; ${fmt(ay)})`}
      </text>

      <circle cx={X(bx)} cy={Y(by)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text
        x={X(bx) + (bx >= ax ? 8 : -8)}
        y={Y(by) + (by >= ay ? -8 : 15)}
        textAnchor={bx >= ax ? 'start' : 'end'}
        fontSize={11.5}
        fontWeight={800}
        fill="#4c1d95"
        stroke="#ffffff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {`${labelB}(${fmt(bx)}; ${fmt(by)})`}
      </text>
    </svg>
  );
}
