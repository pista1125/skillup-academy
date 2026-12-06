/** 9.5 Középvonal – altéma-specifikus, nyílmentes SVG-ábrák magyar derékszög-jelöléssel. */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const EMERALD = '#059669';
const ROSE = '#e11d48';
const AMBER = '#d97706';
const BORDER = '#e2e8f0';

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 13,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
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
        strokeWidth={1.6}
      />
      <circle cx={Number(dx.toFixed(2))} cy={Number(dy.toFixed(2))} r={2} fill={color} />
    </g>
  );
}

/** Szögív két vektor között (SVG koordinátarendszerben, nyíl nélkül). */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 22,
  color = AMBER,
  fill = 'rgba(217, 119, 6, 0.14)',
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
  fill?: string;
}) {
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

  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  return (
    <g>
      <path
        d={`M ${vx.toFixed(2)} ${vy.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`}
        fill={fill}
        stroke="none"
      />
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
    </g>
  );
}

/** Szakaszfelezési egyenlőségjelölő kis vonások (1 vagy 2 vonás, nyíl nélkül). */
function TickMarks({
  x1,
  y1,
  x2,
  y2,
  count = 1,
  color = INDIGO,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  count?: 1 | 2;
  color?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const gap = 4.5;
  const halfTick = 4.8;
  const offsets = count === 1 ? [0] : [-gap / 2, gap / 2];

  return (
    <g>
      {offsets.map((off, idx) => {
        const cx = mx + off * tx;
        const cy = my + off * ty;
        return (
          <line
            key={idx}
            x1={cx - halfTick * nx}
            y1={cy - halfTick * ny}
            x2={cx + halfTick * nx}
            y2={cy + halfTick * ny}
            stroke={color}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

/**
 * 1. A középvonal fogalma és a középvonal-tétel: k ∥ c és k = c/2, opcionális szögpárokkal.
 */
export function MidsegmentTheoremFigure({
  midsegmentLabel = 'k',
  baseLabel = 'c',
  angleAtA,
  angleAtFa,
  angleAtB,
  angleAtFb,
  showParallelNote = true,
  showTicks = true,
  title = 'A háromszög középvonala (k ∥ c és k = c/2)',
  footer = 'Fa, Fb oldalfelezők; az FaFb középvonal párhuzamos AB-vel és fele akkora.',
  ariaLabel = 'ABC háromszög a két oldalfelező pontot összekötő középvonallal',
  maxWidth = 440,
}: {
  midsegmentLabel?: string;
  baseLabel?: string;
  angleAtA?: string;
  angleAtFa?: string;
  angleAtB?: string;
  angleAtFb?: string;
  showParallelNote?: boolean;
  showTicks?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 250;
  const A = { x: 64, y: 196 };
  const B = { x: 376, y: 196 };
  const C = { x: 256, y: 54 };

  const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // AC felezőpontja
  const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }; // BC felezőpontja

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {showParallelNote && (
        <text x={W - 18} y={24} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
          FaFb ∥ AB
        </text>
      )}

      {/* Háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Szögívek kvízekhez / szögpárokhoz */}
      {angleAtA && (
        <g>
          <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={26} color={AMBER} />
          <text x={A.x + 36} y={A.y - 9} fontSize={11.5} fontWeight={700} fill={AMBER}>
            {angleAtA}
          </text>
        </g>
      )}
      {angleAtFb && (
        <g>
          <AngleArc
            vx={Fb.x}
            vy={Fb.y}
            ux={Fa.x - Fb.x}
            uy={Fa.y - Fb.y}
            wx={C.x - Fb.x}
            wy={C.y - Fb.y}
            r={23}
            color={EMERALD}
            fill="rgba(5, 150, 105, 0.14)"
          />
          <text x={Fb.x + 32} y={Fb.y - 9} fontSize={11.5} fontWeight={700} fill={EMERALD}>
            {angleAtFb}
          </text>
        </g>
      )}
      {angleAtB && (
        <g>
          <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={A.x - B.x} wy={A.y - B.y} r={24} color={PURPLE} fill="rgba(124, 58, 237, 0.14)" />
          <text x={B.x - 42} y={B.y - 10} fontSize={11.5} fontWeight={700} fill={PURPLE}>
            {angleAtB}
          </text>
        </g>
      )}
      {angleAtFa && (
        <g>
          <AngleArc
            vx={Fa.x}
            vy={Fa.y}
            ux={C.x - Fa.x}
            uy={C.y - Fa.y}
            wx={Fb.x - Fa.x}
            wy={Fb.y - Fa.y}
            r={22}
            color={ROSE}
            fill="rgba(225, 29, 72, 0.12)"
          />
          <text x={Fa.x - 36} y={Fa.y - 10} fontSize={11.5} fontWeight={700} fill={ROSE}>
            {angleAtFa}
          </text>
        </g>
      )}

      {/* Felezési jelölések az AC és BC oldalakon */}
      {showTicks && (
        <>
          <TickMarks x1={A.x} y1={A.y} x2={Fb.x} y2={Fb.y} count={1} color={INDIGO} />
          <TickMarks x1={Fb.x} y1={Fb.y} x2={C.x} y2={C.y} count={1} color={INDIGO} />
          <TickMarks x1={B.x} y1={B.y} x2={Fa.x} y2={Fa.y} count={2} color={PURPLE} />
          <TickMarks x1={Fa.x} y1={Fa.y} x2={C.x} y2={C.y} count={2} color={PURPLE} />
        </>
      )}

      {/* Középvonal (kiemelt, nyílmentes!) */}
      <line x1={Fb.x} y1={Fb.y} x2={Fa.x} y2={Fa.y} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Oldal- és középvonalfeliratok */}
      <text x={(Fb.x + Fa.x) / 2} y={Fb.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {midsegmentLabel}
      </text>
      <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {baseLabel}
      </text>

      {/* Csúcsok és felezőpontok */}
      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <text x={A.x - 14} y={A.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>
        A
      </text>

      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>
        B
      </text>

      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        C
      </text>

      <circle cx={Fb.x} cy={Fb.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={Fb.x - 14} y={Fb.y - 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        Fb
      </text>

      <circle cx={Fa.x} cy={Fa.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={Fa.x + 12} y={Fa.y - 4} fontSize={12} fontWeight={700} fill={ROSE}>
        Fa
      </text>

      <text x={18} y={H - 12} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 2. A három középvonal és a középvonal-háromszög: 4 egybevágó háromszög (mind 1/4 rész).
 */
export function MedialTriangleFourPartsFigure({
  showAreaFractions = true,
  sideLabels,
  midLabels,
  highlightParallelogram = false,
  title = 'A három középvonal 4 egybevágó háromszögre bont',
  footer = 'A 4 kis háromszög egybevágó; a középső kerülete K/2.',
  ariaLabel = 'ABC háromszög három középvonalával négy egybevágó kis háromszögre bontva',
  maxWidth = 440,
}: {
  showAreaFractions?: boolean;
  sideLabels?: { a?: string; b?: string; c?: string };
  midLabels?: { ka?: string; kb?: string; kc?: string };
  highlightParallelogram?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 266;
  const A = { x: 66, y: 202 };
  const B = { x: 374, y: 202 };
  const C = { x: 242, y: 52 };

  const Fc = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; // AB felezőpontja
  const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }; // BC felezőpontja
  const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // AC felezőpontja

  const centroid = (p1: { x: number; y: number }, p2: { x: number; y: number }, p3: { x: number; y: number }) => ({
    x: (p1.x + p2.x + p3.x) / 3,
    y: (p1.y + p2.y + p3.y) / 3,
  });

  const cTop = centroid(C, Fb, Fa);
  const cLeft = centroid(A, Fc, Fb);
  const cRight = centroid(B, Fa, Fc);
  const cMid = centroid(Fa, Fb, Fc);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Négy egybevágó háromszög színezése */}
      <polygon points={`${A.x},${A.y} ${Fc.x},${Fc.y} ${Fb.x},${Fb.y}`} fill="rgba(79, 70, 229, 0.12)" />
      <polygon points={`${B.x},${B.y} ${Fa.x},${Fa.y} ${Fc.x},${Fc.y}`} fill="rgba(5, 150, 105, 0.12)" />
      <polygon points={`${C.x},${C.y} ${Fb.x},${Fb.y} ${Fa.x},${Fa.y}`} fill="rgba(217, 119, 6, 0.12)" />
      <polygon points={`${Fa.x},${Fa.y} ${Fb.x},${Fb.y} ${Fc.x},${Fc.y}`} fill="rgba(225, 29, 72, 0.14)" />

      {/* Opcionális paralelogramma kiemelés (AFcFaFb) */}
      {highlightParallelogram && (
        <polygon
          points={`${A.x},${A.y} ${Fc.x},${Fc.y} ${Fa.x},${Fa.y} ${Fb.x},${Fb.y}`}
          fill="rgba(124, 58, 237, 0.16)"
          stroke={PURPLE}
          strokeWidth={2}
          strokeDasharray="5 3"
        />
      )}

      {/* Külső háromszög körvonal */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* A 3 középvonal (belső középvonal-háromszög) */}
      <polygon
        points={`${Fa.x},${Fa.y} ${Fb.x},${Fb.y} ${Fc.x},${Fc.y}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Területarány feliratok */}
      {showAreaFractions && (
        <>
          <text x={cLeft.x} y={cLeft.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
            1/4
          </text>
          <text x={cRight.x} y={cRight.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
            1/4
          </text>
          <text x={cTop.x} y={cTop.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={AMBER}>
            1/4
          </text>
          <text x={cMid.x} y={cMid.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
            1/4
          </text>
        </>
      )}

      {/* Külső oldalfeliratok */}
      {sideLabels?.c && (
        <text x={Fc.x} y={Fc.y + 31} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {sideLabels.c}
        </text>
      )}
      {sideLabels?.b && (
        <text x={Fb.x - 24} y={Fb.y - 10} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {sideLabels.b}
        </text>
      )}
      {sideLabels?.a && (
        <text x={Fa.x + 24} y={Fa.y - 10} fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {sideLabels.a}
        </text>
      )}

      {/* Belső középvonal feliratok */}
      {midLabels?.kc && (
        <text x={(Fa.x + Fb.x) / 2} y={Fa.y - 7} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
          {midLabels.kc}
        </text>
      )}
      {midLabels?.ka && (
        <text x={(Fb.x + Fc.x) / 2 - 14} y={(Fb.y + Fc.y) / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
          {midLabels.ka}
        </text>
      )}
      {midLabels?.kb && (
        <text x={(Fa.x + Fc.x) / 2 + 14} y={(Fa.y + Fc.y) / 2 + 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
          {midLabels.kb}
        </text>
      )}

      {/* Pontok és címkék */}
      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 12} y={A.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x} y={C.y - 9} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>

      <circle cx={Fc.x} cy={Fc.y} r={3.8} fill={ROSE} />
      <text x={Fc.x} y={Fc.y + 15} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Fc
      </text>
      <circle cx={Fa.x} cy={Fa.y} r={3.8} fill={ROSE} />
      <text x={Fa.x + 10} y={Fa.y - 3} fontSize={11.5} fontWeight={700} fill={ROSE}>
        Fa
      </text>
      <circle cx={Fb.x} cy={Fb.y} r={3.8} fill={ROSE} />
      <text x={Fb.x - 10} y={Fb.y - 3} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Fb
      </text>

      <text x={18} y={H - 11} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 3. Derékszögű háromszög középvonala: magyar derékszög-jelöléssel (RightAngleMark).
 */
export function MidsegmentRightTriangleFigure({
  legA = 'a = 6 cm',
  legB = 'b = 8 cm',
  midLabel = 'k = ?',
  hypLabel,
  showRightAngleAtC = true,
  showRightAngleAtMid = true,
  title = 'Középvonal derékszögű háromszögben',
  footer = 'Mivel FbFc ∥ BC és BC ⊥ AC, az Fb pontnál is derékszög van.',
  ariaLabel = 'Derékszögű ABC háromszög a C csúcsnál derékszöggel és középvonallal',
  maxWidth = 430,
}: {
  legA?: string;
  legB?: string;
  midLabel?: string;
  hypLabel?: string;
  showRightAngleAtC?: boolean;
  showRightAngleAtMid?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 248;
  // C = (92, 194) derékszög, A = (348, 194), B = (92, 58)
  const C = { x: 92, y: 194 };
  const A = { x: 348, y: 194 };
  const B = { x: 92, y: 58 };

  const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // AC felezőpontja (220, 194)
  const Fc = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; // AB átfogó felezőpontja (220, 126)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon
        points={`${C.x},${C.y} ${A.x},${A.y} ${B.x},${B.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Derékszög C-nél és Fb-nél (magyar negyedkörív + pont) */}
      {showRightAngleAtC && <RightAngleMark vx={C.x} vy={C.y} ux={1} uy={0} wx={0} wy={-1} r={14} color={SLATE} />}
      {showRightAngleAtMid && <RightAngleMark vx={Fb.x} vy={Fb.y} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />}

      {/* Középvonal (FbFc ∥ BC) */}
      <line x1={Fb.x} y1={Fb.y} x2={Fc.x} y2={Fc.y} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Felezési jelek */}
      <TickMarks x1={C.x} y1={C.y} x2={Fb.x} y2={Fb.y} count={1} color={INDIGO} />
      <TickMarks x1={Fb.x} y1={Fb.y} x2={A.x} y2={A.y} count={1} color={INDIGO} />

      {/* Oldal- és középvonalfeliratok */}
      <text x={C.x - 10} y={(B.y + C.y) / 2} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
        {legA}
      </text>
      <text x={(C.x + A.x) / 2} y={C.y + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {legB}
      </text>
      <text x={Fb.x + 8} y={(Fb.y + Fc.y) / 2 + 4} fontSize={12} fontWeight={700} fill={ROSE}>
        {midLabel}
      </text>
      {hypLabel && (
        <text x={Fc.x + 12} y={Fc.y - 12} fontSize={12} fontWeight={700} fill={PURPLE}>
          {hypLabel}
        </text>
      )}

      {/* Csúcsok */}
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x - 12} y={C.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>
      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x + 8} y={A.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x - 12} y={B.y - 4} fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>

      <circle cx={Fb.x} cy={Fb.y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={Fb.x - 8} y={Fb.y - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Fb
      </text>
      <circle cx={Fc.x} cy={Fc.y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={Fc.x - 12} y={Fc.y - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Fc
      </text>

      <text x={18} y={H - 11} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 4. Középvonal bizonyítása (tükrözéssel keletkező paralelogramma) VAGY Középvonal vs. Súlyvonal összevetése.
 */
export function MidsegmentContrastAndProofFigure({
  mode = 'contrast',
  title,
  footer,
  ariaLabel = 'Középvonal és súlyvonal összehasonlítása vagy a középvonal-tétel szemléltetése',
  maxWidth = 460,
}: {
  mode?: 'contrast' | 'proof';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 236;

  if (mode === 'proof') {
    const A = { x: 60, y: 186 };
    const B = { x: 266, y: 186 };
    const C = { x: 186, y: 60 };
    const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // (123, 123)
    const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }; // (226, 123)
    // Tükrözzük Fb-t Fa-ra -> D = 2*Fa - Fb = (329, 123)
    const D = { x: 2 * Fa.x - Fb.x, y: 2 * Fa.y - Fb.y };

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Miért igaz, hogy k ∥ c és k = c/2? (180°-os forgatás Fa körül)'}
        </text>

        {/* ABDFb paralelogramma */}
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${D.x},${D.y} ${Fb.x},${Fb.y}`}
          fill="rgba(5, 150, 105, 0.08)"
          stroke={EMERALD}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
        {/* Eredeti háromszög */}
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(79, 70, 229, 0.1)"
          stroke={INDIGO}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Középvonal és meghosszabbítása */}
        <line x1={Fb.x} y1={Fb.y} x2={Fa.x} y2={Fa.y} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={Fa.x} y1={Fa.y} x2={D.x} y2={D.y} stroke={AMBER} strokeWidth={2.2} strokeDasharray="5 3" />

        <text x={(Fb.x + Fa.x) / 2} y={Fb.y - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          k
        </text>
        <text x={(Fa.x + D.x) / 2} y={Fa.y - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={AMBER}>
          k
        </text>
        <text x={(A.x + B.x) / 2} y={A.y + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          c = 2k
        </text>

        <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
        <text x={B.x + 8} y={B.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
          B
        </text>
        <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
        <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          C
        </text>
        <circle cx={Fb.x} cy={Fb.y} r={4} fill={ROSE} />
        <text x={Fb.x - 12} y={Fb.y - 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
          Fb
        </text>
        <circle cx={Fa.x} cy={Fa.y} r={4} fill={ROSE} />
        <text x={Fa.x} y={Fa.y - 10} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
          Fa
        </text>
        <circle cx={D.x} cy={D.y} r={4} fill={EMERALD} />
        <text x={D.x + 10} y={D.y + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
          D
        </text>

        <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
          {footer ?? 'ABDFb paralelogramma: FbD = AB = c, így k = FbFa = c/2.'}
        </text>
      </svg>
    );
  }

  // Két panel: Középvonal (felezőpont–felezőpont) vs. Súlyvonal (csúcs–felezőpont)
  const L = { A: { x: 38, y: 178 }, B: { x: 204, y: 178 }, C: { x: 132, y: 64 } };
  const LFb = { x: (L.A.x + L.C.x) / 2, y: (L.A.y + L.C.y) / 2 };
  const LFa = { x: (L.B.x + L.C.x) / 2, y: (L.B.y + L.C.y) / 2 };

  const R = { A: { x: 256, y: 178 }, B: { x: 422, y: 178 }, C: { x: 350, y: 64 } };
  const RFc = { x: (R.A.x + R.B.x) / 2, y: (R.A.y + R.B.y) / 2 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'Ne keverd össze: Középvonal vs. Súlyvonal'}
      </text>

      {/* Elválasztó vonal */}
      <line x1={230} y1={38} x2={230} y2={204} stroke={BORDER} strokeWidth={1.2} strokeDasharray="4 4" />

      {/* Bal panel: Középvonal */}
      <text x={121} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        Középvonal (felező – felező)
      </text>
      <polygon
        points={`${L.A.x},${L.A.y} ${L.B.x},${L.B.y} ${L.C.x},${L.C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2}
      />
      <line x1={LFb.x} y1={LFb.y} x2={LFa.x} y2={LFa.y} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={LFb.x} cy={LFb.y} r={3.8} fill={ROSE} />
      <circle cx={LFa.x} cy={LFa.y} r={3.8} fill={ROSE} />
      <text x={121} y={196} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        k ∥ c és k = c/2
      </text>

      {/* Jobb panel: Súlyvonal */}
      <text x={339} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        Súlyvonal (csúcs – felező)
      </text>
      <polygon
        points={`${R.A.x},${R.A.y} ${R.B.x},${R.B.y} ${R.C.x},${R.C.y}`}
        fill="rgba(5, 150, 105, 0.08)"
        stroke={INDIGO}
        strokeWidth={2}
      />
      <line x1={R.C.x} y1={R.C.y} x2={RFc.x} y2={RFc.y} stroke={EMERALD} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={R.C.x} cy={R.C.y} r={3.8} fill={EMERALD} />
      <circle cx={RFc.x} cy={RFc.y} r={3.8} fill={EMERALD} />
      <text x={339} y={196} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Két 1/2 területű részre oszt
      </text>

      <text x={18} y={H - 10} fontSize={10.5} fill={MUTED}>
        {footer ?? 'Középvonal: felező–felező; súlyvonal: csúcs–felező.'}
      </text>
    </svg>
  );
}

/**
 * 5. A középvonal-tétel megfordítása: Fb az AC felezőpontja, az e ∥ AB egyenes metszi BC-t Fa-ban → Fa felezi BC-t!
 */
export function MidsegmentConverseFigure({
  baseLabel = 'AB = c',
  midLabel = 'FbFa = c/2',
  sideRightLabel,
  title = 'A középvonal-tétel megfordítása',
  footer = 'Ha Fb felezi AC-t és e ∥ AB, akkor e pontosan a BC felezőpontjában (Fa) metsz!',
  ariaLabel = 'ABC háromszögben az AC felezőpontján át AB-vel párhuzamos egyenes felezi a BC oldalt',
  maxWidth = 440,
}: {
  baseLabel?: string;
  midLabel?: string;
  sideRightLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 250;
  const A = { x: 64, y: 196 };
  const B = { x: 376, y: 196 };
  const C = { x: 244, y: 54 };
  const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // (154, 125)
  const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }; // (310, 125)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>
      <text x={W - 18} y={24} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        e ∥ AB
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Az Fb ponton át húzott párhuzamos e egyenes (nyílmentes) */}
      <line x1={62} y1={Fb.y} x2={384} y2={Fa.y} stroke={EMERALD} strokeWidth={1.7} strokeDasharray="6 4" />
      <line x1={Fb.x} y1={Fb.y} x2={Fa.x} y2={Fa.y} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
      <text x={388} y={Fa.y + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        e
      </text>

      {/* Adott felezés az AC-n (1 vonás) és következmény felezés a BC-n (2 vonás) */}
      <TickMarks x1={A.x} y1={A.y} x2={Fb.x} y2={Fb.y} count={1} color={INDIGO} />
      <TickMarks x1={Fb.x} y1={Fb.y} x2={C.x} y2={C.y} count={1} color={INDIGO} />
      <TickMarks x1={B.x} y1={B.y} x2={Fa.x} y2={Fa.y} count={2} color={EMERALD} />
      <TickMarks x1={Fa.x} y1={Fa.y} x2={C.x} y2={C.y} count={2} color={EMERALD} />

      <text x={(Fb.x + Fa.x) / 2} y={Fb.y - 9} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        {midLabel}
      </text>
      <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {baseLabel}
      </text>
      {sideRightLabel && (
        <text x={Fa.x + 28} y={(C.y + Fa.y) / 2} fontSize={11.5} fontWeight={700} fill={EMERALD}>
          {sideRightLabel}
        </text>
      )}

      {/* Csúcsok és metszéspontok */}
      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 12} y={A.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>

      <circle cx={Fb.x} cy={Fb.y} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={Fb.x - 10} y={Fb.y - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Fb (adott)
      </text>

      <circle cx={Fa.x} cy={Fa.y} r={4.4} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
      <text x={Fa.x + 10} y={Fa.y - 8} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Fa (felező!)
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 6. A trapéz középvonala: k = (a + c)/2 és k ∥ a ∥ c (általános vagy derékszögű trapéz).
 */
export function TrapezoidMidsegmentFigure({
  mode = 'general',
  topLabel = 'c',
  bottomLabel = 'a',
  midLabel = 'k = (a + c)/2',
  showDiagonal = false,
  title = 'A trapéz középvonala (k ∥ a ∥ c)',
  footer = 'E az AD, F a BC szár felezőpontja; EF hossza a két alap számtani közepe.',
  ariaLabel = 'ABCD trapéz a két szár felezőpontját összekötő EF középvonallal',
  maxWidth = 440,
}: {
  mode?: 'general' | 'right';
  topLabel?: string;
  bottomLabel?: string;
  midLabel?: string;
  showDiagonal?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 248;
  const A = mode === 'right' ? { x: 96, y: 192 } : { x: 66, y: 192 };
  const B = { x: 374, y: 192 };
  const D = mode === 'right' ? { x: 96, y: 66 } : { x: 132, y: 66 };
  const C = { x: 304, y: 66 };

  const E = { x: (A.x + D.x) / 2, y: (A.y + D.y) / 2 };
  const F = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
  const M = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // AC átló felezőpontja

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {mode === 'right' && (
        <>
          <RightAngleMark vx={A.x} vy={A.y} ux={1} uy={0} wx={0} wy={-1} r={13} color={SLATE} />
          <RightAngleMark vx={D.x} vy={D.y} ux={1} uy={0} wx={0} wy={1} r={13} color={SLATE} />
          <RightAngleMark vx={E.x} vy={E.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
        </>
      )}

      {/* Opcionális AC átló (bizonyításhoz: k = c/2 + a/2) */}
      {showDiagonal && (
        <>
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 3" />
          <circle cx={M.x} cy={M.y} r={3.6} fill={PURPLE} />
          <text x={(E.x + M.x) / 2} y={E.y - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
            c/2
          </text>
          <text x={(M.x + F.x) / 2} y={F.y - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
            a/2
          </text>
        </>
      )}

      {/* Középvonal */}
      <line x1={E.x} y1={E.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Felezési jelölések a szárakon */}
      <TickMarks x1={A.x} y1={A.y} x2={E.x} y2={E.y} count={1} color={INDIGO} />
      <TickMarks x1={E.x} y1={E.y} x2={D.x} y2={D.y} count={1} color={INDIGO} />
      <TickMarks x1={B.x} y1={B.y} x2={F.x} y2={F.y} count={2} color={EMERALD} />
      <TickMarks x1={F.x} y1={F.y} x2={C.x} y2={C.y} count={2} color={EMERALD} />

      {/* Feliratok */}
      <text x={(D.x + C.x) / 2} y={D.y - 9} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {topLabel}
      </text>
      <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {bottomLabel}
      </text>
      {!showDiagonal && (
        <text x={(E.x + F.x) / 2} y={E.y - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          {midLabel}
        </text>
      )}

      {/* Csúcsok és felezők */}
      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 12} y={A.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x + 8} y={C.y - 4} fontSize={12} fontWeight={700} fill={SLATE}>
        C
      </text>
      <circle cx={D.x} cy={D.y} r={3.6} fill={INDIGO} />
      <text x={D.x - 12} y={D.y - 4} fontSize={12} fontWeight={700} fill={SLATE}>
        D
      </text>

      <circle cx={E.x} cy={E.y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={E.x - 12} y={E.y + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        E
      </text>
      <circle cx={F.x} cy={F.y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={F.x + 12} y={F.y + 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        F
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 7. Varignon-tétel szemléletesen: tetszőleges ABCD négyszög oldalfelező pontjai (E, F, G, H) paralelogrammát alkotnak!
 */
export function VarignonParallelogramFigure({
  diagACLabel = 'e = AC',
  diagBDLabel = 'f = BD',
  showDiagonals = true,
  title = 'Varignon-tétel: oldalfelező pontok paralelogrammája',
  footer = 'EF ∥ AC ∥ HG (hosszuk e/2), FG ∥ BD ∥ EH (hosszuk f/2) → EFGH paralelogramma!',
  ariaLabel = 'Tetszőleges ABCD négyszög oldalfelező pontjait összekötő EFGH paralelogramma',
  maxWidth = 440,
}: {
  diagACLabel?: string;
  diagBDLabel?: string;
  showDiagonals?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 260;
  const A = { x: 74, y: 192 };
  const B = { x: 348, y: 204 };
  const C = { x: 378, y: 74 };
  const D = { x: 132, y: 54 };

  const E = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; // AB felező
  const F = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }; // BC felező
  const G = { x: (C.x + D.x) / 2, y: (C.y + D.y) / 2 }; // CD felező
  const Hpt = { x: (D.x + A.x) / 2, y: (D.y + A.y) / 2 }; // DA felező

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Külső ABCD négyszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="rgba(79, 70, 229, 0.05)"
        stroke={INDIGO}
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Átlók (AC és BD) */}
      {showDiagonals && (
        <>
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4" />
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="5 4" />
          <text x={324} y={96} fontSize={11} fontWeight={700} fill={AMBER}>
            {diagACLabel}
          </text>
          <text x={162} y={84} fontSize={11} fontWeight={700} fill={PURPLE}>
            {diagBDLabel}
          </text>
        </>
      )}

      {/* Belső EFGH paralelogramma */}
      <polygon
        points={`${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${Hpt.x},${Hpt.y}`}
        fill="rgba(5, 150, 105, 0.14)"
        stroke={EMERALD}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />

      {/* Csúcsok */}
      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 12} y={A.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x + 8} y={C.y - 2} fontSize={12} fontWeight={700} fill={SLATE}>
        C
      </text>
      <circle cx={D.x} cy={D.y} r={3.6} fill={INDIGO} />
      <text x={D.x - 12} y={D.y - 2} fontSize={12} fontWeight={700} fill={SLATE}>
        D
      </text>

      {/* Oldalfelezők */}
      <circle cx={E.x} cy={E.y} r={4} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
      <text x={E.x} y={E.y + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        E
      </text>
      <circle cx={F.x} cy={F.y} r={4} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
      <text x={F.x + 12} y={F.y + 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        F
      </text>
      <circle cx={G.x} cy={G.y} r={4} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
      <text x={G.x} y={G.y - 9} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        G
      </text>
      <circle cx={Hpt.x} cy={Hpt.y} r={4} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
      <text x={Hpt.x - 12} y={Hpt.y + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        H
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 8. Középvonal + magasságvonal és súlyvonal: a középvonal felezi a magasságot (merőlegesen) és a súlyvonalat is!
 */
export function MidsegmentWithAltitudeAndMedianFigure({
  showAltitude = true,
  showMedian = true,
  altLabel = 'mc',
  medianLabel = 'sc',
  title = 'A középvonal felezi a magasságot és a súlyvonalat is',
  footer = 'CP = PT = mc/2 (merőlegesen!) és CQ = QFc = sc/2.',
  ariaLabel = 'ABC háromszög középvonala felezi az mc magasságvonalat és az sc súlyvonalat is',
  maxWidth = 440,
}: {
  showAltitude?: boolean;
  showMedian?: boolean;
  altLabel?: string;
  medianLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 254;
  const A = { x: 64, y: 198 };
  const B = { x: 376, y: 198 };
  const C = { x: 274, y: 54 };

  const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // (169, 126)
  const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }; // (325, 126)
  const T = { x: C.x, y: A.y }; // (274, 198)
  const P = { x: C.x, y: Fb.y }; // (274, 126) — magasság és középvonal metszéspontja
  const Fc = { x: (A.x + B.x) / 2, y: A.y }; // (220, 198)
  const Q = { x: (C.x + Fc.x) / 2, y: (C.y + Fc.y) / 2 }; // (247, 126) — súlyvonal és középvonal metszéspontja

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Magasságvonal mc */}
      {showAltitude && (
        <>
          <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={PURPLE} strokeWidth={2.1} strokeDasharray="5 3" />
          <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={PURPLE} />
          <RightAngleMark vx={P.x} vy={P.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={PURPLE} />
          <circle cx={T.x} cy={T.y} r={3.5} fill={PURPLE} />
          <text x={T.x} y={T.y + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
            T
          </text>
          <text x={T.x + 12} y={(P.y + T.y) / 2 + 4} fontSize={11.5} fontWeight={700} fill={PURPLE}>
            {altLabel}
          </text>
        </>
      )}

      {/* Súlyvonal sc */}
      {showMedian && (
        <>
          <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke={EMERALD} strokeWidth={2.1} />
          <circle cx={Fc.x} cy={Fc.y} r={3.5} fill={EMERALD} />
          <text x={Fc.x} y={Fc.y + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
            Fc
          </text>
          <text x={(Q.x + Fc.x) / 2 - 14} y={(Q.y + Fc.y) / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
            {medianLabel}
          </text>
        </>
      )}

      {/* Középvonal FaFb */}
      <line x1={Fb.x} y1={Fb.y} x2={Fa.x} y2={Fa.y} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />

      {showAltitude && (
        <>
          <circle cx={P.x} cy={P.y} r={3.8} fill={PURPLE} stroke="#ffffff" strokeWidth={1} />
          <text x={P.x + 10} y={P.y - 6} fontSize={11} fontWeight={700} fill={PURPLE}>
            P
          </text>
        </>
      )}
      {showMedian && (
        <>
          <circle cx={Q.x} cy={Q.y} r={3.8} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
          <text x={Q.x - 10} y={Q.y - 6} textAnchor="end" fontSize={11} fontWeight={700} fill={EMERALD}>
            Q
          </text>
        </>
      )}

      {/* Csúcsok és felezőpontok */}
      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 12} y={A.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>

      <circle cx={Fb.x} cy={Fb.y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={Fb.x - 10} y={Fb.y - 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Fb
      </text>
      <circle cx={Fa.x} cy={Fa.y} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={Fa.x + 10} y={Fa.y - 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        Fa
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}
