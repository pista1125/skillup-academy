/** 14.1 Térelemek, szögek és távolságok a térben – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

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
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne egy pont.
 * (vx, vy): a derékszög csúcsa; (ax, ay) és (bx, by): a két merőleges szár egy-egy pontja.
 */
function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 14,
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
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;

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
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív (vx, vy) csúcsnál (ax, ay) felől (bx, by) felé (kisebbik szög, < 180°). */
function angleArc(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r: number,
  color: string,
  fill = 'none',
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
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;

  if (fill !== 'none') {
    return (
      <g>
        <path
          d={`M ${vx} ${vy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.75}
        />
        <path
          d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
          fill="none"
          stroke={color}
          strokeWidth={1.8}
        />
      </g>
    );
  }
  return (
    <path
      d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
      fill="none"
      stroke={color}
      strokeWidth={1.8}
    />
  );
}

/** 1. Két egyenes kölcsönös helyzete kockában (metsző, párhuzamos, kitérő). */
export function LinesInCubeFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Kocka csúcsok (kavalier-szerű vetítés)
  const A = { x: 85, y: 205 };
  const B = { x: 215, y: 205 };
  const C = { x: 265, y: 160 };
  const D = { x: 135, y: 160 };
  const E = { x: 85, y: 80 };
  const F = { x: 215, y: 80 };
  const G = { x: 265, y: 35 };
  const H = { x: 135, y: 35 };

  return (
    <svg
      viewBox="0 0 520 250"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két egyenes kölcsönös helyzete kockában: metsző, párhuzamos és kitérő egyenesek"
    >
      {/* Hátsó, rejtett élek */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={H.x} y2={H.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />

      {/* Elülső, látható élek (alap) */}
      <polygon
        points={`${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}`}
        fill={LILAC}
        fillOpacity={0.35}
        stroke={MUTED}
        strokeWidth={1.5}
      />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={MUTED} strokeWidth={1.5} />
      <line x1={E.x} y1={E.y} x2={A.x} y2={A.y} stroke={MUTED} strokeWidth={1.5} />
      <line x1={F.x} y1={F.y} x2={B.x} y2={B.y} stroke={MUTED} strokeWidth={1.5} />

      {/* Kiemelt referencia egyenes: AB (indigo) */}
      <line x1={A.x - 16} y1={A.y} x2={B.x + 18} y2={B.y} stroke={INDIGO} strokeWidth={3.2} />
      {/* Metsző egyenes: BF (zöld) */}
      <line x1={B.x} y1={B.y + 14} x2={F.x} y2={F.y - 14} stroke={EMERALD} strokeWidth={2.8} />
      {/* Párhuzamos egyenes: EF (lila) */}
      <line x1={E.x - 16} y1={E.y} x2={F.x + 18} y2={F.y} stroke={PURPLE} strokeWidth={2.8} />
      {/* Kitérő egyenes: CG (piros) */}
      <line x1={C.x} y1={C.y + 14} x2={G.x} y2={G.y - 14} stroke={ROSE} strokeWidth={3.2} />

      {/* Csúcspontok */}
      {[A, B, C, D, E, F, G, H].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.2} fill={SLATE} />
      ))}

      {/* Csúcsfeliratok */}
      <text x={A.x - 14} y={A.y + 16} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 17} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 16} y={D.y - 4} fontSize={13} fontWeight={700} fill={MUTED}>D</text>
      <text x={E.x - 15} y={E.y - 6} fontSize={13} fontWeight={700} fill={SLATE}>E</text>
      <text x={F.x + 7} y={F.y - 6} fontSize={13} fontWeight={700} fill={SLATE}>F</text>
      <text x={G.x + 8} y={G.y + 2} fontSize={13} fontWeight={700} fill={SLATE}>G</text>
      <text x={H.x - 15} y={H.y + 2} fontSize={13} fontWeight={700} fill={SLATE}>H</text>

      {/* Jelmagyarázat panel jobbra */}
      <rect x={305} y={24} width={200} height={200} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={320} y={48} fontSize={13} fontWeight={700} fill={SLATE}>Az AB egyeneshez képest:</text>

      <line x1={320} y1={74} x2={346} y2={74} stroke={INDIGO} strokeWidth={3.2} />
      <text x={354} y={78} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>AB (referencia)</text>

      <line x1={320} y1={108} x2={346} y2={108} stroke={EMERALD} strokeWidth={2.8} />
      <text x={354} y={107} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>BF — metsző</text>
      <text x={354} y={122} fontSize={11} fill={MUTED}>1 közös pont (B), egy síkban</text>

      <line x1={320} y1={150} x2={346} y2={150} stroke={PURPLE} strokeWidth={2.8} />
      <text x={354} y={149} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>EF — párhuzamos</text>
      <text x={354} y={164} fontSize={11} fill={MUTED}>0 közös pont, egy síkban</text>

      <line x1={320} y1={192} x2={346} y2={192} stroke={ROSE} strokeWidth={3.2} />
      <text x={354} y={191} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>CG — kitérő</text>
      <text x={354} y={206} fontSize={11} fill={MUTED}>0 közös pont, nincs közös sík</text>
    </svg>
  );
}

/** 2. Egyenes merőlegessége síkra: e ⊥ S ⇔ e merőleges S két metsző egyenesére. */
export function LinePerpPlaneFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const T = { x: 230, y: 150 };
  const P = { x: 230, y: 36 };
  const A = { x: 115, y: 162 };
  const B = { x: 350, y: 138 };
  const C = { x: 165, y: 190 };
  const D = { x: 295, y: 110 };

  return (
    <svg
      viewBox="0 0 480 230"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Egyenes merőlegessége síkra: az e egyenes merőleges az S sík két metsző a és b egyenesére"
    >
      {/* S sík */}
      <polygon
        points="45,195 140,105 435,105 340,195"
        fill={INDIGO_BG}
        fillOpacity={0.6}
        stroke={INDIGO}
        strokeWidth={1.6}
      />
      <text x={392} y={128} fontSize={15} fontWeight={700} fill={DARK_INDIGO}>S</text>

      {/* Két metsző egyenes a síkban */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={PURPLE} strokeWidth={2.2} />
      <text x={B.x + 6} y={B.y + 4} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>a</text>
      <text x={D.x + 6} y={D.y + 2} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>b</text>

      {/* Merőleges egyenes (alatta szaggatott, felette folytonos) */}
      <line x1={T.x} y1={T.y} x2={T.x} y2={212} stroke={ROSE} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={T.x} y1={T.y} x2={P.x} y2={P.y} stroke={ROSE} strokeWidth={3} />
      <text x={P.x + 10} y={P.y + 12} fontSize={14} fontWeight={700} fill={DARK_ROSE}>e</text>

      {/* Magyar derékszög-jelölések mindkét metsző egyenesnél */}
      {rightAngleMark(T.x, T.y, P.x, P.y, B.x, B.y, 17, DARK_EMERALD)}
      {rightAngleMark(T.x, T.y, P.x, P.y, C.x, C.y, 14, DARK_PURPLE)}

      {/* T talppont */}
      <circle cx={T.x} cy={T.y} r={4} fill={SLATE} />
      <text x={T.x - 18} y={T.y - 6} fontSize={13} fontWeight={700} fill={SLATE}>T</text>

      {/* Magyarázó felirat */}
      <rect x={22} y={16} width={175} height={64} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={34} y={38} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>e ⊥ a  és  e ⊥ b</text>
      <text x={34} y={56} fontSize={11.5} fill={SLATE}>(a, b ⊂ S metszők)</text>
      <text x={34} y={72} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>⇒  e ⊥ S</text>
    </svg>
  );
}

/** 3. Merőleges vetület, egyenes és sík hajlásszöge. */
export function LinePlaneAngleFigure({ maxWidth = 490 }: { maxWidth?: number }) {
  const M = { x: 135, y: 165 };
  const P = { x: 345, y: 50 };
  const T = { x: 345, y: 165 };

  return (
    <svg
      viewBox="0 0 490 230"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Egyenes és sík hajlásszöge: az e egyenes és az S síkra bocsátott e vessző merőleges vetületének szöge"
    >
      {/* S sík */}
      <polygon
        points="40,205 125,112 450,112 365,205"
        fill={INDIGO_BG}
        fillOpacity={0.55}
        stroke={INDIGO}
        strokeWidth={1.6}
      />
      <text x={410} y={135} fontSize={15} fontWeight={700} fill={DARK_INDIGO}>S</text>

      {/* Derékszögű MPT háromszög kitöltése */}
      <polygon
        points={`${M.x},${M.y} ${P.x},${P.y} ${T.x},${T.y}`}
        fill={AMBER_BG}
        fillOpacity={0.45}
      />

      {/* Hajlásszög ív M-nél */}
      {angleArc(M.x, M.y, T.x, T.y, P.x, P.y, 44, AMBER, AMBER_BG)}
      <text x={M.x + 52} y={M.y - 10} fontSize={15} fontWeight={700} fill={DARK_AMBER}>φ</text>

      {/* Magyar derékszög-jelölés T-nél */}
      {rightAngleMark(T.x, T.y, P.x, P.y, M.x, M.y, 16, SLATE)}

      {/* e' vetület */}
      <line x1={M.x - 28} y1={M.y} x2={T.x + 35} y2={T.y} stroke={EMERALD} strokeWidth={2.6} />
      <text x={242} y={184} fontSize={13.5} fontWeight={700} fill={DARK_EMERALD}>e′ (merőleges vetület)</text>

      {/* PT merőleges */}
      <line x1={P.x} y1={P.y} x2={T.x} y2={T.y} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="6 4" />
      <text x={T.x + 10} y={114} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>m (PT ⊥ S)</text>

      {/* e egyenes */}
      <line x1={M.x - 24} y1={M.y + 13} x2={P.x + 28} y2={P.y - 15} stroke={ROSE} strokeWidth={3} />
      <text x={225} y={96} fontSize={14} fontWeight={700} fill={DARK_ROSE}>e</text>

      {/* Pontok */}
      {[M, P, T].map((pt, idx) => (
        <circle key={idx} cx={pt.x} cy={pt.y} r={4} fill={SLATE} />
      ))}
      <text x={M.x - 16} y={M.y - 8} fontSize={13.5} fontWeight={700} fill={SLATE}>M</text>
      <text x={P.x - 16} y={P.y - 8} fontSize={13.5} fontWeight={700} fill={SLATE}>P</text>
      <text x={T.x + 8} y={T.y + 16} fontSize={13.5} fontWeight={700} fill={SLATE}>T</text>

      {/* Képlet doboz */}
      <rect x={24} y={18} width={178} height={54} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={36} y={39} fontSize={12.5} fontWeight={700} fill={SLATE}>sin φ = PT / PM</text>
      <text x={36} y={59} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>tg φ = PT / MT</text>
    </svg>
  );
}

/** 4. Téglatest lapátlója, testátlója és hajlásszöge az alaplappal. */
export function CuboidDiagonalsFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const A = { x: 75, y: 205 };
  const B = { x: 255, y: 205 };
  const C = { x: 325, y: 155 };
  const D = { x: 145, y: 155 };
  const E = { x: 75, y: 85 };
  const F = { x: 255, y: 85 };
  const G = { x: 325, y: 35 };
  const H = { x: 145, y: 35 };

  return (
    <svg
      viewBox="0 0 500 245"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Téglatest lapátlója, testátlója és a testátló hajlásszöge az alaplappal"
    >
      {/* Hátsó, rejtett élek */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={H.x} y2={H.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />

      {/* ACG derékszögű háromszög kitöltése */}
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${G.x},${G.y}`} fill={ROSE_BG} fillOpacity={0.45} />

      {/* Látható élek */}
      <polygon
        points={`${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}`}
        fill={LILAC}
        fillOpacity={0.25}
        stroke={SLATE}
        strokeWidth={1.6}
      />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={C.x} y1={C.y} x2={G.x} y2={G.y} stroke={INDIGO} strokeWidth={2.6} />

      {/* Lapátló AC és Testátló AG */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2.6} strokeDasharray="7 4" />
      <line x1={A.x} y1={A.y} x2={G.x} y2={G.y} stroke={ROSE} strokeWidth={3} />

      {/* Magyar derékszög-jelölés C-nél (ACG) és B-nél (ABC) */}
      {rightAngleMark(C.x, C.y, G.x, G.y, A.x, A.y, 15, SLATE)}
      {rightAngleMark(B.x, B.y, A.x, A.y, C.x, C.y, 13, MUTED)}

      {/* Szögív A-nál: GAC = α */}
      {angleArc(A.x, A.y, C.x, C.y, G.x, G.y, 44, AMBER, AMBER_BG)}
      <text x={A.x + 50} y={A.y - 16} fontSize={14} fontWeight={700} fill={DARK_AMBER}>α</text>

      {/* Élfeliratok */}
      <text x={160} y={224} fontSize={13.5} fontWeight={700} fill={SLATE}>a</text>
      <text x={296} y={190} fontSize={13.5} fontWeight={700} fill={SLATE}>b</text>
      <text x={334} y={100} fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>c</text>
      <text x={208} y={174} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        d<tspan dy="3" fontSize="10">1</tspan>
      </text>
      <text x={182} y={120} fontSize={14} fontWeight={700} fill={DARK_ROSE}>d</text>

      {/* Csúcspontok */}
      {[A, B, C, E, F, G, H].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.2} fill={SLATE} />
      ))}
      <text x={A.x - 16} y={A.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 14} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={G.x + 8} y={G.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>G</text>

      {/* Jobb oldali összegző doboz */}
      <rect x={360} y={40} width={128} height={155} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={372} y={66} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        d<tspan dy="3" fontSize="10">1</tspan>
        <tspan dy="-3">² = a² + b²</tspan>
      </text>
      <text x={372} y={96} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>d² = a² + b² + c²</text>
      <line x1={372} y1={112} x2={474} y2={112} stroke="#e2e8f0" strokeWidth={1} />
      <text x={372} y={136} fontSize={12} fontWeight={700} fill={DARK_AMBER}>sin α = c / d</text>
      <text x={372} y={160} fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        tg α = c / d<tspan dy="3" fontSize="9.5">1</tspan>
      </text>
      <text x={372} y={182} fontSize={11} fill={MUTED}>△ACG derékszögű</text>
    </svg>
  );
}

/** 5. Szabályos négyoldalú gúla oldalélének hajlásszöge az alaplappal. */
export function PyramidEdgeAngleFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const A = { x: 80, y: 195 };
  const B = { x: 245, y: 195 };
  const C = { x: 315, y: 145 };
  const D = { x: 150, y: 145 };
  const T = { x: 197.5, y: 170 };
  const M = { x: 197.5, y: 36 };

  return (
    <svg
      viewBox="0 0 480 235"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Szabályos négyoldalú gúla oldalélének hajlásszöge az alaplappal az ATM derékszögű háromszögben"
    >
      {/* Alaplap */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={INDIGO_BG}
        fillOpacity={0.45}
        stroke={SLATE}
        strokeWidth={1.6}
      />

      {/* ATM derékszögű háromszög kitöltése */}
      <polygon points={`${A.x},${A.y} ${T.x},${T.y} ${M.x},${M.y}`} fill={AMBER_BG} fillOpacity={0.65} />

      {/* Rejtett élek és alapátlók */}
      <line x1={D.x} y1={D.y} x2={M.x} y2={M.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#94a3b8" strokeWidth={1.3} strokeDasharray="4 4" />

      {/* Látható oldalélek */}
      <line x1={B.x} y1={B.y} x2={M.x} y2={M.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} stroke={SLATE} strokeWidth={1.8} />

      {/* Kiemelt elemek: MA oldalél, MT magasság, AT félátló */}
      <line x1={A.x} y1={A.y} x2={T.x} y2={T.y} stroke={EMERALD} strokeWidth={2.8} />
      <line x1={T.x} y1={T.y} x2={M.x} y2={M.y} stroke={PURPLE} strokeWidth={2.8} />
      <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke={ROSE} strokeWidth={3} />

      {/* Magyar derékszög-jelölés T-nél */}
      {rightAngleMark(T.x, T.y, M.x, M.y, A.x, A.y, 15, SLATE)}

      {/* α hajlásszög A-nál */}
      {angleArc(A.x, A.y, T.x, T.y, M.x, M.y, 34, AMBER, AMBER_BG)}
      <text x={A.x + 38} y={A.y - 14} fontSize={14} fontWeight={700} fill={DARK_AMBER}>α</text>

      {/* Pontok és betűk */}
      {[A, B, C, D, T, M].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={SLATE} />
      ))}
      <text x={A.x - 16} y={A.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 16} y={D.y - 2} fontSize={13} fontWeight={700} fill={MUTED}>D</text>
      <text x={T.x + 6} y={T.y + 16} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>T</text>
      <text x={M.x - 5} y={M.y - 10} fontSize={13.5} fontWeight={700} fill={SLATE}>M</text>

      {/* Oldalfeliratok */}
      <text x={122} y={108} fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>b</text>
      <text x={205} y={108} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>m</text>
      <text x={144} y={192} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>d/2</text>

      {/* Jobb oldali képletpanel */}
      <rect x={338} y={32} width={130} height={155} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={350} y={56} fontSize={12.5} fontWeight={700} fill={SLATE}>△ATM (derékszögű):</text>
      <text x={350} y={82} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>AT = d/2 = a√2 / 2</text>
      <text x={350} y={108} fontSize={12} fontWeight={700} fill={DARK_AMBER}>tg α = m / (d/2)</text>
      <text x={350} y={134} fontSize={12} fontWeight={700} fill={DARK_ROSE}>sin α = m / b</text>
      <text x={350} y={160} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>cos α = (d/2) / b</text>
    </svg>
  );
}

/** 6. Két sík hajlásszöge (lapszög és a metszésvonalra merőleges síkmetszet). */
export function DihedralAngleFigure({ maxWidth = 490 }: { maxWidth?: number }) {
  const M1 = { x: 110, y: 195 };
  const M2 = { x: 245, y: 115 };
  const P = { x: 175, y: 156.5 }; // pont az m metszésvonalon
  const A = { x: 320, y: 156.5 }; // S1 síkban m-re merőleges (látványra vízszintes)
  const B = { x: 260, y: 58 };    // S2 síkban m-re merőleges

  return (
    <svg
      viewBox="0 0 490 235"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két sík hajlásszöge: a metszésvonal egy pontjában mindkét síkban állított merőlegesek hajlásszöge"
    >
      {/* S1 alsó sík */}
      <polygon
        points={`${M1.x},${M1.y} ${M2.x},${M2.y} 440,115 305,195`}
        fill={INDIGO_BG}
        fillOpacity={0.6}
        stroke={INDIGO}
        strokeWidth={1.6}
      />
      <text x={375} y={182} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        S<tspan dy="3" fontSize="10.5">1</tspan>
      </text>

      {/* S2 ferde sík */}
      <polygon
        points={`${M1.x},${M1.y} ${M2.x},${M2.y} 340,22 205,102`}
        fill={LILAC}
        fillOpacity={0.62}
        stroke={PURPLE}
        strokeWidth={1.6}
      />
      <text x={306} y={48} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        S<tspan dy="3" fontSize="10.5">2</tspan>
      </text>

      {/* m metszésvonal */}
      <line x1={M1.x - 20} y1={M1.y + 12} x2={M2.x + 25} y2={M2.y - 15} stroke={SLATE} strokeWidth={3} />
      <text x={M1.x - 28} y={M1.y + 24} fontSize={14} fontWeight={700} fill={SLATE}>m</text>

      {/* Két merőleges egyenes P-ből */}
      <line x1={P.x} y1={P.y} x2={A.x} y2={A.y} stroke={EMERALD} strokeWidth={2.8} />
      <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={2.8} />
      <text x={A.x + 6} y={A.y + 4} fontSize={13.5} fontWeight={700} fill={DARK_EMERALD}>a</text>
      <text x={B.x + 6} y={B.y + 2} fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>b</text>

      {/* Magyar derékszög-jelölések m-hez képest */}
      {rightAngleMark(P.x, P.y, M2.x, M2.y, A.x, A.y, 15, DARK_EMERALD)}
      {rightAngleMark(P.x, P.y, M1.x, M1.y, B.x, B.y, 14, DARK_ROSE)}

      {/* φ hajlásszög a és b között */}
      {angleArc(P.x, P.y, A.x, A.y, B.x, B.y, 40, AMBER, AMBER_BG)}
      <text x={P.x + 44} y={P.y - 16} fontSize={15} fontWeight={700} fill={DARK_AMBER}>φ</text>

      {/* P pont */}
      <circle cx={P.x} cy={P.y} r={4} fill={SLATE} />
      <text x={P.x - 16} y={P.y - 4} fontSize={13} fontWeight={700} fill={SLATE}>P</text>

      {/* Szabály doboz balra fent */}
      <rect x={16} y={18} width={166} height={78} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={28} y={39} fontSize={12} fontWeight={700} fill={SLATE}>Feltételek:</text>
      <text x={28} y={57} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>a ⊂ S₁,  a ⊥ m</text>
      <text x={28} y={73} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>b ⊂ S₂,  b ⊥ m</text>
      <text x={28} y={89} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>∠(S₁, S₂) = ∠(a, b) = φ</text>
    </svg>
  );
}

/** 7. A három merőleges tétele: PT ⊥ S esetén TQ ⊥ e ⇔ PQ ⊥ e. */
export function ThreePerpendicularsFigure({ maxWidth = 490 }: { maxWidth?: number }) {
  const T = { x: 165, y: 155 };
  const P = { x: 165, y: 38 };
  const Q = { x: 295, y: 165 };
  const E1 = { x: 240, y: 202 };
  const E2 = { x: 365, y: 118 };

  return (
    <svg
      viewBox="0 0 490 230"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A három merőleges tétele: ha PT merőleges az S síkra, akkor TQ pontosan akkor merőleges e-re, ha PQ is merőleges e-re"
    >
      {/* S sík */}
      <polygon
        points="40,208 135,108 455,108 360,208"
        fill={INDIGO_BG}
        fillOpacity={0.55}
        stroke={INDIGO}
        strokeWidth={1.6}
      />
      <text x={415} y={130} fontSize={15} fontWeight={700} fill={DARK_INDIGO}>S</text>

      {/* PTQ háromszög kitöltése */}
      <polygon points={`${P.x},${P.y} ${T.x},${T.y} ${Q.x},${Q.y}`} fill={EMERALD_BG} fillOpacity={0.5} />

      {/* e egyenes a síkban */}
      <line x1={E1.x} y1={E1.y} x2={E2.x} y2={E2.y} stroke={SLATE} strokeWidth={2.8} />
      <text x={E2.x + 8} y={E2.y + 4} fontSize={14} fontWeight={700} fill={SLATE}>e</text>

      {/* PT, TQ, PQ szakaszok */}
      <line x1={P.x} y1={P.y} x2={T.x} y2={T.y} stroke={PURPLE} strokeWidth={2.8} />
      <line x1={T.x} y1={T.y} x2={Q.x} y2={Q.y} stroke={EMERALD} strokeWidth={2.8} />
      <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke={ROSE} strokeWidth={2.8} />

      {/* Mindhárom derékszög magyar jelöléssel */}
      {rightAngleMark(T.x, T.y, P.x, P.y, Q.x, Q.y, 15, DARK_PURPLE)}
      {rightAngleMark(Q.x, Q.y, T.x, T.y, E2.x, E2.y, 15, DARK_EMERALD)}
      {rightAngleMark(Q.x, Q.y, P.x, P.y, E1.x, E1.y, 14, DARK_ROSE)}

      {/* Pontok */}
      {[P, T, Q].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={4} fill={SLATE} />
      ))}
      <text x={P.x - 16} y={P.y + 4} fontSize={13.5} fontWeight={700} fill={SLATE}>P</text>
      <text x={T.x - 16} y={T.y + 6} fontSize={13.5} fontWeight={700} fill={SLATE}>T</text>
      <text x={Q.x + 8} y={Q.y + 14} fontSize={13.5} fontWeight={700} fill={SLATE}>Q</text>

      {/* Számok a 3 derékszöghöz */}
      <rect x={285} y={16} width={186} height={78} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={297} y={37} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>1.  PT ⊥ S  (adott)</text>
      <text x={297} y={58} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>2.  TQ ⊥ e  (vetület)</text>
      <text x={297} y={79} fontSize={12} fontWeight={700} fill={DARK_ROSE}>3.  PQ ⊥ e  (ferde szakasz)</text>
    </svg>
  );
}

/** 8. Kitérő egyenesek távolsága (normáltranszverzálisa) és hajlásszöge kockában. */
export function SkewLinesDistanceFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const A = { x: 80, y: 200 };
  const B = { x: 210, y: 200 };
  const C = { x: 265, y: 152 };
  const D = { x: 135, y: 152 };
  const E = { x: 80, y: 74 };
  const F = { x: 210, y: 74 };
  const G = { x: 265, y: 26 };
  const H = { x: 135, y: 26 };

  return (
    <svg
      viewBox="0 0 500 245"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kitérő egyenesek távolsága kockában: az AB és CG kitérő élek közös merőlegese a BC él"
    >
      {/* Hátsó, rejtett élek */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={H.x} y2={H.y} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />

      {/* Elülső élek */}
      <polygon
        points={`${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}`}
        fill={LILAC}
        fillOpacity={0.3}
        stroke={MUTED}
        strokeWidth={1.5}
      />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={MUTED} strokeWidth={1.5} />
      <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={MUTED} strokeWidth={1.5} />

      {/* Kitérő egyenesek: AB (indigo) és CG (piros) */}
      <line x1={A.x - 16} y1={A.y} x2={B.x + 18} y2={B.y} stroke={INDIGO} strokeWidth={3.2} />
      <line x1={C.x} y1={C.y + 14} x2={G.x} y2={G.y - 12} stroke={ROSE} strokeWidth={3.2} />

      {/* Normáltranszverzális (közös merőleges): BC (zöld) */}
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={3.4} />

      {/* Magyar derékszög-jelölések B-nél (BC ⊥ AB) és C-nél (BC ⊥ CG) */}
      {rightAngleMark(B.x, B.y, A.x, A.y, C.x, C.y, 15, DARK_EMERALD)}
      {rightAngleMark(C.x, C.y, B.x, B.y, G.x, G.y, 15, DARK_EMERALD)}

      {/* Csúcspontok */}
      {[A, B, C, E, F, G, H].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.4} fill={SLATE} />
      ))}
      <text x={A.x - 15} y={A.y + 15} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 6} y={B.y + 16} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={G.x + 8} y={G.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>G</text>
      <text x={246} y={190} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>d = a</text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={302} y={32} width={186} height={175} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={315} y={56} fontSize={12.5} fontWeight={700} fill={SLATE}>Normáltranszverzális:</text>
      <text x={315} y={80} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>AB és CG kitérő élek</text>
      <text x={315} y={104} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>BC ⊥ AB  és  BC ⊥ CG</text>
      <line x1={315} y1={118} x2={474} y2={118} stroke="#e2e8f0" strokeWidth={1} />
      <text x={315} y={140} fontSize={12} fill={SLATE}>A két kitérő egyenes</text>
      <text x={315} y={158} fontSize={12} fill={SLATE}>távolsága a közös</text>
      <text x={315} y={176} fontSize={12} fill={SLATE}>merőleges szakasz hossza:</text>
      <text x={315} y={196} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>d(AB; CG) = BC = a</text>
    </svg>
  );
}
