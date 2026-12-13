/** 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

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
          opacity={0.7}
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

/** 1. Derékszögű háromszög elnevezései: α-hoz képest szemközti és szomszédos befogó, átfogó. */
export function RightTriangleSidesFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const A = { x: 80, y: 195 };
  const C = { x: 350, y: 195 };
  const B = { x: 350, y: 45 };

  return (
    <svg
      viewBox="0 0 520 245"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="Derékszögű háromszög befogói és átfogója az alfa hegyesszöghöz képest"
    >
      <polygon
        points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`}
        fill={LILAC}
        fillOpacity={0.45}
        stroke={SLATE}
        strokeWidth={2}
      />
      {/* Kiemelt oldalak színekkel */}
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={3} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={3} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={3} />

      {/* Szögívek */}
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 18, SLATE)}
      {angleArc(A.x, A.y, C.x, C.y, B.x, B.y, 38, PURPLE, LILAC)}
      {angleArc(B.x, B.y, C.x, C.y, A.x, A.y, 28, AMBER, AMBER_BG)}

      {/* Csúcsok */}
      <text x={A.x - 16} y={A.y + 8} fontSize={14} fontWeight={700} fill={SLATE}>A</text>
      <text x={C.x + 10} y={C.y + 10} fontSize={14} fontWeight={700} fill={SLATE}>C</text>
      <text x={B.x + 10} y={B.y - 4} fontSize={14} fontWeight={700} fill={SLATE}>B</text>

      {/* Szögfeliratok */}
      <text x={A.x + 48} y={A.y - 10} fontSize={15} fontWeight={700} fill={DARK_PURPLE}>α</text>
      <text x={B.x - 24} y={B.y + 42} fontSize={14} fontWeight={700} fill={DARK_AMBER}>β</text>

      {/* Oldalelnevezések */}
      <text x={366} y={115} fontSize={13} fontWeight={700} fill={DARK_ROSE}>a (szemközti</text>
      <text x={366} y={132} fontSize={13} fontWeight={700} fill={DARK_ROSE}>befogó α-val)</text>

      <text x={215} y={220} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        b (szomszédos befogó α mellett)
      </text>

      <text x={188} y={102} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        c (átfogó)
      </text>
      <text x={188} y={118} textAnchor="end" fontSize={11} fill={MUTED}>
        a 90°-kal szemben
      </text>

      {/* Összefoglaló címke */}
      <rect x={24} y={18} width={178} height={44} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={113} y={36} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        α + β = 90° (γ = 90°)
      </text>
      <text x={113} y={53} textAnchor="middle" fontSize={11} fill={SLATE}>
        a² + b² = c² és a, b &lt; c
      </text>
    </svg>
  );
}

/** 2. Hasonló derékszögű háromszögek: az oldalarányok csak α-tól függenek. */
export function TrigRatiosFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const A = { x: 45, y: 195 };
  const C1 = { x: 205, y: 195 };
  const B1 = { x: 205, y: 115 };
  const C2 = { x: 325, y: 195 };
  const B2 = { x: 325, y: 55 };

  return (
    <svg
      viewBox="0 0 540 230"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="Hasonló derékszögű háromszögekben a szinusz, koszinusz és tangens arányok állandóak"
    >
      {/* Nagy háromszög */}
      <polygon
        points={`${A.x},${A.y} ${C2.x},${C2.y} ${B2.x},${B2.y}`}
        fill={INDIGO_BG}
        fillOpacity={0.45}
        stroke={INDIGO}
        strokeWidth={2}
      />
      {/* Kis háromszög */}
      <polygon
        points={`${A.x},${A.y} ${C1.x},${C1.y} ${B1.x},${B1.y}`}
        fill={LILAC}
        fillOpacity={0.75}
        stroke={PURPLE}
        strokeWidth={2}
      />

      {rightAngleMark(C1.x, C1.y, A.x, A.y, B1.x, B1.y, 13, PURPLE)}
      {rightAngleMark(C2.x, C2.y, A.x, A.y, B2.x, B2.y, 15, INDIGO)}
      {angleArc(A.x, A.y, C2.x, C2.y, B2.x, B2.y, 38, ROSE, ROSE_BG)}

      <text x={A.x - 14} y={A.y + 6} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <text x={C1.x - 4} y={C1.y + 16} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>C₁</text>
      <text x={B1.x - 14} y={B1.y - 6} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>B₁</text>
      <text x={C2.x - 4} y={C2.y + 16} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>C₂</text>
      <text x={B2.x + 6} y={B2.y - 2} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>B₂</text>
      <text x={A.x + 48} y={A.y - 8} fontSize={14} fontWeight={700} fill={DARK_ROSE}>α</text>

      {/* Oldaljelölések */}
      <text x={C1.x + 6} y={160} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>a₁</text>
      <text x={C2.x + 7} y={130} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a₂</text>
      <text x={125} y={213} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>b₁</text>
      <text x={265} y={213} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>b₂</text>

      {/* Jobb oldali képletkártya */}
      <rect x={360} y={26} width={166} height={174} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={443} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Hasonlóság miatt állandó:
      </text>
      <line x1={374} y1={56} x2={512} y2={56} stroke="#e2e8f0" strokeWidth={1} />

      <text x={376} y={80} fontSize={13} fontWeight={700} fill={DARK_ROSE}>sin α = a₁ / c₁ = a₂ / c₂</text>
      <text x={376} y={96} fontSize={11} fill={MUTED}>szemközti / átfogó</text>

      <text x={376} y={124} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>cos α = b₁ / c₁ = b₂ / c₂</text>
      <text x={376} y={140} fontSize={11} fill={MUTED}>szomszédos / átfogó</text>

      <text x={376} y={168} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>tg α = a₁ / b₁ = a₂ / b₂</text>
      <text x={376} y={184} fontSize={11} fill={MUTED}>szemközti / szomszédos</text>
    </svg>
  );
}

/** 3. Nevezetes hegyesszögek: 45°-45°-90° és 30°-60°-90° háromszögek. */
export function SpecialAnglesFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal: 45-45-90 (négyzet fele)
  const L1 = { x: 55, y: 190 };
  const L2 = { x: 195, y: 190 };
  const L3 = { x: 195, y: 50 };
  const L4 = { x: 55, y: 50 };

  // Jobb: 30-60-90 (szabályos háromszög fele)
  const R1 = { x: 295, y: 190 };
  const R2 = { x: 385, y: 190 };
  const R3 = { x: 385, y: 34 };
  const R4 = { x: 475, y: 190 };

  return (
    <svg
      viewBox="0 0 540 230"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="45 fokos és 30-60 fokos nevezetes derékszögű háromszögek oldalarányai"
    >
      {/* Bal: négyzet halványan + fél négyzet */}
      <polygon
        points={`${L1.x},${L1.y} ${L2.x},${L2.y} ${L3.x},${L3.y} ${L4.x},${L4.y}`}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth={1.3}
        strokeDasharray="5 4"
      />
      <polygon
        points={`${L1.x},${L1.y} ${L2.x},${L2.y} ${L3.x},${L3.y}`}
        fill={LILAC}
        fillOpacity={0.65}
        stroke={PURPLE}
        strokeWidth={2}
      />
      {rightAngleMark(L2.x, L2.y, L1.x, L1.y, L3.x, L3.y, 14, PURPLE)}
      {angleArc(L1.x, L1.y, L2.x, L2.y, L3.x, L3.y, 28, PURPLE, LILAC)}
      {angleArc(L3.x, L3.y, L2.x, L2.y, L1.x, L1.y, 28, PURPLE, LILAC)}

      <text x={L1.x + 34} y={L1.y - 8} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>45°</text>
      <text x={L3.x - 28} y={L3.y + 42} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>45°</text>
      <text x={125} y={208} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>1</text>
      <text x={208} y={124} fontSize={13} fontWeight={700} fill={SLATE}>1</text>
      <text x={112} y={114} textAnchor="end" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>√2</text>
      <text x={125} y={225} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Négyzet fele (1 : 1 : √2)
      </text>

      {/* Jobb: szabályos háromszög halványan + bal fele */}
      <polygon
        points={`${R1.x},${R1.y} ${R4.x},${R4.y} ${R3.x},${R3.y}`}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth={1.3}
        strokeDasharray="5 4"
      />
      <polygon
        points={`${R1.x},${R1.y} ${R2.x},${R2.y} ${R3.x},${R3.y}`}
        fill={EMERALD_BG}
        fillOpacity={0.65}
        stroke={EMERALD}
        strokeWidth={2}
      />
      {rightAngleMark(R2.x, R2.y, R1.x, R1.y, R3.x, R3.y, 14, EMERALD)}
      {angleArc(R1.x, R1.y, R2.x, R2.y, R3.x, R3.y, 26, EMERALD, EMERALD_BG)}
      {angleArc(R3.x, R3.y, R2.x, R2.y, R1.x, R1.y, 32, ROSE, ROSE_BG)}

      <text x={R1.x + 28} y={R1.y - 10} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>60°</text>
      <text x={R3.x - 24} y={R3.y + 48} fontSize={12} fontWeight={700} fill={DARK_ROSE}>30°</text>
      <text x={340} y={208} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>1</text>
      <text x={402} y={122} fontSize={14} fontWeight={700} fill={DARK_EMERALD}>√3</text>
      <text x={324} y={108} textAnchor="end" fontSize={14} fontWeight={700} fill={SLATE}>2</text>
      <text x={385} y={225} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Szabályos háromszög fele (1 : √3 : 2)
      </text>
    </svg>
  );
}

/** 4. Pótszögek összefüggése és Pitagorasz-azonosság. */
export function ComplementaryAnglesFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const A = { x: 45, y: 185 };
  const C = { x: 255, y: 185 };
  const B = { x: 255, y: 50 };

  return (
    <svg
      viewBox="0 0 540 220"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="Pótszögek szögfüggvényei és a sin²α + cos²α = 1 összefüggés"
    >
      <polygon
        points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`}
        fill={AMBER_BG}
        fillOpacity={0.45}
        stroke={SLATE}
        strokeWidth={2}
      />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={ROSE} strokeWidth={2.8} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2.8} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={2.8} />

      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 15, SLATE)}
      {angleArc(A.x, A.y, C.x, C.y, B.x, B.y, 34, PURPLE, LILAC)}
      {angleArc(B.x, B.y, C.x, C.y, A.x, A.y, 28, AMBER, AMBER_BG)}

      <text x={A.x + 42} y={A.y - 8} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>α</text>
      <text x={B.x - 56} y={B.y + 42} fontSize={12} fontWeight={700} fill={DARK_AMBER}>90° − α</text>

      <text x={C.x + 10} y={122} fontSize={14} fontWeight={700} fill={DARK_ROSE}>a</text>
      <text x={150} y={204} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_EMERALD}>b</text>
      <text x={140} y={108} textAnchor="end" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>c</text>

      {/* Jobb oldali kártyák */}
      <rect x={295} y={20} width={230} height={82} rx={10} fill={LILAC} fillOpacity={0.55} stroke={PURPLE} strokeWidth={1.2} />
      <text x={410} y={40} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Pótszögek összefüggése
      </text>
      <text x={312} y={62} fontSize={12} fontWeight={600} fill={SLATE}>sin α = a/c = cos(90° − α)</text>
      <text x={312} y={82} fontSize={12} fontWeight={600} fill={SLATE}>cos α = b/c = sin(90° − α)</text>

      <rect x={295} y={116} width={230} height={82} rx={10} fill={EMERALD_BG} fillOpacity={0.55} stroke={EMERALD} strokeWidth={1.2} />
      <text x={410} y={136} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Pitagoraszból (÷ c²)
      </text>
      <text x={312} y={158} fontSize={13} fontWeight={700} fill={SLATE}>
        sin<tspan dy="-4" fontSize="9">2</tspan><tspan dy="4">α + cos</tspan><tspan dy="-4" fontSize="9">2</tspan><tspan dy="4">α = 1</tspan>
      </text>
      <text x={312} y={180} fontSize={12} fontWeight={600} fill={SLATE}>tg α = sin α / cos α</text>
    </svg>
  );
}

/** 5. Emelkedési szög, lejtési szög és lejtő meredeksége. */
export function ElevationDepressionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const Obs = { x: 65, y: 175 };
  const Base = { x: 315, y: 175 };
  const Top = { x: 315, y: 55 };
  const TopLeft = { x: 145, y: 55 };

  return (
    <svg
      viewBox="0 0 540 225"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="Emelkedési szög, lejtési szög és lejtő meredeksége"
    >
      {/* Felső vízszintes segédegyenes */}
      <line x1={TopLeft.x} y1={Top.y} x2={Top.x} y2={Top.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="6 4" />
      {/* Alsó vízszintes (föld) */}
      <line x1={35} y1={Obs.y} x2={350} y2={Obs.y} stroke={SLATE} strokeWidth={2} />

      {/* Torony / függőleges */}
      <line x1={Base.x} y1={Base.y} x2={Top.x} y2={Top.y} stroke={INDIGO} strokeWidth={3} />
      {/* Látósugár / lejtő */}
      <line x1={Obs.x} y1={Obs.y} x2={Top.x} y2={Top.y} stroke={ROSE} strokeWidth={2.5} />

      {rightAngleMark(Base.x, Base.y, Obs.x, Obs.y, Top.x, Top.y, 15, SLATE)}
      {angleArc(Obs.x, Obs.y, Base.x, Base.y, Top.x, Top.y, 44, EMERALD, EMERALD_BG)}
      {angleArc(Top.x, Top.y, TopLeft.x, Top.y, Obs.x, Obs.y, 44, AMBER, AMBER_BG)}

      <circle cx={Obs.x} cy={Obs.y} r={4} fill={SLATE} />
      <circle cx={Top.x} cy={Top.y} r={4} fill={INDIGO} />

      <text x={Obs.x + 54} y={Obs.y - 10} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>α (emelkedési)</text>
      <text x={Top.x - 135} y={Top.y + 18} fontSize={13} fontWeight={700} fill={DARK_AMBER}>β (lejtési)</text>
      <text x={TopLeft.x + 8} y={Top.y - 8} fontSize={11} fill={MUTED}>vízszintes</text>

      <text x={Base.x + 10} y={120} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>h</text>
      <text x={190} y={194} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>d (vízszintes távolság)</text>
      <text x={175} y={110} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_ROSE}>látósugár / lejtő</text>

      {/* Jobb oldali magyarázat */}
      <rect x={365} y={32} width={162} height={152} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={446} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Fontos szabályok
      </text>
      <text x={378} y={78} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>• Mindig a vízszinteshez</text>
      <text x={386} y={94} fontSize={11} fill={SLATE}>mérjük mindkettőt!</text>
      <text x={378} y={118} fontSize={12} fontWeight={700} fill={DARK_AMBER}>• Váltószögek: α = β</text>
      <text x={378} y={144} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>• Meredekség (%):</text>
      <text x={386} y={162} fontSize={12} fontWeight={700} fill={DARK_ROSE}>p = (h / d) · 100%</text>
      <text x={386} y={177} fontSize={11} fill={MUTED}>= tg α · 100%</text>
    </svg>
  );
}

/** 6. Szimmetrikus síkidomok felbontása derékszögű háromszögekre: kör húrja és húrtrapéz. */
export function SymmetricDecompFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal: kör húrja
  const O = { x: 125, y: 112 };
  const R = 76;
  const ang = (50 * Math.PI) / 180;
  const P1 = { x: O.x - R * Math.sin(ang), y: O.y + R * Math.cos(ang) };
  const P2 = { x: O.x + R * Math.sin(ang), y: O.y + R * Math.cos(ang) };
  const F = { x: O.x, y: P1.y };

  // Jobb: húrtrapéz
  const A = { x: 295, y: 182 };
  const B = { x: 495, y: 182 };
  const C = { x: 445, y: 62 };
  const D = { x: 345, y: 62 };
  const T1 = { x: D.x, y: A.y };
  const T2 = { x: C.x, y: B.y };

  return (
    <svg
      viewBox="0 0 540 225"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="Kör húrja és húrtrapéz felbontása derékszögű háromszögekre"
    >
      {/* Bal: kör */}
      <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <polygon points={`${O.x},${O.y} ${F.x},${F.y} ${P2.x},${P2.y}`} fill={LILAC} fillOpacity={0.7} />
      <line x1={O.x} y1={O.y} x2={P1.x} y2={P1.y} stroke={SLATE} strokeWidth={1.6} />
      <line x1={O.x} y1={O.y} x2={P2.x} y2={P2.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={ROSE} strokeWidth={2.5} />
      <line x1={O.x} y1={O.y} x2={F.x} y2={F.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="4 3" />
      {rightAngleMark(F.x, F.y, O.x, O.y, P2.x, P2.y, 12, EMERALD)}
      {angleArc(O.x, O.y, F.x, F.y, P2.x, P2.y, 24, PURPLE, LILAC)}
      <circle cx={O.x} cy={O.y} r={3} fill={SLATE} />

      <text x={O.x - 14} y={O.y - 6} fontSize={12} fontWeight={700} fill={SLATE}>O</text>
      <text x={O.x + 12} y={O.y + 34} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>φ/2</text>
      <text x={O.x + 36} y={O.y + 20} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>r</text>
      <text x={O.x - 16} y={O.y + 34} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>d</text>
      <text x={(F.x + P2.x) / 2} y={F.y + 15} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>h/2</text>
      <text x={125} y={214} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Kör húrja: sin(φ/2) = (h/2) / r
      </text>

      {/* Jobb: húrtrapéz */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={INDIGO_BG}
        fillOpacity={0.35}
        stroke={INDIGO}
        strokeWidth={2}
      />
      <polygon points={`${A.x},${A.y} ${T1.x},${T1.y} ${D.x},${D.y}`} fill={AMBER_BG} fillOpacity={0.75} stroke={AMBER} strokeWidth={1.8} />
      <line x1={D.x} y1={D.y} x2={T1.x} y2={T1.y} stroke={AMBER} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={C.x} y1={C.y} x2={T2.x} y2={T2.y} stroke={AMBER} strokeWidth={2} strokeDasharray="4 3" />
      {rightAngleMark(T1.x, T1.y, A.x, A.y, D.x, D.y, 12, AMBER)}
      {rightAngleMark(T2.x, T2.y, B.x, B.y, C.x, C.y, 12, AMBER)}
      {angleArc(A.x, A.y, T1.x, T1.y, D.x, D.y, 24, ROSE, ROSE_BG)}

      <text x={A.x + 26} y={A.y - 6} fontSize={12} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={395} y={54} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>c</text>
      <text x={356} y={128} fontSize={12} fontWeight={700} fill={DARK_AMBER}>m</text>
      <text x={306} y={118} fontSize={12} fontWeight={700} fill={SLATE}>b</text>
      <text x={(A.x + T1.x) / 2} y={A.y + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>(a−c)/2</text>
      <text x={395} y={A.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>c</text>
      <text x={395} y={214} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Húrtrapéz: cos α = (a − c) / (2b)
      </text>
    </svg>
  );
}

/** 7. Két közös magasságú derékszögű háromszög (közvetett magasságmérés). */
export function DoubleRightTriangleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const A = { x: 55, y: 185 };
  const B = { x: 215, y: 185 };
  const T = { x: 355, y: 185 };
  const C = { x: 355, y: 40 };

  return (
    <svg
      viewBox="0 0 540 225"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="Két közös befogójú derékszögű háromszög torony magasságának közvetett méréséhez"
    >
      {/* Nagy háromszög ATC */}
      <polygon points={`${A.x},${A.y} ${T.x},${T.y} ${C.x},${C.y}`} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2} />
      {/* Kis háromszög BTC */}
      <polygon points={`${B.x},${B.y} ${T.x},${T.y} ${C.x},${C.y}`} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
      {/* Közös magasság */}
      <line x1={T.x} y1={T.y} x2={C.x} y2={C.y} stroke={ROSE} strokeWidth={3} />

      {rightAngleMark(T.x, T.y, B.x, B.y, C.x, C.y, 15, SLATE)}
      {angleArc(A.x, A.y, T.x, T.y, C.x, C.y, 40, INDIGO, INDIGO_BG)}
      {angleArc(B.x, B.y, T.x, T.y, C.x, C.y, 32, PURPLE, LILAC)}

      <circle cx={A.x} cy={A.y} r={3.5} fill={INDIGO} />
      <circle cx={B.x} cy={B.y} r={3.5} fill={PURPLE} />
      <circle cx={T.x} cy={T.y} r={3.5} fill={SLATE} />
      <circle cx={C.x} cy={C.y} r={3.5} fill={ROSE} />

      <text x={A.x - 14} y={A.y + 6} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>A</text>
      <text x={B.x - 4} y={B.y + 18} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>B</text>
      <text x={T.x + 8} y={T.y + 8} fontSize={13} fontWeight={700} fill={SLATE}>T</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>C</text>

      <text x={A.x + 48} y={A.y - 8} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>α</text>
      <text x={B.x + 38} y={B.y - 10} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>β</text>

      <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>d (ismert)</text>
      <text x={(B.x + T.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>x</text>
      <text x={T.x + 12} y={118} fontSize={14} fontWeight={700} fill={DARK_ROSE}>h</text>

      {/* Egyenletrendszer kártya */}
      <rect x={390} y={32} width={140} height={152} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={460} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Két egyenlet
      </text>
      <text x={402} y={80} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>1) tg β = h / x</text>
      <text x={402} y={106} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>2) tg α = h / (d+x)</text>
      <line x1={402} y1={120} x2={518} y2={120} stroke="#e2e8f0" strokeWidth={1} />
      <text x={402} y={140} fontSize={11} fill={SLATE}>x = h / tg β, innen</text>
      <text x={402} y={158} fontSize={11} fontWeight={700} fill={DARK_ROSE}>h és x is</text>
      <text x={402} y={173} fontSize={11} fontWeight={700} fill={DARK_ROSE}>kiszámítható!</text>
    </svg>
  );
}

/** 8. Térbeli hajlásszögek: szabályos négyoldalú gúla oldalélének és oldallapjának hajlásszöge. */
export function SpatialInclinationFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Alap négyzet perspektívában
  const A = { x: 80, y: 185 };
  const B = { x: 260, y: 185 };
  const C = { x: 325, y: 132 };
  const D = { x: 145, y: 132 };
  const O = { x: 202.5, y: 158.5 }; // Alap középpontja
  const S = { x: 202.5, y: 32 };    // Csúcs
  const F = { x: 292.5, y: 158.5 }; // BC felezőpontja

  return (
    <svg
      viewBox="0 0 540 230"
      width="100%"
      style={{ maxWidth }}
      role="img"
      aria-label="Szabályos négyoldalú gúla oldalélének és oldallapjának hajlásszöge az alaplaphoz"
    >
      {/* Hátsó élek szaggatottan */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={S.x} y1={S.y} x2={D.x} y2={D.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />

      {/* Kiemelt derékszögű háromszög 1: SOA (oldalél hajlásszöge α) */}
      <polygon points={`${S.x},${S.y} ${O.x},${O.y} ${A.x},${A.y}`} fill={INDIGO_BG} fillOpacity={0.55} />
      {/* Kiemelt derékszögű háromszög 2: SOF (oldallap hajlásszöge β) */}
      <polygon points={`${S.x},${S.y} ${O.x},${O.y} ${F.x},${F.y}`} fill={ROSE_BG} fillOpacity={0.65} />

      {/* Elülső élek */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={2} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={2} />
      <line x1={S.x} y1={S.y} x2={A.x} y2={A.y} stroke={INDIGO} strokeWidth={2.5} />
      <line x1={S.x} y1={S.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={1.8} />
      <line x1={S.x} y1={S.y} x2={C.x} y2={C.y} stroke={SLATE} strokeWidth={1.8} />

      {/* Belső segédszakaszok */}
      <line x1={S.x} y1={S.y} x2={O.x} y2={O.y} stroke={EMERALD} strokeWidth={2.4} strokeDasharray="4 3" />
      <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke={INDIGO} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={O.x} y1={O.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={S.x} y1={S.y} x2={F.x} y2={F.y} stroke={ROSE} strokeWidth={2.5} />

      {/* Derékszögek O-nál */}
      {rightAngleMark(O.x, O.y, S.x, S.y, F.x, F.y, 13, ROSE)}
      {angleArc(A.x, A.y, O.x, O.y, S.x, S.y, 32, INDIGO, INDIGO_BG)}
      {angleArc(F.x, F.y, O.x, O.y, S.x, S.y, 26, ROSE, ROSE_BG)}

      <circle cx={O.x} cy={O.y} r={3} fill={EMERALD} />
      <circle cx={F.x} cy={F.y} r={3} fill={ROSE} />

      <text x={S.x} y={S.y - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>S</text>
      <text x={A.x - 14} y={A.y + 6} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>A</text>
      <text x={B.x + 6} y={B.y + 12} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <text x={C.x + 8} y={C.y + 4} fontSize={13} fontWeight={700} fill={SLATE}>C</text>
      <text x={D.x - 16} y={D.y + 2} fontSize={12} fill={MUTED}>D</text>
      <text x={O.x - 14} y={O.y + 14} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>O</text>
      <text x={F.x + 8} y={F.y + 6} fontSize={12} fontWeight={700} fill={DARK_ROSE}>F</text>

      <text x={A.x + 36} y={A.y - 14} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>α</text>
      <text x={F.x - 36} y={F.y - 10} fontSize={13} fontWeight={700} fill={DARK_ROSE}>β</text>
      <text x={O.x - 14} y={102} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>m</text>
      <text x={135} y={102} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={256} y={92} fontSize={13} fontWeight={700} fill={DARK_ROSE}>m<tspan dy="3" fontSize="9">o</tspan></text>

      {/* Jobb oldali jelmagyarázat */}
      <rect x={356} y={24} width={174} height={178} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={443} y={45} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Két különböző háromszög!
      </text>
      <text x={368} y={70} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>Oldalél szöge (α):</text>
      <text x={368} y={87} fontSize={11} fill={SLATE}>△SOA, befogók: m és d/2</text>
      <text x={368} y={103} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>tg α = m / (a√2 / 2)</text>

      <line x1={368} y1={116} x2={518} y2={116} stroke="#e2e8f0" strokeWidth={1} />
      <text x={368} y={136} fontSize={12} fontWeight={700} fill={DARK_ROSE}>Oldallap szöge (β):</text>
      <text x={368} y={153} fontSize={11} fill={SLATE}>△SOF, befogók: m és a/2</text>
      <text x={368} y={169} fontSize={11} fontWeight={700} fill={DARK_ROSE}>tg β = m / (a / 2)</text>
      <text x={368} y={191} fontSize={11} fontWeight={600} fill={MUTED}>Mindig α &lt; β!</text>
    </svg>
  );
}
