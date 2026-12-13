/** 12.5 Addíciós tételek (emelt szint) – egyedi SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** Nyílhegy (x1, y1) -> (x2, y2) szakaszhoz, a hegy (x2, y2)-nél áll. */
function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 7;
  const hy = y2 - uy * 7;
  const px = -uy * 3.8;
  const py = ux * 3.8;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/**
 * Magyar derékszög-jelölés (negyedkörív + benne középponti pont) tetszőleges irányú két merőleges szár között.
 * (vx, vy): csúcs; (ux1, uy1) és (ux2, uy2): a két szár egységvektora a csúcstól kifelé.
 */
function hungarianRightAngle(
  vx: number,
  vy: number,
  ux1: number,
  uy1: number,
  ux2: number,
  uy2: number,
  r = 14,
  color = SLATE,
) {
  const ax = vx + ux1 * r;
  const ay = vy + uy1 * r;
  const bx = vx + ux2 * r;
  const by = vy + uy2 * r;
  // Keresztszorzat dönti el a sweep-flag-et SVG (y lefelé) koordinátarendszerben
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross > 0 ? 1 : 0;
  // A szögfelező mentén a pont helye
  const mx = ux1 + ux2;
  const my = uy1 + uy2;
  const mlen = Math.hypot(mx, my) || 1;
  const dotX = vx + (mx / mlen) * (r * 0.56);
  const dotY = vy + (my / mlen) * (r * 0.56);

  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.35}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív SVG koordinátarendszerben (fokok matematikai irányban, 0° jobbra, óramutatóval ellentétesen nő). */
function mathAngleArc(cx: number, cy: number, r: number, startDeg: number, endDeg: number, color: string, fill?: string) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const sx = cx + r * Math.cos(rad(startDeg));
  const sy = cy - r * Math.sin(rad(startDeg));
  const ex = cx + r * Math.cos(rad(endDeg));
  const ey = cy - r * Math.sin(rad(endDeg));
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg > startDeg ? 0 : 1;
  return (
    <g>
      {fill && (
        <path
          d={`M ${cx} ${cy} L ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${largeArc} ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)} Z`}
          fill={fill}
          opacity={0.45}
        />
      )}
      <path
        d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${largeArc} ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.7}
      />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 1. Addíciós tételek geometriai bizonyítása téglalapba írt háromszöggel
// ─────────────────────────────────────────────────────────────────────

export function AdditionProofRectangleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Téglalapba írt 1 átfogójú derékszögű háromszög: alpha = 28°, beta = 25°
  const aDeg = 28;
  const bDeg = 25;
  const a = (aDeg * Math.PI) / 180;
  const b = (bDeg * Math.PI) / 180;
  const scale = 215;

  // Bal alsó sarok A
  const Ax = 115;
  const Ay = 236;

  // E: (cos b * cos a, 0) -> téglalap alja jobb alsó sarok B
  const cosB = Math.cos(b);
  const sinB = Math.sin(b);
  const cosA = Math.cos(a);
  const sinA = Math.sin(a);

  const Bx = Ax + scale * cosB * cosA;
  const By = Ay;

  // P: a belső derékszögű háromszög derékszögű csúcsa a jobb oldali élen
  const Px = Bx;
  const Py = Ay - scale * cosB * sinA;

  // Q: a felső oldalon az 1 átfogójú szakasz végpontja (szög alpha + beta)
  const Qx = Ax + scale * Math.cos(a + b);
  const Qy = Ay - scale * Math.sin(a + b);

  // C: jobb felső sarok, D: bal felső sarok
  const Cx = Bx;
  const Cy = Qy;
  const Dx = Ax;
  const Dy = Qy;

  // Egységvektorok a P derékszöghöz: PA irány és PQ irány
  const paLen = Math.hypot(Ax - Px, Ay - Py);
  const uxPA = (Ax - Px) / paLen;
  const uyPA = (Ay - Py) / paLen;
  const pqLen = Math.hypot(Qx - Px, Qy - Py);
  const uxPQ = (Qx - Px) / pqLen;
  const uyPQ = (Qy - Py) / pqLen;

  return (
    <svg
      viewBox="0 0 540 278"
      role="img"
      aria-label="Téglalapba írt egységnyi átfogójú derékszögű háromszög az addíciós tételek geometriai levezetéséhez"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={266} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Geometriai levezetés: 1 átfogójú derékszögű háromszög téglalapban
      </text>

      {/* Külső téglalap ABCD */}
      <rect
        x={Dx}
        y={Dy}
        width={Bx - Ax}
        height={Ay - Dy}
        fill="#ffffff"
        stroke={SLATE}
        strokeWidth={1.5}
      />

      {/* Belső háromszög APQ kitöltése */}
      <polygon
        points={`${Ax},${Ay} ${Px},${Py} ${Qx},${Qy}`}
        fill={INDIGO_BG}
        opacity={0.7}
        stroke={INDIGO}
        strokeWidth={2}
      />

      {/* Szemben lévő oldalak kiemelése */}
      <line x1={Ax} y1={Ay} x2={Dx} y2={Dy} stroke={ROSE} strokeWidth={2.4} />
      <line x1={Dx} y1={Dy} x2={Qx} y2={Qy} stroke={EMERALD} strokeWidth={2.4} />

      {/* Magyar derékszögek: B, C, D sarkok és P belső derékszög */}
      {hungarianRightAngle(Bx, By, -1, 0, 0, -1, 13, SLATE)}
      {hungarianRightAngle(Cx, Cy, -1, 0, 0, 1, 13, SLATE)}
      {hungarianRightAngle(Dx, Dy, 1, 0, 0, 1, 13, SLATE)}
      {hungarianRightAngle(Px, Py, uxPA, uyPA, uxPQ, uyPQ, 14, INDIGO)}

      {/* Szögívek A-nál (α és β) és Q-nál / P-nél (α) */}
      {mathAngleArc(Ax, Ay, 42, 0, aDeg, PURPLE, LILAC)}
      {mathAngleArc(Ax, Ay, 56, aDeg, aDeg + bDeg, INDIGO, INDIGO_BG)}
      {mathAngleArc(Px, Py, 28, 90, 90 + aDeg, PURPLE, LILAC)}

      {/* Szögfeliratok */}
      <text x={Ax + 48} y={Ay - 9} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        α
      </text>
      <text x={Ax + 52} y={Ay - 33} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        β
      </text>
      <text x={Px - 14} y={Py - 30} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        α
      </text>

      {/* Csúcsnevek */}
      <text x={Ax - 14} y={Ay + 5} fontSize={12} fontWeight={700} fill={SLATE}>
        A
      </text>
      <text x={Bx + 8} y={By + 5} fontSize={12} fontWeight={700} fill={SLATE}>
        B
      </text>
      <text x={Cx + 8} y={Cy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        C
      </text>
      <text x={Dx - 14} y={Dy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        D
      </text>
      <text x={Px + 9} y={Py + 4} fontSize={12} fontWeight={700} fill={INDIGO}>
        P
      </text>
      <text x={Qx} y={Qy - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        Q
      </text>

      {/* Oldalhosszak feliratai */}
      {/* AQ = 1 */}
      <text x={(Ax + Qx) / 2 - 14} y={(Ay + Qy) / 2 - 4} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        1
      </text>
      {/* AP = cos β */}
      <text x={(Ax + Px) / 2 + 4} y={(Ay + Py) / 2 + 13} fontSize={11.5} fontWeight={600} fill={DARK_INDIGO}>
        cos β
      </text>
      {/* PQ = sin β */}
      <text x={(Px + Qx) / 2 - 22} y={(Py + Qy) / 2 + 12} fontSize={11.5} fontWeight={600} fill={DARK_INDIGO}>
        sin β
      </text>

      {/* Bal oldal: sin(α + β) */}
      <text x={Ax - 12} y={(Ay + Dy) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        sin(α + β)
      </text>

      {/* Felső oldal: cos(α + β) és sin α · sin β */}
      <text x={(Dx + Qx) / 2} y={Dy - 10} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        cos(α + β)
      </text>
      <text x={(Qx + Cx) / 2 + 6} y={Cy - 10} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        sin α · sin β
      </text>

      {/* Alsó oldal: cos α · cos β */}
      <text x={(Ax + Bx) / 2} y={Ay + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        cos α · cos β
      </text>

      {/* Jobb oldal: sin α · cos β és cos α · sin β */}
      <text x={Bx + 10} y={(By + Py) / 2 + 4} fontSize={11} fontWeight={600} fill={DARK_ROSE}>
        sin α · cos β
      </text>
      <text x={Cx + 10} y={(Cy + Py) / 2 + 4} fontSize={11} fontWeight={600} fill={DARK_ROSE}>
        cos α · sin β
      </text>

      {/* Összefoglaló doboz jobb szélen */}
      <rect x={368} y={54} width={154} height={192} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={445} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Szemközti oldalak:
      </text>
      <text x={380} y={102} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        Bal = Jobb:
      </text>
      <text x={380} y={120} fontSize={11} fill={SLATE}>
        sin(α + β) =
      </text>
      <text x={380} y={136} fontSize={10.8} fill={DARK_ROSE}>
        sin α·cos β + cos α·sin β
      </text>

      <line x1={380} y1={152} x2={510} y2={152} stroke={GRID} strokeWidth={1} />

      <text x={380} y={172} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Felső = Alsó:
      </text>
      <text x={380} y={190} fontSize={11} fill={SLATE}>
        cos(α + β) + sin α·sin β
      </text>
      <text x={380} y={206} fontSize={11} fill={SLATE}>
        = cos α·cos β
      </text>
      <text x={380} y={226} fontSize={10.8} fontWeight={700} fill={DARK_EMERALD}>
        ⇒ cos α·cos β − sin α·sin β
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 2. Nevezetes szög: 75° = 45° + 30° az egységkörön
// ─────────────────────────────────────────────────────────────────────

export function SpecialAngle75Figure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cx = 148;
  const cy = 196;
  const r = 132;
  const pt = (deg: number) => ({
    x: cx + r * Math.cos((deg * Math.PI) / 180),
    y: cy - r * Math.sin((deg * Math.PI) / 180),
  });
  const p30 = pt(30);
  const p45 = pt(45);
  const p75 = pt(75);

  return (
    <svg
      viewBox="0 0 540 246"
      role="img"
      aria-label="A 75 fokos szög előállítása 45 fok és 30 fok összegeként az egységkör első negyedében"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={234} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        75° = 45° + 30° pontos szinusza és koszinusza az egységkörön
      </text>

      {/* Tengelyek */}
      {arrowLine(cx - 28, cy, cx + r + 32, cy, SLATE, 1.5)}
      {arrowLine(cx, cy + 26, cx, cy - r - 28, SLATE, 1.5)}
      <text x={cx + r + 26} y={cy + 16} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x (cos)
      </text>
      <text x={cx + 8} y={cy - r - 18} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y (sin)
      </text>

      {/* Egységkör első negyede */}
      <path
        d={`M ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx} ${cy - r}`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.6}
      />

      {/* 30° és 45° segédsugarak */}
      <line x1={cx} y1={cy} x2={p30.x} y2={p30.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={p45.x} y2={p45.y} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 3" />

      {/* 75° sugár */}
      <line x1={cx} y1={cy} x2={p75.x} y2={p75.y} stroke={ROSE} strokeWidth={2.4} />

      {/* Vetületek a 75°-os ponthoz */}
      <line x1={p75.x} y1={p75.y} x2={p75.x} y2={cy} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={p75.x} y1={p75.y} x2={cx} y2={p75.y} stroke={EMERALD} strokeWidth={1.4} strokeDasharray="4 3" />
      {hungarianRightAngle(p75.x, cy, -1, 0, 0, -1, 10, ROSE)}

      {/* Szögívek: 45° + 30° */}
      {mathAngleArc(cx, cy, 42, 0, 45, INDIGO, INDIGO_BG)}
      {mathAngleArc(cx, cy, 58, 45, 75, ROSE, ROSE_BG)}
      <text x={cx + 46} y={cy - 16} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        45°
      </text>
      <text x={cx + 28} y={cy - 56} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        +30°
      </text>

      {/* Pontok */}
      <circle cx={p30.x} cy={p30.y} r={3.5} fill={MUTED} />
      <text x={p30.x + 8} y={p30.y + 4} fontSize={10.5} fill={MUTED}>
        30°
      </text>
      <circle cx={p45.x} cy={p45.y} r={4} fill={INDIGO} />
      <text x={p45.x + 8} y={p45.y + 3} fontSize={11} fontWeight={600} fill={DARK_INDIGO}>
        45°
      </text>
      <circle cx={p75.x} cy={p75.y} r={5} fill={ROSE} />
      <text x={p75.x + 8} y={p75.y - 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        P(75°)
      </text>

      {/* Vetületfeliratok */}
      <text x={cx - 8} y={p75.y + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        sin 75°
      </text>
      <text x={p75.x} y={cy + 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        cos 75°
      </text>

      {/* Jobb oldali kártya a pontos értékekkel */}
      <rect x={324} y={48} width={196} height={174} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={422} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Pontos értékek (45° + 30°)
      </text>

      <rect x={336} y={82} width={172} height={58} rx={8} fill={ROSE_BG} />
      <text x={422} y={102} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        sin 75° = (√6 + √2) / 4
      </text>
      <text x={422} y={122} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        ≈ 0,9659  (közel 1-hez)
      </text>

      <rect x={336} y={150} width={172} height={58} rx={8} fill={EMERALD_BG} />
      <text x={422} y={170} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        cos 75° = (√6 − √2) / 4
      </text>
      <text x={422} y={190} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        ≈ 0,2588  (kicsi pozitív)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 3. Tangens addíciós tétel és értelmezési feltétele (α + β ≠ 90°)
// ─────────────────────────────────────────────────────────────────────

export function TangentAdditionDomainFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cx = 136;
  const cy = 148;
  const r = 74;

  // α = 35°, β = 55° -> α + β = 90° (kritikus eset: tg α · tg β = 1)
  const aDeg = 35;
  const aRad = (aDeg * Math.PI) / 180;
  const pA = { x: cx + r * Math.cos(aRad), y: cy - r * Math.sin(aRad) };
  const tA = { x: cx + r, y: cy - r * Math.tan(aRad) };

  return (
    <svg
      viewBox="0 0 540 242"
      role="img"
      aria-label="A tangens addíciós tételének értelmezési feltétele: a nevező akkor nulla, ha α + β = 90° + k·180°"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={230} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Mikor nem értelmezett tg(α + β)? — a nevező és a 90°-os pólus
      </text>

      {/* Tengelyek */}
      {arrowLine(cx - r - 20, cy, cx + r + 38, cy, SLATE, 1.4)}
      {arrowLine(cx, cy + r + 14, cx, cy - r - 24, SLATE, 1.4)}

      {/* Egységkör */}
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={SLATE} strokeWidth={1.5} />

      {/* Tangens-tengely (x = 1) */}
      <line x1={cx + r} y1={cy + r + 8} x2={cx + r} y2={cy - r - 20} stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={cx + r + 6} y={cy - r - 8} fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        x = 1 (tg)
      </text>

      {/* α = 35° sugár és tangens */}
      <line x1={cx} y1={cy} x2={tA.x} y2={tA.y} stroke={INDIGO} strokeWidth={1.8} />
      <circle cx={pA.x} cy={pA.y} r={3.5} fill={INDIGO} />
      <circle cx={tA.x} cy={tA.y} r={4} fill={AMBER} />
      <text x={tA.x + 7} y={tA.y + 4} fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        tg α
      </text>

      {/* 90°-os függőleges sugár (pólus, párhuzamos x=1-gyel!) */}
      <line x1={cx} y1={cy} x2={cx} y2={cy - r - 18} stroke={ROSE} strokeWidth={2.5} />
      <circle cx={cx} cy={cy - r} r={4.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />
      <text x={cx - 10} y={cy - r - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        α + β = 90°
      </text>

      {/* Szögívek */}
      {mathAngleArc(cx, cy, 30, 0, aDeg, INDIGO, INDIGO_BG)}
      {mathAngleArc(cx, cy, 42, aDeg, 90, ROSE, ROSE_BG)}
      <text x={cx + 33} y={cy - 9} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        α
      </text>
      <text x={cx + 12} y={cy - 44} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        β
      </text>

      {/* Jobb oldali feltételkártya */}
      <rect x={282} y={46} width={238} height={176} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={401} y={68} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        tg(α + β) = (tg α + tg β) / (1 − tg α·tg β)
      </text>

      <rect x={294} y={80} width={214} height={48} rx={8} fill={INDIGO_BG} />
      <text x={306} y={99} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        1. Külön-külön létezzenek:
      </text>
      <text x={306} y={117} fontSize={11} fill={SLATE}>
        α, β ≠ 90° + k·180°  (k ∈ ℤ)
      </text>

      <rect x={294} y={136} width={214} height={74} rx={8} fill={ROSE_BG} />
      <text x={306} y={155} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        2. A nevező ne legyen 0:
      </text>
      <text x={306} y={173} fontSize={11} fill={SLATE}>
        1 − tg α · tg β ≠ 0  ⇔  tg α · tg β ≠ 1
      </text>
      <text x={306} y={193} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        ⇔  α + β ≠ 90° + k·180°
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 4. Kétszeres szög az egységkörön: α és 2α összehasonlítása
// ─────────────────────────────────────────────────────────────────────

export function DoubleAngleUnitCircleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cx = 148;
  const cy = 196;
  const r = 130;
  const aDeg = 35;
  const twoADeg = 70;
  const pt = (deg: number) => ({
    x: cx + r * Math.cos((deg * Math.PI) / 180),
    y: cy - r * Math.sin((deg * Math.PI) / 180),
  });
  const p1 = pt(aDeg);
  const p2 = pt(twoADeg);

  return (
    <svg
      viewBox="0 0 540 246"
      role="img"
      aria-label="Az α és 2α szög ábrázolása az egységkörön, szemléltetve hogy sin 2α kisebb mint 2·sin α"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={234} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Kétszeres szög az egységkörön: α = 35° és 2α = 70°
      </text>

      {/* Tengelyek */}
      {arrowLine(cx - 26, cy, cx + r + 30, cy, SLATE, 1.5)}
      {arrowLine(cx, cy + 24, cx, cy - r - 26, SLATE, 1.5)}

      {/* Egységkör negyedíve */}
      <path
        d={`M ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx} ${cy - r}`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.6}
      />

      {/* α és 2α sugarak */}
      <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={p2.x} y2={p2.y} stroke={PURPLE} strokeWidth={2.4} />

      {/* Magasságok (sin α és sin 2α) */}
      <line x1={p1.x} y1={p1.y} x2={p1.x} y2={cy} stroke={INDIGO} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={p2.x} y1={p2.y} x2={p2.x} y2={cy} stroke={PURPLE} strokeWidth={2} strokeDasharray="4 3" />
      {hungarianRightAngle(p1.x, cy, -1, 0, 0, -1, 10, INDIGO)}
      {hungarianRightAngle(p2.x, cy, -1, 0, 0, -1, 10, PURPLE)}

      {/* Szögívek */}
      {mathAngleArc(cx, cy, 42, 0, aDeg, INDIGO, INDIGO_BG)}
      {mathAngleArc(cx, cy, 62, 0, twoADeg, PURPLE, LILAC)}
      <text x={cx + 46} y={cy - 10} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        α
      </text>
      <text x={cx + 44} y={cy - 48} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        2α
      </text>

      {/* Pontok */}
      <circle cx={p1.x} cy={p1.y} r={4.5} fill={INDIGO} />
      <text x={p1.x + 8} y={p1.y - 2} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        P(cos α; sin α)
      </text>
      <circle cx={p2.x} cy={p2.y} r={4.5} fill={PURPLE} />
      <text x={p2.x + 8} y={p2.y - 6} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        Q(cos 2α; sin 2α)
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={324} y={48} width={196} height={174} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={422} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Miért nem sin 2α = 2·sin α?
      </text>
      <text x={338} y={96} fontSize={11} fill={SLATE}>
        sin 35° ≈ 0,574
      </text>
      <text x={338} y={115} fontSize={11} fill={DARK_ROSE} fontWeight={700}>
        2·sin 35° ≈ 1,147 &gt; 1  (lehetetlen!)
      </text>
      <line x1={338} y1={128} x2={506} y2={128} stroke={GRID} strokeWidth={1} />
      <text x={338} y={148} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        Helyesen:
      </text>
      <text x={338} y={168} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        sin 2α = 2·sin α·cos α
      </text>
      <text x={338} y={189} fontSize={10.8} fill={SLATE}>
        2·sin 35°·cos 35° ≈ 0,940
      </text>
      <text x={338} y={207} fontSize={10.8} fill={DARK_EMERALD} fontWeight={600}>
        = sin 70°  (cos α a korrekció!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 5. cos 2α három alakjának döntési ábrája
// ─────────────────────────────────────────────────────────────────────

export function Cos2AlphaDecisionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 236"
      role="img"
      aria-label="Döntési ábra a cos 2α három ekvivalens alakjának kiválasztásához"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={224} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A cos 2α három arca — melyik alakot válaszd?
      </text>

      {/* Felső gyökér doboz */}
      <rect x={205} y={40} width={130} height={38} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={270} y={64} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        cos 2α
      </text>

      {/* Három nyíl lefelé */}
      {arrowLine(230, 78, 96, 112, INDIGO, 1.8)}
      {arrowLine(270, 78, 270, 112, EMERALD, 1.8)}
      {arrowLine(310, 78, 444, 112, ROSE, 1.8)}

      {/* 1. kártya: cos²α - sin²α */}
      <rect x={18} y={114} width={156} height={102} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={96} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        cos²α − sin²α
      </text>
      <text x={96} y={158} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Mikor jó?
      </text>
      <text x={96} y={176} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        • (cos α − sin α)(cos α + sin α)
      </text>
      <text x={96} y={193} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        szorzattá alakításhoz,
      </text>
      <text x={96} y={208} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        egyszerűsítéshez
      </text>

      {/* 2. kártya: 2cos²α - 1 */}
      <rect x={192} y={114} width={156} height={102} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
      <text x={270} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        2·cos²α − 1
      </text>
      <text x={270} y={158} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Mikor jó?
      </text>
      <text x={270} y={176} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        • Ha az egyenletben
      </text>
      <text x={270} y={193} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        cos α szerepel, vagy
      </text>
      <text x={270} y={208} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        1 + cos 2α = 2·cos²α
      </text>

      {/* 3. kártya: 1 - 2sin²α */}
      <rect x={366} y={114} width={156} height={102} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={444} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        1 − 2·sin²α
      </text>
      <text x={444} y={158} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Mikor jó?
      </text>
      <text x={444} y={176} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        • Ha az egyenletben
      </text>
      <text x={444} y={193} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        sin α szerepel, vagy
      </text>
      <text x={444} y={208} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        1 − cos 2α = 2·sin²α
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 6. y = sin 2x vs y = 2·sin x grafikon-összehasonlítás [0; 2π]-n
// ─────────────────────────────────────────────────────────────────────

export function Sin2xVs2SinxFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 56;
  const oy = 136;
  const xSpan = 430; // 2π hossza
  const yUnit = 38; // 1 egység y-ban

  const px = (t: number) => ox + (t / (2 * Math.PI)) * xSpan;
  const py = (y: number) => oy - y * yUnit;

  const samples = 120;
  const sin2xPts: string[] = [];
  const twoSinxPts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * 2 * Math.PI;
    sin2xPts.push(`${px(t).toFixed(1)},${py(Math.sin(2 * t)).toFixed(1)}`);
    twoSinxPts.push(`${px(t).toFixed(1)},${py(2 * Math.sin(t)).toFixed(1)}`);
  }

  const ticks = [
    { t: Math.PI / 2, label: 'π/2' },
    { t: Math.PI, label: 'π' },
    { t: (3 * Math.PI) / 2, label: '3π/2' },
    { t: 2 * Math.PI, label: '2π' },
  ];

  return (
    <svg
      viewBox="0 0 540 246"
      role="img"
      aria-label="Az y = sin(2x) és az y = 2·sin(x) függvények grafikonjának összehasonlítása a [0; 2π] intervallumon"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={234} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Kétszeres szög vs. kétszeres függvényérték: sin(2x) ≠ 2·sin x
      </text>

      {/* Vízszintes rácsvonalak y = -2, -1, 1, 2 */}
      {[-2, -1, 1, 2].map((val) => (
        <g key={`gy-${val}`}>
          <line x1={ox} y1={py(val)} x2={ox + xSpan + 8} y2={py(val)} stroke={GRID} strokeWidth={1} />
          <text x={ox - 10} y={py(val) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
            {val < 0 ? `−${Math.abs(val)}` : val}
          </text>
        </g>
      ))}

      {/* Függőleges rácsvonalak */}
      {ticks.map((tk) => (
        <g key={tk.label}>
          <line x1={px(tk.t)} y1={py(2.2)} x2={px(tk.t)} y2={py(-2.2)} stroke={GRID} strokeWidth={1} />
          <text x={px(tk.t)} y={oy + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {tk.label}
          </text>
        </g>
      ))}

      {/* Tengelyek */}
      {arrowLine(ox - 12, oy, ox + xSpan + 24, oy, SLATE, 1.5)}
      {arrowLine(ox, py(-2.3), ox, py(2.35), SLATE, 1.5)}
      <text x={ox + xSpan + 18} y={oy - 8} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={py(2.25)} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Görbék */}
      <polyline points={twoSinxPts.join(' ')} fill="none" stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <polyline points={sin2xPts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.5} />

      {/* Jelmagyarázat */}
      <rect x={282} y={36} width={238} height={36} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <line x1={294} y1={54} x2={318} y2={54} stroke={INDIGO} strokeWidth={2.5} />
      <text x={324} y={58} fontSize={10.8} fontWeight={700} fill={DARK_INDIGO}>
        sin(2x)  (T = π, A = 1)
      </text>
      <line x1={432} y1={54} x2={456} y2={54} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5 3" />
      <text x={461} y={58} fontSize={10.8} fontWeight={700} fill={DARK_ROSE}>
        2·sin x
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 7. Segédszög derékszögű háromszög: a·sin x + b·cos x = R·sin(x + φ)
// ─────────────────────────────────────────────────────────────────────

export function AuxiliaryAngleTriangleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const Ax = 72;
  const Ay = 192;
  const Bx = 262;
  const By = 192;
  const Cx = 262;
  const Cy = 72;

  const angleDeg = (Math.atan2(Ay - Cy, Bx - Ax) * 180) / Math.PI;

  return (
    <svg
      viewBox="0 0 540 232"
      role="img"
      aria-label="Segédszög derékszögű háromszög: a és b befogók, R = √(a² + b²) átfogó és φ segédszög"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={220} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Segédszöges átalakítás: a·sin x + b·cos x = R·sin(x + φ)
      </text>

      {/* Derékszögű háromszög */}
      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
        fill={EMERALD_BG}
        opacity={0.55}
        stroke={EMERALD}
        strokeWidth={2.2}
      />

      {/* Magyar derékszög-jelölés B-nél */}
      {hungarianRightAngle(Bx, By, -1, 0, 0, -1, 15, SLATE)}

      {/* φ szögív A-nál */}
      {mathAngleArc(Ax, Ay, 42, 0, angleDeg, PURPLE, LILAC)}
      <text x={Ax + 48} y={Ay - 11} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        φ
      </text>

      {/* Oldalfeliratok */}
      <text x={(Ax + Bx) / 2} y={Ay + 20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        a  (szomszédos)
      </text>
      <text x={Bx + 12} y={(By + Cy) / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        b
      </text>
      <text x={(Ax + Cx) / 2 - 22} y={(Ay + Cy) / 2 - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        R = √(a² + b²)
      </text>

      {/* Jobb oldali összefoglaló kártya */}
      <rect x={306} y={48} width={214} height={162} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={413} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Kiemelés R-rel (a, b &gt; 0):
      </text>
      <text x={320} y={96} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        cos φ = a / R
      </text>
      <text x={320} y={118} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        sin φ = b / R
      </text>
      <text x={320} y={140} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        tg φ = b / a
      </text>
      <line x1={320} y1={154} x2={506} y2={154} stroke={GRID} strokeWidth={1} />
      <text x={320} y={175} fontSize={11.2} fontWeight={700} fill={DARK_EMERALD}>
        Értékkészlet azonnal:
      </text>
      <text x={320} y={195} fontSize={11.5} fontWeight={700} fill={SLATE}>
        −R ≤ a·sin x + b·cos x ≤ +R
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────
// 8. Egyenletmegoldás ellenőrzése egységkörön: sin 2x = cos x [0; 2π)-en
// ─────────────────────────────────────────────────────────────────────

export function EquationUnitCircleCheckFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cx = 148;
  const cy = 136;
  const r = 78;
  const pt = (deg: number) => ({
    x: cx + r * Math.cos((deg * Math.PI) / 180),
    y: cy - r * Math.sin((deg * Math.PI) / 180),
  });

  const roots = [
    { deg: 30, label: 'π/6', color: INDIGO, dx: 18, dy: -6 },
    { deg: 150, label: '5π/6', color: INDIGO, dx: -26, dy: -6 },
    { deg: 90, label: 'π/2', color: ROSE, dx: 18, dy: -8 },
    { deg: 270, label: '3π/2', color: ROSE, dx: 20, dy: 12 },
  ];

  return (
    <svg
      viewBox="0 0 540 242"
      role="img"
      aria-label="A sin 2x = cos x egyenlet négy gyökének ábrázolása az egységkörön a [0; 2π) intervallumon"
      style={{ maxWidth }}
    >
      <rect x={6} y={6} width={528} height={230} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A sin 2x = cos x egyenlet 4 gyöke a [0; 2π) intervallumon
      </text>

      {/* Tengelyek */}
      {arrowLine(cx - r - 24, cy, cx + r + 28, cy, SLATE, 1.4)}
      {arrowLine(cx, cy + r + 20, cx, cy - r - 22, SLATE, 1.4)}

      {/* Egységkör */}
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={SLATE} strokeWidth={1.6} />

      {/* y = 1/2 segédegyenes */}
      <line
        x1={cx - r - 12}
        y1={cy - r * 0.5}
        x2={cx + r + 14}
        y2={cy - r * 0.5}
        stroke={INDIGO}
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <text x={cx + r + 16} y={cy - r * 0.5 + 4} fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        y = 1/2
      </text>

      {/* Gyökök sugarai és pontjai */}
      {roots.map((rt) => {
        const p = pt(rt.deg);
        return (
          <g key={rt.label}>
            <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={rt.color} strokeWidth={1.8} />
            <circle cx={p.x} cy={p.y} r={5} fill={rt.color} stroke="#ffffff" strokeWidth={1.4} />
            <text x={p.x + rt.dx} y={p.y + rt.dy} textAnchor="middle" fontSize={11} fontWeight={700} fill={rt.color}>
              {rt.label}
            </text>
          </g>
        );
      })}

      {/* Jobb oldali elemzés kártya */}
      <rect x={282} y={48} width={238} height={172} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={401} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        cos x · (2·sin x − 1) = 0
      </text>

      <rect x={294} y={82} width={214} height={54} rx={8} fill={ROSE_BG} />
      <text x={306} y={101} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        1. ág: cos x = 0  (NE ossz vele!)
      </text>
      <text x={306} y={121} fontSize={11} fill={SLATE}>
        x₁ = π/2,  x₂ = 3π/2  (piros pontok)
      </text>

      <rect x={294} y={146} width={214} height={60} rx={8} fill={INDIGO_BG} />
      <text x={306} y={165} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        2. ág: sin x = 1/2
      </text>
      <text x={306} y={185} fontSize={11} fill={SLATE}>
        x₃ = π/6,  x₄ = 5π/6  (kék pontok)
      </text>
    </svg>
  );
}
