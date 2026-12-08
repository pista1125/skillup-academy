/** 11.1 Alapfogalmak, szögek, ponthalmazok – altéma-specifikus SVG ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const ROSE_BG = '#ffe4e6';
const TEAL_BG = '#ccfbf1';
const INDIGO_BG = '#e0e7ff';
const DARK_PURPLE = '#4c1d95';
const DARK_ROSE = '#9f1239';
const DARK_TEAL = '#115e59';
const DARK_INDIGO = '#312e81';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne pont (SOHA nem négyzet vagy L-sarok).
 * (ux, uy) és (vx, vy) a két merőleges szár irányvektora (nem kell egységvektornak lenniük).
 */
export function hungarianRightAngle(
  cx: number,
  cy: number,
  ux: number,
  uy: number,
  vx: number,
  vy: number,
  r = 15,
  color = PURPLE,
  fillBg?: string,
) {
  const lu = Math.hypot(ux, uy) || 1;
  const lv = Math.hypot(vx, vy) || 1;
  const u1x = ux / lu;
  const u1y = uy / lu;
  const u2x = vx / lv;
  const u2y = vy / lv;
  const p1x = cx + r * u1x;
  const p1y = cy + r * u1y;
  const p2x = cx + r * u2x;
  const p2y = cy + r * u2y;
  const cross = u1x * u2y - u1y * u2x;
  const sweep = cross >= 0 ? 1 : 0;
  const bx = u1x + u2x;
  const by = u1y + u2y;
  const lb = Math.hypot(bx, by) || 1;
  const dx = cx + 0.52 * r * (bx / lb);
  const dy = cy + 0.52 * r * (by / lb);
  return (
    <g>
      {fillBg && (
        <path
          d={`M ${cx} ${cy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fillBg}
          opacity={0.55}
        />
      )}
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
      <circle cx={dx.toFixed(1)} cy={dy.toFixed(1)} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív (deg1 → deg2 fok, SVG-koordinátarendszerben: 0° = jobbra, óramutató járása szerint pozitív). */
function angleSector(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
  stroke: string,
  fill?: string,
  largeArc = 0,
  sweep = 1,
) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy + r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy + r * Math.sin(toRad(endDeg));
  return (
    <g>
      {fill && (
        <path
          d={`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
          fill={fill}
          opacity={0.55}
        />
      )}
      <path
        d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
        fill="none"
        stroke={stroke}
        strokeWidth={1.8}
      />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Szögek fajtái
// ─────────────────────────────────────────────────────────────

export function AngleTypesFigure({ maxWidth = 620 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 620 148"
      role="img"
      aria-label="Szögek fajtái: hegyesszög, derékszög magyar jelöléssel, tompaszög, egyenesszög és homorúszög"
      style={{ maxWidth }}
    >
      {/* 1. Hegyesszög (50°) */}
      <g>
        {angleSector(34, 96, 22, -50, 0, PURPLE, LILAC, 0, 1)}
        <line x1={34} y1={96} x2={98} y2={96} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={34} y1={96} x2={75} y2={47} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={34} cy={96} r={3} fill={PURPLE} />
        <text x={66} y={84} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>50°</text>
        <text x={62} y={124} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>Hegyesszög</text>
        <text x={62} y={140} textAnchor="middle" fontSize={11} fill={MUTED}>0° &lt; α &lt; 90°</text>
      </g>

      {/* 2. Derékszög (90°, MAGYAR jelöléssel) */}
      <g>
        {hungarianRightAngle(152, 96, 0, -1, 1, 0, 20, INDIGO, INDIGO_BG)}
        <line x1={152} y1={96} x2={214} y2={96} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={152} y1={96} x2={152} y2={34} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={152} cy={96} r={3} fill={INDIGO} />
        <text x={182} y={72} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>90°</text>
        <text x={182} y={124} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>Derékszög</text>
        <text x={182} y={140} textAnchor="middle" fontSize={11} fill={MUTED}>α = 90°</text>
      </g>

      {/* 3. Tompaszög (130°) */}
      <g>
        {angleSector(298, 96, 22, -130, 0, ROSE, ROSE_BG, 0, 1)}
        <line x1={298} y1={96} x2={352} y2={96} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={298} y1={96} x2={258} y2={48} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={298} cy={96} r={3} fill={ROSE} />
        <text x={303} y={66} fontSize={12} fontWeight={700} fill={DARK_ROSE}>130°</text>
        <text x={302} y={124} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>Tompaszög</text>
        <text x={302} y={140} textAnchor="middle" fontSize={11} fill={MUTED}>90° &lt; α &lt; 180°</text>
      </g>

      {/* 4. Egyenesszög (180°) */}
      <g>
        {angleSector(428, 96, 22, -180, 0, TEAL, TEAL_BG, 0, 1)}
        <line x1={380} y1={96} x2={476} y2={96} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={428} cy={96} r={3} fill={TEAL} />
        <text x={428} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>180°</text>
        <text x={428} y={124} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>Egyenesszög</text>
        <text x={428} y={140} textAnchor="middle" fontSize={11} fill={MUTED}>α = 180°</text>
      </g>

      {/* 5. Homorúszög (240°) */}
      <g>
        {angleSector(554, 72, 22, 0, 240, AMBER, '#fef3c7', 1, 1)}
        <line x1={554} y1={72} x2={604} y2={72} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={554} y1={72} x2={529} y2={29} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={554} cy={72} r={3} fill={AMBER} />
        <text x={556} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e">240°</text>
        <text x={554} y={124} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>Homorúszög</text>
        <text x={554} y={140} textAnchor="middle" fontSize={11} fill={MUTED}>180° &lt; α &lt; 360°</text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Mellékszögek és csúcsszögek
// ─────────────────────────────────────────────────────────────

export function AdjacentVerticalAnglesFigure({
  alphaLabel = 'α',
  betaLabel = 'β',
  maxWidth = 420,
}: {
  alphaLabel?: string;
  betaLabel?: string;
  maxWidth?: number;
}) {
  const cx = 190;
  const cy = 96;
  return (
    <svg
      viewBox="0 0 420 192"
      role="img"
      aria-label="Két metsző egyenes által alkotott csúcsszögek és mellékszögek"
      style={{ maxWidth }}
    >
      {/* Szögtartományok */}
      {angleSector(cx, cy, 34, -32, 0, PURPLE, LILAC, 0, 1)}
      {angleSector(cx, cy, 34, 148, 180, PURPLE, LILAC, 0, 1)}
      {angleSector(cx, cy, 26, -180, -32, ROSE, ROSE_BG, 0, 1)}
      {angleSector(cx, cy, 26, 0, 148, ROSE, ROSE_BG, 0, 1)}

      {/* Két metsző egyenes */}
      <line x1={38} y1={cy} x2={342} y2={cy} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={74} y1={168} x2={306} y2={24} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />

      {/* Egyenesek betűjelei */}
      <text x={350} y={100} fontSize={14} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={312} y={24} fontSize={14} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>

      {/* Szögjelölések */}
      <text x={240} y={89} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>{alphaLabel}</text>
      <text x={140} y={110} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>{alphaLabel}</text>
      <text x={175} y={62} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_ROSE}>{betaLabel}</text>
      <text x={205} y={136} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_ROSE}>{betaLabel}</text>

      {/* Jelmagyarázat */}
      <rect x={294} y={130} width={118} height={50} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={304} y={150} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>Csúcsszögek: =</text>
      <text x={304} y={169} fontSize={12} fontWeight={700} fill={DARK_ROSE}>Mellék: α + β = 180°</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Párhuzamosokat metsző szelő (egyállású, váltó-, társszögek)
// ─────────────────────────────────────────────────────────────

export function ParallelTransversalFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // e: y = 66, f: y = 148, szelő m: átmegy (235, 66) és (175, 148) pontokon
  // irányvektor f-től e-ig: (60, -82), szög = -53.8°
  const p1x = 235;
  const p1y = 66;
  const p2x = 175;
  const p2y = 148;
  return (
    <svg
      viewBox="0 0 480 212"
      role="img"
      aria-label="Két párhuzamos egyenest metsző szelő: egyállású szögek, váltószögek és társszögek"
      style={{ maxWidth }}
    >
      {/* Szögek a felső metszéspontban */}
      {angleSector(p1x, p1y, 26, -54, 0, PURPLE, LILAC, 0, 1)}
      {angleSector(p1x, p1y, 26, 126, 180, PURPLE, LILAC, 0, 1)}
      {angleSector(p1x, p1y, 22, 0, 126, ROSE, ROSE_BG, 0, 1)}

      {/* Szögek az alsó metszéspontban */}
      {angleSector(p2x, p2y, 26, -54, 0, PURPLE, LILAC, 0, 1)}
      {angleSector(p2x, p2y, 26, 126, 180, PURPLE, LILAC, 0, 1)}
      {angleSector(p2x, p2y, 22, -180, -54, ROSE, ROSE_BG, 0, 1)}

      {/* Párhuzamos egyenesek */}
      <line x1={32} y1={p1y} x2={346} y2={p1y} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={32} y1={p2y} x2={346} y2={p2y} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />
      {/* Párhuzamossági nyíljelek */}
      <path d="M 76 61 L 86 66 L 76 71" fill="none" stroke={TEAL} strokeWidth={2} />
      <path d="M 76 143 L 86 148 L 76 153" fill="none" stroke={TEAL} strokeWidth={2} />

      {/* Szelő egyenes m */}
      <line x1={276} y1={10} x2={134} y2={204} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />

      <text x={354} y={71} fontSize={14} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={354} y={153} fontSize={14} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>
      <text x={282} y={24} fontSize={14} fontWeight={700} fontStyle="italic" fill={INDIGO}>m</text>
      <text x={44} y={54} fontSize={12.5} fontWeight={700} fill={TEAL}>e ∥ f</text>

      {/* Feliratok */}
      <text x={270} y={58} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>α₁</text>
      <text x={198} y={84} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>α₂</text>
      <text x={252} y={96} fontSize={14} fontWeight={700} fill={DARK_ROSE}>β₁</text>

      <text x={210} y={140} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>α₃</text>
      <text x={136} y={166} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>α₄</text>
      <text x={144} y={134} fontSize={14} fontWeight={700} fill={DARK_ROSE}>β₂</text>

      {/* Dobozos összefoglaló jobb oldalon */}
      <rect x={368} y={32} width={104} height={146} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={378} y={54} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>Egyállásúak:</text>
      <text x={378} y={71} fontSize={12} fill={SLATE}>α₁ = α₃</text>
      <text x={378} y={96} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>Váltószögek:</text>
      <text x={378} y={113} fontSize={12} fill={SLATE}>α₂ = α₃</text>
      <text x={378} y={138} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>Társszögek:</text>
      <text x={378} y={155} fontSize={12} fill={SLATE}>α₃ + β₁ = 180°</text>
      <text x={378} y={170} fontSize={12} fill={SLATE}>α₂ + β₂ = 180°</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Merőleges szárú szögek (MAGYAR derékszögekkel!)
// ─────────────────────────────────────────────────────────────

export function PerpendicularArmsFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // Szög 1 csúcsa O1=(80, 146), szárak: vízszintes jobbra (1,0) és 38° felfelé (cos38, -sin38) = (0.788, -0.616)
  // Szög 2 csúcsa O2=(256, 134):
  //   a2 merőleges a1-re -> függőleges felfelé (0, -1), metszéspont a1-gyel: M1=(256, 146)
  //   b2 merőleges b1-re -> irány (-sin38, -cos38) = (-0.616, -0.788) felfelé-balra,
  //     metszéspont b1-gyel: O1 + t*(0.788, -0.616) és O2 + s*(-0.616, -0.788)
  //     Számoljuk pontosan: O1=(80,146), O2=(256,134), d = O2 - O1 = (176, -12).
  //     Vetület u=(0.788, -0.616)-ra: t = 176*0.788 + (-12)*(-0.616) = 138.69 + 7.39 = 146.08
  //     M2 = (80 + 146.08*0.788, 146 - 146.08*0.616) = (195.1, 56.0)
  const o1x = 76;
  const o1y = 146;
  const ux = 0.788;
  const uy = -0.616;
  const o2x = 264;
  const o2y = 132;
  const dx = o2x - o1x;
  const dy = o2y - o1y;
  const t = dx * ux + dy * uy;
  const m2x = o1x + t * ux;
  const m2y = o1y + t * uy;

  return (
    <svg
      viewBox="0 0 480 198"
      role="img"
      aria-label="Merőleges szárú szögek: egyenlő hegyesszögek vagy kiegészítő szögek, magyar derékszög-jelöléssel"
      style={{ maxWidth }}
    >
      {/* Szögek */}
      {angleSector(o1x, o1y, 34, -38, 0, PURPLE, LILAC, 0, 1)}
      {angleSector(o2x, o2y, 30, -128, -90, PURPLE, LILAC, 0, 1)}
      {angleSector(o2x, o2y, 24, -90, 52, ROSE, ROSE_BG, 0, 1)}

      {/* Magyar derékszög a két merőleges szár metszéspontjában */}
      {hungarianRightAngle(o2x, o1y, -1, 0, 0, -1, 15, TEAL, TEAL_BG)}
      {hungarianRightAngle(m2x, m2y, -ux, -uy, o2x - m2x, o2y - m2y, 15, TEAL, TEAL_BG)}

      {/* Első szög szárai */}
      <line x1={o1x} y1={o1y} x2={318} y2={o1y} stroke={SLATE} strokeWidth={2.3} strokeLinecap="round" />
      <line x1={o1x} y1={o1y} x2={o1x + 220 * ux} y2={o1y + 220 * uy} stroke={SLATE} strokeWidth={2.3} strokeLinecap="round" />

      {/* Második szög szárai (és meghosszabbítása a kiegészítő szöghez) */}
      <line x1={o2x} y1={164} x2={o2x} y2={26} stroke={INDIGO} strokeWidth={2.3} strokeLinecap="round" />
      <line
        x1={m2x - 24 * (o2x - m2x) / Math.hypot(o2x - m2x, o2y - m2y)}
        y1={m2y - 24 * (o2y - m2y) / Math.hypot(o2x - m2x, o2y - m2y)}
        x2={o2x + 42 * (o2x - m2x) / Math.hypot(o2x - m2x, o2y - m2y)}
        y2={o2y + 42 * (o2y - m2y) / Math.hypot(o2x - m2x, o2y - m2y)}
        stroke={INDIGO}
        strokeWidth={2.3}
        strokeLinecap="round"
      />

      <circle cx={o1x} cy={o1y} r={3.5} fill={PURPLE} />
      <circle cx={o2x} cy={o2y} r={3.5} fill={INDIGO} />

      {/* Feliratok */}
      <text x={122} y={136} fontSize={15} fontWeight={700} fill={DARK_PURPLE}>α</text>
      <text x={248} y={96} fontSize={15} fontWeight={700} fill={DARK_PURPLE}>β</text>
      <text x={296} y={120} fontSize={15} fontWeight={700} fill={DARK_ROSE}>γ</text>
      <text x={296} y={162} fontSize={12.5} fontStyle="italic" fill={SLATE}>a₁</text>
      <text x={246} y={24} fontSize={12.5} fontStyle="italic" fill={INDIGO}>a₂ ⊥ a₁</text>
      <text x={120} y={92} fontSize={12.5} fontStyle="italic" fill={SLATE}>b₁</text>
      <text x={156} y={40} fontSize={12.5} fontStyle="italic" fill={INDIGO}>b₂ ⊥ b₁</text>

      {/* Magyarázó doboz */}
      <rect x={340} y={36} width={132} height={116} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={350} y={58} fontSize={12} fontWeight={700} fill={SLATE}>Merőleges szárúak:</text>
      <text x={350} y={82} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>β = α</text>
      <text x={350} y={98} fontSize={11} fill={MUTED}>(mindkettő hegyes)</text>
      <text x={350} y={124} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>α + γ = 180°</text>
      <text x={350} y={140} fontSize={11} fill={MUTED}>(egyik hegyes, más. tompa)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Pont és egyenes távolsága (merőleges talppont)
// ─────────────────────────────────────────────────────────────

export function PointLineDistanceFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const px = 200;
  const py = 36;
  const ly = 144;
  return (
    <svg
      viewBox="0 0 440 184"
      role="img"
      aria-label="Pont és egyenes távolsága: a merőleges szakasz a legrövidebb a pont és az egyenes pontjai között"
      style={{ maxWidth }}
    >
      {/* Magyar derékszög a T talppontnál */}
      {hungarianRightAngle(px, ly, 0, -1, 1, 0, 16, PURPLE, LILAC)}

      {/* Ferde szakaszok */}
      <line x1={px} y1={py} x2={98} y2={ly} stroke={MUTED} strokeWidth={1.7} strokeDasharray="5 4" />
      <line x1={px} y1={py} x2={326} y2={ly} stroke={MUTED} strokeWidth={1.7} strokeDasharray="5 4" />

      {/* Merőleges távolságszakasz */}
      <line x1={px} y1={py} x2={px} y2={ly} stroke={PURPLE} strokeWidth={2.8} />

      {/* Egyenes e */}
      <line x1={32} y1={ly} x2={398} y2={ly} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />

      {/* Pontok */}
      <circle cx={px} cy={py} r={4.5} fill={PURPLE} />
      <circle cx={px} cy={ly} r={4} fill={PURPLE} />
      <circle cx={98} cy={ly} r={3.5} fill={MUTED} />
      <circle cx={326} cy={ly} r={3.5} fill={MUTED} />

      {/* Feliratok */}
      <text x={px + 10} y={py + 4} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>P</text>
      <text x={px} y={ly + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>T</text>
      <text x={98} y={ly + 20} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={MUTED}>Q</text>
      <text x={326} y={ly + 20} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={MUTED}>R</text>
      <text x={406} y={ly + 5} fontSize={14} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>

      <text x={px - 10} y={95} textAnchor="end" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>d(P, e)</text>
      <text x={294} y={84} fontSize={12.5} fontWeight={600} fill={MUTED}>PT &lt; PQ, PT &lt; PR</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Szakaszfelező merőleges mint ponthalmaz
// ─────────────────────────────────────────────────────────────

export function PerpendicularBisectorFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const ax = 90;
  const bx = 330;
  const y = 136;
  const fx = (ax + bx) / 2;
  const px = fx;
  const py = 46;
  return (
    <svg
      viewBox="0 0 440 194"
      role="img"
      aria-label="Szakaszfelező merőleges mint az A és B ponttól egyenlő távolságra lévő pontok halmaza"
      style={{ maxWidth }}
    >
      {/* Magyar derékszög F-nél */}
      {hungarianRightAngle(fx, y, 0, -1, 1, 0, 16, PURPLE, LILAC)}

      {/* Szakaszfelező merőleges f */}
      <line x1={fx} y1={14} x2={fx} y2={180} stroke={PURPLE} strokeWidth={2.6} />

      {/* AB szakasz */}
      <line x1={ax} y1={y} x2={bx} y2={y} stroke={SLATE} strokeWidth={2.5} strokeLinecap="round" />

      {/* Egyenlőségjelek AF = FB */}
      <line x1={148} y1={y - 6} x2={154} y2={y + 6} stroke={TEAL} strokeWidth={2} />
      <line x1={268} y1={y - 6} x2={274} y2={y + 6} stroke={TEAL} strokeWidth={2} />

      {/* PA és PB egyenlő szakaszok */}
      <line x1={px} y1={py} x2={ax} y2={y} stroke={INDIGO} strokeWidth={1.9} strokeDasharray="5 4" />
      <line x1={px} y1={py} x2={bx} y2={y} stroke={INDIGO} strokeWidth={1.9} strokeDasharray="5 4" />

      {/* Pontok */}
      <circle cx={ax} cy={y} r={4.2} fill={SLATE} />
      <circle cx={bx} cy={y} r={4.2} fill={SLATE} />
      <circle cx={fx} cy={y} r={3.8} fill={PURPLE} />
      <circle cx={px} cy={py} r={4.5} fill={INDIGO} />

      {/* Feliratok */}
      <text x={ax - 12} y={y + 18} fontSize={14} fontWeight={700} fill={SLATE}>A</text>
      <text x={bx + 6} y={y + 18} fontSize={14} fontWeight={700} fill={SLATE}>B</text>
      <text x={fx - 14} y={y + 18} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>F</text>
      <text x={px + 10} y={py + 4} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>P</text>
      <text x={fx + 8} y={24} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={DARK_PURPLE}>f</text>

      <text x={132} y={82} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>PA</text>
      <text x={274} y={82} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>PB</text>
      <text x={338} y={54} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>PA = PB</text>
      <text x={338} y={72} fontSize={11.5} fill={MUTED}>AF = FB, f ⊥ AB</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Szögfelező mint ponthalmaz
// ─────────────────────────────────────────────────────────────

export function AngleBisectorFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  // Csúcs O=(56, 100), szárak: -28° és +28° (szögfelező vízszintes jobbra: 0°)
  const ox = 56;
  const oy = 100;
  const rad = (28 * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  // Pont P a szögfelezőn: (256, 100), OP = 200
  const px = 256;
  const py = 100;
  const op = px - ox;
  // Merőleges talppontok a felső (-28°) és alsó (+28°) száron: OT = OP * cos(28°)
  const ot = op * c;
  const t1x = ox + ot * c;
  const t1y = oy - ot * s;
  const t2x = ox + ot * c;
  const t2y = oy + ot * s;

  return (
    <svg
      viewBox="0 0 460 202"
      role="img"
      aria-label="Szögfelező mint ponthalmaz: minden pontja egyenlő távolságra van a szög két szárától"
      style={{ maxWidth }}
    >
      {/* Fél-szögívek */}
      {angleSector(ox, oy, 38, -28, 0, PURPLE, LILAC, 0, 1)}
      {angleSector(ox, oy, 32, 0, 28, PURPLE, LILAC, 0, 1)}

      {/* Magyar derékszögek T₁ és T₂ talppontoknál */}
      {hungarianRightAngle(t1x, t1y, -c, s, px - t1x, py - t1y, 14, TEAL, TEAL_BG)}
      {hungarianRightAngle(t2x, t2y, -c, -s, px - t2x, py - t2y, 14, TEAL, TEAL_BG)}

      {/* Szög szárai */}
      <line x1={ox} y1={oy} x2={ox + 300 * c} y2={oy - 300 * s} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={ox} y1={oy} x2={ox + 300 * c} y2={oy + 300 * s} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />

      {/* Szögfelező f */}
      <line x1={ox} y1={oy} x2={346} y2={oy} stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />

      {/* Merőleges távolságszakaszok */}
      <line x1={px} y1={py} x2={t1x} y2={t1y} stroke={TEAL} strokeWidth={2.1} strokeDasharray="5 3" />
      <line x1={px} y1={py} x2={t2x} y2={t2y} stroke={TEAL} strokeWidth={2.1} strokeDasharray="5 3" />

      {/* Pontok */}
      <circle cx={ox} cy={oy} r={3.8} fill={SLATE} />
      <circle cx={px} cy={py} r={4.5} fill={PURPLE} />
      <circle cx={t1x} cy={t1y} r={3.6} fill={TEAL} />
      <circle cx={t2x} cy={t2y} r={3.6} fill={TEAL} />

      {/* Feliratok */}
      <text x={ox - 16} y={oy + 5} fontSize={14} fontWeight={700} fill={SLATE}>O</text>
      <text x={px + 10} y={py - 6} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>P</text>
      <text x={t1x - 4} y={t1y - 10} fontSize={13} fontWeight={700} fill={DARK_TEAL}>T₁</text>
      <text x={t2x - 4} y={t2y + 20} fontSize={13} fontWeight={700} fill={DARK_TEAL}>T₂</text>
      <text x={352} y={oy + 5} fontSize={14} fontWeight={700} fontStyle="italic" fill={DARK_PURPLE}>f</text>
      <text x={112} y={89} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>α/2</text>
      <text x={112} y={118} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>α/2</text>

      <rect x={352} y={136} width={100} height={46} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={402} y={156} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>PT₁ = PT₂</text>
      <text x={402} y={173} textAnchor="middle" fontSize={11} fill={MUTED}>d(P, a) = d(P, b)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Összetett ponthalmaz-metszet (f ∩ párhuzamos egyenespár)
// ─────────────────────────────────────────────────────────────

export function CompoundLocusFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // Egyenes e: vízszintes y = 112. Párhuzamos egyenespár p1: y = 58, p2: y = 166 (d = 54 px).
  // A=(120, 146), B=(240, 86) -> felezőpont F=(180, 116), AB irány (120, -60) = (2, -1)
  // Szakaszfelező merőleges f iránya: (1, 2) -> egyenlete: x = 180 + t, y = 116 + 2t
  // Metszéspont p1-gyel (y = 58): 2t = -58 => t = -29 => P1 = (151, 58)
  // Metszéspont p2-vel (y = 166): 2t = 50 => t = 25 => P2 = (205, 166)
  const ax = 120;
  const ay = 146;
  const bx = 240;
  const by = 86;
  const fx = 180;
  const fy = 116;
  const p1x = 151;
  const p1y = 58;
  const p2x = 205;
  const p2y = 166;
  const ey = 112;

  return (
    <svg
      viewBox="0 0 480 218"
      role="img"
      aria-label="Összetett ponthalmaz: az A és B ponttól egyenlő távolságra és az e egyenestől d távolságra lévő pontok"
      style={{ maxWidth }}
    >
      {/* Magyar derékszög az e-re bocsátott d távolságnál és az AB szakaszfelezőjénél */}
      {hungarianRightAngle(64, ey, 1, 0, 0, -1, 13, TEAL, TEAL_BG)}
      {hungarianRightAngle(fx, fy, bx - ax, by - ay, 1, 2, 13, PURPLE, LILAC)}

      {/* Egyenes e és párhuzamos egyenespár p1, p2 */}
      <line x1={26} y1={ey} x2={344} y2={ey} stroke={SLATE} strokeWidth={2.2} />
      <line x1={26} y1={p1y} x2={344} y2={p1y} stroke={TEAL} strokeWidth={2.1} strokeDasharray="7 4" />
      <line x1={26} y1={p2y} x2={344} y2={p2y} stroke={TEAL} strokeWidth={2.1} strokeDasharray="7 4" />

      {/* d távolság jelölése */}
      <line x1={64} y1={p1y} x2={64} y2={p2y} stroke={TEAL} strokeWidth={1.6} />
      <text x={50} y={89} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>d</text>
      <text x={50} y={145} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>d</text>

      {/* AB szakasz és szakaszfelező merőlegese f */}
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={SLATE} strokeWidth={2.1} />
      <line x1={134} y1={24} x2={224} y2={204} stroke={PURPLE} strokeWidth={2.4} />

      {/* Pontok */}
      <circle cx={ax} cy={ay} r={4} fill={SLATE} />
      <circle cx={bx} cy={by} r={4} fill={SLATE} />
      <circle cx={fx} cy={fy} r={3.2} fill={PURPLE} />
      <circle cx={p1x} cy={p1y} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <circle cx={p2x} cy={p2y} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />

      {/* Feliratok */}
      <text x={ax - 14} y={ay + 6} fontSize={13.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={bx + 8} y={by + 4} fontSize={13.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={350} y={ey + 4} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={350} y={p1y + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={DARK_TEAL}>p₁</text>
      <text x={350} y={p2y + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={DARK_TEAL}>p₂</text>
      <text x={144} y={24} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={DARK_PURPLE}>f</text>
      <text x={p1x + 10} y={p1y - 8} fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>P₁</text>
      <text x={p2x + 10} y={p2y + 18} fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>P₂</text>

      {/* Jelmagyarázat */}
      <rect x={374} y={36} width={98} height={144} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={384} y={56} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>1. feltétel:</text>
      <text x={384} y={72} fontSize={11.5} fill={SLATE}>PA = PB → f</text>
      <text x={384} y={98} fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>2. feltétel:</text>
      <text x={384} y={114} fontSize={11.5} fill={SLATE}>d(P,e)=d → p₁,p₂</text>
      <text x={384} y={142} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>Metszet:</text>
      <text x={384} y={158} fontSize={12} fontWeight={700} fill={DARK_ROSE}>P₁ és P₂</text>
    </svg>
  );
}
