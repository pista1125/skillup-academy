/** 11.3 Négyszögek és sokszögek – altéma-specifikus ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_TEAL = '#115e59';
const DARK_ROSE = '#9f1239';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne pont.
 * (vx, vy): a derékszög csúcsa; (dx1, dy1) és (dx2, dy2): a két szár irányvektora.
 */
function RightAngle({
  vx,
  vy,
  dx1,
  dy1,
  dx2,
  dy2,
  r = 16,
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

/** Szögív (vx, vy) csúcsnál (dx1, dy1) és (dx2, dy2) irányok között, rövidebb íven. */
function AngleArc({
  vx,
  vy,
  dx1,
  dy1,
  dx2,
  dy2,
  r = 22,
  color = PURPLE,
  fill = 'none',
  doubleArc = false,
}: {
  vx: number;
  vy: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  r?: number;
  color?: string;
  fill?: string;
  doubleArc?: boolean;
}) {
  const len1 = Math.hypot(dx1, dy1) || 1;
  const len2 = Math.hypot(dx2, dy2) || 1;
  const ux1 = dx1 / len1;
  const uy1 = dy1 / len1;
  const ux2 = dx2 / len2;
  const uy2 = dy2 / len2;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross >= 0 ? 1 : 0;
  const arcPath = (rad: number) => {
    const x1 = vx + rad * ux1;
    const y1 = vy + rad * uy1;
    const x2 = vx + rad * ux2;
    const y2 = vy + rad * uy2;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rad} ${rad} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };
  const sectorPath = () => {
    const x1 = vx + r * ux1;
    const y1 = vy + r * uy1;
    const x2 = vx + r * ux2;
    const y2 = vy + r * uy2;
    return `M ${vx} ${vy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
  };
  return (
    <g>
      {fill !== 'none' && <path d={sectorPath()} fill={fill} opacity={0.45} />}
      <path d={arcPath(r)} fill="none" stroke={color} strokeWidth={1.6} />
      {doubleArc && <path d={arcPath(r + 4)} fill="none" stroke={color} strokeWidth={1.4} />}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Speciális négyszögek családfája (hierarchia)
// ─────────────────────────────────────────────────────────────

export function QuadHierarchyFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const box = (x: number, y: number, w: number, h: number, label: string, sub: string, fill: string, stroke: string, textCol: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth={1.8} />
      <text x={x + w / 2} y={y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={textCol}>
        {label}
      </text>
      <text x={x + w / 2} y={y + 32} textAnchor="middle" fontSize={10} fill={SLATE}>
        {sub}
      </text>
    </g>
  );

  return (
    <svg viewBox="0 0 540 315" role="img" aria-label="A speciális négyszögek családfája a négyszögtől a négyzetig" style={{ maxWidth }}>
      <defs>
        <marker id="qh-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={MUTED} />
        </marker>
      </defs>

      {/* Nyilak */}
      {/* Négyszög -> Trapéz, Deltoid */}
      <line x1={230} y1={48} x2={160} y2={76} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      <line x1={310} y1={48} x2={415} y2={140} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      {/* Trapéz -> Húrtrapéz, Paralelogramma */}
      <line x1={120} y1={116} x2={75} y2={144} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      <line x1={180} y1={116} x2={245} y2={144} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      {/* Húrtrapéz -> Téglalap */}
      <line x1={90} y1={184} x2={145} y2={208} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      {/* Paralelogramma -> Téglalap, Rombusz */}
      <line x1={230} y1={184} x2={185} y2={208} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      <line x1={295} y1={184} x2={345} y2={208} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      {/* Deltoid -> Rombusz */}
      <line x1={420} y1={184} x2={385} y2={208} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      {/* Téglalap, Rombusz -> Négyzet */}
      <line x1={185} y1={248} x2={240} y2={270} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />
      <line x1={350} y1={248} x2={298} y2={270} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#qh-arrow)" />

      {/* Dobozok */}
      {box(205, 8, 130, 40, 'Négyszög', 'belső szögek: 360°', '#f8fafc', SLATE, SLATE)}
      {box(85, 76, 145, 40, 'Trapéz', '≥ 1 pár párhuzamos oldal', INDIGO_BG, INDIGO, DARK_INDIGO)}
      {box(12, 144, 132, 40, 'Húrtrapéz', 'tengelyesen szimmetrikus', TEAL_BG, TEAL, DARK_TEAL)}
      {box(185, 144, 150, 40, 'Paralelogramma', '2 pár párhuzamos oldal', LILAC, PURPLE, DARK_PURPLE)}
      {box(370, 144, 152, 40, 'Deltoid', '2-2 szomszédos egyenlő', AMBER_BG, AMBER, '#92400e')}
      {box(102, 208, 134, 40, 'Téglalap', '4 derékszög (90°)', INDIGO_BG, INDIGO, DARK_INDIGO)}
      {box(300, 208, 134, 40, 'Rombusz', '4 egyenlő oldal', ROSE_BG, ROSE, DARK_ROSE)}
      {box(202, 270, 136, 40, 'Négyzet', '4 egyenlő oldal + 90°', LILAC, PURPLE, DARK_PURPLE)}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Trapéz és húrtrapéz (középvonal, magasság magyar derékszöggel)
// ─────────────────────────────────────────────────────────────

export function TrapezoidFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Bal oldal: általános trapéz A(28,165), B(232,165), C(188,52), D(82,52)
  // Középvonal: M1((28+82)/2=55, 108.5), M2((232+188)/2=210, 108.5)
  // Magasság: D(82,52)-ből T(82,165)
  // Jobb oldal: húrtrapéz A'(288,165), B'(496,165), C'(450,52), D'(334,52)
  return (
    <svg viewBox="0 0 520 205" role="img" aria-label="Általános trapéz középvonallal és magassággal, valamint húrtrapéz egyenlő szárakkal és szimmetriatengellyel" style={{ maxWidth }}>
      {/* Bal: Trapéz */}
      <polygon points="28,165 232,165 188,52 82,52" fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      {/* Középvonal */}
      <line x1={55} y1={108.5} x2={210} y2={108.5} stroke={PURPLE} strokeWidth={2} strokeDasharray="6 3" />
      <circle cx={55} cy={108.5} r={3} fill={PURPLE} />
      <circle cx={210} cy={108.5} r={3} fill={PURPLE} />
      {/* Magasság + magyar derékszög */}
      <line x1={82} y1={52} x2={82} y2={165} stroke={ROSE} strokeWidth={1.7} strokeDasharray="4 3" />
      <RightAngle vx={82} vy={165} dx1={1} dy1={0} dx2={0} dy2={-1} r={14} color={ROSE} />
      {/* Feliratok */}
      <text x={135} y={44} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>c</text>
      <text x={135} y={182} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={44} y={102} textAnchor="end" fontSize={12} fontWeight={600} fill={SLATE}>d</text>
      <text x={221} y={102} textAnchor="start" fontSize={12} fontWeight={600} fill={SLATE}>b</text>
      <text x={148} y={103} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>k = (a + c) / 2</text>
      <text x={92} y={142} fontSize={12} fontWeight={700} fill={ROSE}>m</text>
      <text x={130} y={199} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Általános trapéz (a ∥ c)</text>

      {/* Jobb: Húrtrapéz */}
      <polygon points="288,165 496,165 450,52 334,52" fill={TEAL_BG} fillOpacity={0.45} stroke={TEAL} strokeWidth={2} />
      {/* Szimmetriatengely */}
      <line x1={392} y1={32} x2={392} y2={180} stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" />
      {/* Átlók */}
      <line x1={288} y1={165} x2={450} y2={52} stroke={PURPLE} strokeWidth={1.3} strokeOpacity={0.7} />
      <line x1={496} y1={165} x2={334} y2={52} stroke={PURPLE} strokeWidth={1.3} strokeOpacity={0.7} />
      {/* Egyenlő szár jelölések */}
      <line x1={305} y1={106} x2={317} y2={111} stroke={DARK_TEAL} strokeWidth={2} />
      <line x1={479} y1={106} x2={467} y2={111} stroke={DARK_TEAL} strokeWidth={2} />
      {/* Alapon fekvő egyenlő szögek */}
      <AngleArc vx={288} vy={165} dx1={1} dy1={0} dx2={334 - 288} dy2={52 - 165} r={22} color={ROSE} fill={ROSE_BG} />
      <AngleArc vx={496} vy={165} dx1={-1} dy1={0} dx2={450 - 496} dy2={52 - 165} r={22} color={ROSE} fill={ROSE_BG} />
      <text x={315} y={156} fontSize={12} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={462} y={156} fontSize={12} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={300} y={108} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_TEAL}>b</text>
      <text x={484} y={108} textAnchor="start" fontSize={12} fontWeight={700} fill={DARK_TEAL}>b</text>
      <text x={392} y={45} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>c</text>
      <text x={392} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>a</text>
      <text x={392} y={199} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Húrtrapéz (e = f, szimmetrikus)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Paralelogramma és téglalap átlói (magyar derékszöggel!)
// ─────────────────────────────────────────────────────────────

export function ParallelogramRectangleFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Bal: Paralelogramma A(28,155), B(188,155), C(236,55), D(76,55); középpont M(132,105)
  // Jobb: Téglalap A'(296,155), B'(484,155), C'(484,55), D'(296,55); középpont M'(390,105)
  return (
    <svg viewBox="0 0 520 198" role="img" aria-label="Paralelogramma feleződő átlókkal és téglalap egyenlő átlókkal, derékszögekkel" style={{ maxWidth }}>
      {/* Bal: Paralelogramma */}
      <polygon points="28,155 188,155 236,55 76,55" fill={LILAC} fillOpacity={0.5} stroke={PURPLE} strokeWidth={2} />
      <line x1={28} y1={155} x2={236} y2={55} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 3" />
      <line x1={188} y1={155} x2={76} y2={55} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <circle cx={132} cy={105} r={3.5} fill={SLATE} />
      <AngleArc vx={28} vy={155} dx1={1} dy1={0} dx2={76 - 28} dy2={55 - 155} r={22} color={PURPLE} fill={LILAC} />
      <AngleArc vx={188} vy={155} dx1={-1} dy1={0} dx2={236 - 188} dy2={55 - 155} r={20} color={ROSE} fill={ROSE_BG} doubleArc />
      <text x={55} y={147} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>α</text>
      <text x={172} y={146} fontSize={12} fontWeight={700} fill={DARK_ROSE}>β</text>
      <text x={108} y={172} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>a</text>
      <text x={42} y={102} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>b</text>
      <text x={132} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>O</text>
      <text x={132} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Paralelogramma (α + β = 180°, e ≠ f)</text>

      {/* Jobb: Téglalap */}
      <rect x={296} y={55} width={188} height={100} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <line x1={296} y1={155} x2={484} y2={55} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="5 3" />
      <line x1={484} y1={155} x2={296} y2={55} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="5 3" />
      <circle cx={390} cy={105} r={3.5} fill={PURPLE} />
      {/* Magyar derékszögek a 4 sarokban */}
      <RightAngle vx={296} vy={155} dx1={1} dy1={0} dx2={0} dy2={-1} r={14} color={INDIGO} />
      <RightAngle vx={484} vy={155} dx1={-1} dy1={0} dx2={0} dy2={-1} r={14} color={INDIGO} />
      <RightAngle vx={484} vy={55} dx1={-1} dy1={0} dx2={0} dy2={1} r={14} color={INDIGO} />
      <RightAngle vx={296} vy={55} dx1={1} dy1={0} dx2={0} dy2={1} r={14} color={INDIGO} />
      <text x={390} y={172} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={495} y={108} textAnchor="start" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={390} y={95} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>O</text>
      <text x={390} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Téglalap (e = f = √(a² + b²))</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Deltoid és rombusz merőleges átlói (magyar derékszöggel!)
// ─────────────────────────────────────────────────────────────

export function KiteRhombusFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Bal: Deltoid csúcsok: felső (120,24), jobb (196,86), alsó (120,178), bal (44,86); átlók metszése (120,86)
  // Jobb: Rombusz csúcsok: felső (390,26), jobb (476,102), alsó (390,178), bal (304,102); átlók metszése (390,102)
  return (
    <svg viewBox="0 0 520 205" role="img" aria-label="Deltoid és rombusz merőleges átlókkal és magyar derékszög-jelöléssel" style={{ maxWidth }}>
      {/* Bal: Deltoid */}
      <polygon points="120,24 196,86 120,178 44,86" fill={AMBER_BG} fillOpacity={0.5} stroke={AMBER} strokeWidth={2} />
      <line x1={120} y1={24} x2={120} y2={178} stroke={PURPLE} strokeWidth={1.7} strokeDasharray="5 3" />
      <line x1={44} y1={86} x2={196} y2={86} stroke={INDIGO} strokeWidth={1.7} strokeDasharray="5 3" />
      <RightAngle vx={120} vy={86} dx1={1} dy1={0} dx2={0} dy2={-1} r={14} color={ROSE} />
      {/* Egyenlő oldalpárok jelölése */}
      <line x1={77} y1={50} x2={87} y2={58} stroke={AMBER} strokeWidth={2} />
      <line x1={163} y1={50} x2={153} y2={58} stroke={AMBER} strokeWidth={2} />
      <text x={72} y={48} textAnchor="end" fontSize={12} fontWeight={700} fill="#92400e">a</text>
      <text x={168} y={48} textAnchor="start" fontSize={12} fontWeight={700} fill="#92400e">a</text>
      <text x={72} y={144} textAnchor="end" fontSize={12} fontWeight={700} fill="#92400e">b</text>
      <text x={168} y={144} textAnchor="start" fontSize={12} fontWeight={700} fill="#92400e">b</text>
      <text x={156} y={99} fontSize={11} fontWeight={700} fill={INDIGO}>f / 2</text>
      <text x={82} y={99} fontSize={11} fontWeight={700} fill={INDIGO}>f / 2</text>
      <text x={120} y={198} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Deltoid (e ⊥ f, e felezi f-et)</text>

      {/* Jobb: Rombusz */}
      <polygon points="390,26 476,102 390,178 304,102" fill={ROSE_BG} fillOpacity={0.5} stroke={ROSE} strokeWidth={2} />
      <line x1={390} y1={26} x2={390} y2={178} stroke={PURPLE} strokeWidth={1.7} strokeDasharray="5 3" />
      <line x1={304} y1={102} x2={476} y2={102} stroke={INDIGO} strokeWidth={1.7} strokeDasharray="5 3" />
      <RightAngle vx={390} vy={102} dx1={1} dy1={0} dx2={0} dy2={-1} r={14} color={ROSE} />
      <text x={338} y={56} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_ROSE}>a</text>
      <text x={442} y={56} textAnchor="start" fontSize={12} fontWeight={700} fill={DARK_ROSE}>a</text>
      <text x={338} y={154} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_ROSE}>a</text>
      <text x={442} y={154} textAnchor="start" fontSize={12} fontWeight={700} fill={DARK_ROSE}>a</text>
      <text x={428} y={115} fontSize={11} fontWeight={700} fill={INDIGO}>e / 2</text>
      <text x={397} y={66} fontSize={11} fontWeight={700} fill={PURPLE}>f / 2</text>
      <text x={390} y={198} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Rombusz (e ⊥ f, kölcsönösen felezik)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Konvex n-szög felbontása (n − 2) háromszögre
// ─────────────────────────────────────────────────────────────

export function PolygonTriangulationFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  // Konvex hatszög csúcsai (n = 6): A1-től 3 átló -> 4 háromszög
  const pts: [number, number][] = [
    [120, 175], // A1 (innen indulnak az átlók)
    [265, 185], // A2
    [350, 118], // A3
    [295, 38],  // A4
    [168, 30],  // A5
    [76, 95],   // A6
  ];
  const polyStr = pts.map((p) => p.join(',')).join(' ');
  const triFills = [LILAC, INDIGO_BG, TEAL_BG, AMBER_BG];
  const labels = ['A₁', 'A₂', 'A₃', 'A₄', 'A₅', 'A₆'];
  const lOff: [number, number][] = [
    [-14, 14],
    [14, 14],
    [16, 4],
    [14, -8],
    [-10, -10],
    [-16, 2],
  ];

  return (
    <svg viewBox="0 0 460 218" role="img" aria-label="Konvex hatszög felbontása egy csúcsból húzott három átlóval négy háromszögre" style={{ maxWidth }}>
      {/* 4 háromszög színezve */}
      {[1, 2, 3, 4].map((i) => {
        const p0 = pts[0];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const cx = (p0[0] + p1[0] + p2[0]) / 3;
        const cy = (p0[1] + p1[1] + p2[1]) / 3;
        return (
          <g key={i}>
            <polygon points={`${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill={triFills[i - 1]} fillOpacity={0.65} />
            <text x={cx} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              180°
            </text>
          </g>
        );
      })}
      {/* Körvonal */}
      <polygon points={polyStr} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      {/* 3 átló A1-ből */}
      {[2, 3, 4].map((i) => (
        <line key={i} x1={pts[0][0]} y1={pts[0][1]} x2={pts[i][0]} y2={pts[i][1]} stroke={ROSE} strokeWidth={1.8} strokeDasharray="6 3" />
      ))}
      {/* Csúcsok */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r={i === 0 ? 4.5 : 3.2} fill={i === 0 ? ROSE : INDIGO} />
          <text x={p[0] + lOff[i][0]} y={p[1] + lOff[i][1]} textAnchor="middle" fontSize={12} fontWeight={700} fill={i === 0 ? DARK_ROSE : DARK_INDIGO}>
            {labels[i]}
          </text>
        </g>
      ))}
      {/* Magyarázó doboz jobbra */}
      <rect x={372} y={42} width={82} height={134} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={413} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>n = 6</text>
      <text x={413} y={88} textAnchor="middle" fontSize={11} fill={ROSE} fontWeight={700}>n − 3 = 3</text>
      <text x={413} y={102} textAnchor="middle" fontSize={10} fill={MUTED}>átló A₁-ből</text>
      <text x={413} y={128} textAnchor="middle" fontSize={11} fill={PURPLE} fontWeight={700}>n − 2 = 4</text>
      <text x={413} y={142} textAnchor="middle" fontSize={10} fill={MUTED}>háromszög</text>
      <text x={413} y={165} textAnchor="middle" fontSize={11} fill={DARK_INDIGO} fontWeight={700}>4 · 180° = 720°</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Szabályos sokszög (szabályos hatszög: középponti, belső, külső szög)
// ─────────────────────────────────────────────────────────────

export function RegularPolygonFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const cx = 175;
  const cy = 112;
  const R = 78;
  const pts: [number, number][] = Array.from({ length: 6 }, (_, k) => {
    const ang = (k * 60) * (Math.PI / 180);
    return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)];
  });
  const polyStr = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  // Alsó él: pts[1] (jobb alsó, 60°) és pts[2] (bal alsó, 120°).
  // Meghosszabbítjuk pts[2] -> pts[1] irányban jobbra a külső szöghöz!
  const pLeft = pts[2];
  const pRight = pts[1];
  const extX = pRight[0] + 58;
  const extY = pRight[1];

  return (
    <svg viewBox="0 0 460 222" role="img" aria-label="Szabályos hatszög 6 szabályos háromszögre bontva, 60 fokos középponti, 120 fokos belső és 60 fokos külső szöggel" style={{ maxWidth }}>
      {/* Köré írt kör */}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
      {/* Kiemelt 1 szabályos háromszög */}
      <polygon points={`${cx},${cy} ${pts[0][0]},${pts[0][1]} ${pts[5][0]},${pts[5][1]}`} fill={LILAC} fillOpacity={0.7} />
      {/* Hatszög */}
      <polygon points={polyStr} fill={INDIGO_BG} fillOpacity={0.25} stroke={INDIGO} strokeWidth={2.2} />
      {/* Sugarak (6 szabályos háromszög) */}
      {pts.map((p, i) => (
        <line key={i} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke={PURPLE} strokeWidth={1.3} strokeDasharray={i === 0 || i === 5 ? undefined : '4 3'} />
      ))}
      <circle cx={cx} cy={cy} r={3.5} fill={PURPLE} />
      <text x={cx - 12} y={cy + 4} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>O</text>

      {/* Középponti szög 60° */}
      <AngleArc vx={cx} vy={cy} dx1={pts[0][0] - cx} dy1={pts[0][1] - cy} dx2={pts[5][0] - cx} dy2={pts[5][1] - cy} r={24} color={PURPLE} fill={LILAC} />
      <text x={cx + 36} y={cy - 10} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>60°</text>

      {/* Alsó oldal meghosszabbítása és belső / külső szög pts[1]-nél */}
      <line x1={pRight[0]} y1={pRight[1]} x2={extX} y2={extY} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      {/* Belső szög 120° */}
      <AngleArc vx={pRight[0]} vy={pRight[1]} dx1={pLeft[0] - pRight[0]} dy1={pLeft[1] - pRight[1]} dx2={pts[0][0] - pRight[0]} dy2={pts[0][1] - pRight[1]} r={20} color={TEAL} fill={TEAL_BG} />
      <text x={pRight[0] - 24} y={pRight[1] - 12} fontSize={11} fontWeight={700} fill={DARK_TEAL}>120°</text>
      {/* Külső szög 60° */}
      <AngleArc vx={pRight[0]} vy={pRight[1]} dx1={extX - pRight[0]} dy1={0} dx2={pts[0][0] - pRight[0]} dy2={pts[0][1] - pRight[1]} r={22} color={ROSE} fill={ROSE_BG} />
      <text x={pRight[0] + 24} y={pRight[1] - 10} fontSize={11} fontWeight={700} fill={DARK_ROSE}>60°</text>

      {/* Oldal = sugár */}
      <text x={(pts[5][0] + pts[0][0]) / 2 + 12} y={(pts[5][1] + pts[0][1]) / 2} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={(cx + pts[0][0]) / 2} y={cy + 14} fontSize={11} fontWeight={700} fill={PURPLE}>R = a</text>

      {/* Összefoglaló kártya jobbra */}
      <rect x={296} y={32} width={154} height={158} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={373} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Szabályos n-szög</text>
      <text x={308} y={80} fontSize={11} fill={DARK_PURPLE} fontWeight={700}>Középponti szög:</text>
      <text x={308} y={96} fontSize={11} fill={SLATE}>360° / n  (itt 60°)</text>
      <text x={308} y={120} fontSize={11} fill={DARK_ROSE} fontWeight={700}>Külső szög:</text>
      <text x={308} y={136} fontSize={11} fill={SLATE}>β = 360° / n  (itt 60°)</text>
      <text x={308} y={160} fontSize={11} fill={DARK_TEAL} fontWeight={700}>Belső szög:</text>
      <text x={308} y={176} fontSize={11} fill={SLATE}>α = 180° − β  (itt 120°)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Húrnégyszög tétele (α + γ = 180°, köré írt kör, középponti szögek)
// ─────────────────────────────────────────────────────────────

export function CyclicQuadFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const cx = 160;
  const cy = 112;
  const R = 84;
  const pt = (deg: number): [number, number] => [
    cx + R * Math.cos((deg * Math.PI) / 180),
    cy + R * Math.sin((deg * Math.PI) / 180),
  ];
  const A = pt(155); // bal alsó
  const B = pt(42);  // jobb alsó
  const C = pt(-52); // jobb felső
  const D = pt(-128); // bal felső

  return (
    <svg viewBox="0 0 460 220" role="img" aria-label="Húrnégyszög köré írt körrel: a szemközti szögek összege 180 fok" style={{ maxWidth }}>
      {/* Köré írt kör */}
      <circle cx={cx} cy={cy} r={R} fill={INDIGO_BG} fillOpacity={0.2} stroke={INDIGO} strokeWidth={2} />
      {/* Négyszög */}
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill={LILAC} fillOpacity={0.4} stroke={PURPLE} strokeWidth={2} />
      {/* Sugarak B-hez és D-hez a bizonyításhoz */}
      <line x1={cx} y1={cy} x2={B[0]} y2={B[1]} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={D[0]} y2={D[1]} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <text x={cx + 8} y={cy - 6} fontSize={12} fontWeight={700} fill={SLATE}>O</text>

      {/* Szögek α (A-nál) és γ (C-nél) */}
      <AngleArc vx={A[0]} vy={A[1]} dx1={B[0] - A[0]} dy1={B[1] - A[1]} dx2={D[0] - A[0]} dy2={D[1] - A[1]} r={24} color={ROSE} fill={ROSE_BG} />
      <AngleArc vx={C[0]} vy={C[1]} dx1={D[0] - C[0]} dy1={D[1] - C[1]} dx2={B[0] - C[0]} dy2={B[1] - C[1]} r={24} color={TEAL} fill={TEAL_BG} />

      <text x={A[0] + 24} y={A[1] - 12} fontSize={13} fontWeight={700} fill={DARK_ROSE}>α</text>
      <text x={C[0] - 28} y={C[1] + 20} fontSize={13} fontWeight={700} fill={DARK_TEAL}>γ</text>

      {/* Csúcsok */}
      {[
        { p: A, l: 'A', ox: -14, oy: 10 },
        { p: B, l: 'B', ox: 13, oy: 12 },
        { p: C, l: 'C', ox: 12, oy: -8 },
        { p: D, l: 'D', ox: -12, oy: -8 },
      ].map(({ p, l, ox, oy }) => (
        <g key={l}>
          <circle cx={p[0]} cy={p[1]} r={3.5} fill={PURPLE} />
          <text x={p[0] + ox} y={p[1] + oy} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
            {l}
          </text>
        </g>
      ))}

      {/* Bizonyítási kulcs jobbra */}
      <rect x={274} y={34} width={174} height={152} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={361} y={56} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Húrnégyszög tétele</text>
      <text x={361} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>α + γ = 180°</text>
      <text x={361} y={102} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>β + δ = 180°</text>
      <line x1={290} y1={116} x2={432} y2={116} stroke="#e2e8f0" strokeWidth={1} />
      <text x={361} y={136} textAnchor="middle" fontSize={11} fill={SLATE}>Középponti szögek:</text>
      <text x={361} y={154} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>2α + 2γ = 360°</text>
      <text x={361} y={172} textAnchor="middle" fontSize={11} fill={MUTED}>⇒ α + γ = 180°</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Érintőnégyszög tétele (a + c = b + d, 4 színű érintőszakaszok)
// ─────────────────────────────────────────────────────────────

export function TangentialQuadFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // Beírt kör: O(155, 112), r = 64.
  // 4 érintési pont szögei: T_AB = 90° (lent), T_BC = 12°, T_CD = -80°, T_DA = 195°
  // Érintők metszéspontjai: két szög θ1, θ2 érintőinek metszése:
  // x = cx + r * cos((θ1+θ2)/2) / cos((θ1-θ2)/2), y = cy + r * sin((θ1+θ2)/2) / cos((θ1-θ2)/2)
  const cx = 155;
  const cy = 112;
  const r = 62;
  const deg = (d: number) => (d * Math.PI) / 180;
  const tAngles = [90, 12, -82, 195];
  const T = tAngles.map((a): [number, number] => [cx + r * Math.cos(deg(a)), cy + r * Math.sin(deg(a))]);
  const intersect = (a1: number, a2: number): [number, number] => {
    const r1 = deg(a1);
    const r2 = deg(a2);
    const mid = (r1 + r2) / 2;
    const half = (r1 - r2) / 2;
    const dist = r / Math.cos(half);
    return [cx + dist * Math.cos(mid), cy + dist * Math.sin(mid)];
  };
  // Csúcsok: A (T3 & T0), B (T0 & T1), C (T1 & T2), D (T2 & T3)
  const A = intersect(195, 90);
  const B = intersect(90, 12);
  const C = intersect(12, -82);
  const D = intersect(-82, -165); // 195° = -165°

  return (
    <svg viewBox="0 0 480 220" role="img" aria-label="Érintőnégyszög beírt körrel és négy színnel jelölt egyenlő érintőszakaszokkal" style={{ maxWidth }}>
      {/* Kitöltés */}
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill="#f8fafc" stroke="none" />
      {/* Beírt kör */}
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={3} fill={INDIGO} />
      <text x={cx + 8} y={cy + 4} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>O</text>

      {/* 4 színű érintőszakasz-pár */}
      {/* A-ból induló x (ROSE) */}
      <line x1={A[0]} y1={A[1]} x2={T[0][0]} y2={T[0][1]} stroke={ROSE} strokeWidth={3} />
      <line x1={A[0]} y1={A[1]} x2={T[3][0]} y2={T[3][1]} stroke={ROSE} strokeWidth={3} />
      {/* B-ből induló y (PURPLE) */}
      <line x1={B[0]} y1={B[1]} x2={T[0][0]} y2={T[0][1]} stroke={PURPLE} strokeWidth={3} />
      <line x1={B[0]} y1={B[1]} x2={T[1][0]} y2={T[1][1]} stroke={PURPLE} strokeWidth={3} />
      {/* C-ből induló z (TEAL) */}
      <line x1={C[0]} y1={C[1]} x2={T[1][0]} y2={T[1][1]} stroke={TEAL} strokeWidth={3} />
      <line x1={C[0]} y1={C[1]} x2={T[2][0]} y2={T[2][1]} stroke={TEAL} strokeWidth={3} />
      {/* D-ből induló w (AMBER) */}
      <line x1={D[0]} y1={D[1]} x2={T[2][0]} y2={T[2][1]} stroke={AMBER} strokeWidth={3} />
      <line x1={D[0]} y1={D[1]} x2={T[3][0]} y2={T[3][1]} stroke={AMBER} strokeWidth={3} />

      {/* Érintési pontok */}
      {T.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={3.5} fill="#ffffff" stroke={SLATE} strokeWidth={1.6} />
      ))}

      {/* Csúcsok és címkék */}
      {[
        { p: A, l: 'A', ox: -14, oy: 12 },
        { p: B, l: 'B', ox: 14, oy: 12 },
        { p: C, l: 'C', ox: 14, oy: -6 },
        { p: D, l: 'D', ox: -12, oy: -10 },
      ].map(({ p, l, ox, oy }) => (
        <g key={l}>
          <circle cx={p[0]} cy={p[1]} r={3.5} fill={SLATE} />
          <text x={p[0] + ox} y={p[1] + oy} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
            {l}
          </text>
        </g>
      ))}

      {/* Szakasznevek x, y, z, w */}
      <text x={(A[0] + T[0][0]) / 2} y={A[1] + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>x</text>
      <text x={(A[0] + T[3][0]) / 2 - 12} y={(A[1] + T[3][1]) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>x</text>
      <text x={(B[0] + T[0][0]) / 2} y={B[1] + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>y</text>
      <text x={(B[0] + T[1][0]) / 2 + 12} y={(B[1] + T[1][1]) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>y</text>
      <text x={(C[0] + T[1][0]) / 2 + 12} y={(C[1] + T[1][1]) / 2} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>z</text>
      <text x={(C[0] + T[2][0]) / 2 + 4} y={(C[1] + T[2][1]) / 2 - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>z</text>
      <text x={(D[0] + T[2][0]) / 2 - 4} y={(D[1] + T[2][1]) / 2 - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e">w</text>
      <text x={(D[0] + T[3][0]) / 2 - 12} y={(D[1] + T[3][1]) / 2} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e">w</text>

      {/* Jobb oldali képletkártya */}
      <rect x={286} y={32} width={182} height={156} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={377} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>Érintőnégyszög tétele</text>
      <text x={377} y={80} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>a + c = b + d</text>
      <line x1={302} y1={94} x2={452} y2={94} stroke="#e2e8f0" strokeWidth={1} />
      <text x={377} y={114} textAnchor="middle" fontSize={11} fill={SLATE}>a + c = (x + y) + (z + w)</text>
      <text x={377} y={134} textAnchor="middle" fontSize={11} fill={SLATE}>b + d = (y + z) + (w + x)</text>
      <text x={377} y={160} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_TEAL}>Mindkét összeg:</text>
      <text x={377} y={176} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>x + y + z + w</text>
    </svg>
  );
}
