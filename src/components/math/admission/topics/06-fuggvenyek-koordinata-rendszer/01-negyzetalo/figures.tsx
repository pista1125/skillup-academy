import { useId } from 'react';

/** 6.1 Tájékozódás négyzethálón, helymeghatározás – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#cbd5e1';
const LIGHT_GRID = '#e2e8f0';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

const TONE_PALETTE = {
  indigo: { fill: '#e0e7ff', stroke: INDIGO, text: '#312e81' },
  purple: { fill: '#ede9fe', stroke: PURPLE, text: '#4c1d95' },
  emerald: { fill: '#d1fae5', stroke: EMERALD, text: '#065f46' },
  amber: { fill: '#fef3c7', stroke: AMBER, text: '#92400e' },
  rose: { fill: '#ffe4e6', stroke: ROSE, text: '#9f1239' },
  slate: { fill: '#f1f5f9', stroke: SLATE, text: SLATE },
} as const;

type Tone = keyof typeof TONE_PALETTE;

// ─────────────────────────────────────────────────────────────
// 1. Sakktábla / oszlop–sor négyzetháló (mezőcímzés és útvonal)
// ─────────────────────────────────────────────────────────────

export function ChessGridFigure({
  colLabels,
  rowLabels,
  bottomUp = true,
  checkerboard = true,
  cells = [],
  blocked = [],
  path = [],
  colHeader,
  rowHeader,
  title,
  footer,
  ariaLabel = 'Négyzethálós helymeghatározási ábra',
  maxWidth = 440,
}: {
  colLabels: string[];
  rowLabels: string[];
  bottomUp?: boolean;
  checkerboard?: boolean;
  cells?: {
    col: number;
    row: number;
    label?: string;
    tone?: Tone;
    isQuestion?: boolean;
  }[];
  blocked?: { col: number; row: number }[];
  path?: { col: number; row: number }[];
  colHeader?: string;
  rowHeader?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrId = `cg-arr-${uid}`;

  const cols = colLabels.length;
  const rows = rowLabels.length;
  const cell = Math.min(44, Math.floor(270 / Math.max(cols, rows)));
  const leftPad = rowHeader ? 54 : 38;
  const topPad = title ? 32 : 16;
  const bottomPad = (colHeader ? 42 : 28) + (footer ? 24 : 0);
  const rightPad = 20;

  const gridW = cols * cell;
  const gridH = rows * cell;
  const minW = Math.max(
    leftPad + gridW + rightPad,
    title ? Math.ceil(title.length * 6.8 + 32) : 0,
    footer ? Math.ceil(footer.length * 6.3 + 32) : 0,
  );
  const W = minW;
  const ox = Math.max(leftPad, Math.floor((W - gridW) / 2) + 8);
  const oy = topPad;
  const H = oy + gridH + bottomPad;

  const visualRow = (rowIdx: number) => (bottomUp ? rows - 1 - rowIdx : rowIdx);
  const cellX = (colIdx: number) => ox + colIdx * cell;
  const cellY = (rowIdx: number) => oy + visualRow(rowIdx) * cell;

  const cellMap = new Map<string, (typeof cells)[number]>();
  for (const c of cells) cellMap.set(`${c.col},${c.row}`, c);
  const blockedSet = new Set(blocked.map((b) => `${b.col},${b.row}`));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arrId} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={ROSE} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rácsmezők */}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const key = `${c},${r}`;
          const item = cellMap.get(key);
          const isBlocked = blockedSet.has(key);
          const isAlt = checkerboard && (c + r) % 2 === 1;
          const x = cellX(c);
          const y = cellY(r);
          const pal = item?.tone ? TONE_PALETTE[item.tone] : TONE_PALETTE.indigo;
          const fill = isBlocked
            ? '#cbd5e1'
            : item
              ? item.isQuestion
                ? TONE_PALETTE.amber.fill
                : pal.fill
              : isAlt
                ? '#f1f5f9'
                : '#ffffff';
          const stroke = item ? (item.isQuestion ? AMBER : pal.stroke) : GRID;

          return (
            <g key={key}>
              <rect
                x={x}
                y={y}
                width={cell}
                height={cell}
                fill={fill}
                stroke={stroke}
                strokeWidth={item ? 1.8 : 1}
              />
              {isBlocked && (
                <g stroke={SLATE} strokeWidth={2} strokeLinecap="round" opacity={0.7}>
                  <line x1={x + 9} y1={y + 9} x2={x + cell - 9} y2={y + cell - 9} />
                  <line x1={x + cell - 9} y1={y + 9} x2={x + 9} y2={y + cell - 9} />
                </g>
              )}
              {item && (
                <text
                  x={x + cell / 2}
                  y={y + cell / 2 + 5}
                  textAnchor="middle"
                  fontSize={item.isQuestion ? 16 : 13}
                  fontWeight={800}
                  fill={item.isQuestion ? TONE_PALETTE.amber.text : pal.text}
                >
                  {item.isQuestion ? '?' : item.label ?? ''}
                </text>
              )}
            </g>
          );
        }),
      )}

      {/* Külső keret */}
      <rect x={ox} y={oy} width={gridW} height={gridH} fill="none" stroke={SLATE} strokeWidth={1.8} />

      {/* Oszlopfeliratok alul */}
      {colLabels.map((lbl, c) => (
        <text
          key={`col-${c}-${lbl}`}
          x={cellX(c) + cell / 2}
          y={oy + gridH + 17}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={800}
          fill={INDIGO}
        >
          {lbl}
        </text>
      ))}

      {/* Sorfeliratok bal oldalon */}
      {rowLabels.map((lbl, r) => (
        <text
          key={`row-${r}-${lbl}`}
          x={ox - 10}
          y={cellY(r) + cell / 2 + 4.5}
          textAnchor="end"
          fontSize={12.5}
          fontWeight={800}
          fill={PURPLE}
        >
          {lbl}
        </text>
      ))}

      {colHeader && (
        <text x={ox + gridW / 2} y={oy + gridH + 34} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
          {colHeader}
        </text>
      )}
      {rowHeader && (
        <text
          x={Math.max(12, ox - 34)}
          y={oy + gridH / 2}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={MUTED}
          transform={`rotate(-90 ${Math.max(12, ox - 34)} ${oy + gridH / 2})`}
        >
          {rowHeader}
        </text>
      )}

      {/* Útvonal nyilakkal a cellák középpontjai között */}
      {path.length >= 2 &&
        path.slice(0, -1).map((p, idx) => {
          const nxt = path[idx + 1];
          const x1 = cellX(p.col) + cell / 2;
          const y1 = cellY(p.row) + cell / 2;
          const x2 = cellX(nxt.col) + cell / 2;
          const y2 = cellY(nxt.row) + cell / 2;
          const dx = x2 - x1;
          const dy = y2 - y1;
          const len = Math.hypot(dx, dy) || 1;
          const trim = 10;
          const sx = x1 + (dx / len) * trim;
          const sy = y1 + (dy / len) * trim;
          const ex = x2 - (dx / len) * trim;
          const ey = y2 - (dy / len) * trim;
          return (
            <line
              key={`p-${idx}`}
              x1={sx}
              y1={sy}
              x2={ex}
              y2={ey}
              stroke={ROSE}
              strokeWidth={2.3}
              markerEnd={`url(#${arrId})`}
            />
          );
        })}

      {footer && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Rácspont-útvonal ábra (lépéssorozatok, akadályok, iránytű)
// ─────────────────────────────────────────────────────────────

export function GridPathFigure({
  cols,
  rows,
  colLabels,
  rowLabels,
  start,
  end,
  markers = [],
  paths = [],
  blockedNodes = [],
  compass = false,
  title,
  footer,
  ariaLabel = 'Útvonal a négyzethálón',
  maxWidth = 450,
}: {
  cols: number;
  rows: number;
  colLabels?: string[];
  rowLabels?: string[];
  start?: { c: number; r: number; label?: string };
  end?: { c: number; r: number; label?: string; isQuestion?: boolean };
  markers?: { c: number; r: number; label: string; tone?: Tone }[];
  paths?: {
    nodes: [number, number][];
    tone?: Tone;
    dashed?: boolean;
    showArrows?: boolean;
    label?: string;
  }[];
  blockedNodes?: [number, number][];
  compass?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const step = Math.min(44, Math.floor(280 / Math.max(cols, rows)));
  const gridW = cols * step;
  const gridH = rows * step;
  const compassW = compass ? 64 : 0;
  const leftBase = rowLabels ? 36 : 24;
  const topPad = title ? 32 : 18;
  const bottomPad = (colLabels ? 28 : 18) + (footer ? 24 : 0);

  const minW = Math.max(
    leftBase + gridW + compassW + 26,
    title ? Math.ceil(title.length * 6.8 + 32) : 0,
    footer ? Math.ceil(footer.length * 6.3 + 32) : 0,
  );
  const W = minW;
  const ox = Math.max(leftBase, Math.floor((W - gridW - compassW) / 2) + 8);
  const oy = topPad;
  const H = oy + gridH + bottomPad;

  const X = (c: number) => ox + c * step;
  const Y = (r: number) => oy + (rows - r) * step;

  const markerColors: Tone[] = ['indigo', 'emerald', 'rose', 'purple', 'amber', 'slate'];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        {markerColors.map((tone) => (
          <marker
            key={tone}
            id={`gp-arr-${tone}-${uid}`}
            markerWidth="7"
            markerHeight="7"
            refX="5.5"
            refY="3.5"
            orient="auto"
          >
            <path d="M0,0 L7,3.5 L0,7 z" fill={TONE_PALETTE[tone].stroke} />
          </marker>
        ))}
      </defs>

      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rácsvonalak */}
      {Array.from({ length: cols + 1 }, (_, c) => (
        <line key={`vc-${c}`} x1={X(c)} y1={oy} x2={X(c)} y2={oy + gridH} stroke={LIGHT_GRID} strokeWidth={1.3} />
      ))}
      {Array.from({ length: rows + 1 }, (_, r) => (
        <line key={`hr-${r}`} x1={ox} y1={Y(r)} x2={ox + gridW} y2={Y(r)} stroke={LIGHT_GRID} strokeWidth={1.3} />
      ))}
      <rect x={ox} y={oy} width={gridW} height={gridH} fill="none" stroke={GRID} strokeWidth={1.6} />

      {/* Tengelyfeliratok */}
      {colLabels &&
        colLabels.map((lbl, c) => (
          <text
            key={`cl-${c}`}
            x={X(c)}
            y={oy + gridH + 17}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill={MUTED}
          >
            {lbl}
          </text>
        ))}
      {rowLabels &&
        rowLabels.map((lbl, r) => (
          <text
            key={`rl-${r}`}
            x={ox - 10}
            y={Y(r) + 4}
            textAnchor="end"
            fontSize={11}
            fontWeight={700}
            fill={MUTED}
          >
            {lbl}
          </text>
        ))}

      {/* Útvonalak */}
      {paths.map((p, pi) => {
        const tone: Tone = p.tone ?? 'indigo';
        const color = TONE_PALETTE[tone].stroke;
        return (
          <g key={`path-${pi}`}>
            {p.nodes.slice(0, -1).map((node, ni) => {
              const nxt = p.nodes[ni + 1];
              const x1 = X(node[0]);
              const y1 = Y(node[1]);
              const x2 = X(nxt[0]);
              const y2 = Y(nxt[1]);
              const dx = x2 - x1;
              const dy = y2 - y1;
              const len = Math.hypot(dx, dy) || 1;
              const ex = p.showArrows ? x2 - (dx / len) * 6 : x2;
              const ey = p.showArrows ? y2 - (dy / len) * 6 : y2;
              return (
                <line
                  key={`seg-${ni}`}
                  x1={x1}
                  y1={y1}
                  x2={ex}
                  y2={ey}
                  stroke={color}
                  strokeWidth={p.dashed ? 2.2 : 2.8}
                  strokeDasharray={p.dashed ? '6 4' : undefined}
                  strokeLinecap="round"
                  markerEnd={p.showArrows ? `url(#gp-arr-${tone}-${uid})` : undefined}
                />
              );
            })}
          </g>
        );
      })}

      {/* Akadályozott csomópontok */}
      {blockedNodes.map(([c, r], idx) => (
        <g key={`blk-${idx}`}>
          <circle cx={X(c)} cy={Y(r)} r={10} fill="#ffe4e6" stroke={ROSE} strokeWidth={1.8} />
          <line x1={X(c) - 4.5} y1={Y(r) - 4.5} x2={X(c) + 4.5} y2={Y(r) + 4.5} stroke={ROSE} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={X(c) + 4.5} y1={Y(r) - 4.5} x2={X(c) - 4.5} y2={Y(r) + 4.5} stroke={ROSE} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      ))}

      {/* Köztes pontok */}
      {markers.map((m, idx) => {
        const pal = TONE_PALETTE[m.tone ?? 'purple'];
        return (
          <g key={`mk-${idx}`}>
            <circle cx={X(m.c)} cy={Y(m.r)} r={5.5} fill={pal.stroke} stroke="#ffffff" strokeWidth={1.5} />
            <text x={X(m.c) + 8} y={Y(m.r) - 7} fontSize={11.5} fontWeight={800} fill={pal.text}>
              {m.label}
            </text>
          </g>
        );
      })}

      {/* Start pont */}
      {start && (
        <g>
          <circle cx={X(start.c)} cy={Y(start.r)} r={10} fill={TONE_PALETTE.emerald.fill} stroke={EMERALD} strokeWidth={2} />
          <text x={X(start.c)} y={Y(start.r) + 4} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TONE_PALETTE.emerald.text}>
            {start.label ?? 'S'}
          </text>
        </g>
      )}

      {/* Cél pont */}
      {end && (
        <g>
          <circle
            cx={X(end.c)}
            cy={Y(end.r)}
            r={10}
            fill={end.isQuestion ? TONE_PALETTE.amber.fill : TONE_PALETTE.rose.fill}
            stroke={end.isQuestion ? AMBER : ROSE}
            strokeWidth={2}
          />
          <text
            x={X(end.c)}
            y={Y(end.r) + 4}
            textAnchor="middle"
            fontSize={end.isQuestion ? 13 : 11.5}
            fontWeight={800}
            fill={end.isQuestion ? TONE_PALETTE.amber.text : TONE_PALETTE.rose.text}
          >
            {end.isQuestion ? '?' : end.label ?? 'C'}
          </text>
        </g>
      )}

      {/* Iránytű jobb szélen */}
      {compass && (
        <g transform={`translate(${ox + gridW + 34}, ${oy + 38})`}>
          <circle cx={0} cy={0} r={22} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
          <line x1={0} y1={14} x2={0} y2={-14} stroke={SLATE} strokeWidth={1.5} />
          <line x1={-14} y1={0} x2={14} y2={0} stroke={SLATE} strokeWidth={1.5} />
          <polygon points="0,-16 -3.5,-9 3.5,-9" fill={ROSE} />
          <text x={0} y={-25} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={ROSE}>
            É
          </text>
          <text x={0} y={33} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
            D
          </text>
          <text x={27} y={3.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
            K
          </text>
          <text x={-27} y={3.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
            Ny
          </text>
        </g>
      )}

      {footer && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Legrövidebb utak számlálása rácson (Pascal-rács, 8. oszt.)
// ─────────────────────────────────────────────────────────────

export function ShortestPathsGridFigure({
  cols,
  rows,
  start = [0, 0],
  end,
  startLabel = 'S',
  endLabel = 'C',
  blockedNodes = [],
  counts = {},
  hideCounts = false,
  showDirectionHint = true,
  title,
  footer,
  ariaLabel = 'Rácsos útszámláló ábra',
  maxWidth = 440,
}: {
  cols: number;
  rows: number;
  start?: [number, number];
  end?: [number, number];
  startLabel?: string;
  endLabel?: string;
  blockedNodes?: [number, number][];
  counts?: Record<string, number | string>;
  hideCounts?: boolean;
  showDirectionHint?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrId = `sp-arr-${uid}`;
  const target = end ?? [cols, rows];
  const step = Math.min(54, Math.floor(290 / Math.max(cols, rows)));
  const gridW = cols * step;
  const gridH = rows * step;
  const topPad = title ? 34 : 20;
  const bottomPad = (showDirectionHint ? 34 : 20) + (footer ? 22 : 0);
  const minW = Math.max(
    gridW + 64,
    title ? Math.ceil(title.length * 6.8 + 32) : 0,
    footer ? Math.ceil(footer.length * 6.3 + 32) : 0,
  );
  const W = minW;
  const ox = Math.floor((W - gridW) / 2);
  const oy = topPad;
  const H = oy + gridH + bottomPad;

  const X = (c: number) => ox + c * step;
  const Y = (r: number) => oy + (rows - r) * step;

  const blockedSet = new Set(blockedNodes.map(([c, r]) => `${c},${r}`));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arrId} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 z" fill={INDIGO} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rácsvonalak */}
      {Array.from({ length: cols + 1 }, (_, c) => (
        <line key={`svc-${c}`} x1={X(c)} y1={oy} x2={X(c)} y2={oy + gridH} stroke={GRID} strokeWidth={1.6} />
      ))}
      {Array.from({ length: rows + 1 }, (_, r) => (
        <line key={`shr-${r}`} x1={ox} y1={Y(r)} x2={ox + gridW} y2={Y(r)} stroke={GRID} strokeWidth={1.6} />
      ))}

      {/* Csomópontok */}
      {Array.from({ length: rows + 1 }, (_, r) =>
        Array.from({ length: cols + 1 }, (_, c) => {
          const key = `${c},${r}`;
          const isStart = c === start[0] && r === start[1];
          const isEnd = c === target[0] && r === target[1];
          const isBlocked = blockedSet.has(key);
          const countVal = !hideCounts ? counts[key] : undefined;
          const isQuestion = countVal === '?';

          if (isBlocked) {
            return (
              <g key={key}>
                <circle cx={X(c)} cy={Y(r)} r={12} fill={TONE_PALETTE.rose.fill} stroke={ROSE} strokeWidth={1.8} />
                <line x1={X(c) - 5} y1={Y(r) - 5} x2={X(c) + 5} y2={Y(r) + 5} stroke={ROSE} strokeWidth={2.2} strokeLinecap="round" />
                <line x1={X(c) + 5} y1={Y(r) - 5} x2={X(c) - 5} y2={Y(r) + 5} stroke={ROSE} strokeWidth={2.2} strokeLinecap="round" />
              </g>
            );
          }

          if (isStart) {
            return (
              <g key={key}>
                <circle cx={X(c)} cy={Y(r)} r={13} fill={TONE_PALETTE.emerald.fill} stroke={EMERALD} strokeWidth={2} />
                <text x={X(c)} y={Y(r) + 4.5} textAnchor="middle" fontSize={12} fontWeight={800} fill={TONE_PALETTE.emerald.text}>
                  {countVal !== undefined ? countVal : startLabel}
                </text>
              </g>
            );
          }

          if (isEnd) {
            return (
              <g key={key}>
                <circle
                  cx={X(c)}
                  cy={Y(r)}
                  r={14}
                  fill={isQuestion ? TONE_PALETTE.amber.fill : TONE_PALETTE.purple.fill}
                  stroke={isQuestion ? AMBER : PURPLE}
                  strokeWidth={2}
                />
                <text
                  x={X(c)}
                  y={Y(r) + 4.5}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={800}
                  fill={isQuestion ? TONE_PALETTE.amber.text : TONE_PALETTE.purple.text}
                >
                  {countVal !== undefined ? countVal : endLabel}
                </text>
              </g>
            );
          }

          if (countVal !== undefined) {
            return (
              <g key={key}>
                <circle
                  cx={X(c)}
                  cy={Y(r)}
                  r={12}
                  fill={isQuestion ? TONE_PALETTE.amber.fill : '#ffffff'}
                  stroke={isQuestion ? AMBER : INDIGO}
                  strokeWidth={1.6}
                />
                <text
                  x={X(c)}
                  y={Y(r) + 4}
                  textAnchor="middle"
                  fontSize={11.5}
                  fontWeight={800}
                  fill={isQuestion ? TONE_PALETTE.amber.text : TONE_PALETTE.indigo.text}
                >
                  {countVal}
                </text>
              </g>
            );
          }

          return <circle key={key} cx={X(c)} cy={Y(r)} r={4} fill={SLATE} />;
        }),
      )}

      {/* Iránysegédlet */}
      {showDirectionHint && (
        <g transform={`translate(${ox}, ${oy + gridH + 22})`}>
          <line x1={0} y1={0} x2={22} y2={0} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrId})`} />
          <text x={28} y={4} fontSize={11} fontWeight={700} fill={SLATE}>
            csak jobbra
          </text>
          <line x1={115} y1={6} x2={115} y2={-12} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrId})`} />
          <text x={125} y={4} fontSize={11} fontWeight={700} fill={SLATE}>
            vagy fel
          </text>
        </g>
      )}

      {footer && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Iránytű és elmozdulás-összevonás ábra
// ─────────────────────────────────────────────────────────────

export function CompassDisplacementFigure({
  mode = 'compass',
  fromDir = 'É',
  turnText = '90° jobbra fordulás',
  toDir = 'K',
  hideTarget = false,
  steps = [],
  netSummary = '',
  hideNet = false,
  title,
  ariaLabel = 'Irányok és elmozdulások ábra',
  maxWidth = 440,
}: {
  mode?: 'compass' | 'displacement';
  fromDir?: 'É' | 'K' | 'D' | 'Ny';
  turnText?: string;
  toDir?: 'É' | 'K' | 'D' | 'Ny';
  hideTarget?: boolean;
  steps?: { label: string; tone?: Tone }[];
  netSummary?: string;
  hideNet?: boolean;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrId = `cd-arr-${uid}`;

  if (mode === 'displacement') {
    const W = 440;
    const H = 160;
    const n = Math.max(1, steps.length);
    const gap = 10;
    const boxW = Math.min(96, (W - 32 - (n - 1) * gap) / n);
    const totalW = n * boxW + (n - 1) * gap;
    const sx = (W - totalW) / 2;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        {title && (
          <text x={W / 2} y={22} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
            {title}
          </text>
        )}
        {steps.map((s, i) => {
          const pal = TONE_PALETTE[s.tone ?? 'indigo'];
          const x = sx + i * (boxW + gap);
          return (
            <g key={`st-${i}`}>
              <rect x={x} y={42} width={boxW} height={38} rx={8} fill={pal.fill} stroke={pal.stroke} strokeWidth={1.6} />
              <text x={x + boxW / 2} y={65} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={pal.text}>
                {s.label}
              </text>
            </g>
          );
        })}

        <line x1={W / 2} y1={84} x2={W / 2} y2={104} stroke={SLATE} strokeWidth={1.8} strokeDasharray="3 3" />
        <rect
          x={56}
          y={108}
          width={W - 112}
          height={36}
          rx={9}
          fill={hideNet ? TONE_PALETTE.amber.fill : TONE_PALETTE.emerald.fill}
          stroke={hideNet ? AMBER : EMERALD}
          strokeWidth={1.8}
        />
        <text
          x={W / 2}
          y={131}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={800}
          fill={hideNet ? TONE_PALETTE.amber.text : TONE_PALETTE.emerald.text}
        >
          {hideNet ? 'Eredő elmozdulás: ?' : netSummary}
        </text>
      </svg>
    );
  }

  const W = 420;
  const H = 186;
  const cx = 104;
  const cy = 98;
  const dirCoords: Record<'É' | 'K' | 'D' | 'Ny', [number, number]> = {
    É: [cx, cy - 52],
    K: [cx + 52, cy],
    D: [cx, cy + 52],
    Ny: [cx - 52, cy],
  };

  const [fx, fy] = dirCoords[fromDir];
  const [tx, ty] = dirCoords[toDir];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arrId} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={INDIGO} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Iránytű kör */}
      <circle cx={cx} cy={cy} r={66} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />
      <line x1={cx} y1={cy - 44} x2={cx} y2={cy + 44} stroke={LIGHT_GRID} strokeWidth={2} />
      <line x1={cx - 44} y1={cy} x2={cx + 44} y2={cy} stroke={LIGHT_GRID} strokeWidth={2} />

      {/* Kezdő irány nyíl */}
      <line x1={cx} y1={cy} x2={fx * 0.68 + cx * 0.32} y2={fy * 0.68 + cy * 0.32} stroke={INDIGO} strokeWidth={3} markerEnd={`url(#${arrId})`} />

      {(['É', 'K', 'D', 'Ny'] as const).map((d) => {
        const [dx, dy] = dirCoords[d];
        const isFrom = d === fromDir;
        const isTo = !hideTarget && d === toDir;
        return (
          <g key={d}>
            <circle
              cx={dx}
              cy={dy}
              r={13}
              fill={isFrom ? TONE_PALETTE.indigo.fill : isTo ? TONE_PALETTE.emerald.fill : '#ffffff'}
              stroke={isFrom ? INDIGO : isTo ? EMERALD : GRID}
              strokeWidth={1.6}
            />
            <text
              x={dx}
              y={dy + 4}
              textAnchor="middle"
              fontSize={12}
              fontWeight={800}
              fill={isFrom ? TONE_PALETTE.indigo.text : isTo ? TONE_PALETTE.emerald.text : SLATE}
            >
              {d}
            </text>
          </g>
        );
      })}

      {/* Jobb oldali magyarázó kártya */}
      <rect x={208} y={42} width={192} height={112} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={304} y={66} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
        Kiinduló irány: {fromDir}
      </text>
      <text x={304} y={94} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {turnText}
      </text>
      <rect
        x={228}
        y={110}
        width={152}
        height={30}
        rx={7}
        fill={hideTarget ? TONE_PALETTE.amber.fill : TONE_PALETTE.emerald.fill}
        stroke={hideTarget ? AMBER : EMERALD}
        strokeWidth={1.5}
      />
      <text
        x={304}
        y={130}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={800}
        fill={hideTarget ? TONE_PALETTE.amber.text : TONE_PALETTE.emerald.text}
      >
        {hideTarget ? 'Új irány: ?' : `Új irány: ${toDir}`}
      </text>
      {!hideTarget && (
        <circle cx={tx} cy={ty} r={15} fill="none" stroke={EMERALD} strokeWidth={1.6} strokeDasharray="3 2" />
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Alakzatok és tengelyes szimmetria négyzethálón (6., 8. o.)
// ─────────────────────────────────────────────────────────────

export function GridShapeSymmetryFigure({
  cols = 6,
  rows = 5,
  polygon = [],
  mirrorPolygon = [],
  mirrorAxis,
  points = [],
  title,
  footer,
  ariaLabel = 'Alakzat és szimmetria négyzethálón',
  maxWidth = 440,
}: {
  cols?: number;
  rows?: number;
  polygon?: [number, number][];
  mirrorPolygon?: [number, number][];
  /** Függőleges ('v') vagy vízszintes ('h') tükörtengely egy rácsvonalon */
  mirrorAxis?: { orientation: 'v' | 'h'; pos: number; label?: string };
  points?: { c: number; r: number; label: string; tone?: Tone; isQuestion?: boolean; dx?: number; dy?: number }[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const step = Math.min(44, Math.floor(280 / Math.max(cols, rows)));
  const gridW = cols * step;
  const gridH = rows * step;
  const leftBase = 34;
  const topPad = title ? 32 : 18;
  const bottomPad = 26 + (footer ? 22 : 0);

  const W = Math.max(
    leftBase + gridW + 30,
    title ? Math.ceil(title.length * 6.8 + 32) : 0,
    footer ? Math.ceil(footer.length * 6.3 + 32) : 0,
  );
  const ox = Math.max(leftBase, Math.floor((W - gridW) / 2) + 6);
  const oy = topPad;
  const H = oy + gridH + bottomPad;

  const X = (c: number) => ox + c * step;
  const Y = (r: number) => oy + (rows - r) * step;

  const polyStr = (pts: [number, number][]) => pts.map(([c, r]) => `${X(c)},${Y(r)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rácsvonalak */}
      {Array.from({ length: cols + 1 }, (_, c) => (
        <g key={`sc-${c}`}>
          <line x1={X(c)} y1={oy} x2={X(c)} y2={oy + gridH} stroke={LIGHT_GRID} strokeWidth={1.3} />
          <text x={X(c)} y={oy + gridH + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
            {c}
          </text>
        </g>
      ))}
      {Array.from({ length: rows + 1 }, (_, r) => (
        <g key={`sr-${r}`}>
          <line x1={ox} y1={Y(r)} x2={ox + gridW} y2={Y(r)} stroke={LIGHT_GRID} strokeWidth={1.3} />
          <text x={ox - 10} y={Y(r) + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={MUTED}>
            {r}
          </text>
        </g>
      ))}
      <rect x={ox} y={oy} width={gridW} height={gridH} fill="none" stroke={GRID} strokeWidth={1.6} />

      {/* Eredeti sokszög */}
      {polygon.length >= 3 && (
        <polygon
          points={polyStr(polygon)}
          fill={TONE_PALETTE.indigo.fill}
          fillOpacity={0.55}
          stroke={INDIGO}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      )}

      {/* Tükörkép sokszög */}
      {mirrorPolygon.length >= 3 && (
        <polygon
          points={polyStr(mirrorPolygon)}
          fill={TONE_PALETTE.emerald.fill}
          fillOpacity={0.55}
          stroke={EMERALD}
          strokeWidth={2.2}
          strokeDasharray="5 3"
          strokeLinejoin="round"
        />
      )}

      {/* Tükörtengely */}
      {mirrorAxis &&
        (mirrorAxis.orientation === 'v' ? (
          <g>
            <line
              x1={X(mirrorAxis.pos)}
              y1={oy - 8}
              x2={X(mirrorAxis.pos)}
              y2={oy + gridH + 4}
              stroke={ROSE}
              strokeWidth={2.4}
              strokeDasharray="6 4"
            />
            {mirrorAxis.label && (
              <text
                x={X(mirrorAxis.pos) + 6}
                y={oy + 12}
                fontSize={11}
                fontWeight={800}
                fill={ROSE}
                stroke="#ffffff"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {mirrorAxis.label}
              </text>
            )}
          </g>
        ) : (
          <g>
            <line
              x1={ox - 6}
              y1={Y(mirrorAxis.pos)}
              x2={ox + gridW + 8}
              y2={Y(mirrorAxis.pos)}
              stroke={ROSE}
              strokeWidth={2.4}
              strokeDasharray="6 4"
            />
            {mirrorAxis.label && (
              <text
                x={ox + gridW - 4}
                y={Y(mirrorAxis.pos) - 6}
                textAnchor="end"
                fontSize={11}
                fontWeight={800}
                fill={ROSE}
                stroke="#ffffff"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {mirrorAxis.label}
              </text>
            )}
          </g>
        ))}

      {/* Kiemelt csúcsok */}
      {points.map((pt, i) => {
        const pal = pt.isQuestion ? TONE_PALETTE.amber : TONE_PALETTE[pt.tone ?? 'indigo'];
        const px = X(pt.c);
        const py = Y(pt.r);
        return (
          <g key={`gp-${i}`}>
            <circle cx={px} cy={py} r={pt.isQuestion ? 7 : 5} fill={pal.stroke} stroke="#ffffff" strokeWidth={1.6} />
            <text
              x={px + (pt.dx ?? 8)}
              y={py + (pt.dy ?? -8)}
              fontSize={11.5}
              fontWeight={800}
              fill={pal.text}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {pt.label}
            </text>
          </g>
        );
      })}

      {footer && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}
