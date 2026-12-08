/** 11.4 A kör – emelt szintű kvíz ábrák (megoldást nem eláruló, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** Magyar derékszög-jelölés: negyedkörív + benne egy pont. */
function RightAngle({
  vx,
  vy,
  ax,
  ay,
  bx,
  by,
  r = 14,
  color = ROSE,
}: {
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  r?: number;
  color?: string;
}) {
  const la = Math.hypot(ax - vx, ay - vy) || 1;
  const lb = Math.hypot(bx - vx, by - vy) || 1;
  const ux = (ax - vx) / la;
  const uy = (ay - vy) / la;
  const vx2 = (bx - vx) / lb;
  const vy2 = (by - vy) / lb;
  const p1x = vx + r * ux;
  const p1y = vy + r * uy;
  const p2x = vx + r * vx2;
  const p2y = vy + r * vy2;
  const cross = ux * vy2 - uy * vx2;
  const sweep = cross > 0 ? 1 : 0;
  const dotX = vx + 0.37 * r * (ux + vx2);
  const dotY = vy + 0.37 * r * (uy + vy2);
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Érintőszárú kerületi szög: A-ban érintő, AB húrral 64°, ∠AOB = ? */
export function EmeltTangentChordFigure({ maxWidth = 350 }: { maxWidth?: number }) {
  const cx = 175;
  const cy = 104;
  const r = 74;
  // A alul (90°), B jobb-felső (-38°, tehát középponti szög 128°, érintőszárú 64°)
  const ax = cx;
  const ay = cy + r;
  const bAng = (-38 * Math.PI) / 180;
  const bx = cx + r * Math.cos(bAng);
  const by = cy + r * Math.sin(bAng);

  return (
    <svg viewBox="0 0 350 212" role="img" aria-label="A-ban húzott érintő az AB húrral 64 fokot zár be, AOB középponti szög kérdőjeles" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={2} />
      {/* Érintő A-ban vízszintesen */}
      <line x1={65} y1={ay} x2={290} y2={ay} stroke={ROSE} strokeWidth={2.2} />
      {/* Sugarak és húr */}
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2.4} />
      {/* Magyar derékszög OA ⊥ e bal oldalon */}
      <RightAngle vx={ax} vy={ay} ax={cx} ay={cy} bx={65} by={ay} r={14} color={MUTED} />

      <circle cx={cx} cy={cy} r={3.8} fill={DARK_INDIGO} />
      <text x={cx - 16} y={cy - 4} fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <circle cx={ax} cy={ay} r={3.8} fill={ROSE} />
      <text x={ax - 4} y={ay + 18} fontSize={13.5} fontWeight={700} fill={ROSE}>A</text>
      <circle cx={bx} cy={by} r={3.8} fill={PURPLE} />
      <text x={bx + 8} y={by - 4} fontSize={13.5} fontWeight={700} fill={PURPLE}>B</text>

      <text x={ax + 34} y={ay - 8} fontSize={13.5} fontWeight={700} fill={ROSE}>64°</text>
      <text x={cx + 22} y={cy + 20} fontSize={15} fontWeight={700} fill={DARK_PURPLE}>?</text>
      <text x={274} y={ay - 8} fontSize={13} fontWeight={700} fill={ROSE}>e</text>
    </svg>
  );
}

/** 2. Látószögkörív: AB = 10 cm, α = 30°, sugár = ? */
export function EmeltViewingArcFigure({ maxWidth = 350 }: { maxWidth?: number }) {
  const mx = 175;
  const abY = 158;
  const ax = 125;
  const bx = 225;
  // 30° látószög -> középponti 60° -> r = AB = 100, O magassága = 100 * sqrt(3)/2 ≈ 86.6
  const r = 100;
  const oy = abY - 86.6;
  const pAng = (-125 * Math.PI) / 180;
  const px = mx + r * Math.cos(pAng);
  const py = oy + r * Math.sin(pAng);

  return (
    <svg viewBox="0 0 350 205" role="img" aria-label="10 cm-es AB szakasz 30 fokos látószögköríve, a sugár kérdőjeles" style={{ maxWidth }}>
      <path d={`M ${ax} ${abY} A ${r} ${r} 0 1 1 ${bx} ${abY}`} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <line x1={ax} y1={abY} x2={bx} y2={abY} stroke={SLATE} strokeWidth={2.6} />
      <line x1={px} y1={py} x2={ax} y2={abY} stroke={TEAL} strokeWidth={1.8} />
      <line x1={px} y1={py} x2={bx} y2={abY} stroke={TEAL} strokeWidth={1.8} />
      <line x1={mx} y1={oy} x2={bx} y2={abY} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />

      <circle cx={mx} cy={oy} r={3.5} fill={DARK_INDIGO} />
      <text x={mx - 16} y={oy + 4} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <circle cx={px} cy={py} r={3.6} fill={TEAL} />
      <text x={px - 14} y={py - 6} fontSize={13} fontWeight={700} fill={TEAL}>P</text>
      <text x={px + 10} y={py + 30} fontSize={13} fontWeight={700} fill={TEAL}>30°</text>

      <circle cx={ax} cy={abY} r={4} fill="#ffffff" stroke={SLATE} strokeWidth={2} />
      <text x={ax - 16} y={abY + 6} fontSize={13.5} fontWeight={700} fill={SLATE}>A</text>
      <circle cx={bx} cy={abY} r={4} fill="#ffffff" stroke={SLATE} strokeWidth={2} />
      <text x={bx + 8} y={abY + 6} fontSize={13.5} fontWeight={700} fill={SLATE}>B</text>

      <text x={mx} y={abY + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>10 cm</text>
      <text x={(mx + bx) / 2 + 12} y={(oy + abY) / 2} fontSize={14} fontWeight={700} fill={ROSE}>r = ?</text>
    </svg>
  );
}

/** 3. Két kívülről érintkező kör közös külső érintője (R = 9, r = 4, AB = ?, magyar derékszögekkel) */
export function EmeltTwoCirclesTangentFigure({ maxWidth = 380 }: { maxWidth?: number }) {
  // Skála: 1 egység = 7.5 px -> R = 67.5, r = 30, d = 97.5
  // Külső érintő alsó vonal: y = 175
  const r1 = 67.5;
  const r2 = 30;
  const yTan = 175;
  const x1 = 110;
  const y1 = yTan - r1; // 107.5
  const dx = Math.sqrt((r1 + r2) ** 2 - (r1 - r2) ** 2); // sqrt(97.5^2 - 37.5^2) = 90
  const x2 = x1 + dx; // 200
  const y2 = yTan - r2; // 145

  return (
    <svg viewBox="0 0 340 208" role="img" aria-label="9 cm és 4 cm sugarú kívülről érintkező körök közös külső érintőszakasza kérdőjeles" style={{ maxWidth }}>
      <circle cx={x1} cy={y1} r={r1} fill={LILAC} fillOpacity={0.35} stroke={PURPLE} strokeWidth={2} />
      <circle cx={x2} cy={y2} r={r2} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />

      {/* Közös külső érintő */}
      <line x1={40} y1={yTan} x2={295} y2={yTan} stroke={ROSE} strokeWidth={2.4} />
      {/* Centrális */}
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SLATE} strokeWidth={1.8} strokeDasharray="4 3" />
      {/* Érintési sugarak */}
      <line x1={x1} y1={y1} x2={x1} y2={yTan} stroke={PURPLE} strokeWidth={2} />
      <line x1={x2} y1={y2} x2={x2} y2={yTan} stroke={INDIGO} strokeWidth={2} />

      {/* Magyar derékszögek A-nál és B-nél */}
      <RightAngle vx={x1} vy={yTan} ax={x1} ay={y1} bx={x2} by={yTan} r={13} color={ROSE} />
      <RightAngle vx={x2} vy={yTan} ax={x2} ay={y2} bx={x1} by={yTan} r={13} color={ROSE} />

      <circle cx={x1} cy={y1} r={3.5} fill={DARK_PURPLE} />
      <text x={x1 - 24} y={y1 + 4} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>O₁</text>
      <circle cx={x2} cy={y2} r={3.5} fill={DARK_INDIGO} />
      <text x={x2 + 8} y={y2 - 2} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>O₂</text>

      <circle cx={x1} cy={yTan} r={3.5} fill={ROSE} />
      <text x={x1 - 4} y={yTan + 18} fontSize={13} fontWeight={700} fill={ROSE}>A</text>
      <circle cx={x2} cy={yTan} r={3.5} fill={ROSE} />
      <text x={x2 - 4} y={yTan + 18} fontSize={13} fontWeight={700} fill={ROSE}>B</text>

      <text x={x1 - 36} y={(y1 + yTan) / 2 + 4} fontSize={12.5} fontWeight={700} fill={PURPLE}>9 cm</text>
      <text x={x2 + 8} y={(y2 + yTan) / 2 + 4} fontSize={12.5} fontWeight={700} fill={INDIGO}>4 cm</text>
      <text x={(x1 + x2) / 2} y={yTan + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>AB = ?</text>
    </svg>
  );
}

/** 4. Körszelet (r = 6 cm, α = 120°, T_szelet = ?) */
export function EmeltSegmentFigure({ maxWidth = 330 }: { maxWidth?: number }) {
  const cx = 165;
  const cy = 114;
  const r = 78;
  const a1 = (-150 * Math.PI) / 180;
  const a2 = (-30 * Math.PI) / 180;
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);

  return (
    <svg viewBox="0 0 330 206" role="img" aria-label="6 cm sugarú körben 120 fokos középponti szöghöz tartozó körszelet területe kérdőjeles" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />
      <polygon points={`${cx},${cy} ${x1},${y1} ${x2},${y2}`} fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={1.8} />
      <path d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={ROSE_BG} stroke={ROSE} strokeWidth={2.2} />

      <circle cx={cx} cy={cy} r={3.5} fill={DARK_INDIGO} />
      <text x={cx} y={cy + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={cx} y={cy - 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>120°</text>
      <text x={(cx + x2) / 2 + 12} y={(cy + y2) / 2 + 14} fontSize={13} fontWeight={700} fill={INDIGO}>6 cm</text>
      <text x={cx} y={cy - 54} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>T = ?</text>
    </svg>
  );
}

/** 5. Kerületi szög 3. esete (O a szög külsejében, CD átmérő, ∠DCA = 18°, ∠DCB = 53°, ∠AOB = ?) */
export function EmeltProofCaseFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 170;
  const cy = 108;
  const r = 80;
  const pt = (deg: number) => ({
    x: cx + r * Math.cos((deg * Math.PI) / 180),
    y: cy + r * Math.sin((deg * Math.PI) / 180),
  });
  const C = pt(-135);
  const D = pt(45);
  const A = pt(81); // 45 + 36 = 81 -> ∠DCA = 18°
  const B = pt(151); // 45 + 106 = 151 -> ∠DCB = 53°

  return (
    <svg viewBox="0 0 340 212" role="img" aria-label="CD átmérő, O a kerületi szög külsejében, DCA = 18 fok, DCB = 53 fok, AOB kérdőjeles" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={TEAL} strokeWidth={1.8} strokeDasharray="4 3" />
      <line x1={C.x} y1={C.y} x2={A.x} y2={A.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={A.x} y2={A.y} stroke={ROSE} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={2.2} />

      <circle cx={cx} cy={cy} r={3.6} fill={DARK_INDIGO} />
      <text x={cx + 8} y={cy - 4} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <circle cx={C.x} cy={C.y} r={3.6} fill={PURPLE} />
      <text x={C.x - 16} y={C.y - 4} fontSize={13.5} fontWeight={700} fill={PURPLE}>C</text>
      <circle cx={D.x} cy={D.y} r={3.6} fill={TEAL} />
      <text x={D.x + 8} y={D.y + 10} fontSize={13.5} fontWeight={700} fill={TEAL}>D</text>
      <circle cx={A.x} cy={A.y} r={3.6} fill={ROSE} />
      <text x={A.x - 4} y={A.y + 16} fontSize={13.5} fontWeight={700} fill={ROSE}>A</text>
      <circle cx={B.x} cy={B.y} r={3.6} fill={ROSE} />
      <text x={B.x - 18} y={B.y + 8} fontSize={13.5} fontWeight={700} fill={ROSE}>B</text>

      <text x={cx - 24} y={cy + 34} fontSize={15} fontWeight={700} fill={ROSE}>?</text>
      <text x={170} y={204} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        ∠DCA = 18°, ∠DCB = 53° · ∠AOB = ?
      </text>
    </svg>
  );
}
