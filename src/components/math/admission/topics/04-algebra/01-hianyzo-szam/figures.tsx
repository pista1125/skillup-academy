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
                    <text x={cx - 18} y={cy + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
                      {term.coeff}
                    </text>
                  )}
                  {renderShapeGlyph(term.kind, term.coeff !== undefined ? cx + 3 : cx, cy, 11)}
                  {term.opAfter && (
                    <text
                      x={cx + (term.coeff !== undefined ? 30 : 27)}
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
