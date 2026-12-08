/** 11.5 Egybevágósági transzformációk, szimmetria – középszintű kvíz ábrák (megoldást nem eláruló, magyar derékszöggel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';

function RightAngle({
  vx,
  vy,
  ax,
  ay,
  bx,
  by,
  r = 12,
  color = SLATE,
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
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Tengelyes tükrözés az x = 2 egyenesre: P(-1; 3) -> P′(?) */
export function QuizAxialMirrorFigure() {
  const tx = 180;
  const px = 90;
  const py = 74;
  const qx = 270;
  return (
    <svg
      viewBox="0 0 360 155"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="A P(−1; 3) pont tükrözése az x = 2 egyenesre, merőleges segédvonallal és kérdőjellel jelölt képponttal."
    >
      <line x1={tx} y1={16} x2={tx} y2={140} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <text x={tx + 8} y={30} fontSize={12.5} fontWeight={700} fill={ROSE}>
        t: x = 2
      </text>

      <line x1={px} y1={py} x2={qx} y2={py} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
      <RightAngle vx={tx} vy={py} ax={px} ay={py} bx={tx} by={py + 40} r={12} color={ROSE} />

      <circle cx={px} cy={py} r={4.5} fill={PURPLE} />
      <text x={px - 28} y={py - 12} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        P(−1; 3)
      </text>

      <circle cx={qx} cy={py} r={4.5} fill={TEAL} stroke={TEAL} fillOpacity={0.25} strokeWidth={1.8} />
      <text x={qx - 14} y={py - 12} fontSize={12.5} fontWeight={700} fill={TEAL}>
        P′(?)
      </text>
    </svg>
  );
}

/** 2. Középpontos tükrözés K(3; 2)-re: A(1; 5) -> A′(?) */
export function QuizCentralPointFigure() {
  const A = { x: 86, y: 42 };
  const K = { x: 180, y: 82 };
  const Ap = { x: 274, y: 122 };
  return (
    <svg
      viewBox="0 0 360 155"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="Az A(1; 5) pont középpontos tükrözése a K(3; 2) pontra, a képpont kérdőjellel jelölve."
    >
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 4" />
      <circle cx={A.x} cy={A.y} r={4.5} fill={PURPLE} />
      <text x={A.x - 10} y={A.y - 12} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        A(1; 5)
      </text>

      <circle cx={K.x} cy={K.y} r={4.5} fill={ROSE} />
      <text x={K.x + 8} y={K.y - 10} fontSize={12.5} fontWeight={700} fill={ROSE}>
        K(3; 2)
      </text>

      <circle cx={Ap.x} cy={Ap.y} r={4.5} fill={TEAL} stroke={TEAL} fillOpacity={0.25} strokeWidth={1.8} />
      <text x={Ap.x + 10} y={Ap.y + 4} fontSize={12.5} fontWeight={700} fill={TEAL}>
        A′(?)
      </text>
    </svg>
  );
}

/** 3. Elforgatás az origó körül +90°-kal (magyar derékszöggel) */
export function QuizRotation90Figure() {
  const O = { x: 165, y: 126 };
  const P = { x: 265, y: 100 };
  const Pp = { x: O.x + (P.y - O.y), y: O.y - (P.x - O.x) };
  const r = Math.hypot(P.x - O.x, P.y - O.y);
  return (
    <svg
      viewBox="0 0 360 158"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="A P(4; 1) pont elforgatása az origó körül pozitív 90 fokkal, magyar derékszög-jelöléssel."
    >
      <line x1={O.x} y1={O.y} x2={P.x} y2={P.y} stroke={MUTED} strokeWidth={1.5} />
      <line x1={O.x} y1={O.y} x2={Pp.x} y2={Pp.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 4" />
      <RightAngle vx={O.x} vy={O.y} ax={P.x} ay={P.y} bx={Pp.x} by={Pp.y} r={16} color={ROSE} />

      <path
        d={`M ${P.x.toFixed(1)} ${P.y.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${Pp.x.toFixed(1)} ${Pp.y.toFixed(1)}`}
        fill="none"
        stroke={AMBER}
        strokeWidth={1.7}
        strokeDasharray="5 4"
      />
      <text x={228} y={56} fontSize={12} fontWeight={700} fill={AMBER}>
        +90°
      </text>

      <circle cx={O.x} cy={O.y} r={4} fill={ROSE} />
      <text x={O.x - 16} y={O.y + 18} fontSize={12} fontWeight={700} fill={ROSE}>
        O(0; 0)
      </text>

      <circle cx={P.x} cy={P.y} r={4.5} fill={PURPLE} />
      <text x={P.x + 8} y={P.y + 4} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        P(4; 1)
      </text>

      <circle cx={Pp.x} cy={Pp.y} r={4.5} fill={INDIGO} stroke={INDIGO} fillOpacity={0.25} strokeWidth={1.8} />
      <text x={Pp.x - 42} y={Pp.y + 4} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        P′(?)
      </text>
    </svg>
  );
}

/** 4. Paralelogramma az átlókkal (szimmetria kérdéshez) */
export function QuizSymmetryQuadFigure() {
  return (
    <svg
      viewBox="0 0 360 148"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="Általános paralelogramma az átlóival és az O metszésponttal."
    >
      <polygon points="62,118 242,118 298,34 118,34" fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={62} y1={118} x2={298} y2={34} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={242} y1={118} x2={118} y2={34} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <circle cx={180} cy={76} r={4} fill={ROSE} />
      <text x={188} y={72} fontSize={12.5} fontWeight={700} fill={ROSE}>
        O
      </text>
      <text x={48} y={128} fontSize={12} fontWeight={700} fill={SLATE}>
        A
      </text>
      <text x={246} y={128} fontSize={12} fontWeight={700} fill={SLATE}>
        B
      </text>
      <text x={302} y={32} fontSize={12} fontWeight={700} fill={SLATE}>
        C
      </text>
      <text x={104} y={32} fontSize={12} fontWeight={700} fill={SLATE}>
        D
      </text>
    </svg>
  );
}

/** 5. Két háromszög megadott oldalakkal és közbezárt szöggel */
export function QuizCongruenceTriFigure() {
  return (
    <svg
      viewBox="0 0 380 148"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="Két háromszög, ABC és DEF, ahol két-két oldal 7 cm és 5 cm, a közbezárt szög pedig 48 fok."
    >
      <polygon points="32,120 146,120 74,40" fill={LILAC} fillOpacity={0.7} stroke={PURPLE} strokeWidth={2} />
      <path d="M 52 120 A 20 20 0 0 0 45 105" fill="none" stroke={AMBER} strokeWidth={2} />
      <text x={54} y={111} fontSize={11} fontWeight={700} fill={AMBER}>
        48°
      </text>
      <text x={88} y={136} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        7 cm
      </text>
      <text x={40} y={74} fontSize={11.5} fontWeight={700} fill={SLATE}>
        5 cm
      </text>
      <text x={20} y={126} fontSize={12} fontWeight={700} fill={PURPLE}>
        A
      </text>
      <text x={150} y={126} fontSize={12} fontWeight={700} fill={PURPLE}>
        B
      </text>
      <text x={70} y={32} fontSize={12} fontWeight={700} fill={PURPLE}>
        C
      </text>

      <polygon points="212,120 326,120 254,40" fill={INDIGO_BG} fillOpacity={0.7} stroke={INDIGO} strokeWidth={2} />
      <path d="M 232 120 A 20 20 0 0 0 225 105" fill="none" stroke={AMBER} strokeWidth={2} />
      <text x={234} y={111} fontSize={11} fontWeight={700} fill={AMBER}>
        48°
      </text>
      <text x={268} y={136} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        7 cm
      </text>
      <text x={220} y={74} fontSize={11.5} fontWeight={700} fill={SLATE}>
        5 cm
      </text>
      <text x={200} y={126} fontSize={12} fontWeight={700} fill={INDIGO}>
        D
      </text>
      <text x={330} y={126} fontSize={12} fontWeight={700} fill={INDIGO}>
        E
      </text>
      <text x={250} y={32} fontSize={12} fontWeight={700} fill={INDIGO}>
        F
      </text>
    </svg>
  );
}
