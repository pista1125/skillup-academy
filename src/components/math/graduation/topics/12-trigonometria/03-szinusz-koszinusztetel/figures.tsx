/** 12.3 Szinusztétel, koszinusztétel, a háromszög területe – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const TEAL_BG = '#ccfbf1';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/**
 * Magyar derékszög-jelölés: negyedkör ív + középponti pont.
 * `vx, vy`: a derékszög csúcsa; `(ux, uy)` és `(wx, wy)`: a két merőleges szár egységvektora (vagy irányvektora).
 */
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
  const lu = Math.hypot(ux, uy) || 1;
  const lw = Math.hypot(wx, wy) || 1;
  const u1x = ux / lu;
  const u1y = uy / lu;
  const w1x = wx / lw;
  const w1y = wy / lw;

  const p1x = vx + u1x * r;
  const p1y = vy + u1y * r;
  const p2x = vx + w1x * r;
  const p2y = vy + w1y * r;

  // Sweep irány: a keresztszorzat előjele alapján a kisebbik (90°-os) ív
  const cross = u1x * w1y - u1y * w1x;
  const sweep = cross >= 0 ? 1 : 0;

  // A pont a szögfelező mentén kb. 0,48r távolságra
  const bx = u1x + w1x;
  const by = u1y + w1y;
  const lb = Math.hypot(bx, by) || 1;
  const dotX = vx + (bx / lb) * (r * 0.52);
  const dotY = vy + (by / lb) * (r * 0.52);

  return (
    <g>
      <path d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`} fill="none" stroke={color} strokeWidth={1.5} />
      <circle cx={dotX.toFixed(1)} cy={dotY.toFixed(1)} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív két irány között a (vx, vy) csúcsnál. */
function angleArc(vx: number, vy: number, p1x: number, p1y: number, p2x: number, p2y: number, r: number) {
  const a1 = Math.atan2(p1y - vy, p1x - vx);
  const a2 = Math.atan2(p2y - vy, p2x - vx);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const sweep = diff >= 0 ? 1 : 0;
  const sx = vx + r * Math.cos(a1);
  const sy = vy + r * Math.sin(a1);
  const ex = vx + r * Math.cos(a2);
  const ey = vy + r * Math.sin(a2);
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

// ─────────────────────────────────────────────────────────────
// 1. Általános háromszög jelölései (színkódolt oldal–szög párok)
// ─────────────────────────────────────────────────────────────

export function GeneralTriangle({
  sideA = 'a',
  sideB = 'b',
  sideC = 'c',
  angleA = 'α',
  angleB = 'β',
  angleC = 'γ',
  caption,
  maxWidth = 400,
}: {
  sideA?: string;
  sideB?: string;
  sideC?: string;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  caption?: string;
  maxWidth?: number;
}) {
  const A = { x: 56, y: 196 };
  const B = { x: 344, y: 196 };
  const C = { x: 146, y: 42 };
  return (
    <svg viewBox="0 0 400 232" role="img" aria-label="Általános háromszög oldalainak és szögeinek jelölése" style={{ maxWidth }}>
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke="none" />

      {/* Színkódolt oldalak: a = ROSE, b = TEAL, c = PURPLE */}
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.5} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={TEAL} strokeWidth={2.5} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={PURPLE} strokeWidth={2.5} />

      {/* Szögívek a megfelelő pár színével */}
      {angleA && <path d={angleArc(A.x, A.y, B.x, B.y, C.x, C.y, 28)} fill="none" stroke={ROSE} strokeWidth={2} />}
      {angleB && <path d={angleArc(B.x, B.y, C.x, C.y, A.x, A.y, 32)} fill="none" stroke={TEAL} strokeWidth={2} />}
      {angleC && <path d={angleArc(C.x, C.y, A.x, A.y, B.x, B.y, 26)} fill="none" stroke={PURPLE} strokeWidth={2} />}

      {/* Csúcspontok */}
      {[A, B, C].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}

      {/* Csúcsnevek */}
      <text x={A.x - 16} y={A.y + 8} fontSize={15} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 8} fontSize={15} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x - 4} y={C.y - 12} fontSize={15} fontWeight={700} fill={SLATE}>C</text>

      {/* Oldalcímkék */}
      <text x={258} y={108} fontSize={14.5} fontWeight={700} fill={ROSE}>{sideA}</text>
      <text x={82} y={110} fontSize={14.5} fontWeight={700} fill={TEAL} textAnchor="end">{sideB}</text>
      <text x={200} y={217} fontSize={14.5} fontWeight={700} fill={PURPLE} textAnchor="middle">{sideC}</text>

      {/* Szögcímkék */}
      {angleA && <text x={A.x + 34} y={A.y - 12} fontSize={13.5} fontWeight={700} fill={ROSE}>{angleA}</text>}
      {angleB && <text x={B.x - 54} y={B.y - 10} fontSize={13.5} fontWeight={700} fill={TEAL}>{angleB}</text>}
      {angleC && <text x={C.x + 8} y={C.y + 38} fontSize={13.5} fontWeight={700} fill={PURPLE}>{angleC}</text>}

      {caption && (
        <text x={200} y={228} fontSize={11.5} fill={MUTED} textAnchor="middle">{caption}</text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Szinusztétel és a körülírt kör (2R átmérő, kerületi szög)
// ─────────────────────────────────────────────────────────────

export function SineLawCircumcircle({ maxWidth = 400 }: { maxWidth?: number }) {
  const O = { x: 195, y: 126 };
  const R = 94;
  // Pontok a körön (fokban, SVG y lefelé)
  const pt = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: O.x + R * Math.cos(rad), y: O.y + R * Math.sin(rad) };
  };
  const A = pt(-115);
  const B = pt(150);
  const C = pt(28);
  const Bprime = pt(208); // C-vel átellenes pont: 28 + 180 = 208°

  return (
    <svg viewBox="0 0 400 250" role="img" aria-label="Szinusztétel a körülírt körrel és 2R átmérővel" style={{ maxWidth }}>
      {/* Körülírt kör */}
      <circle cx={O.x} cy={O.y} r={R} fill={LILAC} fillOpacity={0.22} stroke={PURPLE} strokeWidth={1.8} />

      {/* Eredeti ABC háromszög */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2} />

      {/* BC oldal kiemelve (a) */}
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.6} />

      {/* Segédháromszög: CB' átmérő (2R) és B'B húr */}
      <line x1={C.x} y1={C.y} x2={Bprime.x} y2={Bprime.y} stroke={TEAL} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={Bprime.x} y1={Bprime.y} x2={B.x} y2={B.y} stroke={TEAL} strokeWidth={1.8} strokeDasharray="4 3" />

      {/* Magyar derékszög-jelölés a B csúcsnál (Thalész-tétel: CB'B∠ = 90°) */}
      <RightAngleMark
        vx={B.x}
        vy={B.y}
        ux={Bprime.x - B.x}
        uy={Bprime.y - B.y}
        wx={C.x - B.x}
        wy={C.y - B.y}
        r={14}
        color={TEAL}
      />

      {/* Kerületi szögek: α az A-nál és α a B'-nél (ugyanarra a BC ívre támaszkodnak) */}
      <path d={angleArc(A.x, A.y, B.x, B.y, C.x, C.y, 24)} fill="none" stroke={ROSE} strokeWidth={2} />
      <path d={angleArc(Bprime.x, Bprime.y, B.x, B.y, C.x, C.y, 24)} fill="none" stroke={ROSE} strokeWidth={2} />

      {/* Középpont és csúcsok */}
      <circle cx={O.x} cy={O.y} r={3.5} fill={PURPLE} />
      {[A, B, C, Bprime].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}

      {/* Feliratok */}
      <text x={O.x + 4} y={O.y - 8} fontSize={13} fontWeight={700} fill={PURPLE}>O</text>
      <text x={A.x - 6} y={A.y - 10} fontSize={14} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x - 18} y={B.y + 12} fontSize={14} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 10} y={C.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>C</text>
      <text x={Bprime.x - 22} y={Bprime.y - 4} fontSize={14} fontWeight={700} fill={TEAL}>A′</text>

      <text x={A.x + 4} y={A.y + 38} fontSize={13.5} fontWeight={700} fill={ROSE}>α</text>
      <text x={Bprime.x + 26} y={Bprime.y + 24} fontSize={13.5} fontWeight={700} fill={ROSE}>α</text>
      <text x={202} y={187} fontSize={14.5} fontWeight={700} fill={ROSE}>a</text>
      <text x={232} y={138} fontSize={13} fontWeight={700} fill={TEAL}>2R</text>

      {/* Oldalt magyarázó doboz */}
      <rect x={298} y={24} width={92} height={64} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={344} y={46} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>sin α = a / 2R</text>
      <text x={344} y={66} textAnchor="middle" fontSize={12} fill={SLATE}>a / sin α = 2R</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Koszinusztétel bizonyítása magassággal (hegyes- és tompaszögű)
// ─────────────────────────────────────────────────────────────

export function CosineLawProof({ maxWidth = 460 }: { maxWidth?: number }) {
  // Bal panel: hegyesszögű eset (γ < 90°); Jobb panel: tompaszögű eset (γ > 90°)
  // Bal panel koordináták: C=(30,165), B=(185,165), A=(85,48), T=(85,165)
  const L_C = { x: 28, y: 168 };
  const L_B = { x: 188, y: 168 };
  const L_A = { x: 86, y: 50 };
  const L_T = { x: 86, y: 168 };

  // Jobb panel koordináták: T=(245,168), C=(290,168), B=(428,168), A=(245,50)
  const R_T = { x: 245, y: 168 };
  const R_C = { x: 292, y: 168 };
  const R_B = { x: 432, y: 168 };
  const R_A = { x: 245, y: 50 };

  return (
    <svg viewBox="0 0 460 225" role="img" aria-label="Koszinusztétel bizonyítása magassággal hegyesszögű és tompaszögű esetben" style={{ maxWidth }}>
      {/* Elválasztó vonal */}
      <line x1={215} y1={16} x2={215} y2={212} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 4" />

      {/* ── BAL: Hegyesszögű eset ── */}
      <text x={108} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>Hegyesszögű eset (γ &lt; 90°)</text>
      <polygon points={`${L_C.x},${L_C.y} ${L_B.x},${L_B.y} ${L_A.x},${L_A.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2} />
      <line x1={L_A.x} y1={L_A.y} x2={L_T.x} y2={L_T.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <RightAngleMark vx={L_T.x} vy={L_T.y} ux={1} uy={0} wx={0} wy={-1} r={12} color={ROSE} />
      <path d={angleArc(L_C.x, L_C.y, L_B.x, L_B.y, L_A.x, L_A.y, 22)} fill="none" stroke={PURPLE} strokeWidth={2} />

      <text x={L_C.x - 12} y={L_C.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={L_B.x + 6} y={L_B.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={L_A.x - 4} y={L_A.y - 8} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={L_T.x - 4} y={L_T.y + 15} fontSize={12} fontWeight={700} fill={ROSE}>T</text>

      <text x={L_C.x + 26} y={L_C.y - 8} fontSize={12.5} fontWeight={700} fill={PURPLE}>γ</text>
      <text x={45} y={104} fontSize={13.5} fontWeight={700} fill={INDIGO}>b</text>
      <text x={144} y={104} fontSize={13.5} fontWeight={700} fill={INDIGO}>c</text>
      <text x={L_T.x + 6} y={112} fontSize={12.5} fontWeight={700} fill={ROSE}>m</text>
      <text x={56} y={184} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TEAL}>x</text>
      <text x={140} y={184} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>a − x</text>
      <text x={108} y={208} textAnchor="middle" fontSize={11.5} fill={MUTED}>x = b · cos γ &gt; 0</text>

      {/* ── JOBB: Tompaszögű eset ── */}
      <text x={338} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>Tompaszögű eset (γ &gt; 90°)</text>
      <polygon points={`${R_C.x},${R_C.y} ${R_B.x},${R_B.y} ${R_A.x},${R_A.y}`} fill={LILAC} fillOpacity={0.45} stroke={PURPLE} strokeWidth={2} />
      {/* Meghosszabbítás T-ig és magasság */}
      <line x1={R_T.x} y1={R_T.y} x2={R_C.x} y2={R_C.y} stroke={TEAL} strokeWidth={1.8} strokeDasharray="4 3" />
      <line x1={R_A.x} y1={R_A.y} x2={R_T.x} y2={R_T.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <RightAngleMark vx={R_T.x} vy={R_T.y} ux={1} uy={0} wx={0} wy={-1} r={12} color={ROSE} />
      <path d={angleArc(R_C.x, R_C.y, R_B.x, R_B.y, R_A.x, R_A.y, 18)} fill="none" stroke={PURPLE} strokeWidth={2} />

      <text x={R_T.x - 14} y={R_T.y + 8} fontSize={12} fontWeight={700} fill={ROSE}>T</text>
      <text x={R_C.x - 2} y={R_C.y + 16} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={R_B.x + 6} y={R_B.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={R_A.x - 4} y={R_A.y - 8} fontSize={13} fontWeight={700} fill={SLATE}>A</text>

      <text x={R_C.x + 18} y={R_C.y - 12} fontSize={12.5} fontWeight={700} fill={PURPLE}>γ</text>
      <text x={274} y={108} fontSize={13.5} fontWeight={700} fill={PURPLE}>b</text>
      <text x={352} y={100} fontSize={13.5} fontWeight={700} fill={PURPLE}>c</text>
      <text x={R_T.x - 16} y={112} fontSize={12.5} fontWeight={700} fill={ROSE}>m</text>
      <text x={268} y={184} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TEAL}>x</text>
      <text x={362} y={184} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>a</text>
      <text x={338} y={208} textAnchor="middle" fontSize={11.5} fill={MUTED}>x = −b · cos γ (mivel cos γ &lt; 0)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Döntési térkép: Szinusztétel vagy koszinusztétel?
// ─────────────────────────────────────────────────────────────

export function DecisionTree({ maxWidth = 460 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 460 226" role="img" aria-label="Döntési fa: mikor használjuk a szinusztételt és mikor a koszinusztételt" style={{ maxWidth }}>
      {/* Kiinduló doboz */}
      <rect x={125} y={10} width={210} height={36} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={230} y={33} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>Ismerünk egy oldal–szög párt?</text>

      {/* Bal ág: IGEN */}
      <line x1={175} y1={46} x2={112} y2={84} stroke={TEAL} strokeWidth={2} />
      <rect x={112} y={54} width={44} height={20} rx={4} fill={TEAL_BG} />
      <text x={134} y={68} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>IGEN</text>

      <rect x={16} y={84} width={196} height={58} rx={8} fill={TEAL_BG} fillOpacity={0.55} stroke={TEAL} strokeWidth={1.8} />
      <text x={114} y={106} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#115e59">SZINUSZTÉTEL</text>
      <text x={114} y={124} textAnchor="middle" fontSize={11.5} fill={SLATE}>a / sin α = b / sin β = c / sin γ</text>
      <text x={114} y={137} textAnchor="middle" fontSize={10.5} fill={MUTED}>(szOsz, Oszsz, OOsz)</text>

      {/* Bal alsó figyelmeztetés: OOsz */}
      <line x1={114} y1={142} x2={114} y2={166} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <rect x={16} y={166} width={196} height={48} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={114} y={185} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>Vigyázat: OOsz eset!</text>
      <text x={114} y={202} textAnchor="middle" fontSize={11} fill={SLATE}>Szögnél β és 180° − β is lehet jó!</text>

      {/* Jobb ág: NEM */}
      <line x1={285} y1={46} x2={348} y2={84} stroke={PURPLE} strokeWidth={2} />
      <rect x={304} y={54} width={44} height={20} rx={4} fill={LILAC} />
      <text x={326} y={68} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>NEM</text>

      <rect x={248} y={84} width={196} height={58} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={346} y={106} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>KOSZINUSZTÉTEL</text>
      <text x={346} y={124} textAnchor="middle" fontSize={11.5} fill={SLATE}>c² = a² + b² − 2ab · cos γ</text>
      <text x={346} y={137} textAnchor="middle" fontSize={10.5} fill={MUTED}>(OszO vagy OOO)</text>

      {/* Jobb alsó megjegyzés */}
      <line x1={346} y1={142} x2={346} y2={166} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <rect x={248} y={166} width={196} height={48} rx={8} fill={INDIGO_BG} fillOpacity={0.6} stroke={INDIGO} strokeWidth={1.5} />
      <text x={346} y={185} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>Egyértelmű szög!</text>
      <text x={346} y={202} textAnchor="middle" fontSize={11} fill={SLATE}>cos γ előjele megmutatja a típust</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. A háromszög területe két oldal és közbezárt szög szinuszával
// ─────────────────────────────────────────────────────────────

export function TriangleAreaFig({
  sideA = 'a',
  sideB = 'b',
  angle = 'γ',
  showHeight = true,
  maxWidth = 390,
}: {
  sideA?: string;
  sideB?: string;
  angle?: string;
  showHeight?: boolean;
  maxWidth?: number;
}) {
  const C = { x: 48, y: 178 };
  const B = { x: 330, y: 178 };
  const A = { x: 132, y: 42 };
  const T = { x: 132, y: 178 };

  return (
    <svg viewBox="0 0 390 218" role="img" aria-label="Háromszög területe két oldal és a közbezárt szög szinuszával" style={{ maxWidth }}>
      <polygon points={`${C.x},${C.y} ${B.x},${B.y} ${A.x},${A.y}`} fill={TEAL_BG} fillOpacity={0.4} stroke={SLATE} strokeWidth={1.6} />

      {/* A két kijelölt oldal és közbezárt szög */}
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={PURPLE} strokeWidth={2.8} />
      <line x1={C.x} y1={C.y} x2={A.x} y2={A.y} stroke={PURPLE} strokeWidth={2.8} />
      <path d={angleArc(C.x, C.y, B.x, B.y, A.x, A.y, 28)} fill="none" stroke={ROSE} strokeWidth={2.2} />

      {showHeight && (
        <>
          <line x1={A.x} y1={A.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
          <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={13} color={ROSE} />
          <text x={T.x + 8} y={114} fontSize={13} fontWeight={700} fill={ROSE}>m = b · sin γ</text>
        </>
      )}

      {[A, B, C].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}

      <text x={C.x - 16} y={C.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>C</text>
      <text x={B.x + 8} y={B.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>B</text>
      <text x={A.x - 4} y={A.y - 10} fontSize={14} fontWeight={700} fill={SLATE}>A</text>

      <text x={188} y={200} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={PURPLE}>{sideA}</text>
      <text x={74} y={104} textAnchor="end" fontSize={14.5} fontWeight={700} fill={PURPLE}>{sideB}</text>
      <text x={C.x + 32} y={C.y - 12} fontSize={13.5} fontWeight={700} fill={ROSE}>{angle}</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Általános négyszög átlós felbontása két háromszögre
// ─────────────────────────────────────────────────────────────

export function QuadDiagonalSplit({
  ab = 'a',
  bc = 'b',
  cd = 'c',
  da = 'd',
  diag = 'e',
  angleA = 'α',
  angleC = 'γ',
  maxWidth = 390,
}: {
  ab?: string;
  bc?: string;
  cd?: string;
  da?: string;
  diag?: string;
  angleA?: string;
  angleC?: string;
  maxWidth?: number;
}) {
  const A = { x: 46, y: 158 };
  const B = { x: 248, y: 186 };
  const C = { x: 344, y: 68 };
  const D = { x: 112, y: 38 };

  return (
    <svg viewBox="0 0 390 214" role="img" aria-label="Négyszög átlós felbontása két háromszögre" style={{ maxWidth }}>
      {/* Két háromszög eltérő színezéssel */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${D.x},${D.y}`} fill={INDIGO_BG} fillOpacity={0.45} stroke="none" />
      <polygon points={`${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={TEAL_BG} fillOpacity={0.45} stroke="none" />

      {/* Külső oldalak */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill="none" stroke={SLATE} strokeWidth={2.2} />

      {/* BD átló */}
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />

      {/* Szögívek A-nál és C-nél */}
      <path d={angleArc(A.x, A.y, B.x, B.y, D.x, D.y, 24)} fill="none" stroke={INDIGO} strokeWidth={2} />
      <path d={angleArc(C.x, C.y, D.x, D.y, B.x, B.y, 24)} fill="none" stroke={TEAL} strokeWidth={2} />

      {[A, B, C, D].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}

      <text x={A.x - 16} y={A.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 14} fontSize={14} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={14} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 14} y={D.y - 6} fontSize={14} fontWeight={700} fill={SLATE}>D</text>

      <text x={144} y={190} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>{ab}</text>
      <text x={312} y={138} fontSize={13.5} fontWeight={700} fill={TEAL}>{bc}</text>
      <text x={232} y={42} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TEAL}>{cd}</text>
      <text x={66} y={96} textAnchor="end" fontSize={13.5} fontWeight={700} fill={INDIGO}>{da}</text>
      <text x={192} y={110} fontSize={13.5} fontWeight={700} fill={ROSE}>{diag}</text>

      <text x={A.x + 28} y={A.y - 10} fontSize={13} fontWeight={700} fill={INDIGO}>{angleA}</text>
      <text x={C.x - 42} y={C.y + 20} fontSize={13} fontWeight={700} fill={TEAL}>{angleC}</text>

      <text x={122} y={132} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>T₁</text>
      <text x={242} y={102} fontSize={12} fontWeight={700} fill="#115e59">T₂</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Földmérési / navigációs alkalmazás (elérhetetlen pont távolsága)
// ─────────────────────────────────────────────────────────────

export function SurveyingNavigation({
  baseLabel = 'd = 120 m',
  angleA = '64°',
  angleB = '48°',
  targetLabel = 'C (torony)',
  sideAC = 'b = ?',
  maxWidth = 410,
}: {
  baseLabel?: string;
  angleA?: string;
  angleB?: string;
  targetLabel?: string;
  sideAC?: string;
  maxWidth?: number;
}) {
  const A = { x: 64, y: 176 };
  const B = { x: 332, y: 176 };
  const C = { x: 172, y: 42 };

  return (
    <svg viewBox="0 0 410 218" role="img" aria-label="Földmérési feladat: folyó túlpartján lévő pont távolságának mérése" style={{ maxWidth }}>
      {/* Folyó sáv */}
      <rect x={16} y={76} width={378} height={64} rx={8} fill="#dbeafe" fillOpacity={0.7} />
      <text x={346} y={112} fontSize={11.5} fontStyle="italic" fill="#2563eb">folyó</text>

      {/* Háromszög */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={PURPLE} strokeWidth={2.8} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={2.4} strokeDasharray="6 3" />

      {/* Szögívek */}
      <path d={angleArc(A.x, A.y, B.x, B.y, C.x, C.y, 28)} fill="none" stroke={TEAL} strokeWidth={2} />
      <path d={angleArc(B.x, B.y, C.x, C.y, A.x, A.y, 30)} fill="none" stroke={AMBER} strokeWidth={2} />

      {[A, B, C].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4} fill={i === 2 ? ROSE : SLATE} />
      ))}

      <text x={A.x - 16} y={A.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 10} y={C.y + 4} fontSize={13.5} fontWeight={700} fill={ROSE}>{targetLabel}</text>

      <text x={198} y={198} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PURPLE}>{baseLabel}</text>
      <text x={100} y={102} textAnchor="end" fontSize={13.5} fontWeight={700} fill={ROSE}>{sideAC}</text>
      <text x={A.x + 34} y={A.y - 10} fontSize={12.5} fontWeight={700} fill={TEAL}>{angleA}</text>
      <text x={B.x - 56} y={B.y - 10} fontSize={12.5} fontWeight={700} fill={AMBER}>{angleB}</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. A szinusztétel kétértelmű esete (OOsz): két háromszög!
// ─────────────────────────────────────────────────────────────

export function AmbiguousCaseFig({ maxWidth = 430 }: { maxWidth?: number }) {
  // A csúcs balra lent, α = 32° felfelé; C csúcs az A-ból b = 175 távolságra 32°-os szögben
  const A = { x: 42, y: 184 };
  const rad = (32 * Math.PI) / 180;
  const bLen = 180;
  const C = { x: A.x + bLen * Math.cos(rad), y: A.y - bLen * Math.sin(rad) }; // ~(194.6, 88.6)
  const T = { x: C.x, y: A.y }; // magasság talppontja: m = 95.4
  // a = 115 (m < a < b: 95.4 < 115 < 180)
  const aLen = 115;
  const dx = Math.sqrt(aLen * aLen - (A.y - C.y) * (A.y - C.y)); // ~64.1
  const B2 = { x: T.x - dx, y: A.y }; // tompaszögű megoldás (~130.5, 184)
  const B1 = { x: T.x + dx, y: A.y }; // hegyesszögű megoldás (~258.7, 184)

  // Körív C körül aLen sugárral B2-től B1-ig
  const arcStart = { x: B2.x - 16, y: C.y + Math.sqrt(aLen * aLen - (C.x - (B2.x - 16)) ** 2) };
  const arcEnd = { x: B1.x + 16, y: C.y + Math.sqrt(aLen * aLen - (B1.x + 16 - C.x) ** 2) };

  return (
    <svg viewBox="0 0 430 232" role="img" aria-label="A szinusztétel kétértelmű esete: két különböző háromszög ugyanazokkal az adatokkal" style={{ maxWidth }}>
      {/* Alap félegyenes */}
      <line x1={A.x} y1={A.y} x2={342} y2={A.y} stroke={SLATE} strokeWidth={1.6} />

      {/* Két megoldás háromszög színezve */}
      <polygon points={`${A.x},${A.y} ${B2.x},${B2.y} ${C.x},${C.y}`} fill={ROSE_BG} fillOpacity={0.5} stroke="none" />
      <polygon points={`${B2.x},${B2.y} ${B1.x},${B1.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.45} stroke="none" />

      {/* b oldal */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={2.5} />

      {/* Két lehetséges a oldal */}
      <line x1={C.x} y1={C.y} x2={B1.x} y2={B1.y} stroke={INDIGO} strokeWidth={2.3} />
      <line x1={C.x} y1={C.y} x2={B2.x} y2={B2.y} stroke={ROSE} strokeWidth={2.3} />

      {/* Körív (a sugárral C-ből) */}
      <path
        d={`M ${arcStart.x.toFixed(1)} ${arcStart.y.toFixed(1)} A ${aLen} ${aLen} 0 0 0 ${arcEnd.x.toFixed(1)} ${arcEnd.y.toFixed(1)}`}
        fill="none"
        stroke={MUTED}
        strokeWidth={1.3}
        strokeDasharray="4 4"
      />

      {/* Magasság m = b sin α és magyar derékszög-jelölés */}
      <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke={TEAL} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngleMark vx={T.x} vy={T.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={TEAL} />

      {/* Szögívek: α, β₁ és β₂ */}
      <path d={angleArc(A.x, A.y, B1.x, B1.y, C.x, C.y, 28)} fill="none" stroke={PURPLE} strokeWidth={2} />
      <path d={angleArc(B1.x, B1.y, C.x, C.y, A.x, A.y, 22)} fill="none" stroke={INDIGO} strokeWidth={2} />
      <path d={angleArc(B2.x, B2.y, C.x, C.y, A.x, A.y, 18)} fill="none" stroke={ROSE} strokeWidth={2} />

      {[A, C, B1, B2].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}

      <text x={A.x - 14} y={A.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>A</text>
      <text x={C.x - 4} y={C.y - 10} fontSize={14} fontWeight={700} fill={SLATE}>C</text>
      <text x={B2.x - 8} y={B2.y + 18} fontSize={13.5} fontWeight={700} fill={ROSE}>B₂</text>
      <text x={B1.x - 4} y={B1.y + 18} fontSize={13.5} fontWeight={700} fill={INDIGO}>B₁</text>

      <text x={A.x + 34} y={A.y - 6} fontSize={13} fontWeight={700} fill={PURPLE}>α</text>
      <text x={106} y={128} fontSize={14} fontWeight={700} fill={PURPLE}>b</text>
      <text x={152} y={136} fontSize={13.5} fontWeight={700} fill={ROSE}>a</text>
      <text x={236} y={136} fontSize={13.5} fontWeight={700} fill={INDIGO}>a</text>
      <text x={T.x + 4} y={144} fontSize={11.5} fontWeight={700} fill={TEAL}>m</text>

      <text x={B1.x - 38} y={B1.y - 8} fontSize={12.5} fontWeight={700} fill={INDIGO}>β₁</text>
      <text x={B2.x - 24} y={B2.y - 12} fontSize={12.5} fontWeight={700} fill={ROSE}>β₂</text>

      {/* Magyarázó doboz jobb oldalon */}
      <rect x={286} y={24} width={132} height={84} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={352} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>b · sin α &lt; a &lt; b</text>
      <text x={352} y={63} textAnchor="middle" fontSize={11.5} fill={INDIGO}>1. megoldás: β₁ &lt; 90°</text>
      <text x={352} y={80} textAnchor="middle" fontSize={11.5} fill={ROSE}>2. megoldás: β₂ = 180° − β₁</text>
      <text x={352} y={98} textAnchor="middle" fontSize={10.5} fill={MUTED}>(2 különböző háromszög)</text>

      <text x={215} y={222} textAnchor="middle" fontSize={11.5} fill={MUTED}>Ha a &lt; m: 0 megoldás; ha a = m vagy a ≥ b: 1 megoldás</text>
    </svg>
  );
}
