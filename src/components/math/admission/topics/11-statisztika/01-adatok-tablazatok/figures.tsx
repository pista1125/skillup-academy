/** 11.1 Adatok gyűjtése és rendezése, táblázatok – altéma-specifikus SVG-ábrák. */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#1e293b';
const TEXT_SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

const SOFT_INDIGO = '#e0e7ff';
const SOFT_PURPLE = '#ede9fe';
const SOFT_ROSE = '#ffe4e6';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const BORDER = '#cbd5e1';
const ROW_ALT = '#f8fafc';

// ─────────────────────────────────────────────────────────────
// 1. Strigulázó táblázat (TallyChartCard)
// ─────────────────────────────────────────────────────────────

export interface TallyRow {
  label: string;
  tallyCount: number;
  /** Ha meg van adva, a darabszám oszlopban ez jelenik meg (pl. szám vagy '?'). */
  countText?: string;
  highlight?: boolean;
}

function renderTallyMarks(count: number, startX: number, cy: number) {
  const groups = Math.floor(count / 5);
  const rem = count % 5;
  const elements: JSX.Element[] = [];
  const strokeH = 18;
  const topY = cy - strokeH / 2;
  const botY = cy + strokeH / 2;
  const lineGap = 6;
  const groupGap = 14;
  let curX = startX;

  for (let g = 0; g < groups; g++) {
    const gx = curX;
    for (let i = 0; i < 4; i++) {
      const lx = gx + i * lineGap;
      elements.push(
        <line
          key={`g-${g}-${i}`}
          x1={lx}
          y1={topY}
          x2={lx}
          y2={botY}
          stroke={INDIGO}
          strokeWidth={2.2}
          strokeLinecap="round"
        />,
      );
    }
    // 5. áthúzó vonal
    elements.push(
      <line
        key={`g-${g}-slash`}
        x1={gx - 3}
        y1={botY - 2}
        x2={gx + 3 * lineGap + 3}
        y2={topY + 2}
        stroke={PURPLE}
        strokeWidth={2.3}
        strokeLinecap="round"
      />,
    );
    curX += 3 * lineGap + groupGap;
  }

  for (let i = 0; i < rem; i++) {
    const lx = curX + i * lineGap;
    elements.push(
      <line
        key={`r-${i}`}
        x1={lx}
        y1={topY}
        x2={lx}
        y2={botY}
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinecap="round"
      />,
    );
  }

  return elements;
}

/**
 * Strigulázó táblázat kártya: kategória, 5-ös csoportokba rendezett strigulák és opcionális darabszám oszlop.
 */
export function TallyChartCard({
  title,
  categoryHeader = 'Kategória',
  tallyHeader = 'Strigulák',
  countHeader = 'Darabszám',
  rows,
  showCountCol = true,
  totalLabel,
  totalValue,
  maxWidth = 460,
}: {
  title?: string;
  categoryHeader?: string;
  tallyHeader?: string;
  countHeader?: string;
  rows: TallyRow[];
  showCountCol?: boolean;
  totalLabel?: string;
  totalValue?: string;
  maxWidth?: number;
}) {
  const maxLabelLen = Math.max(categoryHeader.length, ...rows.map((r) => r.label.length), totalLabel?.length ?? 0);
  const maxTally = Math.max(...rows.map((r) => r.tallyCount), 5);
  const tallyWidth = Math.max(130, Math.ceil(maxTally / 5) * 34 + 34);
  const catColW = Math.max(110, maxLabelLen * 8 + 26);
  const countColW = showCountCol ? Math.max(92, countHeader.length * 8 + 24) : 0;

  const padX = 14;
  const tableW = catColW + tallyWidth + countColW;
  const W = Math.max(tableW + padX * 2, title ? Math.ceil(title.length * 7.5) + 32 : 0);
  const startX = (W - tableW) / 2;

  const topY = title ? 36 : 12;
  const headerH = 34;
  const rowH = 36;
  const hasTotal = Boolean(totalLabel);
  const H = topY + headerH + rows.length * rowH + (hasTotal ? rowH : 0) + 14;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title || 'Strigulázó táblázat'}
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Táblázat külső kerete */}
      <rect
        x={startX}
        y={topY}
        width={tableW}
        height={headerH + rows.length * rowH + (hasTotal ? rowH : 0)}
        rx={10}
        fill="#ffffff"
        stroke={BORDER}
        strokeWidth={1.5}
      />

      {/* Fejléc háttér */}
      <path
        d={`M ${startX + 10} ${topY} H ${startX + tableW - 10} Q ${startX + tableW} ${topY} ${startX + tableW} ${topY + 10} V ${topY + headerH} H ${startX} V ${topY + 10} Q ${startX} ${topY} ${startX + 10} ${topY} Z`}
        fill={SOFT_INDIGO}
      />

      {/* Fejléc feliratok */}
      <text x={startX + 14} y={topY + 22} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {categoryHeader}
      </text>
      <text x={startX + catColW + 14} y={topY + 22} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {tallyHeader}
      </text>
      {showCountCol && (
        <text
          x={startX + catColW + tallyWidth + countColW / 2}
          y={topY + 22}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={700}
          fill={INDIGO}
        >
          {countHeader}
        </text>
      )}

      {/* Sorok */}
      {rows.map((row, idx) => {
        const ry = topY + headerH + idx * rowH;
        const cy = ry + rowH / 2;
        const isMissing = row.countText === '?';
        const bg = row.highlight ? SOFT_AMBER : idx % 2 === 1 ? ROW_ALT : 'transparent';

        return (
          <g key={idx}>
            {bg !== 'transparent' && <rect x={startX + 1} y={ry} width={tableW - 2} height={rowH} fill={bg} />}
            <line x1={startX} y1={ry} x2={startX + tableW} y2={ry} stroke={BORDER} strokeWidth={1} />
            <text x={startX + 14} y={cy + 4.5} fontSize={13} fontWeight={600} fill={TEXT_SLATE}>
              {row.label}
            </text>
            {renderTallyMarks(row.tallyCount, startX + catColW + 18, cy)}
            {showCountCol && (
              <g>
                {isMissing ? (
                  <>
                    <rect
                      x={startX + catColW + tallyWidth + countColW / 2 - 18}
                      y={cy - 12}
                      width={36}
                      height={24}
                      rx={6}
                      fill={SOFT_ROSE}
                      stroke={ROSE}
                      strokeWidth={1.4}
                    />
                    <text
                      x={startX + catColW + tallyWidth + countColW / 2}
                      y={cy + 5}
                      textAnchor="middle"
                      fontSize={13.5}
                      fontWeight={800}
                      fill={ROSE}
                    >
                      ?
                    </text>
                  </>
                ) : (
                  <text
                    x={startX + catColW + tallyWidth + countColW / 2}
                    y={cy + 4.5}
                    textAnchor="middle"
                    fontSize={13.5}
                    fontWeight={700}
                    fill={SLATE}
                  >
                    {row.countText ?? String(row.tallyCount)}
                  </text>
                )}
              </g>
            )}
          </g>
        );
      })}

      {/* Összesen sor */}
      {hasTotal && (
        <g>
          {(() => {
            const ty = topY + headerH + rows.length * rowH;
            const cy = ty + rowH / 2;
            const isMissingTotal = totalValue === '?';
            return (
              <>
                <path
                  d={`M ${startX + 1} ${ty} H ${startX + tableW - 1} V ${ty + rowH - 9} Q ${startX + tableW - 1} ${ty + rowH - 1} ${startX + tableW - 10} ${ty + rowH - 1} H ${startX + 10} Q ${startX + 1} ${ty + rowH - 1} ${startX + 1} ${ty + rowH - 9} Z`}
                  fill={SOFT_PURPLE}
                />
                <line x1={startX} y1={ty} x2={startX + tableW} y2={ty} stroke={INDIGO} strokeWidth={1.4} />
                <text x={startX + 14} y={cy + 4.5} fontSize={13} fontWeight={800} fill={SLATE}>
                  {totalLabel}
                </text>
                {showCountCol && (
                  <text
                    x={startX + catColW + tallyWidth + countColW / 2}
                    y={cy + 5}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={800}
                    fill={isMissingTotal ? ROSE : PURPLE}
                  >
                    {totalValue ?? ''}
                  </text>
                )}
              </>
            );
          })()}
        </g>
      )}

      {/* Oszlopelválasztó vonalak */}
      <line
        x1={startX + catColW}
        y1={topY}
        x2={startX + catColW}
        y2={topY + headerH + rows.length * rowH + (hasTotal ? rowH : 0)}
        stroke={BORDER}
        strokeWidth={1}
      />
      {showCountCol && (
        <line
          x1={startX + catColW + tallyWidth}
          y1={topY}
          x2={startX + catColW + tallyWidth}
          y2={topY + headerH + rows.length * rowH + (hasTotal ? rowH : 0)}
          stroke={BORDER}
          strokeWidth={1}
        />
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Gyakorisági / adatelemző táblázat (FrequencyTableCard)
// ─────────────────────────────────────────────────────────────

export interface CellHighlight {
  row: number;
  col: number;
  tone?: 'rose' | 'indigo' | 'emerald' | 'amber';
}

const TONE_MAP = {
  rose: { bg: SOFT_ROSE, fg: ROSE, stroke: ROSE },
  indigo: { bg: SOFT_INDIGO, fg: INDIGO, stroke: INDIGO },
  emerald: { bg: SOFT_EMERALD, fg: EMERALD, stroke: EMERALD },
  amber: { bg: SOFT_AMBER, fg: AMBER, stroke: AMBER },
};

/**
 * Sokoldalú adat- és gyakorisági táblázat (2–5 oszlop), automatikus '?' kiemeléssel és opcionális összegsorral.
 */
export function FrequencyTableCard({
  title,
  headers,
  rows,
  footer,
  colWidths,
  alignFirstLeft = true,
  highlightCells = [],
  note,
  maxWidth = 520,
}: {
  title?: string;
  headers: string[];
  rows: (string | number)[][];
  footer?: (string | number)[];
  colWidths?: number[];
  alignFirstLeft?: boolean;
  highlightCells?: CellHighlight[];
  note?: string;
  maxWidth?: number;
}) {
  const numCols = headers.length;
  const computedWidths = headers.map((h, ci) => {
    if (colWidths && colWidths[ci]) return colWidths[ci];
    const maxLen = Math.max(
      h.length,
      ...rows.map((r) => String(r[ci] ?? '').length),
      footer ? String(footer[ci] ?? '').length : 0,
    );
    return Math.max(ci === 0 && alignFirstLeft ? 105 : 74, maxLen * 7.8 + 24);
  });

  const tableW = computedWidths.reduce((a, b) => a + b, 0);
  const padX = 14;
  const W = Math.max(
    tableW + padX * 2,
    title ? Math.ceil(title.length * 7.4) + 32 : 0,
    note ? Math.ceil(note.length * 6.5) + 32 : 0,
  );
  const startX = (W - tableW) / 2;

  const topY = title ? 36 : 12;
  const headerH = 34;
  const rowH = 34;
  const totalBodyH = headerH + rows.length * rowH + (footer ? rowH : 0);
  const H = topY + totalBodyH + (note ? 28 : 14);

  const colOffsets: number[] = [];
  let acc = startX;
  for (let i = 0; i < numCols; i++) {
    colOffsets.push(acc);
    acc += computedWidths[i];
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title || 'Gyakorisági táblázat'}
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Külső keret */}
      <rect
        x={startX}
        y={topY}
        width={tableW}
        height={totalBodyH}
        rx={10}
        fill="#ffffff"
        stroke={BORDER}
        strokeWidth={1.5}
      />

      {/* Fejléc */}
      <path
        d={`M ${startX + 10} ${topY} H ${startX + tableW - 10} Q ${startX + tableW} ${topY} ${startX + tableW} ${topY + 10} V ${topY + headerH} H ${startX} V ${topY + 10} Q ${startX} ${topY} ${startX + 10} ${topY} Z`}
        fill={SOFT_INDIGO}
      />

      {headers.map((h, ci) => {
        const x = ci === 0 && alignFirstLeft ? colOffsets[ci] + 12 : colOffsets[ci] + computedWidths[ci] / 2;
        return (
          <text
            key={ci}
            x={x}
            y={topY + 22}
            textAnchor={ci === 0 && alignFirstLeft ? 'start' : 'middle'}
            fontSize={12}
            fontWeight={700}
            fill={INDIGO}
          >
            {h}
          </text>
        );
      })}

      {/* Adatsorok */}
      {rows.map((row, ri) => {
        const ry = topY + headerH + ri * rowH;
        const cy = ry + rowH / 2;
        return (
          <g key={ri}>
            {ri % 2 === 1 && <rect x={startX + 1} y={ry} width={tableW - 2} height={rowH} fill={ROW_ALT} />}
            <line x1={startX} y1={ry} x2={startX + tableW} y2={ry} stroke={BORDER} strokeWidth={1} />
            {row.map((cell, ci) => {
              const text = String(cell);
              const isQ = text === '?';
              const hl = highlightCells.find((c) => c.row === ri && c.col === ci);
              const tone = hl ? TONE_MAP[hl.tone ?? 'amber'] : isQ ? TONE_MAP.rose : null;
              const cx = colOffsets[ci] + computedWidths[ci] / 2;
              const tx = ci === 0 && alignFirstLeft ? colOffsets[ci] + 12 : cx;

              return (
                <g key={ci}>
                  {tone && (
                    <rect
                      x={colOffsets[ci] + 4}
                      y={ry + 4}
                      width={computedWidths[ci] - 8}
                      height={rowH - 8}
                      rx={6}
                      fill={tone.bg}
                      stroke={isQ ? tone.stroke : 'none'}
                      strokeWidth={isQ ? 1.4 : 0}
                    />
                  )}
                  <text
                    x={isQ ? cx : tx}
                    y={cy + 4.5}
                    textAnchor={isQ ? 'middle' : ci === 0 && alignFirstLeft ? 'start' : 'middle'}
                    fontSize={13}
                    fontWeight={isQ || hl || ci === 0 ? 700 : 500}
                    fill={tone ? tone.fg : ci === 0 ? SLATE : TEXT_SLATE}
                  >
                    {text}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Összesen sor */}
      {footer && (
        <g>
          {(() => {
            const fy = topY + headerH + rows.length * rowH;
            const cy = fy + rowH / 2;
            return (
              <>
                <path
                  d={`M ${startX + 1} ${fy} H ${startX + tableW - 1} V ${fy + rowH - 9} Q ${startX + tableW - 1} ${fy + rowH - 1} ${startX + tableW - 10} ${fy + rowH - 1} H ${startX + 10} Q ${startX + 1} ${fy + rowH - 1} ${startX + 1} ${fy + rowH - 9} Z`}
                  fill={SOFT_PURPLE}
                />
                <line x1={startX} y1={fy} x2={startX + tableW} y2={fy} stroke={INDIGO} strokeWidth={1.4} />
                {footer.map((cell, ci) => {
                  const text = String(cell);
                  const isQ = text === '?';
                  const cx = colOffsets[ci] + computedWidths[ci] / 2;
                  const tx = ci === 0 && alignFirstLeft ? colOffsets[ci] + 12 : cx;
                  return (
                    <text
                      key={ci}
                      x={isQ ? cx : tx}
                      y={cy + 4.5}
                      textAnchor={isQ ? 'middle' : ci === 0 && alignFirstLeft ? 'start' : 'middle'}
                      fontSize={13}
                      fontWeight={800}
                      fill={isQ ? ROSE : ci === 0 ? SLATE : PURPLE}
                    >
                      {text}
                    </text>
                  );
                })}
              </>
            );
          })()}
        </g>
      )}

      {/* Oszlopvonalak */}
      {colOffsets.slice(1).map((x, i) => (
        <line key={i} x1={x} y1={topY} x2={x} y2={topY + totalBodyH} stroke={BORDER} strokeWidth={1} />
      ))}

      {note && (
        <text x={W / 2} y={topY + totalBodyH + 19} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Kétváltozós kereszttábla (TwoWayTableCard)
// ─────────────────────────────────────────────────────────────

/**
 * Kereszttábla (kétváltozós táblázat) sor- és oszlopösszegekkel, hiányzó ('?') cellák kiemelésével.
 */
export function TwoWayTableCard({
  title,
  cornerLabel = '',
  colHeaders,
  rowHeaders,
  cells,
  rowTotals,
  colTotals,
  grandTotal,
  totalLabel = 'Összesen',
  maxWidth = 520,
}: {
  title?: string;
  cornerLabel?: string;
  colHeaders: string[];
  rowHeaders: string[];
  cells: (string | number)[][];
  rowTotals?: (string | number)[];
  colTotals?: (string | number)[];
  grandTotal?: string | number;
  totalLabel?: string;
  maxWidth?: number;
}) {
  const hasRowTotals = Boolean(rowTotals);
  const hasColTotals = Boolean(colTotals);

  const firstColW = Math.max(
    96,
    Math.max(cornerLabel.length, ...rowHeaders.map((r) => r.length), hasColTotals ? totalLabel.length : 0) * 7.8 + 24,
  );
  const dataColW = Math.max(
    72,
    Math.max(
      ...colHeaders.map((c) => c.length),
      ...cells.flat().map((v) => String(v).length),
      ...(colTotals ? colTotals.map((v) => String(v).length) : [0]),
    ) *
      7.8 +
      22,
  );
  const totalColW = hasRowTotals ? Math.max(82, totalLabel.length * 7.8 + 22) : 0;

  const tableW = firstColW + colHeaders.length * dataColW + totalColW;
  const padX = 14;
  const W = Math.max(tableW + padX * 2, title ? Math.ceil(title.length * 7.5) + 32 : 0);
  const startX = (W - tableW) / 2;

  const topY = title ? 36 : 12;
  const headerH = 34;
  const rowH = 34;
  const totalBodyH = headerH + rowHeaders.length * rowH + (hasColTotals ? rowH : 0);
  const H = topY + totalBodyH + 14;

  const renderCell = (val: string | number, x: number, y: number, w: number, h: number, isTotal: boolean) => {
    const text = String(val);
    const isQ = text === '?';
    const cx = x + w / 2;
    const cy = y + h / 2;

    return (
      <g>
        {isQ && (
          <rect
            x={x + 6}
            y={y + 4}
            width={w - 12}
            height={h - 8}
            rx={6}
            fill={SOFT_ROSE}
            stroke={ROSE}
            strokeWidth={1.5}
          />
        )}
        <text
          x={cx}
          y={cy + 4.5}
          textAnchor="middle"
          fontSize={isTotal ? 13.5 : 13}
          fontWeight={isQ || isTotal ? 800 : 600}
          fill={isQ ? ROSE : isTotal ? INDIGO : TEXT_SLATE}
        >
          {text}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title || 'Kereszttáblázat'}
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Külső keret */}
      <rect
        x={startX}
        y={topY}
        width={tableW}
        height={totalBodyH}
        rx={10}
        fill="#ffffff"
        stroke={BORDER}
        strokeWidth={1.5}
      />

      {/* Fejléc sáv */}
      <path
        d={`M ${startX + 10} ${topY} H ${startX + tableW - 10} Q ${startX + tableW} ${topY} ${startX + tableW} ${topY + 10} V ${topY + headerH} H ${startX} V ${topY + 10} Q ${startX} ${topY} ${startX + 10} ${topY} Z`}
        fill={SOFT_INDIGO}
      />

      {/* Jobb oldali Összesen oszlop háttér */}
      {hasRowTotals && (
        <rect
          x={startX + firstColW + colHeaders.length * dataColW}
          y={topY + headerH}
          width={totalColW - 1}
          height={rowHeaders.length * rowH}
          fill="#f5f3ff"
        />
      )}

      {/* Fejléc szövegek */}
      <text x={startX + 12} y={topY + 22} fontSize={11.5} fontWeight={700} fill={MUTED}>
        {cornerLabel}
      </text>
      {colHeaders.map((ch, ci) => (
        <text
          key={ci}
          x={startX + firstColW + ci * dataColW + dataColW / 2}
          y={topY + 22}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={700}
          fill={INDIGO}
        >
          {ch}
        </text>
      ))}
      {hasRowTotals && (
        <text
          x={startX + firstColW + colHeaders.length * dataColW + totalColW / 2}
          y={topY + 22}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={800}
          fill={PURPLE}
        >
          {totalLabel}
        </text>
      )}

      {/* Sorok */}
      {rowHeaders.map((rh, ri) => {
        const ry = topY + headerH + ri * rowH;
        return (
          <g key={ri}>
            {ri % 2 === 1 && (
              <rect
                x={startX + 1}
                y={ry}
                width={firstColW + colHeaders.length * dataColW - 1}
                height={rowH}
                fill={ROW_ALT}
              />
            )}
            <line x1={startX} y1={ry} x2={startX + tableW} y2={ry} stroke={BORDER} strokeWidth={1} />
            <text x={startX + 12} y={ry + rowH / 2 + 4.5} fontSize={12.5} fontWeight={700} fill={SLATE}>
              {rh}
            </text>
            {cells[ri]?.map((val, ci) => (
              <g key={ci}>
                {renderCell(val, startX + firstColW + ci * dataColW, ry, dataColW, rowH, false)}
              </g>
            ))}
            {hasRowTotals && rowTotals && (
              <g>
                {renderCell(
                  rowTotals[ri],
                  startX + firstColW + colHeaders.length * dataColW,
                  ry,
                  totalColW,
                  rowH,
                  true,
                )}
              </g>
            )}
          </g>
        );
      })}

      {/* Alsó Összesen sor */}
      {hasColTotals && colTotals && (
        <g>
          {(() => {
            const fy = topY + headerH + rowHeaders.length * rowH;
            return (
              <>
                <path
                  d={`M ${startX + 1} ${fy} H ${startX + tableW - 1} V ${fy + rowH - 9} Q ${startX + tableW - 1} ${fy + rowH - 1} ${startX + tableW - 10} ${fy + rowH - 1} H ${startX + 10} Q ${startX + 1} ${fy + rowH - 1} ${startX + 1} ${fy + rowH - 9} Z`}
                  fill={SOFT_PURPLE}
                />
                <line x1={startX} y1={fy} x2={startX + tableW} y2={fy} stroke={INDIGO} strokeWidth={1.5} />
                <text x={startX + 12} y={fy + rowH / 2 + 4.5} fontSize={12.5} fontWeight={800} fill={PURPLE}>
                  {totalLabel}
                </text>
                {colTotals.map((ct, ci) => (
                  <g key={ci}>
                    {renderCell(ct, startX + firstColW + ci * dataColW, fy, dataColW, rowH, true)}
                  </g>
                ))}
                {hasRowTotals && grandTotal !== undefined && (
                  <g>
                    {renderCell(
                      grandTotal,
                      startX + firstColW + colHeaders.length * dataColW,
                      fy,
                      totalColW,
                      rowH,
                      true,
                    )}
                  </g>
                )}
              </>
            );
          })()}
        </g>
      )}

      {/* Oszlopvonalak */}
      <line x1={startX + firstColW} y1={topY} x2={startX + firstColW} y2={topY + totalBodyH} stroke={BORDER} strokeWidth={1.2} />
      {colHeaders.slice(1).map((_, ci) => (
        <line
          key={ci}
          x1={startX + firstColW + (ci + 1) * dataColW}
          y1={topY}
          x2={startX + firstColW + (ci + 1) * dataColW}
          y2={topY + totalBodyH}
          stroke={BORDER}
          strokeWidth={1}
        />
      ))}
      {hasRowTotals && (
        <line
          x1={startX + firstColW + colHeaders.length * dataColW}
          y1={topY}
          x2={startX + firstColW + colHeaders.length * dataColW}
          y2={topY + totalBodyH}
          stroke={INDIGO}
          strokeWidth={1.4}
        />
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Menetrend / Órarend kártya (TimetableCard)
// ─────────────────────────────────────────────────────────────

/**
 * Menetrend vagy órarend táblázat kártya markáns fejléccel és opcionális sor-/cellakiemelessel.
 */
export function TimetableCard({
  title,
  badge,
  headers,
  rows,
  highlightRow,
  highlightCol,
  maxWidth = 520,
}: {
  title: string;
  badge?: string;
  headers: string[];
  rows: string[][];
  highlightRow?: number;
  highlightCol?: number;
  maxWidth?: number;
}) {
  const numCols = headers.length;
  const colWidths = headers.map((h, ci) => {
    const maxLen = Math.max(h.length, ...rows.map((r) => (r[ci] ?? '').length));
    return Math.max(ci === 0 ? 112 : 76, maxLen * 7.6 + 22);
  });
  const tableW = colWidths.reduce((a, b) => a + b, 0);
  const padX = 12;
  const W = Math.max(tableW + padX * 2, Math.ceil(title.length * 7.8) + (badge ? 90 : 32));
  const startX = (W - tableW) / 2;

  const bannerH = 34;
  const headerH = 30;
  const rowH = 32;
  const topY = 10;
  const totalH = bannerH + headerH + rows.length * rowH;
  const H = topY + totalH + 12;

  const colOffsets: number[] = [];
  let acc = startX;
  for (let i = 0; i < numCols; i++) {
    colOffsets.push(acc);
    acc += colWidths[i];
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {/* Külső kártya */}
      <rect
        x={startX}
        y={topY}
        width={tableW}
        height={totalH}
        rx={10}
        fill="#ffffff"
        stroke={INDIGO}
        strokeWidth={1.5}
      />

      {/* Felső sötétkék/indigó szalag */}
      <path
        d={`M ${startX + 10} ${topY} H ${startX + tableW - 10} Q ${startX + tableW} ${topY} ${startX + tableW} ${topY + 10} V ${topY + bannerH} H ${startX} V ${topY + 10} Q ${startX} ${topY} ${startX + 10} ${topY} Z`}
        fill={INDIGO}
      />
      <text x={startX + 14} y={topY + 22} fontSize={13} fontWeight={700} fill="#ffffff">
        {title}
      </text>
      {badge && (
        <g>
          <rect
            x={startX + tableW - badge.length * 7 - 24}
            y={topY + 7}
            width={badge.length * 7 + 14}
            height={20}
            rx={10}
            fill="#ffffff"
            fillOpacity={0.2}
          />
          <text
            x={startX + tableW - badge.length * 3.5 - 17}
            y={topY + 21}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill="#ffffff"
          >
            {badge}
          </text>
        </g>
      )}

      {/* Oszlopfejléc */}
      <rect x={startX + 1} y={topY + bannerH} width={tableW - 2} height={headerH} fill={SOFT_INDIGO} />
      {headers.map((h, ci) => (
        <text
          key={ci}
          x={ci === 0 ? colOffsets[ci] + 12 : colOffsets[ci] + colWidths[ci] / 2}
          y={topY + bannerH + 20}
          textAnchor={ci === 0 ? 'start' : 'middle'}
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {h}
        </text>
      ))}

      {/* Sorok */}
      {rows.map((row, ri) => {
        const ry = topY + bannerH + headerH + ri * rowH;
        const isHlRow = highlightRow === ri;
        return (
          <g key={ri}>
            {isHlRow ? (
              <rect x={startX + 1} y={ry} width={tableW - 2} height={rowH} fill={SOFT_AMBER} />
            ) : ri % 2 === 1 ? (
              <rect x={startX + 1} y={ry} width={tableW - 2} height={rowH} fill={ROW_ALT} />
            ) : null}
            <line x1={startX} y1={ry} x2={startX + tableW} y2={ry} stroke={BORDER} strokeWidth={1} />
            {row.map((cell, ci) => {
              const isHlCol = highlightCol === ci && ci > 0;
              const isQ = cell === '?';
              return (
                <g key={ci}>
                  {isHlCol && !isHlRow && (
                    <rect x={colOffsets[ci] + 1} y={ry + 1} width={colWidths[ci] - 2} height={rowH - 2} fill={SOFT_EMERALD} fillOpacity={0.55} />
                  )}
                  {isQ && (
                    <rect
                      x={colOffsets[ci] + colWidths[ci] / 2 - 20}
                      y={ry + 4}
                      width={40}
                      height={rowH - 8}
                      rx={6}
                      fill={SOFT_ROSE}
                      stroke={ROSE}
                      strokeWidth={1.4}
                    />
                  )}
                  <text
                    x={ci === 0 ? colOffsets[ci] + 12 : colOffsets[ci] + colWidths[ci] / 2}
                    y={ry + rowH / 2 + 4.5}
                    textAnchor={ci === 0 ? 'start' : 'middle'}
                    fontSize={12.5}
                    fontWeight={isQ || ci === 0 || isHlRow || isHlCol ? 700 : 500}
                    fill={isQ ? ROSE : ci === 0 ? SLATE : isHlCol ? EMERALD : TEXT_SLATE}
                  >
                    {cell}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Oszlopelválasztók */}
      {colOffsets.slice(1).map((x, i) => (
        <line key={i} x1={x} y1={topY + bannerH} x2={x} y2={topY + totalH} stroke={BORDER} strokeWidth={1} />
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Osztályközös csoportosítás és határok (GroupedIntervalsCard)
// ─────────────────────────────────────────────────────────────

export interface IntervalRow {
  label: string;
  count: string | number;
  relFreq?: string;
  highlight?: boolean;
}

/**
 * Osztályközös csoportosítás kártya: opcionális számegyeneses határábrával (`[a; b)`) + gyakorisági táblázattal.
 */
export function GroupedIntervalsCard({
  title,
  unit = '',
  ticks,
  rows,
  showRelFreq = false,
  highlightBoundary,
  maxWidth = 520,
}: {
  title?: string;
  unit?: string;
  /** Ha meg van adva (pl. [150, 160, 170, 180]), számegyenesen is megjeleníti a `[a; b)` határokat. */
  ticks?: number[];
  rows: IntervalRow[];
  showRelFreq?: boolean;
  highlightBoundary?: number;
  maxWidth?: number;
}) {
  const hasLine = Boolean(ticks && ticks.length >= 2);
  const W = 480;
  const topY = title ? 34 : 12;
  const lineBlockH = hasLine ? 78 : 0;

  const tableStartY = topY + lineBlockH;
  const colW1 = 175;
  const colW2 = 125;
  const colW3 = showRelFreq ? 130 : 0;
  const tableW = colW1 + colW2 + colW3;
  const tableX = (W - tableW) / 2;
  const headerH = 32;
  const rowH = 32;
  const tableH = headerH + rows.length * rowH;
  const H = tableStartY + tableH + 16;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title || 'Osztályközös csoportosítás'}
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Számegyeneses intervallumhatár szemléltetés */}
      {hasLine && ticks && (
        <g>
          {(() => {
            const lx1 = 44;
            const lx2 = W - 44;
            const ly = topY + 34;
            const step = (lx2 - lx1) / (ticks.length - 1);
            const segColors = [INDIGO, PURPLE, EMERALD, AMBER, ROSE];

            return (
              <>
                {/* Alap számegyenes */}
                <line x1={lx1 - 14} y1={ly} x2={lx2 + 18} y2={ly} stroke={BORDER} strokeWidth={2} />
                <polygon points={`${lx2 + 22},${ly} ${lx2 + 13},${ly - 4} ${lx2 + 13},${ly + 4}`} fill={MUTED} />

                {/* Intervallum szakaszok [a; b) */}
                {ticks.slice(0, -1).map((t, i) => {
                  const xA = lx1 + i * step;
                  const xB = lx1 + (i + 1) * step;
                  const color = segColors[i % segColors.length];
                  return (
                    <g key={i}>
                      <line x1={xA + 4} y1={ly - 12} x2={xB - 5} y2={ly - 12} stroke={color} strokeWidth={3.2} />
                      {/* Bal határ: teli pötty = beletartozik '[' */}
                      <circle cx={xA} cy={ly - 12} r={4.5} fill={color} />
                      {/* Jobb határ: üres karika = nem tartozik bele ')' */}
                      <circle cx={xB - 1} cy={ly - 12} r={4.5} fill="#ffffff" stroke={color} strokeWidth={2} />
                      <text x={(xA + xB) / 2} y={ly - 20} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={color}>
                        [{t}; {ticks[i + 1]})
                      </text>
                    </g>
                  );
                })}

                {/* Beosztások és számok */}
                {ticks.map((t, i) => {
                  const tx = lx1 + i * step;
                  const isHl = highlightBoundary === t;
                  return (
                    <g key={i}>
                      <line x1={tx} y1={ly - 4} x2={tx} y2={ly + 6} stroke={isHl ? ROSE : SLATE} strokeWidth={isHl ? 2.2 : 1.5} />
                      <text
                        x={tx}
                        y={ly + 21}
                        textAnchor="middle"
                        fontSize={12}
                        fontWeight={isHl ? 800 : 600}
                        fill={isHl ? ROSE : SLATE}
                      >
                        {t}
                        {unit ? ` ${unit}` : ''}
                      </text>
                    </g>
                  );
                })}

                {/* Jelmagyarázat */}
                <text x={W / 2} y={ly + 37} textAnchor="middle" fontSize={10.5} fill={MUTED}>
                  ● = beletartozik az osztályba   |   ○ = már a következő osztályba tartozik
                </text>
              </>
            );
          })()}
        </g>
      )}

      {/* Táblázat */}
      <rect
        x={tableX}
        y={tableStartY}
        width={tableW}
        height={tableH}
        rx={10}
        fill="#ffffff"
        stroke={BORDER}
        strokeWidth={1.5}
      />
      <path
        d={`M ${tableX + 10} ${tableStartY} H ${tableX + tableW - 10} Q ${tableX + tableW} ${tableStartY} ${tableX + tableW} ${tableStartY + 10} V ${tableStartY + headerH} H ${tableX} V ${tableStartY + 10} Q ${tableX} ${tableStartY} ${tableX + 10} ${tableStartY} Z`}
        fill={SOFT_INDIGO}
      />
      <text x={tableX + 14} y={tableStartY + 21} fontSize={12} fontWeight={700} fill={INDIGO}>
        Osztályköz{unit ? ` (${unit})` : ''}
      </text>
      <text x={tableX + colW1 + colW2 / 2} y={tableStartY + 21} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        Gyakoriság
      </text>
      {showRelFreq && (
        <text
          x={tableX + colW1 + colW2 + colW3 / 2}
          y={tableStartY + 21}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          Relatív gyakoriság
        </text>
      )}

      {rows.map((row, ri) => {
        const ry = tableStartY + headerH + ri * rowH;
        const cy = ry + rowH / 2;
        const countStr = String(row.count);
        const isQ = countStr === '?';
        const isRelQ = row.relFreq === '?';

        return (
          <g key={ri}>
            {row.highlight ? (
              <rect x={tableX + 1} y={ry} width={tableW - 2} height={rowH} fill={SOFT_AMBER} />
            ) : ri % 2 === 1 ? (
              <rect x={tableX + 1} y={ry} width={tableW - 2} height={rowH} fill={ROW_ALT} />
            ) : null}
            <line x1={tableX} y1={ry} x2={tableX + tableW} y2={ry} stroke={BORDER} strokeWidth={1} />
            <text x={tableX + 14} y={cy + 4.5} fontSize={12.5} fontWeight={700} fill={SLATE}>
              {row.label}
            </text>
            {isQ ? (
              <g>
                <rect
                  x={tableX + colW1 + colW2 / 2 - 18}
                  y={cy - 11}
                  width={36}
                  height={22}
                  rx={6}
                  fill={SOFT_ROSE}
                  stroke={ROSE}
                  strokeWidth={1.4}
                />
                <text x={tableX + colW1 + colW2 / 2} y={cy + 4.5} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
                  ?
                </text>
              </g>
            ) : (
              <text x={tableX + colW1 + colW2 / 2} y={cy + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} fill={TEXT_SLATE}>
                {countStr}
              </text>
            )}
            {showRelFreq && (
              <g>
                {isRelQ ? (
                  <g>
                    <rect
                      x={tableX + colW1 + colW2 + colW3 / 2 - 18}
                      y={cy - 11}
                      width={36}
                      height={22}
                      rx={6}
                      fill={SOFT_ROSE}
                      stroke={ROSE}
                      strokeWidth={1.4}
                    />
                    <text
                      x={tableX + colW1 + colW2 + colW3 / 2}
                      y={cy + 4.5}
                      textAnchor="middle"
                      fontSize={13}
                      fontWeight={800}
                      fill={ROSE}
                    >
                      ?
                    </text>
                  </g>
                ) : (
                  <text
                    x={tableX + colW1 + colW2 + colW3 / 2}
                    y={cy + 4.5}
                    textAnchor="middle"
                    fontSize={12.5}
                    fontWeight={600}
                    fill={PURPLE}
                  >
                    {row.relFreq ?? ''}
                  </text>
                )}
              </g>
            )}
          </g>
        );
      })}

      {/* Oszlopvonalak */}
      <line x1={tableX + colW1} y1={tableStartY} x2={tableX + colW1} y2={tableStartY + tableH} stroke={BORDER} strokeWidth={1} />
      {showRelFreq && (
        <line
          x1={tableX + colW1 + colW2}
          y1={tableStartY}
          x2={tableX + colW1 + colW2}
          y2={tableStartY + tableH}
          stroke={BORDER}
          strokeWidth={1}
        />
      )}
    </svg>
  );
}
