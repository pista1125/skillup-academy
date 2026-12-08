/** 11.6 Hasonlóság – emelt szintű kvízábrák (megoldást nem eláruló, magyar derékszög-jelöléssel). */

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
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';
const DARK_EMERALD = '#065f46';
const DARK_AMBER = '#92400e';

/** Magyar derékszög-jelölés: negyedkörív + pont. */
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
  const dotX = vx + 0.38 * r * (uAx + uBx);
  const dotY = vy + 0.38 * r * (uAy + uBy);
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.1} fill={color} />
    </g>
  );
}

/** 1. Szakasz felosztása 2 : 3 arányban (P2T ∥ P5B, AB = 20 cm, AT = ?). */
export function QuizEmeltSegDivFigure() {
  const A = { x: 34, y: 130 };
  const B = { x: 314, y: 130 };
  const dx = 38;
  const dy = -20;
  const pts = [1, 2, 3, 4, 5].map((i) => ({ x: A.x + i * dx, y: A.y + i * dy }));
  const T = { x: A.x + 0.4 * (B.x - A.x), y: A.y };

  return (
    <svg
      viewBox="0 0 350 165"
      className="w-full max-w-[350px] mx-auto block"
      role="img"
      aria-label="AB szakasz felosztása párhuzamosokkal öt egyenlő rész segítségével, AT ismeretlen"
    >
      <line x1={A.x} y1={A.y} x2={A.x + 5.5 * dx} y2={A.y + 5.5 * dy} stroke={INDIGO} strokeWidth={1.7} />
      <line x1={pts[4].x} y1={pts[4].y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={2.1} />
      <line x1={pts[1].x} y1={pts[1].y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.2} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={2.6} />

      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={3.2} fill={i === 1 ? ROSE : i === 4 ? EMERALD : INDIGO} />
          <text x={p.x - 10} y={p.y - 7} fontSize={10.5} fontWeight={700} fill={SLATE}>
            P{['₁', '₂', '₃', '₄', '₅'][i]}
          </text>
        </g>
      ))}
      <circle cx={A.x} cy={A.y} r={3.5} fill={SLATE} />
      <circle cx={T.x} cy={T.y} r={4} fill={ROSE} />
      <circle cx={B.x} cy={B.y} r={3.5} fill={SLATE} />

      <text x={A.x - 12} y={A.y + 5} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={T.x} y={T.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>T</text>
      <text x={B.x + 8} y={B.y + 5} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={(A.x + T.x) / 2} y={148} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_ROSE}>AT = ?</text>
      <text x={286} y={32} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>AB = 20 cm</text>
      <text x={286} y={48} textAnchor="end" fontSize={10.5} fontWeight={600} fill={MUTED}>P₂T ∥ P₅B</text>
    </svg>
  );
}

/** 2. Trapéz átlói X-alakban (AB = 12, CD = 8, T(CDM) = 16, T(ABM) = ?). */
export function QuizEmeltTrapezoidXFigure() {
  const A = { x: 38, y: 144 };
  const B = { x: 298, y: 144 };
  const C = { x: 248, y: 34 };
  const D = { x: 75, y: 34 };
  // Átlók AC és BD metszéspontja M: arány 12:8 = 3:2 -> yM = 34 + (2/5)*110 = 78
  const M = { x: 164, y: 78 };

  return (
    <svg
      viewBox="0 0 340 170"
      className="w-full max-w-[340px] mx-auto block"
      role="img"
      aria-label="Trapéz átlóival, 12 cm és 8 cm alapokkal, felső háromszög területe 16 négyzetcentiméter, alsó ismeretlen"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <polygon points={`${D.x},${D.y} ${C.x},${C.y} ${M.x},${M.y}`} fill={EMERALD_BG} fillOpacity={0.75} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${M.x},${M.y}`} fill={LILAC} fillOpacity={0.75} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={1.7} />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={INDIGO} strokeWidth={1.7} />

      <text x={A.x - 13} y={A.y + 5} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 7} y={B.y + 5} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 7} y={C.y + 3} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 14} y={D.y + 3} fontSize={12} fontWeight={700} fill={SLATE}>D</text>
      <text x={M.x + 12} y={M.y + 4} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>M</text>

      <text x={162} y={24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>8 cm</text>
      <text x={168} y={162} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>12 cm</text>
      <text x={162} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>16 cm²</text>
      <text x={168} y={122} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_ROSE}>T = ?</text>
    </svg>
  );
}

/** 3. Háromszögbe írt négyzet (c = 15, m = 10, x = ?) magyar derékszöggel. */
export function QuizEmeltInscribedSquareFigure() {
  const A = { x: 35, y: 146 };
  const B = { x: 305, y: 146 };
  const C = { x: 155, y: 20 };
  // c = 270, m = 126 -> négyzet oldala skálázva x = 270*126/(270+126) ≈ 85.9
  const s = 85.9;
  const topY = 146 - s; // 60.1
  // AC egyenesen y = 60.1 -> t = (60.1-20)/126 = 0.318 -> xS = 155 - 0.318*120 = 116.8
  const xS = 116.8;
  const xR = xS + s; // 202.7

  return (
    <svg
      viewBox="0 0 340 172"
      className="w-full max-w-[340px] mx-auto block"
      role="img"
      aria-label="Háromszögbe írt négyzet, 15 cm alappal és 10 cm magassággal, ismeretlen négyzetoldallal"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <rect x={xS} y={topY} width={s} height={s} fill={AMBER_BG} fillOpacity={0.75} stroke={AMBER} strokeWidth={2.2} />
      <line x1={C.x} y1={C.y} x2={C.x} y2={A.y} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />

      {/* Magyar derékszög a magasság talppontjánál és a négyzet sarkánál */}
      {rightAngleMark(C.x, A.y, C.x, C.y, B.x, A.y, 11, INDIGO)}
      {rightAngleMark(xS, A.y, xS, topY, xR, A.y, 11, AMBER)}

      <text x={170} y={165} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>c = 15 cm</text>
      <text x={C.x + 8} y={50} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>m = 10 cm</text>
      <text x={xS + s / 2} y={topY + s / 2 + 5} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={DARK_AMBER}>
        x = ?
      </text>
    </svg>
  );
}

/** 4. Derékszögű háromszög befogó- és magasságtételhez (a = 15, p = 9, m = ?). */
export function QuizEmeltAltitudeLegFigure() {
  // Pontos 3-4-5: A=(40,136), B=(290,136), D=(130,136), C=(130,16)
  // Itt p=9 az a=15-höz tartozik -> tegyük a-t a bal oldalra (AC=15, AD=9)!
  const A = { x: 40, y: 136 };
  const B = { x: 290, y: 136 };
  const D = { x: 130, y: 136 };
  const C = { x: 130, y: 16 };

  return (
    <svg
      viewBox="0 0 330 162"
      className="w-full max-w-[330px] mx-auto block"
      role="img"
      aria-label="Derékszögű háromszög: 15 cm befogó, 9 cm vetület, ismeretlen magasság"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={3} />
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={INDIGO} strokeWidth={3.2} />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={2.6} />

      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 13, SLATE)}
      {rightAngleMark(D.x, D.y, C.x, C.y, B.x, B.y, 12, ROSE)}

      <text x={60} y={68} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>15 cm</text>
      <text x={85} y={153} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>9 cm</text>
      <text x={144} y={84} fontSize={13.5} fontWeight={800} fill={DARK_ROSE}>m = ?</text>
    </svg>
  );
}

/** 5. Területfelező párhuzamos egyenes (m = 10 cm, d = ?, T1 = T2). */
export function QuizEmeltAreaCutFigure() {
  const A = { x: 40, y: 146 };
  const B = { x: 290, y: 146 };
  const C = { x: 155, y: 20 };
  // d / m = 1/√2 ≈ 0.707 -> y = 20 + 0.707 * 126 = 109.1
  const yCut = 109.1;
  const xD = 155 - 0.707 * 115;
  const xE = 155 + 0.707 * 135;

  return (
    <svg
      viewBox="0 0 330 168"
      className="w-full max-w-[330px] mx-auto block"
      role="img"
      aria-label="Háromszög alapjával párhuzamos területfelező egyenes, ismeretlen d távolsággal a csúcstól"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      <polygon points={`${C.x},${C.y} ${xD.toFixed(1)},${yCut.toFixed(1)} ${xE.toFixed(1)},${yCut.toFixed(1)}`} fill={LILAC} fillOpacity={0.75} />
      <line x1={xD} y1={yCut} x2={xE} y2={yCut} stroke={ROSE} strokeWidth={2.5} />
      <line x1={C.x} y1={C.y} x2={C.x} y2={A.y} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />

      {rightAngleMark(C.x, A.y, C.x, C.y, B.x, A.y, 11, INDIGO)}

      <text x={155} y={14} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={C.x + 8} y={66} fontSize={12.5} fontWeight={800} fill={DARK_ROSE}>d = ?</text>
      <text x={275} y={84} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>m = 10 cm</text>
      <text x={118} y={88} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>T / 2</text>
      <text x={118} y={134} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>T / 2</text>
    </svg>
  );
}
