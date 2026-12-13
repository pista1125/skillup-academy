/** 14.3 Gúla, kúp és csonka testek – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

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

/** 1. Szabályos négyzet alapú gúla két jellegzetes derékszögű háromszöge. */
export function SquarePyramidTrianglesFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Közös csúcsok: A(65, 215), B(215, 215), C(265, 165), D(115, 165), O(165, 190), M(165, 42)
  // BC oldal felezőpontja F(240, 190)
  return (
    <svg
      viewBox="0 0 540 265"
      role="img"
      aria-label="Szabályos négyzet alapú gúla két jellegzetes derékszögű háromszöge: testmagasság-oldallapmagasság és testmagasság-oldalél háromszög"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal panel: OMF (m, a/2, m_o) */}
      <rect x={8} y={8} width={256} height={248} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={136} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        1. háromszög: m, a/2, oldallap-magasság
      </text>

      {/* Alaplap ABCD */}
      <polygon points="48,215 182,215 224,173 90,173" fill={INDIGO_BG} fillOpacity={0.35} />
      {/* Hátsó élek szaggatottan */}
      <line x1={48} y1={215} x2={90} y2={173} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={90} y1={173} x2={224} y2={173} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={136} y1={52} x2={90} y2={173} stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" />

      {/* Kiemelt OMF derékszögű háromszög: O(136,194), M(136,52), F(203,194) */}
      <polygon points="136,194 136,52 203,194" fill={EMERALD_BG} fillOpacity={0.65} />
      {rightAngleMark(136, 194, 136, 52, 203, 194, 13, EMERALD)}

      {/* Elülső élek */}
      <line x1={48} y1={215} x2={182} y2={215} stroke={SLATE} strokeWidth={2} />
      <line x1={182} y1={215} x2={224} y2={173} stroke={SLATE} strokeWidth={2} />
      <line x1={136} y1={52} x2={48} y2={215} stroke={SLATE} strokeWidth={1.8} />
      <line x1={136} y1={52} x2={182} y2={215} stroke={SLATE} strokeWidth={1.8} />
      <line x1={136} y1={52} x2={224} y2={173} stroke={SLATE} strokeWidth={1.8} />

      {/* Kiemelt háromszög oldalai */}
      <line x1={136} y1={52} x2={136} y2={194} stroke={INDIGO} strokeWidth={2.5} />
      <line x1={136} y1={194} x2={203} y2={194} stroke={EMERALD} strokeWidth={2.5} />
      <line x1={136} y1={52} x2={203} y2={194} stroke={ROSE} strokeWidth={2.5} />

      {/* Pontok és címkék */}
      <circle cx={136} cy={52} r={3.5} fill={DARK_INDIGO} />
      <circle cx={136} cy={194} r={3.2} fill={INDIGO} />
      <circle cx={203} cy={194} r={3.2} fill={ROSE} />
      <text x={136} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>M</text>
      <text x={124} y={205} fontSize={11} fontWeight={700} fill={INDIGO}>O</text>
      <text x={209} y={202} fontSize={11} fontWeight={700} fill={ROSE}>F</text>
      <text x={125} y={132} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={170} y={208} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>a/2</text>
      <text x={181} y={120} fontSize={13} fontWeight={700} fill={ROSE}>
        m<tspan dy="3" fontSize="9">o</tspan>
      </text>
      <text x={115} y={232} textAnchor="middle" fontSize={12} fill={SLATE}>a</text>
      <text x={136} y={248} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        m<tspan dy="-4" fontSize="8">2</tspan><tspan dy="4"> + (a/2)</tspan><tspan dy="-4" fontSize="8">2</tspan><tspan dy="4"> = m</tspan><tspan dy="3" fontSize="8">o</tspan><tspan dy="-7" fontSize="8">2</tspan>
      </text>

      {/* Jobb panel: OMB (m, d/2 = a√2/2, b) */}
      <rect x={276} y={8} width={256} height={248} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={404} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        2. háromszög: m, alapátló fele, oldalél
      </text>

      {/* Alaplap ABCD */}
      <polygon points="316,215 450,215 492,173 358,173" fill={LILAC} fillOpacity={0.35} />
      <line x1={316} y1={215} x2={358} y2={173} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={358} y1={173} x2={492} y2={173} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={404} y1={52} x2={358} y2={173} stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" />
      {/* Másik átlóhalvány */}
      <line x1={316} y1={215} x2={492} y2={173} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />

      {/* Kiemelt OMC derékszögű háromszög: O(404,194), M(404,52), C(492,173) */}
      <polygon points="404,194 404,52 492,173" fill={AMBER_BG} fillOpacity={0.68} />
      {rightAngleMark(404, 194, 404, 52, 492, 173, 13, AMBER)}

      {/* Elülső élek */}
      <line x1={316} y1={215} x2={450} y2={215} stroke={SLATE} strokeWidth={2} />
      <line x1={450} y1={215} x2={492} y2={173} stroke={SLATE} strokeWidth={2} />
      <line x1={404} y1={52} x2={316} y2={215} stroke={SLATE} strokeWidth={1.8} />
      <line x1={404} y1={52} x2={450} y2={215} stroke={SLATE} strokeWidth={1.8} />

      {/* Kiemelt háromszög oldalai */}
      <line x1={404} y1={52} x2={404} y2={194} stroke={INDIGO} strokeWidth={2.5} />
      <line x1={404} y1={194} x2={492} y2={173} stroke={AMBER} strokeWidth={2.5} />
      <line x1={404} y1={52} x2={492} y2={173} stroke={PURPLE} strokeWidth={2.6} />

      {/* Pontok és címkék */}
      <circle cx={404} cy={52} r={3.5} fill={DARK_PURPLE} />
      <circle cx={404} cy={194} r={3.2} fill={INDIGO} />
      <circle cx={492} cy={173} r={3.2} fill={PURPLE} />
      <text x={404} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>M</text>
      <text x={392} y={205} fontSize={11} fontWeight={700} fill={INDIGO}>O</text>
      <text x={500} y={177} fontSize={11} fontWeight={700} fill={PURPLE}>C</text>
      <text x={393} y={132} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={456} y={197} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>a√2/2</text>
      <text x={458} y={110} fontSize={13} fontWeight={700} fill={PURPLE}>b</text>
      <text x={383} y={232} textAnchor="middle" fontSize={12} fill={SLATE}>a</text>
      <text x={404} y={248} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        m<tspan dy="-4" fontSize="8">2</tspan><tspan dy="4"> + (a√2/2)</tspan><tspan dy="-4" fontSize="8">2</tspan><tspan dy="4"> = b</tspan><tspan dy="-4" fontSize="8">2</tspan>
      </text>
    </svg>
  );
}

/** 2. Szabályos tetraéder: minden éle a, magassága m = a√6/3. */
export function RegularTetrahedronFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // A(72, 200), B(232, 200), C(172, 152), S(158, 184) súlypont, D(158, 42)
  return (
    <svg
      viewBox="0 0 480 240"
      role="img"
      aria-label="Szabályos tetraéder a éllel, m magassággal és az alapháromszög köré írt kör sugarával"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={8} y={8} width={464} height={224} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Alaplap ABC */}
      <polygon points="62,202 232,202 184,152" fill={LILAC} fillOpacity={0.5} />
      {/* Kiemelt DSA derékszögű háromszög: S(159, 185), D(159, 38), A(62, 202) */}
      <polygon points="159,185 159,38 62,202" fill={INDIGO_BG} fillOpacity={0.6} />
      {rightAngleMark(159, 185, 159, 38, 62, 202, 13, INDIGO)}

      {/* Hátsó él AC és súlyvonal */}
      <line x1={62} y1={202} x2={184} y2={152} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={184} y1={152} x2={232} y2={202} stroke={SLATE} strokeWidth={2} />
      <line x1={62} y1={202} x2={232} y2={202} stroke={SLATE} strokeWidth={2.2} />

      {/* Oldalélek */}
      <line x1={159} y1={38} x2={62} y2={202} stroke={PURPLE} strokeWidth={2.4} />
      <line x1={159} y1={38} x2={232} y2={202} stroke={SLATE} strokeWidth={2} />
      <line x1={159} y1={38} x2={184} y2={152} stroke={SLATE} strokeWidth={1.7} />

      {/* Magasság és R = a√3/3 */}
      <line x1={159} y1={38} x2={159} y2={185} stroke={INDIGO} strokeWidth={2.5} />
      <line x1={159} y1={185} x2={62} y2={202} stroke={EMERALD} strokeWidth={2.4} />

      {/* Pontok */}
      <circle cx={159} cy={38} r={3.5} fill={DARK_PURPLE} />
      <circle cx={159} cy={185} r={3.2} fill={INDIGO} />
      <circle cx={62} cy={202} r={3.2} fill={SLATE} />
      <circle cx={232} cy={202} r={3.2} fill={SLATE} />
      <circle cx={184} cy={152} r={3} fill={MUTED} />

      <text x={159} y={29} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>D</text>
      <text x={50} y={210} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={240} y={210} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={191} y={149} fontSize={12} fontWeight={700} fill={MUTED}>C</text>
      <text x={166} y={193} fontSize={11} fontWeight={700} fill={INDIGO}>S</text>

      <text x={100} y={115} fontSize={13} fontWeight={700} fill={PURPLE}>a</text>
      <text x={148} y={218} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>a</text>
      <text x={168} y={120} fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={112} y={189} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>R</text>

      {/* Jobb oldali képletkártya */}
      <rect x={268} y={28} width={188} height={184} rx={10} fill="#ffffff" stroke="#e2e8f0" />
      <text x={362} y={50} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Szabályos tetraéder (él: a)
      </text>
      <line x1={284} y1={60} x2={440} y2={60} stroke="#e2e8f0" />
      <text x={282} y={82} fontSize={11.5} fill={SLATE}>Alap köré írt kör sugara:</text>
      <text x={282} y={99} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>R = a√3 / 3</text>
      <text x={282} y={123} fontSize={11.5} fill={SLATE}>Testmagasság:</text>
      <text x={282} y={140} fontSize={12} fontWeight={700} fill={INDIGO}>m = √(a² − R²) = a√6 / 3</text>
      <text x={282} y={165} fontSize={11.5} fill={SLATE}>Felszín és térfogat:</text>
      <text x={282} y={182} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>A = a²√3</text>
      <text x={282} y={200} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>V = a³√2 / 12</text>
    </svg>
  );
}

/** 3. Forgáskúp és tengelymetszete (r, m, a derékszögű háromszöggel). */
export function ConeAxialSectionFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 250"
      role="img"
      aria-label="Forgáskúp 3D nézete és egyenlő szárú háromszög tengelymetszete az r, m, a derékszögű háromszöggel"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal panel: 3D forgáskúp */}
      <rect x={8} y={8} width={244} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={130} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Egyenes körkúp (forgáskúp)
      </text>

      {/* Alapkör hátsó és elülső íve */}
      <ellipse cx={130} cy={196} rx={78} ry={22} fill={INDIGO_BG} fillOpacity={0.45} stroke="none" />
      <path d="M 52 196 A 78 22 0 0 1 208 196" fill="none" stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <path d="M 52 196 A 78 22 0 0 0 208 196" fill="none" stroke={SLATE} strokeWidth={2} />

      {/* Kiemelt derékszögű háromszög: O(130,196), M(130,48), B(208,196) */}
      <polygon points="130,196 130,48 208,196" fill={AMBER_BG} fillOpacity={0.62} />
      {rightAngleMark(130, 196, 130, 48, 208, 196, 13, INDIGO)}

      {/* Alkotók */}
      <line x1={130} y1={48} x2={52} y2={196} stroke={SLATE} strokeWidth={2} />
      <line x1={130} y1={48} x2={208} y2={196} stroke={ROSE} strokeWidth={2.5} />
      {/* Magasság és sugár */}
      <line x1={130} y1={48} x2={130} y2={196} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={130} y1={196} x2={208} y2={196} stroke={EMERALD} strokeWidth={2.4} />

      <circle cx={130} cy={48} r={3.5} fill={DARK_INDIGO} />
      <circle cx={130} cy={196} r={3.2} fill={INDIGO} />
      <text x={130} y={40} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>M</text>
      <text x={119} y={208} fontSize={11} fontWeight={700} fill={INDIGO}>O</text>
      <text x={119} y={132} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={169} y={210} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={180} y={120} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={130} y={234} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        a² = r² + m²
      </text>

      {/* Jobb panel: Tengelymetszet */}
      <rect x={268} y={8} width={244} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={390} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Tengelymetszet (egyenlő szárú △)
      </text>

      {/* Egyenlő szárú háromszög: A(304, 198), B(476, 198), M(390, 50) */}
      <polygon points="304,198 476,198 390,50" fill={LILAC} fillOpacity={0.45} stroke={SLATE} strokeWidth={2} />
      {/* Jobb fél kiemelése */}
      <polygon points="390,198 476,198 390,50" fill={EMERALD_BG} fillOpacity={0.5} />
      {rightAngleMark(390, 198, 390, 50, 476, 198, 13, INDIGO)}
      {/* Nyílásszög 2φ a csúcsnál */}
      {angleArc(390, 50, 304, 198, 476, 198, 28, PURPLE, LILAC)}
      {/* Alapszög α */}
      {angleArc(476, 198, 390, 198, 390, 50, 24, AMBER, AMBER_BG)}

      <line x1={390} y1={50} x2={390} y2={198} stroke={INDIGO} strokeWidth={2.2} strokeDasharray="6 3" />
      <line x1={390} y1={50} x2={476} y2={198} stroke={ROSE} strokeWidth={2.4} />
      <line x1={390} y1={198} x2={476} y2={198} stroke={EMERALD} strokeWidth={2.4} />

      <text x={390} y={92} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>2ω</text>
      <text x={445} y={191} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>α</text>
      <text x={380} y={136} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={346} y={213} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>r</text>
      <text x={433} y={213} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={338} y={120} fontSize={13} fontWeight={700} fill={SLATE}>a</text>
      <text x={443} y={120} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={390} y={234} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Alap = 2r, szár = a, csúcsszög = 2ω
      </text>
    </svg>
  );
}

/** 4. A forgáskúp palástjának kiterítése körcikké. */
export function ConeNetSectorFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Körcikk középpont: (355, 62), sugár a = 128, középponti szög 110° (szimmetrikusan lefelé: 35° és 145°)
  const cx = 355;
  const cy = 58;
  const R = 128;
  const rad1 = (32 * Math.PI) / 180;
  const rad2 = (148 * Math.PI) / 180;
  const x1 = cx + R * Math.cos(rad1);
  const y1 = cy + R * Math.sin(rad1);
  const x2 = cx + R * Math.cos(rad2);
  const y2 = cy + R * Math.sin(rad2);

  return (
    <svg
      viewBox="0 0 540 250"
      role="img"
      aria-label="A forgáskúp palástjának kiterítése a sugarú, φ középponti szögű körcikké, amelynek ívhossza 2rπ"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={8} y={8} width={524} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Bal: kúp */}
      <text x={110} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Forgáskúp
      </text>
      <ellipse cx={110} cy={186} rx={52} ry={15} fill={EMERALD_BG} fillOpacity={0.6} />
      <path d="M 58 186 A 52 15 0 0 1 162 186" fill="none" stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
      <path d="M 58 186 A 52 15 0 0 0 162 186" fill="none" stroke={EMERALD} strokeWidth={2.4} />
      <line x1={110} y1={56} x2={58} y2={186} stroke={ROSE} strokeWidth={2.4} />
      <line x1={110} y1={56} x2={162} y2={186} stroke={ROSE} strokeWidth={2.4} />
      <line x1={110} y1={186} x2={162} y2={186} stroke={EMERALD} strokeWidth={2} />
      <circle cx={110} cy={186} r={2.8} fill={EMERALD} />
      <text x={136} y={181} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={146} y={118} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={110} y={222} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Alapkör kerülete: 2rπ
      </text>

      {/* Nyíl */}
      <line x1={184} y1={124} x2={228} y2={124} stroke={INDIGO} strokeWidth={2.2} />
      <polygon points="236,124 225,118 225,130" fill={INDIGO} />
      <text x={208} y={112} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        kiterítés
      </text>

      {/* Jobb: körcikk + alapkör */}
      <text x={375} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Kiterített palást (körcikk)
      </text>
      <path
        d={`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
        fill={LILAC}
        fillOpacity={0.75}
        stroke={ROSE}
        strokeWidth={2.2}
      />
      {/* Ív kiemelése zölddel */}
      <path
        d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={3}
      />
      {/* Középponti szög ív */}
      {angleArc(cx, cy, x1, y1, x2, y2, 30, PURPLE, INDIGO_BG)}
      <text x={cx} y={cy + 46} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>φ</text>
      <text x={cx + 58} y={cy + 32} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={cx - 64} y={cy + 32} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={cx} y={cy + R + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        ívhossz = 2rπ
      </text>

      {/* Képlet jobb sarokban */}
      <rect x={442} y={145} width={82} height={84} rx={8} fill="#ffffff" stroke="#e2e8f0" />
      <text x={483} y={165} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        φ = (r/a)·360°
      </text>
      <text x={483} y={187} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        T<tspan dy="3" fontSize="8">p</tspan><tspan dy="-3"> = rπa</tspan>
      </text>
      <circle cx={483} cy={210} r={12} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
      <text x={483} y={214} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_EMERALD}>r</text>
    </svg>
  );
}

/** 5. Szabályos négyzet alapú csonka gúla és trapéz oldallapja. */
export function TruncatedPyramidFigure({ maxWidth = 530 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 530 250"
      role="img"
      aria-label="Szabályos négyzet alapú csonka gúla a1 és a2 alapélekkel, m magassággal és trapéz oldallappal"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal panel: 3D csonka gúla */}
      <rect x={8} y={8} width={274} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={145} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Szabályos négyzet alapú csonka gúla
      </text>

      {/* Alsó alaplap */}
      <polygon points="44,208 200,208 248,164 92,164" fill={INDIGO_BG} fillOpacity={0.35} />
      {/* Felső alaplap */}
      <polygon points="94,88 178,88 206,62 122,62" fill={LILAC} fillOpacity={0.65} stroke={SLATE} strokeWidth={1.8} />

      {/* Hátsó élek */}
      <line x1={44} y1={208} x2={92} y2={164} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={92} y1={164} x2={248} y2={164} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={122} y1={62} x2={92} y2={164} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />

      {/* Elülső élek */}
      <line x1={44} y1={208} x2={200} y2={208} stroke={SLATE} strokeWidth={2} />
      <line x1={200} y1={208} x2={248} y2={164} stroke={SLATE} strokeWidth={2} />
      <line x1={94} y1={88} x2={44} y2={208} stroke={SLATE} strokeWidth={2} />
      <line x1={178} y1={88} x2={200} y2={208} stroke={SLATE} strokeWidth={2} />
      <line x1={206} y1={62} x2={248} y2={164} stroke={SLATE} strokeWidth={2} />

      {/* Kiemelt derékszögű háromszög jobb oldalon: F2(192,75) -> lábpont P(192,186) -> F1(224,186) */}
      <polygon points="192,75 192,186 224,186" fill={AMBER_BG} fillOpacity={0.75} />
      {rightAngleMark(192, 186, 192, 75, 224, 186, 11, INDIGO)}
      <line x1={192} y1={75} x2={192} y2={186} stroke={INDIGO} strokeWidth={2.3} />
      <line x1={192} y1={186} x2={224} y2={186} stroke={EMERALD} strokeWidth={2.3} />
      <line x1={192} y1={75} x2={224} y2={186} stroke={ROSE} strokeWidth={2.5} />

      {/* Testmagasság a tengelyen */}
      <line x1={148} y1={75} x2={148} y2={186} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />

      <text x={140} y={136} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>m</text>
      <text x={184} y={136} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>m</text>
      <text x={218} y={128} fontSize={12.5} fontWeight={700} fill={ROSE}>
        m<tspan dy="3" fontSize="9">o</tspan>
      </text>
      <text x={208} y={200} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        (a<tspan dy="2" fontSize="8">1</tspan><tspan dy="-2">−a</tspan><tspan dy="2" fontSize="8">2</tspan><tspan dy="-2">)/2</tspan>
      </text>
      <text x={122} y={224} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        a<tspan dy="3" fontSize="9">1</tspan>
      </text>
      <text x={136} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        a<tspan dy="3" fontSize="9">2</tspan>
      </text>

      {/* Jobb panel: Egyetlen trapéz oldallap */}
      <rect x={294} y={8} width={228} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={408} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Oldallap (húrtrapéz)
      </text>

      {/* Trapéz: (328,192), (488,192), (452,72), (364,72) */}
      <polygon points="328,192 488,192 452,72 364,72" fill={ROSE_BG} fillOpacity={0.5} stroke={SLATE} strokeWidth={2} />
      <line x1={364} y1={72} x2={364} y2={192} stroke={ROSE} strokeWidth={2.3} strokeDasharray="5 3" />
      {rightAngleMark(364, 192, 364, 72, 488, 192, 12, ROSE)}

      <text x={408} y={64} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        a<tspan dy="3" fontSize="9">2</tspan>
      </text>
      <text x={408} y={208} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        a<tspan dy="3" fontSize="9">1</tspan>
      </text>
      <text x={374} y={136} fontSize={12.5} fontWeight={700} fill={ROSE}>
        m<tspan dy="3" fontSize="9">o</tspan>
      </text>
      <text x={338} y={132} fontSize={12} fontWeight={700} fill={SLATE}>b</text>
      <text x={408} y={232} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        T<tspan dy="3" fontSize="8">lap</tspan><tspan dy="-3"> = (a</tspan><tspan dy="3" fontSize="8">1</tspan><tspan dy="-3"> + a</tspan><tspan dy="3" fontSize="8">2</tspan><tspan dy="-3">) · m</tspan><tspan dy="3" fontSize="8">o</tspan><tspan dy="-3"> / 2</tspan>
      </text>
    </svg>
  );
}

/** 6. Csonka kúp és tengelymetszete (R−r, m, a derékszögű háromszöggel). */
export function TruncatedConeSectionFigure({ maxWidth = 530 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 530 250"
      role="img"
      aria-label="Csonka kúp 3D nézete és húrtrapéz tengelymetszete az R mínusz r, m, a derékszögű háromszöggel"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal panel: 3D csonka kúp */}
      <rect x={8} y={8} width={246} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={131} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Egyenes csonka kúp
      </text>

      {/* Alsó kör */}
      <ellipse cx={131} cy={196} rx={78} ry={20} fill={INDIGO_BG} fillOpacity={0.45} />
      <path d="M 53 196 A 78 20 0 0 1 209 196" fill="none" stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <path d="M 53 196 A 78 20 0 0 0 209 196" fill="none" stroke={SLATE} strokeWidth={2} />

      {/* Felső kör */}
      <ellipse cx={131} cy={76} rx={44} ry={12} fill={LILAC} fillOpacity={0.75} stroke={SLATE} strokeWidth={1.8} />

      {/* Alkotók */}
      <line x1={87} y1={76} x2={53} y2={196} stroke={SLATE} strokeWidth={2} />
      <line x1={175} y1={76} x2={209} y2={196} stroke={ROSE} strokeWidth={2.5} />

      {/* Tengely és sugarak */}
      <line x1={131} y1={76} x2={131} y2={196} stroke={INDIGO} strokeWidth={2.2} strokeDasharray="5 3" />
      <line x1={131} y1={76} x2={175} y2={76} stroke={PURPLE} strokeWidth={2} />
      <line x1={131} y1={196} x2={209} y2={196} stroke={EMERALD} strokeWidth={2} />

      <text x={153} y={71} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r</text>
      <text x={170} y={210} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>R</text>
      <text x={122} y={142} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={200} y={136} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={131} y={234} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        T<tspan dy="3" fontSize="8">p</tspan><tspan dy="-3"> = π(R + r)a</tspan>
      </text>

      {/* Jobb panel: Tengelymetszet (húrtrapéz) */}
      <rect x={270} y={8} width={252} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={396} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Tengelymetszet (húrtrapéz)
      </text>

      {/* Trapéz: A(304,194), B(488,194), C(446,72), D(346,72) */}
      <polygon points="304,194 488,194 446,72 346,72" fill={LILAC} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      {/* Kiemelt derékszögű háromszög jobb szélen: (446,72), (446,194), (488,194) */}
      <polygon points="446,72 446,194 488,194" fill={AMBER_BG} fillOpacity={0.78} />
      {rightAngleMark(446, 194, 446, 72, 488, 194, 12, INDIGO)}

      {/* Tengely és kiemelt szakaszok */}
      <line x1={396} y1={72} x2={396} y2={194} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={446} y1={72} x2={446} y2={194} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={446} y1={194} x2={488} y2={194} stroke={EMERALD} strokeWidth={2.5} />
      <line x1={446} y1={72} x2={488} y2={194} stroke={ROSE} strokeWidth={2.5} />

      <text x={396} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>2r</text>
      <text x={350} y={210} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>R</text>
      <text x={421} y={210} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>r</text>
      <text x={469} y={210} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>R − r</text>
      <text x={438} y={138} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={476} y={134} fontSize={13} fontWeight={700} fill={ROSE}>a</text>
      <text x={396} y={234} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        a² = m² + (R − r)²
      </text>
    </svg>
  );
}

/** 7. Csonka kúp / gúla kiegészítése teljes testté (hasonlósági levezetés). */
export function FrustumSimilarityFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  // Teljes kúp tengelymetszete: csúcs M(165, 34), alap (-100..+100) y=214 -> (65, 214) és (265, 214)
  // Levágás y = 116: arány h / (m+h) = (116-34)/(214-34) = 82/180
  // r félhossz = 100 * 82/180 = 45.6 -> (119.4, 116) és (210.6, 116)
  return (
    <svg
      viewBox="0 0 500 245"
      role="img"
      aria-label="Csonka kúp kiegészítése teljes kúppá: a levágott kúp és a teljes kúp hasonlósága"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={8} y={8} width={484} height={229} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Csonka rész (alsó trapéz) */}
      <polygon points="65,214 265,214 211,116 119,116" fill={INDIGO_BG} fillOpacity={0.58} stroke={SLATE} strokeWidth={2} />
      {/* Kiegészített kis kúp (felső háromszög) */}
      <polygon points="119,116 211,116 165,34" fill={AMBER_BG} fillOpacity={0.62} stroke={AMBER} strokeWidth={1.8} strokeDasharray="5 4" />

      {/* Tengely */}
      <line x1={165} y1={34} x2={165} y2={214} stroke={INDIGO} strokeWidth={2.2} />
      {/* Felső és alsó sugár */}
      <line x1={165} y1={116} x2={211} y2={116} stroke={PURPLE} strokeWidth={2.4} />
      <line x1={165} y1={214} x2={265} y2={214} stroke={EMERALD} strokeWidth={2.4} />
      {rightAngleMark(165, 116, 165, 34, 211, 116, 11, PURPLE)}
      {rightAngleMark(165, 214, 165, 116, 265, 214, 12, EMERALD)}

      {/* Méretcímkék */}
      <circle cx={165} cy={34} r={3.5} fill={DARK_AMBER} />
      <text x={165} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>M (csúcs)</text>
      <text x={156} y={82} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>h</text>
      <text x={156} y={170} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>m</text>
      <text x={190} y={110} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r</text>
      <text x={218} y={228} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>R</text>
      <text x={108} y={168} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>csonka test</text>

      {/* Jobb oldali levezetés-kártya */}
      <rect x={288} y={24} width={190} height={196} rx={10} fill="#ffffff" stroke="#e2e8f0" />
      <text x={383} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Hasonlósági arány
      </text>
      <line x1={302} y1={56} x2={464} y2={56} stroke="#e2e8f0" />
      <text x={383} y={80} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        h / (h + m) = r / R
      </text>
      <text x={383} y={106} textAnchor="middle" fontSize={12} fill={SLATE}>
        h = m·r / (R − r)
      </text>
      <text x={383} y={132} textAnchor="middle" fontSize={12} fill={SLATE}>
        h + m = m·R / (R − r)
      </text>
      <line x1={302} y1={146} x2={464} y2={146} stroke="#e2e8f0" />
      <text x={383} y={168} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        V<tspan dy="3" fontSize="8">csonka</tspan><tspan dy="-3"> = V</tspan><tspan dy="3" fontSize="8">teljes</tspan><tspan dy="-3"> − V</tspan><tspan dy="3" fontSize="8">kis</tspan>
      </text>
      <text x={383} y={193} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        = (πm/3)(R² + Rr + r²)
      </text>
    </svg>
  );
}

/** 8. Szögfüggvényes gúla: oldallap hajlásszöge (α) és oldalél hajlásszöge (β). */
export function PyramidAnglesTrigFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 250"
      role="img"
      aria-label="Szabályos négyzet alapú gúla oldallapjának α és oldalélének β hajlásszöge az alapsíkkal"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x={8} y={8} width={504} height={234} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Gúla bal oldalon */}
      <polygon points="48,206 196,206 244,162 96,162" fill={INDIGO_BG} fillOpacity={0.35} />
      <line x1={48} y1={206} x2={96} y2={162} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={96} y1={162} x2={244} y2={162} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={146} y1={42} x2={96} y2={162} stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" />

      {/* Elülső élek */}
      <line x1={48} y1={206} x2={196} y2={206} stroke={SLATE} strokeWidth={2} />
      <line x1={196} y1={206} x2={244} y2={162} stroke={SLATE} strokeWidth={2} />
      <line x1={146} y1={42} x2={196} y2={206} stroke={SLATE} strokeWidth={1.8} />

      {/* Oldalél hajlásszöge β bal elülső A(48,206) csúcsnál: O(146,184), M(146,42), A(48,206) */}
      <polygon points="146,184 146,42 48,206" fill={LILAC} fillOpacity={0.55} />
      {angleArc(48, 206, 146, 184, 146, 42, 26, PURPLE, LILAC)}
      <line x1={146} y1={184} x2={48} y2={206} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={146} y1={42} x2={48} y2={206} stroke={PURPLE} strokeWidth={2.5} />

      {/* Oldallap hajlásszöge α jobb oldali F(220,184) felezőpontnál: O(146,184), M(146,42), F(220,184) */}
      <polygon points="146,184 146,42 220,184" fill={ROSE_BG} fillOpacity={0.58} />
      {angleArc(220, 184, 146, 184, 146, 42, 24, ROSE, ROSE_BG)}
      {rightAngleMark(146, 184, 146, 42, 220, 184, 12, INDIGO)}
      <line x1={146} y1={184} x2={220} y2={184} stroke={ROSE} strokeWidth={2.2} />
      <line x1={146} y1={42} x2={220} y2={184} stroke={ROSE} strokeWidth={2.5} />
      <line x1={146} y1={42} x2={244} y2={162} stroke={SLATE} strokeWidth={1.6} />

      {/* Magasság */}
      <line x1={146} y1={42} x2={146} y2={184} stroke={INDIGO} strokeWidth={2.5} />

      <circle cx={146} cy={42} r={3.5} fill={DARK_INDIGO} />
      <circle cx={146} cy={184} r={3} fill={INDIGO} />
      <circle cx={220} cy={184} r={3} fill={ROSE} />
      <circle cx={48} cy={206} r={3} fill={PURPLE} />

      <text x={146} y={33} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>M</text>
      <text x={146} y={198} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>O</text>
      <text x={228} y={190} fontSize={11} fontWeight={700} fill={ROSE}>F</text>
      <text x={36} y={212} fontSize={11} fontWeight={700} fill={PURPLE}>A</text>
      <text x={138} y={122} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>m</text>
      <text x={78} y={194} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>β</text>
      <text x={194} y={178} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>α</text>

      {/* Jobb oldali összefoglaló kártya */}
      <rect x={274} y={24} width={222} height={198} rx={10} fill="#ffffff" stroke="#e2e8f0" />
      <text x={385} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Szabályos négyzet alapú gúla szögei
      </text>
      <line x1={288} y1={56} x2={482} y2={56} stroke="#e2e8f0" />

      <text x={288} y={78} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Oldallap hajlásszöge (α):
      </text>
      <text x={288} y={96} fontSize={11.5} fill={SLATE}>
        tg α = m / (a/2) = 2m / a
      </text>
      <text x={288} y={113} fontSize={11} fill={MUTED}>
        (OMF háromszögben, F oldalfelező)
      </text>

      <text x={288} y={142} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Oldalél hajlásszöge (β):
      </text>
      <text x={288} y={160} fontSize={11.5} fill={SLATE}>
        tg β = m / (a√2/2) = √2·m / a
      </text>
      <text x={288} y={177} fontSize={11} fill={MUTED}>
        (OMA háromszögben, OA = d/2)
      </text>

      <line x1={288} y1={190} x2={482} y2={190} stroke="#e2e8f0" />
      <text x={385} y={209} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Mindig igaz: tg α = √2 · tg β  (α &gt; β)
      </text>
    </svg>
  );
}
