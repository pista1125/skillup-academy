/** 3.7 Prímtényezős felbontás – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const EMERALD = '#059669';
const SOFT_EMERALD = '#d1fae5';

// ─────────────────────────────────────────────────────────────
// 1. Osztólétra (függőleges vonallal)
// ─────────────────────────────────────────────────────────────

export interface LadderRow {
  left: string;
  right: string;
}

/**
 * Függőleges vonalas osztólétra prímtényezős felbontáshoz.
 * `rows`: a lépések `{ left, right }` (pl. `{ left: '60', right: '2' }`).
 * `lastLeft`: a létrát záró alsó szám (alapértelmezetten `'1'`).
 * A `'?'` értékek kiemelt rózsaszín mezőben jelennek meg (kvízekhez).
 */
export function DivisionLadder({
  rows,
  lastLeft = '1',
  caption,
  width = 250,
  maxWidth = 250,
}: {
  rows: LadderRow[];
  lastLeft?: string;
  caption?: string;
  width?: number;
  maxWidth?: number;
}) {
  const rowH = 30;
  const topPad = 14;
  const divX = Math.round(width * 0.56);
  const bottomY = topPad + rows.length * rowH + 28;
  const totalH = caption ? bottomY + 26 : bottomY + 10;

  return (
    <svg viewBox={`0 0 ${width} ${totalH}`} role="img" aria-label="Prímtényezős osztólétra" style={{ maxWidth }}>
      <line x1={divX} y1={topPad - 4} x2={divX} y2={bottomY - 2} stroke={PURPLE} strokeWidth={2.4} strokeLinecap="round" />

      {rows.map((r, i) => {
        const cy = topPad + i * rowH + 20;
        const leftQ = r.left === '?';
        const rightQ = r.right === '?';
        return (
          <g key={i}>
            {leftQ ? (
              <g>
                <rect x={divX - 52} y={cy - 17} width={38} height={24} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.6} />
                <text x={divX - 33} y={cy} textAnchor="middle" fontSize={15} fontWeight={800} fill={ROSE}>
                  ?
                </text>
              </g>
            ) : (
              <text x={divX - 16} y={cy} textAnchor="end" fontSize={16} fontWeight={700} fill={i === 0 ? '#4c1d95' : SLATE}>
                {r.left}
              </text>
            )}

            {rightQ ? (
              <g>
                <rect x={divX + 14} y={cy - 17} width={36} height={24} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.6} />
                <text x={divX + 32} y={cy} textAnchor="middle" fontSize={15} fontWeight={800} fill={ROSE}>
                  ?
                </text>
              </g>
            ) : (
              <g>
                <rect x={divX + 14} y={cy - 17} width={Math.max(30, r.right.length * 10 + 16)} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
                <text x={divX + 14 + Math.max(30, r.right.length * 10 + 16) / 2} y={cy} textAnchor="middle" fontSize={15} fontWeight={800} fill="#4c1d95">
                  {r.right}
                </text>
              </g>
            )}

            {i < rows.length - 1 && (
              <line x1={divX - 78} y1={cy + 8} x2={divX + 64} y2={cy + 8} stroke="#e2e8f0" strokeWidth={1} />
            )}
          </g>
        );
      })}

      {/* Záró 1-es */}
      {lastLeft === '?' ? (
        <g>
          <rect x={divX - 52} y={topPad + rows.length * rowH + 3} width={38} height={24} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.6} />
          <text x={divX - 33} y={topPad + rows.length * rowH + 20} textAnchor="middle" fontSize={15} fontWeight={800} fill={ROSE}>
            ?
          </text>
        </g>
      ) : (
        <text x={divX - 16} y={topPad + rows.length * rowH + 20} textAnchor="end" fontSize={16} fontWeight={800} fill={EMERALD}>
          {lastLeft}
        </text>
      )}

      {caption && (
        <text x={width / 2} y={bottomY + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Faktorfa (felülről lefelé ágazó fa)
// ─────────────────────────────────────────────────────────────

export interface FactorNode {
  label: string;
  isPrime?: boolean;
  children?: [FactorNode, FactorNode];
}

interface PlacedFactor {
  node: FactorNode;
  x: number;
  y: number;
  children: PlacedFactor[];
}

function countLeaves(n: FactorNode): number {
  if (!n.children) return 1;
  return countLeaves(n.children[0]) + countLeaves(n.children[1]);
}

function treeDepth(n: FactorNode): number {
  if (!n.children) return 1;
  return 1 + Math.max(treeDepth(n.children[0]), treeDepth(n.children[1]));
}

/**
 * Faktorfa: a gyökér felül van, az összetett számok két ágra bomlanak,
 * a prímszámok (levelek vagy `isPrime: true`) kiemelt lila körben jelennek meg.
 * A `'?'` csúcs rózsaszín kérdőjeles jelölést kap.
 */
export function FactorTreeDiagram({
  root,
  caption,
  maxWidth = 360,
}: {
  root: FactorNode;
  caption?: string;
  maxWidth?: number;
}) {
  const leaves = countLeaves(root);
  const depth = treeDepth(root);
  const leafGap = Math.max(54, Math.min(72, 340 / Math.max(2, leaves)));
  const levelH = depth >= 4 ? 52 : 58;
  const padX = 36;
  const topY = 26;
  const width = Math.max(280, leaves * leafGap + padX * 2);
  const height = topY + (depth - 1) * levelH + 34 + (caption ? 22 : 0);

  const leafCursor = { x: padX + leafGap / 2 };
  const layout = (node: FactorNode, level: number): PlacedFactor => {
    const y = topY + level * levelH;
    if (!node.children) {
      const x = leafCursor.x;
      leafCursor.x += leafGap;
      return { node, x, y, children: [] };
    }
    const left = layout(node.children[0], level + 1);
    const right = layout(node.children[1], level + 1);
    const x = (left.x + right.x) / 2;
    return { node, x, y, children: [left, right] };
  };

  // Középre igazítás, ha a tényleges szélesség kisebb
  const placed = layout(root, 0);
  const usedWidth = leafCursor.x - leafGap / 2 + padX;
  const shiftX = (width - usedWidth) / 2;

  const edges: JSX.Element[] = [];
  const nodes: JSX.Element[] = [];
  let seq = 0;

  const renderNode = (p: PlacedFactor) => {
    const id = seq++;
    const cx = p.x + shiftX;
    const cy = p.y;
    p.children.forEach((ch, ci) => {
      const chx = ch.x + shiftX;
      edges.push(
        <line
          key={`e-${id}-${ci}`}
          x1={cx}
          y1={cy + 14}
          x2={chx}
          y2={ch.y - 16}
          stroke={MUTED}
          strokeWidth={1.8}
        />,
      );
      renderNode(ch);
    });

    const isQ = p.node.label === '?';
    const isPrime = Boolean(p.node.isPrime || (!p.node.children && !isQ));
    if (isQ) {
      nodes.push(
        <g key={`n-${id}`}>
          <circle cx={cx} cy={cy} r={17} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={2} />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={ROSE}>
            ?
          </text>
        </g>,
      );
    } else if (isPrime) {
      nodes.push(
        <g key={`n-${id}`}>
          <circle cx={cx} cy={cy} r={17} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#4c1d95">
            {p.node.label}
          </text>
        </g>,
      );
    } else {
      const bw = Math.max(40, p.node.label.length * 10 + 16);
      nodes.push(
        <g key={`n-${id}`}>
          <rect x={cx - bw / 2} y={cy - 15} width={bw} height={30} rx={8} fill="#fff" stroke={INDIGO} strokeWidth={1.8} />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={SLATE}>
            {p.node.label}
          </text>
        </g>,
      );
    }
  };

  renderNode(placed);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Faktorfa" style={{ maxWidth }}>
      {edges}
      {nodes}
      {caption && (
        <text x={width / 2} y={height - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Osztóképző rács (az osztók számának levezetéséhez)
// ─────────────────────────────────────────────────────────────

/**
 * Két prímtényező hatványainak szorzótáblája: pl. `p1 = 2`, `exp1 = 2` (1, 2, 4) és `p2 = 3`, `exp2 = 1` (1, 3).
 * Megmutatja, hogyan jön ki a $(k_1+1)\cdot(k_2+1)$ osztó.
 */
export function DivisorCountMatrix({
  colHeaders,
  rowHeaders,
  cells,
  cornerLabel = '·',
  summaryText,
  maxWidth = 410,
}: {
  colHeaders: string[];
  rowHeaders: string[];
  cells: string[][];
  cornerLabel?: string;
  summaryText?: string;
  maxWidth?: number;
}) {
  const colW = 68;
  const headColW = 74;
  const rowH = 34;
  const padX = 12;
  const padY = 10;
  const width = padX * 2 + headColW + colHeaders.length * colW;
  const tableH = (rowHeaders.length + 1) * rowH;
  const height = padY * 2 + tableH + (summaryText ? 28 : 4);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Osztóképző táblázat" style={{ maxWidth }}>
      {/* Bal felső sarok */}
      <rect x={padX} y={padY} width={headColW} height={rowH} rx={4} fill={SOFT_INDIGO} stroke="#94a3b8" strokeWidth={1} />
      <text x={padX + headColW / 2} y={padY + 22} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
        {cornerLabel}
      </text>

      {/* Oszlopfejlécek */}
      {colHeaders.map((ch, ci) => {
        const x = padX + headColW + ci * colW;
        return (
          <g key={`ch-${ci}`}>
            <rect x={x} y={padY} width={colW} height={rowH} fill={LILAC} stroke="#94a3b8" strokeWidth={1} />
            <text x={x + colW / 2} y={padY + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#4c1d95">
              {ch}
            </text>
          </g>
        );
      })}

      {/* Sorok */}
      {rowHeaders.map((rh, ri) => {
        const y = padY + (ri + 1) * rowH;
        return (
          <g key={`row-${ri}`}>
            <rect x={padX} y={y} width={headColW} height={rowH} fill={SOFT_INDIGO} stroke="#94a3b8" strokeWidth={1} />
            <text x={padX + headColW / 2} y={y + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#312e81">
              {rh}
            </text>
            {colHeaders.map((_, ci) => {
              const x = padX + headColW + ci * colW;
              const val = cells[ri]?.[ci] ?? '';
              const isQ = val === '?';
              return (
                <g key={`c-${ri}-${ci}`}>
                  <rect x={x} y={y} width={colW} height={rowH} fill={isQ ? SOFT_ROSE : '#fff'} stroke="#94a3b8" strokeWidth={1} />
                  <text x={x + colW / 2} y={y + 22} textAnchor="middle" fontSize={14} fontWeight={700} fill={isQ ? ROSE : SLATE}>
                    {val}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {summaryText && (
        <text x={width / 2} y={padY + tableH + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
          {summaryText}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Prímtényezős összehasonlítás / kitevő-kártyák
// ─────────────────────────────────────────────────────────────

export interface PrimePowerColumn {
  prime: string;
  topExp: string;
  bottomExp?: string;
  status?: 'ok' | 'bad' | 'add' | 'neutral';
}

/**
 * Két szám prímtényezőinek összehasonlítása (oszthatóság: $B \mid A$) vagy
 * négyzetszámmá / köbszámmá kiegészítés ábrája prímenkénti oszlopokban.
 */
export function PrimePowerBoxes({
  topLabel,
  bottomLabel,
  columns,
  note,
  maxWidth = 420,
}: {
  topLabel: string;
  bottomLabel?: string;
  columns: PrimePowerColumn[];
  note?: string;
  maxWidth?: number;
}) {
  const maxLabelLen = Math.max(topLabel.length, (bottomLabel ?? '').length);
  const labelW = Math.max(84, Math.round(maxLabelLen * 8.2 + 14));
  const maxColLen = columns.reduce(
    (m, c) => Math.max(m, c.topExp.length, (c.bottomExp ?? '').length, `p = ${c.prime}`.length),
    0,
  );
  const colW = Math.max(66, Math.round(maxColLen * 8.2 + 18));
  const gap = 8;
  const padX = 12;
  const hasBottom = Boolean(bottomLabel);
  const contentW = labelW + columns.length * colW + (columns.length - 1) * gap;
  const noteW = note ? Math.round(note.length * 6.4 + 24) : 0;
  const width = Math.max(padX * 2 + contentW, noteW);
  const startX = (width - contentW) / 2;
  const row1Y = 34;
  const row2Y = 76;
  const boxH = 32;
  const height = (hasBottom ? row2Y + boxH : row1Y + boxH) + (note ? 34 : 14);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Prímhatványok összehasonlítása" style={{ maxWidth }}>
      {/* Prím fejlécek */}
      {columns.map((c, i) => {
        const cx = startX + labelW + i * (colW + gap) + colW / 2;
        return (
          <text key={`h-${i}`} x={cx} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
            {`p = ${c.prime}`}
          </text>
        );
      })}

      {/* Felső sor */}
      <text x={startX + labelW - 10} y={row1Y + 21} textAnchor="end" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {topLabel}
      </text>
      {columns.map((c, i) => {
        const x = startX + labelW + i * (colW + gap);
        const st = c.status ?? 'neutral';
        const fill = st === 'ok' ? SOFT_EMERALD : st === 'bad' ? SOFT_ROSE : st === 'add' ? LILAC : '#f8fafc';
        const stroke = st === 'ok' ? EMERALD : st === 'bad' ? ROSE : st === 'add' ? PURPLE : '#cbd5e1';
        const textCol = st === 'ok' ? '#065f46' : st === 'bad' ? '#9f1239' : st === 'add' ? '#4c1d95' : SLATE;
        return (
          <g key={`t-${i}`}>
            <rect x={x} y={row1Y} width={colW} height={boxH} rx={7} fill={fill} stroke={stroke} strokeWidth={1.6} />
            <text x={x + colW / 2} y={row1Y + 21} textAnchor="middle" fontSize={14} fontWeight={700} fill={textCol}>
              {c.topExp}
            </text>
          </g>
        );
      })}

      {/* Alsó sor (ha van) */}
      {hasBottom && (
        <g>
          <text x={startX + labelW - 10} y={row2Y + 21} textAnchor="end" fontSize={13.5} fontWeight={700} fill={INDIGO}>
            {bottomLabel}
          </text>
          {columns.map((c, i) => {
            const x = startX + labelW + i * (colW + gap);
            const isQ = c.bottomExp === '?';
            const st = isQ ? 'bad' : c.status ?? 'neutral';
            const fill = st === 'ok' ? SOFT_EMERALD : st === 'bad' ? SOFT_ROSE : st === 'add' ? LILAC : SOFT_INDIGO;
            const stroke = st === 'ok' ? EMERALD : st === 'bad' ? ROSE : st === 'add' ? PURPLE : INDIGO;
            const textCol = st === 'ok' ? '#065f46' : st === 'bad' ? '#9f1239' : st === 'add' ? '#4c1d95' : '#312e81';
            return (
              <g key={`b-${i}`}>
                <rect x={x} y={row2Y} width={colW} height={boxH} rx={7} fill={fill} stroke={stroke} strokeWidth={1.6} />
                <text x={x + colW / 2} y={row2Y + 21} textAnchor="middle" fontSize={14} fontWeight={700} fill={textCol}>
                  {c.bottomExp ?? '—'}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {note && (
        <text x={width / 2} y={height - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Tízhatványok leválasztása (10, 100, 1000 gyors trükk)
// ─────────────────────────────────────────────────────────────

/**
 * Szemlélteti a záró nullák (10 = 2·5, 100 = 2²·5², 1000 = 2³·5³) azonnali leválasztását
 * prímtényezős felbontáskor (pl. 3600 = 36 · 100 = (2² · 3²) · (2² · 5²) = 2⁴ · 3² · 5²).
 */
export function TenPowerStripDiagram({
  numberLabel = '3600',
  nonZeroPart = '36',
  nonZeroFactors = '2² · 3²',
  zeroCount = 2,
  finalCanonical = '2⁴ · 3² · 5²',
  caption,
  maxWidth = 440,
}: {
  numberLabel?: string;
  nonZeroPart?: string;
  nonZeroFactors?: string;
  zeroCount?: 1 | 2 | 3;
  finalCanonical?: string;
  caption?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = caption ? 204 : 184;
  const tenPow = zeroCount === 1 ? '10' : zeroCount === 2 ? '100' : '1000';
  const tenFactors = zeroCount === 1 ? '2 · 5' : zeroCount === 2 ? '2² · 5²' : '2³ · 5³';

  const leftCx = 122;
  const rightCx = 318;
  const topCx = 220;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tízhatvány leválasztása prímtényezős felbontáskor" style={{ maxWidth }}>
      {/* Felső eredeti szám */}
      <rect x={topCx - 66} y={10} width={132} height={34} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.8} />
      <text x={topCx} y={32} textAnchor="middle" fontSize={17} fontWeight={800} fill="#312e81">
        {numberLabel}
      </text>

      {/* Elágazó vonalak (nyílmentes) */}
      <line x1={topCx - 24} y1={44} x2={leftCx} y2={66} stroke={MUTED} strokeWidth={1.8} />
      <line x1={topCx + 24} y1={44} x2={rightCx} y2={66} stroke={MUTED} strokeWidth={1.8} />
      <text x={topCx} y={62} textAnchor="middle" fontSize={14} fontWeight={800} fill={MUTED}>
        ·
      </text>

      {/* Bal ág: nem nulla rész */}
      <rect x={leftCx - 64} y={66} width={128} height={32} rx={7} fill="#fff" stroke={SLATE} strokeWidth={1.6} />
      <text x={leftCx} y={87} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {nonZeroPart}
      </text>
      <line x1={leftCx} y1={98} x2={leftCx} y2={112} stroke={MUTED} strokeWidth={1.6} />
      <rect x={leftCx - 72} y={112} width={144} height={30} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={leftCx} y={132} textAnchor="middle" fontSize={14} fontWeight={800} fill="#4c1d95">
        {nonZeroFactors}
      </text>

      {/* Jobb ág: 10^k */}
      <rect x={rightCx - 64} y={66} width={128} height={32} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.6} />
      <text x={rightCx} y={87} textAnchor="middle" fontSize={15} fontWeight={800} fill="#065f46">
        {tenPow}
      </text>
      <line x1={rightCx} y1={98} x2={rightCx} y2={112} stroke={EMERALD} strokeWidth={1.6} />
      <rect x={rightCx - 72} y={112} width={144} height={30} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.6} />
      <text x={rightCx} y={132} textAnchor="middle" fontSize={14} fontWeight={800} fill="#065f46">
        {tenFactors}
      </text>

      {/* Összevonás alul */}
      <rect x={44} y={152} width={W - 88} height={28} rx={7} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.6} />
      <text x={W / 2} y={171} textAnchor="middle" fontSize={14} fontWeight={800} fill="#4c1d95">
        {`Összesítve: ${numberLabel} = ${finalCanonical}`}
      </text>

      {caption && (
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Szorzat végi nullák: (2 · 5) = 10 párosítás
// ─────────────────────────────────────────────────────────────

/**
 * Szemlélteti a szorzat végén lévő nullák kialakulását a 2-es és 5-ös prímtényezők
 * (2 · 5) = 10 párba állításával, kiemelve az 5-ösök szűk keresztmetszetét és a 25 = 5 · 5 dupla 5-öst.
 */
export function TrailingZerosPairs({
  twosCount = 8,
  fivesCount = 3,
  productLabel = '2⁸ · 3⁴ · 5³',
  highlightDoubleFive = true,
  note,
  maxWidth = 440,
}: {
  twosCount?: number;
  fivesCount?: number;
  productLabel?: string;
  highlightDoubleFive?: boolean;
  note?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const shownTwos = Math.min(twosCount, 8);
  const shownFives = Math.min(fivesCount, 8);
  const pairs = Math.min(twosCount, fivesCount);
  const shownPairs = Math.min(shownTwos, shownFives);
  const hasOverflowTwos = twosCount > shownTwos;
  const hasOverflowFives = fivesCount > shownFives;
  const H = (highlightDoubleFive ? 176 : 146) + (note ? 20 : 0);

  const boxW = 28;
  const boxH = 26;
  const gap = 8;
  const startX = 102;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="2-es és 5-ös párok a szorzat végi nullákhoz" style={{ maxWidth }}>
      {/* Felső címke */}
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {`Példa: ${productLabel}  →  ${pairs} darab (2 · 5) = 10 pár  →  ${pairs} záró 0`}
      </text>

      {/* 2-esek sora */}
      <text x={90} y={50} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {`2-esek (${twosCount} db):`}
      </text>
      {Array.from({ length: shownTwos }, (_, i) => {
        const x = startX + i * (boxW + gap);
        const paired = i < shownPairs;
        return (
          <g key={`two-${i}`}>
            <rect
              x={x}
              y={32}
              width={boxW}
              height={boxH}
              rx={6}
              fill={paired ? SOFT_INDIGO : '#f1f5f9'}
              stroke={paired ? INDIGO : '#cbd5e1'}
              strokeWidth={1.6}
            />
            <text x={x + boxW / 2} y={50} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={paired ? '#312e81' : MUTED}>
              2
            </text>
            {paired && (
              <line
                x1={x + boxW / 2}
                y1={58}
                x2={x + boxW / 2}
                y2={86}
                stroke={EMERALD}
                strokeWidth={2}
                strokeDasharray="3 2"
              />
            )}
          </g>
        );
      })}
      {hasOverflowTwos && (
        <text x={startX + shownTwos * (boxW + gap) + 4} y={50} fontSize={13} fontWeight={700} fill={MUTED}>
          …
        </text>
      )}

      {/* 5-ösök sora */}
      <text x={90} y={104} textAnchor="end" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {`5-ösök (${fivesCount} db):`}
      </text>
      {Array.from({ length: shownFives }, (_, i) => {
        const x = startX + i * (boxW + gap);
        const paired = i < shownPairs;
        return (
          <g key={`five-${i}`}>
            <rect
              x={x}
              y={86}
              width={boxW}
              height={boxH}
              rx={6}
              fill={paired ? LILAC : '#f1f5f9'}
              stroke={paired ? PURPLE : '#cbd5e1'}
              strokeWidth={1.6}
            />
            <text x={x + boxW / 2} y={104} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={paired ? '#4c1d95' : MUTED}>
              5
            </text>
            {paired && (
              <g>
                <rect x={x - 2} y={118} width={boxW + 4} height={20} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.3} />
                <text x={x + boxW / 2} y={132} textAnchor="middle" fontSize={11} fontWeight={800} fill="#065f46">
                  10
                </text>
              </g>
            )}
          </g>
        );
      })}
      {hasOverflowFives && (
        <text x={startX + shownFives * (boxW + gap) + 4} y={104} fontSize={13} fontWeight={700} fill={MUTED}>
          …
        </text>
      )}

      {/* Dupla 5-ös figyelmeztető kártya */}
      {highlightDoubleFive && (
        <g>
          <rect x={24} y={146} width={W - 48} height={26} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
          <text x={W / 2} y={163} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
            Figyelem: 25 = 5 · 5 és 50 = 2 · 5 · 5 két darab 5-öst ad! (125 = 5 · 5 · 5 hármat!)
          </text>
        </g>
      )}

      {note && (
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {note}
        </text>
      )}
    </svg>
  );
}
