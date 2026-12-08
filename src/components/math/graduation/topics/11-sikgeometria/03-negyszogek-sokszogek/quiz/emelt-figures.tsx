/** 11.3 Négyszögek és sokszögek – emelt szintű kvíz ábrák (megoldást nem árulnak el, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';
const DARK_TEAL = '#115e59';

/** Magyar derékszög-jelölés: negyedkörív + pont. */
function RightAngle({
  vx,
  vy,
  dx1,
  dy1,
  dx2,
  dy2,
  r = 13,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  r?: number;
  color?: string;
}) {
  const l1 = Math.hypot(dx1, dy1) || 1;
  const l2 = Math.hypot(dx2, dy2) || 1;
  const u1x = dx1 / l1;
  const u1y = dy1 / l1;
  const u2x = dx2 / l2;
  const u2y = dy2 / l2;
  const x1 = vx + r * u1x;
  const y1 = vy + r * u1y;
  const x2 = vx + r * u2x;
  const y2 = vy + r * u2y;
  const sweep = u1x * u2y - u1y * u2x >= 0 ? 1 : 0;
  const bx = u1x + u2x;
  const by = u1y + u2y;
  const bl = Math.hypot(bx, by) || 1;
  const dotX = vx + (r * 0.54 * bx) / bl;
  const dotY = vy + (r * 0.54 * by) / bl;
  return (
    <g>
      <path d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`} fill="none" stroke={color} strokeWidth={1.6} />
      <circle cx={dotX.toFixed(1)} cy={dotY.toFixed(1)} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Húrnégyszög adott szöggel és ismeretlen szemközti szöggel. */
export function EmeltCyclicAngleFig({ maxWidth = 240 }: { maxWidth?: number }) {
  const cx = 120;
  const cy = 96;
  const R = 74;
  const pt = (deg: number): [number, number] => [cx + R * Math.cos((deg * Math.PI) / 180), cy + R * Math.sin((deg * Math.PI) / 180)];
  const A = pt(152);
  const B = pt(40);
  const C = pt(-48);
  const D = pt(-124);
  return (
    <svg viewBox="0 0 240 192" role="img" aria-label="Húrnégyszög 78 fokos szöggel és ismeretlen szemközti szöggel" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={R} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.8} />
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill={LILAC} fillOpacity={0.45} stroke={PURPLE} strokeWidth={2} />
      {[A, B, C, D].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={3.2} fill={PURPLE} />
      ))}
      <text x={A[0] - 13} y={A[1] + 10} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={B[0] + 8} y={B[1] + 12} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={C[0] + 8} y={C[1] - 4} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={D[0] - 14} y={D[1] - 6} fontSize={12} fontWeight={700} fill={SLATE}>D</text>
      <text x={A[0] + 18} y={A[1] - 10} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>78°</text>
      <text x={C[0] - 26} y={C[1] + 22} fontSize={14} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 2. Érintőnégyszög három adott oldallal és ismeretlen negyedik oldallal. */
export function EmeltTangentialSidesFig({ maxWidth = 260 }: { maxWidth?: number }) {
  const cx = 130;
  const cy = 96;
  const r = 52;
  const deg = (d: number) => (d * Math.PI) / 180;
  const intersect = (a1: number, a2: number): [number, number] => {
    const r1 = deg(a1);
    const r2 = deg(a2);
    const mid = (r1 + r2) / 2;
    const dist = r / Math.cos((r1 - r2) / 2);
    return [cx + dist * Math.cos(mid), cy + dist * Math.sin(mid)];
  };
  const A = intersect(192, 90);
  const B = intersect(90, 10);
  const C = intersect(10, -84);
  const D = intersect(-84, -168);
  return (
    <svg viewBox="0 0 260 192" role="img" aria-label="Érintőnégyszög 7 cm, 11 cm és 13 cm oldalakkal és ismeretlen negyedik oldallal" style={{ maxWidth }}>
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill={TEAL_BG} fillOpacity={0.35} stroke={TEAL} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.4} stroke={INDIGO} strokeWidth={1.8} />
      <text x={(A[0] + B[0]) / 2} y={A[1] + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>a = 7 cm</text>
      <text x={(B[0] + C[0]) / 2 + 24} y={(B[1] + C[1]) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>b = 11 cm</text>
      <text x={(C[0] + D[0]) / 2} y={(C[1] + D[1]) / 2 - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>c = 13 cm</text>
      <text x={(D[0] + A[0]) / 2 - 22} y={(D[1] + A[1]) / 2 + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>d = ?</text>
    </svg>
  );
}

/** 3. Érintő húrtrapéz beírt körrel és magassággal (magyar derékszög), r = ?. */
export function EmeltTangentialTrapFig({ maxWidth = 290 }: { maxWidth?: number }) {
  // Alapok a = 16, c = 4 -> m = 8, r = 4 (arányosan rajzolva)
  // Trapéz: y_top = 34, y_bot = 138 (m = 104, r = 52), cx = 145
  return (
    <svg viewBox="0 0 290 172" role="img" aria-label="Érintő húrtrapéz 16 cm és 4 cm alapokkal, beírt körrel és ismeretlen sugárral" style={{ maxWidth }}>
      <polygon points="41,138 249,138 197,34 93,34" fill={LILAC} fillOpacity={0.4} stroke={PURPLE} strokeWidth={2} />
      <circle cx={145} cy={86} r={52} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={145} y1={86} x2={145} y2={138} stroke={ROSE} strokeWidth={2} />
      <circle cx={145} cy={86} r={3} fill={ROSE} />
      <RightAngle vx={145} vy={138} dx1={1} dy1={0} dx2={0} dy2={-1} r={13} color={ROSE} />
      <text x={145} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>c = 4 cm</text>
      <text x={145} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>a = 16 cm</text>
      <text x={156} y={114} fontSize={13} fontWeight={700} fill={DARK_ROSE}>r = ?</text>
    </svg>
  );
}

/** 4. Húr- és érintődeltoid 90 fokos szöggel (magyar derékszög!), R = ?. */
export function EmeltCyclicRightKiteFig({ maxWidth = 260 }: { maxWidth?: number }) {
  // Kör: O(130, 96), R = 68. Átmérő AC vízszintes: A(62, 96), C(198, 96).
  // B és D: 6-8-10 derékszögű háromszög -> cos(alpha/2) = 6/10 = 0.6, sin = 0.8
  // xB = 62 + 136 * 0.36 = 111, yB = 96 - 136 * 0.48 = 30.7 (ellenőrzés: (111-130)^2 + (30.7-96)^2 = 361 + 4264 = 4625 ≈ 68^2 = 4624!)
  const A: [number, number] = [62, 96];
  const C: [number, number] = [198, 96];
  const B: [number, number] = [111, 30.7];
  const D: [number, number] = [111, 161.3];
  return (
    <svg viewBox="0 0 260 192" role="img" aria-label="Derékszögű húrdeltoid 6 cm és 8 cm oldalakkal, köré írt körrel" style={{ maxWidth }}>
      <circle cx={130} cy={96} r={68} fill={INDIGO_BG} fillOpacity={0.2} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 3" />
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill={AMBER_BG} fillOpacity={0.45} stroke={AMBER} strokeWidth={2} />
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngle vx={B[0]} vy={B[1]} dx1={A[0] - B[0]} dy1={A[1] - B[1]} dx2={C[0] - B[0]} dy2={C[1] - B[1]} r={13} color={ROSE} />
      <text x={74} y={56} fontSize={12} fontWeight={700} fill={SLATE}>6 cm</text>
      <text x={162} y={56} fontSize={12} fontWeight={700} fill={SLATE}>8 cm</text>
      <text x={144} y={112} fontSize={13} fontWeight={700} fill={DARK_ROSE}>R = ?</text>
      <text x={48} y={100} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={108} y={22} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={205} y={100} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={108} y={178} fontSize={12} fontWeight={700} fill={SLATE}>D</text>
    </svg>
  );
}

/** 5. Szabályos nyolcszögbe írt négyszög (4 csúcsa), ismeretlen szög = ?. */
export function EmeltRegularOctQuadFig({ maxWidth = 250 }: { maxWidth?: number }) {
  const cx = 125;
  const cy = 96;
  const R = 72;
  const pts: [number, number][] = Array.from({ length: 8 }, (_, k) => {
    const ang = (-90 + k * 45) * (Math.PI / 180);
    return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)];
  });
  // Négyszög: A1(pts[0]), A2(pts[1]), A4(pts[3]), A7(pts[6])
  const Q = [pts[0], pts[1], pts[3], pts[6]];
  return (
    <svg viewBox="0 0 250 192" role="img" aria-label="Szabályos nyolcszög csúcsai közül kiválasztott négy csúcs alkotta húrnégyszög" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#cbd5e1" strokeWidth={1.3} strokeDasharray="4 3" />
      <polygon points={pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} fill="none" stroke="#94a3b8" strokeWidth={1.4} />
      <polygon points={Q.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} fill={ROSE_BG} fillOpacity={0.5} stroke={ROSE} strokeWidth={2} />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={Q.includes(p) ? 3.8 : 2.3} fill={Q.includes(p) ? ROSE : '#94a3b8'} />
      ))}
      <text x={pts[0][0]} y={pts[0][1] - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>A₁</text>
      <text x={pts[1][0] + 12} y={pts[1][1] - 4} fontSize={11} fontWeight={700} fill={DARK_ROSE}>A₂</text>
      <text x={pts[3][0] + 12} y={pts[3][1] + 12} fontSize={11} fontWeight={700} fill={DARK_ROSE}>A₄</text>
      <text x={pts[6][0] - 18} y={pts[6][1] + 4} fontSize={11} fontWeight={700} fill={DARK_ROSE}>A₇</text>
      <text x={pts[0][0] - 4} y={pts[0][1] + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>?</text>
    </svg>
  );
}
