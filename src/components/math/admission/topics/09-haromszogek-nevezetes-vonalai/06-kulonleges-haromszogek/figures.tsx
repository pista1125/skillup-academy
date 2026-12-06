/** 9.6 Nevezetes vonalak különleges háromszögekben – nyílmentes SVG-ábrák magyar derékszög-jelöléssel. */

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

/** Szakaszon egyenlőségjelölő kis vonás. */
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
 * 1. Egyenlő szárú háromszög: az alapra húzott szimmetriatengely = mc = sc = f_gamma = fc,
 * és a négy nevezetes pont (K, S, O, M) mind ezen a tengelyen fekszik.
 */
export function IsoscelesCoincidentLineFigure({
  showCenters = true,
  showRightAngle = true,
  halfApexLabel,
  baseAngleLabel,
  baseAngleRightLabel,
  legLabel,
  baseLabel,
  title = 'Egyenlő szárú háromszög: egybeeső nevezetes vonalak',
  footer = 'A tengely egyszerre mc, sc, fγ és az AB alap felezőmerőlegese.',
  ariaLabel = 'Egyenlő szárú ABC háromszög a C-ből induló szimmetriatengellyel és a rajta lévő nevezetes pontokkal',
  maxWidth = 430,
}: {
  showCenters?: boolean;
  showRightAngle?: boolean;
  halfApexLabel?: string;
  baseAngleLabel?: string;
  baseAngleRightLabel?: string;
  legLabel?: string;
  baseLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 266;
  const C = { x: 215, y: 44 };
  const A = { x: 125, y: 218 };
  const B = { x: 305, y: 218 };
  const T = { x: 215, y: 218 };

  // Egzakt értékek (félszélesség = 90, magasság = 174):
  // M ~ 46.5 px T fölött, O ~ 54.4 px T fölött, S = 58 px T fölött, K ~ 63.7 px T fölött
  const K = { x: 215, y: 146 };
  const S = { x: 215, y: 160 };
  const O = { x: 215, y: 174 };
  const M = { x: 215, y: 188 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Szárak és alap felezésjelölése */}
      <TickMarks x1={A.x} y1={A.y} x2={C.x} y2={C.y} count={1} color={INDIGO} />
      <TickMarks x1={B.x} y1={B.y} x2={C.x} y2={C.y} count={1} color={INDIGO} />
      <TickMarks x1={A.x} y1={A.y} x2={T.x} y2={T.y} count={2} color={EMERALD} />
      <TickMarks x1={T.x} y1={T.y} x2={B.x} y2={B.y} count={2} color={EMERALD} />

      {/* Szögívek */}
      {halfApexLabel && (
        <g>
          <AngleArc
            vx={C.x}
            vy={C.y}
            ux={A.x - C.x}
            uy={A.y - C.y}
            wx={T.x - C.x}
            wy={T.y - C.y}
            r={30}
            color={AMBER}
          />
          <text x={C.x - 16} y={C.y + 42} textAnchor="end" fontSize={11.5} fontWeight={700} fill={AMBER}>
            {halfApexLabel}
          </text>
        </g>
      )}
      {baseAngleLabel && (
        <g>
          <AngleArc
            vx={A.x}
            vy={A.y}
            ux={T.x - A.x}
            uy={T.y - A.y}
            wx={C.x - A.x}
            wy={C.y - A.y}
            r={24}
            color={PURPLE}
            fill="rgba(124, 58, 237, 0.14)"
          />
          <text x={A.x + 30} y={A.y - 10} fontSize={11.5} fontWeight={700} fill={PURPLE}>
            {baseAngleLabel}
          </text>
        </g>
      )}
      {baseAngleRightLabel && (
        <g>
          <AngleArc
            vx={B.x}
            vy={B.y}
            ux={C.x - B.x}
            uy={C.y - B.y}
            wx={T.x - B.x}
            wy={T.y - B.y}
            r={24}
            color={EMERALD}
            fill="rgba(5, 150, 105, 0.14)"
          />
          <text x={B.x - 32} y={B.y - 10} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
            {baseAngleRightLabel}
          </text>
        </g>
      )}

      {/* Szimmetriatengely / egybeeső nevezetes vonal (nyílmentes!) */}
      <line x1={C.x} y1={32} x2={C.x} y2={232} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.4} />
      <text x={C.x + 10} y={42} fontSize={11.5} fontWeight={700} fill={ROSE}>
        t (mc = sc = fγ)
      </text>

      {showRightAngle && <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={12} color={ROSE} />}

      {/* A 4 nevezetes pont a tengelyen */}
      {showCenters && (
        <g>
          <circle cx={K.x} cy={K.y} r={3.6} fill={INDIGO} />
          <text x={K.x + 10} y={K.y + 4} fontSize={11} fontWeight={700} fill={INDIGO}>
            K
          </text>

          <circle cx={S.x} cy={S.y} r={3.6} fill={EMERALD} />
          <text x={S.x - 10} y={S.y + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={EMERALD}>
            S
          </text>

          <circle cx={O.x} cy={O.y} r={3.6} fill={AMBER} />
          <text x={O.x + 10} y={O.y + 4} fontSize={11} fontWeight={700} fill={AMBER}>
            O
          </text>

          <circle cx={M.x} cy={M.y} r={3.6} fill={PURPLE} />
          <text x={M.x - 10} y={M.y + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
            M
          </text>
        </g>
      )}

      {/* Oldalfeliratok */}
      {legLabel && (
        <text x={(A.x + C.x) / 2 - 12} y={(A.y + C.y) / 2} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {legLabel}
        </text>
      )}
      {baseLabel && (
        <text x={T.x} y={T.y + 28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          {baseLabel}
        </text>
      )}

      {/* Csúcsok */}
      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 12} y={A.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x - 12} y={C.y - 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>
      <circle cx={T.x} cy={T.y} r={3.5} fill={ROSE} />
      <text x={T.x + 12} y={T.y + 14} fontSize={11.5} fontWeight={700} fill={ROSE}>
        T
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 2. Szabályos háromszög: mind a 4 középpont egybeesik (K = O = M = S),
 * valamint R = 2/3 m és r = 1/3 m (R = 2r, m = 3r).
 */
export function EquilateralCentersFigure({
  showCircles = true,
  rLabel = 'r = m/3',
  RLabel = 'R = 2m/3',
  mLabel,
  title = 'Szabályos háromszög: K = O = M = S és R = 2r',
  footer = 'Mindhárom tengely egybeesik; a középpont 2 : 1 arányban oszt.',
  ariaLabel = 'Szabályos ABC háromszög a közös K=O=M=S középponttal, a köré írt és beírt körrel',
  maxWidth = 430,
}: {
  showCircles?: boolean;
  rLabel?: string;
  RLabel?: string;
  mLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 264;
  const cx = 190;
  const cy = 148;
  const R = 82;
  const r = 41;
  const dx = R * (Math.sqrt(3) / 2); // 71.01

  const C = { x: cx, y: cy - R }; // (190, 66)
  const A = { x: cx - dx, y: cy + r }; // (119, 189)
  const B = { x: cx + dx, y: cy + r }; // (261, 189)
  const T = { x: cx, y: cy + r }; // (190, 189)
  const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
  const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Köré írt és beírt kör */}
      {showCircles && (
        <>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={INDIGO} strokeWidth={1.7} strokeDasharray="5 4" />
          <circle cx={cx} cy={cy} r={r} fill="rgba(5, 150, 105, 0.1)" stroke={EMERALD} strokeWidth={1.8} />
        </>
      )}

      {/* Szabályos háromszög */}
      <polygon
        points={`${A.x.toFixed(1)},${A.y} ${B.x.toFixed(1)},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.06)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* A 3 tengely */}
      <line x1={A.x} y1={A.y} x2={Fa.x} y2={Fa.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={B.x} y1={B.y} x2={Fb.x} y2={Fb.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Kiemelt függőleges magasság (R és r szakaszok) */}
      <line x1={C.x} y1={C.y} x2={cx} y2={cy} stroke={ROSE} strokeWidth={2.6} />
      <line x1={cx} y1={cy} x2={T.x} y2={T.y} stroke={EMERALD} strokeWidth={2.6} />
      <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={SLATE} />

      {/* Közös középpont */}
      <circle cx={cx} cy={cy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />

      {/* Magyarázó feliratok a jobb oldalon */}
      <g>
        <rect x={294} y={64} width={120} height={114} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.1} />
        <text x={304} y={86} fontSize={12} fontWeight={700} fill={ROSE}>
          K = O = M = S
        </text>
        <text x={304} y={108} fontSize={11.5} fontWeight={700} fill={ROSE}>
          {RLabel}
        </text>
        <text x={304} y={128} fontSize={11.5} fontWeight={700} fill={EMERALD}>
          {rLabel}
        </text>
        <text x={304} y={150} fontSize={11} fontWeight={600} fill={SLATE}>
          R = 2 · r
        </text>
        {mLabel ? (
          <text x={304} y={168} fontSize={11} fontWeight={700} fill={INDIGO}>
            {mLabel}
          </text>
        ) : (
          <text x={304} y={168} fontSize={11} fontWeight={600} fill={MUTED}>
            m = 3 · r
          </text>
        )}
      </g>

      {/* Közvetlen R és r címkék az ábrán */}
      <text x={cx + 8} y={(C.y + cy) / 2 + 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        R
      </text>
      <text x={cx + 8} y={(cy + T.y) / 2 + 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        r
      </text>

      {/* Csúcsok */}
      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 14} y={A.y + 10} fontSize={12} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 10} fontSize={12} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        C
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 3. Derékszögű háromszög nevezetes pontjai és vonalai:
 * - circumcenter: K = Fc (átfogó felezőpontja), sc = R = c/2, két egyenlő szárú rész-háromszög
 * - orthocenter: M = C (a két befogó maga is magasságvonal) + mc magasság
 * - incircle: O beírt kör középpont, r = (a + b - c)/2 érintőszakaszokkal
 */
export function RightTriangleSpecialLinesFigure({
  mode = 'circumcenter',
  showCircle = true,
  angleAtA,
  angleAtB,
  askedAngle,
  askedAngleAt = 'ACK',
  hypLabel,
  medianLabel,
  legALabel,
  legBLabel,
  title,
  footer,
  ariaLabel = 'Derékszögű háromszög nevezetes pontjai és vonalai',
  maxWidth = 440,
}: {
  mode?: 'circumcenter' | 'orthocenter' | 'incircle';
  showCircle?: boolean;
  angleAtA?: string;
  angleAtB?: string;
  askedAngle?: string;
  askedAngleAt?: 'ACK' | 'BCK';
  hypLabel?: string;
  medianLabel?: string;
  legALabel?: string;
  legBLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 264;
  // 3:4:5 arányú derékszögű háromszög (a=135, b=180, c=225)
  const C = { x: 130, y: 196 };
  const A = { x: 310, y: 196 };
  const B = { x: 130, y: 61 };
  const K = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; // (220, 128.5)
  const R = 112.5;
  const T = { x: 194.8, y: 109.6 }; // mc talppontja az AB átfogón
  const O = { x: 175, y: 151 }; // r = 45
  const r = 45;
  const E = { x: 202, y: 115 }; // érintési pont AB-n

  const defaultTitle =
    mode === 'circumcenter'
      ? 'Derékszögű háromszög: K az átfogó felezőpontja (sc = R = c/2)'
      : mode === 'orthocenter'
        ? 'Derékszögű háromszög magasságpontja: M = C'
        : 'Derékszögű háromszög beírt köre: r = (a + b − c) / 2';

  const defaultFooter =
    mode === 'circumcenter'
      ? 'KA = KB = KC = R = c/2 (ACK és BCK is egyenlő szárú).'
      : mode === 'orthocenter'
        ? 'A két befogó merőleges, így mindhárom magasság C-ben metsződik.'
        : 'Az érintőszakaszokból adódik: (a − r) + (b − r) = c.';

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? defaultTitle}
      </text>

      {/* Köré írt vagy beírt kör */}
      {mode === 'circumcenter' && showCircle && (
        <circle cx={K.x} cy={K.y} r={R} fill="none" stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />
      )}
      {mode === 'incircle' && showCircle && (
        <circle cx={O.x} cy={O.y} r={r} fill="rgba(5, 150, 105, 0.1)" stroke={EMERALD} strokeWidth={2} />
      )}

      {/* Derékszögű háromszög */}
      <polygon
        points={`${C.x},${C.y} ${A.x},${A.y} ${B.x},${B.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* C-nél lévő derékszög */}
      <RightAngleMark vx={C.x} vy={C.y} ux={1} uy={0} wx={0} wy={-1} r={14} color={SLATE} />

      {/* Módspecifikus szerkesztések */}
      {mode === 'circumcenter' && (
        <>
          <line x1={C.x} y1={C.y} x2={K.x} y2={K.y} stroke={ROSE} strokeWidth={2.5} />
          <TickMarks x1={A.x} y1={A.y} x2={K.x} y2={K.y} count={1} color={ROSE} />
          <TickMarks x1={B.x} y1={B.y} x2={K.x} y2={K.y} count={1} color={ROSE} />
          <TickMarks x1={C.x} y1={C.y} x2={K.x} y2={K.y} count={1} color={ROSE} />

          {angleAtA && (
            <g>
              <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={24} color={AMBER} />
              <text x={A.x - 32} y={A.y - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={AMBER}>
                {angleAtA}
              </text>
            </g>
          )}
          {angleAtB && (
            <g>
              <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={A.x - B.x} wy={A.y - B.y} r={22} color={PURPLE} fill="rgba(124, 58, 237, 0.14)" />
              <text x={B.x + 12} y={B.y + 34} fontSize={11.5} fontWeight={700} fill={PURPLE}>
                {angleAtB}
              </text>
            </g>
          )}
          {askedAngle && askedAngleAt === 'ACK' && (
            <g>
              <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={K.x - C.x} wy={K.y - C.y} r={26} color={ROSE} fill="rgba(225, 29, 72, 0.14)" />
              <text x={C.x + 34} y={C.y - 10} fontSize={11.5} fontWeight={700} fill={ROSE}>
                {askedAngle}
              </text>
            </g>
          )}
          {askedAngle && askedAngleAt === 'BCK' && (
            <g>
              <AngleArc vx={C.x} vy={C.y} ux={K.x - C.x} uy={K.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={28} color={ROSE} fill="rgba(225, 29, 72, 0.14)" />
              <text x={C.x + 18} y={C.y - 36} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
                {askedAngle}
              </text>
            </g>
          )}

          {medianLabel &&
            (askedAngle && askedAngleAt === 'BCK' ? (
              <text x={(C.x + K.x) / 2 + 12} y={(C.y + K.y) / 2 + 16} fontSize={11.5} fontWeight={700} fill={ROSE}>
                {medianLabel}
              </text>
            ) : (
              <text x={(C.x + K.x) / 2 - 10} y={(C.y + K.y) / 2 - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
                {medianLabel}
              </text>
            ))}
          {hypLabel && (
            <text x={(B.x + K.x) / 2 + 12} y={(B.y + K.y) / 2 - 14} fontSize={11.5} fontWeight={700} fill={INDIGO}>
              {hypLabel}
            </text>
          )}

          <circle cx={K.x} cy={K.y} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
          <text x={K.x + 10} y={K.y - 10} fontSize={11.5} fontWeight={700} fill={ROSE}>
            K = Fc
          </text>
        </>
      )}

      {mode === 'orthocenter' && (
        <>
          {/* A két befogó kiemelése mint magasságvonal */}
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2.8} />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2.8} />
          {/* mc magasság az átfogóra */}
          <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.4} />
          <RightAngleMark vx={T.x} vy={T.y} ux={C.x - T.x} uy={C.y - T.y} wx={B.x - T.x} wy={B.y - T.y} r={11} color={ROSE} />
          <text x={(C.x + T.x) / 2 + 8} y={(C.y + T.y) / 2 + 14} fontSize={11.5} fontWeight={700} fill={ROSE}>
            mc
          </text>
          <circle cx={C.x} cy={C.y} r={5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
          <text x={C.x + 18} y={C.y - 18} fontSize={11.5} fontWeight={700} fill={ROSE}>
            M = C
          </text>
        </>
      )}

      {mode === 'incircle' && (
        <>
          {/* r sugarak az érintési pontokhoz */}
          <line x1={O.x} y1={O.y} x2={O.x} y2={C.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />
          <line x1={O.x} y1={O.y} x2={C.x} y2={O.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />
          <line x1={O.x} y1={O.y} x2={E.x} y2={E.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />
          <RightAngleMark vx={O.x} vy={C.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
          <RightAngleMark vx={C.x} vy={O.y} ux={1} uy={0} wx={0} wy={1} r={10} color={EMERALD} />
          <RightAngleMark vx={E.x} vy={E.y} ux={O.x - E.x} uy={O.y - E.y} wx={B.x - E.x} wy={B.y - E.y} r={10} color={EMERALD} />
          <text x={O.x + 6} y={(O.y + C.y) / 2 + 4} fontSize={11} fontWeight={700} fill={EMERALD}>
            r
          </text>
          <text x={(C.x + O.x) / 2} y={O.y - 6} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
            r
          </text>
          <circle cx={O.x} cy={O.y} r={4} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
          <text x={O.x - 10} y={O.y - 8} fontSize={11.5} fontWeight={700} fill={EMERALD}>
            O
          </text>
        </>
      )}

      {/* Oldalhossz-feliratok */}
      {legALabel && (
        <text x={C.x - 10} y={(C.y + B.y) / 2} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {legALabel}
        </text>
      )}
      {legBLabel && (
        <text x={(C.x + A.x) / 2} y={C.y + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {legBLabel}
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

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer ?? defaultFooter}
      </text>
    </svg>
  );
}

/**
 * 4. Három különleges háromszög összehasonlító áttekintése egy ábrán.
 */
export function SpecialTrianglesOverviewFigure({
  title = 'A 4 nevezetes pont (K, O, M, S) különleges háromszögekben',
  maxWidth = 540,
}: {
  title?: string;
  maxWidth?: number;
}) {
  const W = 540;
  const H = 216;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="Egyenlő szárú, szabályos és derékszögű háromszög nevezetes pontjainak összehasonlítása"
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Elválasztók */}
      <line x1={182} y1={38} x2={182} y2={198} stroke={BORDER} strokeWidth={1.2} />
      <line x1={360} y1={38} x2={360} y2={198} stroke={BORDER} strokeWidth={1.2} />

      {/* 1. Egyenlő szárú */}
      <text x={94} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Egyenlő szárú
      </text>
      <polygon points="44,164 144,164 94,64" fill="rgba(79, 70, 229, 0.08)" stroke={INDIGO} strokeWidth={2} />
      <line x1={94} y1={60} x2={94} y2={172} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      <RightAngleMark vx={94} vy={164} ux={1} uy={0} wx={0} wy={-1} r={9} color={ROSE} />
      <circle cx={94} cy={122} r={2.8} fill={INDIGO} />
      <circle cx={94} cy={131} r={2.8} fill={EMERALD} />
      <circle cx={94} cy={140} r={2.8} fill={AMBER} />
      <circle cx={94} cy={149} r={2.8} fill={PURPLE} />
      <text x={94} y={190} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        K, O, M, S a tengelyen
      </text>

      {/* 2. Szabályos */}
      <text x={271} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Szabályos
      </text>
      <polygon points="216,164 326,164 271,69" fill="rgba(5, 150, 105, 0.08)" stroke={EMERALD} strokeWidth={2} />
      <line x1={271} y1={69} x2={271} y2={164} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={216} y1={164} x2={298.5} y2={116.5} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={326} y1={164} x2={243.5} y2={116.5} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />
      <RightAngleMark vx={271} vy={164} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
      <circle cx={271} cy={132.3} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={271} y={190} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        K = O = M = S, R = 2r
      </text>

      {/* 3. Derékszögű */}
      <text x={450} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        Derékszögű
      </text>
      <polygon points="392,164 504,164 392,76" fill="rgba(124, 58, 237, 0.08)" stroke={PURPLE} strokeWidth={2} />
      <RightAngleMark vx={392} vy={164} ux={1} uy={0} wx={0} wy={-1} r={10} color={SLATE} />
      <line x1={392} y1={164} x2={448} y2={120} stroke={ROSE} strokeWidth={2} />
      <circle cx={448} cy={120} r={3.6} fill={ROSE} />
      <text x={456} y={118} fontSize={10.5} fontWeight={700} fill={ROSE}>
        K = Fc
      </text>
      <circle cx={392} cy={164} r={3.6} fill={INDIGO} />
      <text x={392} y={178} fontSize={10.5} fontWeight={700} fill={INDIGO}>
        M = C
      </text>
      <text x={450} y={194} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        sc = R = c/2
      </text>
    </svg>
  );
}

/**
 * 5. Csapda-ábra: Egyenlő szárú háromszögben a szárakhoz tartozó nevezetes vonalak (A-ból) NEM esnek egybe!
 */
export function IsoscelesNonCoincidentLegsFigure({
  title = 'Csak az alaphoz tartozó vonalak esnek egybe!',
  footer = 'Az A csúcsból induló ma magasság, fα szögfelező és sa súlyvonal három különböző szakasz.',
  ariaLabel = 'Egyenlő szárú ABC háromszögben az A alapcsúcsból induló magasság, szögfelező és súlyvonal nem esik egybe',
  maxWidth = 440,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 260;
  // Karcsú egyenlő szárú háromszög (AC = BC), hogy A-ból jól elkülönüljön ma, fα, sa
  const A = { x: 112, y: 212 };
  const B = { x: 328, y: 212 };
  const C = { x: 220, y: 46 };

  // sa súlyvonal talppontja: Fa = BC felezőpontja = (274, 129)
  const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };

  // ma magasság talppontja Ta a BC egyenesen:
  // BC vektor = (108, 166), hossza^2 = 11664 + 27556 = 39220
  // CA -> A-C = (-108, 166); vetület BC-re: t = ((A-C)·(B-C)) / |B-C|^2 = (-11664 + 27556)/39220 = 15892/39220 = 0.405201
  const tAlt = 15892 / 39220;
  const Ta = { x: C.x + tAlt * (B.x - C.x), y: C.y + tAlt * (B.y - C.y) }; // (263.76, 113.26)

  // fα szögfelező metszéspontja Da a BC oldalon:
  // AB = 216, AC = sqrt(108^2 + 166^2) = 198.04
  // CDa / DaB = AC / AB = 198.04 / 216 -> tBis = 198.04 / (198.04 + 216) = 0.47831
  const tBis = 198.04 / (198.04 + 216);
  const Da = { x: C.x + tBis * (B.x - C.x), y: C.y + tBis * (B.y - C.y) }; // (271.66, 125.4)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.07)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <TickMarks x1={A.x} y1={A.y} x2={C.x} y2={C.y} count={1} color={INDIGO} />

      {/* Halvány szimmetriatengely */}
      <line x1={C.x} y1={C.y} x2={C.x} y2={A.y} stroke={BORDER} strokeWidth={1.5} strokeDasharray="4 3" />

      {/* A-ból induló 3 különböző nevezetes vonal a BC szárra */}
      <line x1={A.x} y1={A.y} x2={Ta.x} y2={Ta.y} stroke={ROSE} strokeWidth={2.3} />
      <line x1={A.x} y1={A.y} x2={Da.x} y2={Da.y} stroke={AMBER} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={A.x} y1={A.y} x2={Fa.x} y2={Fa.y} stroke={EMERALD} strokeWidth={2.2} />

      {/* Derékszög jelölés Ta-nál (ma ⊥ BC) */}
      <RightAngleMark
        vx={Ta.x}
        vy={Ta.y}
        ux={A.x - Ta.x}
        uy={A.y - Ta.y}
        wx={B.x - Ta.x}
        wy={B.y - Ta.y}
        r={10}
        color={ROSE}
      />

      {/* Talppontok és jelmagyarázat */}
      <circle cx={Ta.x} cy={Ta.y} r={3.4} fill={ROSE} />
      <text x={Ta.x + 12} y={Ta.y - 4} fontSize={11} fontWeight={700} fill={ROSE}>
        Ta (ma)
      </text>

      <circle cx={Da.x} cy={Da.y} r={3.4} fill={AMBER} />
      <text x={Da.x + 14} y={Da.y + 4} fontSize={11} fontWeight={700} fill={AMBER}>
        Da (fα)
      </text>

      <circle cx={Fa.x} cy={Fa.y} r={3.4} fill={EMERALD} />
      <text x={Fa.x + 14} y={Fa.y + 18} fontSize={11} fontWeight={700} fill={EMERALD}>
        Fa (sa)
      </text>

      {/* Csúcsok */}
      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 12} y={A.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 6. Szabályos háromszög 2 : 1 : 3 arány-sáv és 30°-60°-90° fél-háromszög bontás.
 */
export function EquilateralRatioScaleFigure({
  mValue = 'm = 3 egység',
  RValue = 'R = 2 egység',
  rValue = 'r = 1 egység',
  title = 'Szabályos háromszög: R : r : m = 2 : 1 : 3 és fél-háromszög',
  footer = 'A magasság két 30°-60°-90°-os derékszögű háromszögre bont, a középpont 2 : 1 arányban oszt.',
  ariaLabel = 'Szabályos háromszög magasságának 2:1 arányú felosztása R és r szakaszokra',
  maxWidth = 450,
}: {
  mValue?: string;
  RValue?: string;
  rValue?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 250;
  const A = { x: 56, y: 196 };
  const B = { x: 224, y: 196 };
  const C = { x: 140, y: 50.5 };
  const T = { x: 140, y: 196 };
  const O = { x: 140, y: 147.5 }; // 1/3 T-től, 2/3 C-től

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal panel: szabályos háromszög 30-60-90 kiemeléssel */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.06)"
        stroke={INDIGO}
        strokeWidth={2.1}
        strokeLinejoin="round"
      />
      <polygon points={`${T.x},${T.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(5, 150, 105, 0.1)" />

      {/* Magasság R és r színezéssel */}
      <line x1={C.x} y1={C.y} x2={O.x} y2={O.y} stroke={ROSE} strokeWidth={2.8} />
      <line x1={O.x} y1={O.y} x2={T.x} y2={T.y} stroke={EMERALD} strokeWidth={2.8} />
      <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={SLATE} />

      {/* 30° és 60° jelölések */}
      <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={T.x - B.x} wy={T.y - B.y} r={20} color={PURPLE} fill="rgba(124, 58, 237, 0.14)" />
      <text x={B.x - 28} y={B.y - 8} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        60°
      </text>
      <AngleArc vx={C.x} vy={C.y} ux={T.x - C.x} uy={T.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={22} color={AMBER} />
      <text x={C.x + 14} y={C.y + 34} fontSize={10.5} fontWeight={700} fill={AMBER}>
        30°
      </text>

      <circle cx={O.x} cy={O.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.1} />
      <text x={O.x - 10} y={O.y + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={ROSE}>
        K=O=M=S
      </text>

      <circle cx={A.x} cy={A.y} r={3.5} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.5} fill={INDIGO} />
      <text x={B.x + 8} y={B.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.5} fill={INDIGO} />
      <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        C
      </text>
      <text x={(T.x + B.x) / 2} y={T.y + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        a/2
      </text>

      {/* Jobb panel: 2 : 1 : 3 arányos szakaszmodell */}
      <rect x={254} y={50} width={178} height={154} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.1} />
      <text x={343} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        A magasság 3 egyenlő része
      </text>

      {/* 3 egyenlő téglalap-sáv (szélesség > 24, hogy biztosan arány-sáv legyen) */}
      <rect x={274} y={84} width={92} height={26} rx={4} fill="rgba(225, 29, 72, 0.16)" stroke={ROSE} strokeWidth={1.6} />
      <text x={320} y={101} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        R (2 rész)
      </text>
      <rect x={366} y={84} width={46} height={26} rx={4} fill="rgba(5, 150, 105, 0.18)" stroke={EMERALD} strokeWidth={1.6} />
      <text x={389} y={101} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        r (1)
      </text>

      <text x={270} y={134} fontSize={11.5} fontWeight={700} fill={ROSE}>
        {RValue}
      </text>
      <text x={270} y={156} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {rValue}
      </text>
      <text x={270} y={178} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {mValue}
      </text>
      <text x={270} y={196} fontSize={10.5} fontWeight={600} fill={MUTED}>
        R = 2r  •  m = R + r = 3r
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 7. Derékszögű háromszög nevezetes pontjai egy ábrán: M = C, K = Fc, sc = c/2, és S a CK szakaszon (CS = c/3, SK = c/6).
 */
export function RightTriangleCentroidAndCircumcenterFigure({
  hypLabel = 'c',
  title = 'Derékszögű háromszög: M = C, S súlypont és K = Fc egy szakaszon',
  footer = 'CK = sc = c/2; az S súlypont 2 : 1 arányban osztja CK-t, így CS = c/3 és SK = c/6!',
  ariaLabel = 'Derékszögű ABC háromszög a C=M csúccsal, a K=Fc átfogófelezővel és a CK súlyvonalon lévő S súlyponttal',
  maxWidth = 450,
}: {
  hypLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 258;
  const C = { x: 84, y: 196 };
  const A = { x: 354, y: 196 };
  const B = { x: 84, y: 58 };
  const K = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; // (219, 127)
  const S = { x: C.x + (2 / 3) * (K.x - C.x), y: C.y + (2 / 3) * (K.y - C.y) }; // (174, 150)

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
      <RightAngleMark vx={C.x} vy={C.y} ux={1} uy={0} wx={0} wy={-1} r={14} color={SLATE} />

      {/* CK súlyvonal két részre színezve: CS (2/3) és SK (1/3) */}
      <line x1={C.x} y1={C.y} x2={S.x} y2={S.y} stroke={EMERALD} strokeWidth={2.8} />
      <line x1={S.x} y1={S.y} x2={K.x} y2={K.y} stroke={ROSE} strokeWidth={2.8} />

      {/* Feliratok a szakaszon */}
      <text x={(C.x + S.x) / 2 + 8} y={(C.y + S.y) / 2 + 16} fontSize={11} fontWeight={700} fill={EMERALD}>
        CS = c/3
      </text>
      <text x={(S.x + K.x) / 2 + 10} y={(S.y + K.y) / 2 + 16} fontSize={11} fontWeight={700} fill={ROSE}>
        SK = c/6
      </text>
      <text x={(B.x + K.x) / 2 + 12} y={(B.y + K.y) / 2 - 12} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {hypLabel}
      </text>

      {/* Nevezetes pontok */}
      <circle cx={C.x} cy={C.y} r={4.6} fill={PURPLE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={C.x - 10} y={C.y + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        C = M
      </text>

      <circle cx={S.x} cy={S.y} r={4.5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.2} />
      <text x={S.x - 10} y={S.y - 10} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        S (súlypont)
      </text>

      <circle cx={K.x} cy={K.y} r={4.6} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={K.x + 10} y={K.y - 10} fontSize={11.5} fontWeight={700} fill={ROSE}>
        K = Fc
      </text>

      {/* A és B csúcsok */}
      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x + 8} y={A.y + 12} fontSize={12} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x - 12} y={B.y - 4} fontSize={12} fontWeight={700} fill={SLATE}>
        B
      </text>

      {/* Összefoglaló doboz */}
      <rect x={280} y={46} width={152} height={74} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.1} />
      <text x={290} y={66} fontSize={11} fontWeight={700} fill={SLATE}>
        CK = R = c/2
      </text>
      <text x={290} y={86} fontSize={11} fontWeight={700} fill={EMERALD}>
        CS = (2/3)·(c/2) = c/3
      </text>
      <text x={290} y={106} fontSize={11} fontWeight={700} fill={ROSE}>
        SK = (1/3)·(c/2) = c/6
      </text>

      <text x={18} y={H - 11} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 8. Hegyesszögű, derékszögű és tompaszögű háromszög összehasonlítása: hol van K, O, M, S (belül / határon / kívül).
 */
export function TriangleTypesCentersComparisonFigure({
  title = 'Hol vannak a nevezetes pontok (K, O, M, S) szögtípus szerint?',
  maxWidth = 540,
}: {
  title?: string;
  maxWidth?: number;
}) {
  const W = 540;
  const H = 236;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="Hegyesszögű, derékszögű és tompaszögű háromszög nevezetes pontjainak elhelyezkedése"
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <line x1={182} y1={38} x2={182} y2={218} stroke={BORDER} strokeWidth={1.2} />
      <line x1={360} y1={38} x2={360} y2={218} stroke={BORDER} strokeWidth={1.2} />

      {/* 1. Hegyesszögű: mind a 4 pont BELÜL */}
      <text x={92} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Hegyesszögű
      </text>
      <polygon points="36,166 148,166 104,70" fill="rgba(5, 150, 105, 0.08)" stroke={EMERALD} strokeWidth={2} />
      <circle cx={96} cy={134} r={3.2} fill={EMERALD} />
      <text x={85} y={132} textAnchor="end" fontSize={10} fontWeight={700} fill={EMERALD}>
        S
      </text>
      <circle cx={94} cy={146} r={3.2} fill={AMBER} />
      <text x={84} y={152} textAnchor="end" fontSize={10} fontWeight={700} fill={AMBER}>
        O
      </text>
      <circle cx={92} cy={122} r={3.2} fill={INDIGO} />
      <text x={102} y={120} fontSize={10} fontWeight={700} fill={INDIGO}>
        K
      </text>
      <circle cx={104} cy={138} r={3.2} fill={PURPLE} />
      <text x={112} y={142} fontSize={10} fontWeight={700} fill={PURPLE}>
        M
      </text>
      <text x={92} y={190} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        Mind a 4 pont BELÜL
      </text>
      <text x={92} y={206} textAnchor="middle" fontSize={10} fill={MUTED}>
        K, O, M, S mind belső pont
      </text>

      {/* 2. Derékszögű: O, S belül; K átfogón, M csúcsban */}
      <text x={271} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Derékszögű
      </text>
      <polygon points="212,166 326,166 212,80" fill="rgba(79, 70, 229, 0.08)" stroke={INDIGO} strokeWidth={2} />
      <RightAngleMark vx={212} vy={166} ux={1} uy={0} wx={0} wy={-1} r={10} color={SLATE} />
      <circle cx={212} cy={166} r={3.8} fill={PURPLE} />
      <text x={200} y={176} textAnchor="end" fontSize={10} fontWeight={700} fill={PURPLE}>
        M
      </text>
      <circle cx={269} cy={123} r={3.8} fill={ROSE} />
      <text x={278} y={118} fontSize={10} fontWeight={700} fill={ROSE}>
        K
      </text>
      <circle cx={250} cy={137} r={3.2} fill={EMERALD} />
      <text x={242} y={133} textAnchor="end" fontSize={10} fontWeight={700} fill={EMERALD}>
        S
      </text>
      <circle cx={240} cy={148} r={3.2} fill={AMBER} />
      <text x={232} y={154} textAnchor="end" fontSize={10} fontWeight={700} fill={AMBER}>
        O
      </text>
      <text x={271} y={190} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        O, S belül; K, M határon
      </text>
      <text x={271} y={206} textAnchor="middle" fontSize={10} fill={MUTED}>
        K = Fc, M = derékszögű csúcs
      </text>

      {/* 3. Tompaszögű: O, S belül; K és M KÍVÜL! */}
      <text x={450} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Tompaszögű
      </text>
      <polygon points="384,132 512,132 426,92" fill="rgba(225, 29, 72, 0.08)" stroke={ROSE} strokeWidth={2} />
      {/* Belső O és S */}
      <circle cx={440} cy={118} r={3.1} fill={EMERALD} />
      <text x={448} y={120} fontSize={10} fontWeight={700} fill={EMERALD}>
        S
      </text>
      <circle cx={426} cy={121} r={3.1} fill={AMBER} />
      <text x={416} y={124} textAnchor="end" fontSize={10} fontWeight={700} fill={AMBER}>
        O
      </text>
      {/* Külső M (fent, tompaszögű csúcs mögött) és K (lent, leghosszabb oldal túloldalán) */}
      <line x1={426} y1={92} x2={426} y2={68} stroke={PURPLE} strokeWidth={1.3} strokeDasharray="3 3" />
      <circle cx={426} cy={68} r={3.6} fill={PURPLE} />
      <text x={436} y={71} fontSize={10} fontWeight={700} fill={PURPLE}>
        M (kívül)
      </text>
      <circle cx={448} cy={166} r={3.6} fill={INDIGO} />
      <text x={458} y={169} fontSize={10} fontWeight={700} fill={INDIGO}>
        K (kívül)
      </text>
      <text x={450} y={190} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        O, S belül; K, M KÍVÜL
      </text>
      <text x={450} y={206} textAnchor="middle" fontSize={10} fill={MUTED}>
        O és S mindig belül van!
      </text>
    </svg>
  );
}
