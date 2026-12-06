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

      {/* Derékszög jelölés az origónál (magyar jelölés: negyedkörív + pont) */}
      {(() => {
        const sx = x0 >= 0 ? 1 : -1;
        const sy = b >= 0 ? -1 : 1;
        const r = 14;
        const sweep = sx * sy > 0 ? 1 : 0;
        return (
          <g>
            <path
              d={`M ${ox + sx * r} ${oy} A ${r} ${r} 0 0 ${sweep} ${ox} ${oy + sy * r}`}
              fill="none"
              stroke={SLATE}
              strokeWidth={1.3}
            />
            <circle cx={ox + sx * r * 0.42} cy={oy + sy * r * 0.42} r={1.6} fill={SLATE} />
          </g>
        );
      })()}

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

// ─────────────────────────────────────────────────────────────
// 5. Meredekség-lépcsők összevetése (pozitív, tört, negatív, nulla)
// ─────────────────────────────────────────────────────────────

export function SlopeStepsGalleryFigure({
  title = 'A meredekség (a = Δy / Δx) mint lépcső négy példán',
  ariaLabel,
  maxWidth = 460,
}: {
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const W = 460;
  const H = 294;

  const panels = [
    {
      id: 'p1',
      heading: 'a = 2 (meredeken emelkedik)',
      formula: 'y = 2x − 1',
      a: 2,
      b: -1,
      fromX: 0,
      dx: 1,
      dxLabel: '+1',
      dyLabel: '+2',
      color: EMERALD,
      left: 20,
      top: 46,
    },
    {
      id: 'p2',
      heading: 'a = 1/2 (laposan emelkedik)',
      formula: 'y = 0,5x',
      a: 0.5,
      b: 0,
      fromX: 0,
      dx: 2,
      dxLabel: '+2',
      dyLabel: '+1',
      color: INDIGO,
      left: 244,
      top: 46,
    },
    {
      id: 'p3',
      heading: 'a = −1 (süllyed)',
      formula: 'y = −x + 1',
      a: -1,
      b: 1,
      fromX: 0,
      dx: 1,
      dxLabel: '+1',
      dyLabel: '−1',
      color: ROSE,
      left: 20,
      top: 168,
    },
    {
      id: 'p4',
      heading: 'a = 0 (vízszintes)',
      formula: 'y = 1',
      a: 0,
      b: 1,
      fromX: 0,
      dx: 2,
      dxLabel: '+2',
      dyLabel: '0',
      color: AMBER,
      left: 244,
      top: 168,
    },
  ];

  const pW = 196;
  const pH = 92;
  const bounds: GridBounds = { xMin: -2, xMax: 3, yMin: -2, yMax: 3 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <defs>
        {panels.map((p) => (
          <clipPath key={p.id} id={`ssg-${p.id}-${uid}`}>
            <rect x={p.left} y={p.top} width={pW} height={pH} />
          </clipPath>
        ))}
      </defs>

      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {panels.map((p) => {
        const { toX, toY } = makeMapper(bounds, p.left, p.top, pW, pH);
        const x0 = p.fromX;
        const x1 = x0 + p.dx;
        const y0 = p.a * x0 + p.b;
        const y1 = p.a * x1 + p.b;
        const px0 = toX(x0);
        const py0 = toY(y0);
        const px1 = toX(x1);
        const py1 = toY(y1);
        const dy = y1 - y0;

        return (
          <g key={p.id}>
            <text x={p.left + pW / 2} y={p.top - 7} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={p.color}>
              {p.heading}
            </text>
            <rect x={p.left} y={p.top} width={pW} height={pH} rx={4} fill="#f8fafc" stroke={GRID_MAJOR} strokeWidth={1} />
            {renderGridAndAxes(bounds, p.left, p.top, pW, pH, 2)}

            <g clipPath={`url(#ssg-${p.id}-${uid})`}>
              <line
                x1={toX(bounds.xMin - 1)}
                y1={toY(p.a * (bounds.xMin - 1) + p.b)}
                x2={toX(bounds.xMax + 1)}
                y2={toY(p.a * (bounds.xMax + 1) + p.b)}
                stroke={p.color}
                strokeWidth={2.4}
              />
            </g>

            {/* Lépcső */}
            <line x1={px0} y1={py0} x2={px1} y2={py0} stroke={SLATE} strokeWidth={1.8} strokeDasharray="3 2" />
            {dy !== 0 && (
              <line x1={px1} y1={py0} x2={px1} y2={py1} stroke={SLATE} strokeWidth={1.8} strokeDasharray="3 2" />
            )}
            <circle cx={px0} cy={py0} r={3.4} fill={p.color} stroke="#ffffff" strokeWidth={1.2} />
            <circle cx={px1} cy={py1} r={3.4} fill={p.color} stroke="#ffffff" strokeWidth={1.2} />

            {/* Δx felirat */}
            <text
              x={(px0 + px1) / 2}
              y={dy >= 0 ? py0 + 12 : py0 - 5}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight={800}
              fill={SLATE}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {p.dxLabel}
            </text>
            {/* Δy felirat */}
            <text
              x={px1 + 6}
              y={dy === 0 ? py0 - 6 : (py0 + py1) / 2 + 3}
              textAnchor="start"
              fontSize={9.5}
              fontWeight={800}
              fill={p.color}
              stroke="#ffffff"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {p.dyLabel}
            </text>

            {/* Képlet badge */}
            <rect x={p.left + 4} y={p.top + 4} width={66} height={15} rx={3} fill="#ffffff" fillOpacity={0.9} stroke={p.color} strokeWidth={0.9} />
            <text x={p.left + 37} y={p.top + 14.5} textAnchor="middle" fontSize={9.5} fontWeight={800} fill={p.color}>
              {p.formula}
            </text>
          </g>
        );
      })}

      <text x={W / 2} y={282} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        Meredekség: a = Δy / Δx — tört esetén lépj a nevezőnyit jobbra és a számlálónyit fel/le!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Képlet felírása két adott pontból (lépcsőháromszög + y-tengelymetszet)
// ─────────────────────────────────────────────────────────────

export function TwoPointFormulaFigure({
  title = 'Egyenes egyenlete két adott pontból: P₁(−2; −1) és P₂(2; 5)',
  ariaLabel,
  p1 = { x: -2, y: -1, label: 'P₁(−2; −1)' },
  p2 = { x: 2, y: 5, label: 'P₂(2; 5)' },
  bounds = { xMin: -3, xMax: 4, yMin: -2, yMax: 6 },
  footer = '1. a = (5 − (−1)) / (2 − (−2)) = 6 / 4 = 1,5   →   2. b = 5 − 1,5·2 = 2   →   f(x) = 1,5x + 2',
  maxWidth = 450,
}: {
  title?: string;
  ariaLabel?: string;
  p1?: { x: number; y: number; label: string };
  p2?: { x: number; y: number; label: string };
  bounds?: GridBounds;
  footer?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `tpf-clip-${uid}`;

  const W = 450;
  const plotLeft = 36;
  const plotTop = 38;
  const plotW = 382;
  const plotH = 224;
  const H = 316;

  const { toX, toY } = makeMapper(bounds, plotLeft, plotTop, plotW, plotH);

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const a = dy / dx;
  const b = p1.y - a * p1.x;

  const px1 = toX(p1.x);
  const py1 = toY(p1.y);
  const px2 = toX(p2.x);
  const py2 = toY(p2.y);
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : `${Number(n.toFixed(2))}`.replace('.', ','));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <defs>
        <clipPath id={clipId}>
          <rect x={plotLeft} y={plotTop} width={plotW} height={plotH} />
        </clipPath>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {renderGridAndAxes(bounds, plotLeft, plotTop, plotW, plotH, 1)}

      {/* Lépcsőháromszög kitöltés */}
      <polygon
        points={`${px1},${py1} ${px2},${py1} ${px2},${py2}`}
        fill="rgba(5, 150, 105, 0.1)"
      />

      {/* Egyenes */}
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

      {/* Δx és Δy szaggatott oldalak */}
      <line x1={px1} y1={py1} x2={px2} y2={py1} stroke={EMERALD} strokeWidth={2.2} strokeDasharray="5 3" />
      <line x1={px2} y1={py1} x2={px2} y2={py2} stroke={AMBER} strokeWidth={2.2} strokeDasharray="5 3" />

      {/* Δx badge */}
      <rect x={(px1 + px2) / 2 - 28} y={py1 + 5} width={56} height={17} rx={4} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1} />
      <text x={(px1 + px2) / 2} y={py1 + 17} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#065f46">
        Δx = {dx > 0 ? `+${fmt(dx)}` : fmt(dx)}
      </text>

      {/* Δy badge */}
      <rect x={px2 + 6} y={(py1 + py2) / 2 - 9} width={56} height={17} rx={4} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1} />
      <text x={px2 + 34} y={(py1 + py2) / 2 + 3} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#92400e">
        Δy = {dy > 0 ? `+${fmt(dy)}` : fmt(dy)}
      </text>

      {/* Két adott pont és az y-tengelymetszet */}
      <circle cx={px1} cy={py1} r={5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={px1 - 6} y={py1 - 9} textAnchor="end" fontSize={11} fontWeight={800} fill={PURPLE}>
        {p1.label}
      </text>

      <circle cx={px2} cy={py2} r={5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={px2 + 8} y={py2 - 6} fontSize={11} fontWeight={800} fill={PURPLE}>
        {p2.label}
      </text>

      {b >= bounds.yMin && b <= bounds.yMax && (
        <g>
          <circle cx={toX(0)} cy={toY(b)} r={4.6} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
          <text
            x={toX(0) - 8}
            y={toY(b) - 7}
            textAnchor="end"
            fontSize={10.5}
            fontWeight={800}
            fill={ROSE}
            stroke="#ffffff"
            strokeWidth={3}
            paintOrder="stroke"
          >
            (0; {fmt(b)})
          </text>
        </g>
      )}

      {/* Alsó összegző sáv */}
      <rect x={12} y={plotTop + plotH + 14} width={W - 24} height={30} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
      <text x={W / 2} y={plotTop + plotH + 33} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#312e81">
        {footer}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Párhuzamos egyenesek (azonos a) és azonos tengelymetszetű sereg (azonos b)
// ─────────────────────────────────────────────────────────────

export function ParallelAndPencilFigure({
  title = 'Párhuzamos egyenesek vs. azonos y-tengelymetszetű egyenesek',
  ariaLabel,
  maxWidth = 460,
}: {
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipL = `pap-l-${uid}`;
  const clipR = `pap-r-${uid}`;

  const W = 460;
  const H = 258;
  const bounds: GridBounds = { xMin: -3, xMax: 3, yMin: -3, yMax: 4 };

  const lLeft = 22;
  const rLeft = 246;
  const pTop = 52;
  const pW = 192;
  const pH = 162;

  const lMap = makeMapper(bounds, lLeft, pTop, pW, pH);
  const rMap = makeMapper(bounds, rLeft, pTop, pW, pH);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <defs>
        <clipPath id={clipL}>
          <rect x={lLeft} y={pTop} width={pW} height={pH} />
        </clipPath>
        <clipPath id={clipR}>
          <rect x={rLeft} y={pTop} width={pW} height={pH} />
        </clipPath>
      </defs>

      <text x={W / 2} y={19} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal panel: Párhuzamos egyenesek családja (a = 1, b = -2, 0, +2) */}
      <text x={lLeft + pW / 2} y={39} textAnchor="middle" fontSize={11} fontWeight={800} fill={INDIGO}>
        Azonos meredekség (a = 1)
      </text>
      {renderGridAndAxes(bounds, lLeft, pTop, pW, pH, 2)}
      <g clipPath={`url(#${clipL})`}>
        <line x1={lMap.toX(-3)} y1={lMap.toY(-1)} x2={lMap.toX(3)} y2={lMap.toY(5)} stroke={EMERALD} strokeWidth={2.3} />
        <line x1={lMap.toX(-3)} y1={lMap.toY(-3)} x2={lMap.toX(3)} y2={lMap.toY(3)} stroke={INDIGO} strokeWidth={2.3} />
        <line x1={lMap.toX(-3)} y1={lMap.toY(-5)} x2={lMap.toX(3)} y2={lMap.toY(1)} stroke={PURPLE} strokeWidth={2.3} />
      </g>
      <circle cx={lMap.toX(0)} cy={lMap.toY(2)} r={3.6} fill={EMERALD} />
      <circle cx={lMap.toX(0)} cy={lMap.toY(0)} r={3.6} fill={INDIGO} />
      <circle cx={lMap.toX(0)} cy={lMap.toY(-2)} r={3.6} fill={PURPLE} />

      {/* Eltolás nyíl x = -1.5-nél */}
      <line x1={lMap.toX(-1.5)} y1={lMap.toY(-1.5)} x2={lMap.toX(-1.5)} y2={lMap.toY(0.35)} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="3 2" />
      <text x={lMap.toX(-1.5) - 6} y={lMap.toY(-0.5)} textAnchor="end" fontSize={9.5} fontWeight={800} fill={EMERALD} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        +2
      </text>

      <text x={lLeft + 6} y={pTop + 16} fontSize={10} fontWeight={800} fill={EMERALD} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        y = x + 2
      </text>
      <text x={lLeft + pW - 6} y={pTop + 42} textAnchor="end" fontSize={10} fontWeight={800} fill={INDIGO} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        y = x
      </text>
      <text x={lLeft + pW - 6} y={pTop + pH - 12} textAnchor="end" fontSize={10} fontWeight={800} fill={PURPLE} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        y = x − 2
      </text>

      {/* Jobb panel: Azonos y-tengelymetszet (b = 1, a = 2, 0.5, -1) */}
      <text x={rLeft + pW / 2} y={39} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
        Azonos y-tengelymetszet (b = 1)
      </text>
      {renderGridAndAxes(bounds, rLeft, pTop, pW, pH, 2)}
      <g clipPath={`url(#${clipR})`}>
        <line x1={rMap.toX(-3)} y1={rMap.toY(-5)} x2={rMap.toX(3)} y2={rMap.toY(7)} stroke={EMERALD} strokeWidth={2.3} />
        <line x1={rMap.toX(-3)} y1={rMap.toY(-0.5)} x2={rMap.toX(3)} y2={rMap.toY(2.5)} stroke={INDIGO} strokeWidth={2.3} />
        <line x1={rMap.toX(-3)} y1={rMap.toY(4)} x2={rMap.toX(3)} y2={rMap.toY(-2)} stroke={ROSE} strokeWidth={2.3} />
      </g>
      {/* Közös metszéspont az y-tengelyen */}
      <circle cx={rMap.toX(0)} cy={rMap.toY(1)} r={4.8} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
      <text x={rMap.toX(0) + 8} y={rMap.toY(1) - 8} fontSize={10} fontWeight={800} fill="#92400e" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        (0; 1)
      </text>

      <text x={rLeft + pW - 6} y={pTop + 16} textAnchor="end" fontSize={9.5} fontWeight={800} fill={EMERALD} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        y = 2x + 1
      </text>
      <text x={rLeft + pW - 4} y={rMap.toY(2.2) - 4} textAnchor="end" fontSize={9.5} fontWeight={800} fill={INDIGO} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        y = 0,5x + 1
      </text>
      <text x={rLeft + pW - 6} y={pTop + pH - 12} textAnchor="end" fontSize={9.5} fontWeight={800} fill={ROSE} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
        y = −x + 1
      </text>

      <text x={W / 2} y={244} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={MUTED}>
        Balra: csak b változik (függőleges eltolás). Jobbra: b közös, a meredekség forgatja az egyenest.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Hétköznapi lineáris modell: két díjcsomag összehasonlítása
// ─────────────────────────────────────────────────────────────

export function TariffComparisonFigure({
  title = 'Két díjcsomag összehasonlítása: alapdíj (b) + egységár (a)',
  ariaLabel,
  xAxisLabel = 'Adat / perc (x)',
  yAxisLabel = 'Költség (ezer Ft)',
  xMax = 12,
  yMax = 10,
  xStep = 2,
  yStep = 2,
  planA = { a: 0.5, b: 3, label: 'A csomag: 0,5x + 3', color: INDIGO },
  planB = { a: 1, b: 0, label: 'B csomag: 1x (alapdíj nélkül)', color: ROSE },
  footer = 'Metszéspont: (6; 6) — 6 egységnél egyforma drága, 6 felett az A csomag olcsóbb!',
  maxWidth = 460,
}: {
  title?: string;
  ariaLabel?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  xMax?: number;
  yMax?: number;
  xStep?: number;
  yStep?: number;
  planA?: { a: number; b: number; label: string; color?: string };
  planB?: { a: number; b: number; label: string; color?: string };
  footer?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `tc-clip-${uid}`;

  const W = 460;
  const plotLeft = 52;
  const plotTop = 44;
  const plotW = 376;
  const plotH = 196;
  const H = 304;

  const toX = (x: number) => plotLeft + (x / xMax) * plotW;
  const toY = (y: number) => plotTop + ((yMax - y) / yMax) * plotH;

  const xs: number[] = [];
  for (let x = 0; x <= xMax; x += xStep) xs.push(x);
  const ys: number[] = [];
  for (let y = 0; y <= yMax; y += yStep) ys.push(y);

  const cA = planA.color ?? INDIGO;
  const cB = planB.color ?? ROSE;

  const hasIntersect = planA.a !== planB.a;
  const ix = hasIntersect ? (planB.b - planA.b) / (planA.a - planB.a) : -1;
  const iy = hasIntersect ? planA.a * ix + planA.b : -1;
  const showIntersect = hasIntersect && ix >= 0 && ix <= xMax && iy >= 0 && iy <= yMax;
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : `${Number(n.toFixed(2))}`.replace('.', ','));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <defs>
        <clipPath id={clipId}>
          <rect x={plotLeft} y={plotTop} width={plotW} height={plotH} />
        </clipPath>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Rács */}
      {xs.map((x) => (
        <g key={`tcx-${x}`}>
          <line x1={toX(x)} y1={plotTop} x2={toX(x)} y2={plotTop + plotH} stroke={GRID} strokeWidth={1} />
          <text x={toX(x)} y={plotTop + plotH + 14} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
            {x}
          </text>
        </g>
      ))}
      {ys.map((y) => (
        <g key={`tcy-${y}`}>
          <line x1={plotLeft} y1={toY(y)} x2={plotLeft + plotW} y2={toY(y)} stroke={GRID} strokeWidth={1} />
          <text x={plotLeft - 8} y={toY(y) + 3.5} textAnchor="end" fontSize={10} fontWeight={600} fill={MUTED}>
            {y}
          </text>
        </g>
      ))}

      {/* Tengelyek */}
      <line x1={plotLeft} y1={plotTop + plotH} x2={plotLeft + plotW + 10} y2={plotTop + plotH} stroke={SLATE} strokeWidth={1.7} />
      <polygon
        points={`${plotLeft + plotW + 14},${plotTop + plotH} ${plotLeft + plotW + 5},${plotTop + plotH - 4} ${plotLeft + plotW + 5},${plotTop + plotH + 4}`}
        fill={SLATE}
      />
      <line x1={plotLeft} y1={plotTop + plotH} x2={plotLeft} y2={plotTop - 10} stroke={SLATE} strokeWidth={1.7} />
      <polygon
        points={`${plotLeft},${plotTop - 14} ${plotLeft - 4},${plotTop - 5} ${plotLeft + 4},${plotTop - 5}`}
        fill={SLATE}
      />

      <text x={plotLeft + 8} y={plotTop - 7} fontSize={10.5} fontWeight={800} fill={SLATE}>
        {yAxisLabel}
      </text>
      <text x={plotLeft + plotW} y={plotTop + plotH + 26} textAnchor="end" fontSize={10.5} fontWeight={800} fill={SLATE}>
        {xAxisLabel}
      </text>

      {/* Két költségfüggvény */}
      <g clipPath={`url(#${clipId})`}>
        <line x1={toX(0)} y1={toY(planA.b)} x2={toX(xMax)} y2={toY(planA.a * xMax + planA.b)} stroke={cA} strokeWidth={2.7} />
        <line x1={toX(0)} y1={toY(planB.b)} x2={toX(xMax)} y2={toY(planB.a * xMax + planB.b)} stroke={cB} strokeWidth={2.7} />
      </g>

      {/* Kezdőértékek az y-tengelyen */}
      <circle cx={toX(0)} cy={toY(planA.b)} r={4.5} fill={cA} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={toX(0)} cy={toY(planB.b)} r={4.5} fill={cB} stroke="#ffffff" strokeWidth={1.4} />

      {/* Metszéspont */}
      {showIntersect && (
        <g>
          <line x1={toX(ix)} y1={toY(iy)} x2={toX(ix)} y2={plotTop + plotH} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 3" />
          <line x1={plotLeft} y1={toY(iy)} x2={toX(ix)} y2={toY(iy)} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 3" />
          <circle cx={toX(ix)} cy={toY(iy)} r={5.4} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
          <text
            x={toX(ix) + 8}
            y={toY(iy) - 8}
            fontSize={11}
            fontWeight={800}
            fill={EMERALD}
            stroke="#ffffff"
            strokeWidth={3.5}
            paintOrder="stroke"
          >
            M({fmt(ix)}; {fmt(iy)})
          </text>
        </g>
      )}

      {/* Jelmagyarázat */}
      <g>
        <rect x={plotLeft + 8} y={plotTop + 6} width={168} height={36} rx={6} fill="#ffffff" fillOpacity={0.94} stroke={GRID_MAJOR} strokeWidth={1} />
        <line x1={plotLeft + 16} y1={plotTop + 18} x2={plotLeft + 32} y2={plotTop + 18} stroke={cA} strokeWidth={2.6} />
        <text x={plotLeft + 38} y={plotTop + 21.5} fontSize={10} fontWeight={800} fill={cA}>
          {planA.label}
        </text>
        <line x1={plotLeft + 16} y1={plotTop + 33} x2={plotLeft + 32} y2={plotTop + 33} stroke={cB} strokeWidth={2.6} />
        <text x={plotLeft + 38} y={plotTop + 36.5} fontSize={10} fontWeight={800} fill={cB}>
          {planB.label}
        </text>
      </g>

      {/* Alsó összegző sáv */}
      <rect x={14} y={plotTop + plotH + 30} width={W - 28} height={26} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.2} />
      <text x={W / 2} y={plotTop + plotH + 47} textAnchor="middle" fontSize={10.8} fontWeight={800} fill="#065f46">
        {footer}
      </text>
    </svg>
  );
}
