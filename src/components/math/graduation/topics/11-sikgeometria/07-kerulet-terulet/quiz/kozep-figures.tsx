/** 11.7 Síkidomok kerülete és területe – középszintű kvíz ábrák (megoldást nem eláruló, magyar derékszöggel). */

const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const DARK_INDIGO = '#312e81';
const PURPLE = '#7c3aed';
const LILAC = '#ede9fe';
const DARK_PURPLE = '#4c1d95';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const DARK_ROSE = '#9f1239';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const DARK_TEAL = '#115e59';
const SLATE = '#334155';
const MUTED = '#64748b';

function RightAngle({
  vx,
  vy,
  dx1,
  dy1,
  dx2,
  dy2,
  r = 12,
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
  const len1 = Math.hypot(dx1, dy1) || 1;
  const len2 = Math.hypot(dx2, dy2) || 1;
  const ux1 = dx1 / len1;
  const uy1 = dy1 / len1;
  const ux2 = dx2 / len2;
  const uy2 = dy2 / len2;
  const x1 = vx + r * ux1;
  const y1 = vy + r * uy1;
  const x2 = vx + r * ux2;
  const y2 = vy + r * uy2;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross >= 0 ? 1 : 0;
  const bx = ux1 + ux2;
  const by = uy1 + uy2;
  const blen = Math.hypot(bx, by) || 1;
  const dotX = vx + (r * 0.54 * bx) / blen;
  const dotY = vy + (r * 0.54 * by) / blen;
  return (
    <g>
      <path d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`} fill="none" stroke={color} strokeWidth={1.6} />
      <circle cx={dotX.toFixed(1)} cy={dotY.toFixed(1)} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Trapéz alapokkal és magassággal (T = ?). */
export function KozepTrapezoidFigure() {
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="Trapéz 14 cm és 8 cm alapokkal, 6 cm magassággal">
      <polygon points="36,120 244,120 206,36 86,36" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={86} y1={36} x2={86} y2={120} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <RightAngle vx={86} vy={120} dx1={0} dy1={-1} dx2={1} dy2={0} r={12} color={ROSE} />
      <text x={140} y={138} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a = 14 cm</text>
      <text x={146} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>c = 8 cm</text>
      <text x={96} y={84} fontSize={11.5} fontWeight={700} fill={ROSE}>m = 6 cm</text>
      <text x={165} y={84} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>T = ?</text>
    </svg>
  );
}

/** 2. Rombusz két merőleges átlóval (T = ?). */
export function KozepRhombusFigure() {
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="Rombusz 10 cm és 24 cm hosszú merőleges átlókkal">
      <polygon points="140,18 250,74 140,130 30,74" fill={LILAC} stroke={PURPLE} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={140} y1={18} x2={140} y2={130} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />
      <line x1={30} y1={74} x2={250} y2={74} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <RightAngle vx={140} vy={74} dx1={1} dy1={0} dx2={0} dy2={-1} r={12} color={SLATE} />
      <text x={150} y={46} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>e = 10 cm</text>
      <text x={198} y={67} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>f = 24 cm</text>
      <text x={94} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>T = ?</text>
    </svg>
  );
}

/** 3. Körcikk 120° középponti szöggel, r = 6 cm (T = ?). */
export function KozepSectorFigure() {
  const cx = 140;
  const cy = 98;
  const r = 64;
  const a1 = (-150 * Math.PI) / 180;
  const a2 = (-30 * Math.PI) / 180;
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="6 cm sugarú, 120 fokos körcikk">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d={`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`} fill={TEAL_BG} stroke={TEAL} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={2.8} fill={SLATE} />
      <text x={cx} y={cy - 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>120°</text>
      <text x={cx + 38} y={cy - 8} fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>r = 6 cm</text>
      <text x={cx} y={cy - 40} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>T = ?</text>
    </svg>
  );
}

/** 4. Téglalap + egyik oldalán félkör (összetett síkidom). */
export function KozepCompositeRectSemicircleFigure() {
  // Téglalap: (44, 34) -> width=130, height=80; jobb oldalon félkör r=40
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="10 cm-szer 6 cm-es téglalap, amelynek egyik 6 cm-es oldalához félkör csatlakozik">
      <path d="M 44 34 L 174 34 A 40 40 0 0 1 174 114 L 44 114 Z" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={174} y1={34} x2={174} y2={114} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 3" />
      <RightAngle vx={44} vy={34} dx1={1} dy1={0} dx2={0} dy2={1} r={11} color={SLATE} />
      <RightAngle vx={44} vy={114} dx1={1} dy1={0} dx2={0} dy2={-1} r={11} color={SLATE} />
      <text x={109} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>10 cm</text>
      <text x={24} y={78} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>6 cm</text>
      <text x={109} y={79} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>K = ?</text>
    </svg>
  );
}

/** 5. Körgyűrű R = 7 cm és r = 3 cm sugarakkal (T = ?). */
export function KozepRingFigure() {
  const cx = 140;
  const cy = 74;
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="Körgyűrű 7 cm külső és 3 cm belső sugárral">
      <circle cx={cx} cy={cy} r={58} fill={ROSE_BG} stroke={ROSE} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={26} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={2.6} fill={SLATE} />
      <line x1={cx} y1={cy} x2={cx + 58} y2={cy} stroke={ROSE} strokeWidth={1.8} />
      <line x1={cx} y1={cy} x2={cx - 18.4} y2={cy - 18.4} stroke={PURPLE} strokeWidth={1.8} />
      <text x={cx + 38} y={cy - 6} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>R = 7</text>
      <text x={cx - 16} y={cy - 22} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>r = 3</text>
      <text x={cx} y={cy + 46} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>T = ?</text>
    </svg>
  );
}
