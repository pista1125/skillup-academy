/** 11.7 Síkidomok kerülete és területe – emelt szintű kvíz ábrák (megoldást nem eláruló, magyar derékszöggel). */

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
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const SLATE = '#334155';

function RightAngle({
  vx,
  vy,
  dx1,
  dy1,
  dx2,
  dy2,
  r = 11,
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

/** 1. Közös magasságú háromszög-felosztás (AD : DB = 2 : 3). */
export function EmeltCommonHeightFigure() {
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="ABC háromszög, ahol az AB oldalon a D pont 2:3 arányban osztja az oldalt">
      <polygon points="32,122 118,122 162,24" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <polygon points="118,122 248,122 162,24" fill={TEAL_BG} stroke={TEAL} strokeWidth={2} strokeLinejoin="round" />
      <line x1={162} y1={24} x2={162} y2={122} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngle vx={162} vy={122} dx1={0} dy1={-1} dx2={1} dy2={0} r={11} color={ROSE} />
      <text x={22} y={128} fontSize={11.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={118} y={139} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>D</text>
      <text x={254} y={128} fontSize={11.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={162} y={17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={75} y={138} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>2x</text>
      <text x={184} y={138} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>3x</text>
      <text x={96} y={98} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>?</text>
    </svg>
  );
}

/** 2. Trapéz átlói által létrehozott négy háromszög (T₁ = 25, T₂ = 9, T = ?). */
export function EmeltTrapezoidDiagsFigure() {
  // A=(34,126), B=(246,126), C=(196,26), D=(84,26) -> a=212, c=112
  // M: AC és BD metszéspontja: t = 212 / (212+112) = 0.654 -> Mx = 140, My = 60.6
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="Trapéz átlói által létrehozott négy háromszög, az alsó területe 25, a felsőé 9">
      <polygon points="34,126 246,126 140,60.6" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <polygon points="84,26 196,26 140,60.6" fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <polygon points="34,126 84,26 140,60.6" fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <polygon points="246,126 196,26 140,60.6" fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <line x1={34} y1={126} x2={196} y2={26} stroke={SLATE} strokeWidth={1.6} />
      <line x1={246} y1={126} x2={84} y2={26} stroke={SLATE} strokeWidth={1.6} />
      <text x={140} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>25 cm²</text>
      <text x={140} y={45} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>9 cm²</text>
      <text x={84} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>?</text>
      <text x={196} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>?</text>
    </svg>
  );
}

/** 3. Párhuzamos egyenessel levágott háromszög és trapéz (CD : DA = 2 : 1). */
export function EmeltParallelCutFigure() {
  // C=(140,20), A=(44,128), B=(236,128)
  // D = C + (2/3)(A-C) = (76, 92), E = C + (2/3)(B-C) = (204, 92)
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="ABC háromszögben DE párhuzamos AB-vel, CD:DA = 2:1, a maradó trapéz területe kérdéses">
      <polygon points="140,20 76,92 204,92" fill={LILAC} stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
      <polygon points="76,92 204,92 236,128 44,128" fill={AMBER_BG} stroke={AMBER} strokeWidth={2} strokeLinejoin="round" />
      <text x={140} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={32} y={133} fontSize={11.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={242} y={133} fontSize={11.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={62} y={94} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>D</text>
      <text x={210} y={94} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>E</text>
      <text x={94} y={56} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>2</text>
      <text x={48} y={114} fontSize={11} fontWeight={700} fill={SLATE}>1</text>
      <text x={140} y={116} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>T = ?</text>
    </svg>
  );
}

/** 4. Érintő húrtrapéz a = 16 cm, c = 4 cm, beírt kör r = ?. */
export function EmeltTangentialTrapFigure() {
  // O=(140, 76), r=44 -> y_top=32, y_bot=120
  // a=16, c=4 -> arány 4:1, tehát fél-alapok 88 és 22 -> A=(52,120), B=(228,120), C=(162,32), D=(118,32)
  // Ellenőrzés: m = 88, fél-különbség = 66, szár = hypot(66, 88) = 110; fél-összeg = (176+44)/2 = 110! Pontosan érintő húrtrapéz!
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="Érintő húrtrapéz 16 cm és 4 cm alapokkal és a beírt körrel">
      <polygon points="52,120 228,120 162,32 118,32" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx={140} cy={76} r={44} fill="#ffffff" fillOpacity={0.75} stroke={ROSE} strokeWidth={2} />
      <line x1={140} y1={76} x2={140} y2={120} stroke={ROSE} strokeWidth={1.8} />
      <RightAngle vx={140} vy={120} dx1={0} dy1={-1} dx2={1} dy2={0} r={10} color={ROSE} />
      <circle cx={140} cy={76} r={2.6} fill={ROSE} />
      <text x={149} y={102} fontSize={12} fontWeight={700} fill={DARK_ROSE}>r = ?</text>
      <text x={140} y={138} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a = 16 cm</text>
      <text x={140} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>c = 4 cm</text>
    </svg>
  );
}

/** 5. 13, 14, 15 oldalú háromszög beírt körrel (r = ?). */
export function EmeltHeronInradiusFigure() {
  // Skála: 11 px/cm -> c=15 -> 165 px: A=(58, 126), B=(223, 126)
  // C=(58 + 5*11, 126 - 12*11) -> 5-12-13 és 9-12-15! (5+9=14 -> b=14 legyen alul!)
  // Legyen alul b=14 -> 168 px (12 px/cm): A=(56, 128), B=(224, 128), m=12 -> 144 (túl magas), legyen 9 px/cm:
  // b=14 -> 126 px: A=(77, 128), B=(203, 128), C=(77 + 5*9, 128 - 12*9) = (122, 20)
  // Ellenőrzés: AC = 13*9 = 117, BC = 15*9 = 135, AB = 14*9 = 126.
  // Beírt kör sugara: r = 4*9 = 36 px!
  // Ix = (15*77 + 13*203 + 14*122)/42 = (1155 + 2639 + 1708)/42 = 5502/42 = 131, Iy = 128 - 36 = 92!
  return (
    <svg viewBox="0 0 280 148" style={{ maxWidth: 280, width: '100%' }} className="mx-auto block" role="img" aria-label="13 cm, 14 cm és 15 cm oldalú háromszög beírt körrel, amelynek sugara kérdéses">
      <polygon points="77,128 203,128 122,20" fill={TEAL_BG} stroke={TEAL} strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx={131} cy={92} r={36} fill="#ffffff" fillOpacity={0.78} stroke={PURPLE} strokeWidth={2} />
      <line x1={131} y1={92} x2={131} y2={128} stroke={PURPLE} strokeWidth={1.8} />
      <RightAngle vx={131} vy={128} dx1={0} dy1={-1} dx2={1} dy2={0} r={10} color={PURPLE} />
      <circle cx={131} cy={92} r={2.6} fill={PURPLE} />
      <text x={140} y={114} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r = ?</text>
      <text x={140} y={143} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>14 cm</text>
      <text x={82} y={74} fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>13 cm</text>
      <text x={174} y={74} fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>15 cm</text>
    </svg>
  );
}
