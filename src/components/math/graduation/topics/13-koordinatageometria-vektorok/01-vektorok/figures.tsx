/** 13.1 Vektorok, műveletek, skaláris szorzat – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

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
          strokeWidth={1.6}
        />
      </g>
    );
  }
  return (
    <path
      d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
    />
  );
}

/** Vektor nyíllal (x1, y1) -> (x2, y2). */
function vectorArrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 2.4,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const headLen = 10;
  const headHalf = 4.2;
  const tipX = x2;
  const tipY = y2;
  const baseX = x2 - ux * headLen;
  const baseY = y2 - uy * headLen;
  const leftX = baseX - uy * headHalf;
  const leftY = baseY + ux * headHalf;
  const rightX = baseX + uy * headHalf;
  const rightY = baseY - ux * headHalf;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={baseX}
        y2={baseY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '5 4' : undefined}
        strokeLinecap="round"
      />
      <polygon
        points={`${tipX.toFixed(1)},${tipY.toFixed(1)} ${leftX.toFixed(1)},${leftY.toFixed(1)} ${rightX.toFixed(1)},${rightY.toFixed(1)}`}
        fill={color}
      />
    </g>
  );
}

/** 1. Vektorok összeadása (paralelogramma- és háromszögszabály) és kivonása. */
export function VectorAddSubFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 230"
      role="img"
      aria-label="Vektorok összeadása paralelogramma- és háromszögszabállyal, valamint két vektor különbsége"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal panel: Összeadás */}
      <rect x={10} y={10} width={255} height={210} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={138} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Összeadás: a + b
      </text>

      {/* Paralelogramma szaggatott oldalai */}
      <line x1={165} y1={185} x2={220} y2={95} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4 4" />
      <line x1={95} y1={95} x2={220} y2={95} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Vektorok */}
      {vectorArrow(40, 185, 165, 185, INDIGO, 2.5)}
      {vectorArrow(40, 185, 95, 95, EMERALD, 2.5)}
      {vectorArrow(40, 185, 220, 95, PURPLE, 2.8)}

      <circle cx={40} cy={185} r={3.5} fill={SLATE} />
      <text x={102} y={205} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      <text x={54} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        b
      </text>
      <text x={208} y={146} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={EMERALD}>
        b (eltolva)
      </text>
      <text x={142} y={125} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        a + b
      </text>

      {/* Jobb panel: Kivonás */}
      <rect x={275} y={10} width={255} height={210} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={402} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Kivonás: a − b = a + (−b)
      </text>

      {vectorArrow(315, 175, 455, 175, INDIGO, 2.5)}
      {vectorArrow(315, 175, 370, 85, EMERALD, 2.5)}
      {/* a - b a b végpontjából az a végpontjába mutat */}
      {vectorArrow(370, 85, 455, 175, ROSE, 2.8)}

      <circle cx={315} cy={175} r={3.5} fill={SLATE} />
      <text x={385} y={195} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      <text x={330} y={126} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        b
      </text>
      <text x={436} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        a − b
      </text>
      <text x={402} y={211} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A kivonandó (b) végéből az a végébe mutat
      </text>
    </svg>
  );
}

/** 2. Vektor szorzása skalárral és párhuzamosság. */
export function ScalarMultFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 190"
      role="img"
      aria-label="Vektor szorzása pozitív és negatív skalárral: 2a, a, 0,5a és −1,5a párhuzamos vektorok"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={8} y={8} width={504} height={174} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Alapvektor a */}
      {vectorArrow(60, 50, 180, 50, INDIGO, 2.6)}
      <text x={120} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      <text x={200} y={54} fontSize={11.5} fill={MUTED}>
        alaphossz: |a|
      </text>

      {/* 2a */}
      {vectorArrow(60, 90, 300, 90, EMERALD, 2.6)}
      <text x={180} y={78} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        2a
      </text>
      <text x={316} y={94} fontSize={11.5} fill={DARK_EMERALD}>
        λ = 2 &gt; 0 (azonos irányítás, 2× hossz)
      </text>

      {/* 0,5a */}
      {vectorArrow(60, 128, 120, 128, PURPLE, 2.6)}
      <text x={90} y={117} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        0,5a
      </text>
      <text x={140} y={132} fontSize={11.5} fill={DARK_PURPLE}>
        λ = 0,5 (azonos irányítás, fél hossz)
      </text>

      {/* -1,5a */}
      {vectorArrow(240, 162, 60, 162, ROSE, 2.6)}
      <text x={150} y={151} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        −1,5a
      </text>
      <text x={256} y={166} fontSize={11.5} fill={DARK_ROSE}>
        λ = −1,5 &lt; 0 (ellentétes irányítás, 1,5× hossz)
      </text>
    </svg>
  );
}

/** 3. Két pont közötti vektor koordinátái és hossza Pitagorasz-tétellel. */
export function VectorCoordsLengthFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Koordináta-rendszer: O = (90, 200), 1 egység = 38 px
  const ox = 90;
  const oy = 200;
  const u = 38;
  const pt = (x: number, y: number) => ({ x: ox + x * u, y: oy - y * u });

  const A = pt(1, 1);
  const B = pt(5, 4);
  const C = pt(5, 1);

  return (
    <svg
      viewBox="0 0 520 245"
      role="img"
      aria-label="A(1; 1) és B(5; 4) pontok közötti AB = (4; 3) vektor koordinátái és 5 egység hossza derékszögű háromszöggel"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Rácsvonalak */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line
          key={`gx-${i}`}
          x1={ox + i * u}
          y1={20}
          x2={ox + i * u}
          y2={215}
          stroke="#e2e8f0"
          strokeWidth={1}
        />
      ))}
      {[0, 1, 2, 3, 4].map((j) => (
        <line
          key={`gy-${j}`}
          x1={65}
          y1={oy - j * u}
          x2={340}
          y2={oy - j * u}
          stroke="#e2e8f0"
          strokeWidth={1}
        />
      ))}

      {/* Tengelyek */}
      {vectorArrow(60, oy, 348, oy, SLATE, 1.6)}
      {vectorArrow(ox, 222, ox, 16, SLATE, 1.6)}
      <text x={354} y={oy + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox - 14} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={ox - 12} y={oy + 15} fontSize={11} fill={MUTED}>
        0
      </text>

      {/* Tengelyfeliratok */}
      {[1, 2, 3, 4, 5].map((i) => (
        <text key={`tx-${i}`} x={ox + i * u} y={oy + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
          {i}
        </text>
      ))}
      {[1, 2, 3, 4].map((j) => (
        <text key={`ty-${j}`} x={ox - 12} y={oy - j * u + 4} textAnchor="end" fontSize={11} fill={MUTED}>
          {j}
        </text>
      ))}

      {/* Helyvektorok halványan */}
      {vectorArrow(ox, oy, A.x, A.y, MUTED, 1.5, true)}
      {vectorArrow(ox, oy, B.x, B.y, MUTED, 1.5, true)}

      {/* Komponensek (derékszögű háromszög) */}
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`} fill={INDIGO_BG} opacity={0.45} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 13, SLATE)}

      {/* AB vektor */}
      {vectorArrow(A.x, A.y, B.x, B.y, INDIGO, 3)}

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={4} fill={DARK_INDIGO} />
      <circle cx={B.x} cy={B.y} r={4} fill={DARK_INDIGO} />
      <text x={A.x - 8} y={A.y - 10} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        A(1; 1)
      </text>
      <text x={B.x + 8} y={B.y - 8} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B(5; 4)
      </text>

      {/* Komponens feliratok */}
      <text x={(A.x + C.x) / 2} y={C.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        v<tspan dy={3} fontSize={9.5}>1</tspan><tspan dy={-3}> = 5 − 1 = 4</tspan>
      </text>
      <text x={C.x + 8} y={(C.y + B.y) / 2 + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        v<tspan dy={3} fontSize={9.5}>2</tspan><tspan dy={-3}> = 3</tspan>
      </text>
      <text x={188} y={102} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        AB = (4; 3)
      </text>

      {/* Jobb oldali képletkártya */}
      <rect x={364} y={32} width={146} height={154} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={437} y={55} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Koordináták és hossz
      </text>
      <text x={437} y={80} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        AB = b − a = (4; 3)
      </text>
      <text x={437} y={108} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_INDIGO}>
        |AB| = √(4² + 3²)
      </text>
      <text x={437} y={130} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        = √25 = 5
      </text>
      <text x={437} y={160} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Pitagorasz-tétel a
      </text>
      <text x={437} y={174} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        koordinátákra!
      </text>
    </svg>
  );
}

/** 4. Skaláris szorzat, hajlásszög γ, vetület és az előjel jelentése. */
export function DotProductAngleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const O = { x: 48, y: 175 };
  const A = { x: 255, y: 175 };
  const B = { x: 185, y: 65 };
  const P = { x: 185, y: 175 };

  return (
    <svg
      viewBox="0 0 540 220"
      role="img"
      aria-label="Két vektor hajlásszöge, merőleges vetülete és a skaláris szorzat előjele hegyes-, derék- és tompaszög esetén"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal oldal: geometriai jelentés */}
      <rect x={10} y={10} width={275} height={200} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={148} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        a · b = |a| · |b| · cos γ
      </text>

      {angleArc(O.x, O.y, A.x, A.y, B.x, B.y, 38, AMBER, AMBER_BG)}
      <line x1={B.x} y1={B.y} x2={P.x} y2={P.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4 4" />
      {rightAngleMark(P.x, P.y, O.x, O.y, B.x, B.y, 12, SLATE)}

      {/* Vetület kiemelése */}
      <line x1={O.x} y1={O.y + 5} x2={P.x} y2={P.y + 5} stroke={AMBER} strokeWidth={3.5} strokeLinecap="round" />

      {vectorArrow(O.x, O.y, A.x, A.y, INDIGO, 2.8)}
      {vectorArrow(O.x, O.y, B.x, B.y, EMERALD, 2.8)}
      <circle cx={O.x} cy={O.y} r={3.5} fill={SLATE} />

      <text x={225} y={165} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      <text x={108} y={108} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        b
      </text>
      <text x={96} y={160} fontSize={13} fontWeight={700} fill={DARK_AMBER}>
        γ
      </text>
      <text x={(O.x + P.x) / 2} y={197} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_AMBER}>
        vetület: |b|·cos γ
      </text>

      {/* Jobb oldal: előjel-táblázat vizuálisan */}
      <rect x={295} y={10} width={235} height={200} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={412} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        A skaláris szorzat előjele
      </text>

      {/* Hegyesszög */}
      <rect x={308} y={44} width={209} height={46} rx={8} fill={EMERALD_BG} />
      {vectorArrow(322, 80, 366, 80, INDIGO, 2)}
      {vectorArrow(322, 80, 354, 54, EMERALD, 2)}
      <text x={382} y={64} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        a · b &gt; 0
      </text>
      <text x={382} y={80} fontSize={10.5} fill={SLATE}>
        hegyesszög (0° ≤ γ &lt; 90°)
      </text>

      {/* Derékszög */}
      <rect x={308} y={98} width={209} height={46} rx={8} fill={INDIGO_BG} />
      {vectorArrow(324, 134, 366, 134, INDIGO, 2)}
      {vectorArrow(324, 134, 324, 104, EMERALD, 2)}
      {rightAngleMark(324, 134, 366, 134, 324, 104, 10, DARK_INDIGO)}
      <text x={382} y={118} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        a · b = 0
      </text>
      <text x={382} y={134} fontSize={10.5} fill={SLATE}>
        merőlegesek (γ = 90°)
      </text>

      {/* Tompaszög */}
      <rect x={308} y={152} width={209} height={46} rx={8} fill={ROSE_BG} />
      {vectorArrow(344, 188, 376, 188, INDIGO, 2)}
      {vectorArrow(344, 188, 318, 162, ROSE, 2)}
      <text x={382} y={172} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        a · b &lt; 0
      </text>
      <text x={382} y={188} fontSize={10.5} fill={SLATE}>
        tompaszög (90° &lt; γ ≤ 180°)
      </text>
    </svg>
  );
}

/** 5. Merőlegesség és 90°-os elforgatás: v = (3; 2) -> (−2; 3) és (2; −3). */
export function PerpendicularRotateFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const ox = 200;
  const oy = 140;
  const u = 30;
  const pt = (x: number, y: number) => ({ x: ox + x * u, y: oy - y * u });

  const V = pt(3, 2);
  const N1 = pt(-2, 3);
  const N2 = pt(2, -3);

  return (
    <svg
      viewBox="0 0 500 265"
      role="img"
      aria-label="A v = (3; 2) vektor 90 fokos elforgatásával kapott merőleges vektorok: n1 = (−2; 3) és n2 = (2; −3)"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Rács */}
      {[-3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
        <line key={`gx-${i}`} x1={ox + i * u} y1={25} x2={ox + i * u} y2={245} stroke="#e2e8f0" strokeWidth={1} />
      ))}
      {[-3, -2, -1, 0, 1, 2, 3].map((j) => (
        <line key={`gy-${j}`} x1={95} y1={oy - j * u} x2={330} y2={oy - j * u} stroke="#e2e8f0" strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      {vectorArrow(90, oy, 338, oy, SLATE, 1.5)}
      {vectorArrow(ox, 250, ox, 18, SLATE, 1.5)}
      <text x={343} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox - 14} y={24} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Derékszög-jelölések */}
      {rightAngleMark(ox, oy, V.x, V.y, N1.x, N1.y, 15, EMERALD)}
      {rightAngleMark(ox, oy, V.x, V.y, N2.x, N2.y, 15, ROSE)}

      {/* Vektorok */}
      {vectorArrow(ox, oy, V.x, V.y, INDIGO, 2.8)}
      {vectorArrow(ox, oy, N1.x, N1.y, EMERALD, 2.8)}
      {vectorArrow(ox, oy, N2.x, N2.y, ROSE, 2.8)}
      <circle cx={ox} cy={oy} r={3.5} fill={SLATE} />

      <text x={V.x + 6} y={V.y - 6} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        v = (3; 2)
      </text>
      <text x={N1.x - 6} y={N1.y - 8} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        n<tspan dy={3} fontSize={9.5}>1</tspan><tspan dy={-3}> = (−2; 3)</tspan>
      </text>
      <text x={N2.x + 8} y={N2.y + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        n<tspan dy={3} fontSize={9.5}>2</tspan><tspan dy={-3}> = (2; −3)</tspan>
      </text>

      {/* Jobb oldali szabálydoboz */}
      <rect x={358} y={40} width={132} height={170} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={424} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        90°-os elforgatás
      </text>
      <text x={424} y={88} textAnchor="middle" fontSize={11} fill={SLATE}>
        Cseréld fel a két
      </text>
      <text x={424} y={103} textAnchor="middle" fontSize={11} fill={SLATE}>
        koordinátát, és az
      </text>
      <text x={424} y={118} textAnchor="middle" fontSize={11} fill={SLATE}>
        egyik előjelét!
      </text>
      <text x={424} y={148} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        (v<tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}>; v</tspan><tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}>) ⊥ (−v</tspan><tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}>; v</tspan><tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}>)</tspan>
      </text>
      <text x={424} y={176} textAnchor="middle" fontSize={11} fill={DARK_EMERALD}>
        3·(−2) + 2·3 = 0
      </text>
      <text x={424} y={194} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        |v| = |n<tspan dy={2} fontSize={8.5}>1</tspan><tspan dy={-2}>| = |n</tspan><tspan dy={2} fontSize={8.5}>2</tspan><tspan dy={-2}>| = √13</tspan>
      </text>
    </svg>
  );
}

/** 6. Emelt: Vektorfelbontás két nem párhuzamos irányra (bázisvektorok). */
export function VectorDecompositionFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const O = { x: 60, y: 195 };
  // a = (80, -10), b = (40, -65)
  // v = 2a + 1.5b = (160 + 60, -20 - 97.5) = (220, -117.5) -> (280, 77.5)
  const A1 = { x: O.x + 80, y: O.y - 10 };
  const A2 = { x: O.x + 160, y: O.y - 20 };
  const B1 = { x: O.x + 40, y: O.y - 65 };
  const B15 = { x: O.x + 60, y: O.y - 97.5 };
  const V = { x: O.x + 220, y: O.y - 117.5 };

  return (
    <svg
      viewBox="0 0 520 230"
      role="img"
      aria-label="Egy v vektor egyértelmű felbontása két nem párhuzamos a és b bázisvektor irányába: v = 2a + 1,5b"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={8} y={8} width={504} height={214} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Párhuzamos segédvonalak (paralelogramma) */}
      <polygon
        points={`${O.x},${O.y} ${A2.x},${A2.y} ${V.x},${V.y} ${B15.x},${B15.y}`}
        fill={LILAC}
        opacity={0.45}
      />
      <line x1={A2.x} y1={A2.y} x2={V.x} y2={V.y} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="5 4" />
      <line x1={B15.x} y1={B15.y} x2={V.x} y2={V.y} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />

      {/* Skálázott komponensek */}
      {vectorArrow(O.x, O.y, A2.x, A2.y, INDIGO, 2.2)}
      {vectorArrow(O.x, O.y, B15.x, B15.y, EMERALD, 2.2)}

      {/* Alap bázisvektorok vastagabban */}
      {vectorArrow(O.x, O.y, A1.x, A1.y, DARK_INDIGO, 3.2)}
      {vectorArrow(O.x, O.y, B1.x, B1.y, DARK_EMERALD, 3.2)}

      {/* Felbontott vektor v */}
      {vectorArrow(O.x, O.y, V.x, V.y, PURPLE, 3)}
      <circle cx={O.x} cy={O.y} r={3.5} fill={SLATE} />

      <text x={102} y={208} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      <text x={182} y={196} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        2a
      </text>
      <text x={68} y={160} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        b
      </text>
      <text x={98} y={108} textAnchor="end" fontSize={12} fontWeight={700} fill={EMERALD}>
        1,5b
      </text>
      <text x={190} y={128} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        v = 2a + 1,5b
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={325} y={35} width={174} height={158} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={412} y={59} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Síkbeli felbontási tétel
      </text>
      <text x={412} y={84} textAnchor="middle" fontSize={11} fill={SLATE}>
        Ha a és b nem párhuzamos,
      </text>
      <text x={412} y={100} textAnchor="middle" fontSize={11} fill={SLATE}>
        minden síkbeli v vektor
      </text>
      <text x={412} y={116} textAnchor="middle" fontSize={11} fill={SLATE}>
        egyértelműen felírható:
      </text>
      <text x={412} y={145} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        v = λ·a + μ·b
      </text>
      <text x={412} y={172} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        (λ, μ ∈ ℝ egyértelműek)
      </text>
    </svg>
  );
}

/** 7. Emelt: Vektor a 3D térben (téglatest testátlója). */
export function Vector3DBoxFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Perspektivikus projekció: x előre-balra, y jobbra, z felfelé
  const O = { x: 165, y: 175 };
  const vx = { x: -55, y: 38 }; // v1 tengely
  const vy = { x: 135, y: 0 }; // v2 tengely
  const vz = { x: 0, y: -110 }; // v3 tengely

  const p = (a: number, b: number, c: number) => ({
    x: O.x + a * vx.x + b * vy.x + c * vz.x,
    y: O.y + a * vx.y + b * vy.y + c * vz.y,
  });

  const P000 = p(0, 0, 0);
  const P100 = p(1, 0, 0);
  const P010 = p(0, 1, 0);
  const P110 = p(1, 1, 0);
  const P001 = p(0, 0, 1);
  const P101 = p(1, 0, 1);
  const P011 = p(0, 1, 1);
  const P111 = p(1, 1, 1);

  return (
    <svg
      viewBox="0 0 520 250"
      role="img"
      aria-label="Térbeli vektor v = (v1; v2; v3) ábrázolása téglatest testátlójaként a 3D koordináta-rendszerben"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={8} y={8} width={504} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Tengelyek */}
      {vectorArrow(P000.x, P000.y, p(1.45, 0, 0).x, p(1.45, 0, 0).y, SLATE, 1.5)}
      {vectorArrow(P000.x, P000.y, p(0, 1.32, 0).x, p(0, 1.32, 0).y, SLATE, 1.5)}
      {vectorArrow(P000.x, P000.y, p(0, 0, 1.32).x, p(0, 0, 1.32).y, SLATE, 1.5)}

      <text x={p(1.52, 0, 0).x - 4} y={p(1.52, 0, 0).y + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={p(0, 1.38, 0).x} y={p(0, 1.38, 0).y + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={p(0, 0, 1.36).x - 14} y={p(0, 0, 1.36).y + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        z
      </text>

      {/* Téglatest hátsó/alsó élei */}
      <line x1={P100.x} y1={P100.y} x2={P110.x} y2={P110.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P010.x} y1={P010.y} x2={P110.x} y2={P110.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P001.x} y1={P001.y} x2={P101.x} y2={P101.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P001.x} y1={P001.y} x2={P011.x} y2={P011.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P100.x} y1={P100.y} x2={P101.x} y2={P101.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P010.x} y1={P010.y} x2={P011.x} y2={P011.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P101.x} y1={P101.y} x2={P111.x} y2={P111.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P011.x} y1={P011.y} x2={P111.x} y2={P111.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={P110.x} y1={P110.y} x2={P111.x} y2={P111.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />

      {/* Alaplap átlója */}
      <line x1={P000.x} y1={P000.y} x2={P110.x} y2={P110.y} stroke={AMBER} strokeWidth={1.8} strokeDasharray="5 3" />
      {rightAngleMark(P110.x, P110.y, P000.x, P000.y, P111.x, P111.y, 13, SLATE)}

      {/* 3D vektor */}
      {vectorArrow(P000.x, P000.y, P111.x, P111.y, PURPLE, 3)}
      <circle cx={P000.x} cy={P000.y} r={3.5} fill={SLATE} />
      <circle cx={P111.x} cy={P111.y} r={4} fill={DARK_PURPLE} />

      {/* Feliratok */}
      <text x={125} y={193} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        v<tspan dy={3} fontSize={9}>1</tspan>
      </text>
      <text x={232} y={168} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        v<tspan dy={3} fontSize={9}>2</tspan>
      </text>
      <text x={P110.x + 8} y={(P110.y + P111.y) / 2 + 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        v<tspan dy={3} fontSize={9}>3</tspan>
      </text>
      <text x={P111.x + 8} y={P111.y - 6} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        v = (v<tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}>; v</tspan><tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}>; v</tspan><tspan dy={3} fontSize={9}>3</tspan><tspan dy={-3}>)</tspan>
      </text>

      {/* Jobb oldali képletpanel */}
      <rect x={340} y={36} width={160} height={174} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={420} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Vektorok a 3D térben
      </text>
      <text x={420} y={88} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        |v| = √(v<tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}>² + v</tspan><tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}>² + v</tspan><tspan dy={3} fontSize={9}>3</tspan><tspan dy={-3}>²)</tspan>
      </text>
      <text x={420} y={120} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        a · b = a<tspan dy={3} fontSize={8.5}>1</tspan><tspan dy={-3}>b</tspan><tspan dy={3} fontSize={8.5}>1</tspan><tspan dy={-3}> + a</tspan><tspan dy={3} fontSize={8.5}>2</tspan><tspan dy={-3}>b</tspan><tspan dy={3} fontSize={8.5}>2</tspan><tspan dy={-3}> + a</tspan><tspan dy={3} fontSize={8.5}>3</tspan><tspan dy={-3}>b</tspan><tspan dy={3} fontSize={8.5}>3</tspan>
      </text>
      <text x={420} y={152} textAnchor="middle" fontSize={11} fill={SLATE}>
        a ⊥ b  ⇔  a · b = 0
      </text>
      <text x={420} y={180} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Minden síkbeli képlet
      </text>
      <text x={420} y={195} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        kiegészül a 3. koordinátával!
      </text>
    </svg>
  );
}

/** 8. Emelt: Rombusz átlóinak merőlegessége és Thalesz-tétel vektoros bizonyítása. */
export function VectorProofFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal panel: Rombusz
  const A = { x: 45, y: 175 };
  const B = { x: 145, y: 175 };
  const D = { x: 105, y: 95 };
  const C = { x: 205, y: 95 };
  const M = { x: 125, y: 135 };

  // Jobb panel: Thalesz-tétel
  const O = { x: 405, y: 155 };
  const R = 72;
  const TA = { x: O.x - R, y: O.y };
  const TB = { x: O.x + R, y: O.y };
  const TP = { x: O.x + R * Math.cos(-1.15), y: O.y + R * Math.sin(-1.15) };

  return (
    <svg
      viewBox="0 0 540 225"
      role="img"
      aria-label="Rombusz átlóinak merőlegessége és a Thalesz-tétel vektoros bizonyítása skaláris szorzattal"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal panel: Rombusz */}
      <rect x={10} y={10} width={252} height={205} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={136} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Rombusz átlói: (a + b) · (a − b) = 0
      </text>

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={INDIGO_BG} opacity={0.4} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.6} />

      {vectorArrow(A.x, A.y, B.x, B.y, INDIGO, 2.4)}
      {vectorArrow(A.x, A.y, D.x, D.y, EMERALD, 2.4)}
      {vectorArrow(A.x, A.y, C.x, C.y, PURPLE, 2.4)}
      {vectorArrow(D.x, D.y, B.x, B.y, ROSE, 2.4)}
      {rightAngleMark(M.x, M.y, C.x, C.y, B.x, B.y, 12, SLATE)}

      <text x={95} y={193} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      <text x={64} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        b
      </text>
      <text x={182} y={120} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        a + b
      </text>
      <text x={142} y={156} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        a − b
      </text>
      <text x={136} y={208} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        |a| = |b| ⇒ |a|² − |b|² = 0
      </text>

      {/* Jobb panel: Thalesz-tétel */}
      <rect x={274} y={10} width={256} height={205} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={402} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Thalesz-tétel: (p − r) · (p + r) = 0
      </text>

      {/* Félkör */}
      <path
        d={`M ${TA.x} ${TA.y} A ${R} ${R} 0 0 1 ${TB.x} ${TB.y}`}
        fill={EMERALD_BG}
        fillOpacity={0.35}
        stroke={SLATE}
        strokeWidth={1.6}
      />
      <line x1={TA.x} y1={TA.y} x2={TB.x} y2={TB.y} stroke={SLATE} strokeWidth={1.6} />

      {/* Vektorok */}
      {vectorArrow(O.x, O.y, TB.x, TB.y, INDIGO, 2.2)}
      {vectorArrow(O.x, O.y, TP.x, TP.y, AMBER, 2.2)}
      {vectorArrow(TA.x, TA.y, TP.x, TP.y, EMERALD, 2.4)}
      {vectorArrow(TB.x, TB.y, TP.x, TP.y, ROSE, 2.4)}
      {rightAngleMark(TP.x, TP.y, TA.x, TA.y, TB.x, TB.y, 13, SLATE)}

      <circle cx={O.x} cy={O.y} r={3.5} fill={SLATE} />
      <circle cx={TP.x} cy={TP.y} r={3.5} fill={DARK_EMERALD} />
      <text x={TA.x - 10} y={TA.y + 15} fontSize={11.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <text x={TB.x + 4} y={TB.y + 15} fontSize={11.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <text x={O.x - 4} y={O.y + 16} fontSize={11.5} fontWeight={700} fill={SLATE}>
        O
      </text>
      <text x={TP.x + 6} y={TP.y - 8} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        P
      </text>
      <text x={442} y={170} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        r
      </text>
      <text x={414} y={128} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        p
      </text>
      <text x={402} y={208} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        |p| = |r| ⇒ |p|² − |r|² = 0
      </text>
    </svg>
  );
}
