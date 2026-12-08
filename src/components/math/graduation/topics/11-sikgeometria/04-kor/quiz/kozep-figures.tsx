/** 11.4 A kör – középszintű kvíz ábrák (megoldást nem eláruló, magyar derékszög-jelöléssel). */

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

/** 1. Thalész-tétel szögszámítás (AB átmérő, ∠CAB = 32°, ∠ABC = ?) */
export function QuizThalesAngleFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 170;
  const cy = 115;
  const r = 80;
  const ax = cx - r;
  const bx = cx + r;
  // C pont a felső íven: -64° (így ∠CAB = 32° pontosan!)
  const cAng = (-64 * Math.PI) / 180;
  const cX = cx + r * Math.cos(cAng);
  const cY = cy + r * Math.sin(cAng);

  return (
    <svg viewBox="0 0 340 210" role="img" aria-label="AB átmérőjű kör, C a köríven, CAB szög 32 fok, ABC szög kérdőjeles" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.25} stroke={INDIGO} strokeWidth={2} />
      <line x1={ax} y1={cy} x2={bx} y2={cy} stroke={SLATE} strokeWidth={2.2} />
      <line x1={ax} y1={cy} x2={cX} y2={cY} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={bx} y1={cy} x2={cX} y2={cY} stroke={PURPLE} strokeWidth={2.2} />

      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <text x={cx - 4} y={cy + 18} fontSize={13} fontWeight={700} fill={SLATE}>O</text>

      <circle cx={ax} cy={cy} r={3.8} fill={DARK_INDIGO} />
      <text x={ax - 16} y={cy + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>A</text>

      <circle cx={bx} cy={cy} r={3.8} fill={DARK_INDIGO} />
      <text x={bx + 8} y={cy + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>B</text>

      <circle cx={cX} cy={cY} r={3.8} fill={PURPLE} />
      <text x={cX + 6} y={cY - 8} fontSize={14} fontWeight={700} fill={PURPLE}>C</text>

      <text x={ax + 34} y={cy - 8} fontSize={13} fontWeight={700} fill={TEAL}>32°</text>
      <text x={bx - 30} y={cy - 10} fontSize={15} fontWeight={700} fill={ROSE}>?</text>
    </svg>
  );
}

/** 2. Középponti és kerületi szög (∠AOB = 136°, ∠ACB = ?) */
export function QuizCentralInscribedFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 170;
  const cy = 112;
  const r = 82;
  // A: 158°, B: 22° (különbség 136°)
  const aAng = (158 * Math.PI) / 180;
  const bAng = (22 * Math.PI) / 180;
  const ax = cx + r * Math.cos(aAng);
  const ay = cy + r * Math.sin(aAng);
  const bx = cx + r * Math.cos(bAng);
  const by = cy + r * Math.sin(bAng);
  const cAng = (-108 * Math.PI) / 180;
  const cX = cx + r * Math.cos(cAng);
  const cY = cy + r * Math.sin(cAng);

  return (
    <svg viewBox="0 0 340 218" role="img" aria-label="Középponti szög 136 fok, ugyanarra az ívre néző kerületi szög kérdőjeles" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={2} />
      <path d={`M ${bx} ${by} A ${r} ${r} 0 0 1 ${ax} ${ay}`} fill="none" stroke={ROSE} strokeWidth={3.5} />

      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={ROSE} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={ROSE} strokeWidth={2} />
      <line x1={cX} y1={cY} x2={ax} y2={ay} stroke={PURPLE} strokeWidth={2} />
      <line x1={cX} y1={cY} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2} />

      <circle cx={cx} cy={cy} r={3.8} fill={DARK_INDIGO} />
      <text x={cx - 16} y={cy - 6} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={cx} y={cy + 36} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>136°</text>

      <circle cx={ax} cy={ay} r={3.8} fill={ROSE} />
      <text x={ax - 16} y={ay + 12} fontSize={14} fontWeight={700} fill={ROSE}>A</text>
      <circle cx={bx} cy={by} r={3.8} fill={ROSE} />
      <text x={bx + 8} y={by + 12} fontSize={14} fontWeight={700} fill={ROSE}>B</text>
      <circle cx={cX} cy={cY} r={3.8} fill={PURPLE} />
      <text x={cX - 14} y={cY - 8} fontSize={14} fontWeight={700} fill={PURPLE}>C</text>
      <text x={cX + 8} y={cY + 34} fontSize={15} fontWeight={700} fill={DARK_PURPLE}>?</text>
    </svg>
  );
}

/** 3. Érintőszakasz hossza (r = 6 cm, OP = 10 cm, PT = ?, magyar derékszög T-nél) */
export function QuizTangentLengthFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const ox = 115;
  const oy = 110;
  const r = 64;
  const px = 295;
  const py = 110;
  const phi = Math.acos(r / (px - ox));
  const tx = ox + r * Math.cos(-phi);
  const ty = oy + r * Math.sin(-phi);

  return (
    <svg viewBox="0 0 340 205" role="img" aria-label="6 cm sugarú kör, OP = 10 cm, T érintési pontban derékszög, PT érintőszakasz kérdőjeles" style={{ maxWidth }}>
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.25} stroke={INDIGO} strokeWidth={2} />
      <line x1={ox} y1={oy} x2={px} y2={py} stroke={SLATE} strokeWidth={2} />
      <line x1={ox} y1={oy} x2={tx} y2={ty} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={px} y1={py} x2={tx} y2={ty} stroke={PURPLE} strokeWidth={2.4} />
      <RightAngle vx={tx} vy={ty} ax={ox} ay={oy} bx={px} by={py} r={14} color={ROSE} />

      <circle cx={ox} cy={oy} r={3.8} fill={DARK_INDIGO} />
      <text x={ox - 16} y={oy + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <circle cx={tx} cy={ty} r={3.8} fill={PURPLE} />
      <text x={tx - 2} y={ty - 10} fontSize={14} fontWeight={700} fill={PURPLE}>T</text>
      <circle cx={px} cy={py} r={3.8} fill={ROSE} />
      <text x={px + 8} y={py + 5} fontSize={14} fontWeight={700} fill={ROSE}>P</text>

      <text x={(ox + tx) / 2 - 28} y={(oy + ty) / 2} fontSize={13} fontWeight={700} fill={INDIGO}>6 cm</text>
      <text x={(ox + px) / 2} y={oy + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>10 cm</text>
      <text x={(px + tx) / 2 + 8} y={(py + ty) / 2 - 8} fontSize={15} fontWeight={700} fill={ROSE}>?</text>
    </svg>
  );
}

/** 4. Húr távolsága a középponttól (r = 10 cm, OF = 6 cm, AB = ?, magyar derékszög F-nél) */
export function QuizChordDistFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 170;
  const cy = 108;
  const r = 82;
  const dist = 49; // 6/10 * 82
  const half = Math.sqrt(r * r - dist * dist);
  const fy = cy + dist;
  const ax = cx - half;
  const bx = cx + half;

  return (
    <svg viewBox="0 0 340 212" role="img" aria-label="10 cm sugarú körben a húr 6 cm-re van a középponttól, a húr hossza kérdőjeles" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={2} />
      <line x1={ax} y1={fy} x2={bx} y2={fy} stroke={PURPLE} strokeWidth={2.6} />
      <line x1={cx} y1={cy} x2={cx} y2={fy} stroke={TEAL} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={ax} y2={fy} stroke={INDIGO} strokeWidth={2} strokeDasharray="4 3" />
      <RightAngle vx={cx} vy={fy} ax={cx} ay={cy} bx={bx} by={fy} r={14} color={TEAL} />

      <circle cx={cx} cy={cy} r={3.8} fill={DARK_INDIGO} />
      <text x={cx - 4} y={cy - 10} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <circle cx={cx} cy={fy} r={3.2} fill={TEAL} />
      <text x={cx + 8} y={fy - 4} fontSize={12} fontWeight={700} fill={TEAL}>F</text>
      <circle cx={ax} cy={fy} r={3.8} fill={PURPLE} />
      <text x={ax - 16} y={fy + 12} fontSize={14} fontWeight={700} fill={PURPLE}>A</text>
      <circle cx={bx} cy={fy} r={3.8} fill={PURPLE} />
      <text x={bx + 8} y={fy + 12} fontSize={14} fontWeight={700} fill={PURPLE}>B</text>

      <text x={(cx + ax) / 2 - 22} y={(cy + fy) / 2 - 4} fontSize={13} fontWeight={700} fill={INDIGO}>10 cm</text>
      <text x={cx + 8} y={(cy + fy) / 2 + 4} fontSize={13} fontWeight={700} fill={TEAL}>6 cm</text>
      <text x={cx} y={fy + 22} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>AB = ?</text>
    </svg>
  );
}

/** 5. Körgyűrű területe (R = 7 cm, r = 5 cm, T = ?) */
export function QuizAnnulusFigure({ maxWidth = 320 }: { maxWidth?: number }) {
  const cx = 160;
  const cy = 104;
  const R = 78;
  const rInner = 52;

  return (
    <svg viewBox="0 0 320 208" role="img" aria-label="Körgyűrű 7 cm külső és 5 cm belső sugárral, területe kérdőjeles" style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={R} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={rInner} fill="#ffffff" stroke={INDIGO} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={cx + R * Math.cos((-25 * Math.PI) / 180)} y2={cy + R * Math.sin((-25 * Math.PI) / 180)} stroke={PURPLE} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={cx + rInner * Math.cos((35 * Math.PI) / 180)} y2={cy + rInner * Math.sin((35 * Math.PI) / 180)} stroke={INDIGO} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={3.5} fill={DARK_INDIGO} />

      <text x={cx + 28} y={cy - 24} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>R = 7 cm</text>
      <text x={cx + 8} y={cy + 28} fontSize={13} fontWeight={700} fill={INDIGO}>r = 5 cm</text>
      <text x={cx - 46} y={cy - 44} fontSize={14} fontWeight={700} fill={ROSE}>T = ?</text>
      <text x={cx} y={198} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={MUTED}>
        Körgyűrű területe (π-vel kifejezve)
      </text>
    </svg>
  );
}
