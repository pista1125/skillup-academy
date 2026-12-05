import { useId } from 'react';

/** 7.1 Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges – egyedi SVG-ábrák. */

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

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 14,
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

  // SVG képernyő-koordinátarendszerben (y lefelé nő):
  // Ha u × w > 0, az u -> w forgatás az óramutató járásával egyező (sweep = 1).
  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  // A pont az ív szögfelezőjén, ~0.495 * r távolságra a csúcstól (0.35 * (u + w)):
  const dx = vx + 0.35 * r * (nux + nwx);
  const dy = vy + 0.35 * r * (nuy + nwy);

  return (
    <g data-right-angle="mark">
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={Number(dx.toFixed(2))} cy={Number(dy.toFixed(2))} r={2} fill={color} />
    </g>
  );
}

/**
 * 1. Pont, egyenes, félegyenes és szakasz összehasonlító vagy egyedi felismerő ábra.
 */
export function LineRaySegmentFigure({
  mode = 'compare',
  singleKind = 'ray',
  pointLabels = ['O', 'P'],
  lineName = 'e',
  showTitle = true,
  ariaLabel,
  maxWidth = 460,
}: {
  mode?: 'compare' | 'single';
  singleKind?: 'point' | 'line' | 'ray' | 'segment';
  pointLabels?: [string, string];
  lineName?: string;
  showTitle?: boolean;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowSlate = `arr-sl-${uid}`;
  const arrowIndigo = `arr-in-${uid}`;
  const arrowPurple = `arr-pu-${uid}`;

  if (mode === 'single') {
    const W = 380;
    const H = 120;
    const [p1, p2] = pointLabels;
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Geometriai alakzat ábrája'}
      >
        <defs>
          <marker id={arrowIndigo} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={INDIGO} />
          </marker>
        </defs>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

        {singleKind === 'point' && (
          <g>
            <circle cx={190} cy={60} r={4.5} fill={ROSE} />
            <text x={202} y={54} fontSize={15} fontWeight={700} fill={SLATE}>
              {p1}
            </text>
          </g>
        )}

        {singleKind === 'line' && (
          <g>
            <line
              x1={42}
              y1={64}
              x2={338}
              y2={64}
              stroke={INDIGO}
              strokeWidth={2.5}
              markerStart={`url(#${arrowIndigo})`}
              markerEnd={`url(#${arrowIndigo})`}
            />
            <circle cx={125} cy={64} r={3.6} fill={SLATE} />
            <text x={125} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {p1}
            </text>
            <circle cx={255} cy={64} r={3.6} fill={SLATE} />
            <text x={255} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {p2}
            </text>
            <text x={324} y={48} fontSize={14} fontWeight={700} fontStyle="italic" fill={INDIGO}>
              {lineName}
            </text>
          </g>
        )}

        {singleKind === 'ray' && (
          <g>
            <line
              x1={76}
              y1={64}
              x2={332}
              y2={64}
              stroke={INDIGO}
              strokeWidth={2.5}
              markerEnd={`url(#${arrowIndigo})`}
            />
            <circle cx={76} cy={64} r={4.4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
            <text x={76} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {p1}
            </text>
            <circle cx={226} cy={64} r={3.6} fill={SLATE} />
            <text x={226} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {p2}
            </text>
          </g>
        )}

        {singleKind === 'segment' && (
          <g>
            <line x1={88} y1={64} x2={292} y2={64} stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
            <circle cx={88} cy={64} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
            <circle cx={292} cy={64} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
            <text x={88} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {p1}
            </text>
            <text x={292} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {p2}
            </text>
          </g>
        )}
      </svg>
    );
  }

  const W = 530;
  const H = 264;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Pont, egyenes, félegyenes és szakasz összehasonlítása'}
    >
      <defs>
        <marker id={arrowSlate} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={SLATE} />
        </marker>
        <marker id={arrowIndigo} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={INDIGO} />
        </marker>
        <marker id={arrowPurple} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={PURPLE} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {showTitle && (
        <text x={20} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
          Az alapfogalmak összehasonlítása
        </text>
      )}

      {/* 1. Pont */}
      <g transform="translate(0, 48)">
        <text x={24} y={6} fontSize={13} fontWeight={700} fill={ROSE}>
          Pont
        </text>
        <circle cx={196} cy={2} r={4.5} fill={ROSE} />
        <text x={207} y={-4} fontSize={13} fontWeight={700} fill={SLATE}>
          P
        </text>
        <text x={306} y={6} fontSize={11.5} fill={MUTED}>
          nincs kiterjedése (hely)
        </text>
      </g>

      <line x1={20} y1={74} x2={510} y2={74} stroke={GRID} strokeWidth={1} />

      {/* 2. Egyenes */}
      <g transform="translate(0, 102)">
        <text x={24} y={6} fontSize={13} fontWeight={700} fill={INDIGO}>
          Egyenes
        </text>
        <line
          x1={128}
          y1={2}
          x2={292}
          y2={2}
          stroke={INDIGO}
          strokeWidth={2.4}
          markerStart={`url(#${arrowIndigo})`}
          markerEnd={`url(#${arrowIndigo})`}
        />
        <text x={278} y={-8} fontSize={13} fontWeight={700} fontStyle="italic" fill={INDIGO}>
          e
        </text>
        <text x={306} y={6} fontSize={11.5} fill={MUTED}>
          mindkét irányban végtelen
        </text>
      </g>

      <line x1={20} y1={128} x2={510} y2={128} stroke={GRID} strokeWidth={1} />

      {/* 3. Félegyenes */}
      <g transform="translate(0, 156)">
        <text x={24} y={6} fontSize={13} fontWeight={700} fill={PURPLE}>
          Félegyenes
        </text>
        <line
          x1={142}
          y1={2}
          x2={292}
          y2={2}
          stroke={PURPLE}
          strokeWidth={2.4}
          markerEnd={`url(#${arrowPurple})`}
        />
        <circle cx={142} cy={2} r={4.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1} />
        <text x={142} y={-10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          O
        </text>
        <circle cx={232} cy={2} r={3.4} fill={SLATE} />
        <text x={232} y={-10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          P
        </text>
        <text x={306} y={6} fontSize={11.5} fill={MUTED}>
          kezdőpontja van, egyfelé végtelen
        </text>
      </g>

      <line x1={20} y1={182} x2={510} y2={182} stroke={GRID} strokeWidth={1} />

      {/* 4. Szakasz */}
      <g transform="translate(0, 212)">
        <text x={24} y={6} fontSize={13} fontWeight={700} fill={EMERALD}>
          Szakasz
        </text>
        <line x1={148} y1={2} x2={266} y2={2} stroke={EMERALD} strokeWidth={2.8} strokeLinecap="round" />
        <circle cx={148} cy={2} r={4.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
        <circle cx={266} cy={2} r={4.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
        <text x={148} y={-10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          A
        </text>
        <text x={266} y={-10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          B
        </text>
        <text x={306} y={6} fontSize={11.5} fill={MUTED}>
          két végpontja van, mérhető
        </text>
      </g>

      <text x={24} y={248} fontSize={11} fill={MUTED}>
        Jelölés: P pont | e egyenes | OP félegyenes (O a kezdőpont) | AB szakasz
      </text>
    </svg>
  );
}

export interface GridLineSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  labelPos?: 'start' | 'end' | 'mid';
  labelDx?: number;
  labelDy?: number;
  tone?: FigureTone;
  arrows?: boolean;
  dashed?: boolean;
  endpoints?: boolean;
}

export interface GridRightAngleSpec {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  color?: FigureTone;
}

export interface GridPointSpec {
  x: number;
  y: number;
  label: string;
  dx?: number;
  dy?: number;
  tone?: FigureTone;
}

/**
 * 2. Párhuzamos és merőleges egyenesek négyzethálón (magyar derékszög-jelöléssel).
 * Kvízekhez is rugalmasan paraméterezhető.
 */
export function ParallelPerpendicularGridFigure({
  cols = 10,
  rows = 6,
  lines,
  rightAngles = [],
  points = [],
  title,
  footer,
  ariaLabel = 'Egyenesek és szakaszok négyzethálón',
  maxWidth = 440,
}: {
  cols?: number;
  rows?: number;
  lines?: GridLineSpec[];
  rightAngles?: GridRightAngleSpec[];
  points?: GridPointSpec[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const u = 32;
  const padL = 26;
  const padR = 26;
  const gridW = cols * u + padL + padR;
  const W = title || footer ? Math.max(gridW, 440) : gridW;
  const gridShiftX = (W - gridW) / 2;

  const wrapLine = (text: string, maxChars: number): string[] => {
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
  };

  const titleLines = title ? wrapLine(title, Math.floor((W - 36) / 7)) : [];
  const footerLines = footer ? wrapLine(footer, Math.floor((W - 36) / 5.8)) : [];

  const padT = titleLines.length > 0 ? 20 + titleLines.length * 16 : 22;
  const padB = footerLines.length > 0 ? 18 + footerLines.length * 15 : 22;
  const H = rows * u + padT + padB;

  const X = (gx: number) => padL + gridShiftX + gx * u;
  const Y = (gy: number) => padT + (rows - gy) * u;

  const defaultLines: GridLineSpec[] = lines ?? [
    { x1: 0.6, y1: 5, x2: 5.4, y2: 5, label: 'e', labelPos: 'end', labelDy: -8, tone: 'indigo', arrows: true },
    { x1: 0.6, y1: 3, x2: 5.4, y2: 3, label: 'f', labelPos: 'end', labelDy: -8, tone: 'indigo', arrows: true },
    { x1: 7.5, y1: 0.5, x2: 7.5, y2: 5.5, label: 'g', labelPos: 'end', labelDx: 10, tone: 'emerald', arrows: true },
    { x1: 5.5, y1: 2, x2: 9.5, y2: 2, label: 'h', labelPos: 'end', labelDy: -8, tone: 'rose', arrows: true },
  ];

  const defaultRightAngles: GridRightAngleSpec[] =
    lines === undefined && rightAngles.length === 0
      ? [{ vx: 7.5, vy: 2, ux: 1, uy: 0, wx: 0, wy: 1, color: 'slate' }]
      : rightAngles;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <defs>
        {(['slate', 'indigo', 'purple', 'emerald', 'rose', 'amber'] as FigureTone[]).map((tone) => (
          <marker
            key={tone}
            id={`garr-${tone}-${uid}`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={TONE_COLOR[tone]} />
          </marker>
        ))}
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {titleLines.map((line, i) => (
        <text key={`t-${i}`} x={18} y={21 + i * 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {line}
        </text>
      ))}

      {/* Négyzetháló rácsvonalak (<line> elemekkel, kis <rect> nélkül) */}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`c-${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(rows)} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line key={`r-${j}`} x1={X(0)} x2={X(cols)} y1={Y(j)} y2={Y(j)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Egyenesek / szakaszok */}
      {defaultLines.map((ln, idx) => {
        const tone = ln.tone ?? 'indigo';
        const color = TONE_COLOR[tone];
        const marker = ln.arrows ? `url(#garr-${tone}-${uid})` : undefined;
        const lx =
          ln.labelPos === 'start'
            ? X(ln.x1)
            : ln.labelPos === 'mid'
              ? (X(ln.x1) + X(ln.x2)) / 2
              : X(ln.x2);
        const ly =
          ln.labelPos === 'start'
            ? Y(ln.y1)
            : ln.labelPos === 'mid'
              ? (Y(ln.y1) + Y(ln.y2)) / 2
              : Y(ln.y2);

        return (
          <g key={`ln-${idx}`}>
            <line
              x1={X(ln.x1)}
              y1={Y(ln.y1)}
              x2={X(ln.x2)}
              y2={Y(ln.y2)}
              stroke={color}
              strokeWidth={2.4}
              strokeDasharray={ln.dashed ? '6 4' : undefined}
              strokeLinecap={ln.endpoints ? 'round' : undefined}
              markerStart={ln.arrows ? marker : undefined}
              markerEnd={ln.arrows ? marker : undefined}
            />
            {ln.endpoints && (
              <>
                <circle cx={X(ln.x1)} cy={Y(ln.y1)} r={3.6} fill={color} />
                <circle cx={X(ln.x2)} cy={Y(ln.y2)} r={3.6} fill={color} />
              </>
            )}
            {ln.label && (
              <text
                x={lx + (ln.labelDx ?? 0)}
                y={ly + (ln.labelDy ?? -8)}
                textAnchor="middle"
                fontSize={13.5}
                fontWeight={700}
                fontStyle="italic"
                fill={color}
              >
                {ln.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Derékszög-jelölések (negyedkörív + pont) */}
      {defaultRightAngles.map((ra, idx) => (
        <RightAngleMark
          key={`ra-${idx}`}
          vx={X(ra.vx)}
          vy={Y(ra.vy)}
          ux={ra.ux}
          uy={-ra.uy}
          wx={ra.wx}
          wy={-ra.wy}
          r={13}
          color={TONE_COLOR[ra.color ?? 'slate']}
        />
      ))}

      {/* Kiemelt pontok */}
      {points.map((pt, idx) => {
        const c = TONE_COLOR[pt.tone ?? 'slate'];
        return (
          <g key={`pt-${idx}`}>
            <circle cx={X(pt.x)} cy={Y(pt.y)} r={4} fill={c} stroke="#ffffff" strokeWidth={1} />
            <text
              x={X(pt.x) + (pt.dx ?? 8)}
              y={Y(pt.y) + (pt.dy ?? -8)}
              fontSize={13}
              fontWeight={700}
              fill={SLATE}
            >
              {pt.label}
            </text>
          </g>
        );
      })}

      {footerLines.map((line, i) => (
        <text
          key={`f-${i}`}
          x={18}
          y={H - 10 - (footerLines.length - 1 - i) * 15}
          fontSize={11}
          fill={MUTED}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. Pont és egyenes távolsága: a merőleges szakasz a legrövidebb (PT < PA, PT < PB).
 */
export function DistancePointLineFigure({
  showLengths = true,
  questionTarget,
  ariaLabel = 'Pont és egyenes távolsága: a merőleges szakasz a legrövidebb',
  maxWidth = 430,
}: {
  showLengths?: boolean;
  questionTarget?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `dpl-arr-${uid}`;
  const W = 420;
  const H = showLengths ? 236 : 206;

  const px = 200;
  const py = 46;
  const ly = 166;
  const ax = 104;
  const tx = 200;
  const bx = 314;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={SLATE} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Pont és egyenes távolsága
      </text>

      {/* e egyenes */}
      <line
        x1={38}
        y1={ly}
        x2={382}
        y2={ly}
        stroke={SLATE}
        strokeWidth={2.2}
        markerStart={`url(#${arrowId})`}
        markerEnd={`url(#${arrowId})`}
      />
      <text x={372} y={ly - 10} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>
        e
      </text>

      {/* Ferde szakaszok PA és PB */}
      <line x1={px} y1={py} x2={ax} y2={ly} stroke={MUTED} strokeWidth={1.8} strokeDasharray="5 4" />
      <line x1={px} y1={py} x2={bx} y2={ly} stroke={MUTED} strokeWidth={1.8} strokeDasharray="5 4" />

      {/* Merőleges PT szakasz */}
      <line x1={px} y1={py} x2={tx} y2={ly} stroke={EMERALD} strokeWidth={2.8} />

      {/* Magyar derékszög-jelölés a T talppontnál */}
      <RightAngleMark vx={tx} vy={ly} ux={1} uy={0} wx={0} wy={-1} r={14} color={EMERALD} />

      {/* Pontok */}
      <circle cx={px} cy={py} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={px} y={py - 11} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        P
      </text>

      <circle cx={ax} cy={ly} r={3.8} fill={SLATE} />
      <text x={ax} y={ly + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A
      </text>

      <circle cx={tx} cy={ly} r={4.2} fill={EMERALD} />
      <text x={tx} y={ly + 18} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={EMERALD}>
        T
      </text>

      <circle cx={bx} cy={ly} r={3.8} fill={SLATE} />
      <text x={bx} y={ly + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        B
      </text>

      {/* Feliratok */}
      {showLengths ? (
        <>
          <text x={135} y={102} fontSize={11.5} fontWeight={600} fill={MUTED}>
            5,4 cm
          </text>
          <text x={208} y={110} fontSize={12.5} fontWeight={700} fill={EMERALD}>
            d = 3,6 cm
          </text>
          <text x={274} y={102} fontSize={11.5} fontWeight={600} fill={MUTED}>
            6,0 cm
          </text>
          <text x={20} y={204} fontSize={11} fill={MUTED}>
            T a merőleges talppontja; a P pont és az e egyenes
          </text>
          <text x={20} y={220} fontSize={11} fill={MUTED}>
            távolsága a PT szakasz hossza.
          </text>
        </>
      ) : (
        <text x={208} y={110} fontSize={13} fontWeight={700} fill={EMERALD}>
          {questionTarget ?? '?'}
        </text>
      )}
    </svg>
  );
}

/**
 * 4. Két párhuzamos egyenes távolsága (állandó merőleges távolság).
 */
export function ParallelDistanceFigure({
  distanceLabel = 'd = 3 cm',
  firstLabel,
  secondLabel,
  showOblique = true,
  obliqueLabel = '4,2 cm',
  hideFooter = false,
  ariaLabel = 'Két párhuzamos egyenes távolsága mindenhol ugyanakkora',
  maxWidth = 440,
}: {
  distanceLabel?: string;
  firstLabel?: string;
  secondLabel?: string;
  showOblique?: boolean;
  obliqueLabel?: string;
  hideFooter?: boolean;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `pd-arr-${uid}`;
  const W = 440;
  const H = hideFooter ? 178 : 216;
  const yTop = 58;
  const yBot = 144;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={INDIGO} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Két párhuzamos egyenes távolsága (e ∥ f)
      </text>

      {/* e és f párhuzamos egyenesek */}
      <line
        x1={38}
        y1={yTop}
        x2={402}
        y2={yTop}
        stroke={INDIGO}
        strokeWidth={2.4}
        markerStart={`url(#${arrowId})`}
        markerEnd={`url(#${arrowId})`}
      />
      <text x={392} y={yTop - 10} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={INDIGO}>
        e
      </text>

      <line
        x1={38}
        y1={yBot}
        x2={402}
        y2={yBot}
        stroke={INDIGO}
        strokeWidth={2.4}
        markerStart={`url(#${arrowId})`}
        markerEnd={`url(#${arrowId})`}
      />
      <text x={392} y={yBot + 18} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={INDIGO}>
        f
      </text>

      {/* Két közös merőleges szakasz */}
      <line x1={120} y1={yTop} x2={120} y2={yBot} stroke={EMERALD} strokeWidth={2.5} />
      <RightAngleMark vx={120} vy={yTop} ux={1} uy={0} wx={0} wy={1} r={12} color={EMERALD} />
      <RightAngleMark vx={120} vy={yBot} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
      <circle cx={120} cy={yTop} r={3.6} fill={EMERALD} />
      <circle cx={120} cy={yBot} r={3.6} fill={EMERALD} />
      <text x={112} y={yTop - 8} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <text x={112} y={yBot + 16} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <text x={128} y={(yTop + yBot) / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        {firstLabel ?? distanceLabel}
      </text>

      <line x1={250} y1={yTop} x2={250} y2={yBot} stroke={EMERALD} strokeWidth={2.5} />
      <RightAngleMark vx={250} vy={yTop} ux={1} uy={0} wx={0} wy={1} r={12} color={EMERALD} />
      <RightAngleMark vx={250} vy={yBot} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
      <circle cx={250} cy={yTop} r={3.6} fill={EMERALD} />
      <circle cx={250} cy={yBot} r={3.6} fill={EMERALD} />
      <text x={242} y={yTop - 8} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>
      <text x={242} y={yBot + 16} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
        D
      </text>
      <text x={258} y={(yTop + yBot) / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        {secondLabel ?? distanceLabel}
      </text>

      {/* Ferde összekötő szakasz összehasonlításnak */}
      {showOblique && (
        <g>
          <line x1={318} y1={yTop} x2={364} y2={yBot} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 4" />
          <circle cx={318} cy={yTop} r={3.2} fill={ROSE} />
          <circle cx={364} cy={yBot} r={3.2} fill={ROSE} />
          <text x={352} y={(yTop + yBot) / 2} fontSize={11.5} fontWeight={600} fill={ROSE}>
            {obliqueLabel}
          </text>
        </g>
      )}

      {!hideFooter && (
        <>
          <text x={20} y={186} fontSize={11} fill={MUTED}>
            A közös merőleges szakaszok egyenlők (AB = CD);
          </text>
          <text x={20} y={202} fontSize={11} fill={MUTED}>
            a ferde szakasz mindig hosszabb a távolságnál.
          </text>
        </>
      )}
    </svg>
  );
}

/**
 * 5. Egyszerű ponthalmazok (8. osztály):
 * - 'circle': adott O ponttól r távolságra lévő pontok (körvonal)
 * - 'parallel-band': adott e egyenestől d távolságra lévő pontok (két párhuzamos egyenes)
 * - 'intersection': két feltétel metszete (e egyenestől d távolságra ÉS O ponttól r távolságra)
 */
export function LocusBandsFigure({
  mode = 'parallel-band',
  dLabel = 'd',
  rLabel = 'r',
  showIntersections = true,
  quizPromptMode = false,
  ariaLabel,
  maxWidth = 440,
}: {
  mode?: 'circle' | 'parallel-band' | 'intersection';
  dLabel?: string;
  rLabel?: string;
  showIntersections?: boolean;
  quizPromptMode?: boolean;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowSlate = `lb-sl-${uid}`;
  const arrowPurple = `lb-pu-${uid}`;
  const W = 440;
  const H = 234;

  if (mode === 'circle') {
    const cx = 220;
    const cy = 114;
    const r = 68;
    const px = cx + r * Math.cos(-Math.PI / 5);
    const py = cy + r * Math.sin(-Math.PI / 5);
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Adott ponttól adott távolságra lévő pontok halmaza: a körvonal'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          Ponthalmaz: adott O ponttól {rLabel} távolságra lévő pontok
        </text>
        <circle cx={cx} cy={cy} r={r} fill="rgba(124, 58, 237, 0.08)" stroke={PURPLE} strokeWidth={2.4} />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={INDIGO} strokeWidth={2} />
        <circle cx={cx} cy={cy} r={4.2} fill={ROSE} />
        <text x={cx - 14} y={cy + 5} fontSize={13.5} fontWeight={700} fill={SLATE}>
          O
        </text>
        <circle cx={px} cy={py} r={3.8} fill={PURPLE} />
        <text x={px + 8} y={py - 6} fontSize={13} fontWeight={700} fill={SLATE}>
          P
        </text>
        <text x={(cx + px) / 2 - 4} y={(cy + py) / 2 - 8} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={INDIGO}>
          {rLabel}
        </text>
        <text x={20} y={204} fontSize={11} fill={MUTED}>
          Minden P pontra OP = {rLabel}; ezek pontosan az O középpontú,
        </text>
        <text x={20} y={220} fontSize={11} fill={MUTED}>
          {rLabel} sugarú körvonalat alkotják.
        </text>
      </svg>
    );
  }

  if (mode === 'intersection') {
    // 1 cm = 15 px arány: d = 45 (3 cm), O 1 cm-re (15 px-re) van az e egyenestől f₁ felé, kör sugara r = 45 (3 cm).
    // Így f₁ (77) távolsága O-tól (107) pontosan 30 px < 45 px (2 metszéspont),
    // f₂ (167) távolsága O-tól (107) pontosan 60 px > 45 px (0 metszéspont).
    const midY = 122;
    const d = 45;
    const ox = 220;
    const oy = midY - 15;
    const r = 45;
    const dy1 = midY - d - oy;
    const dx1 = Math.abs(dy1) <= r ? Math.sqrt(r * r - dy1 * dy1) : null;
    const dy2 = midY + d - oy;
    const dx2 = Math.abs(dy2) <= r ? Math.sqrt(r * r - dy2 * dy2) : null;

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Két ponthalmaz metszéspontjai: egyenestől adott távolságra és ponttól adott távolságra'}
      >
        <defs>
          <marker id={arrowSlate} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={SLATE} />
          </marker>
          <marker id={arrowPurple} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={PURPLE} />
          </marker>
        </defs>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          Két feltétel együttes teljesülése (metszéspontok)
        </text>

        {/* e alapegyenes */}
        <line
          x1={42}
          y1={midY}
          x2={398}
          y2={midY}
          stroke={SLATE}
          strokeWidth={2}
          markerStart={`url(#${arrowSlate})`}
          markerEnd={`url(#${arrowSlate})`}
        />
        <text x={390} y={midY - 8} fontSize={13} fontWeight={700} fontStyle="italic" fill={SLATE}>
          e
        </text>

        {/* f1 és f2 párhuzamosok */}
        <line
          x1={42}
          y1={midY - d}
          x2={398}
          y2={midY - d}
          stroke={PURPLE}
          strokeWidth={2}
          strokeDasharray="6 4"
          markerStart={`url(#${arrowPurple})`}
          markerEnd={`url(#${arrowPurple})`}
        />
        <text x={390} y={midY - d - 8} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={PURPLE}>
          f₁
        </text>

        <line
          x1={42}
          y1={midY + d}
          x2={398}
          y2={midY + d}
          stroke={PURPLE}
          strokeWidth={2}
          strokeDasharray="6 4"
          markerStart={`url(#${arrowPurple})`}
          markerEnd={`url(#${arrowPurple})`}
        />
        <text x={390} y={midY + d + 16} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={PURPLE}>
          f₂
        </text>

        {/* d távolságjelölés bal oldalon */}
        <line x1={82} y1={midY - d} x2={82} y2={midY + d} stroke={EMERALD} strokeWidth={1.8} />
        <RightAngleMark vx={82} vy={midY} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
        <text x={72} y={midY - d / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
          {dLabel}
        </text>
        <text x={72} y={midY + d / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
          {dLabel}
        </text>

        {/* O középpontú kör */}
        <circle cx={ox} cy={oy} r={r} fill="rgba(79, 70, 229, 0.06)" stroke={INDIGO} strokeWidth={2.2} />
        <circle cx={ox} cy={oy} r={4} fill={INDIGO} />
        <text x={ox + 7} y={oy - 6} fontSize={13} fontWeight={700} fill={INDIGO}>
          O
        </text>

        {/* Metszéspontok (csak a valós metszéspontok!) */}
        {showIntersections && (
          <g>
            {dx1 !== null &&
              (dx1 === 0 ? (
                <circle cx={ox} cy={midY - d} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
              ) : (
                <>
                  <circle cx={ox - dx1} cy={midY - d} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
                  <circle cx={ox + dx1} cy={midY - d} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
                </>
              ))}
            {dx2 !== null &&
              (dx2 === 0 ? (
                <circle cx={ox} cy={midY + d} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
              ) : (
                <>
                  <circle cx={ox - dx2} cy={midY + d} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
                  <circle cx={ox + dx2} cy={midY + d} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
                </>
              ))}
          </g>
        )}

        <text x={20} y={204} fontSize={11} fill={MUTED}>
          Az e-től {dLabel} távolságra lévő párhuzamosok (f₁, f₂) és az O körüli
        </text>
        <text x={20} y={220} fontSize={11} fill={MUTED}>
          {rLabel} sugarú kör helyzete.
        </text>
      </svg>
    );
  }

  // 'parallel-band'
  const midY = quizPromptMode ? 120 : 114;
  const d = 46;

  if (quizPromptMode) {
    return (
      <svg
        viewBox={`0 0 ${W} ${196}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Az e egyenes és tőle adott távolságra megjelölt kérdőjel'}
      >
        <defs>
          <marker id={arrowSlate} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={SLATE} />
          </marker>
        </defs>
        <rect x={0} y={0} width={W} height={196} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          Az e egyenestől {dLabel} távolságra lévő pontok (?)
        </text>

        {/* Csak az e alapegyenes látszik */}
        <line
          x1={42}
          y1={midY}
          x2={398}
          y2={midY}
          stroke={SLATE}
          strokeWidth={2.2}
          markerStart={`url(#${arrowSlate})`}
          markerEnd={`url(#${arrowSlate})`}
        />
        <text x={388} y={midY - 8} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>
          e
        </text>

        {/* Egyetlen távolságjelölés és kérdőjel */}
        <line x1={180} y1={midY} x2={180} y2={midY - d} stroke={EMERALD} strokeWidth={2} strokeDasharray="4 3" />
        <RightAngleMark vx={180} vy={midY} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
        <circle cx={180} cy={midY - d} r={4.2} fill={PURPLE} />
        <text x={190} y={midY - d / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
          {dLabel}
        </text>
        <text x={180} y={midY - d - 10} textAnchor="middle" fontSize={14} fontWeight={700} fill={PURPLE}>
          ?
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Adott egyenestől adott távolságra lévő pontok halmaza: két párhuzamos egyenes'}
    >
      <defs>
        <marker id={arrowSlate} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={SLATE} />
        </marker>
        <marker id={arrowPurple} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={PURPLE} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Ponthalmaz: az e egyenestől {dLabel} távolságra lévő pontok
      </text>

      {/* f1 és f2 párhuzamosok (két oldal) */}
      <line
        x1={42}
        y1={midY - d}
        x2={398}
        y2={midY - d}
        stroke={PURPLE}
        strokeWidth={2.4}
        markerStart={`url(#${arrowPurple})`}
        markerEnd={`url(#${arrowPurple})`}
      />
      <text x={388} y={midY - d - 8} fontSize={13} fontWeight={700} fontStyle="italic" fill={PURPLE}>
        f₁
      </text>

      {/* e alapegyenes */}
      <line
        x1={42}
        y1={midY}
        x2={398}
        y2={midY}
        stroke={SLATE}
        strokeWidth={2.2}
        markerStart={`url(#${arrowSlate})`}
        markerEnd={`url(#${arrowSlate})`}
      />
      <text x={388} y={midY - 8} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>
        e
      </text>

      <line
        x1={42}
        y1={midY + d}
        x2={398}
        y2={midY + d}
        stroke={PURPLE}
        strokeWidth={2.4}
        markerStart={`url(#${arrowPurple})`}
        markerEnd={`url(#${arrowPurple})`}
      />
      <text x={388} y={midY + d + 18} fontSize={13} fontWeight={700} fontStyle="italic" fill={PURPLE}>
        f₂
      </text>

      {/* Merőleges távolságok mindkét oldalra */}
      <line x1={150} y1={midY - d} x2={150} y2={midY + d} stroke={EMERALD} strokeWidth={2} />
      <RightAngleMark vx={150} vy={midY} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <RightAngleMark vx={150} vy={midY} ux={1} uy={0} wx={0} wy={1} r={11} color={EMERALD} />
      <circle cx={150} cy={midY - d} r={3.6} fill={PURPLE} />
      <circle cx={150} cy={midY + d} r={3.6} fill={PURPLE} />
      <text x={158} y={midY - d / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        {dLabel}
      </text>
      <text x={158} y={midY + d / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        {dLabel}
      </text>

      <line x1={290} y1={midY - d} x2={290} y2={midY + d} stroke={EMERALD} strokeWidth={2} />
      <RightAngleMark vx={290} vy={midY} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <RightAngleMark vx={290} vy={midY} ux={1} uy={0} wx={0} wy={1} r={11} color={EMERALD} />
      <circle cx={290} cy={midY - d} r={3.6} fill={PURPLE} />
      <circle cx={290} cy={midY + d} r={3.6} fill={PURPLE} />
      <text x={298} y={midY - d / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        {dLabel}
      </text>
      <text x={298} y={midY + d / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        {dLabel}
      </text>

      <text x={20} y={202} fontSize={11} fill={MUTED}>
        Az e egyenes mindkét oldalán található egy-egy
      </text>
      <text x={20} y={218} fontSize={11} fill={MUTED}>
        e-vel párhuzamos egyenes (f₁ ∥ e és f₂ ∥ e).
      </text>
    </svg>
  );
}

/**
 * 6. Közös egyenesen fekvő pontok (szakaszok és félegyenesek számlálásához).
 */
export function CollinearPointsFigure({
  labels = ['A', 'B', 'C', 'D'],
  lineName = 'e',
  title,
  ariaLabel = 'Egy egyenesen fekvő pontok ábrája',
  maxWidth = 420,
}: {
  labels?: string[];
  lineName?: string;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `col-arr-${uid}`;
  const W = 420;
  const H = title ? 132 : 108;
  const y = title ? 80 : 60;
  const startX = 80;
  const endX = 340;
  const n = labels.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={INDIGO} />
        </marker>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      {title && (
        <text x={20} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      <line
        x1={32}
        y1={y}
        x2={388}
        y2={y}
        stroke={INDIGO}
        strokeWidth={2.4}
        markerStart={`url(#${arrowId})`}
        markerEnd={`url(#${arrowId})`}
      />
      <text x={378} y={y - 11} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={INDIGO}>
        {lineName}
      </text>
      {labels.map((lbl, idx) => {
        const x = n === 1 ? (startX + endX) / 2 : startX + (idx * (endX - startX)) / (n - 1);
        return (
          <g key={lbl}>
            <circle cx={x} cy={y} r={4.4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
            <text x={x} y={y - 12} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
