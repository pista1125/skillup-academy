import { useId } from 'react';

/** 11.2 Diagramok olvasása és készítése – altéma-specifikus SVG ábrák. */

const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const PURPLE = '#7c3aed';
const SKY = '#0284c7';
const SLATE = '#1e293b';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const SOFT_BG = '#f8fafc';
const SOFT_INDIGO = '#eef2ff';
const SOFT_ROSE = '#fff1f2';
const SOFT_EMERALD = '#ecfdf5';
const SOFT_AMBER = '#fffbeb';

const PALETTE = [INDIGO, EMERALD, AMBER, ROSE, PURPLE, SKY];

// ─────────────────────────────────────────────────────────────
// 1. Képdiagram (piktogram) – egész és fél ikonokkal, jelmagyarázattal
// ─────────────────────────────────────────────────────────────

export type PictogramIcon = 'book' | 'apple' | 'star' | 'ball' | 'tree' | 'sun';

export interface PictogramRow {
  label: string;
  /** Egész vagy .5 végződésű darabszám (pl. 3.5 -> 3 egész + 1 fél ikon). */
  count: number;
  highlight?: boolean;
}

function renderPictogramGlyph(
  kind: PictogramIcon,
  cx: number,
  cy: number,
  r: number,
  color: string,
) {
  switch (kind) {
    case 'apple':
      return (
        <g>
          <circle cx={cx} cy={cy + 1.5} r={r * 0.85} fill={color} stroke="#9f1239" strokeWidth={1.2} />
          <path
            d={`M ${cx} ${cy - r * 0.65} Q ${cx + 2} ${cy - r * 1.1} ${cx + 5} ${cy - r * 0.95}`}
            fill="none"
            stroke="#15803d"
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <ellipse cx={cx - r * 0.28} cy={cy - r * 0.05} rx={1.8} ry={3} fill="#ffffff" opacity={0.35} />
        </g>
      );
    case 'book':
      return (
        <g>
          <rect
            x={cx - r * 0.85}
            y={cy - r * 0.72}
            width={r * 1.7}
            height={r * 1.44}
            rx={2.5}
            fill={color}
            stroke={SLATE}
            strokeWidth={1.2}
          />
          <line x1={cx} y1={cy - r * 0.72} x2={cx} y2={cy + r * 0.72} stroke="#ffffff" strokeWidth={1.6} />
          <line x1={cx - r * 0.55} y1={cy - r * 0.25} x2={cx - r * 0.18} y2={cy - r * 0.25} stroke="#ffffff" strokeWidth={1.1} opacity={0.75} />
          <line x1={cx + r * 0.18} y1={cy - r * 0.25} x2={cx + r * 0.55} y2={cy - r * 0.25} stroke="#ffffff" strokeWidth={1.1} opacity={0.75} />
        </g>
      );
    case 'star': {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI / 2 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? r * 0.98 : r * 0.44;
        pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
      }
      return <polygon points={pts.join(' ')} fill={color} stroke="#92400e" strokeWidth={1.1} strokeLinejoin="round" />;
    }
    case 'ball':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r * 0.88} fill={color} stroke={SLATE} strokeWidth={1.3} />
          <path
            d={`M ${cx - r * 0.85} ${cy} Q ${cx} ${cy - r * 0.45} ${cx + r * 0.85} ${cy}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={1.3}
          />
          <path
            d={`M ${cx} ${cy - r * 0.85} Q ${cx + r * 0.35} ${cy} ${cx} ${cy + r * 0.85}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={1.3}
          />
        </g>
      );
    case 'tree':
      return (
        <g>
          <rect x={cx - 2.4} y={cy + r * 0.25} width={4.8} height={r * 0.65} fill="#92400e" rx={1} />
          <polygon
            points={`${cx},${cy - r * 0.95} ${cx - r * 0.82},${cy + r * 0.38} ${cx + r * 0.82},${cy + r * 0.38}`}
            fill={color}
            stroke="#065f46"
            strokeWidth={1.1}
            strokeLinejoin="round"
          />
        </g>
      );
    case 'sun':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r * 0.62} fill={color} stroke="#b45309" strokeWidth={1.2} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={cx + Math.cos(rad) * r * 0.72}
                y1={cy + Math.sin(rad) * r * 0.72}
                x2={cx + Math.cos(rad) * r * 0.98}
                y2={cy + Math.sin(rad) * r * 0.98}
                stroke="#d97706"
                strokeWidth={1.5}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      );
  }
}

export function PictogramFigure({
  title,
  rows,
  icon = 'book',
  iconColor,
  legendText,
  showCounts = false,
  maxWidth = 460,
}: {
  title?: string;
  rows: PictogramRow[];
  icon?: PictogramIcon;
  iconColor?: string;
  legendText: string;
  showCounts?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const defaultColors: Record<PictogramIcon, string> = {
    book: INDIGO,
    apple: ROSE,
    star: AMBER,
    ball: SKY,
    tree: EMERALD,
    sun: '#f59e0b',
  };
  const color = iconColor ?? defaultColors[icon];

  const maxIcons = Math.max(...rows.map((r) => Math.ceil(r.count)), 4);
  const labelW = Math.max(88, Math.max(...rows.map((r) => r.label.length)) * 7.5 + 18);
  const iconStep = 28;
  const r = 10;
  const countW = showCounts ? 46 : 16;
  const W = Math.max(360, labelW + maxIcons * iconStep + countW + 24);
  const top = title ? 36 : 14;
  const rowH = 34;
  const legendH = 34;
  const H = top + rows.length * rowH + legendH + 14;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ maxWidth }}
      className="w-full h-auto block mx-auto select-none"
      role="img"
      aria-label={title ?? 'Képdiagram'}
    >
      <rect x={1} y={1} width={W - 2} height={H - 2} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      {title && (
        <text x={W / 2} y={23} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      <defs>
        {rows.map((row, ri) => {
          const hasHalf = row.count - Math.floor(row.count) >= 0.25;
          if (!hasHalf) return null;
          const full = Math.floor(row.count);
          const cx = labelW + 18 + full * iconStep;
          const cy = top + ri * rowH + rowH / 2;
          return (
            <clipPath key={ri} id={`pic-half-${uid}-${ri}`}>
              <rect x={cx - r - 2} y={cy - r - 2} width={r + 2} height={r * 2 + 4} />
            </clipPath>
          );
        })}
      </defs>

      {rows.map((row, ri) => {
        const y = top + ri * rowH;
        const cy = y + rowH / 2;
        const full = Math.floor(row.count);
        const hasHalf = row.count - full >= 0.25;
        return (
          <g key={ri}>
            <rect
              x={10}
              y={y + 2}
              width={W - 20}
              height={rowH - 4}
              rx={6}
              fill={row.highlight ? SOFT_INDIGO : ri % 2 === 0 ? SOFT_BG : '#ffffff'}
              stroke={row.highlight ? '#c7d2fe' : 'none'}
            />
            <text
              x={labelW - 6}
              y={cy + 4.5}
              textAnchor="end"
              fontSize={12.5}
              fontWeight={row.highlight ? 700 : 600}
              fill={SLATE}
            >
              {row.label}
            </text>
            <line x1={labelW + 2} y1={y + 6} x2={labelW + 2} y2={y + rowH - 6} stroke={GRID} strokeWidth={1.2} />

            {Array.from({ length: full }).map((_, ii) => (
              <g key={ii}>{renderPictogramGlyph(icon, labelW + 18 + ii * iconStep, cy, r, color)}</g>
            ))}

            {hasHalf && (
              <g>
                <g clipPath={`url(#pic-half-${uid}-${ri})`}>
                  {renderPictogramGlyph(icon, labelW + 18 + full * iconStep, cy, r, color)}
                </g>
                <line
                  x1={labelW + 18 + full * iconStep}
                  y1={cy - r * 0.9}
                  x2={labelW + 18 + full * iconStep}
                  y2={cy + r * 0.9}
                  stroke={SLATE}
                  strokeWidth={1.1}
                  strokeDasharray="2 2"
                />
              </g>
            )}

            {showCounts && (
              <text x={W - 18} y={cy + 4.5} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
                {String(row.count).replace('.', ',')} jel
              </text>
            )}
          </g>
        );
      })}

      {/* Jelmagyarázat */}
      <g transform={`translate(14, ${top + rows.length * rowH + 6})`}>
        <rect x={0} y={0} width={W - 28} height={28} rx={7} fill={SOFT_AMBER} stroke="#fde68a" strokeWidth={1.2} />
        <text x={12} y={18} fontSize={11.5} fontWeight={700} fill="#92400e">
          Jelmagyarázat:
        </text>
        <g>{renderPictogramGlyph(icon, 112, 14, 8.5, color)}</g>
        <text x={127} y={18} fontSize={12} fontWeight={600} fill={SLATE}>
          = {legendText}
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Oszlop-, csoportosított és halmozott oszlopdiagram (opcionális csonkított tengellyel)
// ─────────────────────────────────────────────────────────────

export interface BarSeries {
  name: string;
  color?: string;
  /** null = hiányzó oszlop („?” jelöléssel). */
  values: (number | null)[];
}

export function BarChartFigure({
  title,
  yLabel,
  categories,
  series,
  mode = 'single',
  yMin = 0,
  yMax,
  yStep,
  showValues = false,
  showLegend,
  highlightCategory,
  maxWidth = 480,
}: {
  title?: string;
  yLabel?: string;
  categories: string[];
  series: BarSeries[];
  mode?: 'single' | 'grouped' | 'stacked';
  yMin?: number;
  yMax?: number;
  yStep?: number;
  showValues?: boolean;
  showLegend?: boolean;
  highlightCategory?: number;
  maxWidth?: number;
}) {
  const nCat = categories.length;
  const nSer = series.length;
  const isStacked = mode === 'stacked' && nSer > 1;
  const isGrouped = mode === 'grouped' && nSer > 1;
  const legendVisible = showLegend ?? nSer > 1;

  // Max érték meghatározása
  const computedMax = isStacked
    ? Math.max(
        ...categories.map((_, ci) =>
          series.reduce((sum, s) => sum + (s.values[ci] ?? 0), 0),
        ),
        1,
      )
    : Math.max(...series.flatMap((s) => s.values.map((v) => v ?? 0)), 1);

  const step = yStep ?? (computedMax <= 10 ? 2 : computedMax <= 30 ? 5 : computedMax <= 60 ? 10 : 20);
  const maxVal = yMax ?? Math.ceil(computedMax / step) * step;
  const span = Math.max(maxVal - yMin, 1);

  const W = Math.max(380, nCat * (isGrouped ? 76 : 64) + 96);
  const padL = 52;
  const padR = 20;
  const padT = (title ? 34 : 16) + (yLabel ? 14 : 0);
  const padB = 38 + (legendVisible ? 26 : 0);
  const plotH = 165;
  const H = padT + plotH + padB;
  const plotW = W - padL - padR;

  const yOf = (v: number) => padT + plotH - ((v - yMin) / span) * plotH;

  const ticks: number[] = [];
  for (let v = yMin; v <= maxVal + 1e-6; v += step) {
    ticks.push(Math.round(v * 100) / 100);
  }

  const slotW = plotW / nCat;
  const isTruncated = yMin > 0;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ maxWidth }}
      className="w-full h-auto block mx-auto select-none"
      role="img"
      aria-label={title ?? 'Oszlopdiagram'}
    >
      <rect x={1} y={1} width={W - 2} height={H - 2} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />

      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      {yLabel && (
        <text x={padL - 4} y={padT - 8} textAnchor="start" fontSize={10.5} fontWeight={600} fill={MUTED}>
          {yLabel}
        </text>
      )}

      {/* Kiemelt kategória háttér */}
      {highlightCategory !== undefined && highlightCategory >= 0 && highlightCategory < nCat && (
        <rect
          x={padL + highlightCategory * slotW + 3}
          y={padT}
          width={slotW - 6}
          height={plotH}
          rx={5}
          fill={SOFT_AMBER}
        />
      )}

      {/* Rácsvonalak és y-feliratok */}
      {ticks.map((t) => {
        const y = yOf(t);
        return (
          <g key={t}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke={t === yMin ? SLATE : GRID}
              strokeWidth={t === yMin ? 1.5 : 1}
              strokeDasharray={t === yMin ? undefined : '3 3'}
            />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={11} fontWeight={600} fill={MUTED}>
              {String(t).replace('.', ',')}
            </text>
          </g>
        );
      })}

      {/* y-tengely */}
      <line x1={padL} y1={padT - 4} x2={padL} y2={padT + plotH} stroke={SLATE} strokeWidth={1.5} />

      {/* Csonkított tengely cikkcakk jelölés */}
      {isTruncated && (
        <g>
          <rect x={padL - 6} y={padT + plotH - 14} width={12} height={10} fill="#ffffff" />
          <polyline
            points={`${padL - 5},${padT + plotH - 13} ${padL + 5},${padT + plotH - 10} ${padL - 5},${padT + plotH - 7} ${padL + 5},${padT + plotH - 4}`}
            fill="none"
            stroke={ROSE}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Oszlopok */}
      {categories.map((cat, ci) => {
        const slotX = padL + ci * slotW;
        const cx = slotX + slotW / 2;

        if (isStacked) {
          const barW = Math.min(36, slotW * 0.56);
          let acc = yMin;
          return (
            <g key={ci}>
              {series.map((s, si) => {
                const val = s.values[ci];
                if (val === null || val <= 0) return null;
                const yTop = yOf(acc + val);
                const yBot = yOf(acc);
                const h = Math.max(0, yBot - yTop);
                const color = s.color ?? PALETTE[si % PALETTE.length];
                acc += val;
                return (
                  <g key={si}>
                    <rect
                      x={cx - barW / 2}
                      y={yTop}
                      width={barW}
                      height={h}
                      rx={si === series.length - 1 ? 3 : 0}
                      fill={color}
                      opacity={0.9}
                    />
                    {showValues && h >= 15 && (
                      <text
                        x={cx}
                        y={yTop + h / 2 + 4}
                        textAnchor="middle"
                        fontSize={10.5}
                        fontWeight={700}
                        fill="#ffffff"
                      >
                        {String(val).replace('.', ',')}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={cx} y={padT + plotH + 17} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
                {cat}
              </text>
            </g>
          );
        }

        if (isGrouped) {
          const gap = 3;
          const groupW = Math.min(slotW * 0.76, nSer * 24 + (nSer - 1) * gap);
          const barW = (groupW - (nSer - 1) * gap) / nSer;
          const startX = cx - groupW / 2;
          return (
            <g key={ci}>
              {series.map((s, si) => {
                const val = s.values[ci];
                const color = s.color ?? PALETTE[si % PALETTE.length];
                const bx = startX + si * (barW + gap);
                if (val === null) {
                  return (
                    <g key={si}>
                      <rect
                        x={bx}
                        y={padT + plotH - 42}
                        width={barW}
                        height={42}
                        rx={3}
                        fill={SOFT_BG}
                        stroke={MUTED}
                        strokeDasharray="3 2"
                      />
                      <text x={bx + barW / 2} y={padT + plotH - 16} textAnchor="middle" fontSize={13} fontWeight={700} fill={MUTED}>
                        ?
                      </text>
                    </g>
                  );
                }
                const yTop = yOf(val);
                const h = Math.max(0, padT + plotH - yTop);
                return (
                  <g key={si}>
                    <rect x={bx} y={yTop} width={barW} height={h} rx={3} fill={color} opacity={0.9} />
                    {showValues && (
                      <text x={bx + barW / 2} y={yTop - 4} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
                        {String(val).replace('.', ',')}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={cx} y={padT + plotH + 17} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
                {cat}
              </text>
            </g>
          );
        }

        // Single bar
        const val = series[0]?.values[ci] ?? null;
        const barW = Math.min(38, slotW * 0.56);
        const color = series[0]?.color ?? PALETTE[ci % PALETTE.length];
        return (
          <g key={ci}>
            {val === null ? (
              <g>
                <rect
                  x={cx - barW / 2}
                  y={padT + plotH - 48}
                  width={barW}
                  height={48}
                  rx={4}
                  fill={SOFT_BG}
                  stroke={MUTED}
                  strokeWidth={1.4}
                  strokeDasharray="4 3"
                />
                <text x={cx} y={padT + plotH - 19} textAnchor="middle" fontSize={15} fontWeight={700} fill={MUTED}>
                  ?
                </text>
              </g>
            ) : (
              <g>
                <rect
                  x={cx - barW / 2}
                  y={yOf(val)}
                  width={barW}
                  height={Math.max(0, padT + plotH - yOf(val))}
                  rx={4}
                  fill={color}
                  opacity={0.88}
                />
                {showValues && (
                  <text x={cx} y={yOf(val) - 5} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
                    {String(val).replace('.', ',')}
                  </text>
                )}
              </g>
            )}
            <text x={cx} y={padT + plotH + 17} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {cat}
            </text>
          </g>
        );
      })}

      {/* Jelmagyarázat több sorozat esetén */}
      {legendVisible && (
        <g transform={`translate(${padL}, ${padT + plotH + 34})`}>
          {series.map((s, si) => {
            const lx = si * Math.min(130, (W - padL - 16) / series.length);
            const color = s.color ?? PALETTE[si % PALETTE.length];
            return (
              <g key={si} transform={`translate(${lx}, 0)`}>
                <rect x={0} y={-9} width={12} height={12} rx={3} fill={color} />
                <text x={17} y={1} fontSize={11.5} fontWeight={600} fill={SLATE}>
                  {s.name}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Vonaldiagram (1 vagy több adatsorral, kiemelhető szakasszal)
// ─────────────────────────────────────────────────────────────

export interface LineSeries {
  name: string;
  color?: string;
  values: number[];
  dashed?: boolean;
}

export function LineChartFigure({
  title,
  yLabel,
  xLabels,
  series,
  yMin = 0,
  yMax,
  yStep,
  showValues = false,
  highlightSegment,
  maxWidth = 480,
}: {
  title?: string;
  yLabel?: string;
  xLabels: string[];
  series: LineSeries[];
  yMin?: number;
  yMax?: number;
  yStep?: number;
  showValues?: boolean;
  highlightSegment?: { seriesIndex?: number; from: number; to: number; label?: string };
  maxWidth?: number;
}) {
  const n = xLabels.length;
  const allVals = series.flatMap((s) => s.values);
  const rawMax = Math.max(...allVals, yMin + 1);
  const step = yStep ?? (rawMax - yMin <= 12 ? 2 : rawMax - yMin <= 30 ? 5 : 10);
  const maxVal = yMax ?? Math.ceil(rawMax / step) * step;
  const span = Math.max(maxVal - yMin, 1);

  const showLegend = series.length > 1;
  const W = Math.max(400, n * 62 + 84);
  const padL = 50;
  const padR = 26;
  const padT = (title ? 34 : 16) + (yLabel ? 14 : 0);
  const padB = 36 + (showLegend ? 24 : 0);
  const plotH = 160;
  const plotW = W - padL - padR;
  const H = padT + plotH + padB;

  const xOf = (i: number) => (n <= 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW);
  const yOf = (v: number) => padT + plotH - ((v - yMin) / span) * plotH;

  const ticks: number[] = [];
  for (let v = yMin; v <= maxVal + 1e-6; v += step) {
    ticks.push(Math.round(v * 100) / 100);
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ maxWidth }}
      className="w-full h-auto block mx-auto select-none"
      role="img"
      aria-label={title ?? 'Vonaldiagram'}
    >
      <rect x={1} y={1} width={W - 2} height={H - 2} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />

      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      {yLabel && (
        <text x={padL - 4} y={padT - 8} textAnchor="start" fontSize={10.5} fontWeight={600} fill={MUTED}>
          {yLabel}
        </text>
      )}

      {/* Vízszintes rácsvonalak */}
      {ticks.map((t) => {
        const y = yOf(t);
        return (
          <g key={t}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke={t === yMin ? SLATE : GRID}
              strokeWidth={t === yMin ? 1.5 : 1}
              strokeDasharray={t === yMin ? undefined : '3 3'}
            />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={11} fontWeight={600} fill={MUTED}>
              {String(t).replace('.', ',')}
            </text>
          </g>
        );
      })}

      {/* Függőleges rácsvonalak és x-feliratok */}
      {xLabels.map((lbl, i) => {
        const x = xOf(i);
        return (
          <g key={i}>
            <line x1={x} y1={padT} x2={x} y2={padT + plotH} stroke={GRID} strokeWidth={0.9} strokeDasharray="2 3" />
            <text x={x} y={padT + plotH + 17} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {lbl}
            </text>
          </g>
        );
      })}

      <line x1={padL} y1={padT - 4} x2={padL} y2={padT + plotH} stroke={SLATE} strokeWidth={1.5} />

      {/* Kiemelt szakasz */}
      {highlightSegment && (() => {
        const s = series[highlightSegment.seriesIndex ?? 0];
        if (!s) return null;
        const x1 = xOf(highlightSegment.from);
        const y1 = yOf(s.values[highlightSegment.from]);
        const x2 = xOf(highlightSegment.to);
        const y2 = yOf(s.values[highlightSegment.to]);
        return (
          <g>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ROSE} strokeWidth={6} strokeLinecap="round" opacity={0.28} />
            {highlightSegment.label && (
              <g>
                <rect
                  x={(x1 + x2) / 2 - 44}
                  y={Math.min(y1, y2) - 24}
                  width={88}
                  height={18}
                  rx={5}
                  fill={SOFT_ROSE}
                  stroke={ROSE}
                  strokeWidth={1}
                />
                <text
                  x={(x1 + x2) / 2}
                  y={Math.min(y1, y2) - 11.5}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={ROSE}
                >
                  {highlightSegment.label}
                </text>
              </g>
            )}
          </g>
        );
      })()}

      {/* Vonalak és pontok */}
      {series.map((s, si) => {
        const color = s.color ?? PALETTE[si % PALETTE.length];
        const pts = s.values.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
        return (
          <g key={si}>
            <polyline
              points={pts}
              fill="none"
              stroke={color}
              strokeWidth={2.5}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray={s.dashed ? '6 4' : undefined}
            />
            {s.values.map((v, i) => {
              const x = xOf(i);
              const y = yOf(v);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={4.2} fill="#ffffff" stroke={color} strokeWidth={2.3} />
                  {showValues && (
                    <text
                      x={x}
                      y={y - 9}
                      textAnchor="middle"
                      fontSize={10.5}
                      fontWeight={700}
                      fill={color}
                    >
                      {String(v).replace('.', ',')}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Jelmagyarázat */}
      {showLegend && (
        <g transform={`translate(${padL}, ${padT + plotH + 34})`}>
          {series.map((s, si) => {
            const lx = si * 135;
            const color = s.color ?? PALETTE[si % PALETTE.length];
            return (
              <g key={si} transform={`translate(${lx}, 0)`}>
                <line
                  x1={0}
                  y1={-3}
                  x2={18}
                  y2={-3}
                  stroke={color}
                  strokeWidth={2.5}
                  strokeDasharray={s.dashed ? '5 3' : undefined}
                />
                <circle cx={9} cy={-3} r={3.2} fill="#ffffff" stroke={color} strokeWidth={2} />
                <text x={24} y={1} fontSize={11.5} fontWeight={600} fill={SLATE}>
                  {s.name}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Kördiagram (pontos körcikk-ívek, szögek / százalékok / egyedi feliratok)
// ─────────────────────────────────────────────────────────────

export interface PieSlice {
  label: string;
  value: number;
  color?: string;
  /** Ha meg van adva, pontosan ezt írja a körcikkbe (pl. "?", "1/4", "90°", "25%"). */
  displayText?: string;
}

export function PieChartFigure({
  title,
  slices,
  showAngles = false,
  showPercent = false,
  showValues = false,
  showLegend = true,
  totalNote,
  maxWidth = 460,
}: {
  title?: string;
  slices: PieSlice[];
  showAngles?: boolean;
  showPercent?: boolean;
  showValues?: boolean;
  showLegend?: boolean;
  totalNote?: string;
  maxWidth?: number;
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const W = showLegend ? 440 : 280;
  const top = title ? 34 : 14;
  const R = 82;
  const cx = showLegend ? 116 : W / 2;
  const cy = top + R + 12;
  const legendH = slices.length * 24 + (totalNote ? 24 : 0);
  const H = Math.max(top + R * 2 + 28, top + legendH + 24);

  let currentDeg = -90; // 12 órától indulunk
  const computed = slices.map((s, idx) => {
    const deg = (s.value / total) * 360;
    const startDeg = currentDeg;
    const endDeg = currentDeg + deg;
    currentDeg = endDeg;
    return {
      ...s,
      color: s.color ?? PALETTE[idx % PALETTE.length],
      deg,
      startDeg,
      endDeg,
      midDeg: (startDeg + endDeg) / 2,
      pct: Math.round((s.value / total) * 1000) / 10,
    };
  });

  const polar = (deg: number, rad: number) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad };
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ maxWidth }}
      className="w-full h-auto block mx-auto select-none"
      role="img"
      aria-label={title ?? 'Kördiagram'}
    >
      <rect x={1} y={1} width={W - 2} height={H - 2} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />

      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {computed.map((s, i) => {
        const p1 = polar(s.startDeg, R);
        const p2 = polar(s.endDeg, R);
        const largeArc = s.deg > 180 ? 1 : 0;
        const d =
          s.deg >= 359.9
            ? `M ${cx} ${cy - R} A ${R} ${R} 0 1 1 ${cx - 0.01} ${cy - R} Z`
            : `M ${cx} ${cy} L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${R} ${R} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} Z`;

        const labelPos = polar(s.midDeg, s.deg < 36 ? R * 0.72 : R * 0.58);
        let text = s.displayText;
        if (text === undefined) {
          if (showAngles && showPercent) {
            text = `${Math.round(s.deg)}°`;
          } else if (showAngles) {
            text = `${Math.round(s.deg)}°`;
          } else if (showPercent) {
            text = `${String(s.pct).replace('.', ',')}%`;
          } else if (showValues) {
            text = String(s.value).replace('.', ',');
          }
        }

        return (
          <g key={i}>
            <path d={d} fill={s.color} stroke="#ffffff" strokeWidth={2} opacity={0.9} />
            {text && s.deg >= 20 && (
              <text
                x={labelPos.x}
                y={labelPos.y + 4}
                textAnchor="middle"
                fontSize={s.deg < 36 ? 10 : 12}
                fontWeight={700}
                fill="#ffffff"
              >
                {text}
              </text>
            )}
          </g>
        );
      })}

      {/* Jelmagyarázat jobb oldalon */}
      {showLegend && (
        <g transform={`translate(226, ${top + 22})`}>
          {computed.map((s, i) => {
            const extra: string[] = [];
            if (showValues && s.displayText === undefined) extra.push(`${s.value}`);
            if (showPercent && s.displayText === undefined) extra.push(`${String(s.pct).replace('.', ',')}%`);
            if (showAngles && s.displayText === undefined) extra.push(`${Math.round(s.deg)}°`);
            const suffix = extra.length > 0 ? ` (${extra.join(', ')})` : '';
            return (
              <g key={i} transform={`translate(0, ${i * 25})`}>
                <rect x={0} y={-10} width={13} height={13} rx={3} fill={s.color} />
                <text x={20} y={1} fontSize={12} fontWeight={600} fill={SLATE}>
                  {s.label}
                  {suffix && (
                    <tspan fill={MUTED} fontWeight={500}>
                      {suffix}
                    </tspan>
                  )}
                </text>
              </g>
            );
          })}
          {totalNote && (
            <text x={0} y={computed.length * 25 + 10} fontSize={11.5} fontWeight={700} fill={INDIGO}>
              {totalNote}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Félrevezető (csonkított) vs. 0-ról induló oszlopdiagram pár
// ─────────────────────────────────────────────────────────────

export function MisleadingChartPair({
  title = 'Ugyanazok az adatok – két különböző y-tengelyen!',
  categories,
  values,
  truncatedMin,
  yMax,
  yStepLeft,
  yStepRight,
  leftTitle = 'Csonkított tengely (félrevezető)',
  rightTitle = '0-ról induló tengely (valós arány)',
  yLabel,
  maxWidth = 560,
}: {
  title?: string;
  categories: string[];
  values: number[];
  truncatedMin: number;
  yMax: number;
  yStepLeft?: number;
  yStepRight?: number;
  leftTitle?: string;
  rightTitle?: string;
  yLabel?: string;
  maxWidth?: number;
}) {
  const W = 560;
  const H = 248;
  const panelW = 256;
  const panelY = 38;
  const panelH = 198;

  const renderPanel = (
    offsetX: number,
    panelTitle: string,
    yMinVal: number,
    stepVal: number,
    accent: string,
    bgTint: string,
    truncated: boolean,
  ) => {
    const padL = 38;
    const padR = 12;
    const padT = 34;
    const padB = 30;
    const pW = panelW - padL - padR;
    const pH = panelH - padT - padB;
    const span = Math.max(yMax - yMinVal, 1);
    const yOf = (v: number) => padT + pH - ((v - yMinVal) / span) * pH;
    const ticks: number[] = [];
    for (let v = yMinVal; v <= yMax + 1e-6; v += stepVal) {
      ticks.push(Math.round(v * 100) / 100);
    }
    const slotW = pW / categories.length;
    const barW = Math.min(34, slotW * 0.56);

    return (
      <g transform={`translate(${offsetX}, ${panelY})`}>
        <rect x={0} y={0} width={panelW} height={panelH} rx={10} fill={bgTint} stroke={accent} strokeWidth={1.3} />
        <text x={panelW / 2} y={19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={accent}>
          {panelTitle}
        </text>
        {yLabel && (
          <text x={padL - 4} y={padT - 4} fontSize={9.5} fill={MUTED}>
            {yLabel}
          </text>
        )}
        {ticks.map((t) => {
          const y = yOf(t);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={panelW - padR}
                y2={y}
                stroke={t === yMinVal ? SLATE : GRID}
                strokeWidth={t === yMinVal ? 1.3 : 0.9}
                strokeDasharray={t === yMinVal ? undefined : '2 2'}
              />
              <text x={padL - 5} y={y + 3.5} textAnchor="end" fontSize={9.5} fontWeight={600} fill={MUTED}>
                {t}
              </text>
            </g>
          );
        })}
        <line x1={padL} y1={padT - 2} x2={padL} y2={padT + pH} stroke={SLATE} strokeWidth={1.3} />
        {truncated && (
          <polyline
            points={`${padL - 4},${padT + pH - 11} ${padL + 4},${padT + pH - 8} ${padL - 4},${padT + pH - 5} ${padL + 4},${padT + pH - 2}`}
            fill="none"
            stroke={ROSE}
            strokeWidth={1.8}
          />
        )}
        {categories.map((cat, ci) => {
          const cx = padL + ci * slotW + slotW / 2;
          const v = values[ci];
          const yTop = yOf(v);
          const h = Math.max(0, padT + pH - yTop);
          return (
            <g key={ci}>
              <rect
                x={cx - barW / 2}
                y={yTop}
                width={barW}
                height={h}
                rx={3}
                fill={ci === values.length - 1 ? INDIGO : SKY}
                opacity={0.88}
              />
              <text x={cx} y={yTop - 4} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
                {v}
              </text>
              <text x={cx} y={padT + pH + 15} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
                {cat}
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  const stepL = yStepLeft ?? Math.max(1, Math.round((yMax - truncatedMin) / 4));
  const stepR = yStepRight ?? Math.max(1, Math.round(yMax / 4));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ maxWidth }}
      className="w-full h-auto block mx-auto select-none"
      role="img"
      aria-label={title}
    >
      <rect x={1} y={1} width={W - 2} height={H - 2} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>
      {renderPanel(14, leftTitle, truncatedMin, stepL, ROSE, SOFT_ROSE, true)}
      {renderPanel(290, rightTitle, 0, stepR, EMERALD, SOFT_EMERALD, false)}
    </svg>
  );
}
