import { useId } from 'react';

/** 11.3 Középértékek: átlag, medián, módusz, terjedelem – altéma-specifikus SVG-ábrák. */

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

// ─────────────────────────────────────────────────────────────
// 1. Átlag mint „kiegyenlítés / mérleg” oszlopokkal és átlagvonallal
// ─────────────────────────────────────────────────────────────

export interface MeanBarItem {
  label: string;
  /** Ha null, akkor ismeretlen („?”) oszlopként jelenik meg (pl. kvízben). */
  value: number | null;
  /** Opcionális egyedi magasság-referencia „?” oszlophoz. */
  placeholderHeight?: number;
}

export function BalanceMeanFigure({
  items,
  mean,
  meanLabel,
  showBalanceDiffs = false,
  unit = '',
  title,
  footerText,
  maxValue,
  maxWidth = 440,
}: {
  items: MeanBarItem[];
  /** Ha meg van adva, szaggatott átlagvonalat rajzol ezen az értéken. */
  mean?: number;
  meanLabel?: string;
  /** Ha true, megmutatja az átlag feletti többletet (+d) és alatti hiányt (−d). */
  showBalanceDiffs?: boolean;
  unit?: string;
  title?: string;
  footerText?: string;
  maxValue?: number;
  maxWidth?: number;
}) {
  const W = 440;
  const topPad = title ? 36 : 18;
  const chartH = 132;
  const chartBottom = topPad + chartH;
  const bottomPad = footerText ? 54 : 30;
  const H = chartBottom + bottomPad;

  const padL = 42;
  const padR = mean !== undefined ? 74 : 24;
  const plotW = W - padL - padR;

  const numericVals = items
    .map((it) => (it.value !== null ? it.value : (it.placeholderHeight ?? 0)))
    .concat(mean !== undefined ? [mean] : []);
  const computedMax = maxValue ?? Math.max(1, ...numericVals) * 1.18;

  const yOf = (v: number) => chartBottom - (v / computedMax) * chartH;

  const n = items.length;
  const slotW = plotW / Math.max(1, n);
  const barW = Math.min(48, Math.max(22, slotW * 0.62));

  // Y-tengely rácsértékek
  const rawStep = computedMax / 4;
  const niceStep =
    rawStep <= 1
      ? 1
      : rawStep <= 2
        ? 2
        : rawStep <= 5
          ? 5
          : rawStep <= 10
            ? 10
            : Math.ceil(rawStep / 5) * 5;
  const ticks: number[] = [];
  for (let v = 0; v <= computedMax + 0.001; v += niceStep) {
    ticks.push(v);
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Átlag szemléltetése oszlopokkal és átlagvonallal'}
      style={{ maxWidth }}
    >
      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Vízszintes rácsvonalak és y-tengely */}
      {ticks.map((t) => {
        const y = yOf(t);
        return (
          <g key={t}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke={t === 0 ? SLATE : '#e2e8f0'}
              strokeWidth={t === 0 ? 1.4 : 1}
            />
            <text x={padL - 7} y={y + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
              {t}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={topPad} x2={padL} y2={chartBottom} stroke={SLATE} strokeWidth={1.4} />

      {/* Oszlopok */}
      {items.map((item, idx) => {
        const cx = padL + slotW * (idx + 0.5);
        const x = cx - barW / 2;
        const isUnknown = item.value === null;
        const val = isUnknown ? (item.placeholderHeight ?? computedMax * 0.55) : item.value!;
        const y = yOf(val);
        const h = Math.max(2, chartBottom - y);

        const diff = mean !== undefined && !isUnknown ? Number((val - mean).toFixed(2)) : 0;
        const aboveMean = mean !== undefined && !isUnknown && val > mean;
        const belowMean = mean !== undefined && !isUnknown && val < mean;

        return (
          <g key={`${item.label}-${idx}`}>
            {/* Oszlop alaptest */}
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx={4}
              fill={isUnknown ? SOFT_AMBER : SOFT_INDIGO}
              stroke={isUnknown ? AMBER : INDIGO}
              strokeWidth={1.6}
              strokeDasharray={isUnknown ? '4 3' : undefined}
            />

            {/* Átlag feletti többlet kiemelése kiegyenlítés módban */}
            {showBalanceDiffs && aboveMean && mean !== undefined && (
              <rect
                x={x}
                y={y}
                width={barW}
                height={Math.max(0, yOf(mean) - y)}
                rx={3}
                fill={SOFT_EMERALD}
                stroke={EMERALD}
                strokeWidth={1.5}
              />
            )}

            {/* Átlag alatti hiány jelölése szaggatott kerettel */}
            {showBalanceDiffs && belowMean && mean !== undefined && (
              <rect
                x={x}
                y={yOf(mean)}
                width={barW}
                height={Math.max(0, y - yOf(mean))}
                rx={3}
                fill={SOFT_ROSE}
                fillOpacity={0.55}
                stroke={ROSE}
                strokeWidth={1.3}
                strokeDasharray="3 3"
              />
            )}

            {/* Értékfelirat az oszlop tetején */}
            <text
              x={cx}
              y={y - 5}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={700}
              fill={isUnknown ? AMBER : SLATE}
            >
              {isUnknown ? '?' : `${String(val).replace('.', ',')}${unit}`}
            </text>

            {/* +d / −d kiegyenlítés-felirat */}
            {showBalanceDiffs && !isUnknown && diff !== 0 && (
              <text
                x={cx}
                y={aboveMean ? (y + yOf(mean!)) / 2 + 4 : (yOf(mean!) + y) / 2 + 4}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={700}
                fill={aboveMean ? EMERALD : ROSE}
              >
                {diff > 0
                  ? `+${String(diff).replace('.', ',')}`
                  : `−${String(Math.abs(diff)).replace('.', ',')}`}
              </text>
            )}

            {/* Kategória felirat lent */}
            <text x={cx} y={chartBottom + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              {item.label}
            </text>
          </g>
        );
      })}

      {/* Átlagvonal */}
      {mean !== undefined && (
        <g>
          <line
            x1={padL - 4}
            y1={yOf(mean)}
            x2={W - padR + 6}
            y2={yOf(mean)}
            stroke={PURPLE}
            strokeWidth={2.2}
            strokeDasharray="6 4"
          />
          <rect
            x={W - padR + 8}
            y={yOf(mean) - 12}
            width={62}
            height={24}
            rx={6}
            fill={LILAC}
            stroke={PURPLE}
            strokeWidth={1.4}
          />
          <text
            x={W - padR + 39}
            y={yOf(mean) + 4}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={700}
            fill="#4c1d95"
          >
            {meanLabel ?? `átlag: ${String(mean).replace('.', ',')}`}
          </text>
        </g>
      )}

      {/* Lábjegyzet */}
      {footerText && (
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footerText}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Rendezett adatsor – medián (páratlan és páros elemszám)
// ─────────────────────────────────────────────────────────────

export function SortedMedianStrip({
  values,
  highlightMedian = true,
  medianLabel,
  title,
  showIndices = true,
  maxWidth = 440,
}: {
  values: (number | string)[];
  /** Ha false (pl. kvízben), nem emeli ki a középső elem(ek)et. */
  highlightMedian?: boolean;
  /** Opcionális aláírás a középső elem(ek) alatt (pl. „medián = 7” vagy „(6 + 8) : 2 = 7”). */
  medianLabel?: string;
  title?: string;
  showIndices?: boolean;
  maxWidth?: number;
}) {
  const n = values.length;
  const W = 440;
  const topPad = title ? 32 : 14;
  const boxH = 38;
  const hasCallout = highlightMedian && Boolean(medianLabel);
  const H = topPad + boxH + (showIndices ? 22 : 10) + (hasCallout ? 36 : 8);

  const gap = n > 8 ? 5 : 8;
  const maxBoxW = Math.floor((W - 32 - gap * (n - 1)) / Math.max(1, n));
  const boxW = Math.min(48, Math.max(30, maxBoxW));
  const totalW = n * boxW + (n - 1) * gap;
  const startX = (W - totalW) / 2;

  const isOdd = n % 2 === 1;
  const midIndices = isOdd ? [Math.floor(n / 2)] : [n / 2 - 1, n / 2];

  const boxX = (i: number) => startX + i * (boxW + gap);
  const boxY = topPad;

  const midCenterX = isOdd
    ? boxX(midIndices[0]) + boxW / 2
    : (boxX(midIndices[0]) + boxX(midIndices[1]) + boxW) / 2;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Rendezett adatsor a medián meghatározásához'}
      style={{ maxWidth }}
    >
      {title && (
        <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {values.map((val, i) => {
        const x = boxX(i);
        const isMid = highlightMedian && midIndices.includes(i);
        return (
          <g key={i}>
            <rect
              x={x}
              y={boxY}
              width={boxW}
              height={boxH}
              rx={8}
              fill={isMid ? LILAC : '#f8fafc'}
              stroke={isMid ? PURPLE : '#cbd5e1'}
              strokeWidth={isMid ? 2.2 : 1.4}
            />
            <text
              x={x + boxW / 2}
              y={boxY + 24}
              textAnchor="middle"
              fontSize={14}
              fontWeight={isMid ? 800 : 600}
              fill={isMid ? '#4c1d95' : SLATE}
            >
              {typeof val === 'number' ? String(val).replace('.', ',') : val}
            </text>
            {showIndices && (
              <text
                x={x + boxW / 2}
                y={boxY + boxH + 15}
                textAnchor="middle"
                fontSize={10}
                fontWeight={isMid ? 700 : 500}
                fill={isMid ? PURPLE : MUTED}
              >
                {i + 1}.
              </text>
            )}
          </g>
        );
      })}

      {/* Középső elem(ek) összekötő zárójele és medián felirat */}
      {hasCallout && (
        <g>
          {!isOdd ? (
            <path
              d={`M ${boxX(midIndices[0]) + boxW / 2} ${boxY + boxH + (showIndices ? 19 : 6)} L ${boxX(midIndices[0]) + boxW / 2} ${boxY + boxH + (showIndices ? 25 : 12)} L ${boxX(midIndices[1]) + boxW / 2} ${boxY + boxH + (showIndices ? 25 : 12)} L ${boxX(midIndices[1]) + boxW / 2} ${boxY + boxH + (showIndices ? 19 : 6)}`}
              fill="none"
              stroke={PURPLE}
              strokeWidth={1.8}
            />
          ) : (
            <line
              x1={midCenterX}
              y1={boxY + boxH + (showIndices ? 18 : 4)}
              x2={midCenterX}
              y2={boxY + boxH + (showIndices ? 26 : 12)}
              stroke={PURPLE}
              strokeWidth={1.8}
            />
          )}
          <rect
            x={midCenterX - 98}
            y={boxY + boxH + (showIndices ? 27 : 13)}
            width={196}
            height={23}
            rx={6}
            fill={SOFT_EMERALD}
            stroke={EMERALD}
            strokeWidth={1.4}
          />
          <text
            x={midCenterX}
            y={boxY + boxH + (showIndices ? 42.5 : 28.5)}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={700}
            fill="#065f46"
          >
            {medianLabel}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Gyakorisági oszlopok módusz-kiemeléssel (egy- vagy többmóduszú)
// ─────────────────────────────────────────────────────────────

export interface FrequencyBarItem {
  label: string;
  count: number;
}

export function ModeFrequencyBars({
  items,
  highlightModes = true,
  title,
  xAxisLabel,
  yAxisLabel = 'db',
  footerText,
  maxWidth = 440,
}: {
  items: FrequencyBarItem[];
  /** Ha false (pl. kvízben), nem jelöli meg külön színnel a módusz(oka)t. */
  highlightModes?: boolean;
  title?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  footerText?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const topPad = title ? 36 : 18;
  const chartH = 122;
  const chartBottom = topPad + chartH;
  const bottomPad = (xAxisLabel ? 18 : 0) + (footerText ? 26 : 0) + 26;
  const H = chartBottom + bottomPad;

  const padL = 44;
  const padR = 24;
  const plotW = W - padL - padR;

  const maxCount = Math.max(1, ...items.map((it) => it.count));
  const yMax = Math.max(maxCount + 1, Math.ceil(maxCount * 1.2));
  const yOf = (v: number) => chartBottom - (v / yMax) * chartH;

  const n = items.length;
  const slotW = plotW / Math.max(1, n);
  const barW = Math.min(46, Math.max(22, slotW * 0.6));

  const step = yMax <= 6 ? 1 : yMax <= 12 ? 2 : Math.ceil(yMax / 5);
  const ticks: number[] = [];
  for (let v = 0; v <= yMax; v += step) {
    ticks.push(v);
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Gyakorisági oszlopdiagram a módusz meghatározásához'}
      style={{ maxWidth }}
    >
      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Rács */}
      {ticks.map((t) => {
        const y = yOf(t);
        return (
          <g key={t}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke={t === 0 ? SLATE : '#e2e8f0'}
              strokeWidth={t === 0 ? 1.4 : 1}
            />
            <text x={padL - 7} y={y + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
              {t}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={topPad} x2={padL} y2={chartBottom} stroke={SLATE} strokeWidth={1.4} />
      <text x={padL - 8} y={topPad - 4} textAnchor="end" fontSize={10} fontWeight={600} fill={MUTED}>
        {yAxisLabel}
      </text>

      {/* Oszlopok */}
      {items.map((item, i) => {
        const cx = padL + slotW * (i + 0.5);
        const x = cx - barW / 2;
        const y = yOf(item.count);
        const h = Math.max(2, chartBottom - y);
        const isMode = highlightModes && item.count === maxCount;

        return (
          <g key={`${item.label}-${i}`}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx={4}
              fill={isMode ? SOFT_EMERALD : SOFT_INDIGO}
              stroke={isMode ? EMERALD : INDIGO}
              strokeWidth={isMode ? 2.2 : 1.5}
            />
            <text
              x={cx}
              y={y - 5}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={700}
              fill={isMode ? '#065f46' : SLATE}
            >
              {item.count}
            </text>
            {isMode && (
              <text
                x={cx}
                y={y + Math.min(16, h / 2 + 4)}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill="#065f46"
              >
                módusz
              </text>
            )}
            <text x={cx} y={chartBottom + 16} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {item.label}
            </text>
          </g>
        );
      })}

      {xAxisLabel && (
        <text
          x={padL + plotW / 2}
          y={chartBottom + 33}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={600}
          fill={MUTED}
        >
          {xAxisLabel}
        </text>
      )}

      {footerText && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footerText}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Számegyenes min–max terjedelemmel és kiugró érték hatásával
// ─────────────────────────────────────────────────────────────

export function RangeAndOutlierLine({
  values,
  minTick,
  maxTick,
  tickStep,
  showRange = true,
  rangeLabel,
  meanValue,
  medianValue,
  outlierValue,
  title,
  footerText,
  maxWidth = 440,
}: {
  values: number[];
  minTick?: number;
  maxTick?: number;
  tickStep?: number;
  showRange?: boolean;
  rangeLabel?: string;
  meanValue?: number;
  medianValue?: number;
  outlierValue?: number;
  title?: string;
  footerText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `rng-arrow-${uid}`;
  const W = 440;
  const padL = 28;
  const padR = 28;
  const lineW = W - padL - padR;

  const dataMin = Math.min(...values);
  const dataMax = Math.max(...values);
  const lo = minTick ?? Math.floor(dataMin - 1);
  const hi = maxTick ?? Math.ceil(dataMax + 1);
  const span = Math.max(1, hi - lo);
  const xOf = (v: number) => padL + ((v - lo) / span) * lineW;

  const hasMarkers = meanValue !== undefined || medianValue !== undefined;
  const topPad = title ? 30 : 12;
  const rangeBandY = topPad + (showRange ? 26 : 4);
  const axisY = rangeBandY + 34;
  const H = axisY + (hasMarkers ? 56 : 28) + (footerText ? 22 : 0);

  // Gyakoriság ugyanazon az értéken -> függőleges pöttyhalmozás (dot plot)
  const counts = new Map<number, number>();
  const plotted = values.map((v) => {
    const c = counts.get(v) ?? 0;
    counts.set(v, c + 1);
    return { v, stack: c };
  });

  const autoStep = span <= 12 ? 1 : span <= 25 ? 2 : span <= 60 ? 5 : 10;
  const step = tickStep ?? autoStep;
  const ticks: number[] = [];
  for (let t = lo; t <= hi + 0.001; t += step) {
    ticks.push(Number(t.toFixed(2)));
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Számegyenes a terjedelem és a középértékek szemléltetésére'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 8 8" refX={6} refY={4} markerWidth={5} markerHeight={5} orient="auto-start-reverse">
          <path d="M 0 1 L 7 4 L 0 7 z" fill={AMBER} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Terjedelem ív / sáv min és max között */}
      {showRange && (
        <g>
          <line
            x1={xOf(dataMin)}
            y1={rangeBandY}
            x2={xOf(dataMax)}
            y2={rangeBandY}
            stroke={AMBER}
            strokeWidth={2}
            markerStart={`url(#${arrowId})`}
            markerEnd={`url(#${arrowId})`}
          />
          <line
            x1={xOf(dataMin)}
            y1={rangeBandY}
            x2={xOf(dataMin)}
            y2={axisY - 6}
            stroke={AMBER}
            strokeWidth={1.2}
            strokeDasharray="3 3"
          />
          <line
            x1={xOf(dataMax)}
            y1={rangeBandY}
            x2={xOf(dataMax)}
            y2={axisY - 6}
            stroke={AMBER}
            strokeWidth={1.2}
            strokeDasharray="3 3"
          />
          <rect
            x={(xOf(dataMin) + xOf(dataMax)) / 2 - 74}
            y={rangeBandY - 20}
            width={148}
            height={19}
            rx={5}
            fill={SOFT_AMBER}
            stroke={AMBER}
            strokeWidth={1.2}
          />
          <text
            x={(xOf(dataMin) + xOf(dataMax)) / 2}
            y={rangeBandY - 7}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={700}
            fill="#92400e"
          >
            {rangeLabel ??
              `terjedelem = ${String(dataMax).replace('.', ',')} − ${String(dataMin).replace('.', ',')} = ${String(Number((dataMax - dataMin).toFixed(2))).replace('.', ',')}`}
          </text>
        </g>
      )}

      {/* Számegyenes */}
      <line x1={padL - 8} y1={axisY} x2={W - padR + 8} y2={axisY} stroke={SLATE} strokeWidth={1.8} />
      {ticks.map((t) => {
        const x = xOf(t);
        return (
          <g key={t}>
            <line x1={x} y1={axisY - 4} x2={x} y2={axisY + 4} stroke={SLATE} strokeWidth={1.3} />
            <text x={x} y={axisY + 17} textAnchor="middle" fontSize={10} fill={MUTED}>
              {String(t).replace('.', ',')}
            </text>
          </g>
        );
      })}

      {/* Adatpontok */}
      {plotted.map((pt, i) => {
        const isOutlier = outlierValue !== undefined && pt.v === outlierValue;
        const cx = xOf(pt.v);
        const cy = axisY - 10 - pt.stack * 11;
        return (
          <g key={`${pt.v}-${i}`}>
            <circle
              cx={cx}
              cy={cy}
              r={isOutlier ? 6 : 4.8}
              fill={isOutlier ? SOFT_ROSE : SOFT_INDIGO}
              stroke={isOutlier ? ROSE : INDIGO}
              strokeWidth={isOutlier ? 2.2 : 1.7}
            />
            {isOutlier && pt.stack === 0 && (
              <text x={cx} y={cy - 10} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
                kiugró ({String(pt.v).replace('.', ',')})
              </text>
            )}
          </g>
        );
      })}

      {/* Medián és átlag jelző háromszögek a tengely alatt */}
      {medianValue !== undefined && (
        <g>
          <polygon
            points={`${xOf(medianValue)},${axisY + 21} ${xOf(medianValue) - 5},${axisY + 30} ${xOf(medianValue) + 5},${axisY + 30}`}
            fill={EMERALD}
          />
          <text
            x={Math.max(54, Math.min(W - 54, xOf(medianValue)))}
            y={axisY + 43}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={700}
            fill={EMERALD}
          >
            medián: {String(medianValue).replace('.', ',')}
          </text>
        </g>
      )}
      {meanValue !== undefined && (
        <g>
          <polygon
            points={`${xOf(meanValue)},${axisY + 21} ${xOf(meanValue) - 5},${axisY + 30} ${xOf(meanValue) + 5},${axisY + 30}`}
            fill={PURPLE}
          />
          <text
            x={Math.max(54, Math.min(W - 54, xOf(meanValue)))}
            y={
              medianValue !== undefined && Math.abs(xOf(meanValue) - xOf(medianValue)) < 75
                ? axisY + 55
                : axisY + 43
            }
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={700}
            fill={PURPLE}
          >
            átlag: {String(meanValue).replace('.', ',')}
          </text>
        </g>
      )}

      {footerText && (
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footerText}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Gyakorisági / súlyozott átlag táblázat
// ─────────────────────────────────────────────────────────────

export interface WeightedRow {
  value: string;
  frequency: string;
  product?: string;
  highlight?: boolean;
}

export function WeightedMeanTable({
  headers = ['Érték (x)', 'Gyakoriság (db)', 'Szorzat (x · db)'],
  rows,
  totalFrequency,
  totalProduct,
  showProductCol = true,
  title,
  footerText,
  maxWidth = 440,
}: {
  headers?: [string, string] | [string, string, string];
  rows: WeightedRow[];
  totalFrequency?: string;
  totalProduct?: string;
  showProductCol?: boolean;
  title?: string;
  footerText?: string;
  maxWidth?: number;
}) {
  const cols = showProductCol ? 3 : 2;
  const W = 440;
  const padX = 16;
  const tableW = W - padX * 2;
  const colW = tableW / cols;
  const topPad = title ? 32 : 10;
  const rowH = 29;
  const hasTotal = Boolean(totalFrequency || totalProduct);
  const totalRows = 1 + rows.length + (hasTotal ? 1 : 0);
  const tableH = totalRows * rowH;
  const H = topPad + tableH + (footerText ? 30 : 12);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Gyakorisági táblázat a súlyozott átlag kiszámításához'}
      style={{ maxWidth }}
    >
      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Táblázat kerete */}
      <rect
        x={padX}
        y={topPad}
        width={tableW}
        height={tableH}
        rx={8}
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth={1.4}
      />

      {/* Fejléc háttér */}
      <rect x={padX} y={topPad} width={tableW} height={rowH} rx={8} fill={SOFT_INDIGO} />
      <rect x={padX} y={topPad + rowH - 8} width={tableW} height={8} fill={SOFT_INDIGO} />

      {/* Fejléc szövegek */}
      {headers.slice(0, cols).map((h, ci) => (
        <text
          key={h}
          x={padX + colW * (ci + 0.5)}
          y={topPad + 19}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={700}
          fill="#312e81"
        >
          {h}
        </text>
      ))}

      {/* Adatsorok */}
      {rows.map((row, ri) => {
        const y = topPad + (ri + 1) * rowH;
        const cells = showProductCol
          ? [row.value, row.frequency, row.product ?? '']
          : [row.value, row.frequency];
        return (
          <g key={ri}>
            {row.highlight && (
              <rect x={padX + 1} y={y} width={tableW - 2} height={rowH} fill={LILAC} />
            )}
            <line x1={padX} y1={y} x2={padX + tableW} y2={y} stroke="#e2e8f0" strokeWidth={1} />
            {cells.map((cell, ci) => (
              <text
                key={ci}
                x={padX + colW * (ci + 0.5)}
                y={y + 19}
                textAnchor="middle"
                fontSize={12}
                fontWeight={ci === 2 || row.highlight ? 700 : 500}
                fill={cell === '?' ? AMBER : row.highlight ? '#4c1d95' : SLATE}
              >
                {cell}
              </text>
            ))}
          </g>
        );
      })}

      {/* Összesen sor */}
      {hasTotal && (
        <g>
          {(() => {
            const y = topPad + (rows.length + 1) * rowH;
            return (
              <>
                <rect x={padX + 1} y={y} width={tableW - 2} height={rowH - 1} rx={6} fill={SOFT_EMERALD} />
                <line x1={padX} y1={y} x2={padX + tableW} y2={y} stroke={EMERALD} strokeWidth={1.5} />
                <text
                  x={padX + colW * 0.5}
                  y={y + 19}
                  textAnchor="middle"
                  fontSize={11.5}
                  fontWeight={800}
                  fill="#065f46"
                >
                  Összesen
                </text>
                <text
                  x={padX + colW * 1.5}
                  y={y + 19}
                  textAnchor="middle"
                  fontSize={12}
                  fontWeight={800}
                  fill="#065f46"
                >
                  {totalFrequency ?? ''}
                </text>
                {showProductCol && (
                  <text
                    x={padX + colW * 2.5}
                    y={y + 19}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={800}
                    fill="#065f46"
                  >
                    {totalProduct ?? ''}
                  </text>
                )}
              </>
            );
          })()}
        </g>
      )}

      {/* Oszlopelválasztók */}
      {Array.from({ length: cols - 1 }).map((_, ci) => {
        const x = padX + colW * (ci + 1);
        return (
          <line key={ci} x1={x} y1={topPad} x2={x} y2={topPad + tableH} stroke="#cbd5e1" strokeWidth={1} />
        );
      })}

      {footerText && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          {footerText}
        </text>
      )}
    </svg>
  );
}
