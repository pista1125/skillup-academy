import { useId } from 'react';

/** 11.4 Valószínűség: esély, gyakoriság, klasszikus valószínűség – altéma-specifikus SVG-ábrák. */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const SKY = '#0284c7';
const BORDER = '#cbd5e1';
const BG_LIGHT = '#f8fafc';

// ─────────────────────────────────────────────────────────────
// 1. Valószínűségi skála (0-tól 1-ig)
// ─────────────────────────────────────────────────────────────

export interface ProbabilityMarker {
  /** Érték 0 és 1 között. */
  value: number;
  /** Felirat a pont fölött (pl. "1/6" vagy "A"). */
  label: string;
  /** Opcionális alcím / százalék. */
  sublabel?: string;
  color?: string;
  /** Felülre vagy alulra kerüljön a jelölőcímke. */
  side?: 'top' | 'bottom';
}

export function ProbabilityScale({
  markers = [],
  showBenchmarks = true,
  title,
  maxWidth = 480,
}: {
  markers?: ProbabilityMarker[];
  showBenchmarks?: boolean;
  title?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `prob-scale-grad-${uid}`;
  const W = 480;
  const hasTop = markers.some((m) => (m.side ?? 'top') === 'top');
  const hasBottom = markers.some((m) => m.side === 'bottom');
  const topPad = title ? 24 : 0;
  const lineY = topPad + (hasTop ? 58 : 34);
  const H = lineY + (showBenchmarks ? 62 : 28) + (hasBottom ? 24 : 0);

  const leftX = 44;
  const rightX = W - 44;
  const span = rightX - leftX;
  const xOf = (v: number) => leftX + Math.max(0, Math.min(1, v)) * span;

  const benchmarks: { v: number; frac: string; pct: string; word: string; color: string }[] = [
    { v: 0, frac: '0', pct: '0%', word: 'Lehetetlen', color: ROSE },
    { v: 0.25, frac: '1/4', pct: '25%', word: 'Kevéssé valószínű', color: AMBER },
    { v: 0.5, frac: '1/2', pct: '50%', word: 'Fele-fele', color: SKY },
    { v: 0.75, frac: '3/4', pct: '75%', word: 'Nagyon valószínű', color: INDIGO },
    { v: 1, frac: '1', pct: '100%', word: 'Biztos', color: EMERALD },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title ?? 'Valószínűségi skála 0-tól 1-ig'} style={{ maxWidth }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={ROSE} />
          <stop offset="28%" stopColor={AMBER} />
          <stop offset="50%" stopColor={SKY} />
          <stop offset="75%" stopColor={INDIGO} />
          <stop offset="100%" stopColor={EMERALD} />
        </linearGradient>
      </defs>

      {title && (
        <text x={W / 2} y={16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Alap sáv */}
      <rect x={leftX} y={lineY - 4} width={span} height={8} rx={4} fill={`url(#${gradId})`} opacity={0.85} />

      {/* Alap beosztások */}
      {benchmarks.map((b) => {
        const x = xOf(b.v);
        return (
          <g key={b.frac}>
            <line x1={x} y1={lineY - 8} x2={x} y2={lineY + 8} stroke={SLATE} strokeWidth={1.8} />
            <circle cx={x} cy={lineY} r={3.5} fill="#ffffff" stroke={b.color} strokeWidth={2} />
            <text x={x} y={lineY + 23} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {b.frac}
            </text>
            {showBenchmarks && (
              <>
                <text x={x} y={lineY + 37} textAnchor="middle" fontSize={10} fill={MUTED}>
                  {b.pct}
                </text>
                <text x={x} y={lineY + 51} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={b.color}>
                  {b.word}
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Egyedi jelölők */}
      {markers.map((m, idx) => {
        const x = xOf(m.value);
        const col = m.color ?? PURPLE;
        const isTop = (m.side ?? 'top') === 'top';
        const pillY = isTop ? lineY - 40 : lineY + (showBenchmarks ? 58 : 28);
        const pillW = Math.max(40, m.label.length * 7.2 + 16);
        return (
          <g key={`${m.label}-${idx}`}>
            <line
              x1={x}
              y1={isTop ? lineY - 6 : lineY + 6}
              x2={x}
              y2={isTop ? pillY + 22 : pillY}
              stroke={col}
              strokeWidth={1.8}
              strokeDasharray="2 2"
            />
            <circle cx={x} cy={lineY} r={5.5} fill={col} stroke="#ffffff" strokeWidth={2} />
            <rect
              x={x - pillW / 2}
              y={pillY}
              width={pillW}
              height={22}
              rx={11}
              fill={col}
            />
            <text x={x} y={pillY + 14.5} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
              {m.label}
            </text>
            {m.sublabel && (
              <text
                x={x}
                y={isTop ? pillY - 4 : pillY + 33}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={600}
                fill={col}
              >
                {m.sublabel}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Színes golyók dobozban / urnában (egy vagy két doboz egymás mellett)
// ─────────────────────────────────────────────────────────────

export type MarbleColorKey = 'piros' | 'kek' | 'zold' | 'sarga' | 'lila' | 'feher';

export interface MarbleGroup {
  color: MarbleColorKey;
  count: number;
  label?: string;
}

export interface UrnBoxSpec {
  title?: string;
  marbles: MarbleGroup[];
  footer?: string;
}

const MARBLE_STYLES: Record<MarbleColorKey, { fill: string; stroke: string; text: string; name: string; highlight: string }> = {
  piros: { fill: '#ef4444', stroke: '#b91c1c', text: '#ffffff', name: 'piros', highlight: '#fca5a5' },
  kek: { fill: '#3b82f6', stroke: '#1d4ed8', text: '#ffffff', name: 'kék', highlight: '#93c5fd' },
  zold: { fill: '#10b981', stroke: '#047857', text: '#ffffff', name: 'zöld', highlight: '#6ee7b7' },
  sarga: { fill: '#f59e0b', stroke: '#b45309', text: '#ffffff', name: 'sárga', highlight: '#fde68a' },
  lila: { fill: '#8b5cf6', stroke: '#5b21b6', text: '#ffffff', name: 'lila', highlight: '#c4b5fd' },
  feher: { fill: '#f1f5f9', stroke: '#64748b', text: '#334155', name: 'fehér', highlight: '#ffffff' },
};

const MARBLE_LETTER: Record<MarbleColorKey, string> = {
  piros: 'P',
  kek: 'K',
  zold: 'Z',
  sarga: 'S',
  lila: 'L',
  feher: 'F',
};

export function UrnMarbleBox({
  boxes,
  marbles,
  title,
  footer,
  showLegend = true,
  maxWidth = 440,
}: {
  /** Több doboz összehasonlításához (pl. A és B doboz). */
  boxes?: UrnBoxSpec[];
  /** Egyetlen doboz gyors megadásához. */
  marbles?: MarbleGroup[];
  title?: string;
  footer?: string;
  showLegend?: boolean;
  maxWidth?: number;
}) {
  const list: UrnBoxSpec[] = boxes && boxes.length > 0 ? boxes : [{ title, marbles: marbles ?? [], footer }];
  const boxCount = list.length;
  const boxW = boxCount === 1 ? 260 : 196;
  const gap = 24;
  const padX = 20;
  const W = boxCount * boxW + (boxCount - 1) * gap + padX * 2;

  const maxMarbles = Math.max(...list.map((b) => b.marbles.reduce((s, g) => s + g.count, 0)), 1);
  const cols = boxCount === 1 ? Math.min(6, Math.max(4, Math.ceil(Math.sqrt(maxMarbles * 1.4)))) : Math.min(5, Math.max(3, Math.ceil(Math.sqrt(maxMarbles * 1.2))));
  const rows = Math.max(2, Math.ceil(maxMarbles / cols));
  const r = maxMarbles > 15 ? 11 : 13.5;
  const cellStep = r * 2 + 7;

  const titleH = list.some((b) => b.title) ? 24 : 8;
  const boxInnerH = rows * cellStep + 22;
  const legendH = showLegend ? 22 : 0;
  const footerH = list.some((b) => b.footer) ? 20 : 0;
  const H = titleH + boxInnerH + legendH + footerH + 14;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Színes golyók dobozban'}
      style={{ maxWidth: boxCount === 1 ? Math.min(maxWidth, 320) : maxWidth }}
    >
      {list.map((box, bIdx) => {
        const bx = padX + bIdx * (boxW + gap);
        const by = titleH;
        const flat: { color: MarbleColorKey; label?: string }[] = [];
        box.marbles.forEach((g) => {
          for (let i = 0; i < g.count; i += 1) {
            flat.push({ color: g.color, label: g.label });
          }
        });

        const usedRows = Math.max(1, Math.ceil(flat.length / cols));
        const gridH = usedRows * cellStep;
        const startY = by + boxInnerH - 10 - gridH + r;

        return (
          <g key={`box-${bIdx}`}>
            {box.title && (
              <text x={bx + boxW / 2} y={16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
                {box.title}
              </text>
            )}

            {/* Doboz / urna körvonal nyitott felső szájjal */}
            <rect
              x={bx}
              y={by}
              width={boxW}
              height={boxInnerH}
              rx={12}
              fill={BG_LIGHT}
              stroke={SLATE}
              strokeWidth={2}
            />
            <line x1={bx + 26} y1={by} x2={bx + boxW - 26} y2={by} stroke={BG_LIGHT} strokeWidth={4} />
            <line x1={bx + 22} y1={by - 3} x2={bx + 22} y2={by + 3} stroke={SLATE} strokeWidth={2} />
            <line x1={bx + boxW - 22} y1={by - 3} x2={bx + boxW - 22} y2={by + 3} stroke={SLATE} strokeWidth={2} />

            {/* Golyók */}
            {flat.map((m, idx) => {
              const row = Math.floor(idx / cols);
              const rowItems = Math.min(cols, flat.length - row * cols);
              const col = idx % cols;
              const rowW = (rowItems - 1) * cellStep;
              const cx = bx + boxW / 2 - rowW / 2 + col * cellStep;
              const cy = startY + row * cellStep;
              const st = MARBLE_STYLES[m.color];
              return (
                <g key={`m-${bIdx}-${idx}`}>
                  <circle cx={cx} cy={cy} r={r} fill={st.fill} stroke={st.stroke} strokeWidth={1.6} />
                  <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={r * 0.26} fill={st.highlight} opacity={0.75} />
                  <text
                    x={cx}
                    y={cy + 3.8}
                    textAnchor="middle"
                    fontSize={r > 12 ? 10.5 : 9}
                    fontWeight={700}
                    fill={st.text}
                  >
                    {m.label ?? MARBLE_LETTER[m.color]}
                  </text>
                </g>
              );
            })}

            {/* Jelmagyarázat (színenkénti darabszám) */}
            {showLegend && (
              <text
                x={bx + boxW / 2}
                y={by + boxInnerH + 17}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={600}
                fill={MUTED}
              >
                {box.marbles.map((g) => `${g.count} ${MARBLE_STYLES[g.color].name}`).join(', ')}
              </text>
            )}

            {box.footer && (
              <text
                x={bx + boxW / 2}
                y={by + boxInnerH + legendH + 16}
                textAnchor="middle"
                fontSize={11}
                fontWeight={700}
                fill={INDIGO}
              >
                {box.footer}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Szerencsekerék (egyenlő vagy megadott súlyú/szögű cikkelyek)
// ─────────────────────────────────────────────────────────────

export interface SpinnerSector {
  label?: string;
  color: string;
  /** Relatív méret (pl. 1, 2, 3 vagy fokszám: 180, 90, 90). Alapértelmezett: 1. */
  weight?: number;
  textColor?: string;
}

export function SpinnerWheel({
  sectors,
  title,
  footer,
  maxWidth = 250,
}: {
  sectors: SpinnerSector[];
  title?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 260;
  const titleH = title ? 22 : 4;
  const footerH = footer ? 22 : 8;
  const cx = W / 2;
  const cy = titleH + 106;
  const R = 84;
  const H = cy + R + footerH + 12;

  const totalWeight = sectors.reduce((s, sec) => s + (sec.weight ?? 1), 0);

  const polar = (angleDeg: number, radius: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  let accDeg = 0;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title ?? 'Szerencsekerék'} style={{ maxWidth }}>
      {title && (
        <text x={cx} y={16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Cikkelyek */}
      {sectors.map((sec, idx) => {
        const sweep = ((sec.weight ?? 1) / totalWeight) * 360;
        const startDeg = accDeg;
        const endDeg = accDeg + sweep;
        accDeg = endDeg;

        const p1 = polar(startDeg, R);
        const p2 = polar(endDeg, R);
        const largeArc = sweep > 180 ? 1 : 0;
        const d =
          sweep >= 359.99
            ? `M ${cx} ${cy - R} A ${R} ${R} 0 1 1 ${cx - 0.01} ${cy - R} Z`
            : `M ${cx} ${cy} L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${R} ${R} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} Z`;

        const mid = polar(startDeg + sweep / 2, R * 0.62);

        return (
          <g key={`sec-${idx}`}>
            <path d={d} fill={sec.color} stroke="#ffffff" strokeWidth={2} />
            {sec.label && (
              <text
                x={mid.x}
                y={mid.y + 4}
                textAnchor="middle"
                fontSize={sweep < 40 ? 10 : 12.5}
                fontWeight={700}
                fill={sec.textColor ?? '#ffffff'}
              >
                {sec.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Külső keret és középpont */}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={SLATE} strokeWidth={2.4} />
      <circle cx={cx} cy={cy} r={9} fill="#ffffff" stroke={SLATE} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />

      {/* Felső mutató nyíl */}
      <polygon
        points={`${cx},${cy - R + 6} ${cx - 9},${cy - R - 13} ${cx + 9},${cy - R - 13}`}
        fill={ROSE}
        stroke="#ffffff"
        strokeWidth={1.6}
      />

      {footer && (
        <text x={cx} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Két dobókocka 6×6-os táblázata (36 egyenlő esélyű eset)
// ─────────────────────────────────────────────────────────────

export function TwoDiceGrid({
  mode = 'sum',
  highlight,
  secondaryHighlight,
  title,
  footerText,
  maxWidth = 340,
}: {
  /** 'sum': dobások összege, 'pair': (1;1) pár, 'diff': különbség abszolút értéke, 'product': szorzat. */
  mode?: 'sum' | 'pair' | 'diff' | 'product';
  /** Kedvező cellák kiemelése (indigo). */
  highlight?: (d1: number, d2: number) => boolean;
  /** Másodlagos kiemelés (zöld). */
  secondaryHighlight?: (d1: number, d2: number) => boolean;
  title?: string;
  footerText?: string;
  maxWidth?: number;
}) {
  const cell = 38;
  const leftMargin = 54;
  const topMargin = title ? 56 : 36;
  const W = leftMargin + 6 * cell + 16;
  const H = topMargin + 6 * cell + (footerText ? 30 : 12);

  const cellText = (d1: number, d2: number) => {
    if (mode === 'sum') return `${d1 + d2}`;
    if (mode === 'diff') return `${Math.abs(d1 - d2)}`;
    if (mode === 'product') return `${d1 * d2}`;
    return `${d1};${d2}`;
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title ?? 'Két dobókocka 6×6-os táblázata'} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Oszlopfejléc felirat */}
      <text x={leftMargin + 3 * cell} y={topMargin - 20} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        2. kocka
      </text>

      {/* Sorfejléc felirat */}
      <text
        x={14}
        y={topMargin + 3 * cell}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={700}
        fill={PURPLE}
        transform={`rotate(-90 14 ${topMargin + 3 * cell})`}
      >
        1. kocka
      </text>

      {/* Oszlop- és sorszámok */}
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <g key={`hdr-${n}`}>
          <text
            x={leftMargin + (n - 0.5) * cell}
            y={topMargin - 6}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={700}
            fill={INDIGO}
          >
            {n}
          </text>
          <text
            x={leftMargin - 12}
            y={topMargin + (n - 0.5) * cell + 4}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={700}
            fill={PURPLE}
          >
            {n}
          </text>
        </g>
      ))}

      {/* 6×6 cellák */}
      {[1, 2, 3, 4, 5, 6].map((d1) =>
        [1, 2, 3, 4, 5, 6].map((d2) => {
          const x = leftMargin + (d2 - 1) * cell;
          const y = topMargin + (d1 - 1) * cell;
          const isMain = highlight?.(d1, d2) ?? false;
          const isSec = !isMain && (secondaryHighlight?.(d1, d2) ?? false);
          const fill = isMain ? '#e0e7ff' : isSec ? '#d1fae5' : '#ffffff';
          const stroke = isMain ? INDIGO : isSec ? EMERALD : BORDER;
          const textFill = isMain ? '#312e81' : isSec ? '#065f46' : SLATE;

          return (
            <g key={`c-${d1}-${d2}`}>
              <rect
                x={x + 1.5}
                y={y + 1.5}
                width={cell - 3}
                height={cell - 3}
                rx={5}
                fill={fill}
                stroke={stroke}
                strokeWidth={isMain || isSec ? 1.8 : 1}
              />
              <text
                x={x + cell / 2}
                y={y + cell / 2 + 4}
                textAnchor="middle"
                fontSize={mode === 'pair' ? 10.5 : 12}
                fontWeight={isMain || isSec ? 700 : 500}
                fill={textFill}
              >
                {cellText(d1, d2)}
              </text>
            </g>
          );
        }),
      )}

      {footerText && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={INDIGO}>
          {footerText}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Kétlépéses valószínűségi fadiagram
// ─────────────────────────────────────────────────────────────

export interface TreeLeaf {
  label: string;
  prob?: string;
  color?: string;
  /** Jobb oldali kimenet-felirat (pl. "P–P"). */
  outcome?: string;
  /** Jobb oldali szorzat / valószínűség (pl. "1/4"). */
  totalProb?: string;
  highlight?: boolean;
}

export interface TreeBranch {
  label: string;
  prob?: string;
  color?: string;
  children: TreeLeaf[];
}

export function ProbabilityTree({
  rootLabel = 'Start',
  branches,
  title,
  footerText,
  maxWidth = 480,
}: {
  rootLabel?: string;
  branches: TreeBranch[];
  title?: string;
  footerText?: string;
  maxWidth?: number;
}) {
  const leaves: { bIdx: number; lIdx: number; leaf: TreeLeaf }[] = [];
  branches.forEach((b, bIdx) => {
    b.children.forEach((leaf, lIdx) => {
      leaves.push({ bIdx, lIdx, leaf });
    });
  });

  const hasOutcomeCol = leaves.some((x) => x.leaf.outcome || x.leaf.totalProb);
  const W = hasOutcomeCol ? 480 : 370;
  const rowH = 42;
  const topPad = title ? 32 : 14;
  const footerPad = footerText ? 26 : 10;
  const H = topPad + leaves.length * rowH + footerPad;

  const rootX = 44;
  const midX = 186;
  const leafX = 328;
  const outX = 412;

  const leafY = (flatIdx: number) => topPad + flatIdx * rowH + rowH / 2;

  // Számoljuk ki minden ág y-közepét a levelei alapján
  let cursor = 0;
  const branchMeta = branches.map((b) => {
    const start = cursor;
    const count = b.children.length;
    cursor += count;
    const y = (leafY(start) + leafY(start + count - 1)) / 2;
    return { start, count, y };
  });

  const rootY = (branchMeta[0].y + branchMeta[branchMeta.length - 1].y) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title ?? 'Valószínűségi fadiagram'} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* 1. és 2. szint élei */}
      {branches.map((b, bIdx) => {
        const meta = branchMeta[bIdx];
        const bCol = b.color ?? INDIGO;
        const midEdgeX = (rootX + midX) / 2;
        const midEdgeY = (rootY + meta.y) / 2;

        return (
          <g key={`br-${bIdx}`}>
            {/* Root → 1. szint */}
            <line x1={rootX + 20} y1={rootY} x2={midX - 24} y2={meta.y} stroke={bCol} strokeWidth={2} />
            {b.prob && (
              <g>
                <rect x={midEdgeX - 20} y={midEdgeY - 10} width={40} height={18} rx={5} fill="#ffffff" stroke={BORDER} strokeWidth={1} />
                <text x={midEdgeX} y={midEdgeY + 3} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={bCol}>
                  {b.prob}
                </text>
              </g>
            )}

            {/* 1. szint → 2. szint */}
            {b.children.map((leaf, lIdx) => {
              const ly = leafY(meta.start + lIdx);
              const lCol = leaf.color ?? bCol;
              const e2X = (midX + leafX) / 2;
              const e2Y = (meta.y + ly) / 2;

              return (
                <g key={`lf-${bIdx}-${lIdx}`}>
                  <line
                    x1={midX + 24}
                    y1={meta.y}
                    x2={leafX - 24}
                    y2={ly}
                    stroke={leaf.highlight ? EMERALD : lCol}
                    strokeWidth={leaf.highlight ? 2.5 : 1.7}
                  />
                  {leaf.prob && (
                    <g>
                      <rect x={e2X - 20} y={e2Y - 10} width={40} height={18} rx={5} fill="#ffffff" stroke={BORDER} strokeWidth={1} />
                      <text x={e2X} y={e2Y + 3} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={lCol}>
                        {leaf.prob}
                      </text>
                    </g>
                  )}

                  {/* Levél csomópont */}
                  <rect
                    x={leafX - 24}
                    y={ly - 13}
                    width={48}
                    height={26}
                    rx={8}
                    fill={leaf.highlight ? '#d1fae5' : BG_LIGHT}
                    stroke={leaf.highlight ? EMERALD : lCol}
                    strokeWidth={leaf.highlight ? 2 : 1.5}
                  />
                  <text
                    x={leafX}
                    y={ly + 4}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={700}
                    fill={leaf.highlight ? '#065f46' : SLATE}
                  >
                    {leaf.label}
                  </text>

                  {/* Kimenet / szorzat oszlop */}
                  {hasOutcomeCol && (leaf.outcome || leaf.totalProb) && (
                    <text
                      x={outX}
                      y={ly + 4}
                      textAnchor="middle"
                      fontSize={10.5}
                      fontWeight={leaf.highlight ? 700 : 600}
                      fill={leaf.highlight ? EMERALD : MUTED}
                    >
                      {[leaf.outcome, leaf.totalProb].filter(Boolean).join(': ')}
                    </text>
                  )}
                </g>
              );
            })}

            {/* 1. szint csomópont */}
            <rect
              x={midX - 24}
              y={meta.y - 13}
              width={48}
              height={26}
              rx={8}
              fill="#ffffff"
              stroke={bCol}
              strokeWidth={1.8}
            />
            <text x={midX} y={meta.y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={bCol}>
              {b.label}
            </text>
          </g>
        );
      })}

      {/* Gyökér csomópont */}
      <rect x={rootX - 24} y={rootY - 14} width={48} height={28} rx={14} fill={SLATE} />
      <text x={rootX} y={rootY + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        {rootLabel}
      </text>

      {footerText && (
        <text x={W / 2} y={H - 7} textAnchor="middle" fontSize={11} fontWeight={600} fill={INDIGO}>
          {footerText}
        </text>
      )}
    </svg>
  );
}
