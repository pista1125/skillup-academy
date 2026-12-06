import { useId } from 'react';

/** 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';

type ShapeKind = 'circle' | 'triangle' | 'square' | 'star' | 'diamond';

interface ShapeTerm {
  kind: ShapeKind;
  opAfter?: '+' | '−' | '·';
  coeff?: number;
}

interface ShapeRow {
  left: ShapeTerm[];
  right: string;
  highlight?: boolean;
}

function renderShapeGlyph(kind: ShapeKind, cx: number, cy: number, r = 11) {
  switch (kind) {
    case 'circle':
      return <circle cx={cx} cy={cy} r={r} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={2} />;
    case 'triangle': {
      const h = r * 1.05;
      const w = r * 1.15;
      return (
        <polygon
          points={`${cx},${cy - h} ${cx - w},${cy + h * 0.85} ${cx + w},${cy + h * 0.85}`}
          fill={LILAC}
          stroke={PURPLE}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      );
    }
    case 'square':
      return (
        <rect
          x={cx - r}
          y={cy - r}
          width={r * 2}
          height={r * 2}
          rx={3}
          fill={SOFT_EMERALD}
          stroke={EMERALD}
          strokeWidth={2}
        />
      );
    case 'diamond':
      return (
        <polygon
          points={`${cx},${cy - r * 1.15} ${cx + r * 1.1},${cy} ${cx},${cy + r * 1.15} ${cx - r * 1.1},${cy}`}
          fill={SOFT_AMBER}
          stroke={AMBER}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      );
    case 'star': {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI / 2 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? r * 1.2 : r * 0.52;
        pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
      }
      return (
        <polygon
          points={pts.join(' ')}
          fill={SOFT_ROSE}
          stroke={ROSE}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      );
    }
  }
}

// ─────────────────────────────────────────────────────────────
// 1. Alakzatok értéke – képes egyenletrendszer kártya
// ─────────────────────────────────────────────────────────────

/**
 * „Alakzatok értéke” kártya: 2–4 soros képes egyenletek
 * (pl. ● + ● = 16, ● + ▲ = 23, ▲ = ?).
 */
export function ShapePuzzleCard({
  rows,
  title = 'Határozd meg az alakzatok értékét!',
  maxWidth = 420,
}: {
  rows: ShapeRow[];
  title?: string;
  maxWidth?: number;
}) {
  const maxTerms = Math.max(...rows.map((r) => r.left.length), 2);
  const termW = 54;
  const W = Math.max(
    360,
    40 + maxTerms * termW + 92,
    title ? Math.ceil(title.length * 7.4) + 36 : 0,
  );
  const top = title ? 36 : 14;
  const rowH = 44;
  const gap = 8;
  const H = top + rows.length * rowH + (rows.length - 1) * gap + 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title || 'Alakzatok értéke rejtvény'} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      {rows.map((row, ri) => {
        const y = top + ri * (rowH + gap);
        const isTarget = row.highlight || row.right === '?';
        const rowContentW = row.left.length * termW + 58;
        const startX = Math.max(24, (W - rowContentW) / 2);

        return (
          <g key={ri}>
            <rect
              x={14}
              y={y}
              width={W - 28}
              height={rowH}
              rx={10}
              fill={isTarget ? SOFT_ROSE : '#f8fafc'}
              stroke={isTarget ? ROSE : '#cbd5e1'}
              strokeWidth={isTarget ? 1.8 : 1.4}
            />
            {row.left.map((term, ti) => {
              const cx = startX + ti * termW + 16;
              const cy = y + rowH / 2;
              return (
                <g key={ti}>
                  {term.coeff !== undefined && (
                    <text x={cx - 11} y={cy + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
                      {term.coeff}
                    </text>
                  )}
                  {renderShapeGlyph(term.kind, term.coeff !== undefined ? cx + 7 : cx, cy, 11)}
                  {term.opAfter && (
                    <text
                      x={cx + (term.coeff !== undefined ? 31 : 27)}
                      y={cy + 5}
                      textAnchor="middle"
                      fontSize={16}
                      fontWeight={800}
                      fill={MUTED}
                    >
                      {term.opAfter}
                    </text>
                  )}
                </g>
              );
            })}
            <text
              x={startX + row.left.length * termW + 4}
              y={y + rowH / 2 + 5}
              textAnchor="middle"
              fontSize={16}
              fontWeight={800}
              fill={SLATE}
            >
              =
            </text>
            <rect
              x={startX + row.left.length * termW + 22}
              y={y + 8}
              width={46}
              height={28}
              rx={7}
              fill={row.right === '?' ? '#fff' : LILAC}
              stroke={row.right === '?' ? ROSE : PURPLE}
              strokeWidth={1.6}
            />
            <text
              x={startX + row.left.length * termW + 45}
              y={y + 27}
              textAnchor="middle"
              fontSize={16}
              fontWeight={800}
              fill={row.right === '?' ? ROSE : '#4c1d95'}
            >
              {row.right}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Visszafelé következtető géplánc (előre és vissza nyilak)
// ─────────────────────────────────────────────────────────────

/**
 * Műveleti lánc előre (fent) és fordított műveletekkel visszafelé (lent).
 * `hideUnknown = true` esetén a visszaállított szám helyett `?` látszik (kvízbiztos mód).
 */
export function InverseMachineChain({
  startLabel,
  forwardOps,
  reverseOps,
  endValue,
  resultValue,
  hideUnknown = false,
  maxWidth = 460,
}: {
  startLabel: string;
  forwardOps: string[];
  reverseOps: string[];
  endValue: string;
  resultValue?: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowFwd = `arrowFwd-${uid}`;
  const arrowRev = `arrowRev-${uid}`;

  const steps = forwardOps.length;
  const nodeW = 54;
  const opW = 62;
  const gap = 18;
  const pad = 18;
  const W = Math.max(420, pad * 2 + (steps + 1) * nodeW + steps * (opW + gap * 2));
  const H = 152;
  const topY = 44;
  const botY = 108;

  const nodeX = (idx: number) => pad + idx * (nodeW + opW + gap * 2);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Műveletek megfordítása láncábra" style={{ maxWidth }}>
      <defs>
        <marker id={arrowFwd} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={INDIGO} />
        </marker>
        <marker id={arrowRev} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={EMERALD} />
        </marker>
      </defs>

      <text x={pad} y={18} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Előre (a feladat szerint):
      </text>
      <text x={W - pad} y={142} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Visszafelé (fordított műveletekkel):
      </text>

      {/* Felső sor: előre */}
      {Array.from({ length: steps + 1 }).map((_, i) => {
        const x = nodeX(i);
        const isFirst = i === 0;
        const isLast = i === steps;
        const label = isFirst ? startLabel : isLast ? endValue : '?';
        return (
          <g key={`top-${i}`}>
            <rect
              x={x}
              y={topY - 17}
              width={nodeW}
              height={34}
              rx={8}
              fill={isFirst ? SOFT_ROSE : isLast ? LILAC : '#f8fafc'}
              stroke={isFirst ? ROSE : isLast ? PURPLE : '#cbd5e1'}
              strokeWidth={1.7}
            />
            <text
              x={x + nodeW / 2}
              y={topY + 5}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
              fill={isFirst ? '#9f1239' : isLast ? '#4c1d95' : MUTED}
            >
              {label}
            </text>
            {i < steps && (
              <g>
                <line
                  x1={x + nodeW + 3}
                  y1={topY}
                  x2={x + nodeW + gap + opW + gap - 4}
                  y2={topY}
                  stroke={INDIGO}
                  strokeWidth={2}
                  markerEnd={`url(#${arrowFwd})`}
                />
                <rect
                  x={x + nodeW + gap}
                  y={topY - 14}
                  width={opW}
                  height={28}
                  rx={14}
                  fill={SOFT_INDIGO}
                  stroke={INDIGO}
                  strokeWidth={1.4}
                />
                <text x={x + nodeW + gap + opW / 2} y={topY + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
                  {forwardOps[i]}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Alsó sor: visszafelé (jobbról balra nyilak) */}
      {Array.from({ length: steps + 1 }).map((_, i) => {
        const x = nodeX(i);
        const isFirst = i === 0;
        const isLast = i === steps;
        const label = isLast
          ? endValue
          : isFirst
            ? hideUnknown
              ? '?'
              : (resultValue ?? startLabel)
            : '•';
        return (
          <g key={`bot-${i}`}>
            <rect
              x={x}
              y={botY - 17}
              width={nodeW}
              height={34}
              rx={8}
              fill={isFirst ? (hideUnknown ? SOFT_ROSE : SOFT_EMERALD) : isLast ? LILAC : '#f8fafc'}
              stroke={isFirst ? (hideUnknown ? ROSE : EMERALD) : isLast ? PURPLE : '#cbd5e1'}
              strokeWidth={1.7}
            />
            <text
              x={x + nodeW / 2}
              y={botY + 5}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
              fill={isFirst ? (hideUnknown ? '#9f1239' : '#065f46') : isLast ? '#4c1d95' : MUTED}
            >
              {label}
            </text>
            {i < steps && (
              <g>
                <line
                  x1={x + nodeW + gap + opW + gap - 3}
                  y1={botY}
                  x2={x + nodeW + 5}
                  y2={botY}
                  stroke={EMERALD}
                  strokeWidth={2}
                  markerEnd={`url(#${arrowRev})`}
                />
                <rect
                  x={x + nodeW + gap}
                  y={botY - 14}
                  width={opW}
                  height={28}
                  rx={14}
                  fill={SOFT_EMERALD}
                  stroke={EMERALD}
                  strokeWidth={1.4}
                />
                <text x={x + nodeW + gap + opW / 2} y={botY + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
                  {reverseOps[i]}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Számpiramis (3 vagy 4 soros, '?' vagy alakzat támogatással)
// ─────────────────────────────────────────────────────────────

/**
 * Számpiramis: felülről lefelé növekvő sorhosszúság (pl. [[csúcs], [bal, jobb], [a, b, c]]).
 */
export function NumberPyramid({
  rows,
  ruleLabel = 'Minden tégla az alatta lévő két szám összege',
  maxWidth = 420,
}: {
  rows: string[][];
  ruleLabel?: string;
  maxWidth?: number;
}) {
  const n = rows.length;
  const maxCols = rows[n - 1]?.length ?? n;
  const cw = 64;
  const ch = 34;
  const gapX = 8;
  const gapY = 8;
  const padX = 18;
  const top = 14;
  const W = Math.max(
    420,
    padX * 2 + maxCols * cw + (maxCols - 1) * gapX,
    ruleLabel ? Math.ceil(ruleLabel.length * 6.2) + 24 : 0,
  );
  const footH = ruleLabel ? 26 : 8;
  const H = top + n * ch + (n - 1) * gapY + footH + 6;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számpiramis" style={{ maxWidth }}>
      {rows.map((row, r) => {
        const rowW = row.length * cw + (row.length - 1) * gapX;
        const x0 = (W - rowW) / 2;
        const y = top + r * (ch + gapY);
        return (
          <g key={r}>
            {row.map((val, c) => {
              const x = x0 + c * (cw + gapX);
              const isUnknown = val === '?' || val === '' || val === '☐' || val === '▲' || val === '●';
              const isTop = r === 0 && !isUnknown;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width={cw}
                    height={ch}
                    rx={7}
                    fill={isUnknown ? SOFT_ROSE : isTop ? LILAC : '#ffffff'}
                    stroke={isUnknown ? ROSE : isTop ? PURPLE : '#94a3b8'}
                    strokeWidth={isUnknown ? 2 : 1.5}
                  />
                  <text
                    x={x + cw / 2}
                    y={y + 22}
                    textAnchor="middle"
                    fontSize={15}
                    fontWeight={700}
                    fill={isUnknown ? '#9f1239' : isTop ? '#4c1d95' : SLATE}
                  >
                    {val || '?'}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      {ruleLabel && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {ruleLabel}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Számkeresztrejtvény-tábla (soronként és oszloponként egyenletek)
// ─────────────────────────────────────────────────────────────

/**
 * 2×2-es műveleti keresztrejtvény-rács:
 * két vízszintes és két függőleges egyenlet közös mezőkkel.
 * A `rows` 5×5-ös rács: pl.
 * `['14', '+', '?', '=', '23']`,
 * `['+', '', '−', '', '+']`,
 * `['?', '·', '3', '=', '18']`,
 * `['=', '', '=', '', '=']`,
 * `['20', '', '?', '', '?']`
 * Üres string `''` esetén nincs cella.
 */
export function CrossGridPuzzle({
  grid,
  caption,
  maxWidth,
}: {
  grid: string[][];
  caption?: string;
  maxWidth?: number;
}) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 5;
  const cw = 48;
  const ch = 40;
  const gap = 5;
  const pad = 16;
  const gridW = cols * cw + (cols - 1) * gap;
  const captionW = caption ? Math.ceil(caption.length * 6.5) + 40 : 0;
  const W = Math.max(pad * 2 + gridW, captionW);
  const offsetX = (W - gridW) / 2;
  const footH = caption ? 24 : 4;
  const H = pad * 2 + rows * ch + (rows - 1) * gap + footH;
  const resolvedMaxWidth = Math.min(480, maxWidth ?? (caption ? 440 : 360));

  const isOp = (v: string) => ['+', '−', '-', '·', ':', '='].includes(v);
  const isUnknown = (v: string) => v === '?' || v === '☐' || v === '▲' || v === '●' || v === '■';

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számkeresztrejtvény-tábla" style={{ maxWidth: resolvedMaxWidth }}>
      {grid.map((row, r) =>
        row.map((val, c) => {
          if (val === '') return null;
          const x = offsetX + c * (cw + gap);
          const y = pad + r * (ch + gap);

          if (isOp(val)) {
            return (
              <text
                key={`${r}-${c}`}
                x={x + cw / 2}
                y={y + ch / 2 + 6}
                textAnchor="middle"
                fontSize={19}
                fontWeight={800}
                fill={val === '=' ? PURPLE : INDIGO}
              >
                {val}
              </text>
            );
          }

          const unk = isUnknown(val);
          const isResCol = c === cols - 1 || r === rows - 1;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width={cw}
                height={ch}
                rx={8}
                fill={unk ? SOFT_ROSE : isResCol ? LILAC : '#ffffff'}
                stroke={unk ? ROSE : isResCol ? PURPLE : '#94a3b8'}
                strokeWidth={unk ? 2 : 1.5}
              />
              <text
                x={x + cw / 2}
                y={y + ch / 2 + 6}
                textAnchor="middle"
                fontSize={16}
                fontWeight={800}
                fill={unk ? '#9f1239' : isResCol ? '#4c1d95' : SLATE}
              >
                {val}
              </text>
            </g>
          );
        }),
      )}
      {caption && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Műveleti család (háromszög + négy egyenlőség)
// ─────────────────────────────────────────────────────────────

/**
 * Műveleti család: a csúcsban az összeg (szorzat), alul a két rész (tényező),
 * mellette a négy összetartozó egyenlőség. Az ismeretlen „?” is lehet.
 */
export function FactFamily({
  top,
  left,
  right,
  sign,
  equations,
  title,
  maxWidth = 440,
}: {
  top: string;
  left: string;
  right: string;
  /** A háromszög közepére írt műveletpár, pl. „+ −” vagy „· :”. */
  sign: string;
  equations: string[];
  title?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const t = title ? 26 : 0;
  const H = 172 + t;
  const tri = { tx: 100, ty: 34 + t, lx: 38, ly: 146 + t, rx: 162, ry: 146 + t };
  const node = (x: number, y: number, v: string, main: boolean) => {
    const unk = v === '?';
    return (
      <g>
        <circle
          cx={x}
          cy={y}
          r={23}
          fill={unk ? SOFT_ROSE : main ? LILAC : SOFT_INDIGO}
          stroke={unk ? ROSE : main ? PURPLE : INDIGO}
          strokeWidth={2}
        />
        <text x={x} y={y + 6} textAnchor="middle" fontSize={16} fontWeight={800} fill={unk ? '#9f1239' : SLATE}>
          {v}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title || 'Műveleti család'} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      <polygon
        points={`${tri.tx},${tri.ty} ${tri.lx},${tri.ly} ${tri.rx},${tri.ry}`}
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <text x={tri.tx} y={tri.ly - 26} textAnchor="middle" fontSize={15} fontWeight={800} fill={MUTED}>
        {sign}
      </text>
      {node(tri.tx, tri.ty, top, true)}
      {node(tri.lx, tri.ly, left, false)}
      {node(tri.rx, tri.ry, right, false)}
      {equations.map((eq, i) => (
        <g key={i}>
          <rect x={214} y={t + 14 + i * 38} width={206} height={30} rx={8} fill="#fff" stroke="#cbd5e1" strokeWidth={1.3} />
          <text x={317} y={t + 34 + i * 38} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
            {eq}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Rész–egész szalag (kivonandó, összeadandó szemléltetése)
// ─────────────────────────────────────────────────────────────

export interface PartSeg {
  label: string;
  /** Relatív szélesség. */
  w: number;
  /** Felirat a szakasz alatt (pl. „elvett rész”). */
  note?: string;
}

/** Egy egész (fölötte kapcsos zárójellel) két vagy több részre bontva; a „?” rész rózsaszín. */
export function PartWholeBar({
  whole,
  parts,
  wholeNote = 'az egész',
  maxWidth = 440,
}: {
  whole: string;
  parts: PartSeg[];
  wholeNote?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const x0 = 30;
  const x1 = W - 30;
  const barY = 54;
  const barH = 38;
  const hasNotes = parts.some((p) => p.note);
  const H = barY + barH + (hasNotes ? 34 : 12);
  const sum = parts.reduce((s, p) => s + p.w, 0);
  let x = x0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Rész és egész szalagábra" style={{ maxWidth }}>
      <path
        d={`M ${x0} ${barY - 6} L ${x0} ${barY - 16} L ${x1} ${barY - 16} L ${x1} ${barY - 6}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={1.8}
      />
      <rect x={W / 2 - 70} y={6} width={140} height={24} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={W / 2} y={23} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4c1d95">
        {`${wholeNote}: ${whole}`}
      </text>
      {parts.map((p, i) => {
        const w = ((x1 - x0) * p.w) / sum;
        const unk = p.label === '?' || p.label === '☐';
        const g = (
          <g key={i}>
            <rect
              x={x}
              y={barY}
              width={w}
              height={barH}
              fill={unk ? SOFT_ROSE : i % 2 === 0 ? SOFT_INDIGO : SOFT_EMERALD}
              stroke={unk ? ROSE : i % 2 === 0 ? INDIGO : EMERALD}
              strokeWidth={1.8}
            />
            <text x={x + w / 2} y={barY + 25} textAnchor="middle" fontSize={16} fontWeight={800} fill={unk ? '#9f1239' : SLATE}>
              {p.label}
            </text>
            {p.note && (
              <text x={x + w / 2} y={barY + barH + 22} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
                {p.note}
              </text>
            )}
          </g>
        );
        x += w;
        return g;
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Kétkarú mérleg alakzatokkal és súlyokkal
// ─────────────────────────────────────────────────────────────

export type PanItem = { kind: ShapeKind; struck?: boolean } | { weight: string; struck?: boolean };

/**
 * Egyensúlyban lévő kétkarú mérleg. A tányérokon alakzatok (ismeretlen tömeg) és
 * számozott súlyok. `struck` = levett (áthúzott) elem.
 */
export function BalanceScale({
  left,
  right,
  title,
  maxWidth = 440,
}: {
  left: PanItem[];
  right: PanItem[];
  title?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const t = title ? 26 : 0;
  const maxRows = Math.max(1, Math.ceil(left.length / 6), Math.ceil(right.length / 6));
  const plateY = t + 34 + maxRows * 28;
  const beamY = plateY + 18;
  const H = beamY + 56;
  const itemW = (it: PanItem) => ('weight' in it ? Math.max(28, it.weight.length * 9 + 12) : 26);

  const renderPan = (items: PanItem[], cx: number) => {
    // legfeljebb 6 elem egy sorban, alulról felfelé töltve
    const rows: PanItem[][] = [];
    items.forEach((it, i) => {
      if (i % 6 === 0) rows.push([]);
      rows[rows.length - 1].push(it);
    });
    return rows.map((row, ri) => {
      const gap = 4;
      const total = row.reduce((s, it) => s + itemW(it), 0) + gap * (row.length - 1);
      let x = cx - total / 2;
      const cy = plateY - 14 - ri * 28;
      return row.map((it, ii) => {
        const w = itemW(it);
        const mx = x + w / 2;
        x += w + gap;
        return (
          <g key={`${ri}-${ii}`} opacity={it.struck ? 0.45 : 1}>
            {'weight' in it ? (
              <g>
                <path
                  d={`M ${mx - w / 2 + 3} ${cy + 12} L ${mx - w / 2 + 6} ${cy - 10} L ${mx + w / 2 - 6} ${cy - 10} L ${mx + w / 2 - 3} ${cy + 12} Z`}
                  fill={SOFT_AMBER}
                  stroke={AMBER}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
                <text x={mx} y={cy + 6} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#78350f">
                  {it.weight}
                </text>
              </g>
            ) : (
              renderShapeGlyph(it.kind, mx, cy, 10.5)
            )}
            {it.struck && (
              <g stroke={ROSE} strokeWidth={2.4} strokeLinecap="round">
                <line x1={mx - 12} y1={cy - 12} x2={mx + 12} y2={cy + 12} />
                <line x1={mx + 12} y1={cy - 12} x2={mx - 12} y2={cy + 12} />
              </g>
            )}
          </g>
        );
      });
    });
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title || 'Egyensúlyban lévő mérleg'} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      {/* talp és oszlop */}
      <polygon
        points={`${W / 2},${beamY} ${W / 2 - 34},${H - 12} ${W / 2 + 34},${H - 12}`}
        fill="#e2e8f0"
        stroke={MUTED}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <rect x={W / 2 - 60} y={H - 14} width={120} height={8} rx={3} fill={MUTED} />
      {/* kar */}
      <rect x={34} y={beamY - 4} width={W - 68} height={8} rx={4} fill={SLATE} />
      <circle cx={W / 2} cy={beamY} r={6} fill="#fff" stroke={SLATE} strokeWidth={2} />
      {/* tányérok */}
      {[115, W - 115].map((cx) => (
        <g key={cx}>
          <rect x={cx - 4} y={plateY} width={8} height={beamY - plateY} fill={SLATE} />
          <rect x={cx - 88} y={plateY - 4} width={176} height={8} rx={4} fill={INDIGO} />
        </g>
      ))}
      {renderPan(left, 115)}
      {renderPan(right, W - 115)}
      <text x={W / 2} y={plateY - 30} textAnchor="middle" fontSize={22} fontWeight={800} fill={PURPLE}>
        =
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Számegyenes ugrással (ellenőrzés, becslés)
// ─────────────────────────────────────────────────────────────

/** Számegyenes, rajta egy ugrás `from`-ból `to`-ba, az ív fölött a felirattal. */
export function NumberLineJump({
  min,
  max,
  tickStep = 1,
  labelStep = 5,
  from,
  to,
  jumpLabel,
  maxWidth = 460,
}: {
  min: number;
  max: number;
  tickStep?: number;
  labelStep?: number;
  from: number;
  to: number;
  jumpLabel: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const W = 460;
  const H = 124;
  const ax = 86;
  const x0 = 24;
  const x1 = W - 24;
  const X = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  const ticks: number[] = [];
  for (let v = min; v <= max + 1e-9; v += tickStep) ticks.push(Math.round(v * 1000) / 1000);
  const fx = X(from);
  const tx = X(to);
  const mid = (fx + tx) / 2;
  const apex = ax - 62;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számegyenes ugrással" style={{ maxWidth }}>
      <defs>
        <marker id={`nlj-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill={ROSE} />
        </marker>
      </defs>
      <line x1={x0 - 6} y1={ax} x2={x1 + 6} y2={ax} stroke={SLATE} strokeWidth={2} />
      {ticks.map((v) => {
        const big = Math.abs(v / labelStep - Math.round(v / labelStep)) < 1e-9;
        return (
          <g key={v}>
            <line x1={X(v)} y1={ax - (big ? 7 : 4)} x2={X(v)} y2={ax + (big ? 7 : 4)} stroke={MUTED} strokeWidth={big ? 1.6 : 1} />
            {big && Math.abs(X(v) - X(from)) > 24 && Math.abs(X(v) - X(to)) > 24 && (
              <text x={X(v)} y={ax + 24} textAnchor="middle" fontSize={11.5} fill={MUTED}>
                {v}
              </text>
            )}
          </g>
        );
      })}
      <path
        d={`M ${fx} ${ax - 8} Q ${mid} ${apex - 18} ${tx} ${ax - 8}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={2.2}
        markerEnd={`url(#nlj-${uid})`}
      />
      <rect x={mid - 30} y={apex + 2} width={60} height={24} rx={7} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
      <text x={mid} y={apex + 19} textAnchor="middle" fontSize={14} fontWeight={800} fill="#9f1239">
        {jumpLabel}
      </text>
      {[from, to].map((v, i) => (
        <g key={i}>
          <circle cx={X(v)} cy={ax} r={6} fill={i === 0 ? INDIGO : EMERALD} />
          <text x={X(v)} y={ax + 26} textAnchor="middle" fontSize={15} fontWeight={800} fill={i === 0 ? INDIGO : EMERALD}>
            {v}
          </text>
        </g>
      ))}
    </svg>
  );
}
