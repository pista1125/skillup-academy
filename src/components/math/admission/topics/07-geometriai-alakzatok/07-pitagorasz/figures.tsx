/** 7.7 Pitagorasz-tétel – altéma-specifikus egyedi SVG-ábrák (magyar derékszög-jelöléssel). */

const SLATE = '#334155';
const MUTED = '#64748b';
const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const GRID = '#e2e8f0';
const SOFT_INDIGO = '#eef2ff';
const SOFT_EMERALD = '#ecfdf5';
const SOFT_ROSE = '#fff1f2';
const SOFT_PURPLE = '#f5f3ff';
const SOFT_AMBER = '#fffbeb';

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
function RightAngleMark({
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

/** Egyenlő szakaszok jelölése (kis keresztvonás a szakasz felezőpontján). */
function TickMark({
  x1,
  y1,
  x2,
  y2,
  count = 1,
  color = SLATE,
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
  const offsets = count === 1 ? [0] : [-3, 3];

  return (
    <g>
      {offsets.map((off) => {
        const cx = mx + off * tx;
        const cy = my + off * ty;
        return (
          <line
            key={off}
            x1={(cx - 5 * nx).toFixed(2)}
            y1={(cy - 5 * ny).toFixed(2)}
            x2={(cx + 5 * nx).toFixed(2)}
            y2={(cy + 5 * ny).toFixed(2)}
            stroke={color}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Alap derékszögű háromszög befogókkal és átfogóval
// ─────────────────────────────────────────────────────────────

export function PythagorasBasicFigure({
  title = 'A derékszögű háromszög oldalai: befogók és átfogó',
  ariaLabel,
  legA = 'a (befogó)',
  legB = 'b (befogó)',
  hypC = 'c (átfogó)',
  vertexLabels = ['A', 'B', 'C'],
  footer = 'a² + b² = c²  (az átfogó mindig a derékszöggel szemben fekszik)',
  maxWidth = 420,
}: {
  title?: string;
  ariaLabel?: string;
  legA?: string;
  legB?: string;
  hypC?: string;
  vertexLabels?: [string, string, string];
  footer?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = footer ? 248 : 226;
  // C = derékszögű csúcs (bal alsó), A = felső csúcs, B = jobb alsó csúcs
  const Cx = 96;
  const Cy = 178;
  const Ax = 96;
  const Ay = 58;
  const Bx = 304;
  const By = 178;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />

      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Háromszög kitöltése */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_INDIGO} fillOpacity={0.65} />

      {/* Befogó a (függőleges) */}
      <line x1={Cx} y1={Cy} x2={Ax} y2={Ay} stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />
      {/* Befogó b (vízszintes) */}
      <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={EMERALD} strokeWidth={3} strokeLinecap="round" />
      {/* Átfogó c */}
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3.2} strokeLinecap="round" />

      {/* Magyar derékszög-jelölés a C csúcsnál */}
      <RightAngleMark vx={Cx} vy={Cy} ux={0} uy={-1} wx={1} wy={0} r={18} color={SLATE} />

      {/* Csúcspontok és betűk */}
      {[
        { x: Ax, y: Ay, label: vertexLabels[0], dx: -14, dy: -6 },
        { x: Bx, y: By, label: vertexLabels[1], dx: 12, dy: 6 },
        { x: Cx, y: Cy, label: vertexLabels[2], dx: -14, dy: 12 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r={3.5} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {/* Oldal-feliratok */}
      <text x={Cx - 12} y={(Ay + Cy) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {legA}
      </text>
      <text x={(Cx + Bx) / 2} y={Cy + 20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        {legB}
      </text>
      <text x={(Ax + Bx) / 2 + 18} y={(Ay + By) / 2 - 8} textAnchor="start" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {hypC}
      </text>

      {footer && (
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Pitagorasz-tétel rácsnégyzetes szemléltetése (3-4-5, <polygon> cellákkal!)
// ─────────────────────────────────────────────────────────────

function buildGridPolygons(
  ox: number,
  oy: number,
  ux: number,
  uy: number,
  vx: number,
  vy: number,
  n: number,
): string[] {
  const polys: string[] = [];
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) {
      const p1x = ox + i * ux + j * vx;
      const p1y = oy + i * uy + j * vy;
      const p2x = ox + (i + 1) * ux + j * vx;
      const p2y = oy + (i + 1) * uy + j * vy;
      const p3x = ox + (i + 1) * ux + (j + 1) * vx;
      const p3y = oy + (i + 1) * uy + (j + 1) * vy;
      const p4x = ox + i * ux + (j + 1) * vx;
      const p4y = oy + i * uy + (j + 1) * vy;
      polys.push(
        `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)} ${p4x.toFixed(1)},${p4y.toFixed(1)}`,
      );
    }
  }
  return polys;
}

export function PythagorasSquaresVisualFigure({
  title = 'A Pitagorasz-tétel szemléltetése rácsnégyzetekkel (3–4–5)',
  ariaLabel,
  hideResult = false,
  maxWidth = 460,
}: {
  title?: string;
  ariaLabel?: string;
  hideResult?: boolean;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 330;
  const u = 22;
  const Cx = 140;
  const Cy = 214;
  const Ax = Cx;
  const Ay = Cy - 3 * u; // 148
  const Bx = Cx + 4 * u; // 228
  const By = Cy;

  // 3x3 négyzet az AC befogón (balra)
  const cellsA = buildGridPolygons(Cx, Cy, 0, -u, -u, 0, 3);
  // 4x4 négyzet a BC befogón (lefelé)
  const cellsB = buildGridPolygons(Cx, Cy, u, 0, 0, u, 4);
  // 5x5 négyzet az AB átfogón (kifelé: (4/5, 3/5) * u és (3/5, -4/5) * u)
  const ex = (4 / 5) * u;
  const ey = (3 / 5) * u;
  const nx = (3 / 5) * u;
  const ny = -(4 / 5) * u;
  const cellsC = buildGridPolygons(Ax, Ay, ex, ey, nx, ny, 5);

  const aMidX = Cx - 1.5 * u;
  const aMidY = Cy - 1.5 * u;
  const bMidX = Cx + 2 * u;
  const bMidY = Cy + 2 * u;
  const cMidX = Ax + 2.5 * ex + 2.5 * nx;
  const cMidY = Ay + 2.5 * ey + 2.5 * ny;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />

      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* 3x3 egységcellák (<polygon>) */}
      {cellsA.map((pts, idx) => (
        <polygon key={`a-${idx}`} points={pts} fill={SOFT_INDIGO} stroke={INDIGO} strokeOpacity={0.45} strokeWidth={1} />
      ))}
      <polygon
        points={`${Cx},${Cy} ${Ax},${Ay} ${Ax - 3 * u},${Ay} ${Cx - 3 * u},${Cy}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2}
      />

      {/* 4x4 egységcellák (<polygon>) */}
      {cellsB.map((pts, idx) => (
        <polygon key={`b-${idx}`} points={pts} fill={SOFT_EMERALD} stroke={EMERALD} strokeOpacity={0.45} strokeWidth={1} />
      ))}
      <polygon
        points={`${Cx},${Cy} ${Bx},${By} ${Bx},${By + 4 * u} ${Cx},${Cy + 4 * u}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={2}
      />

      {/* 5x5 egységcellák (<polygon>) */}
      {cellsC.map((pts, idx) => (
        <polygon key={`c-${idx}`} points={pts} fill={SOFT_ROSE} stroke={ROSE} strokeOpacity={0.42} strokeWidth={1} />
      ))}
      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${(Bx + 5 * nx).toFixed(1)},${(By + 5 * ny).toFixed(1)} ${(Ax + 5 * nx).toFixed(1)},${(Ay + 5 * ny).toFixed(1)}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={2}
      />

      {/* Központi derékszögű háromszög */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2.2} />
      <RightAngleMark vx={Cx} vy={Cy} ux={0} uy={-1} wx={1} wy={0} r={14} color={SLATE} />

      {/* Oldalszámok a háromszögön */}
      <text x={Cx + 10} y={(Ay + Cy) / 2 + 2} fontSize={11.5} fontWeight={800} fill={INDIGO}>
        3
      </text>
      <text x={(Cx + Bx) / 2} y={Cy - 7} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>
        4
      </text>
      <text x={(Ax + Bx) / 2 - 11} y={(Ay + By) / 2 + 12} fontSize={11.5} fontWeight={800} fill={ROSE}>
        {hideResult ? '?' : '5'}
      </text>

      {/* Rácsnégyzetek száma felirat */}
      <text x={aMidX} y={aMidY + 4} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        9
      </text>
      <text x={bMidX} y={bMidY + 4} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
        16
      </text>
      <text x={cMidX} y={cMidY + 4} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {hideResult ? '?' : '25'}
      </text>

      {/* Jobb oldali összefoglaló kártya (width > 24, height > 24) */}
      <rect x={314} y={144} width={132} height={152} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={380} y={168} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Kis négyzetecskék:
      </text>
      <text x={380} y={193} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        3² = 9 db
      </text>
      <text x={380} y={214} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        4² = 16 db
      </text>
      <line x1={330} y1={226} x2={430} y2={226} stroke={GRID} strokeWidth={1.2} />
      <text x={380} y={248} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        {hideResult ? '9 + 16 = ?' : '9 + 16 = 25 db'}
      </text>
      <text x={380} y={272} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {hideResult ? '3² + 4² = ?²' : '3² + 4² = 5²'}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Téglalap átlója (belső derékszögű háromszög kiemeléssel)
// ─────────────────────────────────────────────────────────────

export function RectangleDiagonalFigure({
  title = 'Téglalap átlója és a belső derékszögű háromszög',
  ariaLabel,
  sideA = 'a',
  sideB = 'b',
  diagD = 'd',
  footer = 'Az átló két derékszögű háromszögre osztja a téglalapot: d² = a² + b²',
  maxWidth = 420,
}: {
  title?: string;
  ariaLabel?: string;
  sideA?: string;
  sideB?: string;
  diagD?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = footer ? 245 : 222;
  const x0 = 86;
  const y0 = 56;
  const rw = 248;
  const rh = 132;
  const Ax = x0;
  const Ay = y0 + rh;
  const Bx = x0 + rw;
  const By = y0 + rh;
  const Cx = x0 + rw;
  const Cy = y0;
  const Dx = x0;
  const Dy = y0;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />

      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Felső háromszög halvány, alsó ABC kiemelve */}
      <polygon points={`${Ax},${Ay} ${Cx},${Cy} ${Dx},${Dy}`} fill="#f8fafc" />
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_INDIGO} fillOpacity={0.75} />

      {/* Téglalap körvonala */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`} fill="none" stroke={SLATE} strokeWidth={2.2} />

      {/* Kiemelt oldalak és átló */}
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={INDIGO} strokeWidth={3} />
      <line x1={Bx} y1={By} x2={Cx} y2={Cy} stroke={EMERALD} strokeWidth={3} />
      <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke={ROSE} strokeWidth={3} strokeDasharray="none" />

      {/* Derékszögek: B-nél kiemelve, D-nél halványabb */}
      <RightAngleMark vx={Bx} vy={By} ux={-1} uy={0} wx={0} wy={-1} r={16} color={SLATE} />
      <RightAngleMark vx={Dx} vy={Dy} ux={1} uy={0} wx={0} wy={1} r={12} color={MUTED} />

      {/* Csúcsok */}
      {[
        { x: Ax, y: Ay, label: 'A', dx: -12, dy: 12 },
        { x: Bx, y: By, label: 'B', dx: 12, dy: 12 },
        { x: Cx, y: Cy, label: 'C', dx: 12, dy: -6 },
        { x: Dx, y: Dy, label: 'D', dx: -12, dy: -6 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r={3.2} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {/* Oldalhossz-feliratok */}
      <text x={(Ax + Bx) / 2} y={By + 20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {sideA}
      </text>
      <text x={Bx + 14} y={(By + Cy) / 2 + 4} textAnchor="start" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        {sideB}
      </text>
      <text x={(Ax + Cx) / 2 - 10} y={(Ay + Cy) / 2 - 10} textAnchor="end" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {diagD}
      </text>

      {footer && (
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Rombusz átlói és félátlók
// ─────────────────────────────────────────────────────────────

export function RhombusDiagonalsFigure({
  title = 'Rombusz átlói: merőlegesen felezik egymást',
  ariaLabel,
  sideLabel = 'a',
  halfELabel = 'e / 2',
  halfFLabel = 'f / 2',
  diagNote = 'AC = e,  BD = f',
  footer = 'A két félátló és az oldal derékszögű háromszöget alkot: (e/2)² + (f/2)² = a²',
  maxWidth = 430,
}: {
  title?: string;
  ariaLabel?: string;
  sideLabel?: string;
  halfELabel?: string;
  halfFLabel?: string;
  diagNote?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = footer ? 266 : 242;
  const Mx = 215;
  const My = 136;
  const rx = 130; // e/2
  const ry = 76; // f/2
  const Ax = Mx - rx;
  const Ay = My;
  const Bx = Mx;
  const By = My + ry;
  const Cx = Mx + rx;
  const Cy = My;
  const Dx = Mx;
  const Dy = My - ry;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />

      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Rombusz */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />

      {/* Kiemelt CMD derékszögű háromszög */}
      <polygon points={`${Mx},${My} ${Cx},${Cy} ${Dx},${Dy}`} fill={SOFT_PURPLE} fillOpacity={0.85} />

      {/* Átlók */}
      <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke={INDIGO} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={Dx} y1={Dy} x2={Bx} y2={By} stroke={EMERALD} strokeWidth={2} strokeDasharray="5 4" />

      {/* Kiemelt félátlók és oldal */}
      <line x1={Mx} y1={My} x2={Cx} y2={Cy} stroke={INDIGO} strokeWidth={3} />
      <line x1={Mx} y1={My} x2={Dx} y2={Dy} stroke={EMERALD} strokeWidth={3} />
      <line x1={Dx} y1={Dy} x2={Cx} y2={Cy} stroke={ROSE} strokeWidth={3.2} />

      {/* Egyenlő oldalak jelölése */}
      <TickMark x1={Ax} y1={Ay} x2={Dx} y2={Dy} color={SLATE} />
      <TickMark x1={Ax} y1={Ay} x2={Bx} y2={By} color={SLATE} />
      <TickMark x1={Bx} y1={By} x2={Cx} y2={Cy} color={SLATE} />

      {/* Magyar derékszög-jelölés a metszéspontban */}
      <RightAngleMark vx={Mx} vy={My} ux={1} uy={0} wx={0} wy={-1} r={15} color={SLATE} />

      {/* Csúcsok */}
      {[
        { x: Ax, y: Ay, label: 'A', dx: -14, dy: 4 },
        { x: Bx, y: By, label: 'B', dx: 0, dy: 16 },
        { x: Cx, y: Cy, label: 'C', dx: 14, dy: 4 },
        { x: Dx, y: Dy, label: 'D', dx: 0, dy: -10 },
        { x: Mx, y: My, label: 'M', dx: -12, dy: 14 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r={3} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {/* Félátlók és oldal feliratai */}
      <text x={(Mx + Cx) / 2} y={My + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {halfELabel}
      </text>
      <text x={Mx - 10} y={(My + Dy) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={EMERALD}>
        {halfFLabel}
      </text>
      <text x={(Dx + Cx) / 2 + 12} y={(Dy + Cy) / 2 - 6} textAnchor="start" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {sideLabel}
      </text>

      {diagNote && (
        <text x={44} y={54} fontSize={11} fontWeight={700} fill={PURPLE}>
          {diagNote}
        </text>
      )}

      {footer && (
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Egyenlő szárú háromszög / egyenlő szárú trapéz magasságszakasszal
// ─────────────────────────────────────────────────────────────

export function IsoscelesHeightFigure({
  variant = 'triangle',
  title,
  ariaLabel,
  legLabel = 'b',
  baseLabel = 'a',
  topBaseLabel = 'c',
  heightLabel = 'm',
  halfBaseLabel,
  footer,
  maxWidth = 430,
}: {
  variant?: 'triangle' | 'trapezoid';
  title?: string;
  ariaLabel?: string;
  legLabel?: string;
  baseLabel?: string;
  topBaseLabel?: string;
  heightLabel?: string;
  halfBaseLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const resolvedTitle =
    title ??
    (variant === 'triangle'
      ? 'Egyenlő szárú háromszög bontása merőlegessel'
      : 'Egyenlő szárú trapéz bontása két merőleges szakasszal');
  const resolvedFooter =
    footer ??
    (variant === 'triangle'
      ? 'A magasságszakasz két egyforma derékszögű háromszögre osztja: m² + (a/2)² = b²'
      : 'A levágott két egyforma derékszögű háromszög alsó befogója (a − c) / 2');
  const H = resolvedFooter ? 260 : 236;

  if (variant === 'triangle') {
    const Ax = 92;
    const Ay = 192;
    const Bx = 338;
    const By = 192;
    const Cx = 215;
    const Cy = 58;
    const Tx = 215;
    const Ty = 192;
    const subLabel = halfBaseLabel ?? 'a / 2';

    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? resolvedTitle} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
        <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {resolvedTitle}
        </text>

        {/* Bal és jobb fél */}
        <polygon points={`${Ax},${Ay} ${Tx},${Ty} ${Cx},${Cy}`} fill="#f8fafc" />
        <polygon points={`${Tx},${Ty} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_EMERALD} fillOpacity={0.85} />

        {/* Külső oldal */}
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill="none" stroke={SLATE} strokeWidth={2.2} />
        {/* Kiemelt derékszögű háromszög oldalai */}
        <line x1={Cx} y1={Cy} x2={Tx} y2={Ty} stroke={INDIGO} strokeWidth={2.8} strokeDasharray="6 4" />
        <line x1={Tx} y1={Ty} x2={Bx} y2={By} stroke={EMERALD} strokeWidth={3} />
        <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3} />

        {/* Egyenlő szárak és felezett alap jelölése */}
        <TickMark x1={Ax} y1={Ay} x2={Cx} y2={Cy} count={1} color={SLATE} />
        <TickMark x1={Bx} y1={By} x2={Cx} y2={Cy} count={1} color={ROSE} />
        <TickMark x1={Ax} y1={Ay} x2={Tx} y2={Ty} count={2} color={SLATE} />
        <TickMark x1={Tx} y1={Ty} x2={Bx} y2={By} count={2} color={EMERALD} />

        <RightAngleMark vx={Tx} vy={Ty} ux={0} uy={-1} wx={1} wy={0} r={14} color={SLATE} />

        {[
          { x: Ax, y: Ay, label: 'A', dx: -12, dy: 12 },
          { x: Bx, y: By, label: 'B', dx: 12, dy: 12 },
          { x: Cx, y: Cy, label: 'C', dx: 0, dy: -10 },
          { x: Tx, y: Ty, label: 'T', dx: -12, dy: 14 },
        ].map((v) => (
          <g key={v.label}>
            <circle cx={v.x} cy={v.y} r={3} fill={SLATE} />
            <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
              {v.label}
            </text>
          </g>
        ))}

        <text x={(Ax + Cx) / 2 - 12} y={(Ay + Cy) / 2 - 4} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>
          {legLabel}
        </text>
        <text x={(Bx + Cx) / 2 + 12} y={(By + Cy) / 2 - 4} textAnchor="start" fontSize={12.5} fontWeight={800} fill={ROSE}>
          {legLabel}
        </text>
        <text x={Tx - 10} y={(Cy + Ty) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={800} fill={INDIGO}>
          {heightLabel}
        </text>
        <text x={(Tx + Bx) / 2} y={Ty + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
          {subLabel}
        </text>
        <text x={W / 2} y={Ty + 34} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
          AB = {baseLabel}
        </text>

        {resolvedFooter && (
          <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
            {resolvedFooter}
          </text>
        )}
      </svg>
    );
  }

  // variant === 'trapezoid'
  const Ax = 74;
  const Ay = 190;
  const Bx = 356;
  const By = 190;
  const Dx = 144;
  const Dy = 72;
  const Cx = 286;
  const Cy = 72;
  const T1x = Dx;
  const T1y = Ay;
  const T2x = Cx;
  const T2y = Ay;
  const subLabel = halfBaseLabel ?? '(a − c) / 2';

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? resolvedTitle} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {resolvedTitle}
      </text>

      {/* Középső téglalap és két szélső derékszögű háromszög */}
      <polygon points={`${T1x},${T1y} ${T2x},${T2y} ${Cx},${Cy} ${Dx},${Dy}`} fill="#f8fafc" />
      <polygon points={`${Ax},${Ay} ${T1x},${T1y} ${Dx},${Dy}`} fill={SOFT_AMBER} fillOpacity={0.65} />
      <polygon points={`${T2x},${T2y} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_EMERALD} fillOpacity={0.85} />

      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`} fill="none" stroke={SLATE} strokeWidth={2.2} />

      {/* Merőleges szakaszok */}
      <line x1={Dx} y1={Dy} x2={T1x} y2={T1y} stroke={MUTED} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={Cx} y1={Cy} x2={T2x} y2={T2y} stroke={INDIGO} strokeWidth={2.8} strokeDasharray="5 4" />

      {/* Kiemelt jobb oldali derékszögű háromszög befogó + átfogó */}
      <line x1={T2x} y1={T2y} x2={Bx} y2={By} stroke={EMERALD} strokeWidth={3} />
      <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3} />

      <TickMark x1={Ax} y1={Ay} x2={Dx} y2={Dy} count={1} color={SLATE} />
      <TickMark x1={Bx} y1={By} x2={Cx} y2={Cy} count={1} color={ROSE} />

      <RightAngleMark vx={T1x} vy={T1y} ux={0} uy={-1} wx={1} wy={0} r={12} color={MUTED} />
      <RightAngleMark vx={T2x} vy={T2y} ux={0} uy={-1} wx={1} wy={0} r={14} color={SLATE} />

      {[
        { x: Ax, y: Ay, label: 'A', dx: -12, dy: 12 },
        { x: Bx, y: By, label: 'B', dx: 12, dy: 12 },
        { x: Cx, y: Cy, label: 'C', dx: 12, dy: -8 },
        { x: Dx, y: Dy, label: 'D', dx: -12, dy: -8 },
        { x: T1x, y: T1y, label: 'T₁', dx: 0, dy: 15 },
        { x: T2x, y: T2y, label: 'T₂', dx: -8, dy: 15 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r={3} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      <text x={(Dx + Cx) / 2} y={Dy - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {topBaseLabel}
      </text>
      <text x={(T1x + T2x) / 2} y={Ay + 16} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        {topBaseLabel}
      </text>
      <text x={(T2x + Bx) / 2 + 6} y={By + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {subLabel}
      </text>
      <text x={T2x - 9} y={(Cy + T2y) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        {heightLabel}
      </text>
      <text x={(Cx + Bx) / 2 + 12} y={(Cy + By) / 2 - 4} textAnchor="start" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {legLabel}
      </text>
      <text x={W / 2} y={Ay + 33} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        AB = {baseLabel}
      </text>

      {resolvedFooter && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
          {resolvedFooter}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Szöveges feladat vázlat: Falnak támasztott létra
// ─────────────────────────────────────────────────────────────

export function LadderWallFigure({
  title = 'Falnak támasztott létra (derékszögű háromszög)',
  ariaLabel,
  ladderLabel = 'létra',
  groundLabel = 'távolság a faltól',
  wallLabel = 'magasság a falon',
  footer,
  maxWidth = 400,
}: {
  title?: string;
  ariaLabel?: string;
  ladderLabel?: string;
  groundLabel?: string;
  wallLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 400;
  const H = footer ? 248 : 226;
  const Cx = 112;
  const Cy = 186;
  const Ax = 112;
  const Ay = 58;
  const Bx = 278;
  const By = 186;

  // Létra fokok kiszámítása
  const rungs = [0.2, 0.4, 0.6, 0.8];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Fal és talaj háttér */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_INDIGO} fillOpacity={0.55} />

      {/* Fal (függőleges) és talaj (vízszintes) */}
      <line x1={Cx} y1={Cy + 2} x2={Cx} y2={Ay - 14} stroke={SLATE} strokeWidth={4} strokeLinecap="round" />
      <line x1={Cx - 16} y1={Cy} x2={Bx + 28} y2={Cy} stroke={SLATE} strokeWidth={3} strokeLinecap="round" />

      {/* Kiemelt befogók */}
      <line x1={Cx} y1={Cy} x2={Ax} y2={Ay} stroke={INDIGO} strokeWidth={3} />
      <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={EMERALD} strokeWidth={3} />

      {/* Létra (átfogó) */}
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3.5} strokeLinecap="round" />
      {rungs.map((t) => {
        const px = Ax + t * (Bx - Ax);
        const py = Ay + t * (By - Ay);
        return (
          <line
            key={t}
            x1={(px - 4).toFixed(1)}
            y1={(py - 5).toFixed(1)}
            x2={(px + 4).toFixed(1)}
            y2={(py + 5).toFixed(1)}
            stroke={ROSE}
            strokeWidth={2}
            strokeLinecap="round"
          />
        );
      })}

      {/* Magyar derékszög-jelölés */}
      <RightAngleMark vx={Cx} vy={Cy} ux={0} uy={-1} wx={1} wy={0} r={16} color={SLATE} />

      {/* Feliratok */}
      <text x={Cx - 12} y={(Ay + Cy) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
        {wallLabel}
      </text>
      <text x={(Cx + Bx) / 2} y={Cy + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        {groundLabel}
      </text>
      <text x={(Ax + Bx) / 2 + 16} y={(Ay + By) / 2 - 8} textAnchor="start" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {ladderLabel}
      </text>

      {footer && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. A Pitagorasz-tétel megfordítása: hegyes-, derék- és tompaszögű összehasonlítás
// ─────────────────────────────────────────────────────────────

export function TriangleTypeCompareFigure({
  title = 'A háromszög típusa az oldalhosszak négyzetei alapján (c a leghosszabb)',
  ariaLabel,
  footer = 'Mindig a leghosszabb (c) oldal négyzetét hasonlítsd a két rövidebb négyzetösszegéhez!',
  maxWidth = 540,
}: {
  title?: string;
  ariaLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 540;
  const H = 228;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* 1. Hegyesszögű (5, 6, 7) */}
      <g>
        <rect x={14} y={36} width={162} height={158} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1} />
        <text x={95} y={53} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>
          Hegyesszögű
        </text>
        <polygon points="44,142 146,142 84,74" fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={2} />
        <text x={54} y={106} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>5</text>
        <text x={122} y={106} textAnchor="start" fontSize={11} fontWeight={700} fill={SLATE}>6</text>
        <text x={95} y={156} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>c = 7</text>
        <text x={95} y={175} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
          a² + b² &gt; c²
        </text>
        <text x={95} y={189} textAnchor="middle" fontSize={10} fill={MUTED}>
          25 + 36 = 61 &gt; 49
        </text>
      </g>

      {/* 2. Derékszögű (6, 8, 10) */}
      <g>
        <rect x={189} y={36} width={162} height={158} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1} />
        <text x={270} y={53} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={INDIGO}>
          Derékszögű
        </text>
        <polygon points="222,142 324,142 222,74" fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={2} />
        <RightAngleMark vx={222} vy={142} ux={1} uy={0} wx={0} wy={-1} r={13} color={INDIGO} />
        <text x={214} y={111} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>6</text>
        <text x={273} y={156} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>8</text>
        <text x={284} y={102} textAnchor="start" fontSize={11.5} fontWeight={800} fill={ROSE}>c = 10</text>
        <text x={270} y={175} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
          a² + b² = c²
        </text>
        <text x={270} y={189} textAnchor="middle" fontSize={10} fill={MUTED}>
          36 + 64 = 100 = 100
        </text>
      </g>

      {/* 3. Tompaszögű (5, 6, 9) */}
      <g>
        <rect x={364} y={36} width={162} height={158} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1} />
        <text x={445} y={53} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
          Tompaszögű
        </text>
        <polygon points="384,142 508,142 414,88" fill={SOFT_ROSE} stroke={ROSE} strokeWidth={2} />
        <text x={392} y={110} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>5</text>
        <text x={468} y={108} textAnchor="start" fontSize={11} fontWeight={700} fill={SLATE}>6</text>
        <text x={446} y={156} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>c = 9</text>
        <text x={445} y={175} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
          a² + b² &lt; c²
        </text>
        <text x={445} y={189} textAnchor="middle" fontSize={10} fill={MUTED}>
          25 + 36 = 61 &lt; 81
        </text>
      </g>

      {footer && (
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Derékszögű trapéz bontása téglalapra és derékszögű háromszögre
// ─────────────────────────────────────────────────────────────

export function RightTrapezoidFigure({
  title = 'Derékszögű trapéz bontása merőleges szakasszal',
  ariaLabel,
  baseLabel = 'a',
  topBaseLabel = 'c',
  heightLabel = 'm',
  legLabel = 'b',
  diffLabel = 'a − c',
  footer = 'A jobb oldali derékszögű háromszög befogói m és (a − c), átfogója a ferde b szár',
  maxWidth = 430,
}: {
  title?: string;
  ariaLabel?: string;
  baseLabel?: string;
  topBaseLabel?: string;
  heightLabel?: string;
  legLabel?: string;
  diffLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = footer ? 256 : 234;
  const Ax = 84;
  const Ay = 188;
  const Bx = 344;
  const By = 188;
  const Dx = 84;
  const Dy = 72;
  const Cx = 236;
  const Cy = 72;
  const Tx = Cx;
  const Ty = Ay;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal téglalap + jobb derékszögű háromszög */}
      <polygon points={`${Ax},${Ay} ${Tx},${Ty} ${Cx},${Cy} ${Dx},${Dy}`} fill="#f8fafc" />
      <polygon points={`${Tx},${Ty} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_EMERALD} fillOpacity={0.85} />
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`} fill="none" stroke={SLATE} strokeWidth={2.2} />

      {/* CT magasságszakasz + kiemelt befogó és átfogó */}
      <line x1={Cx} y1={Cy} x2={Tx} y2={Ty} stroke={INDIGO} strokeWidth={2.8} strokeDasharray="6 4" />
      <line x1={Tx} y1={Ty} x2={Bx} y2={By} stroke={EMERALD} strokeWidth={3} />
      <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3} />

      {/* Magyar derékszög-jelölések */}
      <RightAngleMark vx={Ax} vy={Ay} ux={1} uy={0} wx={0} wy={-1} r={13} color={MUTED} />
      <RightAngleMark vx={Dx} vy={Dy} ux={1} uy={0} wx={0} wy={1} r={13} color={MUTED} />
      <RightAngleMark vx={Tx} vy={Ty} ux={1} uy={0} wx={0} wy={-1} r={14} color={SLATE} />

      {[
        { x: Ax, y: Ay, label: 'A', dx: -12, dy: 12 },
        { x: Bx, y: By, label: 'B', dx: 12, dy: 12 },
        { x: Cx, y: Cy, label: 'C', dx: 10, dy: -8 },
        { x: Dx, y: Dy, label: 'D', dx: -12, dy: -8 },
        { x: Tx, y: Ty, label: 'T', dx: -10, dy: 15 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r={3} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      <text x={(Dx + Cx) / 2} y={Dy - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {topBaseLabel}
      </text>
      <text x={Ax - 12} y={(Ay + Dy) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>
        {heightLabel}
      </text>
      <text x={Tx - 10} y={(Cy + Ty) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        {heightLabel}
      </text>
      <text x={(Ax + Tx) / 2} y={Ay + 16} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        {topBaseLabel}
      </text>
      <text x={(Tx + Bx) / 2} y={By + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        {diffLabel}
      </text>
      <text x={(Cx + Bx) / 2 + 12} y={(Cy + By) / 2 - 4} textAnchor="start" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {legLabel}
      </text>
      <text x={(Ax + Bx) / 2} y={Ay + 33} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        AB = {baseLabel}
      </text>

      {footer && (
        <text x={W / 2} y={H - 11} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Alkalmazás körben: húr hossza és érintőszakasz
// ─────────────────────────────────────────────────────────────

export function CircleChordTangentFigure({
  variant = 'chord',
  title,
  ariaLabel,
  radiusLabel = 'r',
  distLabel = 'd',
  halfChordLabel = 'h / 2',
  tangentLabel = 't',
  footer,
  maxWidth = 420,
}: {
  variant?: 'chord' | 'tangent';
  title?: string;
  ariaLabel?: string;
  radiusLabel?: string;
  distLabel?: string;
  halfChordLabel?: string;
  tangentLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const resolvedTitle =
    title ?? (variant === 'chord' ? 'Kör húrjának hossza és távolsága a középponttól' : 'Körhöz húzott érintőszakasz (OT ⊥ PT)');
  const resolvedFooter =
    footer ??
    (variant === 'chord'
      ? 'A középpontból bocsátott merőleges felezi a húrt: d² + (h/2)² = r²'
      : 'Az érintési pontba húzott sugár merőleges az érintőre: r² + t² = OP²');
  const H = 264;

  if (variant === 'chord') {
    const Ox = 210;
    const Oy = 132;
    const R = 82;
    const dPx = 46;
    const Ty = Oy + dPx;
    const halfW = Math.sqrt(R * R - dPx * dPx);
    const Ax = Ox - halfW;
    const Bx = Ox + halfW;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? resolvedTitle} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
        <text x={W / 2} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          {resolvedTitle}
        </text>

        <circle cx={Ox} cy={Oy} r={R} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
        <polygon points={`${Ox},${Oy} ${Ox},${Ty} ${Bx},${Ty}`} fill={SOFT_PURPLE} fillOpacity={0.85} />

        {/* Húr AB, merőleges OT, sugár OB */}
        <line x1={Ax} y1={Ty} x2={Bx} y2={Ty} stroke={SLATE} strokeWidth={2.2} />
        <line x1={Ox} y1={Ty} x2={Bx} y2={Ty} stroke={EMERALD} strokeWidth={3} />
        <line x1={Ox} y1={Oy} x2={Ox} y2={Ty} stroke={INDIGO} strokeWidth={2.8} strokeDasharray="5 4" />
        <line x1={Ox} y1={Oy} x2={Bx} y2={Ty} stroke={ROSE} strokeWidth={3} />

        <TickMark x1={Ax} y1={Ty} x2={Ox} y2={Ty} count={1} color={SLATE} />
        <TickMark x1={Ox} y1={Ty} x2={Bx} y2={Ty} count={1} color={EMERALD} />
        <RightAngleMark vx={Ox} vy={Ty} ux={1} uy={0} wx={0} wy={-1} r={13} color={SLATE} />

        {[
          { x: Ox, y: Oy, label: 'O', dx: -10, dy: -8 },
          { x: Ox, y: Ty, label: 'T', dx: -10, dy: 15 },
          { x: Ax, y: Ty, label: 'A', dx: -12, dy: 13 },
          { x: Bx, y: Ty, label: 'B', dx: 12, dy: 13 },
        ].map((v) => (
          <g key={v.label}>
            <circle cx={v.x} cy={v.y} r={3} fill={SLATE} />
            <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
              {v.label}
            </text>
          </g>
        ))}

        <text x={Ox - 10} y={(Oy + Ty) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={800} fill={INDIGO}>
          {distLabel}
        </text>
        <text x={(Ox + Bx) / 2} y={Ty + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
          {halfChordLabel}
        </text>
        <text x={(Ox + Bx) / 2 + 12} y={(Oy + Ty) / 2 - 4} textAnchor="start" fontSize={12.5} fontWeight={800} fill={ROSE}>
          {radiusLabel}
        </text>

        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
          {resolvedFooter}
        </text>
      </svg>
    );
  }

  // variant === 'tangent'
  const Ox = 148;
  const Oy = 138;
  const R = 68;
  const Px = 342;
  const Py = 138;
  const distOP = Px - Ox; // 194
  const cosA = R / distOP;
  const sinA = Math.sqrt(1 - cosA * cosA);
  const Tx = Ox + R * cosA;
  const Ty = Oy - R * sinA;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? resolvedTitle} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {resolvedTitle}
      </text>

      <circle cx={Ox} cy={Oy} r={R} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <polygon points={`${Ox},${Oy} ${Tx},${Ty} ${Px},${Py}`} fill={SOFT_INDIGO} fillOpacity={0.8} />

      <line x1={Ox} y1={Oy} x2={Tx} y2={Ty} stroke={INDIGO} strokeWidth={3} />
      <line x1={Tx} y1={Ty} x2={Px} y2={Py} stroke={EMERALD} strokeWidth={3} />
      <line x1={Ox} y1={Oy} x2={Px} y2={Py} stroke={ROSE} strokeWidth={3} />

      <RightAngleMark vx={Tx} vy={Ty} ux={Ox - Tx} uy={Oy - Ty} wx={Px - Tx} wy={Py - Ty} r={14} color={SLATE} />

      {[
        { x: Ox, y: Oy, label: 'O', dx: -12, dy: 14 },
        { x: Tx, y: Ty, label: 'T', dx: -2, dy: -11 },
        { x: Px, y: Py, label: 'P', dx: 13, dy: 4 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r={3.2} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      <text x={(Ox + Tx) / 2 - 10} y={(Oy + Ty) / 2 - 2} textAnchor="end" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        {radiusLabel}
      </text>
      <text x={(Tx + Px) / 2 + 8} y={(Ty + Py) / 2 - 8} textAnchor="start" fontSize={12.5} fontWeight={800} fill={EMERALD}>
        {tangentLabel}
      </text>
      <text x={(Ox + Px) / 2} y={Oy + 18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {distLabel}
      </text>

      <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
        {resolvedFooter}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 10. Ferde szakasz hossza négyzethálón
// ─────────────────────────────────────────────────────────────

export function GridSegmentPythagorasFigure({
  title = 'Ferde szakasz hossza négyzethálón (rács-Pitagorasz)',
  ariaLabel,
  dx = 4,
  dy = 3,
  segLabel = 'AB = 5 egység',
  footer = 'Számold le a vízszintes (Δx) és függőleges (Δy) lépéseket: AB = √(Δx² + Δy²)',
  maxWidth = 420,
}: {
  title?: string;
  ariaLabel?: string;
  dx?: number;
  dy?: number;
  segLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 250;
  const cols = Math.max(7, dx + 2);
  const rows = Math.max(5, dy + 2);
  const cell = 30;
  const gridW = cols * cell;
  const gridH = rows * cell;
  const ox = (W - gridW) / 2;
  const oy = 42;

  const Ax = ox + cell;
  const Ay = oy + (rows - 1) * cell;
  const Bx = Ax + dx * cell;
  const By = Ay - dy * cell;
  const Cx = Bx;
  const Cy = Ay;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Négyzetháló */}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`v-${i}`} x1={ox + i * cell} y1={oy} x2={ox + i * cell} y2={oy + gridH} stroke={GRID} strokeWidth={1} />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line key={`h-${j}`} x1={ox} y1={oy + j * cell} x2={ox + gridW} y2={oy + j * cell} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Derékszögű segédháromszög */}
      <polygon points={`${Ax},${Ay} ${Cx},${Cy} ${Bx},${By}`} fill={SOFT_INDIGO} fillOpacity={0.7} />
      <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke={EMERALD} strokeWidth={2.6} strokeDasharray="5 4" />
      <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={INDIGO} strokeWidth={2.6} strokeDasharray="5 4" />
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3.2} strokeLinecap="round" />

      <RightAngleMark vx={Cx} vy={Cy} ux={-1} uy={0} wx={0} wy={-1} r={13} color={SLATE} />

      <circle cx={Ax} cy={Ay} r={4} fill={SLATE} />
      <circle cx={Bx} cy={By} r={4} fill={SLATE} />
      <text x={Ax - 11} y={Ay + 14} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>A</text>
      <text x={Bx + 12} y={By - 6} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>B</text>

      <text x={(Ax + Cx) / 2} y={Cy + 17} textAnchor="middle" fontSize={12} fontWeight={800} fill={EMERALD}>
        {dx} egység
      </text>
      <text x={Cx + 10} y={(Cy + By) / 2 + 4} textAnchor="start" fontSize={12} fontWeight={800} fill={INDIGO}>
        {dy} egység
      </text>
      <text x={(Ax + Bx) / 2 - 12} y={(Ay + By) / 2 - 10} textAnchor="end" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {segLabel}
      </text>

      {footer && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 11. Szöveges feladat vázlat: Szélben eltört fa
// ─────────────────────────────────────────────────────────────

export function BrokenTreeFigure({
  title = 'Szélben eltört fa (két darab összege = teljes magasság)',
  ariaLabel,
  standingLabel = 'x',
  fallenLabel = '16 − x',
  groundLabel = '8 m',
  footer = 'A törzs álló része (x) és a letört csúcs (H − x) együtt adja ki a fa eredeti H magasságát!',
  maxWidth = 420,
}: {
  title?: string;
  ariaLabel?: string;
  standingLabel?: string;
  fallenLabel?: string;
  groundLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 248;
  const Cx = 118;
  const Cy = 186;
  const Ax = 118;
  const Ay = 92;
  const Bx = 298;
  const By = 186;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Eredeti magasság jelzése szaggatottal */}
      <line x1={Cx} y1={Ay} x2={Cx} y2={42} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 4" />

      {/* Derékszögű háromszög */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_EMERALD} fillOpacity={0.65} />
      <line x1={Cx - 24} y1={Cy} x2={Bx + 34} y2={Cy} stroke={SLATE} strokeWidth={2.5} strokeLinecap="round" />

      {/* Álló törzs (befogó), talaj (befogó), letört rész (átfogó) */}
      <line x1={Cx} y1={Cy} x2={Ax} y2={Ay} stroke={INDIGO} strokeWidth={4} strokeLinecap="round" />
      <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={EMERALD} strokeWidth={3} />
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={ROSE} strokeWidth={3.5} strokeLinecap="round" />

      <RightAngleMark vx={Cx} vy={Cy} ux={0} uy={-1} wx={1} wy={0} r={15} color={SLATE} />
      <circle cx={Ax} cy={Ay} r={3.5} fill={ROSE} />
      <circle cx={Bx} cy={By} r={3.5} fill={SLATE} />

      <text x={Cx - 12} y={(Ay + Cy) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        {standingLabel}
      </text>
      <text x={(Cx + Bx) / 2} y={Cy + 20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
        {groundLabel}
      </text>
      <text x={(Ax + Bx) / 2 + 12} y={(Ay + By) / 2 - 10} textAnchor="start" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {fallenLabel}
      </text>

      {footer && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 12. Két összekapcsolt derékszögű háromszög (közös AC oldal)
// ─────────────────────────────────────────────────────────────

export function DoubleRightTriangleFigure({
  title = 'Láncolt derékszögű háromszögek (közös AC oldal)',
  ariaLabel,
  abLabel = '6 cm',
  bcLabel = '8 cm',
  cdLabel = '24 cm',
  adLabel = 'AD = ?',
  footer = '1. lépés: AC az ABC átfogója  →  2. lépés: AC már az ACD befogója!',
  maxWidth = 430,
}: {
  title?: string;
  ariaLabel?: string;
  abLabel?: string;
  bcLabel?: string;
  cdLabel?: string;
  adLabel?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 256;
  const Bx = 92;
  const By = 192;
  const Ax = 92;
  const Ay = 112;
  const Cx = 204;
  const Cy = 192;
  // AC vektor = (112, 80); merőleges felfelé-jobbra: (80, -112)
  const Dx = 296;
  const Dy = 64;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? title} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <text x={W / 2} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={SOFT_INDIGO} stroke={SLATE} strokeWidth={2} />
      <polygon points={`${Ax},${Ay} ${Cx},${Cy} ${Dx},${Dy}`} fill={SOFT_PURPLE} stroke={SLATE} strokeWidth={2} />

      <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke={PURPLE} strokeWidth={2.8} />
      <line x1={Cx} y1={Cy} x2={Dx} y2={Dy} stroke={EMERALD} strokeWidth={2.8} />
      <line x1={Ax} y1={Ay} x2={Dx} y2={Dy} stroke={ROSE} strokeWidth={3} />

      <RightAngleMark vx={Bx} vy={By} ux={1} uy={0} wx={0} wy={-1} r={14} color={INDIGO} />
      <RightAngleMark vx={Cx} vy={Cy} ux={Ax - Cx} uy={Ay - Cy} wx={Dx - Cx} wy={Dy - Cy} r={14} color={PURPLE} />

      {[
        { x: Ax, y: Ay, label: 'A', dx: -14, dy: -4 },
        { x: Bx, y: By, label: 'B', dx: -14, dy: 12 },
        { x: Cx, y: Cy, label: 'C', dx: 12, dy: 12 },
        { x: Dx, y: Dy, label: 'D', dx: 12, dy: -6 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r={3.2} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      <text x={Bx - 12} y={(Ay + By) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
        {abLabel}
      </text>
      <text x={(Bx + Cx) / 2} y={By + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {bcLabel}
      </text>
      <text x={(Cx + Dx) / 2 + 12} y={(Cy + Dy) / 2 + 8} textAnchor="start" fontSize={12} fontWeight={700} fill={EMERALD}>
        {cdLabel}
      </text>
      <text x={(Ax + Dx) / 2 - 4} y={(Ay + Dy) / 2 - 12} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {adLabel}
      </text>

      {footer && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}
