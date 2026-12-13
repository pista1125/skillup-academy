/** 13.4 A kör egyenlete, kör és egyenes – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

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
  r = 13,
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

/** 1. A kör középponti egyenlete: O(u; v), P(x; y) és a Pitagorasz-háromszög. */
export function CircleEquationFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const ox = 210;
  const oy = 140;
  const r = 82;
  const px = ox + 66;
  const py = oy - 49;

  return (
    <svg
      viewBox="0 0 520 265"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kör egyenletének levezetése koordináta-rendszerben O(u; v) középponttal, r sugárral és P(x; y) ponttal"
    >
      {/* Tengelyek */}
      <line x1={40} y1={220} x2={380} y2={220} stroke={MUTED} strokeWidth={1.5} />
      <polygon points="380,220 372,216 372,224" fill={MUTED} />
      <text x={386} y={224} fontSize={13} fontWeight={700} fill={SLATE}>x</text>

      <line x1={85} y1={245} x2={85} y2={25} stroke={MUTED} strokeWidth={1.5} />
      <polygon points="85,25 81,33 89,33" fill={MUTED} />
      <text x={72} y={32} fontSize={13} fontWeight={700} fill={SLATE}>y</text>

      {/* Vetítő szaggatott vonalak */}
      <line x1={ox} y1={oy} x2={ox} y2={220} stroke={MUTED} strokeWidth={1.1} strokeDasharray="4,4" />
      <line x1={ox} y1={oy} x2={85} y2={oy} stroke={MUTED} strokeWidth={1.1} strokeDasharray="4,4" />
      <line x1={px} y1={py} x2={px} y2={220} stroke={MUTED} strokeWidth={1.1} strokeDasharray="4,4" />
      <line x1={px} y1={py} x2={85} y2={py} stroke={MUTED} strokeWidth={1.1} strokeDasharray="4,4" />

      <text x={ox} y={236} fontSize={12} fontWeight={700} fill={INDIGO} textAnchor="middle">u</text>
      <text x={px} y={236} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">x</text>
      <text x={73} y={oy + 4} fontSize={12} fontWeight={700} fill={INDIGO} textAnchor="end">v</text>
      <text x={73} y={py + 4} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="end">y</text>

      {/* Kör */}
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.4} />

      {/* Derékszögű háromszög befogók és átfogó */}
      <line x1={ox} y1={oy} x2={px} y2={oy} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={px} y1={oy} x2={px} y2={py} stroke={ROSE} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={px} y2={py} stroke={PURPLE} strokeWidth={2.6} />

      {/* Magyar derékszög-jelölés (px, oy) pontnál */}
      {rightAngleMark(px, oy, ox, oy, px, py, 13, SLATE)}

      {/* Feliratok a háromszög oldalain */}
      <text x={(ox + px) / 2} y={oy + 16} fontSize={12} fontWeight={700} fill={DARK_EMERALD} textAnchor="middle">
        |x − u|
      </text>
      <text x={px + 8} y={(oy + py) / 2 + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        |y − v|
      </text>
      <text x={(ox + px) / 2 - 10} y={(oy + py) / 2 - 6} fontSize={14} fontWeight={800} fill={DARK_PURPLE}>
        r
      </text>

      {/* Pontok */}
      <circle cx={ox} cy={oy} r={4.5} fill={INDIGO} />
      <text x={ox - 10} y={oy - 8} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO} textAnchor="end">
        O(u; v)
      </text>
      <circle cx={px} cy={py} r={4.5} fill={PURPLE} />
      <text x={px + 8} y={py - 8} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        P(x; y)
      </text>

      {/* Képletkártya jobbra */}
      <rect x={356} y={40} width={152} height={116} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={432} y={64} fontSize={12} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">
        Pitagorasz-tétel:
      </text>
      <text x={432} y={90} fontSize={12.5} fontWeight={700} fill={SLATE} textAnchor="middle">
        (x − u)<tspan baselineShift="super" fontSize={9}>2</tspan> + (y − v)<tspan baselineShift="super" fontSize={9}>2</tspan> = r<tspan baselineShift="super" fontSize={9}>2</tspan>
      </text>
      <text x={432} y={116} fontSize={11} fill={MUTED} textAnchor="middle">
        Középpont: O(u; v)
      </text>
      <text x={432} y={136} fontSize={11} fill={MUTED} textAnchor="middle">
        Sugár: r &gt; 0
      </text>
    </svg>
  );
}

/** 2. Pont helyzete a körhöz képest: belső, rajta, külső. */
export function PointRelativeToCircleFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const ox = 165;
  const oy = 132;
  const r = 78;

  return (
    <svg
      viewBox="0 0 520 250"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Pont helyzete a körhöz képest: belső pont, körvonalon lévő pont és külső pont távolsága a középponttól"
    >
      {/* Körlap */}
      <circle cx={ox} cy={oy} r={r} fill={EMERALD_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2.5} />

      {/* Középpont */}
      <circle cx={ox} cy={oy} r={4.5} fill={SLATE} />
      <text x={ox - 10} y={oy + 16} fontSize={13} fontWeight={700} fill={SLATE} textAnchor="end">O</text>

      {/* P1 belső pont */}
      <line x1={ox} y1={oy} x2={ox - 34} y2={oy - 30} stroke={EMERALD} strokeWidth={2} />
      <circle cx={ox - 34} cy={oy - 30} r={4.5} fill={EMERALD} />
      <text x={ox - 42} y={oy - 36} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD} textAnchor="end">
        P<tspan baselineShift="sub" fontSize={9}>1</tspan> (belső)
      </text>

      {/* P2 körvonalon */}
      <line x1={ox} y1={oy} x2={ox + 58} y2={oy - 52} stroke={INDIGO} strokeWidth={2} />
      <circle cx={ox + 58} cy={oy - 52} r={4.5} fill={INDIGO} />
      <text x={ox + 68} y={oy - 56} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        P<tspan baselineShift="sub" fontSize={9}>2</tspan> (körön)
      </text>

      {/* P3 külső pont */}
      <line x1={ox} y1={oy} x2={ox + 105} y2={oy + 48} stroke={ROSE} strokeWidth={2} strokeDasharray="5,4" />
      <circle cx={ox + 105} cy={oy + 48} r={4.5} fill={ROSE} />
      <text x={ox + 113} y={oy + 54} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        P<tspan baselineShift="sub" fontSize={9}>3</tspan> (külső)
      </text>

      {/* Jelmagyarázat kártyák jobbra */}
      <rect x={315} y={28} width={190} height={54} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.3} />
      <text x={327} y={50} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>Belső pont (d &lt; r)</text>
      <text x={327} y={70} fontSize={11.5} fill={SLATE}>
        (x − u)<tspan baselineShift="super" fontSize={8.5}>2</tspan> + (y − v)<tspan baselineShift="super" fontSize={8.5}>2</tspan> &lt; r<tspan baselineShift="super" fontSize={8.5}>2</tspan>
      </text>

      <rect x={315} y={96} width={190} height={54} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={327} y={118} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>Körvonalon (d = r)</text>
      <text x={327} y={138} fontSize={11.5} fill={SLATE}>
        (x − u)<tspan baselineShift="super" fontSize={8.5}>2</tspan> + (y − v)<tspan baselineShift="super" fontSize={8.5}>2</tspan> = r<tspan baselineShift="super" fontSize={8.5}>2</tspan>
      </text>

      <rect x={315} y={164} width={190} height={54} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={327} y={186} fontSize={12} fontWeight={700} fill={DARK_ROSE}>Külső pont (d &gt; r)</text>
      <text x={327} y={206} fontSize={11.5} fill={SLATE}>
        (x − u)<tspan baselineShift="super" fontSize={8.5}>2</tspan> + (y − v)<tspan baselineShift="super" fontSize={8.5}>2</tspan> &gt; r<tspan baselineShift="super" fontSize={8.5}>2</tspan>
      </text>
    </svg>
  );
}

/** 3. Kör egyenlete az átmérő két végpontjából. */
export function DiameterCircleFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const ox = 185;
  const oy = 128;
  const r = 80;
  const ax = ox - 68;
  const ay = oy + 42;
  const bx = ox + 68;
  const by = oy - 42;

  return (
    <svg
      viewBox="0 0 520 245"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kör meghatározása az AB átmérő két végpontjából: középpont a felezőpont, sugár az átmérő fele"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.4} />

      {/* Átmérő */}
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2.4} />

      {/* Felezés jelek */}
      <line x1={ox - 38} y1={oy + 16} x2={ox - 30} y2={oy + 27} stroke={PURPLE} strokeWidth={2} />
      <line x1={ox + 30} y1={oy - 27} x2={ox + 38} y2={oy - 16} stroke={PURPLE} strokeWidth={2} />

      {/* Sugár feliratok */}
      <text x={ox - 42} y={oy + 12} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>r</text>
      <text x={ox + 26} y={oy - 22} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>r</text>

      {/* Pontok */}
      <circle cx={ax} cy={ay} r={4.8} fill={ROSE} />
      <text x={ax - 8} y={ay + 18} fontSize={12.5} fontWeight={700} fill={DARK_ROSE} textAnchor="end">
        A(x<tspan baselineShift="sub" fontSize={9}>1</tspan>; y<tspan baselineShift="sub" fontSize={9}>1</tspan>)
      </text>

      <circle cx={bx} cy={by} r={4.8} fill={ROSE} />
      <text x={bx + 8} y={by - 8} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        B(x<tspan baselineShift="sub" fontSize={9}>2</tspan>; y<tspan baselineShift="sub" fontSize={9}>2</tspan>)
      </text>

      <circle cx={ox} cy={oy} r={4.8} fill={EMERALD} />
      <text x={ox + 10} y={oy + 18} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>O(u; v)</text>

      {/* Képletdoboz */}
      <rect x={316} y={40} width={190} height={155} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={411} y={66} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">
        Átmérőből kör:
      </text>
      <text x={330} y={96} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>1. Középpont (felezőpont):</text>
      <text x={330} y={116} fontSize={11.5} fill={SLATE}>u = (x1 + x2) / 2</text>
      <text x={330} y={134} fontSize={11.5} fill={SLATE}>v = (y1 + y2) / 2</text>
      <text x={330} y={160} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>2. Sugár:</text>
      <text x={330} y={180} fontSize={11.5} fill={SLATE}>r = OA = AB / 2</text>
    </svg>
  );
}

/** 4. Kör és egyenes kölcsönös helyzete: szelő, érintő, külső egyenes. */
export function CircleLinePositionsFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cy = 104;
  const r = 52;
  const c1 = 92;
  const c2 = 270;
  const c3 = 448;

  return (
    <svg
      viewBox="0 0 540 230"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kör és egyenes három kölcsönös helyzete: szelő két metszésponttal, érintő egy érintési ponttal, külső egyenes közös pont nélkül"
    >
      {/* 1. Szelő */}
      <circle cx={c1} cy={cy} r={r} fill={EMERALD_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={c1 - 66} y1={cy - 22} x2={c1 + 66} y2={cy - 22} stroke={EMERALD} strokeWidth={2.3} />
      <line x1={c1} y1={cy} x2={c1} y2={cy - 22} stroke={SLATE} strokeWidth={1.6} strokeDasharray="3,3" />
      {rightAngleMark(c1, cy - 22, c1, cy, c1 + 25, cy - 22, 10, SLATE)}
      <circle cx={c1} cy={cy} r={3.5} fill={SLATE} />
      <circle cx={c1 - 47.1} cy={cy - 22} r={4} fill={EMERALD} />
      <circle cx={c1 + 47.1} cy={cy - 22} r={4} fill={EMERALD} />
      <text x={c1 - 12} y={cy - 7} fontSize={11} fontWeight={700} fill={SLATE}>d</text>
      <text x={c1} y={182} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD} textAnchor="middle">Szelő (2 pont)</text>
      <text x={c1} y={200} fontSize={11.5} fill={SLATE} textAnchor="middle">d &lt; r   és   Δ &gt; 0</text>

      {/* 2. Érintő */}
      <circle cx={c2} cy={cy} r={r} fill={AMBER_BG} fillOpacity={0.4} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={c2 - 66} y1={cy - r} x2={c2 + 66} y2={cy - r} stroke={AMBER} strokeWidth={2.3} />
      <line x1={c2} y1={cy} x2={c2} y2={cy - r} stroke={SLATE} strokeWidth={1.8} />
      {rightAngleMark(c2, cy - r, c2, cy, c2 + 25, cy - r, 11, SLATE)}
      <circle cx={c2} cy={cy} r={3.5} fill={SLATE} />
      <circle cx={c2} cy={cy - r} r={4.2} fill={AMBER} />
      <text x={c2 - 14} y={cy - 24} fontSize={11} fontWeight={700} fill={SLATE}>d = r</text>
      <text x={c2} y={182} fontSize={12.5} fontWeight={700} fill={DARK_AMBER} textAnchor="middle">Érintő (1 pont)</text>
      <text x={c2} y={200} fontSize={11.5} fill={SLATE} textAnchor="middle">d = r   és   Δ = 0</text>

      {/* 3. Külső egyenes */}
      <circle cx={c3} cy={cy} r={r} fill={ROSE_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={c3 - 66} y1={cy - r - 20} x2={c3 + 66} y2={cy - r - 20} stroke={ROSE} strokeWidth={2.3} />
      <line x1={c3} y1={cy} x2={c3} y2={cy - r - 20} stroke={SLATE} strokeWidth={1.6} strokeDasharray="3,3" />
      {rightAngleMark(c3, cy - r - 20, c3, cy, c3 + 25, cy - r - 20, 10, SLATE)}
      <circle cx={c3} cy={cy} r={3.5} fill={SLATE} />
      <text x={c3 - 12} y={cy - 34} fontSize={11} fontWeight={700} fill={SLATE}>d</text>
      <text x={c3} y={182} fontSize={12.5} fontWeight={700} fill={DARK_ROSE} textAnchor="middle">Külső (0 pont)</text>
      <text x={c3} y={200} fontSize={11.5} fill={SLATE} textAnchor="middle">d &gt; r   és   Δ &lt; 0</text>
    </svg>
  );
}

/** 5. Húr hossza és a középpont távolsága a húrtól (Pitagorasz-tétel). */
export function ChordDistanceFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const ox = 185;
  const oy = 128;
  const r = 86;
  const d = 44;
  const halfH = Math.sqrt(r * r - d * d);
  const fx = ox;
  const fy = oy - d;
  const ax = ox - halfH;
  const bx = ox + halfH;

  return (
    <svg
      viewBox="0 0 520 245"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kör AB húrja, F felezőpontja és az O középponttól mért d merőleges távolság, Pitagorasz-háromszöggel"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.3} stroke={INDIGO} strokeWidth={2.4} />

      {/* Húr (szelő egyenes darabja) */}
      <line x1={ax - 24} y1={fy} x2={bx + 24} y2={fy} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5,4" />
      <line x1={ax} y1={fy} x2={bx} y2={fy} stroke={PURPLE} strokeWidth={3} />

      {/* OF merőleges és OA, OB sugarak */}
      <line x1={ox} y1={oy} x2={fx} y2={fy} stroke={ROSE} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={ax} y2={fy} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={bx} y2={fy} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4,4" />

      {/* Magyar derékszög-jelölés F-nél */}
      {rightAngleMark(fx, fy, ox, oy, ax, fy, 13, SLATE)}

      {/* Feliratok */}
      <text x={ox + 10} y={(oy + fy) / 2 + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>d</text>
      <text x={(ox + ax) / 2 - 14} y={(oy + fy) / 2 + 12} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={(ax + fx) / 2} y={fy - 10} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">h / 2</text>

      {/* Pontok */}
      <circle cx={ox} cy={oy} r={4.5} fill={SLATE} />
      <text x={ox} y={oy + 18} fontSize={12.5} fontWeight={700} fill={SLATE} textAnchor="middle">O</text>
      <circle cx={fx} cy={fy} r={4} fill={ROSE} />
      <text x={fx + 8} y={fy - 8} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>F</text>
      <circle cx={ax} cy={fy} r={4.5} fill={PURPLE} />
      <text x={ax - 10} y={fy - 8} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="end">A</text>
      <circle cx={bx} cy={fy} r={4.5} fill={PURPLE} />
      <text x={bx + 10} y={fy - 8} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>B</text>

      {/* Képletkártya */}
      <rect x={320} y={48} width={186} height={140} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={413} y={74} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">
        Derékszögű △OFA:
      </text>
      <text x={413} y={104} fontSize={12.5} fontWeight={700} fill={SLATE} textAnchor="middle">
        (h / 2)<tspan baselineShift="super" fontSize={9}>2</tspan> + d<tspan baselineShift="super" fontSize={9}>2</tspan> = r<tspan baselineShift="super" fontSize={9}>2</tspan>
      </text>
      <text x={413} y={136} fontSize={12} fontWeight={700} fill={DARK_EMERALD} textAnchor="middle">
        h = 2 · √(r<tspan baselineShift="super" fontSize={8.5}>2</tspan> − d<tspan baselineShift="super" fontSize={8.5}>2</tspan>)
      </text>
      <text x={413} y={166} fontSize={11} fill={MUTED} textAnchor="middle">
        F az AB húr felezőpontja
      </text>
    </svg>
  );
}

/** 6. Érintő normálvektora a kör egy P0(x0; y0) pontjában. */
export function TangentNormalFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const ox = 165;
  const oy = 140;
  const r = 78;
  // P0 a körön: irány (cos 35°, -sin 35°) ≈ (0.819, -0.574)
  const ux = 0.8;
  const uy = -0.6;
  const p0x = ox + r * ux;
  const p0y = oy + r * uy;
  // Érintő irányvektora (-uy, ux) = (0.6, 0.8)
  const tx = 0.6;
  const ty = 0.8;

  return (
    <svg
      viewBox="0 0 520 255"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A kör érintőjének normálvektora az O középpontból a P0 érintési pontba mutató sugárvektor, amely merőleges az érintőre"
    >
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.32} stroke={INDIGO} strokeWidth={2.4} />

      {/* Érintő egyenes */}
      <line
        x1={p0x - 85 * tx}
        y1={p0y - 85 * ty}
        x2={p0x + 115 * tx}
        y2={p0y + 115 * ty}
        stroke={AMBER}
        strokeWidth={2.6}
      />
      <text x={p0x + 92 * tx + 10} y={p0y + 92 * ty} fontSize={13} fontWeight={700} fill={DARK_AMBER}>e (érintő)</text>

      {/* OP0 normálvektor */}
      <line x1={ox} y1={oy} x2={p0x} y2={p0y} stroke={ROSE} strokeWidth={2.6} />
      {/* Nyílhegy P0-nál */}
      <polygon
        points={`${p0x},${p0y} ${p0x - 10 * ux + 4.5 * uy},${p0y - 10 * uy - 4.5 * ux} ${p0x - 10 * ux - 4.5 * uy},${p0y - 10 * uy + 4.5 * ux}`}
        fill={ROSE}
      />

      {/* Magyar derékszög-jelölés P0-nál */}
      {rightAngleMark(p0x, p0y, ox, oy, p0x + 40 * tx, p0y + 40 * ty, 13, SLATE)}

      {/* Feliratok */}
      <text x={(ox + p0x) / 2 - 14} y={(oy + p0y) / 2 - 8} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        n = OP<tspan baselineShift="sub" fontSize={9}>0</tspan>
      </text>

      <circle cx={ox} cy={oy} r={4.5} fill={INDIGO} />
      <text x={ox - 10} y={oy + 16} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO} textAnchor="end">O(u; v)</text>

      <circle cx={p0x} cy={p0y} r={4.8} fill={PURPLE} />
      <text x={p0x + 12} y={p0y - 8} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        P<tspan baselineShift="sub" fontSize={9}>0</tspan>(x<tspan baselineShift="sub" fontSize={9}>0</tspan>; y<tspan baselineShift="sub" fontSize={9}>0</tspan>)
      </text>

      {/* Képletkártya */}
      <rect x={312} y={36} width={196} height={158} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={410} y={62} fontSize={12.5} fontWeight={700} fill={DARK_AMBER} textAnchor="middle">
        Érintő egyenlete P<tspan baselineShift="sub" fontSize={9}>0</tspan>-ban:
      </text>
      <text x={410} y={90} fontSize={11.5} fontWeight={700} fill={DARK_ROSE} textAnchor="middle">
        n = (x<tspan baselineShift="sub" fontSize={8.5}>0</tspan> − u; y<tspan baselineShift="sub" fontSize={8.5}>0</tspan> − v)
      </text>
      <text x={410} y={120} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">
        (x<tspan baselineShift="sub" fontSize={8.5}>0</tspan> − u)(x − u) +
      </text>
      <text x={410} y={138} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">
        + (y<tspan baselineShift="sub" fontSize={8.5}>0</tspan> − v)(y − v) = r<tspan baselineShift="super" fontSize={8.5}>2</tspan>
      </text>
      <text x={410} y={172} fontSize={10.5} fill={MUTED} textAnchor="middle">
        Csak ha P<tspan baselineShift="sub" fontSize={8}>0</tspan> a körön van!
      </text>
    </svg>
  );
}

/** 7. Külső pontból húzott két érintő, Thalesz-kör és érintőszakaszok. */
export function ExternalTangentsFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const ox = 148;
  const oy = 128;
  const r = 64;
  const qx = 340;
  const qy = 128;
  const d = qx - ox; // 192
  // cos(alpha) = r / d = 64 / 192 = 1/3
  const cosA = r / d;
  const sinA = Math.sqrt(1 - cosA * cosA);
  const e1x = ox + r * cosA;
  const e1y = oy - r * sinA;
  const e2x = ox + r * cosA;
  const e2y = oy + r * sinA;

  // Thalesz-kör középpontja és sugara
  const mx = (ox + qx) / 2;
  const my = oy;
  const rm = d / 2;

  return (
    <svg
      viewBox="0 0 520 256"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Külső Q pontból a körhöz húzott két érintő, az E1 és E2 érintési pontok és az OQ átmérőjű Thalesz-kör"
    >
      {/* Thalesz-kör */}
      <circle cx={mx} cy={my} r={rm} fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="5,5" />

      {/* Alapkör */}
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.4} />

      {/* OQ összekötő szakasz */}
      <line x1={ox} y1={oy} x2={qx} y2={qy} stroke={SLATE} strokeWidth={1.6} strokeDasharray="4,4" />

      {/* Sugarak OE1, OE2 */}
      <line x1={ox} y1={oy} x2={e1x} y2={e1y} stroke={EMERALD} strokeWidth={2} />
      <line x1={ox} y1={oy} x2={e2x} y2={e2y} stroke={EMERALD} strokeWidth={2} />

      {/* Érintőszakaszok QE1, QE2 */}
      <line x1={qx} y1={qy} x2={e1x} y2={e1y} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={qx} y1={qy} x2={e2x} y2={e2y} stroke={PURPLE} strokeWidth={2.5} />

      {/* Magyar derékszög-jelölések E1-nél és E2-nél */}
      {rightAngleMark(e1x, e1y, ox, oy, qx, qy, 12, SLATE)}
      {rightAngleMark(e2x, e2y, ox, oy, qx, qy, 12, SLATE)}

      {/* Pontok és feliratok */}
      <circle cx={ox} cy={oy} r={4.5} fill={INDIGO} />
      <text x={ox - 12} y={oy + 5} fontSize={13} fontWeight={700} fill={DARK_INDIGO} textAnchor="end">O</text>

      <circle cx={qx} cy={qy} r={4.8} fill={ROSE} />
      <text x={qx + 10} y={qy + 5} fontSize={13} fontWeight={700} fill={DARK_ROSE}>Q (külső)</text>

      <circle cx={e1x} cy={e1y} r={4.5} fill={PURPLE} />
      <text x={e1x - 4} y={e1y - 12} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">
        E<tspan baselineShift="sub" fontSize={9}>1</tspan>
      </text>

      <circle cx={e2x} cy={e2y} r={4.5} fill={PURPLE} />
      <text x={e2x - 4} y={e2y + 20} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">
        E<tspan baselineShift="sub" fontSize={9}>2</tspan>
      </text>

      <text x={(ox + e1x) / 2 - 12} y={(oy + e1y) / 2 + 2} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={(qx + e1x) / 2 + 8} y={(qy + e1y) / 2 - 8} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>t</text>
      <text x={mx} y={oy - 6} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">d = OQ</text>

      {/* Képlet */}
      <rect x={365} y={168} width={145} height={74} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={437} y={190} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE} textAnchor="middle">
        Érintőszakasz:
      </text>
      <text x={437} y={211} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">
        t = √(d<tspan baselineShift="super" fontSize={8.5}>2</tspan> − r<tspan baselineShift="super" fontSize={8.5}>2</tspan>)
      </text>
      <text x={437} y={230} fontSize={10.5} fill={MUTED} textAnchor="middle">
        QE<tspan baselineShift="sub" fontSize={8}>1</tspan> = QE<tspan baselineShift="sub" fontSize={8}>2</tspan>
      </text>
    </svg>
  );
}

/** 8. Két kör kölcsönös helyzetei (5 eset a centrális d és r1, r2 alapján). */
export function TwoCirclesPositionsFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 280"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két kör öt kölcsönös helyzete a középpontok d távolsága és a sugarak összege valamint különbsége alapján"
    >
      {/* 1. Egymáson kívül */}
      <circle cx={58} cy={66} r={30} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <circle cx={128} cy={66} r={22} fill={ROSE_BG} fillOpacity={0.45} stroke={ROSE} strokeWidth={2} />
      <line x1={58} y1={66} x2={128} y2={66} stroke={SLATE} strokeWidth={1.4} strokeDasharray="3,3" />
      <circle cx={58} cy={66} r={3} fill={INDIGO} />
      <circle cx={128} cy={66} r={3} fill={ROSE} />
      <text x={93} y={114} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">1. Egymáson kívül</text>
      <text x={93} y={130} fontSize={11} fill={MUTED} textAnchor="middle">d &gt; r1 + r2 (0 pont)</text>

      {/* 2. Kívülről érintik egymást */}
      <circle cx={238} cy={66} r={30} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <circle cx={290} cy={66} r={22} fill={ROSE_BG} fillOpacity={0.45} stroke={ROSE} strokeWidth={2} />
      <line x1={238} y1={66} x2={290} y2={66} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={238} cy={66} r={3} fill={INDIGO} />
      <circle cx={290} cy={66} r={3} fill={ROSE} />
      <circle cx={268} cy={66} r={3.8} fill={AMBER} />
      <text x={264} y={114} fontSize={11.5} fontWeight={700} fill={DARK_AMBER} textAnchor="middle">2. Kívülről érintők</text>
      <text x={264} y={130} fontSize={11} fill={MUTED} textAnchor="middle">d = r1 + r2 (1 pont)</text>

      {/* 3. Metszik egymást */}
      <circle cx={420} cy={66} r={30} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <circle cx={456} cy={66} r={24} fill={ROSE_BG} fillOpacity={0.45} stroke={ROSE} strokeWidth={2} />
      <line x1={420} y1={66} x2={456} y2={66} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={420} cy={66} r={3} fill={INDIGO} />
      <circle cx={456} cy={66} r={3} fill={ROSE} />
      <text x={438} y={114} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD} textAnchor="middle">3. Metsző körök</text>
      <text x={438} y={130} fontSize={11} fill={MUTED} textAnchor="middle">|r1 − r2| &lt; d &lt; r1 + r2 (2 pont)</text>

      {/* 4. Belülről érintik egymást */}
      <circle cx={155} cy={204} r={38} fill={INDIGO_BG} fillOpacity={0.4} stroke={INDIGO} strokeWidth={2} />
      <circle cx={173} cy={204} r={20} fill={ROSE_BG} fillOpacity={0.5} stroke={ROSE} strokeWidth={2} />
      <line x1={155} y1={204} x2={173} y2={204} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={155} cy={204} r={3} fill={INDIGO} />
      <circle cx={173} cy={204} r={3} fill={ROSE} />
      <circle cx={193} cy={204} r={3.8} fill={AMBER} />
      <text x={155} y={258} fontSize={11.5} fontWeight={700} fill={DARK_AMBER} textAnchor="middle">4. Belülről érintők</text>
      <text x={155} y={274} fontSize={11} fill={MUTED} textAnchor="middle">d = |r1 − r2| (1 pont)</text>

      {/* 5. Egyik a másik belsejében */}
      <circle cx={375} cy={204} r={38} fill={INDIGO_BG} fillOpacity={0.4} stroke={INDIGO} strokeWidth={2} />
      <circle cx={384} cy={204} r={18} fill={ROSE_BG} fillOpacity={0.5} stroke={ROSE} strokeWidth={2} />
      <line x1={375} y1={204} x2={384} y2={204} stroke={SLATE} strokeWidth={1.4} />
      <circle cx={375} cy={204} r={3} fill={INDIGO} />
      <circle cx={384} cy={204} r={3} fill={ROSE} />
      <text x={375} y={258} fontSize={11.5} fontWeight={700} fill={SLATE} textAnchor="middle">5. Egyik a másikban</text>
      <text x={375} y={274} fontSize={11} fill={MUTED} textAnchor="middle">d &lt; |r1 − r2| (0 pont)</text>
    </svg>
  );
}
