/** 11.2 Háromszögek – emelt szintű kvízábrák (megoldást nem eláruló, magyar derékszöggel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER_BG = '#fef3c7';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';

/** Magyar derékszög-jelölés: negyedkörív + benne egy pont. */
function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 12,
  color = SLATE,
) {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;
  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={vx + 0.38 * r * (uAx + uBx)} cy={vy + 0.38 * r * (uAy + uBy)} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív segédfüggvény. */
function angleArc(vx: number, vy: number, ax: number, ay: number, bx: number, by: number, r: number, color: string, fill = 'none') {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;
  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
  return (
    <g>
      {fill !== 'none' && (
        <path
          d={`M ${vx.toFixed(1)} ${vy.toFixed(1)} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.45}
        />
      )}
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
    </g>
  );
}

/** 1. Szögfelezőtétel: BD = ? */
export function QuizEmeltAngleBisectorFigure() {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label="Háromszög belső szögfelezővel és adott oldalhosszakkal" style={{ maxWidth: 320 }}>
      <rect x={4} y={4} width={312} height={172} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      {/* A(36,144), B(284,144), C(214,34); D(191,144) */}
      <polygon points="36,144 284,144 214,34" fill={LILAC} fillOpacity={0.28} stroke={SLATE} strokeWidth={2} />
      <line x1={214} y1={34} x2={191} y2={144} stroke={ROSE} strokeWidth={2.2} />

      {angleArc(214, 34, 36, 144, 191, 144, 22, ROSE, ROSE_BG)}
      {angleArc(214, 34, 191, 144, 284, 144, 26, ROSE, ROSE_BG)}

      <text x={110} y={82} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>b = 15</text>
      <text x={256} y={82} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>a = 9</text>
      <text x={238} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>BD = ?</text>
      <text x={114} y={160} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>AB = 16</text>

      <circle cx={191} cy={144} r={3.5} fill={ROSE} />
      <text x={26} y={154} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={288} y={154} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={214} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={191} y={162} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>D</text>
    </svg>
  );
}

/** 2. Merőleges súlyvonalak: AB = ? */
export function QuizEmeltPerpMediansFigure() {
  // S(150, 108), AS = 72 balra-le (-60, 40) -> A(90, 148); BS = 96 jobbra-le (53.3, 80)?
  // Legyen S(148, 100), irányok: AS(-54, 42) és BS(42, 54) -> dot = -2268 + 2268 = 0! Exact 90°!
  // A(94, 142), B(190, 154)
  // Fa = S + (S - A)/2 = (175, 79), Fb = S + (S - B)/2 = (127, 73)
  // C = 2*Fa - B = (350 - 190, 158 - 154)? Wait: C = A + B - ... S = (A+B+C)/3 -> C = 3S - A - B = (444-94-190, 300-142-154) = (160, 4) -> shift down by +22!
  // Shifted +22: S(148, 122), A(94, 164), B(190, 176)? Too low for 180. Scale by 0.75:
  // S(150, 112), A(102, 148) [vec SA=(-48,36), len=60], B(198, 176)? Wait perp to (-48,36) is (36,48) -> len 60, scale 1.2 -> (43.2, 57.6) too low.
  // Rotate so AB is horizontal! S(150, 104), AS length 48, BS length 64 (3:4:5, AB = 80).
  // Angle of AS: 3-4-5 right triangle with hypotenuse AB horizontal!
  // Let A(70, 148), B(230, 148) (AB = 160). Right triangle ABS with AS = 96, BS = 128!
  // Projection of S on AB: x = 70 + 96^2 / 160 = 70 + 57.6 = 127.6, y = 148 - (96*128)/160 = 148 - 76.8 = 71.2!
  // Check C = 3S - A - B = (3*127.6 - 300, 3*71.2 - 296) = (82.8, -82.4) -> C is off-screen if AB=160!
  // Scale down by 0.5: AB = 80: A(100, 154), B(180, 154), S(128.8, 115.6), C(3*128.8 - 280, 3*115.6 - 308) = (106.4, 38.8)!
  // Check Fa = (B+C)/2 = (143.2, 96.4), Fb = (A+C)/2 = (103.2, 96.4)!
  // Check SA = (-28.8, 38.4), SB = (51.2, 38.4), dot = -1474.56 + 1474.56 = 0! EXACT 90°!
  return (
    <svg viewBox="0 0 300 180" role="img" aria-label="Háromszög két egymásra merőleges súlyvonallal" style={{ maxWidth: 300 }}>
      <rect x={4} y={4} width={292} height={172} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="100,154 180,154 106.4,38.8" fill={INDIGO_BG} fillOpacity={0.28} stroke={SLATE} strokeWidth={2} />

      <line x1={100} y1={154} x2={143.2} y2={96.4} stroke={PURPLE} strokeWidth={2} />
      <line x1={180} y1={154} x2={103.2} y2={96.4} stroke={EMERALD} strokeWidth={2} />
      {rightAngleMark(128.8, 115.6, 100, 154, 180, 154, 11, ROSE)}

      <circle cx={128.8} cy={115.6} r={3.8} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <text x={129} y={104} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>S</text>

      <text x={140} y={169} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>AB = ?</text>
      <text x={242} y={54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        s<tspan dy={3} fontSize={8.5}>a</tspan>
        <tspan dy={-3}> = 9 cm</tspan>
      </text>
      <text x={242} y={74} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        s<tspan dy={3} fontSize={8.5}>b</tspan>
        <tspan dy={-3}> = 12 cm</tspan>
      </text>

      <text x={88} y={162} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={184} y={162} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={106} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
    </svg>
  );
}

/** 3. Pitagorasz átdarabolásos négyzet */
export function QuizEmeltPythagorasProofFigure() {
  return (
    <svg viewBox="0 0 280 180" role="img" aria-label="Pitagorasz-tétel átdarabolásos ábrája belső négyzettel" style={{ maxWidth: 280 }}>
      <rect x={4} y={4} width={272} height={172} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      {/* Külső négyzet: (76, 22), méret 126 = 54 + 72 (3:4 arány) */}
      <rect x={76} y={22} width={126} height={126} fill={AMBER_BG} fillOpacity={0.4} stroke={SLATE} strokeWidth={2} />
      <polygon points="130,22 202,76 148,148 76,94" fill={LILAC} fillOpacity={0.85} stroke={PURPLE} strokeWidth={2} />

      {rightAngleMark(76, 22, 130, 22, 76, 94, 10, SLATE)}
      {rightAngleMark(202, 22, 202, 76, 130, 22, 10, SLATE)}
      {rightAngleMark(202, 148, 148, 148, 202, 76, 10, SLATE)}
      {rightAngleMark(76, 148, 76, 94, 148, 148, 10, SLATE)}
      {rightAngleMark(130, 22, 202, 76, 76, 94, 10, PURPLE)}

      <text x={139} y={90} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>T = ?</text>
      <text x={103} y={17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>3</text>
      <text x={166} y={17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>4</text>
      <text x={66} y={60} textAnchor="end" fontSize={11.5} fontWeight={700} fill={SLATE}>4</text>
      <text x={66} y={124} textAnchor="end" fontSize={11.5} fontWeight={700} fill={SLATE}>3</text>
    </svg>
  );
}

/** 4. Derékszögű háromszög szögfelezője az átfogóra */
export function QuizEmeltRightBisectorFigure() {
  // C(56, 148), A(236, 148), B(56, 36); a = BC = 112 (6), b = AC = 180 (8)
  // D az AB-n: BD/DA = 6/8 = 3/4 -> D = B + (3/7)*(A-B) = (56 + 77.1, 36 + 48) = (133.1, 84)
  return (
    <svg viewBox="0 0 300 180" role="img" aria-label="Derékszögű háromszög a derékszög belső szögfelezőjével" style={{ maxWidth: 300 }}>
      <rect x={4} y={4} width={292} height={172} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="56,148 236,148 56,36" fill={EMERALD_BG} fillOpacity={0.25} stroke={SLATE} strokeWidth={2} />
      {rightAngleMark(56, 148, 236, 148, 56, 36, 13, SLATE)}
      <line x1={56} y1={148} x2={133.1} y2={84} stroke={ROSE} strokeWidth={2.2} />

      <circle cx={133.1} cy={84} r={3.5} fill={ROSE} />
      <text x={144} y={76} fontSize={12} fontWeight={700} fill={DARK_ROSE}>D</text>
      <text x={108} y={54} fontSize={12.5} fontWeight={700} fill={ROSE}>BD = ?</text>

      <text x={35} y={96} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>6 cm</text>
      <text x={146} y={166} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>8 cm</text>
      <text x={45} y={158} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={242} y={158} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={45} y={34} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
    </svg>
  );
}

/** 5. Magasságpont bizonyításának segédháromszöge */
export function QuizEmeltOrthocenterProofFigure() {
  // Nagy A'B'C': A'(150, 162), B'(256, 36), C'(44, 36)
  // Felezőpontok (ABC): C(150, 36), A(97, 99), B(203, 99)
  return (
    <svg viewBox="0 0 300 180" role="img" aria-label="Párhuzamosokkal kiegészített nagy háromszög a magasságpont bizonyításához" style={{ maxWidth: 300 }}>
      <rect x={4} y={4} width={292} height={172} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="150,162 256,36 44,36" fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 3" />
      <polygon points="97,99 203,99 150,36" fill={LILAC} fillOpacity={0.6} stroke={SLATE} strokeWidth={2} />

      {/* C-ből induló magasság (merőleges AB-re és C'B'-re is!) */}
      <line x1={150} y1={36} x2={150} y2={116} stroke={ROSE} strokeWidth={2} />
      {rightAngleMark(150, 99, 203, 99, 150, 36, 11, ROSE)}
      {rightAngleMark(150, 36, 256, 36, 150, 99, 11, INDIGO)}

      <text x={85} y={104} fontSize={11.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={208} y={104} fontSize={11.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={150} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>C</text>
      <text x={150} y={174} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>A′</text>
      <text x={262} y={36} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>B′</text>
      <text x={32} y={36} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>C′</text>
    </svg>
  );
}
