import { useId } from 'react';

/** 8.2 Eltolás – egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

export type FigureTone = 'slate' | 'indigo' | 'purple' | 'emerald' | 'rose' | 'amber';

const TONE_COLOR: Record<FigureTone, string> = {
  slate: SLATE,
  indigo: INDIGO,
  purple: PURPLE,
  emerald: EMERALD,
  rose: ROSE,
  amber: AMBER,
};

const TONE_FILL: Record<FigureTone, string> = {
  slate: 'rgba(51, 65, 85, 0.10)',
  indigo: 'rgba(79, 70, 229, 0.13)',
  purple: 'rgba(124, 58, 237, 0.13)',
  emerald: 'rgba(5, 150, 105, 0.13)',
  rose: 'rgba(225, 29, 72, 0.13)',
  amber: 'rgba(217, 119, 6, 0.14)',
};

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 12,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  /** Irányvektor az 1. szár mentén */
  ux: number;
  uy: number;
  /** Irányvektor a 2. szár mentén (merőleges az 1.-re) */
  wx: number;
  wy: number;
  r?: number;
  color?: string;
}) {
  const lenU = Math.hypot(ux, uy) || 1;
  const lenW = Math.hypot(wx, wy) || 1;
  const nux = ux / lenU;
  const nuy = uy / lenU;
  const nwx = wx / lenW;
  const nwy = wy / lenW;

  const p1x = vx + r * nux;
  const p1y = vy + r * nuy;
  const p2x = vx + r * nwx;
  const p2y = vy + r * nwy;

  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  const dx = vx + 0.35 * r * (nux + nwx);
  const dy = vy + 0.35 * r * (nuy + nwy);

  return (
    <g data-right-angle="mark">
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={Number(dx.toFixed(2))} cy={Number(dy.toFixed(2))} r={2} fill={color} />
    </g>
  );
}

/** Csak a ténylegesen felhasznált színekhez hoz létre nyílhegy-markert. */
function VectorMarkerDefs({
  prefix,
  tones,
}: {
  prefix: string;
  tones: FigureTone[];
}) {
  if (tones.length === 0) return null;
  const unique = Array.from(new Set(tones));
  return (
    <defs>
      {unique.map((tone) => (
        <marker
          key={tone}
          id={`${prefix}-${tone}`}
          viewBox="0 0 10 10"
          refX={8.5}
          refY={5}
          markerWidth={6}
          markerHeight={6}
          orient="auto"
        >
          <path d="M 0 1.4 L 8.8 5 L 0 8.6 z" fill={TONE_COLOR[tone]} />
        </marker>
      ))}
    </defs>
  );
}

function wrapSvgText(text: string, maxChars: number): string[] {
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const result: string[] = [];
  let current = '';
  for (const w of words) {
    if (current && current.length + 1 + w.length > maxChars) {
      result.push(current);
      current = w;
    } else {
      current = current ? `${current} ${w}` : w;
    }
  }
  if (current) result.push(current);
  return result;
}

export interface GridPolygonSpec {
  points: [number, number][];
  tone?: FigureTone;
  dashed?: boolean;
  vertexLabels?: string[];
  labelOffsets?: [number, number][];
  centerLabel?: string;
  cornerMark?: boolean;
}

export interface GridStepArrowSpec {
  from: [number, number];
  dx: number;
  dy: number;
  showComponents?: boolean;
  showRightAngle?: boolean;
  direct?: boolean;
  rightLabel?: string;
  upLabel?: string;
  directLabel?: string;
  tone?: FigureTone;
  componentTone?: FigureTone;
  dashed?: boolean;
}

export interface GridDotSpec {
  x: number;
  y: number;
  label: string;
  dx?: number;
  dy?: number;
  tone?: FigureTone;
}

/**
 * 1. Négyzethálós eltolás ábra (lépésszámokkal, derékszögű L-lépéssel, jelölt csúcsokkal vagy több jelölttel).
 */
export function GridTranslationFigure({
  cols = 10,
  rows = 6,
  origPolygon,
  imagePolygon,
  extraPolygons = [],
  stepArrows = [],
  dots = [],
  title,
  footer,
  ariaLabel = 'Alakzat eltolása négyzethálón',
  maxWidth = 460,
}: {
  cols?: number;
  rows?: number;
  origPolygon?: GridPolygonSpec;
  imagePolygon?: GridPolygonSpec;
  extraPolygons?: GridPolygonSpec[];
  stepArrows?: GridStepArrowSpec[];
  dots?: GridDotSpec[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `gtv-${uid}`;

  const u = 32;
  const padL = 24;
  const padR = 24;
  const gridW = cols * u + padL + padR;
  const W = title || footer ? Math.max(gridW, 430) : gridW;
  const gridShiftX = (W - gridW) / 2;

  const titleLines = title ? wrapSvgText(title, Math.floor((W - 36) / 7)) : [];
  const footerLines = footer ? wrapSvgText(footer, Math.floor((W - 36) / 5.9)) : [];

  const padT = titleLines.length > 0 ? 20 + titleLines.length * 16 : 20;
  const padB = footerLines.length > 0 ? 18 + footerLines.length * 15 : 20;
  const H = rows * u + padT + padB;

  const X = (gx: number) => padL + gridShiftX + gx * u;
  const Y = (gy: number) => padT + (rows - gy) * u;

  const defaultOrig: GridPolygonSpec = origPolygon ?? {
    points: [
      [1, 1],
      [4, 1],
      [2, 3],
    ],
    tone: 'indigo',
    vertexLabels: ['A', 'B', 'C'],
    labelOffsets: [
      [-10, 14],
      [10, 14],
      [0, -10],
    ],
  };

  const defaultImage: GridPolygonSpec | undefined =
    origPolygon === undefined && imagePolygon === undefined
      ? {
          points: [
            [5, 3],
            [8, 3],
            [6, 5],
          ],
          tone: 'emerald',
          vertexLabels: ["A'", "B'", "C'"],
          labelOffsets: [
            [-10, 14],
            [12, 14],
            [0, -10],
          ],
        }
      : imagePolygon;

  const defaultSteps: GridStepArrowSpec[] =
    origPolygon === undefined && stepArrows.length === 0
      ? [
          {
            from: [4, 1],
            dx: 4,
            dy: 2,
            showComponents: true,
            showRightAngle: true,
            direct: true,
            rightLabel: '4 jobbra',
            upLabel: '2 fel',
            tone: 'rose',
            componentTone: 'amber',
          },
        ]
      : stepArrows;

  const usedArrowTones: FigureTone[] = [];
  for (const sa of defaultSteps) {
    if (sa.showComponents && (sa.dx !== 0 || sa.dy !== 0)) {
      usedArrowTones.push(sa.componentTone ?? 'amber');
    }
    if (sa.direct && (sa.dx !== 0 || sa.dy !== 0)) {
      usedArrowTones.push(sa.tone ?? 'rose');
    }
    if (!sa.showComponents && !sa.direct && (sa.dx !== 0 || sa.dy !== 0)) {
      usedArrowTones.push(sa.tone ?? 'rose');
    }
  }

  const allPolygons: GridPolygonSpec[] = [
    ...(defaultOrig ? [defaultOrig] : []),
    ...(defaultImage ? [defaultImage] : []),
    ...extraPolygons,
  ];

  const renderPoly = (poly: GridPolygonSpec, key: string) => {
    const tone = poly.tone ?? 'indigo';
    const color = TONE_COLOR[tone];
    const fill = TONE_FILL[tone];
    const ptsAttr = poly.points.map(([px, py]) => `${X(px).toFixed(1)},${Y(py).toFixed(1)}`).join(' ');
    const cx = poly.points.reduce((acc, [px]) => acc + X(px), 0) / poly.points.length;
    const cy = poly.points.reduce((acc, [, py]) => acc + Y(py), 0) / poly.points.length;

    return (
      <g key={key}>
        <polygon
          points={ptsAttr}
          fill={fill}
          stroke={color}
          strokeWidth={2.3}
          strokeLinejoin="round"
          strokeDasharray={poly.dashed ? '6 4' : undefined}
        />
        {poly.points.map(([px, py], vi) => {
          const vLabel = poly.vertexLabels?.[vi];
          const [ox, oy] = poly.labelOffsets?.[vi] ?? [0, -10];
          return (
            <g key={`${key}-v-${vi}`}>
              <circle cx={X(px)} cy={Y(py)} r={3.6} fill={color} stroke="#ffffff" strokeWidth={1} />
              {vLabel && (
                <text
                  x={X(px) + ox}
                  y={Y(py) + oy}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={700}
                  fill={SLATE}
                >
                  {vLabel}
                </text>
              )}
            </g>
          );
        })}
        {poly.centerLabel && (
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize={13} fontWeight={800} fill={color}>
            {poly.centerLabel}
          </text>
        )}
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={usedArrowTones} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {/* Rácsvonalak */}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`c-${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(rows)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line key={`r-${j}`} x1={X(0)} x2={X(cols)} y1={Y(j)} y2={Y(j)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Sokszögek */}
      {allPolygons.map((poly, idx) => renderPoly(poly, `poly-${idx}`))}

      {/* Eltolási nyilak és derékszögű komponensek */}
      {defaultSteps.map((sa, idx) => {
        const [fx, fy] = sa.from;
        const tx = fx + sa.dx;
        const ty = fy + sa.dy;
        const compTone = sa.componentTone ?? 'amber';
        const directTone = sa.tone ?? 'rose';
        const showDirect = sa.direct || (!sa.showComponents && (sa.dx !== 0 || sa.dy !== 0));

        return (
          <g key={`sa-${idx}`}>
            {sa.showComponents && sa.dx !== 0 && (
              <>
                <line
                  x1={X(fx)}
                  y1={Y(fy)}
                  x2={X(tx)}
                  y2={Y(fy)}
                  stroke={TONE_COLOR[compTone]}
                  strokeWidth={2.2}
                  strokeDasharray="5 3"
                  data-arrow-kind="vector"
                  markerEnd={`url(#${markerPrefix}-${compTone})`}
                />
                {sa.rightLabel && (
                  <text
                    x={(X(fx) + X(tx)) / 2}
                    y={sa.dy >= 0 ? Y(fy) + 15 : Y(fy) - 8}
                    textAnchor="middle"
                    fontSize={11.5}
                    fontWeight={700}
                    fill={TONE_COLOR[compTone]}
                  >
                    {sa.rightLabel}
                  </text>
                )}
              </>
            )}

            {sa.showComponents && sa.dy !== 0 && (
              <>
                <line
                  x1={X(tx)}
                  y1={Y(fy)}
                  x2={X(tx)}
                  y2={Y(ty)}
                  stroke={TONE_COLOR[compTone]}
                  strokeWidth={2.2}
                  strokeDasharray="5 3"
                  data-arrow-kind="vector"
                  markerEnd={`url(#${markerPrefix}-${compTone})`}
                />
                {sa.upLabel && (
                  <text
                    x={sa.dx >= 0 ? X(tx) + 8 : X(tx) - 8}
                    y={(Y(fy) + Y(ty)) / 2 + 4}
                    textAnchor={sa.dx >= 0 ? 'start' : 'end'}
                    fontSize={11.5}
                    fontWeight={700}
                    fill={TONE_COLOR[compTone]}
                  >
                    {sa.upLabel}
                  </text>
                )}
              </>
            )}

            {sa.showComponents && sa.showRightAngle !== false && sa.dx !== 0 && sa.dy !== 0 && (
              <RightAngleMark
                vx={X(tx)}
                vy={Y(fy)}
                ux={-Math.sign(sa.dx)}
                uy={0}
                wx={0}
                wy={-Math.sign(sa.dy)}
                r={11}
                color={TONE_COLOR[compTone]}
              />
            )}

            {showDirect && (sa.dx !== 0 || sa.dy !== 0) && (
              <>
                <line
                  x1={X(fx)}
                  y1={Y(fy)}
                  x2={X(tx)}
                  y2={Y(ty)}
                  stroke={TONE_COLOR[directTone]}
                  strokeWidth={2.4}
                  strokeDasharray={sa.dashed ? '5 3' : undefined}
                  data-arrow-kind="vector"
                  markerEnd={`url(#${markerPrefix}-${directTone})`}
                />
                {sa.directLabel && (
                  <text
                    x={(X(fx) + X(tx)) / 2 - 8}
                    y={(Y(fy) + Y(ty)) / 2 - 7}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={700}
                    fill={TONE_COLOR[directTone]}
                  >
                    {sa.directLabel}
                  </text>
                )}
              </>
            )}
          </g>
        );
      })}

      {/* Különálló pontok */}
      {dots.map((pt, idx) => {
        const color = TONE_COLOR[pt.tone ?? 'slate'];
        return (
          <g key={`dot-${idx}`}>
            <circle cx={X(pt.x)} cy={Y(pt.y)} r={4} fill={color} stroke="#ffffff" strokeWidth={1.1} />
            <text
              x={X(pt.x) + (pt.dx ?? 8)}
              y={Y(pt.y) + (pt.dy ?? -8)}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={700}
              fill={SLATE}
            >
              {pt.label}
            </text>
          </g>
        );
      })}

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 2. Derékszögű háromszög eltolása: szögtartás (magyar derékszög-jelöléssel), távolságtartás és párhuzamos eltolási nyilak.
 */
export function RightTriangleTranslationFigure({
  dx = 4,
  dy = 1,
  showConnectingArrows = true,
  showVectorLabels = false,
  showImageRightAngle = true,
  questionAngle,
  sideLabels = ['3 cm', '4 cm'],
  hideImageSideLabels = false,
  title = 'Az eltolás megtartja az oldalhosszakat és a szögeket',
  footer = "A derékszög eltolás után is derékszög marad, a megfelelő oldalak pedig párhuzamosak és egyenlők.",
  ariaLabel = 'Derékszögű háromszög eltolása párhuzamos nyilakkal és derékszög-jelöléssel',
  maxWidth = 460,
}: {
  dx?: number;
  dy?: number;
  showConnectingArrows?: boolean;
  showVectorLabels?: boolean;
  showImageRightAngle?: boolean;
  questionAngle?: string;
  sideLabels?: [string, string];
  hideImageSideLabels?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `rtt-${uid}`;

  const cols = 10;
  const rows = 5;
  const u = 32;
  const padL = 24;
  const padR = 24;
  const gridW = cols * u + padL + padR;
  const W = Math.max(gridW, 430);
  const gridShiftX = (W - gridW) / 2;

  const titleLines = title ? wrapSvgText(title, Math.floor((W - 36) / 7)) : [];
  const footerLines = footer ? wrapSvgText(footer, Math.floor((W - 36) / 5.9)) : [];
  const padT = titleLines.length > 0 ? 20 + titleLines.length * 16 : 18;
  const padB = footerLines.length > 0 ? 18 + footerLines.length * 15 : 18;
  const H = rows * u + padT + padB;

  const X = (gx: number) => padL + gridShiftX + gx * u;
  const Y = (gy: number) => padT + (rows - gy) * u;

  // A=(1,1) derékszögű csúcs, B=(4,1), C=(1,3)
  const A: [number, number] = [1, 1];
  const B: [number, number] = [4, 1];
  const C: [number, number] = [1, 3];

  const Ap: [number, number] = [A[0] + dx, A[1] + dy];
  const Bp: [number, number] = [B[0] + dx, B[1] + dy];
  const Cp: [number, number] = [C[0] + dx, C[1] + dy];

  const usedTones: FigureTone[] = showConnectingArrows ? ['rose'] : [];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={usedTones} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`c-${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(rows)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line key={`r-${j}`} x1={X(0)} x2={X(cols)} y1={Y(j)} y2={Y(j)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Eredeti háromszög */}
      <polygon
        points={`${X(A[0])},${Y(A[1])} ${X(B[0])},${Y(B[1])} ${X(C[0])},${Y(C[1])}`}
        fill={TONE_FILL.indigo}
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <RightAngleMark vx={X(A[0])} vy={Y(A[1])} ux={1} uy={0} wx={0} wy={-1} r={12} color={INDIGO} />

      {/* Kép háromszög */}
      <polygon
        points={`${X(Ap[0])},${Y(Ap[1])} ${X(Bp[0])},${Y(Bp[1])} ${X(Cp[0])},${Y(Cp[1])}`}
        fill={TONE_FILL.emerald}
        stroke={EMERALD}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {showImageRightAngle && (
        <RightAngleMark vx={X(Ap[0])} vy={Y(Ap[1])} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
      )}
      {questionAngle && (
        <text x={X(Ap[0]) + 14} y={Y(Ap[1]) - 12} fontSize={13.5} fontWeight={800} fill={ROSE}>
          {questionAngle}
        </text>
      )}

      {/* Összekötő eltolási nyilak */}
      {showConnectingArrows &&
        [
          [A, Ap, 'v'],
          [B, Bp, 'v'],
          [C, Cp, 'v'],
        ].map(([p1, p2, lbl], idx) => (
          <g key={`arr-${idx}`}>
            <line
              x1={X((p1 as [number, number])[0])}
              y1={Y((p1 as [number, number])[1])}
              x2={X((p2 as [number, number])[0])}
              y2={Y((p2 as [number, number])[1])}
              stroke={ROSE}
              strokeWidth={1.9}
              strokeDasharray="5 3"
              data-arrow-kind="vector"
              markerEnd={`url(#${markerPrefix}-rose)`}
            />
            {showVectorLabels && idx === 2 && (
              <text
                x={(X((p1 as [number, number])[0]) + X((p2 as [number, number])[0])) / 2}
                y={(Y((p1 as [number, number])[1]) + Y((p2 as [number, number])[1])) / 2 - 8}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill={ROSE}
              >
                {lbl as string}
              </text>
            )}
          </g>
        ))}

      {/* Csúcsok és címkék */}
      {[
        { pt: A, label: 'A', ox: -10, oy: 14, color: INDIGO },
        { pt: B, label: 'B', ox: 8, oy: 14, color: INDIGO },
        { pt: C, label: 'C', ox: -10, oy: -8, color: INDIGO },
        { pt: Ap, label: "A'", ox: -10, oy: 14, color: EMERALD },
        { pt: Bp, label: "B'", ox: 10, oy: 14, color: EMERALD },
        { pt: Cp, label: "C'", ox: -6, oy: -8, color: EMERALD },
      ].map((v, idx) => (
        <g key={`vtx-${idx}`}>
          <circle cx={X(v.pt[0])} cy={Y(v.pt[1])} r={3.5} fill={v.color} stroke="#ffffff" strokeWidth={1} />
          <text x={X(v.pt[0]) + v.ox} y={Y(v.pt[1]) + v.oy} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {/* Oldalhosszak (opcionális) */}
      <text x={(X(A[0]) + X(B[0])) / 2} y={Y(A[1]) + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={INDIGO}>
        {sideLabels[1]}
      </text>
      <text x={X(A[0]) - 8} y={(Y(A[1]) + Y(C[1])) / 2 + 4} textAnchor="end" fontSize={11} fontWeight={600} fill={INDIGO}>
        {sideLabels[0]}
      </text>

      {!hideImageSideLabels && (
        <text
          x={(X(Ap[0]) + X(Bp[0])) / 2}
          y={Y(Ap[1]) + 16}
          textAnchor="middle"
          fontSize={11}
          fontWeight={600}
          fill={EMERALD}
        >
          {sideLabels[1]}
        </text>
      )}

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. Eltolás vektorral a síkon (vektorok párhuzamossága és egyenlősége, illetve paralelogramma-kapcsolat).
 */
export function VectorTranslationFigure({
  mode = 'triangle',
  showStandaloneVector = true,
  hideImage = false,
  showConnectingVectors = true,
  vectorLabel = 'v',
  questionTarget,
  title = 'Eltolás v vektorral a síkon',
  footer = "Minden pont ugyanakkora távolságra és ugyanabba az irányba mozdul el: AA' = BB' = CC' = v.",
  ariaLabel = 'Alakzat eltolása adott vektorral a síkon',
  maxWidth = 460,
}: {
  mode?: 'triangle' | 'parallelogram';
  showStandaloneVector?: boolean;
  hideImage?: boolean;
  showConnectingVectors?: boolean;
  vectorLabel?: string;
  questionTarget?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `vtf-${uid}`;

  const W = 450;
  const titleLines = title ? wrapSvgText(title, 56) : [];
  const footerLines = footer ? wrapSvgText(footer, 68) : [];
  const padT = titleLines.length > 0 ? 18 + titleLines.length * 16 : 16;
  const padB = footerLines.length > 0 ? 16 + footerLines.length * 15 : 16;
  const bodyH = 190;
  const H = padT + bodyH + padB;

  const oy = padT;
  const vx = 148;
  const vy = -38;

  // Vektor definíciós helye fent balra
  const vStart: [number, number] = [34, oy + 46];
  const vEnd: [number, number] = [vStart[0] + 100, vStart[1] - 26];

  const usedTones: FigureTone[] = [];
  if (showStandaloneVector) usedTones.push('rose');
  if (showConnectingVectors && !hideImage) usedTones.push('rose');

  if (mode === 'parallelogram') {
    const A: [number, number] = [90, oy + 148];
    const B: [number, number] = [148, oy + 78];
    const Ap: [number, number] = [A[0] + vx, A[1] + vy];
    const Bp: [number, number] = [B[0] + vx, B[1] + vy];

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <VectorMarkerDefs prefix={markerPrefix} tones={usedTones} />
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

        {titleLines.map((line, i) => (
          <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
            {line}
          </text>
        ))}

        {/* Kiemelt paralelogramma kitöltés */}
        {!hideImage && (
          <polygon
            points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${Bp[0]},${Bp[1]} ${Ap[0]},${Ap[1]}`}
            fill="rgba(79, 70, 229, 0.06)"
            stroke="none"
          />
        )}

        {/* Eredeti AB szakasz */}
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />

        {/* Kép A'B' szakasz */}
        {!hideImage && (
          <line x1={Ap[0]} y1={Ap[1]} x2={Bp[0]} y2={Bp[1]} stroke={EMERALD} strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Összekötő eltolásvektorok */}
        {showConnectingVectors && !hideImage && (
          <>
            <line
              x1={A[0]}
              y1={A[1]}
              x2={Ap[0]}
              y2={Ap[1]}
              stroke={ROSE}
              strokeWidth={2.2}
              strokeDasharray="5 3"
              data-arrow-kind="vector"
              markerEnd={`url(#${markerPrefix}-rose)`}
            />
            <line
              x1={B[0]}
              y1={B[1]}
              x2={Bp[0]}
              y2={Bp[1]}
              stroke={ROSE}
              strokeWidth={2.2}
              strokeDasharray="5 3"
              data-arrow-kind="vector"
              markerEnd={`url(#${markerPrefix}-rose)`}
            />
            <text x={(A[0] + Ap[0]) / 2 + 6} y={(A[1] + Ap[1]) / 2 + 16} fontSize={12} fontWeight={700} fill={ROSE}>
              {vectorLabel}
            </text>
            <text x={(B[0] + Bp[0]) / 2} y={(B[1] + Bp[1]) / 2 - 10} fontSize={12} fontWeight={700} fill={ROSE}>
              {vectorLabel}
            </text>
          </>
        )}

        {/* Önálló vektor */}
        {showStandaloneVector && (
          <g>
            <line
              x1={vStart[0]}
              y1={vStart[1]}
              x2={vEnd[0]}
              y2={vEnd[1]}
              stroke={ROSE}
              strokeWidth={2.6}
              data-arrow-kind="vector"
              markerEnd={`url(#${markerPrefix}-rose)`}
            />
            <text x={(vStart[0] + vEnd[0]) / 2 - 6} y={(vStart[1] + vEnd[1]) / 2 - 10} fontSize={13} fontWeight={700} fill={ROSE}>
              {vectorLabel}
            </text>
          </g>
        )}

        {/* Csúcsok */}
        {[
          { pt: A, label: 'A', dx: -12, dy: 12, color: INDIGO },
          { pt: B, label: 'B', dx: -12, dy: -8, color: INDIGO },
          ...(!hideImage
            ? [
                { pt: Ap, label: "A'", dx: 12, dy: 12, color: EMERALD },
                { pt: Bp, label: "B'", dx: 12, dy: -8, color: EMERALD },
              ]
            : []),
        ].map((v, idx) => (
          <g key={`p-${idx}`}>
            <circle cx={v.pt[0]} cy={v.pt[1]} r={4} fill={v.color} stroke="#ffffff" strokeWidth={1.1} />
            <text x={v.pt[0] + v.dx} y={v.pt[1] + v.dy} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
              {v.label}
            </text>
          </g>
        ))}

        {questionTarget && (
          <text x={(Ap[0] + Bp[0]) / 2 + 16} y={(Ap[1] + Bp[1]) / 2} fontSize={15} fontWeight={800} fill={ROSE}>
            {questionTarget}
          </text>
        )}

        {footerLines.map((line, i) => (
          <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // Háromszög eltolása vektorral
  const A: [number, number] = [78, oy + 150];
  const B: [number, number] = [174, oy + 156];
  const C: [number, number] = [118, oy + 76];

  const Ap: [number, number] = [A[0] + vx, A[1] + vy];
  const Bp: [number, number] = [B[0] + vx, B[1] + vy];
  const Cp: [number, number] = [C[0] + vx, C[1] + vy];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={usedTones} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {/* Önálló vektor */}
      {showStandaloneVector && (
        <g>
          <line
            x1={vStart[0]}
            y1={vStart[1]}
            x2={vEnd[0]}
            y2={vEnd[1]}
            stroke={ROSE}
            strokeWidth={2.6}
            data-arrow-kind="vector"
            markerEnd={`url(#${markerPrefix}-rose)`}
          />
          <text x={(vStart[0] + vEnd[0]) / 2 - 4} y={(vStart[1] + vEnd[1]) / 2 - 10} fontSize={13} fontWeight={700} fill={ROSE}>
            {vectorLabel}
          </text>
        </g>
      )}

      {/* Eredeti háromszög */}
      <polygon
        points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`}
        fill={TONE_FILL.indigo}
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Kép háromszög */}
      {!hideImage && (
        <polygon
          points={`${Ap[0]},${Ap[1]} ${Bp[0]},${Bp[1]} ${Cp[0]},${Cp[1]}`}
          fill={TONE_FILL.emerald}
          stroke={EMERALD}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      )}

      {/* Összekötő vektorok */}
      {showConnectingVectors && !hideImage && (
        <>
          {[
            [A, Ap],
            [B, Bp],
            [C, Cp],
          ].map(([p1, p2], idx) => (
            <line
              key={`cv-${idx}`}
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke={ROSE}
              strokeWidth={1.9}
              strokeDasharray="5 3"
              data-arrow-kind="vector"
              markerEnd={`url(#${markerPrefix}-rose)`}
            />
          ))}
        </>
      )}

      {/* Csúcsok */}
      {[
        { pt: A, label: 'A', dx: -12, dy: 12, color: INDIGO },
        { pt: B, label: 'B', dx: 12, dy: 14, color: INDIGO },
        { pt: C, label: 'C', dx: -10, dy: -10, color: INDIGO },
        ...(!hideImage
          ? [
              { pt: Ap, label: "A'", dx: -10, dy: 14, color: EMERALD },
              { pt: Bp, label: "B'", dx: 12, dy: 14, color: EMERALD },
              { pt: Cp, label: "C'", dx: 6, dy: -10, color: EMERALD },
            ]
          : []),
      ].map((v, idx) => (
        <g key={`vtx-${idx}`}>
          <circle cx={v.pt[0]} cy={v.pt[1]} r={3.8} fill={v.color} stroke="#ffffff" strokeWidth={1.1} />
          <text x={v.pt[0] + v.dx} y={v.pt[1] + v.dy} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {questionTarget && (
        <text x={320} y={oy + 110} fontSize={16} fontWeight={800} fill={ROSE}>
          {questionTarget}
        </text>
      )}

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 4. Egymás utáni eltolások (vektorösszeg és ellentett vektor).
 */
export function SuccessiveTranslationFigure({
  mode = 'sum',
  v1Label = 'v1',
  v2Label = 'v2',
  sumLabel = 'v1 + v2',
  showSumArrow = true,
  title = 'Egymás utáni eltolások helyettesítése egyetlen eltolással',
  footer = "Az A pontból előbb v1-gyel A'-be, majd v2-vel A''-be jutunk. Egy lépésben az A -> A'' vektor visz oda.",
  ariaLabel = 'Egymás utáni eltolások összegzése vagy ellentétes eltolás',
  maxWidth = 450,
}: {
  mode?: 'sum' | 'reverse';
  v1Label?: string;
  v2Label?: string;
  sumLabel?: string;
  showSumArrow?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `stf-${uid}`;

  const W = 440;
  const titleLines = title ? wrapSvgText(title, 54) : [];
  const footerLines = footer ? wrapSvgText(footer, 66) : [];
  const padT = titleLines.length > 0 ? 18 + titleLines.length * 16 : 16;
  const padB = footerLines.length > 0 ? 16 + footerLines.length * 15 : 16;
  const H = padT + 160 + padB;

  const oy = padT;

  if (mode === 'reverse') {
    const P: [number, number] = [92, oy + 104];
    const Pp: [number, number] = [334, oy + 52];
    const usedTones: FigureTone[] = ['indigo', 'rose'];
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <VectorMarkerDefs prefix={markerPrefix} tones={usedTones} />
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

        {titleLines.map((line, i) => (
          <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
            {line}
          </text>
        ))}

        {/* Oda: v */}
        <line
          x1={P[0]}
          y1={P[1] - 7}
          x2={Pp[0]}
          y2={Pp[1] - 7}
          stroke={INDIGO}
          strokeWidth={2.5}
          data-arrow-kind="vector"
          markerEnd={`url(#${markerPrefix}-indigo)`}
        />
        <text x={(P[0] + Pp[0]) / 2} y={(P[1] + Pp[1]) / 2 - 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {v1Label}
        </text>

        {/* Vissza: -v */}
        <line
          x1={Pp[0]}
          y1={Pp[1] + 9}
          x2={P[0]}
          y2={P[1] + 9}
          stroke={ROSE}
          strokeWidth={2.5}
          strokeDasharray="6 3"
          data-arrow-kind="vector"
          markerEnd={`url(#${markerPrefix}-rose)`}
        />
        <text x={(P[0] + Pp[0]) / 2} y={(P[1] + Pp[1]) / 2 + 28} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
          {v2Label}
        </text>

        <circle cx={P[0]} cy={P[1]} r={4.5} fill={SLATE} stroke="#ffffff" strokeWidth={1.2} />
        <text x={P[0] - 14} y={P[1] + 4} fontSize={13.5} fontWeight={700} fill={SLATE}>
          P
        </text>

        <circle cx={Pp[0]} cy={Pp[1]} r={4.5} fill={SLATE} stroke="#ffffff" strokeWidth={1.2} />
        <text x={Pp[0] + 14} y={Pp[1] + 4} fontSize={13.5} fontWeight={700} fill={SLATE}>
          P&apos;
        </text>

        {footerLines.map((line, i) => (
          <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  const A: [number, number] = [66, oy + 124];
  const Ap: [number, number] = [212, oy + 40];
  const App: [number, number] = [364, oy + 96];

  const usedTones: FigureTone[] = ['indigo', 'purple', ...(showSumArrow ? (['emerald'] as FigureTone[]) : [])];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={usedTones} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {/* v1 */}
      <line
        x1={A[0]}
        y1={A[1]}
        x2={Ap[0]}
        y2={Ap[1]}
        stroke={INDIGO}
        strokeWidth={2.5}
        data-arrow-kind="vector"
        markerEnd={`url(#${markerPrefix}-indigo)`}
      />
      <text x={(A[0] + Ap[0]) / 2 - 12} y={(A[1] + Ap[1]) / 2 - 10} fontSize={13} fontWeight={700} fill={INDIGO}>
        {v1Label}
      </text>

      {/* v2 */}
      <line
        x1={Ap[0]}
        y1={Ap[1]}
        x2={App[0]}
        y2={App[1]}
        stroke={PURPLE}
        strokeWidth={2.5}
        data-arrow-kind="vector"
        markerEnd={`url(#${markerPrefix}-purple)`}
      />
      <text x={(Ap[0] + App[0]) / 2 + 10} y={(Ap[1] + App[1]) / 2 - 10} fontSize={13} fontWeight={700} fill={PURPLE}>
        {v2Label}
      </text>

      {/* v1 + v2 */}
      {showSumArrow && (
        <>
          <line
            x1={A[0]}
            y1={A[1]}
            x2={App[0]}
            y2={App[1]}
            stroke={EMERALD}
            strokeWidth={2.6}
            strokeDasharray="6 3"
            data-arrow-kind="vector"
            markerEnd={`url(#${markerPrefix}-emerald)`}
          />
          <text x={(A[0] + App[0]) / 2} y={(A[1] + App[1]) / 2 + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={EMERALD}>
            {sumLabel}
          </text>
        </>
      )}

      {[
        { pt: A, label: 'A', dx: -14, dy: 6 },
        { pt: Ap, label: "A'", dx: 0, dy: -12 },
        { pt: App, label: "A''", dx: 16, dy: 6 },
      ].map((v, idx) => (
        <g key={`pt-${idx}`}>
          <circle cx={v.pt[0]} cy={v.pt[1]} r={4.2} fill={SLATE} stroke="#ffffff" strokeWidth={1.1} />
          <text x={v.pt[0] + v.dx} y={v.pt[1] + v.dy} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

export interface CandidatePanelSpec {
  badge: string;
  orig: [number, number][];
  cand: [number, number][];
  arrow?: { from: [number, number]; to: [number, number] };
}

/**
 * 5. Négy jelölt ábra (A, B, C, D) eltolás felismeréséhez – kvízekhez válaszszivárgás nélkül.
 */
export function CandidateTranslationsFigure({
  panels,
  cols = 6,
  rows = 4,
  ariaLabel = 'Négy válaszlehetőség eltolás felismerésére',
  maxWidth = 450,
}: {
  panels: [CandidatePanelSpec, CandidatePanelSpec, CandidatePanelSpec, CandidatePanelSpec];
  cols?: number;
  rows?: number;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `ctf-${uid}`;

  const u = 22;
  const cellW = cols * u + 28;
  const cellH = rows * u + 36;
  const gap = 14;
  const pad = 14;
  const W = pad * 2 + cellW * 2 + gap;
  const H = pad * 2 + cellH * 2 + gap;

  const hasArrow = panels.some((p) => Boolean(p.arrow));
  const usedTones: FigureTone[] = hasArrow ? ['rose'] : [];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={usedTones} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {panels.map((p, idx) => {
        const colIdx = idx % 2;
        const rowIdx = Math.floor(idx / 2);
        const bx = pad + colIdx * (cellW + gap);
        const by = pad + rowIdx * (cellH + gap);
        const gx0 = bx + 14;
        const gy0 = by + 26;

        const X = (gx: number) => gx0 + gx * u;
        const Y = (gy: number) => gy0 + (rows - gy) * u;

        const origPts = p.orig.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
        const candPts = p.cand.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');

        return (
          <g key={`panel-${idx}`}>
            <rect x={bx} y={by} width={cellW} height={cellH} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
            <text x={bx + 12} y={by + 18} fontSize={12.5} fontWeight={800} fill={SLATE}>
              {p.badge}
            </text>

            {Array.from({ length: cols + 1 }, (_, i) => (
              <line key={`c-${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(rows)} stroke={GRID} strokeWidth={0.9} />
            ))}
            {Array.from({ length: rows + 1 }, (_, j) => (
              <line key={`r-${j}`} x1={X(0)} x2={X(cols)} y1={Y(j)} y2={Y(j)} stroke={GRID} strokeWidth={0.9} />
            ))}

            <polygon points={origPts} fill={TONE_FILL.indigo} stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
            <polygon points={candPts} fill={TONE_FILL.emerald} stroke={EMERALD} strokeWidth={2} strokeLinejoin="round" />

            {p.arrow && (
              <line
                x1={X(p.arrow.from[0])}
                y1={Y(p.arrow.from[1])}
                x2={X(p.arrow.to[0])}
                y2={Y(p.arrow.to[1])}
                stroke={ROSE}
                strokeWidth={1.9}
                data-arrow-kind="vector"
                markerEnd={`url(#${markerPrefix}-rose)`}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 6. Négyszög (trapéz) eltolása: párhuzamos és egyenlő oldalú képek, párhuzamos eltolási nyilak.
 */
export function PolygonTranslationConstructionFigure({
  title = 'Négyszög eltolása: minden megfelelő oldal párhuzamos és egyenlő',
  footer = "AB || A'B', BC || B'C', CD || C'D', DA || D'A', és az elmozdulások egyenlő hosszúak és párhuzamosak.",
  ariaLabel = 'Négyszög eltolása párhuzamos eltolási nyilakkal',
  maxWidth = 460,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `ptc-${uid}`;

  const W = 450;
  const titleLines = title ? wrapSvgText(title, 56) : [];
  const footerLines = footer ? wrapSvgText(footer, 68) : [];
  const padT = titleLines.length > 0 ? 18 + titleLines.length * 16 : 16;
  const padB = footerLines.length > 0 ? 16 + footerLines.length * 15 : 16;
  const oy = padT;
  const H = padT + 184 + padB;

  const dx = 165;
  const dy = -28;

  const A: [number, number] = [56, oy + 148];
  const B: [number, number] = [174, oy + 148];
  const C: [number, number] = [148, oy + 76];
  const D: [number, number] = [84, oy + 76];

  const Ap: [number, number] = [A[0] + dx, A[1] + dy];
  const Bp: [number, number] = [B[0] + dx, B[1] + dy];
  const Cp: [number, number] = [C[0] + dx, C[1] + dy];
  const Dp: [number, number] = [D[0] + dx, D[1] + dy];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={['rose']} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {/* Összekötő párhuzamos eltolási nyilak */}
      {[
        [A, Ap],
        [B, Bp],
        [C, Cp],
        [D, Dp],
      ].map(([p1, p2], idx) => (
        <line
          key={`arr-${idx}`}
          x1={p1[0]}
          y1={p1[1]}
          x2={p2[0]}
          y2={p2[1]}
          stroke={ROSE}
          strokeWidth={1.8}
          strokeDasharray="5 3"
          data-arrow-kind="vector"
          markerEnd={`url(#${markerPrefix}-rose)`}
        />
      ))}

      {/* Eredeti négyszög */}
      <polygon
        points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`}
        fill={TONE_FILL.indigo}
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Kép négyszög */}
      <polygon
        points={`${Ap[0]},${Ap[1]} ${Bp[0]},${Bp[1]} ${Cp[0]},${Cp[1]} ${Dp[0]},${Dp[1]}`}
        fill={TONE_FILL.emerald}
        stroke={EMERALD}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Csúcsok */}
      {[
        { pt: A, label: 'A', ox: -12, oy: 12, color: INDIGO },
        { pt: B, label: 'B', ox: 12, oy: 14, color: INDIGO },
        { pt: C, label: 'C', ox: 10, oy: -8, color: INDIGO },
        { pt: D, label: 'D', ox: -12, oy: -8, color: INDIGO },
        { pt: Ap, label: "A'", ox: -10, oy: 15, color: EMERALD },
        { pt: Bp, label: "B'", ox: 12, oy: 14, color: EMERALD },
        { pt: Cp, label: "C'", ox: 12, oy: -8, color: EMERALD },
        { pt: Dp, label: "D'", ox: -10, oy: -8, color: EMERALD },
      ].map((v, idx) => (
        <g key={`vtx-${idx}`}>
          <circle cx={v.pt[0]} cy={v.pt[1]} r={3.6} fill={v.color} stroke="#ffffff" strokeWidth={1} />
          <text x={v.pt[0] + v.ox} y={v.pt[1] + v.oy} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 7. Az eltolások sorrendjének felcserélhetősége (v1 + v2 = v2 + v1 paralelogramma-szabály).
 */
export function CommutativeTranslationFigure({
  v1Label = 'v1',
  v2Label = 'v2',
  sumLabel = 'v1 + v2 = v2 + v1',
  title = 'Az eltolások sorrendje felcserélhető',
  footer = "Mindegy, hogy előbb v1-gyel majd v2-vel, vagy előbb v2-vel majd v1-gyel tolunk: ugyanabba az A'' pontba jutunk.",
  ariaLabel = 'Eltolások sorrendjének felcserélhetősége paralelogrammával',
  maxWidth = 450,
}: {
  v1Label?: string;
  v2Label?: string;
  sumLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `ctf2-${uid}`;

  const W = 450;
  const titleLines = title ? wrapSvgText(title, 56) : [];
  const footerLines = footer ? wrapSvgText(footer, 68) : [];
  const padT = titleLines.length > 0 ? 18 + titleLines.length * 16 : 16;
  const padB = footerLines.length > 0 ? 16 + footerLines.length * 15 : 16;
  const oy = padT;
  const H = padT + 178 + padB;

  const A: [number, number] = [68, oy + 140];
  const B1: [number, number] = [232, oy + 140]; // +v1
  const B2: [number, number] = [148, oy + 46]; // +v2
  const App: [number, number] = [312, oy + 46]; // +v1+v2

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={['indigo', 'purple', 'emerald']} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {/* Halvány paralelogramma kitöltés */}
      <polygon
        points={`${A[0]},${A[1]} ${B1[0]},${B1[1]} ${App[0]},${App[1]} ${B2[0]},${B2[1]}`}
        fill="rgba(79, 70, 229, 0.05)"
        stroke="none"
      />

      {/* Alsó út: v1 majd v2 */}
      <line x1={A[0]} y1={A[1]} x2={B1[0]} y2={B1[1]} stroke={INDIGO} strokeWidth={2.5} data-arrow-kind="vector" markerEnd={`url(#${markerPrefix}-indigo)`} />
      <text x={(A[0] + B1[0]) / 2} y={A[1] + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {v1Label}
      </text>
      <line x1={B1[0]} y1={B1[1]} x2={App[0]} y2={App[1]} stroke={PURPLE} strokeWidth={2.5} data-arrow-kind="vector" markerEnd={`url(#${markerPrefix}-purple)`} />
      <text x={(B1[0] + App[0]) / 2 + 16} y={(B1[1] + App[1]) / 2 + 6} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {v2Label}
      </text>

      {/* Felső út: v2 majd v1 (szaggatott) */}
      <line x1={A[0]} y1={A[1]} x2={B2[0]} y2={B2[1]} stroke={PURPLE} strokeWidth={2.1} strokeDasharray="5 3" data-arrow-kind="vector" markerEnd={`url(#${markerPrefix}-purple)`} />
      <text x={(A[0] + B2[0]) / 2 - 18} y={(A[1] + B2[1]) / 2} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {v2Label}
      </text>
      <line x1={B2[0]} y1={B2[1]} x2={App[0]} y2={App[1]} stroke={INDIGO} strokeWidth={2.1} strokeDasharray="5 3" data-arrow-kind="vector" markerEnd={`url(#${markerPrefix}-indigo)`} />
      <text x={(B2[0] + App[0]) / 2} y={B2[1] - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {v1Label}
      </text>

      {/* Eredő átló */}
      <line x1={A[0]} y1={A[1]} x2={App[0]} y2={App[1]} stroke={EMERALD} strokeWidth={2.8} data-arrow-kind="vector" markerEnd={`url(#${markerPrefix}-emerald)`} />
      <text x={(A[0] + App[0]) / 2 + 6} y={(A[1] + App[1]) / 2 + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        {sumLabel}
      </text>

      {/* Pontok */}
      {[
        { pt: A, label: 'A', ox: -14, oy: 6 },
        { pt: B1, label: 'B1', ox: 14, oy: 12 },
        { pt: B2, label: 'B2', ox: -14, oy: -6 },
        { pt: App, label: "A''", ox: 16, oy: 4 },
      ].map((v, idx) => (
        <g key={`pt-${idx}`}>
          <circle cx={v.pt[0]} cy={v.pt[1]} r={4} fill={SLATE} stroke="#ffffff" strokeWidth={1.1} />
          <text x={v.pt[0] + v.ox} y={v.pt[1] + v.oy} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 8. Eltolás és szögszámítás: az ABB'A' paralelogramma szögei (szemközti szögek egyenlők, szomszédosak összege 180°).
 */
export function TranslationParallelogramAnglesFigure({
  alphaLabel = '65°',
  betaLabel = '115°',
  sideLabel = 'AB',
  vectorLabel = 'v',
  title = "Szögszámítás eltolással: az ABB'A' paralelogramma",
  footer = "A párhuzamos oldalak miatt a szemközti szögek egyenlők (65°), a szomszédosak összege 180° (65° + 115° = 180°).",
  ariaLabel = 'Szakasz eltolásával keletkező paralelogramma szögei',
  maxWidth = 450,
}: {
  alphaLabel?: string;
  betaLabel?: string;
  sideLabel?: string;
  vectorLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `tpa-${uid}`;

  const W = 450;
  const titleLines = title ? wrapSvgText(title, 56) : [];
  const footerLines = footer ? wrapSvgText(footer, 68) : [];
  const padT = titleLines.length > 0 ? 18 + titleLines.length * 16 : 16;
  const padB = footerLines.length > 0 ? 16 + footerLines.length * 15 : 16;
  const oy = padT;
  const H = padT + 186 + padB;

  const A: [number, number] = [76, oy + 146];
  const B: [number, number] = [132, oy + 52];
  const Ap: [number, number] = [278, oy + 146];
  const Bp: [number, number] = [334, oy + 52];

  const arcPath = (vx: number, vy: number, ux: number, uy: number, wx: number, wy: number, r: number) => {
    const lu = Math.hypot(ux, uy) || 1;
    const lw = Math.hypot(wx, wy) || 1;
    const nux = ux / lu;
    const nuy = uy / lu;
    const nwx = wx / lw;
    const nwy = wy / lw;
    const p1x = vx + r * nux;
    const p1y = vy + r * nuy;
    const p2x = vx + r * nwx;
    const p2y = vy + r * nwy;
    const sweep = nux * nwy - nuy * nwx >= 0 ? 1 : 0;
    return {
      sector: `M ${vx} ${vy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`,
      arc: `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
    };
  };

  const arcA = arcPath(A[0], A[1], B[0] - A[0], B[1] - A[1], Ap[0] - A[0], Ap[1] - A[1], 28);
  const arcAp = arcPath(Ap[0], Ap[1], A[0] - Ap[0], A[1] - Ap[1], Bp[0] - Ap[0], Bp[1] - Ap[1], 24);
  const arcBp = arcPath(Bp[0], Bp[1], B[0] - Bp[0], B[1] - Bp[1], Ap[0] - Bp[0], Ap[1] - Bp[1], 28);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={['rose']} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      <polygon
        points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${Bp[0]},${Bp[1]} ${Ap[0]},${Ap[1]}`}
        fill="rgba(79, 70, 229, 0.06)"
        stroke="none"
      />

      {/* Szögívek */}
      <path d={arcA.sector} fill="rgba(217, 119, 6, 0.16)" />
      <path d={arcA.arc} fill="none" stroke={AMBER} strokeWidth={1.8} />
      <text x={A[0] + 34} y={A[1] - 12} fontSize={12} fontWeight={700} fill={AMBER}>
        {alphaLabel}
      </text>

      <path d={arcAp.sector} fill="rgba(124, 58, 237, 0.15)" />
      <path d={arcAp.arc} fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={Ap[0] - 42} y={Ap[1] - 12} fontSize={12} fontWeight={700} fill={PURPLE}>
        {betaLabel}
      </text>

      <path d={arcBp.sector} fill="rgba(217, 119, 6, 0.16)" />
      <path d={arcBp.arc} fill="none" stroke={AMBER} strokeWidth={1.8} />
      <text x={Bp[0] - 54} y={Bp[1] + 24} fontSize={12} fontWeight={700} fill={AMBER}>
        {alphaLabel}
      </text>

      {/* Oldalak */}
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />
      <text x={(A[0] + B[0]) / 2 - 18} y={(A[1] + B[1]) / 2} fontSize={12} fontWeight={700} fill={INDIGO}>
        {sideLabel}
      </text>

      <line x1={Ap[0]} y1={Ap[1]} x2={Bp[0]} y2={Bp[1]} stroke={EMERALD} strokeWidth={3} strokeLinecap="round" />

      {/* Eltolásvektorok */}
      <line x1={A[0]} y1={A[1]} x2={Ap[0]} y2={Ap[1]} stroke={ROSE} strokeWidth={2.3} data-arrow-kind="vector" markerEnd={`url(#${markerPrefix}-rose)`} />
      <text x={(A[0] + Ap[0]) / 2} y={A[1] + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {vectorLabel}
      </text>

      <line x1={B[0]} y1={B[1]} x2={Bp[0]} y2={Bp[1]} stroke={ROSE} strokeWidth={2.3} strokeDasharray="5 3" data-arrow-kind="vector" markerEnd={`url(#${markerPrefix}-rose)`} />
      <text x={(B[0] + Bp[0]) / 2} y={B[1] - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {vectorLabel}
      </text>

      {/* Csúcsok */}
      {[
        { pt: A, label: 'A', ox: -14, oy: 12, color: INDIGO },
        { pt: B, label: 'B', ox: -12, oy: -8, color: INDIGO },
        { pt: Ap, label: "A'", ox: 12, oy: 12, color: EMERALD },
        { pt: Bp, label: "B'", ox: 14, oy: -8, color: EMERALD },
      ].map((v, idx) => (
        <g key={`vtx-${idx}`}>
          <circle cx={v.pt[0]} cy={v.pt[1]} r={4} fill={v.color} stroke="#ffffff" strokeWidth={1.1} />
          <text x={v.pt[0] + v.ox} y={v.pt[1] + v.oy} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 9. Sávdísz (periodikus minta) eltolással: az alapmotívum ismétlése azonos lépésközzel.
 */
export function FriezePatternFigure({
  periodLabel = '4 egység',
  title = 'Sávdísz készítése ismételt eltolással',
  footer = 'Az alapmotívumot minden lépésben ugyanakkora vízszintes eltolással (periódussal) ismételjük meg.',
  ariaLabel = 'Periodikus sávdísz minta ismétlődő eltolással',
  maxWidth = 460,
}: {
  periodLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const markerPrefix = `frz-${uid}`;

  const W = 460;
  const titleLines = title ? wrapSvgText(title, 58) : [];
  const footerLines = footer ? wrapSvgText(footer, 70) : [];
  const padT = titleLines.length > 0 ? 18 + titleLines.length * 16 : 16;
  const padB = footerLines.length > 0 ? 16 + footerLines.length * 15 : 16;
  const oy = padT;
  const H = padT + 132 + padB;

  const stripTop = oy + 40;
  const stripBot = oy + 106;
  const step = 96;
  const x0 = 38;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <VectorMarkerDefs prefix={markerPrefix} tones={['rose']} />
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={20 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {/* Sáv határoló vonalai */}
      <line x1={22} y1={stripTop} x2={W - 22} y2={stripTop} stroke={MUTED} strokeWidth={1.4} />
      <line x1={22} y1={stripBot} x2={W - 22} y2={stripBot} stroke={MUTED} strokeWidth={1.4} />

      {/* 4 ismétlődő motívum (aszimmetrikus zászló/nyílhegy, hogy az eltolás iránya egyértelmű legyen) */}
      {[0, 1, 2, 3].map((k) => {
        const bx = x0 + k * step;
        const tone = k === 0 ? INDIGO : EMERALD;
        const fill = k === 0 ? TONE_FILL.indigo : TONE_FILL.emerald;
        const pts = [
          [bx, stripBot - 8],
          [bx, stripTop + 10],
          [bx + 46, stripTop + 26],
          [bx + 18, stripTop + 40],
          [bx + 54, stripBot - 8],
        ]
          .map(([px, py]) => `${px},${py}`)
          .join(' ');
        return (
          <g key={`m-${k}`}>
            <polygon points={pts} fill={fill} stroke={tone} strokeWidth={2.2} strokeLinejoin="round" />
            <circle cx={bx} cy={stripTop + 10} r={3.2} fill={tone} />
          </g>
        );
      })}

      {/* Periodikus eltolási nyilak felül */}
      {[0, 1, 2].map((k) => {
        const x1 = x0 + k * step;
        const x2 = x0 + (k + 1) * step;
        return (
          <g key={`pa-${k}`}>
            <line
              x1={x1}
              y1={stripTop - 14}
              x2={x2 - 2}
              y2={stripTop - 14}
              stroke={ROSE}
              strokeWidth={2}
              data-arrow-kind="vector"
              markerEnd={`url(#${markerPrefix}-rose)`}
            />
            {k === 0 && (
              <text x={(x1 + x2) / 2} y={stripTop - 21} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
                {periodLabel}
              </text>
            )}
          </g>
        );
      })}

      <text x={x0 + 26} y={stripBot + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        Alapmotívum
      </text>

      {footerLines.map((line, i) => (
        <text key={`f-${i}`} x={18} y={H - 8 - (footerLines.length - 1 - i) * 15} fontSize={11.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}
