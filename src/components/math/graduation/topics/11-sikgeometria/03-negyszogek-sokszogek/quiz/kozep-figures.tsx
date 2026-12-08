/** 11.3 Négyszögek és sokszögek – középszintű kvíz ábrák (megoldást nem árulnak el, magyar derékszög-jelöléssel). */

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
  r = 14,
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

/** 1. Húrtrapéz ismeretlen magassággal (magyar derékszög). */
export function KozepTrapezoidHeightFig({ maxWidth = 300 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 300 165" role="img" aria-label="Húrtrapéz 18 cm és 8 cm alapokkal, 13 cm szárral és ismeretlen magassággal" style={{ maxWidth }}>
      <polygon points="35,135 265,135 215,35 85,35" fill={TEAL_BG} fillOpacity={0.45} stroke={TEAL} strokeWidth={2} />
      <line x1={85} y1={35} x2={85} y2={135} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <RightAngle vx={85} vy={135} dx1={1} dy1={0} dx2={0} dy2={-1} r={14} color={ROSE} />
      <text x={150} y={27} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>c = 8 cm</text>
      <text x={150} y={154} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>a = 18 cm</text>
      <text x={45} y={84} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>13 cm</text>
      <text x={255} y={84} textAnchor="start" fontSize={12} fontWeight={700} fill={SLATE}>13 cm</text>
      <text x={94} y={92} fontSize={13} fontWeight={700} fill={DARK_ROSE}>m = ?</text>
    </svg>
  );
}

/** 2. Paralelogramma adott szöggel és ismeretlen szomszédos szöggel. */
export function KozepParallelogramAngleFig({ maxWidth = 290 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 290 150" role="img" aria-label="Paralelogramma 54 fokos szöggel és ismeretlen szomszédos szöggel" style={{ maxWidth }}>
      <polygon points="36,125 204,125 254,32 86,32" fill={LILAC} fillOpacity={0.5} stroke={PURPLE} strokeWidth={2} />
      <path d="M 64 125 A 28 28 0 0 0 49.3 100.3" fill="none" stroke={INDIGO} strokeWidth={2} />
      <path d="M 178 125 A 26 26 0 0 1 216.3 102.1" fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={68} y={114} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>54°</text>
      <text x={182} y={110} fontSize={14} fontWeight={700} fill={DARK_ROSE}>?</text>
      <text x={24} y={134} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={208} y={136} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={260} y={32} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={74} y={30} fontSize={12} fontWeight={700} fill={SLATE}>D</text>
    </svg>
  );
}

/** 3. Rombusz merőleges átlókkal (magyar derékszög), ismeretlen oldallal. */
export function KozepRhombusDiagFig({ maxWidth = 290 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 290 165" role="img" aria-label="Rombusz 12 cm és 16 cm átlókkal, ismeretlen oldallal" style={{ maxWidth }}>
      <polygon points="145,18 248,82 145,146 42,82" fill={ROSE_BG} fillOpacity={0.45} stroke={ROSE} strokeWidth={2} />
      <line x1={145} y1={18} x2={145} y2={146} stroke={PURPLE} strokeWidth={1.7} strokeDasharray="5 3" />
      <line x1={42} y1={82} x2={248} y2={82} stroke={INDIGO} strokeWidth={1.7} strokeDasharray="5 3" />
      <RightAngle vx={145} vy={82} dx1={1} dy1={0} dx2={0} dy2={-1} r={14} color={SLATE} />
      <text x={198} y={97} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>e = 16 cm</text>
      <text x={138} y={55} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>f = 12 cm</text>
      <text x={206} y={44} fontSize={13} fontWeight={700} fill={DARK_ROSE}>a = ?</text>
    </svg>
  );
}

/** 4. Deltoid merőleges átlókkal (magyar derékszög), ismeretlen oldalszöggel. */
export function KozepKiteAnglesFig({ maxWidth = 260 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 260 175" role="img" aria-label="Deltoid 70 fokos és 50 fokos tengelyen lévő szögekkel és ismeretlen szemközti szöggel" style={{ maxWidth }}>
      <polygon points="130,18 205,76 130,160 55,76" fill={AMBER_BG} fillOpacity={0.45} stroke={AMBER} strokeWidth={2} />
      <line x1={130} y1={18} x2={130} y2={160} stroke={PURPLE} strokeWidth={1.5} strokeDasharray="5 3" />
      <line x1={55} y1={76} x2={205} y2={76} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="5 3" />
      <RightAngle vx={130} vy={76} dx1={1} dy1={0} dx2={0} dy2={-1} r={12} color={SLATE} />
      <text x={130} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>70°</text>
      <text x={130} y={142} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>50°</text>
      <text x={72} y={80} fontSize={14} fontWeight={700} fill={DARK_ROSE}>?</text>
      <text x={182} y={80} fontSize={14} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 5. Szabályos sokszög részlete: 144 fokos belső szög, ismeretlen külső szög és oldalszám. */
export function KozepRegularExtAngleFig({ maxWidth = 290 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 290 145" role="img" aria-label="Szabályos sokszög részlete 144 fokos belső szöggel és ismeretlen külső szöggel" style={{ maxWidth }}>
      {/* Három oldal részlete */}
      <polyline points="32,76 82,115 180,115 224,62" fill={INDIGO_BG} fillOpacity={0.3} stroke={INDIGO} strokeWidth={2.2} />
      {/* Meghosszabbított oldal */}
      <line x1={180} y1={115} x2={265} y2={115} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      {/* Belső szög ív */}
      <path d="M 152 115 A 28 28 0 0 1 198 93.3" fill="none" stroke={TEAL} strokeWidth={2} />
      {/* Külső szög ív */}
      <path d="M 212 115 A 32 32 0 0 0 200.5 90.3" fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={156} y={96} fontSize={12} fontWeight={700} fill={DARK_TEAL}>144°</text>
      <text x={225} y={102} fontSize={13} fontWeight={700} fill={DARK_ROSE}>β = ?</text>
      <text x={145} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Szabályos n-szög (n = ?)</text>
    </svg>
  );
}
