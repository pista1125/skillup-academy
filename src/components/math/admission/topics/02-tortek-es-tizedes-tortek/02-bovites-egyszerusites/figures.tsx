/** 2.2 Törtek bővítése és egyszerűsítése – altéma-specifikus SVG-ábrák (a közösek: '../figures'). */
import type { Lbl } from '../figures';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ON = '#ddd6fe';

// ─────────────────────────────────────────────────────────────
// Segéd: emeletes tört / szöveg felirat
// ─────────────────────────────────────────────────────────────

function SvgLabel({
  lbl,
  x,
  y,
  size = 13,
  color = SLATE,
}: {
  lbl: Lbl;
  x: number;
  y: number;
  size?: number;
  color?: string;
}) {
  if (typeof lbl === 'string') {
    return (
      <text x={x} y={y + size * 0.36} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl}
      </text>
    );
  }
  const fw = Math.max(String(lbl.n).length, String(lbl.d).length) * size * 0.62 + 6;
  const pre = `${lbl.neg ? '−' : ''}${lbl.whole ?? ''}`;
  const preW = pre ? pre.length * size * 0.62 + 2 : 0;
  const total = preW + fw;
  const left = x - total / 2;
  const fx = left + preW + fw / 2;
  return (
    <g>
      {pre && (
        <text x={left + preW - 1} y={y + size * 0.36} textAnchor="end" fontSize={size} fontWeight={700} fill={color}>
          {pre}
        </text>
      )}
      <text x={fx} y={y - 3} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.n}
      </text>
      <line x1={fx - fw / 2 + 1} x2={fx + fw / 2 - 1} y1={y} y2={y} stroke={color} strokeWidth={1.5} />
      <text x={fx} y={y + size + 1} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.d}
      </text>
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. FractionTransform – bővítés / egyszerűsítés ívelt nyilakkal (2 vagy 3 lépés)
// ─────────────────────────────────────────────────────────────

export interface TransformStep {
  n: number | string;
  d: number | string;
  neg?: boolean;
}

export interface TransformArrow {
  /** Felül és alul megjelenő művelet, pl. '· 4', ': 6', '?'. */
  op: string;
  /** Ha alul más felirat kell (opcionális). */
  bottomOp?: string;
}

/**
 * 2 vagy 3 törtből álló átalakítási lánc ívelt felső/alsó nyilakkal.
 * Pl. 3/5 --(· 4)--> 12/20 vagy 14/21 --(: 7)--> 2/3 --(· 5)--> ?/15.
 */
export function FractionTransform({
  steps,
  arrows,
  maxWidth = 440,
}: {
  steps: TransformStep[];
  arrows?: TransformArrow[];
  maxWidth?: number;
}) {
  const count = steps.length;
  const stepGap = count === 2 ? 156 : 134;
  const padX = 52;
  const width = padX * 2 + (count - 1) * stepGap;
  const hasArrows = arrows && arrows.length > 0;
  const midY = hasArrows ? 66 : 42;
  const height = hasArrows ? 132 : 84;
  const fracSize = 18;

  const xs = steps.map((_, i) => padX + i * stepGap);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Tört bővítése vagy egyszerűsítése"
      style={{ maxWidth: Math.min(maxWidth, width * 1.15) }}
    >
      <defs>
        <marker id="ft-arrow-purple" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6.5 3.5 L 0 6.2 Z" fill={PURPLE} />
        </marker>
        <marker id="ft-arrow-indigo" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6.5 3.5 L 0 6.2 Z" fill={INDIGO} />
        </marker>
      </defs>

      {steps.map((s, i) => {
        const cx = xs[i];
        const nStr = String(s.n);
        const dStr = String(s.d);
        const barW = Math.max(nStr.length, dStr.length) * 11 + 14;
        const nColor = nStr.includes('?') ? ROSE : SLATE;
        const dColor = dStr.includes('?') ? ROSE : SLATE;

        return (
          <g key={i}>
            {s.neg && (
              <text x={cx - barW / 2 - 10} y={midY + 6} textAnchor="middle" fontSize={fracSize} fontWeight={800} fill={SLATE}>
                −
              </text>
            )}
            <text x={cx} y={midY - 8} textAnchor="middle" fontSize={fracSize} fontWeight={800} fill={nColor}>
              {nStr}
            </text>
            <line x1={cx - barW / 2} x2={cx + barW / 2} y1={midY} y2={midY} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
            <text x={cx} y={midY + 22} textAnchor="middle" fontSize={fracSize} fontWeight={800} fill={dColor}>
              {dStr}
            </text>

            {i < count - 1 && (
              <text x={(cx + xs[i + 1]) / 2} y={midY + 6} textAnchor="middle" fontSize={20} fontWeight={800} fill={MUTED}>
                =
              </text>
            )}
          </g>
        );
      })}

      {hasArrows &&
        arrows.map((a, i) => {
          if (i >= count - 1) return null;
          const x1 = xs[i] + 10;
          const x2 = xs[i + 1] - 10;
          const xm = (x1 + x2) / 2;
          const topY1 = midY - 28;
          const topCtrl = midY - 56;
          const botY1 = midY + 29;
          const botCtrl = midY + 57;
          const isDiv = a.op.trim().startsWith(':');
          const stroke = isDiv ? INDIGO : PURPLE;
          const marker = isDiv ? 'url(#ft-arrow-indigo)' : 'url(#ft-arrow-purple)';
          const botText = a.bottomOp ?? a.op;

          return (
            <g key={i}>
              <path d={`M ${x1} ${topY1} Q ${xm} ${topCtrl} ${x2} ${topY1}`} fill="none" stroke={stroke} strokeWidth={1.8} markerEnd={marker} />
              <rect x={xm - 20} y={topCtrl + 2} width={40} height={18} rx={6} fill="#f5f3ff" stroke={stroke} strokeWidth={1.1} />
              <text x={xm} y={topCtrl + 15} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={stroke}>
                {a.op}
              </text>

              <path d={`M ${x1} ${botY1} Q ${xm} ${botCtrl} ${x2} ${botY1}`} fill="none" stroke={stroke} strokeWidth={1.8} markerEnd={marker} />
              <rect x={xm - 20} y={botCtrl - 18} width={40} height={18} rx={6} fill="#f5f3ff" stroke={stroke} strokeWidth={1.1} />
              <text x={xm} y={botCtrl - 5} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={stroke}>
                {botText}
              </text>
            </g>
          );
        })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. GroupedGrid – négyzetrács opcionális szaggatott csoportkeretekkel
// ─────────────────────────────────────────────────────────────

/**
 * `rows` × `cols` egyforma négyzetből álló rács.
 * `byColumn`: oszloponként tölti a `filled` darab színes négyzetet (így a `colGroups` tiszta színes oszlopokat keretez).
 * `colGroups`: minden oszlop köré szaggatott rózsaszín keret; `groupRows`/`groupCols`: egyedi csoportméret.
 */
export function GroupedGrid({
  rows,
  cols,
  filled = 0,
  cells,
  byColumn = true,
  colGroups = false,
  groupRows,
  groupCols,
}: {
  rows: number;
  cols: number;
  filled?: number;
  cells?: number[];
  byColumn?: boolean;
  colGroups?: boolean;
  groupRows?: number;
  groupCols?: number;
}) {
  const S = cols >= 8 ? 30 : cols >= 6 ? 34 : 38;
  const PAD = 10;
  const width = cols * S + PAD * 2;
  const height = rows * S + PAD * 2;

  const filledSet = new Set<number>(
    cells ??
      Array.from({ length: filled }, (_, k) => {
        if (!byColumn) return k;
        const c = Math.floor(k / rows);
        const r = k % rows;
        return r * cols + c;
      }),
  );

  const gRows = groupRows ?? (colGroups ? rows : 0);
  const gCols = groupCols ?? (colGroups ? 1 : 0);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${rows}×${cols} négyzetrács`}
      style={{ maxWidth: Math.min(440, width * 1.15) }}
    >
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const idx = r * cols + c;
          const isOn = filledSet.has(idx);
          return (
            <rect
              key={idx}
              x={PAD + c * S}
              y={PAD + r * S}
              width={S}
              height={S}
              fill={isOn ? ON : '#ffffff'}
              stroke={PURPLE}
              strokeWidth={1.6}
            />
          );
        }),
      )}

      {gRows > 0 &&
        gCols > 0 &&
        Array.from({ length: Math.floor(rows / gRows) }, (_, gr) =>
          Array.from({ length: Math.floor(cols / gCols) }, (_, gc) => (
            <rect
              key={`${gr}-${gc}`}
              x={PAD + gc * gCols * S + 2}
              y={PAD + gr * gRows * S + 2}
              width={gCols * S - 4}
              height={gRows * S - 4}
              rx={4}
              fill="none"
              stroke={ROSE}
              strokeWidth={2}
              strokeDasharray="5 3"
            />
          )),
        )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. DualFractionLine – két egymás alatti 0–1 skála egyenlő törtekhez
// ─────────────────────────────────────────────────────────────

export interface DualMark {
  value: number;
  label: Lbl;
  highlight?: boolean;
}

/**
 * Két egymás alatti, azonos hosszúságú 0–1 számegyenes eltérő beosztással.
 * Függőleges szaggatott segédvonallal mutatja, hogy az egyenlő törtek ugyanarra a pontra esnek.
 */
export function DualFractionLine({
  topTicks,
  bottomTicks,
  topMarks = [],
  bottomMarks = [],
  guides = [],
  width = 410,
}: {
  topTicks: number;
  bottomTicks: number;
  topMarks?: DualMark[];
  bottomMarks?: DualMark[];
  guides?: number[];
  width?: number;
}) {
  const PAD = 34;
  const yTop = 52;
  const yBot = 104;
  const height = 162;
  const X = (v: number) => PAD + v * (width - 2 * PAD);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Kettős tört-számegyenes"
      style={{ maxWidth: Math.min(460, width * 1.1) }}
    >
      {/* Függőleges segédvonalak */}
      {guides.map((g, i) => (
        <line
          key={i}
          x1={X(g)}
          x2={X(g)}
          y1={yTop + 4}
          y2={yBot - 4}
          stroke={ROSE}
          strokeWidth={1.6}
          strokeDasharray="4 3"
        />
      ))}

      {/* Felső skála */}
      <line x1={PAD} x2={width - PAD} y1={yTop} y2={yTop} stroke={SLATE} strokeWidth={1.8} />
      {Array.from({ length: topTicks + 1 }, (_, k) => {
        const v = k / topTicks;
        const isEnd = k === 0 || k === topTicks;
        return (
          <g key={`t-${k}`}>
            <line
              x1={X(v)}
              x2={X(v)}
              y1={yTop - (isEnd ? 8 : 5)}
              y2={yTop + (isEnd ? 8 : 5)}
              stroke={isEnd ? SLATE : MUTED}
              strokeWidth={isEnd ? 1.8 : 1.1}
            />
            {isEnd && (
              <text x={X(v)} y={yTop - 13} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={MUTED}>
                {k === 0 ? '0' : '1'}
              </text>
            )}
          </g>
        );
      })}
      {topMarks.map((m, i) => {
        const c = m.highlight ? ROSE : PURPLE;
        const isFrac = typeof m.label !== 'string';
        return (
          <g key={`tm-${i}`}>
            <circle cx={X(m.value)} cy={yTop} r={4.6} fill={c} />
            <SvgLabel lbl={m.label} x={X(m.value)} y={yTop - (isFrac ? 28 : 20)} size={12.5} color={m.highlight ? '#9f1239' : '#4c1d95'} />
          </g>
        );
      })}

      {/* Alsó skála */}
      <line x1={PAD} x2={width - PAD} y1={yBot} y2={yBot} stroke={SLATE} strokeWidth={1.8} />
      {Array.from({ length: bottomTicks + 1 }, (_, k) => {
        const v = k / bottomTicks;
        const isEnd = k === 0 || k === bottomTicks;
        return (
          <g key={`b-${k}`}>
            <line
              x1={X(v)}
              x2={X(v)}
              y1={yBot - (isEnd ? 8 : 5)}
              y2={yBot + (isEnd ? 8 : 5)}
              stroke={isEnd ? SLATE : MUTED}
              strokeWidth={isEnd ? 1.8 : 1.1}
            />
            {isEnd && (
              <text x={X(v)} y={yBot + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={MUTED}>
                {k === 0 ? '0' : '1'}
              </text>
            )}
          </g>
        );
      })}
      {bottomMarks.map((m, i) => {
        const c = m.highlight ? ROSE : INDIGO;
        const isFrac = typeof m.label !== 'string';
        return (
          <g key={`bm-${i}`}>
            <circle cx={X(m.value)} cy={yBot} r={4.6} fill={c} />
            <SvgLabel lbl={m.label} x={X(m.value)} y={yBot + (isFrac ? 28 : 22)} size={12.5} color={m.highlight ? '#9f1239' : '#312e81'} />
          </g>
        );
      })}
    </svg>
  );
}
