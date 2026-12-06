/** 9.3 Magasságvonal, magasságpont – egyedi geometriai SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const BORDER = '#e2e8f0';

interface Pt {
  x: number;
  y: number;
}

function projectPointToLine(p: Pt, a: Pt, b: Pt): Pt & { t: number } {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy || 1;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
  return { x: a.x + t * dx, y: a.y + t * dy, t };
}

function lineIntersection(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const a1 = p2.y - p1.y;
  const b1 = p1.x - p2.x;
  const c1 = a1 * p1.x + b1 * p1.y;
  const a2 = p4.y - p3.y;
  const b2 = p3.x - p4.x;
  const c2 = a2 * p3.x + b2 * p3.y;
  const det = a1 * b2 - a2 * b1 || 1;
  return {
    x: (b2 * c1 - b1 * c2) / det,
    y: (a1 * c2 - a2 * c1) / det,
  };
}

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 12,
  color = EMERALD,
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

/** Szögív két irányvektor (u -> w) között a kisebbik (< 180°) ívvel. */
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
      />
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.7}
      />
    </g>
  );
}

/**
 * 1. A magasságvonal és magasságszakasz alapábrája (Hegyesszögű háromszög, m_c a C csúcsból).
 */
export function AltitudeDefinitionFigure({
  heightLabel = 'mc',
  baseLabel = 'c',
  footLabel = 'Tc',
  showRightAngleMark = true,
  showExtendedLine = true,
  title = 'A háromszög magasságvonala és magasságszakasza',
  footer = 'A C-ből az AB egyenesére bocsátott merőleges szakasza az mc magasság.',
  ariaLabel = 'ABC háromszög a C csúcsból az AB oldalra bocsátott merőleges magassággal',
  maxWidth = 440,
}: {
  heightLabel?: string;
  baseLabel?: string;
  footLabel?: string;
  showRightAngleMark?: boolean;
  showExtendedLine?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 240;
  const A: Pt = { x: 86, y: 176 };
  const B: Pt = { x: 356, y: 176 };
  const C: Pt = { x: 186, y: 58 };
  const Tc = projectPointToLine(C, A, B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {showExtendedLine && (
        <>
          <line x1={42} y1={A.y} x2={398} y2={B.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
          <line x1={Tc.x} y1={38} x2={Tc.x} y2={204} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.55} />
        </>
      )}

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.1)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Magasságszakasz */}
      <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />

      {showRightAngleMark && (
        <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
      )}

      {/* Csúcsok és talppont */}
      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={A.x - 10} y={A.y + 16} textAnchor="end" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        A
      </text>

      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={B.x + 10} y={B.y + 16} fontSize={13.5} fontWeight={700} fill={INDIGO}>
        B
      </text>

      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <circle cx={Tc.x} cy={Tc.y} r={3.8} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={Tc.x} y={Tc.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {footLabel}
      </text>

      {/* Oldal és magasság feliratok */}
      {heightLabel && (
        <text x={Tc.x - 10} y={(C.y + Tc.y) / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={ROSE}>
          {heightLabel}
        </text>
      )}
      {baseLabel && (
        <text x={(Tc.x + B.x) / 2 + 12} y={A.y + 16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {baseLabel}
        </text>
      )}

      <text x={18} y={224} fontSize={10.5} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 2. Magasság helyzete hegyes-, derék- és tompaszögű háromszögben (egy adott csúcsból vagy mindhárom eset).
 */
export function AltitudeTypesComparisonFigure({
  mode = 'all',
  title = 'A magasság helyzete a háromszög típusától függően',
  ariaLabel = 'Magasságvonal hegyesszögű, derékszögű és tompaszögű háromszögben',
  maxWidth = 540,
}: {
  mode?: 'all' | 'obtuse-single' | 'right-single';
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  if (mode === 'obtuse-single') {
    const W = 440;
    const H = 236;
    const A: Pt = { x: 84, y: 174 };
    const B: Pt = { x: 242, y: 174 };
    const C: Pt = { x: 356, y: 66 };
    const Tc = projectPointToLine(C, A, B);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth: 440 }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        {/* Meghosszabbított AB egyenes */}
        <line x1={B.x} y1={B.y} x2={394} y2={B.y} stroke={MUTED} strokeWidth={1.8} strokeDasharray="5 4" />

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(79, 70, 229, 0.1)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />

        {/* Magasságszakasz kívül */}
        <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
        <RightAngleMark vx={Tc.x} vy={Tc.y} ux={-1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />

        <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
        <text x={B.x - 6} y={B.y + 16} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
        <text x={C.x + 8} y={C.y - 8} fontSize={13} fontWeight={700} fill={INDIGO}>
          C
        </text>
        <circle cx={Tc.x} cy={Tc.y} r={3.6} fill={ROSE} />
        <text x={Tc.x + 6} y={Tc.y + 16} fontSize={12.5} fontWeight={700} fill={ROSE}>
          Tc
        </text>
        <text x={Tc.x - 10} y={(C.y + Tc.y) / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={ROSE}>
          mc
        </text>

        <text x={18} y={218} fontSize={10.8} fill={MUTED}>
          Tompaszög esetén Tc az AB oldal meghosszabbítására esik.
        </text>
      </svg>
    );
  }

  if (mode === 'right-single') {
    const W = 440;
    const H = 224;
    const C: Pt = { x: 112, y: 168 };
    const B: Pt = { x: 328, y: 168 };
    const A: Pt = { x: 112, y: 56 };
    const Tc = projectPointToLine(C, A, B);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth: 440 }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(79, 70, 229, 0.1)"
          stroke={INDIGO}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Két befogó maga a magasság */}
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.8} />
        <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={2.8} />
        {/* Átfogóhoz tartozó magasság */}
        <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={EMERALD} strokeWidth={2.2} strokeDasharray="5 3" />

        <RightAngleMark vx={C.x} vy={C.y} ux={1} uy={0} wx={0} wy={-1} r={13} color={ROSE} />
        <RightAngleMark vx={Tc.x} vy={Tc.y} ux={A.x - Tc.x} uy={A.y - Tc.y} wx={C.x - Tc.x} wy={C.y - Tc.y} r={11} color={EMERALD} />

        <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
        <text x={B.x + 10} y={B.y + 5} fontSize={13} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <circle cx={C.x} cy={C.y} r={4.2} fill={ROSE} />
        <text x={C.x - 10} y={C.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={ROSE}>
          C
        </text>
        <circle cx={Tc.x} cy={Tc.y} r={3.4} fill={EMERALD} />
        <text x={Tc.x + 8} y={Tc.y - 6} fontSize={12} fontWeight={700} fill={EMERALD}>
          Tc
        </text>

        <text x={18} y={206} fontSize={10.8} fill={MUTED}>
          Derékszögű háromszögben az AC és BC befogók maguk is magasságok.
        </text>
      </svg>
    );
  }

  // mode === 'all': 3 panel egy ábrán
  const W = 540;
  const H = 216;
  const p1A: Pt = { x: 34, y: 156 };
  const p1B: Pt = { x: 158, y: 156 };
  const p1C: Pt = { x: 88, y: 66 };
  const p1T = projectPointToLine(p1C, p1A, p1B);

  const p2C: Pt = { x: 204, y: 156 };
  const p2B: Pt = { x: 326, y: 156 };
  const p2A: Pt = { x: 204, y: 66 };

  const p3A: Pt = { x: 368, y: 156 };
  const p3B: Pt = { x: 446, y: 156 };
  const p3C: Pt = { x: 506, y: 66 };
  const p3T = projectPointToLine(p3C, p3A, p3B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={22} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Elválasztó vonalak */}
      <line x1={182} y1={34} x2={182} y2={198} stroke={BORDER} strokeWidth={1} />
      <line x1={352} y1={34} x2={352} y2={198} stroke={BORDER} strokeWidth={1} />

      {/* 1. Hegyesszögű */}
      <text x={96} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        1. Belül esik
      </text>
      <polygon points={`${p1A.x},${p1A.y} ${p1B.x},${p1B.y} ${p1C.x},${p1C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2} />
      <line x1={p1C.x} y1={p1C.y} x2={p1T.x} y2={p1T.y} stroke={ROSE} strokeWidth={2.3} />
      <RightAngleMark vx={p1T.x} vy={p1T.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={96} y={182} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Talppont az oldalon
      </text>

      {/* 2. Derékszögű */}
      <text x={265} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        2. Egybeesik a befogóval
      </text>
      <polygon points={`${p2A.x},${p2A.y} ${p2B.x},${p2B.y} ${p2C.x},${p2C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2} />
      <line x1={p2A.x} y1={p2A.y} x2={p2C.x} y2={p2C.y} stroke={ROSE} strokeWidth={2.6} />
      <RightAngleMark vx={p2C.x} vy={p2C.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <text x={265} y={182} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A másik befogó a magasság
      </text>

      {/* 3. Tompaszögű */}
      <text x={445} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        3. Kívül esik
      </text>
      <line x1={p3B.x} y1={p3B.y} x2={p3T.x + 12} y2={p3T.y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
      <polygon points={`${p3A.x},${p3A.y} ${p3B.x},${p3B.y} ${p3C.x},${p3C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2} />
      <line x1={p3C.x} y1={p3C.y} x2={p3T.x} y2={p3T.y} stroke={ROSE} strokeWidth={2.3} />
      <RightAngleMark vx={p3T.x} vy={p3T.y} ux={-1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={445} y={182} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Oldal meghosszabbításán
      </text>
    </svg>
  );
}

/**
 * 3. Magasság felismerése jelölt szakaszok közül (kvízhez, szigorúan derékszög-jelölés nélkül!).
 */
export function IdentifyAltitudeQuizFigure({
  variant = 'acute',
  title = 'Melyik szakasz az AB oldalhoz tartozó magasság?',
  ariaLabel = 'Háromszög a C csúcsból kiinduló jelölt szakaszokkal, amelyek közül egy merőleges az AB oldal egyenesére',
  maxWidth = 420,
}: {
  variant?: 'acute' | 'obtuse';
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 228;

  if (variant === 'obtuse') {
    const A: Pt = { x: 70, y: 170 };
    const B: Pt = { x: 222, y: 170 };
    const C: Pt = { x: 336, y: 64 };
    const P = { x: 146, y: 170 }; // AB felezőpontja (nem merőleges)
    const Q = { x: 222, y: 170 }; // B csúcs (tompaszögű oldal)
    const R = { x: 288, y: 170 }; // ferde külső pont
    const T = { x: C.x, y: 170 }; // valódi merőleges talppont (336, 170)

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
        <line x1={B.x} y1={B.y} x2={376} y2={B.y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 4" />
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2.2} />

        <line x1={C.x} y1={C.y} x2={P.x} y2={P.y} stroke={AMBER} strokeWidth={1.9} />
        <line x1={C.x} y1={C.y} x2={R.x} y2={R.y} stroke={PURPLE} strokeWidth={1.9} />
        <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={EMERALD} strokeWidth={2.1} />

        <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={P.x} cy={P.y} r={3.6} fill={AMBER} />
        <text x={P.x} y={P.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={AMBER}>
          P
        </text>
        <circle cx={Q.x} cy={Q.y} r={3.6} fill={INDIGO} />
        <text x={Q.x} y={Q.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <circle cx={R.x} cy={R.y} r={3.6} fill={PURPLE} />
        <text x={R.x} y={R.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
          R
        </text>
        <circle cx={T.x} cy={T.y} r={3.6} fill={EMERALD} />
        <text x={T.x} y={T.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={EMERALD}>
          T
        </text>
        <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
        <text x={C.x + 8} y={C.y - 8} fontSize={13} fontWeight={700} fill={INDIGO}>
          C
        </text>

        <text x={18} y={212} fontSize={10.5} fill={MUTED}>
          Az AB egyenesét jobbra meghosszabbítottuk a P, R, T jelölt pontokkal.
        </text>
      </svg>
    );
  }

  const A: Pt = { x: 64, y: 172 };
  const B: Pt = { x: 356, y: 172 };
  const C: Pt = { x: 146, y: 58 };
  const P = { x: 146, y: 172 }; // valódi merőleges talppont
  const Q = { x: 210, y: 172 }; // AB felezőpontja (ferde)
  const R = { x: 268, y: 172 }; // még ferdébb

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2.2} />

      <line x1={C.x} y1={C.y} x2={P.x} y2={P.y} stroke={EMERALD} strokeWidth={2.1} />
      <line x1={C.x} y1={C.y} x2={Q.x} y2={Q.y} stroke={AMBER} strokeWidth={2.1} />
      <line x1={C.x} y1={C.y} x2={R.x} y2={R.y} stroke={PURPLE} strokeWidth={2.1} />

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={P.x} cy={P.y} r={3.6} fill={EMERALD} />
      <text x={P.x} y={P.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        P
      </text>
      <circle cx={Q.x} cy={Q.y} r={3.6} fill={AMBER} />
      <text x={Q.x} y={Q.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={AMBER}>
        Q
      </text>
      <circle cx={R.x} cy={R.y} r={3.6} fill={PURPLE} />
      <text x={R.x} y={R.y + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        R
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <text x={18} y={212} fontSize={10.5} fill={MUTED}>
        Jelölések: CP, CQ (felező), CR az AB oldalhoz húzott szakaszok.
      </text>
    </svg>
  );
}

/**
 * 4. A három magasságvonal és a magasságpont (M) helyzete (hegyes-, derék-, tompaszögű háromszögben).
 */
export function OrthocenterLocationFigure({
  triangleType = 'acute',
  title,
  footer,
  ariaLabel = 'A három magasságvonal metszéspontja, a magasságpont',
  maxWidth = 450,
}: {
  triangleType?: 'acute' | 'right' | 'obtuse';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 250;

  if (triangleType === 'acute') {
    const A: Pt = { x: 86, y: 196 };
    const B: Pt = { x: 364, y: 196 };
    const C: Pt = { x: 186, y: 54 };
    const Tc = projectPointToLine(C, A, B);
    const Ta = projectPointToLine(A, B, C);
    const Tb = projectPointToLine(B, A, C);
    const M = lineIntersection(C, Tc, A, Ta);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Hegyesszögű háromszög: a magasságpont (M) belül van'}
        </text>

        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2.3} />

        <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.1} />
        <line x1={A.x} y1={A.y} x2={Ta.x} y2={Ta.y} stroke={ROSE} strokeWidth={2.1} />
        <line x1={B.x} y1={B.y} x2={Tb.x} y2={Tb.y} stroke={ROSE} strokeWidth={2.1} />

        <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
        <RightAngleMark vx={Ta.x} vy={Ta.y} ux={B.x - Ta.x} uy={B.y - Ta.y} wx={A.x - Ta.x} wy={A.y - Ta.y} r={10} color={EMERALD} />
        <RightAngleMark vx={Tb.x} vy={Tb.y} ux={A.x - Tb.x} uy={A.y - Tb.y} wx={B.x - Tb.x} wy={B.y - Tb.y} r={10} color={EMERALD} />

        <circle cx={M.x} cy={M.y} r={4.6} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
        <text x={M.x + 10} y={M.y + 4} fontSize={13.5} fontWeight={700} fill={ROSE}>
          M
        </text>

        <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
        <text x={B.x + 10} y={B.y + 14} fontSize={13} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
        <text x={C.x} y={C.y - 9} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          C
        </text>

        <text x={18} y={232} fontSize={10.8} fill={MUTED}>
          {footer ?? 'A három magasságvonal a háromszög belsejében (M) metszi egymást.'}
        </text>
      </svg>
    );
  }

  if (triangleType === 'right') {
    const C: Pt = { x: 118, y: 192 };
    const B: Pt = { x: 356, y: 192 };
    const A: Pt = { x: 118, y: 54 };
    const Tc = projectPointToLine(C, A, B);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Derékszögű háromszög: M egybeesik a derékszögű csúccsal'}
        </text>

        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2.2} />

        {/* Befogók mint magasságok + átfogóhoz tartozó magasság */}
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.6} />
        <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.6} />
        <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.1} />

        <RightAngleMark vx={C.x} vy={C.y} ux={1} uy={0} wx={0} wy={-1} r={13} color={EMERALD} />
        <RightAngleMark vx={Tc.x} vy={Tc.y} ux={A.x - Tc.x} uy={A.y - Tc.y} wx={C.x - Tc.x} wy={C.y - Tc.y} r={11} color={EMERALD} />

        <circle cx={C.x} cy={C.y} r={5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
        <text x={C.x - 10} y={C.y + 16} textAnchor="end" fontSize={13} fontWeight={700} fill={ROSE}>
          C = M
        </text>

        <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 5} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
        <text x={B.x + 10} y={B.y + 5} fontSize={13} fontWeight={700} fill={INDIGO}>
          B
        </text>

        <text x={18} y={232} fontSize={10.8} fill={MUTED}>
          {footer ?? 'A két befogó magasságvonal, így M a C derékszögű csúcsba esik.'}
        </text>
      </svg>
    );
  }

  // triangleType === 'obtuse' (tompaszög a C csúcsnál)
  const A: Pt = { x: 120, y: 196 };
  const B: Pt = { x: 310, y: 196 };
  const C: Pt = { x: 210, y: 131 };
  const Tc = projectPointToLine(C, A, B);
  const Ta = projectPointToLine(A, B, C);
  const Tb = projectPointToLine(B, A, C);
  const M = lineIntersection(C, Tc, A, Ta);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'Tompaszögű háromszög: a magasságpont (M) kívül van'}
      </text>

      {/* Oldalmeghosszabbítások a C csúcson túl */}
      <line x1={C.x} y1={C.y} x2={Tb.x + 12} y2={Tb.y - 8.6} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={C.x} y1={C.y} x2={Ta.x - 12} y2={Ta.y - 7.8} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.1)" stroke={INDIGO} strokeWidth={2.2} />

      {/* Magasságok és meghosszabbításuk M-ig */}
      <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.2} />
      <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} stroke={ROSE} strokeWidth={1.7} strokeDasharray="4 3" />

      <line x1={A.x} y1={A.y} x2={Ta.x} y2={Ta.y} stroke={ROSE} strokeWidth={2.1} />
      <line x1={Ta.x} y1={Ta.y} x2={M.x} y2={M.y} stroke={ROSE} strokeWidth={1.7} strokeDasharray="4 3" />

      <line x1={B.x} y1={B.y} x2={Tb.x} y2={Tb.y} stroke={ROSE} strokeWidth={2.1} />
      <line x1={Tb.x} y1={Tb.y} x2={M.x} y2={M.y} stroke={ROSE} strokeWidth={1.7} strokeDasharray="4 3" />

      <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <RightAngleMark vx={Ta.x} vy={Ta.y} ux={B.x - Ta.x} uy={B.y - Ta.y} wx={A.x - Ta.x} wy={A.y - Ta.y} r={10} color={EMERALD} />
      <RightAngleMark vx={Tb.x} vy={Tb.y} ux={A.x - Tb.x} uy={A.y - Tb.y} wx={B.x - Tb.x} wy={B.y - Tb.y} r={10} color={EMERALD} />

      <circle cx={M.x} cy={M.y} r={4.6} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={M.x + 10} y={M.y + 4} fontSize={13.5} fontWeight={700} fill={ROSE}>
        M
      </text>

      <circle cx={A.x} cy={A.y} r={3.8} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.8} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 14} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.8} fill={INDIGO} />
      <text x={C.x + 12} y={C.y + 12} fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <text x={18} y={234} fontSize={10.8} fill={MUTED}>
        {footer ?? 'Tompaszögű háromszögben a magasságpont (M) kívülre esik.'}
      </text>
    </svg>
  );
}

/**
 * 5. Szögszámítás magasságvonalakkal és magasságponttal.
 */
export function AltitudeAngleChasingFigure({
  variant = 'single-altitude',
  alphaLabel = '52°',
  betaLabel,
  gammaLabel = '64°',
  askedLabel = '?',
  title = 'Szögszámítás a magasságvonal segítségével',
  footer,
  ariaLabel = 'Háromszög magasságvonallal és megadott szögekkel',
  maxWidth = 430,
}: {
  variant?: 'single-altitude' | 'orthocenter-quad';
  alphaLabel?: string;
  betaLabel?: string;
  gammaLabel?: string;
  askedLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 236;

  if (variant === 'orthocenter-quad') {
    const A: Pt = { x: 84, y: 192 };
    const B: Pt = { x: 346, y: 192 };
    const C: Pt = { x: 192, y: 52 };
    const Ta = projectPointToLine(A, B, C);
    const Tb = projectPointToLine(B, A, C);
    const M = lineIntersection(A, Ta, B, Tb);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={2.2} />
        {/* Kiemelt négyszög CTaMTb */}
        <polygon
          points={`${C.x},${C.y} ${Ta.x},${Ta.y} ${M.x},${M.y} ${Tb.x},${Tb.y}`}
          fill="rgba(217, 119, 6, 0.13)"
          stroke="none"
        />

        <line x1={A.x} y1={A.y} x2={Ta.x} y2={Ta.y} stroke={ROSE} strokeWidth={2.2} />
        <line x1={B.x} y1={B.y} x2={Tb.x} y2={Tb.y} stroke={ROSE} strokeWidth={2.2} />

        <RightAngleMark vx={Ta.x} vy={Ta.y} ux={C.x - Ta.x} uy={C.y - Ta.y} wx={M.x - Ta.x} wy={M.y - Ta.y} r={10} color={EMERALD} />
        <RightAngleMark vx={Tb.x} vy={Tb.y} ux={C.x - Tb.x} uy={C.y - Tb.y} wx={M.x - Tb.x} wy={M.y - Tb.y} r={10} color={EMERALD} />

        <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={24} color={INDIGO} fill="rgba(79,70,229,0.16)" />
        <text x={C.x} y={C.y + 38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {gammaLabel}
        </text>

        <AngleArc vx={M.x} vy={M.y} ux={A.x - M.x} uy={A.y - M.y} wx={B.x - M.x} wy={B.y - M.y} r={22} color={ROSE} fill="rgba(225,29,72,0.15)" />
        <text x={M.x} y={M.y + 34} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
          {askedLabel}
        </text>

        <circle cx={M.x} cy={M.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
        <text x={M.x + 14} y={M.y - 6} fontSize={12.5} fontWeight={700} fill={ROSE}>
          M
        </text>

        <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
        <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          A
        </text>
        <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
        <text x={B.x + 10} y={B.y + 14} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          B
        </text>
        <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
        <text x={C.x} y={C.y - 9} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          C
        </text>
        <text x={Ta.x + 10} y={Ta.y - 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
          Ta
        </text>
        <text x={Tb.x - 14} y={Tb.y - 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
          Tb
        </text>

        <text x={18} y={220} fontSize={10.8} fill={MUTED}>
          {footer ?? 'A CTbMTa négyszög két derékszöge miatt ∡AMB = 180° − γ.'}
        </text>
      </svg>
    );
  }

  const A: Pt = { x: 76, y: 184 };
  const B: Pt = { x: 356, y: 184 };
  const C: Pt = { x: 184, y: 58 };
  const Tc = projectPointToLine(C, A, B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.09)" stroke={INDIGO} strokeWidth={2.2} />
      <line x1={C.x} y1={C.y} x2={Tc.x} y2={Tc.y} stroke={ROSE} strokeWidth={2.4} />
      <RightAngleMark vx={Tc.x} vy={Tc.y} ux={-1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      {alphaLabel && (
        <>
          <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={26} color={INDIGO} fill="rgba(79,70,229,0.16)" />
          <text x={A.x + 36} y={A.y - 10} fontSize={12.5} fontWeight={700} fill={INDIGO}>
            {alphaLabel}
          </text>
        </>
      )}

      {betaLabel && (
        <>
          <AngleArc vx={B.x} vy={B.y} ux={C.x - B.x} uy={C.y - B.y} wx={A.x - B.x} wy={A.y - B.y} r={26} color={PURPLE} fill="rgba(124,58,237,0.15)" />
          <text x={B.x - 42} y={B.y - 9} textAnchor="end" fontSize={12.5} fontWeight={700} fill={PURPLE}>
            {betaLabel}
          </text>
        </>
      )}

      <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={Tc.x - C.x} wy={Tc.y - C.y} r={26} color={ROSE} fill="rgba(225,29,72,0.16)" />
      <text x={C.x - 20} y={C.y + 42} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {askedLabel}
      </text>

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={Tc.x} cy={Tc.y} r={3.4} fill={ROSE} />
      <text x={Tc.x} y={Tc.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        Tc
      </text>

      <text x={18} y={220} fontSize={10.8} fill={MUTED}>
        {footer ?? 'Az ATcC derékszögű háromszögben a két hegyesszög összege 90°.'}
      </text>
    </svg>
  );
}

/**
 * 6. Oldalhossz és magasság fordított kapcsolata: a · m_a = b · m_b (a hosszabb oldalhoz rövidebb magasság tartozik).
 */
export function AltitudeInverseSideFigure({
  sideALabel = 'a = 12 cm',
  sideBLabel = 'b = 8 cm',
  maLabel = 'ma = 4 cm',
  mbLabel = 'mb = ?',
  title = 'Hosszabb oldalhoz rövidebb magasság tartozik',
  footer = 'Ugyanazon háromszög két oldalát és magasságát hasonlítjuk össze.',
  ariaLabel = 'Háromszög két oldalával és a hozzájuk tartozó két különböző hosszúságú magassággal',
  maxWidth = 440,
}: {
  sideALabel?: string;
  sideBLabel?: string;
  maLabel?: string;
  mbLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 260;
  const B: Pt = { x: 104, y: 208 };
  const C: Pt = { x: 344, y: 208 }; // a = BC hosszú alap (240 px)
  const A: Pt = { x: 250, y: 54 }; // b = AC rövidebb oldal (~180 px), ∠BAC ≈ 72°
  const Ta = projectPointToLine(A, B, C);
  const Tb = projectPointToLine(B, A, C);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={2.2} />

      {/* m_a (rövidebb) és m_b (hosszabb) */}
      <line x1={A.x} y1={A.y} x2={Ta.x} y2={Ta.y} stroke={ROSE} strokeWidth={2.4} />
      <line x1={B.x} y1={B.y} x2={Tb.x} y2={Tb.y} stroke={PURPLE} strokeWidth={2.4} />

      <RightAngleMark vx={Ta.x} vy={Ta.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={ROSE} />
      <RightAngleMark vx={Tb.x} vy={Tb.y} ux={C.x - Tb.x} uy={C.y - Tb.y} wx={B.x - Tb.x} wy={B.y - Tb.y} r={11} color={PURPLE} />

      <circle cx={A.x} cy={A.y} r={3.6} fill={INDIGO} />
      <text x={A.x} y={A.y - 9} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={INDIGO} />
      <text x={B.x - 10} y={B.y + 15} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={INDIGO} />
      <text x={C.x + 10} y={C.y + 15} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <text x={(B.x + C.x) / 2} y={B.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {sideALabel}
      </text>
      <text x={(A.x + C.x) / 2 + 18} y={(A.y + C.y) / 2 - 14} fontSize={12} fontWeight={700} fill={INDIGO}>
        {sideBLabel}
      </text>
      <text x={Ta.x + 8} y={174} fontSize={12} fontWeight={700} fill={ROSE}>
        {maLabel}
      </text>
      <text x={198} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {mbLabel}
      </text>

      <text x={18} y={246} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}
