import { useId } from 'react';

/** 6.5 Lineáris függvények – altéma-specifikus egyedi SVG koordináta-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const GRID_MAJOR = '#cbd5e1';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const SOFT_ROSE = '#ffe4e6';
const SOFT_EMERALD = '#d1fae5';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_AMBER = '#fef3c7';

export interface LinearLineSpec {
  /** Meredekség (a). */
  a: number;
  /** y-tengelymetszet (b). */
  b: number;
  /** Címke a grafikon mellett (pl. "f" vagy "f(x) = 2x − 1"). */
  label?: string;
  /** Vonalszín. */
  color?: string;
  /** Szaggatott vonal (pl. segédvonal). */
  dashed?: boolean;
  /** Hol jelenjen meg a címke x-koordinátája (ha nincs megadva, automatikus). */
  labelX?: number;
  /** Címke függőleges eltolása pixelben. */
  labelDy?: number;
}

export interface LinearPointSpec {
  x: number;
  y: number;
  label?: string;
  color?: string;
  dx?: number;
  dy?: number;
  hollow?: boolean;
}

export interface SlopeStepSpec {
  /** Kezdőpont x-koordinátája a lépcsőhöz (alapértelmezett: 0). */
  fromX?: number;
  /** Vízszintes lépés (alapértelmezett: 1). */
  dx?: number;
  /** Az egyenes meredeksége (a) és tengelymetszete (b). */
  a: number;
  b: number;
  /** Vízszintes felirat (pl. "+1"). */
  dxLabel?: string;
  /** Függőleges felirat (pl. "+2" vagy "−1"). */
  dyLabel?: string;
  color?: string;
}

interface GridBounds {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

function makeMapper(bounds: GridBounds, plotLeft: number, plotTop: number, plotW: number, plotH: number) {
  const toX = (x: number) => plotLeft + ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * plotW;
  const toY = (y: number) => plotTop + ((bounds.yMax - y) / (bounds.yMax - bounds.yMin)) * plotH;
  return { toX, toY };
}

function renderGridAndAxes(
  bounds: GridBounds,
  plotLeft: number,
  plotTop: number,
  plotW: number,
  plotH: number,
  tickStep = 1,
) {
  const { toX, toY } = makeMapper(bounds, plotLeft, plotTop, plotW, plotH);
  const xs: number[] = [];
  for (let x = Math.ceil(bounds.xMin); x <= Math.floor(bounds.xMax); x += 1) xs.push(x);
  const ys: number[] = [];
  for (let y = Math.ceil(bounds.yMin); y <= Math.floor(bounds.yMax); y += 1) ys.push(y);

  const axisX = toX(0);
  const axisY = toY(0);
  const hasXAxis = bounds.yMin <= 0 && bounds.yMax >= 0;
  const hasYAxis = bounds.xMin <= 0 && bounds.xMax >= 0;

  return (
    <g>
      {/* Rács */}
      {xs.map((x) => (
        <line
          key={`gx-${x}`}
          x1={toX(x)}
          y1={plotTop}
          x2={toX(x)}
          y2={plotTop + plotH}
          stroke={x === 0 ? GRID_MAJOR : GRID}
          strokeWidth={1}
        />
      ))}
      {ys.map((y) => (
        <line
          key={`gy-${y}`}
          x1={plotLeft}
          y1={toY(y)}
          x2={plotLeft + plotW}
          y2={toY(y)}
          stroke={y === 0 ? GRID_MAJOR : GRID}
          strokeWidth={1}
        />
      ))}

      {/* x-tengely */}
      {hasXAxis && (
        <g>
          <line x1={plotLeft - 4} y1={axisY} x2={plotLeft + plotW + 10} y2={axisY} stroke={SLATE} strokeWidth={1.7} />
          <polygon
            points={`${plotLeft + plotW + 14},${axisY} ${plotLeft + plotW + 5},${axisY - 4} ${plotLeft + plotW + 5},${axisY + 4}`}
            fill={SLATE}
          />
          <text x={plotLeft + plotW + 16} y={axisY + 4} fontSize={12} fontWeight={800} fill={SLATE}>
            x
          </text>
        </g>
      )}

      {/* y-tengely */}
      {hasYAxis && (
        <g>
          <line x1={axisX} y1={plotTop + plotH + 4} x2={axisX} y2={plotTop - 10} stroke={SLATE} strokeWidth={1.7} />
          <polygon
            points={`${axisX},${plotTop - 14} ${axisX - 4},${plotTop - 5} ${axisX + 4},${plotTop - 5}`}
            fill={SLATE}
          />
          <text x={axisX + 8} y={plotTop - 7} fontSize={12} fontWeight={800} fill={SLATE}>
            y
          </text>
        </g>
      )}

      {/* Beosztások az x-tengelyen */}
      {hasXAxis &&
        xs.map((x) => {
          if (x === 0 || x % tickStep !== 0) return null;
          const px = toX(x);
          const labelY = axisY + 14 > plotTop + plotH + 14 ? axisY - 7 : axisY + 14;
          return (
            <g key={`tx-${x}`}>
              <line x1={px} y1={axisY - 3} x2={px} y2={axisY + 3} stroke={SLATE} strokeWidth={1.3} />
              <text x={px} y={labelY} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
                {x}
              </text>
            </g>
          );
        })}

      {/* Beosztások az y-tengelyen */}
      {hasYAxis &&
        ys.map((y) => {
          if (y === 0 || y % tickStep !== 0) return null;
          const py = toY(y);
          const labelX = axisX - 7 < plotLeft - 4 ? axisX + 10 : axisX - 7;
          const anchor = axisX - 7 < plotLeft - 4 ? 'start' : 'end';
          return (
            <g key={`ty-${y}`}>
              <line x1={axisX - 3} y1={py} x2={axisX + 3} y2={py} stroke={SLATE} strokeWidth={1.3} />
              <text x={labelX} y={py + 3.5} textAnchor={anchor} fontSize={10} fontWeight={600} fill={MUTED}>
                {y}
              </text>
            </g>
          );
        })}

      {/* Origó címke */}
      {hasXAxis && hasYAxis && (
        <text x={axisX - 6} y={axisY + 13} textAnchor="end" fontSize={10} fontWeight={700} fill={MUTED}>
          0
        </text>
      )}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Általános lineáris függvény grafikon (1 vagy 2 egyenes, meredekségi lépcső, pontok)
// ─────────────────────────────────────────────────────────────

export function LinearGraphFigure({
  title = 'Lineáris függvény grafikonja',
  ariaLabel,
  lines,
  points = [],
  slopeStep,
  bounds = { xMin: -4, xMax: 5, yMin: -3, yMax: 6 },
  tickStep = 1,
  footer,
  maxWidth = 450,
}: {
  title?: string;
  ariaLabel?: string;
  lines: LinearLineSpec[];
  points?: LinearPointSpec[];
  slopeStep?: SlopeStepSpec;
  bounds?: GridBounds;
  tickStep?: number;
  footer?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `lg-clip-${uid}`;

  const W = 450;
  const plotLeft = 36;
  const plotTop = title ? 40 : 24;
  const plotW = 382;
  const plotH = 236;
  const H = plotTop + plotH + (footer ? 52 : 24);

  const { toX, toY } = makeMapper(bounds, plotLeft, plotTop, plotW, plotH);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={plotLeft} y={plotTop} width={plotW} height={plotH} />
        </clipPath>
      </defs>

      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {renderGridAndAxes(bounds, plotLeft, plotTop, plotW, plotH, tickStep)}

      {/* Egyenesek a vágómaszkon belül */}
      <g clipPath={`url(#${clipId})`}>
        {lines.map((ln, idx) => {
          const x1 = bounds.xMin - 1;
          const y1 = ln.a * x1 + ln.b;
          const x2 = bounds.xMax + 1;
          const y2 = ln.a * x2 + ln.b;
          const color = ln.color ?? (idx === 0 ? INDIGO : ROSE);
          return (
            <line
              key={`ln-${idx}`}
              x1={toX(x1)}
              y1={toY(y1)}
              x2={toX(x2)}
              y2={toY(y2)}
              stroke={color}
              strokeWidth={2.6}
              strokeDasharray={ln.dashed ? '6 4' : undefined}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Meredekségi lépcsőháromszög */}
      {slopeStep && (() => {
        const x0 = slopeStep.fromX ?? 0;
        const dx = slopeStep.dx ?? 1;
        const x1 = x0 + dx;
        const y0 = slopeStep.a * x0 + slopeStep.b;
        const y1 = slopeStep.a * x1 + slopeStep.b;
        const px0 = toX(x0);
        const py0 = toY(y0);
        const px1 = toX(x1);
        const py1 = toY(y1);
        const color = slopeStep.color ?? EMERALD;
        const dxLabel = slopeStep.dxLabel ?? (dx > 0 ? `+${dx}` : `${dx}`);
        const dyVal = Number((y1 - y0).toFixed(2));
        const dyStr = Number.isInteger(dyVal) ? `${dyVal}` : `${dyVal}`.replace('.', ',');
        const dyLabel = slopeStep.dyLabel ?? (dyVal > 0 ? `+${dyStr}` : dyStr);

        return (
          <g>
            <line x1={px0} y1={py0} x2={px1} y2={py0} stroke={color} strokeWidth={2.2} strokeDasharray="4 3" />
            <line x1={px1} y1={py0} x2={px1} y2={py1} stroke={color} strokeWidth={2.2} strokeDasharray="4 3" />
            <circle cx={px0} cy={py0} r={3.5} fill={color} />
            <circle cx={px1} cy={py1} r={3.5} fill={color} />
            <rect x={(px0 + px1) / 2 - 15} y={dyVal >= 0 ? py0 + 4 : py0 - 20} width={30} height={16} rx={4} fill={SOFT_EMERALD} stroke={color} strokeWidth={1} />
            <text x={(px0 + px1) / 2} y={dyVal >= 0 ? py0 + 15.5 : py0 - 8.5} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#065f46">
              {dxLabel}
            </text>
            <rect x={px1 + 5} y={(py0 + py1) / 2 - 8} width={34} height={16} rx={4} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1} />
            <text x={px1 + 22} y={(py0 + py1) / 2 + 3.5} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#92400e">
              {dyLabel}
            </text>
          </g>
        );
      })()}

      {/* Egyenesek címkéi */}
      {lines.map((ln, idx) => {
        if (!ln.label) return null;
        const color = ln.color ?? (idx === 0 ? INDIGO : ROSE);
        let lx = ln.labelX;
        if (lx === undefined) {
          // Keressünk egy kényelmes x értéket, ahol az y a belső tartományba esik
          const candidates = [bounds.xMax - 1.2, bounds.xMin + 1.2, (bounds.xMin + bounds.xMax) / 2, 0];
          lx = candidates.find((cx) => {
            const cy = ln.a * cx + ln.b;
            return cy >= bounds.yMin + 0.8 && cy <= bounds.yMax - 0.8;
          }) ?? 0;
        }
        const ly = ln.a * lx + ln.b;
        const px = Math.min(plotLeft + plotW - 18, Math.max(plotLeft + 18, toX(lx)));
        const py = Math.min(plotTop + plotH - 12, Math.max(plotTop + 14, toY(ly))) + (ln.labelDy ?? -10);
        return (
          <g key={`lbl-${idx}`}>
            <rect x={px - 10} y={py - 11} width={Math.max(20, ln.label.length * 7.2 + 8)} height={16} rx={4} fill="#ffffff" fillOpacity={0.92} stroke={color} strokeWidth={1} />
            <text x={px - 6 + Math.max(20, ln.label.length * 7.2 + 8) / 2 - 4} y={py + 0.5} textAnchor="middle" fontSize={11} fontWeight={800} fill={color}>
              {ln.label}
            </text>
          </g>
        );
      })}

      {/* Kiemelt pontok */}
      {points.map((pt, idx) => {
        const px = toX(pt.x);
        const py = toY(pt.y);
        const color = pt.color ?? PURPLE;
        return (
          <g key={`pt-${idx}`}>
            <circle
              cx={px}
              cy={py}
              r={4.8}
              fill={pt.hollow ? '#ffffff' : color}
              stroke={pt.hollow ? color : '#ffffff'}
              strokeWidth={pt.hollow ? 2.2 : 1.5}
            />
            {pt.label && (
              <text
                x={px + (pt.dx ?? 8)}
                y={py + (pt.dy ?? -8)}
                fontSize={11}
                fontWeight={800}
                fill={color}
              >
                {pt.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Alsó összegző sáv */}
      {footer && (
        <g>
          <rect
            x={16}
            y={plotTop + plotH + 14}
            width={W - 32}
            height={28}
            rx={7}
            fill={SOFT_INDIGO}
            stroke={INDIGO}
            strokeWidth={1.2}
          />
          <text x={W / 2} y={plotTop + plotH + 32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#312e81">
            {footer}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Meredekségek és párhuzamos egyenesek összehasonlítása (2 paneles ábra)
// ─────────────────────────────────────────────────────────────

export function SlopeComparisonFigure({
  title = 'A meredekség előjele és a párhuzamos egyenesek',
  ariaLabel,
  hideSlopes = false,
  maxWidth = 460,
}: {
  title?: string;
  ariaLabel?: string;
  hideSlopes?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipLeft = `sc-l-${uid}`;
  const clipRight = `sc-r-${uid}`;

  const W = 460;
  const H = 248;

  const leftBounds: GridBounds = { xMin: -3, xMax: 3, yMin: -3, yMax: 3 };
  const rightBounds: GridBounds = { xMin: -3, xMax: 3, yMin: -3, yMax: 4 };

  const lLeft = 22;
  const rLeft = 246;
  const pTop = 52;
  const pW = 192;
  const pH = 160;

  const lMap = makeMapper(leftBounds, lLeft, pTop, pW, pH);
  const rMap = makeMapper(rightBounds, rLeft, pTop, pW, pH);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipLeft}>
          <rect x={lLeft} y={pTop} width={pW} height={pH} />
        </clipPath>
        <clipPath id={clipRight}>
          <rect x={rLeft} y={pTop} width={pW} height={pH} />
        </clipPath>
      </defs>

      <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal panel: a > 0, a < 0, a = 0 */}
      <text x={lLeft + pW / 2} y={38} textAnchor="middle" fontSize={11} fontWeight={800} fill={INDIGO}>
        Növekvő, csökkenő és állandó
      </text>
      {renderGridAndAxes(leftBounds, lLeft, pTop, pW, pH, 2)}
      <g clipPath={`url(#${clipLeft})`}>
        {/* a > 0: y = x */}
        <line x1={lMap.toX(-3)} y1={lMap.toY(-3)} x2={lMap.toX(3)} y2={lMap.toY(3)} stroke={EMERALD} strokeWidth={2.4} />
        {/* a < 0: y = -x + 1 */}
        <line x1={lMap.toX(-3)} y1={lMap.toY(4)} x2={lMap.toX(3)} y2={lMap.toY(-2)} stroke={ROSE} strokeWidth={2.4} />
        {/* a = 0: y = -1 */}
        <line x1={lMap.toX(-3)} y1={lMap.toY(-1)} x2={lMap.toX(3)} y2={lMap.toY(-1)} stroke={AMBER} strokeWidth={2.4} />
      </g>
      <text
        x={lLeft + pW - 4}
        y={pTop + 14}
        textAnchor="end"
        fontSize={10}
        fontWeight={800}
        fill={EMERALD}
        stroke="#ffffff"
        strokeWidth={3.5}
        paintOrder="stroke"
      >
        {hideSlopes ? 'f' : 'a > 0 (növekszik)'}
      </text>
      <text
        x={lLeft + 4}
        y={pTop + 34}
        textAnchor="start"
        fontSize={10}
        fontWeight={800}
        fill={ROSE}
        stroke="#ffffff"
        strokeWidth={3.5}
        paintOrder="stroke"
      >
        {hideSlopes ? 'g' : 'a < 0 (csökken)'}
      </text>
      <text
        x={lLeft + pW * 0.59}
        y={lMap.toY(-1) + 15}
        textAnchor="middle"
        fontSize={10}
        fontWeight={800}
        fill="#b45309"
        stroke="#ffffff"
        strokeWidth={3.5}
        paintOrder="stroke"
      >
        {hideSlopes ? 'h' : 'a = 0 (vízszintes)'}
      </text>

      {/* Jobb panel: párhuzamos egyenesek */}
      <text x={rLeft + pW / 2} y={38} textAnchor="middle" fontSize={11} fontWeight={800} fill={PURPLE}>
        Párhuzamos egyenesek (azonos a)
      </text>
      {renderGridAndAxes(rightBounds, rLeft, pTop, pW, pH, 2)}
      <g clipPath={`url(#${clipRight})`}>
        {/* y = x + 2 */}
        <line x1={rMap.toX(-3)} y1={rMap.toY(-1)} x2={rMap.toX(3)} y2={rMap.toY(5)} stroke={INDIGO} strokeWidth={2.4} />
        {/* y = x - 1 */}
        <line x1={rMap.toX(-3)} y1={rMap.toY(-4)} x2={rMap.toX(3)} y2={rMap.toY(2)} stroke={PURPLE} strokeWidth={2.4} />
      </g>
      <circle cx={rMap.toX(0)} cy={rMap.toY(2)} r={3.8} fill={INDIGO} />
      <circle cx={rMap.toX(0)} cy={rMap.toY(-1)} r={3.8} fill={PURPLE} />
      <text x={rLeft + 8} y={pTop + 18} fontSize={10.5} fontWeight={800} fill={INDIGO}>
        {hideSlopes ? 'e₁' : 'y = x + 2'}
      </text>
      <text x={rLeft + pW - 6} y={pTop + pH - 10} textAnchor="end" fontSize={10.5} fontWeight={800} fill={PURPLE}>
        {hideSlopes ? 'e₂' : 'y = x − 1'}
      </text>

      <text x={W / 2} y={236} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        {hideSlopes
          ? 'Figyeld meg az egyenesek irányát és tengelymetszeteit!'
          : 'Azonos meredekség (a₁ = a₂) és eltérő b esetén az egyenesek párhuzamosak.'}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Tengelyekkel bezárt háromszög területe
// ─────────────────────────────────────────────────────────────

export function InterceptTriangleFigure({
  title = 'Az egyenes és a tengelyek által közrezárt háromszög',
  ariaLabel,
  a = -0.5,
  b = 3,
  bounds = { xMin: -2, xMax: 7, yMin: -2, yMax: 5 },
  lineLabel = 'f',
  hideUnknown = false,
  hideIntercepts = false,
  maxWidth = 450,
}: {
  title?: string;
  ariaLabel?: string;
  a?: number;
  b?: number;
  bounds?: GridBounds;
  lineLabel?: string;
  hideUnknown?: boolean;
  hideIntercepts?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `it-clip-${uid}`;

  const W = 450;
  const plotLeft = 36;
  const plotTop = 38;
  const plotW = 382;
  const plotH = 224;
  const H = 316;

  const { toX, toY } = makeMapper(bounds, plotLeft, plotTop, plotW, plotH);

  const x0 = -b / a;
  const ox = toX(0);
  const oy = toY(0);
  const pxX = toX(x0);
  const pyY = toY(b);

  const legX = Math.abs(x0);
  const legY = Math.abs(b);
  const area = (legX * legY) / 2;
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : `${Number(n.toFixed(2))}`.replace('.', ','));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={plotLeft} y={plotTop} width={plotW} height={plotH} />
        </clipPath>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {renderGridAndAxes(bounds, plotLeft, plotTop, plotW, plotH, 1)}

      {/* Besatírozott derékszögű háromszög */}
      <polygon
        points={`${ox},${oy} ${pxX},${oy} ${ox},${pyY}`}
        fill={hideUnknown ? 'rgba(225, 29, 72, 0.14)' : 'rgba(124, 58, 237, 0.16)'}
        stroke={hideUnknown ? ROSE : PURPLE}
        strokeWidth={1.6}
      />

      {/* Derékszög jelölés az origónál */}
      <rect
        x={x0 >= 0 ? ox : ox - 10}
        y={b >= 0 ? oy - 10 : oy}
        width={10}
        height={10}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.3}
      />

      {/* Az egyenes */}
      <g clipPath={`url(#${clipId})`}>
        <line
          x1={toX(bounds.xMin - 1)}
          y1={toY(a * (bounds.xMin - 1) + b)}
          x2={toX(bounds.xMax + 1)}
          y2={toY(a * (bounds.xMax + 1) + b)}
          stroke={INDIGO}
          strokeWidth={2.7}
        />
      </g>

      {/* Metszéspontok */}
      <circle cx={ox} cy={pyY} r={4.8} fill={EMERALD} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={pxX} cy={oy} r={4.8} fill={AMBER} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={ox} cy={oy} r={4} fill={SLATE} />

      <text x={ox + (x0 >= 0 ? 8 : -52)} y={pyY - 8} fontSize={11} fontWeight={800} fill={EMERALD}>
        {hideIntercepts ? '(0; ?)' : `(0; ${fmt(b)})`}
      </text>
      <text x={pxX - 6} y={oy + (b >= 0 ? 18 : -10)} textAnchor="middle" fontSize={11} fontWeight={800} fill="#b45309">
        {hideIntercepts ? '(?; 0)' : `(${fmt(x0)}; 0)`}
      </text>

      {/* Befogók felirata */}
      <text
        x={(ox + pxX) / 2}
        y={oy + (b >= 0 ? -7 : 15)}
        textAnchor="middle"
        fontSize={11}
        fontWeight={800}
        fill={hideUnknown ? ROSE : PURPLE}
      >
        {hideIntercepts ? 'a = ?' : `|x₀| = ${fmt(legX)}`}
      </text>
      <text
        x={ox + (x0 >= 0 ? -10 : 10)}
        y={(oy + pyY) / 2 + 4}
        textAnchor={x0 >= 0 ? 'end' : 'start'}
        fontSize={11}
        fontWeight={800}
        fill={hideUnknown ? ROSE : PURPLE}
      >
        {hideIntercepts ? 'b = ?' : `|b| = ${fmt(legY)}`}
      </text>

      {/* Egyenes jelölés */}
      <text
        x={toX((x0 + 0) / 2) + 14}
        y={toY(b / 2) - 10}
        fontSize={12}
        fontWeight={800}
        fill={INDIGO}
      >
        {lineLabel}
      </text>

      {/* Terület összegző sáv */}
      <rect
        x={16}
        y={plotTop + plotH + 14}
        width={W - 32}
        height={30}
        rx={8}
        fill={hideUnknown ? SOFT_ROSE : SOFT_EMERALD}
        stroke={hideUnknown ? ROSE : EMERALD}
        strokeWidth={1.3}
      />
      <text
        x={W / 2}
        y={plotTop + plotH + 33}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill={hideUnknown ? '#9f1239' : '#065f46'}
      >
        {hideUnknown
          ? 'Mekkora a satírozott háromszög területe? (T = ?)'
          : `Derékszögű háromszög: T = (${fmt(legX)} · ${fmt(legY)}) / 2 = ${fmt(area)} területegység`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Pont illeszkedése az egyenesre (illeszkedik vs. nincs rajta)
// ─────────────────────────────────────────────────────────────

export function PointOnLineFigure({
  title = 'Mikor fekszik egy pont az egyenesen?',
  ariaLabel,
  a = 2,
  b = -1,
  bounds = { xMin: -2, xMax: 4, yMin: -4, yMax: 6 },
  candidatePoints = [
    { x: 2, y: 3, label: 'A(2; 3)', color: EMERALD, dx: 8, dy: -6 },
    { x: 1, y: 4, label: 'B(1; 4)', color: ROSE, dx: 8, dy: -6, hollow: true },
    { x: -1, y: -3, label: 'C(−1; −3)', color: EMERALD, dx: 8, dy: 4 },
  ],
  footer = 'A(2; 3) és C(−1; −3) rajta van az egyenesen, B(1; 4) nincs rajta!',
  hideAnswer = false,
  maxWidth = 450,
}: {
  title?: string;
  ariaLabel?: string;
  a?: number;
  b?: number;
  bounds?: GridBounds;
  candidatePoints?: LinearPointSpec[];
  footer?: string;
  hideAnswer?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `pol-clip-${uid}`;

  const W = 450;
  const plotLeft = 36;
  const plotTop = 38;
  const plotW = 382;
  const plotH = 224;
  const H = 316;

  const { toX, toY } = makeMapper(bounds, plotLeft, plotTop, plotW, plotH);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel ?? title}
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={plotLeft} y={plotTop} width={plotW} height={plotH} />
        </clipPath>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {renderGridAndAxes(bounds, plotLeft, plotTop, plotW, plotH, 1)}

      <g clipPath={`url(#${clipId})`}>
        <line
          x1={toX(bounds.xMin - 1)}
          y1={toY(a * (bounds.xMin - 1) + b)}
          x2={toX(bounds.xMax + 1)}
          y2={toY(a * (bounds.xMax + 1) + b)}
          stroke={INDIGO}
          strokeWidth={2.6}
        />
      </g>

      {candidatePoints.map((pt, idx) => {
        const px = toX(pt.x);
        const py = toY(pt.y);
        const c = pt.color ?? PURPLE;
        return (
          <g key={`cp-${idx}`}>
            <circle
              cx={px}
              cy={py}
              r={4.8}
              fill={pt.hollow ? '#ffffff' : c}
              stroke={pt.hollow ? c : '#ffffff'}
              strokeWidth={pt.hollow ? 2.2 : 1.5}
            />
            {pt.label && (
              <text x={px + (pt.dx ?? 8)} y={py + (pt.dy ?? -6)} fontSize={11} fontWeight={800} fill={c}>
                {pt.label}
              </text>
            )}
          </g>
        );
      })}

      <rect
        x={16}
        y={plotTop + plotH + 14}
        width={W - 32}
        height={30}
        rx={8}
        fill={hideAnswer ? SOFT_AMBER : SOFT_INDIGO}
        stroke={hideAnswer ? AMBER : INDIGO}
        strokeWidth={1.2}
      />
      <text
        x={W / 2}
        y={plotTop + plotH + 33}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill={hideAnswer ? '#92400e' : '#312e81'}
      >
        {hideAnswer ? 'Helyettesítsd be az x értéket a szabályba!' : footer}
      </text>
    </svg>
  );
}
