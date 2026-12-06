import { useId } from 'react';

/** 7.4 Négyszögek és sokszögek – altéma-specifikus egyedi SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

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

/** Szögív két irányvektor között (p1 -> p2 a legkisebb konvex szögön át). */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 22,
  color = PURPLE,
  fill = 'none',
  doubleArc = false,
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
  doubleArc?: boolean;
}) {
  const lenU = Math.hypot(ux, uy) || 1;
  const lenW = Math.hypot(wx, wy) || 1;
  const nux = ux / lenU;
  const nuy = uy / lenU;
  const nwx = wx / lenW;
  const nwy = wy / lenW;

  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  const p1x = vx + r * nux;
  const p1y = vy + r * nuy;
  const p2x = vx + r * nwx;
  const p2y = vy + r * nwy;

  const r2 = r + 4;
  const q1x = vx + r2 * nux;
  const q1y = vy + r2 * nuy;
  const q2x = vx + r2 * nwx;
  const q2y = vy + r2 * nwy;

  return (
    <g>
      {fill !== 'none' && (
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
    </g>
  );
}

/** Egyenlőség-jelölő rovátka egy szakasz felezőpontján. */
function SideTick({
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
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const offsets = count === 1 ? [0] : [-2.6, 2.6];

  return (
    <g>
      {offsets.map((off, idx) => (
        <line
          key={idx}
          x1={mx + off * tx - 4.5 * nx}
          y1={my + off * ty - 4.5 * ny}
          x2={mx + off * tx + 4.5 * nx}
          y2={my + off * ty + 4.5 * ny}
          stroke={color}
          strokeWidth={1.7}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/** Párhuzamosság-jelölő kis nyílhegy egy szakasz mentén. */
function ParallelArrow({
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
  count?: 1 | 2;
  color?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const offsets = count === 1 ? [0] : [-3.5, 3.5];

  return (
    <g>
      {offsets.map((off, idx) => {
        const cx = mx + off * tx;
        const cy = my + off * ty;
        return (
          <path
            key={idx}
            d={`M ${(cx - 4.5 * tx + 4 * nx).toFixed(2)} ${(cy - 4.5 * ty + 4 * ny).toFixed(2)} L ${(cx + 3 * tx).toFixed(2)} ${(cy + 3 * ty).toFixed(2)} L ${(cx - 4.5 * tx - 4 * nx).toFixed(2)} ${(cy - 4.5 * ty - 4 * ny).toFixed(2)}`}
            fill="none"
            stroke={color}
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Alapvető síkidomok négyzethálón (4. o. és alapfogalmak)
// ─────────────────────────────────────────────────────────────

export interface GridShapeDef {
  vertices: [number, number][];
  label?: string;
  labelPos?: [number, number];
  fill?: string;
  stroke?: string;
  rightAngles?: number[]; // csúcsindexek, ahol derékszög-jelölés van
  diagonals?: [number, number][];
  highlightVertex?: number; // kiemelt (piros) csúcs indexe
}

export function BasicShapesGridFigure({
  cols = 14,
  rows = 8,
  shapes,
  showRightAngles = true,
  highlightVertex,
  title,
  ariaText,
  maxWidth = 480,
}: {
  cols?: number;
  rows?: number;
  shapes?: GridShapeDef[];
  showRightAngles?: boolean;
  highlightVertex?: boolean | number;
  title?: string;
  ariaText?: string;
  maxWidth?: number;
}) {
  const u = 26;
  const padX = 20;
  const padTop = title ? 36 : 16;
  const padBot = 16;
  const W = cols * u + padX * 2;
  const H = rows * u + padTop + padBot;
  const X = (gx: number) => padX + gx * u;
  const Y = (gy: number) => padTop + gy * u;

  const defaultShapes: GridShapeDef[] = [
    {
      vertices: [
        [1, 1],
        [4, 1],
        [4, 4],
        [1, 4],
      ],
      label: 'Négyzet',
      labelPos: [2.5, 5],
      fill: 'rgba(124, 58, 237, 0.14)',
      stroke: PURPLE,
      rightAngles: [0, 1, 2, 3],
    },
    {
      vertices: [
        [6, 1],
        [11, 1],
        [11, 4],
        [6, 4],
      ],
      label: 'Téglalap',
      labelPos: [8.5, 5],
      fill: 'rgba(79, 70, 229, 0.14)',
      stroke: INDIGO,
      rightAngles: [0, 1, 2, 3],
    },
    {
      vertices: [
        [2, 5.6],
        [4.5, 5.6],
        [5.2, 7.2],
        [2.5, 7.8],
        [1.2, 6.9],
      ],
      label: 'Ötszög',
      labelPos: [3.1, 8.2],
      fill: 'rgba(5, 150, 105, 0.14)',
      stroke: EMERALD,
    },
    {
      vertices: [
        [8, 5.5],
        [10.2, 5.5],
        [11.3, 6.6],
        [10.2, 7.7],
        [8, 7.7],
        [6.9, 6.6],
      ],
      label: 'Hatszög',
      labelPos: [9.1, 8.2],
      fill: 'rgba(217, 119, 6, 0.14)',
      stroke: AMBER,
    },
  ];

  const items = shapes ?? defaultShapes;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? title ?? 'Síkidomok négyzethálón'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Négyzetháló vonalai */}
      {Array.from({ length: cols + 1 }, (_, c) => (
        <line
          key={`vc-${c}`}
          x1={X(c)}
          y1={Y(0)}
          x2={X(c)}
          y2={Y(rows)}
          stroke={GRID}
          strokeWidth={1}
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, r) => (
        <line
          key={`hr-${r}`}
          x1={X(0)}
          y1={Y(r)}
          x2={X(cols)}
          y2={Y(r)}
          stroke={GRID}
          strokeWidth={1}
        />
      ))}

      {/* Alakzatok */}
      {items.map((sh, sIdx) => {
        const pts = sh.vertices;
        const polyPts = pts.map(([gx, gy]) => `${X(gx)},${Y(gy)}`).join(' ');
        const col = sh.stroke ?? PURPLE;
        return (
          <g key={`sh-${sIdx}`}>
            <polygon
              points={polyPts}
              fill={sh.fill ?? 'rgba(124, 58, 237, 0.14)'}
              stroke={col}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            {sh.diagonals?.map(([i, j], dIdx) => {
              const a = pts[i];
              const b = pts[j];
              if (!a || !b) return null;
              return (
                <line
                  key={`d-${dIdx}`}
                  x1={X(a[0])}
                  y1={Y(a[1])}
                  x2={X(b[0])}
                  y2={Y(b[1])}
                  stroke={ROSE}
                  strokeWidth={1.6}
                  strokeDasharray="5 3"
                />
              );
            })}
            {showRightAngles &&
              sh.rightAngles?.map((vi) => {
                const prev = pts[(vi - 1 + pts.length) % pts.length];
                const curr = pts[vi];
                const next = pts[(vi + 1) % pts.length];
                return (
                  <RightAngleMark
                    key={`ra-${vi}`}
                    vx={X(curr[0])}
                    vy={Y(curr[1])}
                    ux={X(prev[0]) - X(curr[0])}
                    uy={Y(prev[1]) - Y(curr[1])}
                    wx={X(next[0]) - X(curr[0])}
                    wy={Y(next[1]) - Y(curr[1])}
                    r={11}
                    color={col}
                  />
                );
              })}
            {pts.map(([gx, gy], vIdx) => {
              const shapeHighlightIdx =
                sh.highlightVertex !== undefined
                  ? sh.highlightVertex
                  : sIdx === 0 && highlightVertex !== undefined && highlightVertex !== false
                    ? highlightVertex === true
                      ? 0
                      : highlightVertex
                    : undefined;
              const isHighlighted = shapeHighlightIdx === vIdx;
              return (
                <circle
                  key={`pt-${vIdx}`}
                  cx={X(gx)}
                  cy={Y(gy)}
                  r={isHighlighted ? 5 : 3.2}
                  fill={isHighlighted ? ROSE : col}
                  stroke="#ffffff"
                  strokeWidth={isHighlighted ? 1.4 : 1.1}
                />
              );
            })}
            {sh.label && sh.labelPos && (
              <text
                x={X(sh.labelPos[0])}
                y={Y(sh.labelPos[1])}
                textAnchor="middle"
                fontSize={11.5}
                fontWeight={800}
                fill={SLATE}
              >
                {sh.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. A 6 különleges négyszög (vagy egyetlen négyszög részletesen)
// ─────────────────────────────────────────────────────────────

export type QuadKind = 'trapez' | 'paralelogramma' | 'rombusz' | 'deltoid' | 'teglalap' | 'negyzet';

function renderSingleQuad({
  kind,
  cx,
  cy,
  scale = 1,
  showDiagonals = false,
  showMarks = true,
}: {
  kind: QuadKind;
  cx: number;
  cy: number;
  scale?: number;
  showDiagonals?: boolean;
  showMarks?: boolean;
}) {
  const s = scale;
  let pts: [number, number][] = [];
  let color = PURPLE;
  let fill = 'rgba(124, 58, 237, 0.13)';
  let parallelPairs: { a: number; b: number; count: 1 | 2 }[] = [];
  let ticks: { a: number; b: number; count: 1 | 2 }[] = [];
  let rightAngles: number[] = [];
  let diagPerp = false;

  if (kind === 'trapez') {
    pts = [
      [cx - 46 * s, cy + 26 * s],
      [cx + 48 * s, cy + 26 * s],
      [cx + 26 * s, cy - 26 * s],
      [cx - 24 * s, cy - 26 * s],
    ];
    color = AMBER;
    fill = 'rgba(217, 119, 6, 0.13)';
    parallelPairs = [
      { a: 0, b: 1, count: 1 },
      { a: 3, b: 2, count: 1 },
    ];
  } else if (kind === 'paralelogramma') {
    pts = [
      [cx - 46 * s, cy + 24 * s],
      [cx + 28 * s, cy + 24 * s],
      [cx + 46 * s, cy - 24 * s],
      [cx - 28 * s, cy - 24 * s],
    ];
    color = INDIGO;
    fill = 'rgba(79, 70, 229, 0.13)';
    parallelPairs = [
      { a: 0, b: 1, count: 1 },
      { a: 3, b: 2, count: 1 },
      { a: 0, b: 3, count: 2 },
      { a: 1, b: 2, count: 2 },
    ];
    ticks = [
      { a: 0, b: 1, count: 1 },
      { a: 2, b: 3, count: 1 },
      { a: 1, b: 2, count: 2 },
      { a: 3, b: 0, count: 2 },
    ];
  } else if (kind === 'rombusz') {
    pts = [
      [cx, cy + 32 * s],
      [cx + 44 * s, cy],
      [cx, cy - 32 * s],
      [cx - 44 * s, cy],
    ];
    color = ROSE;
    fill = 'rgba(225, 29, 72, 0.12)';
    ticks = [
      { a: 0, b: 1, count: 1 },
      { a: 1, b: 2, count: 1 },
      { a: 2, b: 3, count: 1 },
      { a: 3, b: 0, count: 1 },
    ];
    diagPerp = true;
  } else if (kind === 'deltoid') {
    pts = [
      [cx, cy + 36 * s],
      [cx + 34 * s, cy - 4 * s],
      [cx, cy - 30 * s],
      [cx - 34 * s, cy - 4 * s],
    ];
    color = EMERALD;
    fill = 'rgba(5, 150, 105, 0.13)';
    ticks = [
      { a: 0, b: 1, count: 1 },
      { a: 0, b: 3, count: 1 },
      { a: 1, b: 2, count: 2 },
      { a: 2, b: 3, count: 2 },
    ];
    diagPerp = true;
  } else if (kind === 'teglalap') {
    pts = [
      [cx - 44 * s, cy + 25 * s],
      [cx + 44 * s, cy + 25 * s],
      [cx + 44 * s, cy - 25 * s],
      [cx - 44 * s, cy - 25 * s],
    ];
    color = PURPLE;
    fill = 'rgba(124, 58, 237, 0.13)';
    ticks = [
      { a: 0, b: 1, count: 1 },
      { a: 2, b: 3, count: 1 },
      { a: 1, b: 2, count: 2 },
      { a: 3, b: 0, count: 2 },
    ];
    rightAngles = [0, 1, 2, 3];
  } else {
    // négyzet
    pts = [
      [cx - 30 * s, cy + 30 * s],
      [cx + 30 * s, cy + 30 * s],
      [cx + 30 * s, cy - 30 * s],
      [cx - 30 * s, cy - 30 * s],
    ];
    color = SLATE;
    fill = 'rgba(51, 65, 85, 0.11)';
    ticks = [
      { a: 0, b: 1, count: 1 },
      { a: 1, b: 2, count: 1 },
      { a: 2, b: 3, count: 1 },
      { a: 3, b: 0, count: 1 },
    ];
    rightAngles = [0, 1, 2, 3];
    diagPerp = true;
  }

  // Metszéspont átlókhoz (rombusz/négyzet: (cx, cy); deltoid: (cx, cy - 4*s))
  const diagCrossY = kind === 'deltoid' ? cy - 4 * s : cy;

  return (
    <g>
      <polygon
        points={pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}
        fill={fill}
        stroke={color}
        strokeWidth={2.1}
        strokeLinejoin="round"
      />
      {showDiagonals && (
        <g>
          <line
            x1={pts[0][0]}
            y1={pts[0][1]}
            x2={pts[2][0]}
            y2={pts[2][1]}
            stroke={MUTED}
            strokeWidth={1.3}
            strokeDasharray="4 3"
          />
          <line
            x1={pts[1][0]}
            y1={pts[1][1]}
            x2={pts[3][0]}
            y2={pts[3][1]}
            stroke={MUTED}
            strokeWidth={1.3}
            strokeDasharray="4 3"
          />
          {diagPerp && (
            <RightAngleMark
              vx={cx}
              vy={diagCrossY}
              ux={pts[1][0] - cx}
              uy={pts[1][1] - diagCrossY}
              wx={pts[2][0] - cx}
              wy={pts[2][1] - diagCrossY}
              r={10 * Math.min(1.2, s)}
              color={color}
            />
          )}
        </g>
      )}
      {showMarks &&
        parallelPairs.map((pp, idx) => (
          <ParallelArrow
            key={`pa-${idx}`}
            x1={pts[pp.a][0]}
            y1={pts[pp.a][1]}
            x2={pts[pp.b][0]}
            y2={pts[pp.b][1]}
            count={pp.count}
            color={color}
          />
        ))}
      {showMarks &&
        ticks.map((tk, idx) => (
          <SideTick
            key={`tk-${idx}`}
            x1={pts[tk.a][0]}
            y1={pts[tk.a][1]}
            x2={pts[tk.b][0]}
            y2={pts[tk.b][1]}
            count={tk.count}
            color={color}
          />
        ))}
      {showMarks &&
        rightAngles.map((vi) => {
          const prev = pts[(vi - 1 + 4) % 4];
          const curr = pts[vi];
          const next = pts[(vi + 1) % 4];
          return (
            <RightAngleMark
              key={`ra-${vi}`}
              vx={curr[0]}
              vy={curr[1]}
              ux={prev[0] - curr[0]}
              uy={prev[1] - curr[1]}
              wx={next[0] - curr[0]}
              wy={next[1] - curr[1]}
              r={10 * Math.min(1.2, s)}
              color={color}
            />
          );
        })}
    </g>
  );
}

export function QuadrilateralGalleryFigure({
  singleKind,
  showDiagonals = true,
  showMarks = true,
  hideTitle = false,
  ariaText,
  maxWidth = 500,
}: {
  singleKind?: QuadKind;
  showDiagonals?: boolean;
  showMarks?: boolean;
  hideTitle?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  if (singleKind) {
    const W = 280;
    const H = 175;
    const labels: Record<QuadKind, string> = {
      trapez: 'Trapéz',
      paralelogramma: 'Paralelogramma',
      rombusz: 'Rombusz',
      deltoid: 'Deltoid',
      teglalap: 'Téglalap',
      negyzet: 'Négyzet',
    };
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={ariaText ?? `${hideTitle ? 'Négyszög' : labels[singleKind]} ábrája`}
        style={{ maxWidth: Math.min(maxWidth, 320) }}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {!hideTitle && (
          <text x={W / 2} y={24} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
            {labels[singleKind]}
          </text>
        )}
        {renderSingleQuad({
          kind: singleKind,
          cx: W / 2,
          cy: hideTitle ? H / 2 : H / 2 + 10,
          scale: 1.45,
          showDiagonals,
          showMarks,
        })}
      </svg>
    );
  }

  const W = 510;
  const H = 290;
  const cards: { kind: QuadKind; title: string; sub: string; col: number; row: number }[] = [
    { kind: 'trapez', title: 'Trapéz', sub: '1 párhuzamos oldalpár', col: 0, row: 0 },
    { kind: 'paralelogramma', title: 'Paralelogramma', sub: '2 párhuzamos oldalpár', col: 1, row: 0 },
    { kind: 'rombusz', title: 'Rombusz', sub: '4 egyenlő oldal', col: 2, row: 0 },
    { kind: 'deltoid', title: 'Deltoid', sub: '2-2 egyenlő szomszédos oldal', col: 0, row: 1 },
    { kind: 'teglalap', title: 'Téglalap', sub: '4 derékszög', col: 1, row: 1 },
    { kind: 'negyzet', title: 'Négyzet', sub: '4 egyenlő oldal + 4 derékszög', col: 2, row: 1 },
  ];

  const cardW = 154;
  const cardH = 118;
  const gapX = 12;
  const gapY = 12;
  const startX = 12;
  const startY = 34;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'A hat különleges négyszög áttekintése'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <text x={W / 2} y={21} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={SLATE}>
        A négyszögek típusai: oldalak, derékszögek és átlók
      </text>

      {cards.map((c) => {
        const x = startX + c.col * (cardW + gapX);
        const y = startY + c.row * (cardH + gapY);
        return (
          <g key={c.kind}>
            <rect x={x} y={y} width={cardW} height={cardH} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
            <text x={x + cardW / 2} y={y + 17} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
              {c.title}
            </text>
            {renderSingleQuad({
              kind: c.kind,
              cx: x + cardW / 2,
              cy: y + 61,
              scale: 0.85,
              showDiagonals,
              showMarks,
            })}
            <text x={x + cardW / 2} y={y + 109} textAnchor="middle" fontSize={9.3} fontWeight={600} fill={MUTED}>
              {c.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. A négyszögek családfája (halmazkapcsolati nyíl-ábra, 8. o.)
// ─────────────────────────────────────────────────────────────

export function QuadFamilyTreeFigure({
  ariaText,
  maxWidth = 490,
}: {
  ariaText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `qft-arr-${uid}`;
  const W = 490;
  const H = 310;

  const nodes = [
    { id: 'alt', x: 245, y: 28, w: 170, h: 32, title: 'Általános négyszög', sub: 'Belső szögei összege 360°', fill: '#f1f5f9', stroke: SLATE },
    { id: 'trap', x: 155, y: 92, w: 146, h: 34, title: 'Trapéz', sub: '≥ 1 párhuzamos oldalpár', fill: '#fef3c7', stroke: AMBER },
    { id: 'delt', x: 345, y: 92, w: 146, h: 34, title: 'Deltoid', sub: '2-2 egyenlő szomszéd', fill: '#d1fae5', stroke: EMERALD },
    { id: 'para', x: 155, y: 158, w: 162, h: 34, title: 'Paralelogramma', sub: '2 párhuzamos oldalpár', fill: '#e0e7ff', stroke: INDIGO },
    { id: 'tegl', x: 110, y: 224, w: 140, h: 34, title: 'Téglalap', sub: '4 derékszög', fill: '#ede9fe', stroke: PURPLE },
    { id: 'romb', x: 300, y: 224, w: 148, h: 34, title: 'Rombusz', sub: '4 egyenlő oldal', fill: '#ffe4e6', stroke: ROSE },
    { id: 'negy', x: 205, y: 284, w: 164, h: 34, title: 'Négyzet', sub: 'Téglalap + Rombusz egyszerre', fill: '#e2e8f0', stroke: SLATE },
  ];

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edges: [string, string][] = [
    ['alt', 'trap'],
    ['alt', 'delt'],
    ['trap', 'para'],
    ['para', 'tegl'],
    ['para', 'romb'],
    ['delt', 'romb'],
    ['tegl', 'negy'],
    ['romb', 'negy'],
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H + 8}`}
      role="img"
      aria-label={ariaText ?? 'A négyszögek családfája'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={MUTED} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H + 8} rx={10} fill="#ffffff" />

      {edges.map(([fromId, toId], idx) => {
        const f = byId[fromId];
        const t = byId[toId];
        return (
          <line
            key={`e-${idx}`}
            x1={f.x}
            y1={f.y + f.h / 2}
            x2={t.x}
            y2={t.y - t.h / 2 - 2}
            stroke={MUTED}
            strokeWidth={1.6}
            markerEnd={`url(#${arrowId})`}
          />
        );
      })}

      {nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - n.w / 2}
            y={n.y - n.h / 2}
            width={n.w}
            height={n.h}
            rx={7}
            fill={n.fill}
            stroke={n.stroke}
            strokeWidth={1.8}
          />
          <text x={n.x} y={n.y - 1} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
            {n.title}
          </text>
          <text x={n.x} y={n.y + 11.5} textAnchor="middle" fontSize={9.2} fontWeight={600} fill={MUTED}>
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Sokszögek átlói és háromszögekre bontása
// ─────────────────────────────────────────────────────────────

export function PolygonDiagonalsFigure({
  n = 6,
  mode = 'one-vertex',
  showLabels = true,
  ariaText,
  maxWidth = 380,
}: {
  n?: 4 | 5 | 6 | 7 | 8;
  mode?: 'one-vertex' | 'all' | 'clean';
  showLabels?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 340;
  const H = showLabels ? 248 : 220;
  const cx = W / 2;
  const cy = 112;
  const r = 82;

  const verts: [number, number][] = Array.from({ length: n }, (_, k) => {
    const ang = -Math.PI / 2 + (2 * Math.PI * k) / n;
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  });

  const diagSegments: [number, number][] = [];
  if (mode === 'one-vertex') {
    for (let j = 2; j <= n - 2; j++) {
      diagSegments.push([0, j]);
    }
  } else if (mode === 'all') {
    for (let i = 0; i < n; i++) {
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        diagSegments.push([i, j]);
      }
    }
  }

  const names: Record<number, string> = {
    4: 'Négyszög',
    5: 'Ötszög',
    6: 'Hatszög',
    7: 'Hétszög',
    8: 'Nyolcszög',
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? `${names[n]} átlói`}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Háromszögek halvány színezése egy csúcsból való bontásnál */}
      {mode === 'one-vertex' &&
        Array.from({ length: n - 2 }, (_, k) => {
          const p0 = verts[0];
          const p1 = verts[k + 1];
          const p2 = verts[k + 2];
          const fills = [
            'rgba(124, 58, 237, 0.12)',
            'rgba(79, 70, 229, 0.12)',
            'rgba(5, 150, 105, 0.12)',
            'rgba(217, 119, 6, 0.12)',
            'rgba(225, 29, 72, 0.12)',
            'rgba(14, 165, 233, 0.12)',
          ];
          return (
            <polygon
              key={`tri-${k}`}
              points={`${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`}
              fill={fills[k % fills.length]}
              stroke="none"
            />
          );
        })}

      <polygon
        points={verts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}
        fill={mode === 'one-vertex' ? 'none' : 'rgba(124, 58, 237, 0.09)'}
        stroke={SLATE}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {diagSegments.map(([i, j], idx) => (
        <line
          key={`diag-${idx}`}
          x1={verts[i][0]}
          y1={verts[i][1]}
          x2={verts[j][0]}
          y2={verts[j][1]}
          stroke={i === 0 && mode === 'one-vertex' ? ROSE : INDIGO}
          strokeWidth={1.7}
          strokeDasharray={mode === 'one-vertex' ? '5 3' : undefined}
        />
      ))}

      {verts.map(([x, y], idx) => (
        <circle
          key={`v-${idx}`}
          cx={x}
          cy={y}
          r={idx === 0 && mode === 'one-vertex' ? 5 : 3.8}
          fill={idx === 0 && mode === 'one-vertex' ? ROSE : PURPLE}
          stroke="#ffffff"
          strokeWidth={1.3}
        />
      ))}

      {showLabels && (
        <g>
          <text x={W / 2} y={218} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
            {mode === 'one-vertex'
              ? `${names[n]} (${n} oldal): 1 csúcsból ${n - 3} átló → ${n - 2} háromszög`
              : mode === 'all'
                ? `${names[n]} összes átlója: ${(n * (n - 3)) / 2} db`
                : `${names[n]} (${n} oldal, ${n} csúcs)`}
          </text>
          {mode === 'one-vertex' && (
            <text x={W / 2} y={235} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
              Belső szögek összege: {n - 2} · 180° = {(n - 2) * 180}°
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Szabályos sokszög belső és külső szögei
// ─────────────────────────────────────────────────────────────

export function RegularPolygonAnglesFigure({
  n = 6,
  interiorLabel,
  exteriorLabel,
  showInteriorArc = true,
  showExteriorArc = true,
  ariaText,
  maxWidth = 370,
}: {
  n?: 5 | 6 | 8;
  interiorLabel?: string;
  exteriorLabel?: string;
  showInteriorArc?: boolean;
  showExteriorArc?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 340;
  const H = 235;
  const cx = 152;
  const cy = 118;
  const r = 78;

  // Csúcsok úgy elhelyezve, hogy alul vízszintes oldal legyen
  const startAngle = Math.PI / 2 - Math.PI / n;
  const verts: [number, number][] = Array.from({ length: n }, (_, k) => {
    const ang = startAngle - (2 * Math.PI * k) / n;
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  });

  // Alsó jobb csúcs = index 0, alsó bal = index 1, következő felfelé jobbra = index n - 1
  const v0 = verts[0];
  const vLeft = verts[1];
  const vNext = verts[n - 1];

  // Meghosszabbított oldal vLeft -> v0 irányban tovább
  const dirX = v0[0] - vLeft[0];
  const dirY = v0[1] - vLeft[1];
  const dirLen = Math.hypot(dirX, dirY) || 1;
  const ux = dirX / dirLen;
  const uy = dirY / dirLen;
  const extX = v0[0] + 58 * ux;
  const extY = v0[1] + 58 * uy;

  const intLabel = interiorLabel ?? 'α';
  const extLabel = exteriorLabel ?? 'β';

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? `Szabályos ${n}-szög belső és külső szöge`}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <polygon
        points={verts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}
        fill="rgba(79, 70, 229, 0.12)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Egyenlő oldalak jelölése */}
      {verts.map((p, idx) => {
        const q = verts[(idx + 1) % n];
        return <SideTick key={`st-${idx}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} count={1} color={INDIGO} />;
      })}

      {/* Meghosszabbított oldal a külső szöghöz */}
      <line
        x1={v0[0]}
        y1={v0[1]}
        x2={extX}
        y2={extY}
        stroke={SLATE}
        strokeWidth={1.8}
        strokeDasharray="5 3"
      />

      {showInteriorArc && (
        <g>
          <AngleArc
            vx={v0[0]}
            vy={v0[1]}
            ux={vLeft[0] - v0[0]}
            uy={vLeft[1] - v0[1]}
            wx={vNext[0] - v0[0]}
            wy={vNext[1] - v0[1]}
            r={24}
            color={PURPLE}
            fill="rgba(124, 58, 237, 0.16)"
          />
          <text x={v0[0] - 24} y={v0[1] - 18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
            {intLabel}
          </text>
        </g>
      )}

      {showExteriorArc && (
        <g>
          <AngleArc
            vx={v0[0]}
            vy={v0[1]}
            ux={vNext[0] - v0[0]}
            uy={vNext[1] - v0[1]}
            wx={extX - v0[0]}
            wy={extY - v0[1]}
            r={24}
            color={ROSE}
            fill="rgba(225, 29, 72, 0.16)"
          />
          <text x={v0[0] + 34} y={v0[1] - 12} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
            {extLabel}
          </text>
        </g>
      )}

      <text x={W / 2} y={222} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        Belső szög ({intLabel}) + külső szög ({extLabel}) = 180°
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Rugalmas négyszög/sokszög szögszámítási ábra (válaszszivárgás nélkül)
// ─────────────────────────────────────────────────────────────

export interface PolyAngleVertex {
  name?: string;
  x: number;
  y: number;
  label?: string;
  isRightAngle?: boolean;
  isUnknown?: boolean;
  doubleArc?: boolean;
  arcRadius?: number;
  dx?: number;
  dy?: number;
}

export function QuadAnglePuzzleFigure({
  vertices,
  diagonals,
  parallelEdges,
  equalEdges,
  fill = 'rgba(124, 58, 237, 0.10)',
  stroke = SLATE,
  ariaText,
  maxWidth = 370,
}: {
  vertices: PolyAngleVertex[];
  diagonals?: [number, number][];
  parallelEdges?: { a: number; b: number; count?: 1 | 2 }[];
  equalEdges?: { a: number; b: number; count?: 1 | 2 }[];
  fill?: string;
  stroke?: string;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 340;
  const H = 230;
  const n = vertices.length;

  // Belső középpont a szögfeliratokhoz
  const cx = vertices.reduce((s, v) => s + v.x, 0) / n;
  const cy = vertices.reduce((s, v) => s + v.y, 0) / n;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaText ?? 'Sokszög szögeivel'}
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <polygon
        points={vertices.map((v) => `${v.x},${v.y}`).join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {diagonals?.map(([i, j], idx) => {
        const a = vertices[i];
        const b = vertices[j];
        if (!a || !b) return null;
        return (
          <line
            key={`qd-${idx}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={INDIGO}
            strokeWidth={1.6}
            strokeDasharray="5 3"
          />
        );
      })}

      {parallelEdges?.map((pe, idx) => {
        const a = vertices[pe.a];
        const b = vertices[pe.b];
        if (!a || !b) return null;
        return <ParallelArrow key={`pe-${idx}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} count={pe.count ?? 1} color={INDIGO} />;
      })}

      {equalEdges?.map((ee, idx) => {
        const a = vertices[ee.a];
        const b = vertices[ee.b];
        if (!a || !b) return null;
        return <SideTick key={`ee-${idx}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} count={ee.count ?? 1} color={EMERALD} />;
      })}

      {vertices.map((v, idx) => {
        const prev = vertices[(idx - 1 + n) % n];
        const next = vertices[(idx + 1) % n];
        const ux = prev.x - v.x;
        const uy = prev.y - v.y;
        const wx = next.x - v.x;
        const wy = next.y - v.y;

        // Szögfelező irány befelé
        const lenU = Math.hypot(ux, uy) || 1;
        const lenW = Math.hypot(wx, wy) || 1;
        let bx = ux / lenU + wx / lenW;
        let by = uy / lenU + wy / lenW;
        const bLen = Math.hypot(bx, by);
        if (bLen < 0.05) {
          bx = cx - v.x;
          by = cy - v.y;
        }
        const nbLen = Math.hypot(bx, by) || 1;
        const nbx = bx / nbLen;
        const nby = by / nbLen;

        // Csúcsbetű kifelé
        const outLen = Math.hypot(v.x - cx, v.y - cy) || 1;
        const ox = (v.x - cx) / outLen;
        const oy = (v.y - cy) / outLen;

        const arcCol = v.isUnknown ? ROSE : PURPLE;
        const r = v.arcRadius ?? 22;

        return (
          <g key={`qv-${idx}`}>
            {v.isRightAngle ? (
              <RightAngleMark vx={v.x} vy={v.y} ux={ux} uy={uy} wx={wx} wy={wy} r={14} color={SLATE} />
            ) : v.label ? (
              <AngleArc
                vx={v.x}
                vy={v.y}
                ux={ux}
                uy={uy}
                wx={wx}
                wy={wy}
                r={r}
                color={arcCol}
                fill={v.isUnknown ? 'rgba(225, 29, 72, 0.14)' : 'rgba(124, 58, 237, 0.12)'}
                doubleArc={v.doubleArc}
              />
            ) : null}

            {v.label && (
              <text
                x={v.x + nbx * (r + 15) + (v.dx ?? 0)}
                y={v.y + nby * (r + 15) + (v.dy ?? 0) + 4}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={800}
                fill={v.isUnknown ? ROSE : SLATE}
              >
                {v.label}
              </text>
            )}

            {v.name && (
              <text
                x={v.x + ox * 15}
                y={v.y + oy * 15 + 4}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={800}
                fill={SLATE}
              >
                {v.name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Nevezetes négyszögek átlóinak összehasonlítása (6–8. o.)
// ─────────────────────────────────────────────────────────────

export function QuadDiagonalsCompareFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const W = 540;
  const H = 220;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Négy nevezetes négyszög átlóinak összehasonlítása: paralelogramma, téglalap, rombusz és deltoid"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <text x={W / 2} y={22} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        Az átlók találkozása a legfontosabb négyszögekben
      </text>

      {/* 1. Paralelogramma */}
      <g>
        <rect x={10} y={34} width={122} height={174} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
        <text x={71} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill={INDIGO}>Paralelogramma</text>
        <polygon points="26,144 96,144 116,80 46,80" fill="rgba(79,70,229,0.08)" stroke={SLATE} strokeWidth={1.8} />
        <line x1={26} y1={144} x2={116} y2={80} stroke={INDIGO} strokeWidth={1.9} />
        <line x1={96} y1={144} x2={46} y2={80} stroke={ROSE} strokeWidth={1.9} />
        <circle cx={71} cy={112} r={2.8} fill={SLATE} />
        <text x={71} y={170} textAnchor="middle" fontSize={9.6} fontWeight={700} fill={SLATE}>Felezik egymást</text>
        <text x={71} y={185} textAnchor="middle" fontSize={9.2} fill={MUTED}>(nem egyenlők,</text>
        <text x={71} y={198} textAnchor="middle" fontSize={9.2} fill={MUTED}>nem merőlegesek)</text>
      </g>

      {/* 2. Téglalap */}
      <g>
        <rect x={142} y={34} width={122} height={174} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
        <text x={203} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill={PURPLE}>Téglalap</text>
        <polygon points="158,144 248,144 248,80 158,80" fill="rgba(124,58,237,0.08)" stroke={SLATE} strokeWidth={1.8} />
        <line x1={158} y1={144} x2={248} y2={80} stroke={PURPLE} strokeWidth={1.9} />
        <line x1={248} y1={144} x2={158} y2={80} stroke={PURPLE} strokeWidth={1.9} />
        <circle cx={203} cy={112} r={2.8} fill={SLATE} />
        <RightAngleMark vx={158} vy={144} ux={1} uy={0} wx={0} wy={-1} r={10} color={MUTED} />
        <text x={203} y={170} textAnchor="middle" fontSize={9.6} fontWeight={700} fill={PURPLE}>Egyenlő hosszúak</text>
        <text x={203} y={185} textAnchor="middle" fontSize={9.2} fill={SLATE}>és felezik egymást</text>
        <text x={203} y={198} textAnchor="middle" fontSize={9.2} fill={MUTED}>(nem merőlegesek)</text>
      </g>

      {/* 3. Rombusz */}
      <g>
        <rect x={274} y={34} width={122} height={174} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
        <text x={335} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>Rombusz</text>
        <polygon points="335,70 382,112 335,154 288,112" fill="rgba(225,29,72,0.08)" stroke={SLATE} strokeWidth={1.8} />
        <line x1={335} y1={70} x2={335} y2={154} stroke={ROSE} strokeWidth={1.9} />
        <line x1={288} y1={112} x2={382} y2={112} stroke={INDIGO} strokeWidth={1.9} />
        <RightAngleMark vx={335} vy={112} ux={1} uy={0} wx={0} wy={-1} r={11} color={ROSE} />
        <text x={335} y={170} textAnchor="middle" fontSize={9.6} fontWeight={700} fill={ROSE}>Merőlegesen</text>
        <text x={335} y={185} textAnchor="middle" fontSize={9.2} fill={SLATE}>felezik egymást</text>
        <text x={335} y={198} textAnchor="middle" fontSize={9.2} fill={MUTED}>(nem egyenlők)</text>
      </g>

      {/* 4. Deltoid */}
      <g>
        <rect x={406} y={34} width={124} height={174} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
        <text x={468} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill={EMERALD}>Deltoid</text>
        <polygon points="468,68 508,100 468,154 428,100" fill="rgba(5,150,105,0.08)" stroke={SLATE} strokeWidth={1.8} />
        <line x1={468} y1={68} x2={468} y2={154} stroke={EMERALD} strokeWidth={1.9} />
        <line x1={428} y1={100} x2={508} y2={100} stroke={AMBER} strokeWidth={1.9} />
        <RightAngleMark vx={468} vy={100} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
        <text x={468} y={170} textAnchor="middle" fontSize={9.6} fontWeight={700} fill={EMERALD}>Merőlegesek,</text>
        <text x={468} y={185} textAnchor="middle" fontSize={9.2} fill={SLATE}>csak az egyik felezi</text>
        <text x={468} y={198} textAnchor="middle" fontSize={9.2} fill={MUTED}>a másikat</text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Húrnégyszög és érintőnégyszög (8. osztály)
// ─────────────────────────────────────────────────────────────

export function CyclicTangentialQuadFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const W = 500;
  const H = 225;

  // Bal panel: Húrnégyszög (középpont 122, 118, r = 64)
  const cx1 = 122;
  const cy1 = 118;
  const r1 = 64;
  const pt1 = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return [cx1 + r1 * Math.cos(rad), cy1 + r1 * Math.sin(rad)] as const;
  };
  const [A1x, A1y] = pt1(142);
  const [B1x, B1y] = pt1(32);
  const [C1x, C1y] = pt1(-52);
  const [D1x, D1y] = pt1(-132);

  // Jobb panel: Érintőnégyszög (beírt kör középpont 375, 118, r = 46)
  // 4 érintőnégyszög-csúcs (körüli négyszög érintve a kört)
  const cx2 = 375;
  const cy2 = 118;
  const r2 = 46;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Húrnégyszög (szemközti szögei összege 180 fok) és érintőnégyszög (szemközti oldalainak összege egyenlő)"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Bal panel: Húrnégyszög */}
      <g>
        <text x={122} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
          Húrnégyszög (köré írható kör)
        </text>
        <circle cx={cx1} cy={cy1} r={r1} fill="none" stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 3" />
        <polygon
          points={`${A1x},${A1y} ${B1x},${B1y} ${C1x},${C1y} ${D1x},${D1y}`}
          fill="rgba(79,70,229,0.09)"
          stroke={SLATE}
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
        {/* α (A) és γ (C) szemközti szögek */}
        <AngleArc vx={A1x} vy={A1y} ux={B1x - A1x} uy={B1y - A1y} wx={D1x - A1x} wy={D1y - A1y} r={19} color={ROSE} fill="rgba(225,29,72,0.18)" />
        <text x={A1x + 25} y={A1y - 10} fontSize={12} fontWeight={800} fill={ROSE}>α</text>

        <AngleArc vx={C1x} vy={C1y} ux={D1x - C1x} uy={D1y - C1y} wx={B1x - C1x} wy={B1y - C1y} r={19} color={ROSE} fill="rgba(225,29,72,0.18)" />
        <text x={C1x - 24} y={C1y + 24} fontSize={12} fontWeight={800} fill={ROSE}>γ</text>

        <text x={A1x - 12} y={A1y + 12} fontSize={11.5} fontWeight={800} fill={SLATE}>A</text>
        <text x={B1x + 7} y={B1y + 12} fontSize={11.5} fontWeight={800} fill={SLATE}>B</text>
        <text x={C1x + 6} y={C1y - 6} fontSize={11.5} fontWeight={800} fill={SLATE}>C</text>
        <text x={D1x - 14} y={D1y - 6} fontSize={11.5} fontWeight={800} fill={SLATE}>D</text>

        <text x={122} y={205} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
          α + γ = 180°   és   β + δ = 180°
        </text>
      </g>

      <line x1={250} y1={20} x2={250} y2={210} stroke={GRID} strokeWidth={1.3} />

      {/* Jobb panel: Érintőnégyszög */}
      <g>
        <text x={375} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
          Érintőnégyszög (beírható kör)
        </text>
        <circle cx={cx2} cy={cy2} r={r2} fill="rgba(5,150,105,0.08)" stroke={EMERALD} strokeWidth={1.8} />
        {/* Trapéz-szerű érintőnégyszög a kör körül: alul y=164, felül y=72, bal és jobb szár érintő */}
        <polygon
          points="302,164 448,164 421,72 329,72"
          fill="none"
          stroke={SLATE}
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
        {/* a (alsó) és c (felső) kiemelve */}
        <line x1={302} y1={164} x2={448} y2={164} stroke={INDIGO} strokeWidth={2.6} />
        <line x1={329} y1={72} x2={421} y2={72} stroke={INDIGO} strokeWidth={2.6} />
        {/* b (jobb) és d (bal) kiemelve */}
        <line x1={448} y1={164} x2={421} y2={72} stroke={EMERALD} strokeWidth={2.6} />
        <line x1={302} y1={164} x2={329} y2={72} stroke={EMERALD} strokeWidth={2.6} />

        <text x={375} y={179} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>a</text>
        <text x={375} y={64} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>c</text>
        <text x={445} y={118} fontSize={12} fontWeight={800} fill={EMERALD}>b</text>
        <text x={303} y={118} textAnchor="end" fontSize={12} fontWeight={800} fill={EMERALD}>d</text>

        <text x={375} y={205} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>
          a + c = b + d
        </text>
      </g>
    </svg>
  );
}
