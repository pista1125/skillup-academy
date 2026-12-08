/** 11.6 Hasonlóság, magasság- és befogótétel – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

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
        strokeWidth={1.7}
      />
    </g>
  );
}

/** 1. Középpontos hasonlóság: λ > 0 (azonos oldal) és λ < 0 (ellentétes oldal). */
export function CentralSimilarityFigure() {
  // Bal panel: O = (35, 165), ABC eredeti, λ = 2 -> A'B'C'
  const o1 = { x: 38, y: 168 };
  const a1 = { x: 96, y: 162 };
  const b1 = { x: 118, y: 120 };
  const c1 = { x: 84, y: 108 };
  const scale1 = (p: { x: number; y: number }, k: number) => ({
    x: o1.x + k * (p.x - o1.x),
    y: o1.y + k * (p.y - o1.y),
  });
  const ap1 = scale1(a1, 1.9);
  const bp1 = scale1(b1, 1.9);
  const cp1 = scale1(c1, 1.9);

  // Jobb panel: O = (368, 118), ABC balra, λ = -1,5 -> A''B''C'' jobbra
  const o2 = { x: 368, y: 118 };
  const a2 = { x: 300, y: 84 };
  const b2 = { x: 318, y: 138 };
  const c2 = { x: 278, y: 126 };
  const scale2 = (p: { x: number; y: number }, k: number) => ({
    x: o2.x + k * (p.x - o2.x),
    y: o2.y + k * (p.y - o2.y),
  });
  const ap2 = scale2(a2, -1.4);
  const bp2 = scale2(b2, -1.4);
  const cp2 = scale2(c2, -1.4);

  return (
    <svg
      viewBox="0 0 520 220"
      className="w-full max-w-[520px] mx-auto block"
      role="img"
      aria-label="Középpontos hasonlóság pozitív és negatív arányszámmal"
    >
      {/* Bal panel: λ > 0 */}
      <rect x={8} y={8} width={246} height={204} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={131} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        λ &gt; 0 (azonos oldalon, iránytartó)
      </text>

      {/* Sugarak O-ból */}
      <line x1={o1.x} y1={o1.y} x2={ap1.x + 16} y2={ap1.y - 2} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={o1.x} y1={o1.y} x2={bp1.x + 14} y2={bp1.y - 8} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={o1.x} y1={o1.y} x2={cp1.x + 10} y2={cp1.y - 12} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 3" />

      {/* Eredeti ABC */}
      <polygon
        points={`${a1.x},${a1.y} ${b1.x},${b1.y} ${c1.x},${c1.y}`}
        fill={INDIGO_BG}
        fillOpacity={0.75}
        stroke={INDIGO}
        strokeWidth={2}
      />
      {/* Kép A'B'C' */}
      <polygon
        points={`${ap1.x},${ap1.y} ${bp1.x},${bp1.y} ${cp1.x},${cp1.y}`}
        fill={LILAC}
        fillOpacity={0.5}
        stroke={PURPLE}
        strokeWidth={2.2}
      />

      <circle cx={o1.x} cy={o1.y} r={4} fill={ROSE} />
      <text x={o1.x - 10} y={o1.y + 15} fontSize={12} fontWeight={700} fill={DARK_ROSE}>O</text>
      <text x={a1.x - 2} y={a1.y + 14} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>A</text>
      <text x={b1.x + 5} y={b1.y + 3} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>B</text>
      <text x={c1.x - 12} y={c1.y - 4} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>C</text>

      <text x={ap1.x + 4} y={ap1.y + 15} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>A′</text>
      <text x={bp1.x + 6} y={bp1.y + 2} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>B′</text>
      <text x={cp1.x - 14} y={cp1.y - 6} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>C′</text>

      <text x={131} y={200} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        OA′ = λ · OA (itt λ ≈ 1,9)
      </text>

      {/* Jobb panel: λ < 0 */}
      <rect x={266} y={8} width={246} height={204} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={389} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        λ &lt; 0 (ellentétes oldalon, 180°-os)
      </text>

      {/* Egyenesek O-n át */}
      <line x1={a2.x} y1={a2.y} x2={ap2.x} y2={ap2.y} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={b2.x} y1={b2.y} x2={bp2.x} y2={bp2.y} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={c2.x} y1={c2.y} x2={cp2.x} y2={cp2.y} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 3" />

      {/* Eredeti ABC */}
      <polygon
        points={`${a2.x},${a2.y} ${b2.x},${b2.y} ${c2.x},${c2.y}`}
        fill={INDIGO_BG}
        fillOpacity={0.75}
        stroke={INDIGO}
        strokeWidth={2}
      />
      {/* Kép A'B'C' */}
      <polygon
        points={`${ap2.x},${ap2.y} ${bp2.x},${bp2.y} ${cp2.x},${cp2.y}`}
        fill={ROSE_BG}
        fillOpacity={0.65}
        stroke={ROSE}
        strokeWidth={2.2}
      />

      <circle cx={o2.x} cy={o2.y} r={4} fill={ROSE} />
      <text x={o2.x - 4} y={o2.y - 10} fontSize={12} fontWeight={700} fill={DARK_ROSE}>O</text>

      <text x={a2.x - 6} y={a2.y - 6} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>A</text>
      <text x={b2.x + 2} y={b2.y + 14} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>B</text>
      <text x={c2.x - 13} y={c2.y + 4} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>C</text>

      <text x={ap2.x + 4} y={ap2.y + 13} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>A′</text>
      <text x={bp2.x + 5} y={bp2.y - 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>B′</text>
      <text x={cp2.x + 6} y={cp2.y + 4} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>C′</text>

      <text x={389} y={200} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        OA′ = |λ| · OA, ellenkező irányban (λ = −1,4)
      </text>
    </svg>
  );
}

/** 2. Hasonló háromszögek 3 alapesete (Sz-Sz, O-Sz-O, O-O-O). */
export function SimilarTrianglesCasesFigure() {
  return (
    <svg
      viewBox="0 0 540 205"
      className="w-full max-w-[540px] mx-auto block"
      role="img"
      aria-label="Hasonló háromszögek három alapesete: két szög, két oldal aránya és közbezárt szög, három oldal aránya"
    >
      {/* 1. Két szög (Sz-Sz) */}
      <rect x={6} y={8} width={170} height={189} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={91} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        1. Két szög egyenlő
      </text>
      {/* Kis háromszög */}
      <polygon points="22,126 78,126 42,76" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      {angleArc(22, 126, 78, 126, 42, 76, 15, ROSE, ROSE_BG)}
      {angleArc(78, 126, 42, 76, 22, 126, 15, EMERALD, EMERALD_BG)}
      <text x={36} y={120} fontSize={10} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={59} y={120} fontSize={10} fontWeight={700} fill={DARK_EMERALD}>β</text>

      {/* Nagy háromszög */}
      <polygon points="86,154 166,154 115,82" fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      {angleArc(86, 154, 166, 154, 115, 82, 17, ROSE, ROSE_BG)}
      {angleArc(166, 154, 115, 82, 86, 154, 17, EMERALD, EMERALD_BG)}
      <text x={102} y={147} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={144} y={147} fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>β</text>

      <text x={91} y={176} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        α = α′ és β = β′
      </text>
      <text x={91} y={190} textAnchor="middle" fontSize={10} fill={MUTED}>
        (a 3. szög automatikusan egyezik)
      </text>

      {/* 2. Két oldal aránya + közbezárt szög */}
      <rect x={185} y={8} width={170} height={189} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={270} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        2. Két oldal + közbezárt szög
      </text>
      {/* Kis háromszög */}
      <polygon points="200,126 254,126 218,78" fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      {angleArc(200, 126, 254, 126, 218, 78, 15, AMBER, AMBER_BG)}
      <text x={214} y={120} fontSize={10} fontWeight={700} fill={DARK_AMBER}>α</text>
      <text x={227} y={139} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>b</text>
      <text x={200} y={99} fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>c</text>

      {/* Nagy háromszög */}
      <polygon points="266,154 344,154 292,84" fill={AMBER_BG} fillOpacity={0.55} stroke={AMBER} strokeWidth={2} />
      {angleArc(266, 154, 344, 154, 292, 84, 17, AMBER, AMBER_BG)}
      <text x={282} y={147} fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>α</text>
      <text x={305} y={166} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>λ·b</text>
      <text x={267} y={115} fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>λ·c</text>

      <text x={270} y={185} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        b′/b = c′/c = λ és α = α′
      </text>

      {/* 3. Három oldal aránya */}
      <rect x={364} y={8} width={170} height={189} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={449} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        3. Három oldal aránya
      </text>
      {/* Kis háromszög */}
      <polygon points="379,126 432,126 398,78" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={406} y={139} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>c</text>
      <text x={379} y={99} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={422} y={99} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>a</text>

      {/* Nagy háromszög */}
      <polygon points="444,154 522,154 472,82" fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={483} y={166} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>λ·c</text>
      <text x={446} y={113} fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>λ·b</text>
      <text x={507} y={113} fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>λ·a</text>

      <text x={449} y={185} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        a′/a = b′/b = c′/c = λ
      </text>
    </svg>
  );
}

/** 3. Párhuzamos szelők tétele: A-alak és X-alak (kis és nagy hasonló háromszög). */
export function ParallelSecantsFigure() {
  return (
    <svg
      viewBox="0 0 520 220"
      className="w-full max-w-[520px] mx-auto block"
      role="img"
      aria-label="Párhuzamos szelők tétele A-alakban és X-alakban"
    >
      {/* Bal panel: A-alak */}
      <rect x={8} y={8} width={246} height={204} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={131} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        A-alak (DE ∥ BC, λ &gt; 0)
      </text>

      {/* Nagy ABC */}
      <polygon points="126,46 42,172 222,172" fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2} />
      {/* Kis ADE */}
      <polygon points="126,46 84,109 174,109" fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
      {/* Párhuzamos szakaszok kiemelve */}
      <line x1={84} y1={109} x2={174} y2={109} stroke={ROSE} strokeWidth={2.5} />
      <line x1={42} y1={172} x2={222} y2={172} stroke={ROSE} strokeWidth={2.5} />

      {/* Párhuzamossági nyíljelek */}
      <path d="M 124 105 L 132 109 L 124 113" fill="none" stroke={ROSE} strokeWidth={1.6} />
      <path d="M 124 168 L 132 172 L 124 176" fill="none" stroke={ROSE} strokeWidth={1.6} />

      <text x={126} y={40} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={31} y={178} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={227} y={178} fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={71} y={108} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>D</text>
      <text x={179} y={108} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>E</text>

      {/* Oldalfeliratok */}
      <text x={96} y={76} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>a</text>
      <text x={54} y={144} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={156} y={76} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>c</text>
      <text x={202} y={144} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>d</text>

      <text x={131} y={194} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={SLATE}>
        a/b = c/d  és  DE/BC = a/(a+b)
      </text>

      {/* Jobb panel: X-alak */}
      <rect x={266} y={8} width={246} height={204} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={389} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        X-alak (DE ∥ BC, λ &lt; 0)
      </text>

      {/* Metszéspont A = (388, 102) */}
      {/* Felső kis háromszög ADE: D=(344, 54), E=(424, 54) */}
      <polygon points="388,102 344,54 424,54" fill={EMERALD_BG} fillOpacity={0.7} stroke={EMERALD} strokeWidth={2} />
      {/* Alsó nagy háromszög ABC: B=(454, 174), C=(334, 174) */}
      <polygon points="388,102 454,174 334,174" fill={AMBER_BG} fillOpacity={0.6} stroke={AMBER} strokeWidth={2} />
      {/* Párhuzamos szakaszok */}
      <line x1={344} y1={54} x2={424} y2={54} stroke={ROSE} strokeWidth={2.5} />
      <line x1={334} y1={174} x2={454} y2={174} stroke={ROSE} strokeWidth={2.5} />
      <path d="M 380 50 L 388 54 L 380 58" fill="none" stroke={ROSE} strokeWidth={1.6} />
      <path d="M 390 170 L 398 174 L 390 178" fill="none" stroke={ROSE} strokeWidth={1.6} />

      <circle cx={388} cy={102} r={3.5} fill={SLATE} />
      <text x={399} y={106} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={332} y={54} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>D</text>
      <text x={429} y={54} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>E</text>
      <text x={320} y={179} fontSize={12} fontWeight={700} fill={DARK_AMBER}>C</text>
      <text x={459} y={179} fontSize={12} fontWeight={700} fill={DARK_AMBER}>B</text>

      <text x={389} y={197} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={SLATE}>
        AD/AB = AE/AC = DE/BC
      </text>
    </svg>
  );
}

/** 4. Hasonló síkidomok kerület- (λ) és területaránya (λ²): 1×1 vs 2×2 rács. */
export function PerimeterAreaRatioFigure() {
  const s = 42;
  const x1 = 44;
  const y1 = 104;
  const x2 = 166;
  const y2 = 62;
  const x3 = 310;
  const y3 = 62;
  return (
    <svg
      viewBox="0 0 520 205"
      className="w-full max-w-[520px] mx-auto block"
      role="img"
      aria-label="Hasonló alakzatok kerületének és területének aránya 1×1 és 2×2 rácson"
    >
      <rect x={6} y={6} width={508} height={193} rx={12} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={260} y={27} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Ha az oldalak λ-szorosára nőnek: kerület λ-szoros, terület λ²-szeres!
      </text>

      {/* 1×1 egységnégyzet */}
      <rect x={x1} y={y1} width={s} height={s} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      <text x={x1 + s / 2} y={y1 + s / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>1</text>
      <text x={x1 + s / 2} y={y1 + s + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>a</text>
      <text x={x1 - 10} y={y1 + s / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>a</text>
      <text x={x1 + s / 2} y={184} textAnchor="middle" fontSize={10.5} fill={MUTED}>λ = 1 → T</text>

      {/* Nyíl λ = 2 */}
      <line x1={104} y1={125} x2={150} y2={125} stroke={PURPLE} strokeWidth={2} />
      <path d="M 144 120 L 152 125 L 144 130" fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={127} y={116} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>λ = 2</text>

      {/* 2×2 négyzetrács (4 db) */}
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <rect
            key={`sq-${r}-${c}`}
            x={x2 + c * s}
            y={y2 + r * s}
            width={s}
            height={s}
            fill={LILAC}
            stroke={PURPLE}
            strokeWidth={1.8}
          />
        )),
      )}
      <text x={x2 + s * 0.5} y={y2 + s * 0.5 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>1</text>
      <text x={x2 + s * 1.5} y={y2 + s * 0.5 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>2</text>
      <text x={x2 + s * 0.5} y={y2 + s * 1.5 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>3</text>
      <text x={x2 + s * 1.5} y={y2 + s * 1.5 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>4</text>
      <text x={x2 + s} y={y2 + 2 * s + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>2a</text>
      <text x={x2 + s} y={184} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        k′ = 2k, T′ = 4T
      </text>

      {/* Jobb oldal: háromszög λ = 2 (4 egybevágó kis háromszög) */}
      <polygon
        points={`${x3 + 84},${y3} ${x3},${y3 + 84} ${x3 + 168},${y3 + 84}`}
        fill={EMERALD_BG}
        stroke={EMERALD}
        strokeWidth={2.2}
      />
      {/* Középvonalak -> 4 kis háromszög */}
      <line x1={x3 + 42} y1={y3 + 42} x2={x3 + 126} y2={y3 + 42} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 2" />
      <line x1={x3 + 42} y1={y3 + 42} x2={x3 + 84} y2={y3 + 84} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 2" />
      <line x1={x3 + 126} y1={y3 + 42} x2={x3 + 84} y2={y3 + 84} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 2" />
      <text x={x3 + 84} y={y3 + 31} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>1</text>
      <text x={x3 + 44} y={y3 + 72} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>2</text>
      <text x={x3 + 84} y={y3 + 64} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>3</text>
      <text x={x3 + 124} y={y3 + 72} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>4</text>

      <text x={x3 + 84} y={y3 + 100} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        2c (λ = 2)
      </text>
      <text x={x3 + 84} y={184} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        T′ / T = λ² = 4
      </text>
    </svg>
  );
}

/** 5. Derékszögű háromszög felbontása az átfogóhoz tartozó magassággal (3 hasonló derékszögű háromszög). */
export function RightTriangleDecompositionFigure() {
  // C = (184, 52), A = (56, 176), B = (376, 176)
  // Ellenőrzés: (A-C)·(B-C) = (-128)*(192) + (124)*(124) = -24576 + 15376 ≠ 0.
  // Pontos derékszög: A=(60, 176), B=(380, 176), átfogó c=320, középpont (220,176), R=160.
  // Legyen D=(175, 176) -> p = AD = 115? Jobb: p = 115.2, q = 204.8 -> 3-4-5 arány!
  // c = 300: A=(70, 176), B=(370, 176). Legyen b:a:c = 3:4:5 -> b=180, a=240, c=300.
  // q = b²/c = 108 -> D = (70 + 108, 176) = (178, 176), m = 144 -> C = (178, 32).
  // Skálázzuk 0,8-del: c=260? Legyen A=(65, 174), B=(365, 174), c=300 -> m=144 túl magas (174-144=30, pontosan jó!).
  const A = { x: 65, y: 174 };
  const B = { x: 365, y: 174 };
  const D = { x: 173, y: 174 }; // 65 + 108 = 173
  const C = { x: 173, y: 30 };  // 174 - 144 = 30 -> AC = 180, BC = 240, AB = 300 (pontos 90°!)

  return (
    <svg
      viewBox="0 0 520 218"
      className="w-full max-w-[520px] mx-auto block"
      role="img"
      aria-label="Derékszögű háromszög magassággal két kisebb hasonló háromszögre bontva"
    >
      {/* Bal rész: ACD */}
      <polygon points={`${A.x},${A.y} ${D.x},${D.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.65} />
      {/* Jobb rész: CBD */}
      <polygon points={`${D.x},${D.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={ROSE_BG} fillOpacity={0.55} />

      {/* Szögívek: α (kék/indigo) és β (rózsa) */}
      {angleArc(A.x, A.y, B.x, B.y, C.x, C.y, 26, INDIGO, INDIGO_BG)}
      {angleArc(B.x, B.y, C.x, C.y, A.x, A.y, 28, ROSE, ROSE_BG)}
      {angleArc(C.x, C.y, A.x, A.y, D.x, D.y, 26, ROSE, ROSE_BG)}
      {angleArc(C.x, C.y, D.x, D.y, B.x, B.y, 24, INDIGO, INDIGO_BG)}

      {/* Mindhárom derékszög magyar jelöléssel */}
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 16, SLATE)}
      {rightAngleMark(D.x, D.y, A.x, A.y, C.x, C.y, 13, INDIGO)}
      {rightAngleMark(D.x, D.y, C.x, C.y, B.x, B.y, 13, ROSE)}

      {/* Oldalak és magasság */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="none" stroke={SLATE} strokeWidth={2.3} />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={PURPLE} strokeWidth={2.4} />

      {/* Csúcsfeliratok */}
      <text x={A.x - 14} y={A.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x} y={C.y - 9} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x} y={D.y + 17} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>D</text>

      {/* Szögfeliratok */}
      <text x={A.x + 31} y={A.y - 8} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>α</text>
      <text x={B.x - 40} y={B.y - 7} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>β</text>
      <text x={C.x - 21} y={C.y + 39} fontSize={11} fontWeight={700} fill={DARK_ROSE}>β</text>
      <text x={C.x + 16} y={C.y + 36} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>α</text>

      {/* Oldal- és magasságfeliratok */}
      <text x={105} y={96} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={282} y={92} fontSize={12} fontWeight={700} fill={DARK_ROSE}>a</text>
      <text x={D.x + 7} y={114} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>m</text>
      <text x={119} y={191} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>q</text>
      <text x={269} y={191} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>p</text>

      {/* Jobb oldali összefoglaló doboz */}
      <rect x={392} y={32} width={120} height={144} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={452} y={54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        3 hasonló Δ
      </text>
      <text x={452} y={76} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        ΔABC ∼ ΔACD
      </text>
      <text x={452} y={95} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        ΔABC ∼ ΔCBD
      </text>
      <text x={452} y={114} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        ΔACD ∼ ΔCBD
      </text>
      <line x1={406} y1={126} x2={498} y2={126} stroke="#cbd5e1" />
      <text x={452} y={145} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        Mindegyik szögei:
      </text>
      <text x={452} y={163} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        α, β, 90°
      </text>
    </svg>
  );
}

/** 6. Magasságtétel: m² = p · q, m = √(p·q) magyar derékszögekkel. */
export function AltitudeTheoremFigure() {
  const A = { x: 46, y: 168 };
  const B = { x: 346, y: 168 };
  const D = { x: 154, y: 168 };
  const C = { x: 154, y: 24 };

  return (
    <svg
      viewBox="0 0 510 212"
      className="w-full max-w-[510px] mx-auto block"
      role="img"
      aria-label="Magasságtétel derékszögű háromszögben: m négyzet egyenlő p szor q"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2.2} />

      {/* Vetületek kiemelve */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={INDIGO} strokeWidth={4} />
      <line x1={D.x} y1={D.y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={4} />
      {/* Magasság kiemelve */}
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={3.2} />

      {/* Magyar derékszögek C-nél és D-nél */}
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 15, SLATE)}
      {rightAngleMark(D.x, D.y, C.x, C.y, B.x, B.y, 14, ROSE)}

      <text x={A.x - 14} y={A.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x} y={D.y + 17} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>D</text>

      <text x={165} y={102} fontSize={13.5} fontWeight={800} fill={DARK_ROSE}>m</text>
      <text x={100} y={187} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>q</text>
      <text x={250} y={187} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>p</text>

      {/* Képletkártya jobbra */}
      <rect x={368} y={36} width={132} height={134} rx={12} fill={ROSE_BG} fillOpacity={0.5} stroke={ROSE} strokeWidth={1.6} />
      <text x={434} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Magasságtétel
      </text>
      <text x={434} y={92} textAnchor="middle" fontSize={16} fontWeight={800} fill={DARK_ROSE}>
        m² = p · q
      </text>
      <text x={434} y={120} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        m = √(p · q)
      </text>
      <text x={434} y={150} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        mértani közép (m : q = p : m)
      </text>
    </svg>
  );
}

/** 7. Befogótétel: a² = c · p és b² = c · q színkódolva, magyar derékszögekkel. */
export function LegTheoremFigure() {
  const A = { x: 46, y: 162 };
  const B = { x: 346, y: 162 };
  const D = { x: 154, y: 162 };
  const C = { x: 154, y: 18 };

  return (
    <svg
      viewBox="0 0 515 218"
      className="w-full max-w-[515px] mx-auto block"
      role="img"
      aria-label="Befogótétel: a négyzet egyenlő c szor p és b négyzet egyenlő c szor q"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" stroke="none" />

      {/* Magasság szaggatottal */}
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 3" />

      {/* b és q pár (indigo) */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={INDIGO} strokeWidth={3.4} />
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={INDIGO} strokeWidth={3.8} />

      {/* a és p pár (rose) */}
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={3.4} />
      <line x1={D.x} y1={D.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={3.8} />

      {/* Magyar derékszögek */}
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 15, SLATE)}
      {rightAngleMark(D.x, D.y, C.x, C.y, B.x, B.y, 13, MUTED)}

      {/* Teljes c átfogó kapocs */}
      <line x1={A.x} y1={194} x2={B.x} y2={194} stroke={SLATE} strokeWidth={1.5} />
      <line x1={A.x} y1={188} x2={A.x} y2={200} stroke={SLATE} strokeWidth={1.5} />
      <line x1={B.x} y1={188} x2={B.x} y2={200} stroke={SLATE} strokeWidth={1.5} />
      <text x={(A.x + B.x) / 2} y={210} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        c = p + q
      </text>

      {/* Csúcsok és oldalak */}
      <text x={A.x - 14} y={A.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={B.x + 8} y={B.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x} y={C.y - 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x} y={D.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>D</text>

      <text x={88} y={84} fontSize={13.5} fontWeight={800} fill={DARK_INDIGO}>b</text>
      <text x={262} y={82} fontSize={13.5} fontWeight={800} fill={DARK_ROSE}>a</text>
      <text x={100} y={180} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>q</text>
      <text x={250} y={180} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_ROSE}>p</text>

      {/* Két képletkártya jobbra */}
      <rect x={370} y={24} width={136} height={66} rx={10} fill={ROSE_BG} fillOpacity={0.65} stroke={ROSE} strokeWidth={1.5} />
      <text x={438} y={47} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_ROSE}>
        a² = c · p
      </text>
      <text x={438} y={66} textAnchor="middle" fontSize={10.5} fill={DARK_ROSE}>
        a befogó és a p vetülete
      </text>

      <rect x={370} y={106} width={136} height={66} rx={10} fill={INDIGO_BG} fillOpacity={0.75} stroke={INDIGO} strokeWidth={1.5} />
      <text x={438} y={129} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_INDIGO}>
        b² = c · q
      </text>
      <text x={438} y={148} textAnchor="middle" fontSize={10.5} fill={DARK_INDIGO}>
        b befogó és a q vetülete
      </text>
    </svg>
  );
}

/** 8. Szakasz adott m : n arányú felosztása párhuzamosokkal (szerkesztés, 3 : 2 példa). */
export function SegmentDivisionFigure() {
  const A = { x: 52, y: 158 };
  const B = { x: 422, y: 158 };
  // Segédfélegyenes A-ból felfelé: irány (56, -24) per lépés, 5 lépés
  const stepX = 52;
  const stepY = -24;
  const pts = [1, 2, 3, 4, 5].map((i) => ({ x: A.x + i * stepX, y: A.y + i * stepY }));
  // T a 3/5 osztópont AB-n: 52 + 0.6 * 370 = 274
  const T = { x: A.x + (3 / 5) * (B.x - A.x), y: A.y };

  return (
    <svg
      viewBox="0 0 500 212"
      className="w-full max-w-[500px] mx-auto block"
      role="img"
      aria-label="AB szakasz felosztása 3 aránylik 2-höz arányban segédfélegyenes és párhuzamosok segítségével"
    >
      <rect x={6} y={6} width={488} height={200} rx={12} fill="#f8fafc" stroke="#e2e8f0" />

      {/* Segédfélegyenes */}
      <line
        x1={A.x}
        y1={A.y}
        x2={A.x + 5.7 * stepX}
        y2={A.y + 5.7 * stepY}
        stroke={INDIGO}
        strokeWidth={1.8}
      />

      {/* Párhuzamosok: P5-B és P3-T (és halványan P1, P2, P4) */}
      {[0, 1, 3].map((idx) => {
        const tx = A.x + ((idx + 1) / 5) * (B.x - A.x);
        return (
          <line
            key={idx}
            x1={pts[idx].x}
            y1={pts[idx].y}
            x2={tx}
            y2={A.y}
            stroke="#cbd5e1"
            strokeWidth={1.2}
            strokeDasharray="4 3"
          />
        );
      })}
      <line x1={pts[4].x} y1={pts[4].y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={pts[2].x} y1={pts[2].y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={2.4} />

      {/* AB szakasz két része */}
      <line x1={A.x} y1={A.y} x2={T.x} y2={T.y} stroke={PURPLE} strokeWidth={3.6} />
      <line x1={T.x} y1={T.y} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={3.6} />

      {/* Osztópontok a segédfélegyenesen */}
      {pts.map((p, idx) => (
        <g key={idx}>
          <circle cx={p.x} cy={p.y} r={3.5} fill={idx === 2 ? ROSE : idx === 4 ? EMERALD : INDIGO} />
          <text
            x={p.x - 10}
            y={p.y - 9}
            fontSize={11}
            fontWeight={700}
            fill={idx === 2 ? DARK_ROSE : idx === 4 ? DARK_EMERALD : DARK_INDIGO}
          >
            P{['₁', '₂', '₃', '₄', '₅'][idx]}
          </text>
        </g>
      ))}

      {/* Csúcsok A, T, B */}
      <circle cx={A.x} cy={A.y} r={4} fill={SLATE} />
      <circle cx={T.x} cy={T.y} r={4.5} fill={ROSE} />
      <circle cx={B.x} cy={B.y} r={4} fill={SLATE} />

      <text x={A.x - 14} y={A.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={T.x} y={T.y + 18} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_ROSE}>T</text>
      <text x={B.x + 10} y={B.y + 5} fontSize={13} fontWeight={700} fill={SLATE}>B</text>

      {/* Arányfeliratok */}
      <text x={(A.x + T.x) / 2} y={182} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        AT (3 rész)
      </text>
      <text x={(T.x + B.x) / 2} y={182} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        TB (2 rész)
      </text>

      {/* Felirat jobb felső sarokban */}
      <text x={478} y={32} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        P₃T ∥ P₅B
      </text>
      <text x={478} y={50} textAnchor="end" fontSize={11} fontWeight={600} fill={SLATE}>
        AT : TB = 3 : 2
      </text>
    </svg>
  );
}
