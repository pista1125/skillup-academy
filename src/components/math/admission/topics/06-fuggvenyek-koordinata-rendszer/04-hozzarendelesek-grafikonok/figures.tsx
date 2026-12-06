import { useId } from 'react';

/** 6.4 Hozzárendelések, táblázatok, grafikonok – altéma-specifikus SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const SOFT_ROSE = '#ffe4e6';

function wrapSvgCaption(caption: string | undefined, maxCharsPerLine: number): string[] {
  if (!caption) return [];
  const trimmed = caption.trim();
  if (!trimmed) return [];
  if (trimmed.length <= maxCharsPerLine) return [trimmed];

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// ─────────────────────────────────────────────────────────────
// 1. Hozzárendelési „szabálygép” / nyíldiagram
// ─────────────────────────────────────────────────────────────

export interface MappingPair {
  input: string;
  output: string;
}

/**
 * Bemenet → szabálydoboz → kimenet nyíldiagram.
 * Kvízben a `hideRule` vagy egyes `output: '?'` / `input: '?'` értékekkel elrejti a keresett választ.
 */
export function MappingDiagramFigure({
  pairs,
  ruleLabel,
  inputHeader = 'Bemenet (x)',
  outputHeader = 'Kimenet (y)',
  hideRule = false,
  title = 'Hozzárendelés szabálygéppel',
  caption,
  ariaLabel = 'Hozzárendelési nyíldiagram bemeneti és kimeneti értékekkel',
  maxWidth = 460,
}: {
  pairs: MappingPair[];
  ruleLabel: string;
  inputHeader?: string;
  outputHeader?: string;
  hideRule?: boolean;
  title?: string;
  caption?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowInId = `map-in-${uid}`;
  const arrowOutId = `map-out-${uid}`;

  const captionLines = wrapSvgCaption(caption, 58);
  const W = 460;
  const rowH = 34;
  const startY = 66;
  const rowsH = Math.max(1, pairs.length) * rowH;
  const baseH = startY + rowsH + 14;
  const H = baseH + (captionLines.length > 0 ? 8 + captionLines.length * 16 : 0);

  const ruleBoxX = 166;
  const ruleBoxW = 128;
  const ruleBoxY = startY + 2;
  const ruleBoxH = Math.max(44, rowsH - 12);
  const ruleTextLines = (hideRule ? '?' : ruleLabel).split('\n');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arrowInId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={INDIGO} />
        </marker>
        <marker id={arrowOutId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {/* Oszlopfejlécek */}
      <text x={72} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        {inputHeader}
      </text>
      <text x={W / 2} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        Szabály
      </text>
      <text x={388} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        {outputHeader}
      </text>

      {/* Középső szabálydoboz */}
      <rect
        x={ruleBoxX}
        y={ruleBoxY}
        width={ruleBoxW}
        height={ruleBoxH}
        rx={12}
        fill={hideRule ? SOFT_ROSE : LILAC}
        stroke={hideRule ? ROSE : PURPLE}
        strokeWidth={2}
      />
      {ruleTextLines.map((line, li) => {
        const lineY =
          ruleBoxY +
          ruleBoxH / 2 +
          (li - (ruleTextLines.length - 1) / 2) * 16 +
          5;
        return (
          <text
            key={`rl-${li}`}
            x={W / 2}
            y={lineY}
            textAnchor="middle"
            fontSize={hideRule ? 18 : 13}
            fontWeight={800}
            fill={hideRule ? ROSE : '#4c1d95'}
          >
            {line}
          </text>
        );
      })}

      {/* Sorok: bemenet → szabály → kimenet */}
      {pairs.map((p, idx) => {
        const cy = startY + idx * rowH + 14;
        const inIsUnknown = p.input.includes('?');
        const outIsUnknown = p.output.includes('?');
        return (
          <g key={`pair-${idx}`}>
            <rect
              x={24}
              y={cy - 13}
              width={96}
              height={26}
              rx={7}
              fill={inIsUnknown ? SOFT_ROSE : SOFT_INDIGO}
              stroke={inIsUnknown ? ROSE : INDIGO}
              strokeWidth={1.5}
            />
            <text
              x={72}
              y={cy + 4.5}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={800}
              fill={inIsUnknown ? ROSE : '#312e81'}
            >
              {p.input}
            </text>

            <line
              x1={122}
              y1={cy}
              x2={ruleBoxX - 4}
              y2={cy}
              stroke={INDIGO}
              strokeWidth={1.8}
              markerEnd={`url(#${arrowInId})`}
            />

            <line
              x1={ruleBoxX + ruleBoxW + 2}
              y1={cy}
              x2={336}
              y2={cy}
              stroke={EMERALD}
              strokeWidth={1.8}
              markerEnd={`url(#${arrowOutId})`}
            />

            <rect
              x={340}
              y={cy - 13}
              width={96}
              height={26}
              rx={7}
              fill={outIsUnknown ? SOFT_ROSE : SOFT_EMERALD}
              stroke={outIsUnknown ? ROSE : EMERALD}
              strokeWidth={1.5}
            />
            <text
              x={388}
              y={cy + 4.5}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={800}
              fill={outIsUnknown ? ROSE : '#065f46'}
            >
              {p.output}
            </text>
          </g>
        );
      })}

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={W / 2}
          y={baseH + 8 + li * 16}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Koordinátás pont- és vonalgrafikon (idő–út, hőmérséklet, töltés)
// ─────────────────────────────────────────────────────────────

export interface GraphDataPoint {
  x: number;
  y: number;
}

export interface GraphDataSeries {
  label: string;
  color?: string;
  points: GraphDataPoint[];
  dashed?: boolean;
}

export interface GraphPointAnnotation {
  x: number;
  y: number;
  text: string;
  dx?: number;
  dy?: number;
  color?: string;
}

/**
 * Általános érték–idő / x–y grafikon pontokkal vagy összekötött szakaszokkal.
 * Támogat egy vagy két adatsort, negatív y-értékeket (pl. téli hőmérséklet), óra-feliratokat (pl. 8:00),
 * valamint diszkrét pontgrafikon módot (`connectPoints = false`).
 */
export function LineGraphFigure({
  series,
  xMin = 0,
  xMax,
  yMin = 0,
  yMax,
  xStep = 1,
  yStep = 1,
  xGridStep,
  yGridStep,
  xTickLabels,
  yTickLabels,
  xLabel = 'Idő (óra)',
  yLabel = 'Távolság (km)',
  connectPoints = true,
  showPoints = true,
  title,
  caption,
  annotations,
  guideLines,
  ariaLabel = 'Grafikon a két mennyiség kapcsolatáról',
  maxWidth = 460,
}: {
  series: GraphDataSeries[];
  xMin?: number;
  xMax: number;
  yMin?: number;
  yMax: number;
  xStep?: number;
  yStep?: number;
  xGridStep?: number;
  yGridStep?: number;
  xTickLabels?: Record<number, string>;
  yTickLabels?: Record<number, string>;
  xLabel?: string;
  yLabel?: string;
  connectPoints?: boolean;
  showPoints?: boolean;
  title?: string;
  caption?: string;
  annotations?: GraphPointAnnotation[];
  guideLines?: { x1: number; y1: number; x2: number; y2: number; color?: string }[];
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `lg-ax-${uid}`;

  const captionLines = wrapSvgCaption(caption, 58);
  const W = 460;
  const padL = 56;
  const padR = 24;
  const hasLegend = series.length > 1;
  const padT = (title ? 24 : 8) + (hasLegend ? 48 : 18);
  const plotH = 196;
  const padB = 46 + (captionLines.length > 0 ? 8 + captionLines.length * 16 : 0);
  const plotW = W - padL - padR;
  const H = padT + plotH + padB;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  const buildTicks = (min: number, max: number, step: number) => {
    const out: number[] = [];
    const safeStep = step > 0 ? step : 1;
    for (let v = min; v <= max + 1e-9; v += safeStep) {
      out.push(Math.round(v * 1000) / 1000);
    }
    return out;
  };

  const xGrid = buildTicks(xMin, xMax, xGridStep ?? xStep);
  const yGrid = buildTicks(yMin, yMax, yGridStep ?? yStep);
  const xLabelTicks = new Set(buildTicks(xMin, xMax, xStep));
  const yLabelTicks = new Set(buildTicks(yMin, yMax, yStep));

  const zeroY = yMin <= 0 && yMax >= 0 ? toY(0) : toY(yMin);
  const zeroX = xMin <= 0 && xMax >= 0 ? toX(0) : toX(xMin);

  const palette = [PURPLE, EMERALD, INDIGO, AMBER];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={SLATE} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={17} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Háttér */}
      <rect x={padL} y={padT} width={plotW} height={plotH} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.2} />

      {/* Vízszintes rácsvonalak és y-feliratok */}
      {yGrid.map((yv) => {
        const y = toY(yv);
        const showTick = yLabelTicks.has(yv);
        const txt = yTickLabels?.[yv] ?? String(yv).replace('.', ',');
        return (
          <g key={`yg-${yv}`}>
            <line
              x1={padL}
              y1={y}
              x2={padL + plotW}
              y2={y}
              stroke={showTick ? '#cbd5e1' : GRID}
              strokeWidth={showTick ? 1 : 0.75}
            />
            {showTick && (
              <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={MUTED}>
                {txt}
              </text>
            )}
          </g>
        );
      })}

      {/* Függőleges rácsvonalak és x-feliratok */}
      {xGrid.map((xv) => {
        const x = toX(xv);
        const showTick = xLabelTicks.has(xv);
        const txt = xTickLabels?.[xv] ?? String(xv).replace('.', ',');
        return (
          <g key={`xg-${xv}`}>
            <line
              x1={x}
              y1={padT}
              x2={x}
              y2={padT + plotH}
              stroke={showTick ? '#cbd5e1' : GRID}
              strokeWidth={showTick ? 1 : 0.75}
            />
            {showTick && (
              <text x={x} y={padT + plotH + 16} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
                {txt}
              </text>
            )}
          </g>
        );
      })}

      {/* Tengelyek */}
      <line
        x1={padL}
        y1={zeroY}
        x2={padL + plotW + 10}
        y2={zeroY}
        stroke={SLATE}
        strokeWidth={1.8}
        markerEnd={`url(#${arrowId})`}
      />
      <line
        x1={zeroX}
        y1={padT + plotH}
        x2={zeroX}
        y2={padT - 10}
        stroke={SLATE}
        strokeWidth={1.8}
        markerEnd={`url(#${arrowId})`}
      />

      {/* Tengelyfeliratok */}
      <text x={padL} y={padT - 12} fontSize={11} fontWeight={800} fill={SLATE}>
        {yLabel}
      </text>
      <text x={padL + plotW} y={padT + plotH + 34} textAnchor="end" fontSize={11} fontWeight={800} fill={SLATE}>
        {xLabel}
      </text>

      {/* Opcionális segédvonalak (pl. visszakereséshez) */}
      {guideLines?.map((gl, gi) => (
        <line
          key={`gl-${gi}`}
          x1={toX(gl.x1)}
          y1={toY(gl.y1)}
          x2={toX(gl.x2)}
          y2={toY(gl.y2)}
          stroke={gl.color ?? ROSE}
          strokeWidth={1.8}
          strokeDasharray="5 4"
        />
      ))}

      {/* Adatsorok */}
      {series.map((ser, si) => {
        const col = ser.color ?? palette[si % palette.length];
        const ptsAttr = ser.points.map((p) => `${toX(p.x)},${toY(p.y)}`).join(' ');
        return (
          <g key={`ser-${si}-${ser.label}`}>
            {connectPoints && ser.points.length >= 2 && (
              <polyline
                points={ptsAttr}
                fill="none"
                stroke={col}
                strokeWidth={2.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={ser.dashed ? '6 4' : undefined}
              />
            )}
            {showPoints &&
              ser.points.map((p, pi) => (
                <circle
                  key={`pt-${si}-${pi}`}
                  cx={toX(p.x)}
                  cy={toY(p.y)}
                  r={connectPoints ? 4.2 : 5}
                  fill={connectPoints ? '#ffffff' : col}
                  stroke={col}
                  strokeWidth={2.2}
                />
              ))}
          </g>
        );
      })}

      {/* Jelmagyarázat több adatsornál */}
      {hasLegend &&
        (() => {
          const pillGap = 8;
          const pillWidths = series.map((ser) => Math.max(76, ser.label.length * 6.8 + 38));
          const totalW = pillWidths.reduce((a, b) => a + b, 0) + (series.length - 1) * pillGap;
          let cx = padL + plotW - totalW;
          const ly = title ? 36 : 14;
          return (
            <g>
              {series.map((ser, si) => {
                const col = ser.color ?? palette[si % palette.length];
                const pw = pillWidths[si];
                const lx = cx;
                cx += pw + pillGap;
                return (
                  <g key={`leg-${si}`}>
                    <rect x={lx} y={ly - 10} width={pw} height={20} rx={6} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
                    <line
                      x1={lx + 8}
                      y1={ly}
                      x2={lx + 24}
                      y2={ly}
                      stroke={col}
                      strokeWidth={2.8}
                      strokeDasharray={ser.dashed ? '4 3' : undefined}
                    />
                    <text x={lx + 29} y={ly + 4} fontSize={10.5} fontWeight={700} fill={SLATE}>
                      {ser.label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })()}

      {/* Opcionális pontmegjegyzések */}
      {annotations?.map((ann, ai) => (
        <text
          key={`ann-${ai}`}
          x={toX(ann.x) + (ann.dx ?? 0)}
          y={toY(ann.y) + (ann.dy ?? -10)}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={800}
          fill={ann.color ?? ROSE}
        >
          {ann.text}
        </text>
      ))}

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={W / 2}
          y={padT + plotH + 54 + li * 16}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Értéktáblázat-kártya (x / y vagy bemenet / kimenet)
// ─────────────────────────────────────────────────────────────

/**
 * SVG-alapú értéktáblázat kiemelt ismeretlen (?) mezőkkel.
 */
export function TableCardFigure({
  topLabel = 'x',
  bottomLabel = 'y',
  columns,
  title = 'Értéktáblázat',
  ruleHint,
  caption,
  ariaLabel = 'Értéktáblázat két összetartozó mennyiség értékeivel',
  maxWidth = 450,
}: {
  topLabel?: string;
  bottomLabel?: string;
  columns: { top: string; bottom: string }[];
  title?: string;
  ruleHint?: string;
  caption?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 56);
  const W = 450;
  const labelColW = 98;
  const tableX = 16;
  const tableW = W - 32;
  const dataW = tableW - labelColW;
  const colW = dataW / Math.max(1, columns.length);
  const topY = 34;
  const rowH = 34;
  const hintY = topY + rowH * 2 + 12;
  const baseH = ruleHint ? hintY + 34 : topY + rowH * 2 + 16;
  const H = baseH + (captionLines.length > 0 ? 6 + captionLines.length * 16 : 0);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {/* Külső keret */}
      <rect x={tableX} y={topY} width={tableW} height={rowH * 2} rx={10} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />

      {/* Fejléc oszlop bal oldalon */}
      <rect x={tableX} y={topY} width={labelColW} height={rowH} rx={8} fill={SOFT_INDIGO} />
      <rect x={tableX + 12} y={topY} width={labelColW - 12} height={rowH} fill={SOFT_INDIGO} />
      <rect x={tableX} y={topY + rowH} width={labelColW} height={rowH} rx={8} fill={LILAC} />
      <rect x={tableX + 12} y={topY + rowH} width={labelColW - 12} height={rowH} fill={LILAC} />

      <text x={tableX + labelColW / 2} y={topY + 22} textAnchor="middle" fontSize={12} fontWeight={800} fill="#312e81">
        {topLabel}
      </text>
      <text x={tableX + labelColW / 2} y={topY + rowH + 22} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
        {bottomLabel}
      </text>

      {/* Vízszintes elválasztó */}
      <line x1={tableX} y1={topY + rowH} x2={tableX + tableW} y2={topY + rowH} stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Adatoszlopok */}
      {columns.map((col, ci) => {
        const cx = tableX + labelColW + ci * colW;
        const topUnknown = col.top.includes('?');
        const botUnknown = col.bottom.includes('?');
        return (
          <g key={`col-${ci}`}>
            <line x1={cx} y1={topY} x2={cx} y2={topY + rowH * 2} stroke="#cbd5e1" strokeWidth={1.2} />
            {topUnknown && (
              <rect x={cx + 3} y={topY + 3} width={colW - 6} height={rowH - 6} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.3} />
            )}
            <text
              x={cx + colW / 2}
              y={topY + 22}
              textAnchor="middle"
              fontSize={13}
              fontWeight={800}
              fill={topUnknown ? ROSE : SLATE}
            >
              {col.top}
            </text>

            {botUnknown && (
              <rect
                x={cx + 3}
                y={topY + rowH + 3}
                width={colW - 6}
                height={rowH - 6}
                rx={6}
                fill={SOFT_ROSE}
                stroke={ROSE}
                strokeWidth={1.3}
              />
            )}
            <text
              x={cx + colW / 2}
              y={topY + rowH + 22}
              textAnchor="middle"
              fontSize={13}
              fontWeight={800}
              fill={botUnknown ? ROSE : EMERALD}
            >
              {col.bottom}
            </text>
          </g>
        );
      })}

      {/* Opcionális szabály-csík */}
      {ruleHint && (
        <g>
          <rect x={54} y={hintY} width={342} height={26} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
          <text x={W / 2} y={hintY + 17} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
            {ruleHint}
          </text>
        </g>
      )}

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={W / 2}
          y={baseH + 6 + li * 16}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Grafikon-történet összepárosítás (3 minigrafikon egymás mellett)
// ─────────────────────────────────────────────────────────────

export interface MiniGraphPanel {
  label: string;
  subtitle?: string;
  color?: string;
  points: [number, number][]; // normalizált 0..10 tartományban
}

export function StoryMatchGraphsFigure({
  title = 'Melyik grafikon illik a történethez?',
  xLabel = 'Idő',
  yLabel = 'Távolság',
  panels,
  caption,
  ariaLabel = 'Három grafikon összehasonlítása történet-összepárosításhoz',
  maxWidth = 480,
}: {
  title?: string;
  xLabel?: string;
  yLabel?: string;
  panels: MiniGraphPanel[];
  caption?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 60);
  const W = 480;
  const count = Math.max(1, panels.length);
  const gap = 14;
  const padX = 14;
  const panelW = (W - padX * 2 - gap * (count - 1)) / count;
  const topY = 30;
  const panelH = 128;
  const baseH = topY + panelH + 14;
  const H = baseH + (captionLines.length > 0 ? 6 + captionLines.length * 15 : 0);
  const palette = [PURPLE, EMERALD, INDIGO, ROSE];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {panels.map((panel, pi) => {
        const px = padX + pi * (panelW + gap);
        const col = panel.color ?? palette[pi % palette.length];
        const axL = px + 22;
        const axR = px + panelW - 12;
        const axT = topY + 24;
        const axB = topY + panelH - 28;
        const pw = axR - axL;
        const ph = axB - axT;
        const toX = (v: number) => axL + (v / 10) * pw;
        const toY = (v: number) => axB - (v / 10) * ph;
        const ptsAttr = panel.points.map(([x, y]) => `${toX(x)},${toY(y)}`).join(' ');

        return (
          <g key={`mp-${pi}`}>
            <rect x={px} y={topY} width={panelW} height={panelH} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
            <text x={px + panelW / 2} y={topY + 15} textAnchor="middle" fontSize={11} fontWeight={800} fill={col}>
              {panel.label}
            </text>

            {/* Rács */}
            {[2.5, 5, 7.5, 10].map((g) => (
              <g key={`mg-${pi}-${g}`}>
                <line x1={axL} y1={toY(g)} x2={axR} y2={toY(g)} stroke={GRID} strokeWidth={0.8} />
                <line x1={toX(g)} y1={axT} x2={toX(g)} y2={axB} stroke={GRID} strokeWidth={0.8} />
              </g>
            ))}

            {/* Tengelyek */}
            <line x1={axL} y1={axB} x2={axR + 4} y2={axB} stroke={SLATE} strokeWidth={1.5} />
            <line x1={axL} y1={axB} x2={axL} y2={axT - 4} stroke={SLATE} strokeWidth={1.5} />
            <text x={axR} y={axB + 11} textAnchor="end" fontSize={8.5} fontWeight={700} fill={MUTED}>
              {xLabel}
            </text>
            <text x={axL - 4} y={axT - 5} textAnchor="start" fontSize={8.5} fontWeight={700} fill={MUTED}>
              {yLabel}
            </text>

            {/* Görbe */}
            <polyline
              points={ptsAttr}
              fill="none"
              stroke={col}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {panel.points.map(([x, y], idx) => (
              <circle key={`mpt-${pi}-${idx}`} cx={toX(x)} cy={toY(y)} r={2.8} fill="#ffffff" stroke={col} strokeWidth={1.8} />
            ))}

            {panel.subtitle && (
              <text x={px + panelW / 2} y={topY + panelH - 6} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={SLATE}>
                {panel.subtitle}
              </text>
            )}
          </g>
        );
      })}

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={W / 2}
          y={baseH + 6 + li * 15}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}
