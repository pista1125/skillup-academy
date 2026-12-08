/** 7.1 Egyenes és fordított arányosság, arányos osztás – egyedi SVG-ábrák (0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

// ─────────────────────────────────────────────────────────────
// 1. Egyenes arányosság grafikonja (origón átmenő egyenes, y/x = c)
// ─────────────────────────────────────────────────────────────

export function DirectProportionGraph() {
  // Koordinátarendszer: origó (64, 186), x-egység = 46px, y-egység = 22px
  const ox = 64;
  const oy = 186;
  const sx = 46;
  const sy = 22;
  const pts = [
    { x: 1, y: 2 },
    { x: 2, y: 4 },
    { x: 3, y: 6 },
  ];

  return (
    <svg
      viewBox="0 0 540 232"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Egyenes arányosság grafikonja: origón átmenő egyenes y = 2x, ahol y/x = 2 állandó"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Egyenes arányosság: y = c · x (origón átmenő egyenes)
      </text>

      {/* Rácsvonalak */}
      {[1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={ox + xi * sx} y1={42} x2={ox + xi * sx} y2={oy} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4, 5, 6].map((yi) => (
        <line key={`gy-${yi}`} x1={ox} y1={oy - yi * sy} x2={ox + 4.3 * sx} y2={oy - yi * sy} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={ox - 16} y1={oy} x2={ox + 4.5 * sx} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox + 4.5 * sx + 6},${oy} ${ox + 4.5 * sx - 3},${oy - 4} ${ox + 4.5 * sx - 3},${oy + 4}`} fill={SLATE} />
      <text x={ox + 4.5 * sx + 10} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={oy + 14} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skálajelölések */}
      <text x={ox - 10} y={oy + 14} fontSize={10.5} fill={MUTED}>
        0
      </text>
      {[1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={ox + xi * sx} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {xi}
        </text>
      ))}
      {[2, 4, 6].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 10} y={oy - yi * sy + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {yi}
        </text>
      ))}

      {/* Egyenes: y = 2x */}
      <line x1={ox} y1={oy} x2={ox + 3.4 * sx} y2={oy - 6.8 * sy} stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />

      {/* Origó kiemelése */}
      <circle cx={ox} cy={oy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={ox + 10} y={oy - 8} fontSize={10} fontWeight={700} fill={ROSE}>
        Origó (0; 0)
      </text>

      {/* Pontok és szaggatott vetületek */}
      {pts.map((p) => {
        const px = ox + p.x * sx;
        const py = oy - p.y * sy;
        return (
          <g key={`pt-${p.x}`}>
            <line x1={px} y1={oy} x2={px} y2={py} stroke={INDIGO} strokeWidth={1} strokeDasharray="3,3" opacity={0.65} />
            <line x1={ox} y1={py} x2={px} y2={py} stroke={INDIGO} strokeWidth={1} strokeDasharray="3,3" opacity={0.65} />
            <circle cx={px} cy={py} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.5} />
            <text x={px - 6} y={py - 9} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
              ({p.x}; {p.y})
            </text>
          </g>
        );
      })}

      {/* Jobb oldali összefoglaló doboz */}
      <g transform="translate(306, 44)">
        <rect x={0} y={0} width={218} height={154} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={109} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
          Állandó a hányados!
        </text>
        <rect x={16} y={32} width={186} height={30} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
        <text x={109} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          y / x = c = 2 (állandó)
        </text>

        {/* Mini táblázat */}
        <line x1={16} y1={76} x2={202} y2={76} stroke={GRID} strokeWidth={1.2} />
        <line x1={16} y1={98} x2={202} y2={98} stroke={GRID} strokeWidth={1.2} />
        <line x1={16} y1={120} x2={202} y2={120} stroke={GRID} strokeWidth={1.2} />
        <text x={32} y={91} fontSize={11} fontWeight={700} fill={SLATE}>
          x
        </text>
        <text x={78} y={91} textAnchor="middle" fontSize={11} fill={SLATE}>
          1
        </text>
        <text x={122} y={91} textAnchor="middle" fontSize={11} fill={SLATE}>
          2
        </text>
        <text x={168} y={91} textAnchor="middle" fontSize={11} fill={SLATE}>
          3
        </text>

        <text x={32} y={113} fontSize={11} fontWeight={700} fill={INDIGO}>
          y
        </text>
        <text x={78} y={113} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
          2
        </text>
        <text x={122} y={113} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
          4
        </text>
        <text x={168} y={113} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
          6
        </text>

        <text x={109} y={140} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TEAL}>
          Ha x kétszerese → y is kétszerese
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Fordított arányosság grafikonja (hiperbola, x · y = c)
// ─────────────────────────────────────────────────────────────

export function InverseProportionGraph() {
  // Origó (58, 192), x: 0..7 (30px/egys), y: 0..7 (20px/egys), görbe: y = 12/x
  const ox = 58;
  const oy = 192;
  const sx = 30;
  const sy = 20;

  // Sima hiperbola pontok x = 1.75 .. 6.8
  const curvePts: string[] = [];
  for (let i = 0; i <= 36; i++) {
    const xVal = 1.75 + (i / 36) * 5.05;
    const yVal = 12 / xVal;
    const px = (ox + xVal * sx).toFixed(1);
    const py = (oy - yVal * sy).toFixed(1);
    curvePts.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
  }
  const pathD = curvePts.join(' ');

  const marked = [
    { x: 2, y: 6 },
    { x: 3, y: 4 },
    { x: 4, y: 3 },
    { x: 6, y: 2 },
  ];

  return (
    <svg
      viewBox="0 0 540 232"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Fordított arányosság grafikonja: hiperbola y = 12/x, ahol x és y szorzata állandóan 12"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Fordított arányosság: y = c / x (hiperbola-ág az I. síknegyedben)
      </text>

      {/* Rács */}
      {[1, 2, 3, 4, 5, 6].map((xi) => (
        <line key={`igx-${xi}`} x1={ox + xi * sx} y1={44} x2={ox + xi * sx} y2={oy} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4, 5, 6].map((yi) => (
        <line key={`igy-${yi}`} x1={ox} y1={oy - yi * sy} x2={ox + 6.9 * sx} y2={oy - yi * sy} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={ox - 12} y1={oy} x2={ox + 7.1 * sx} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox + 7.1 * sx + 6},${oy} ${ox + 7.1 * sx - 3},${oy - 4} ${ox + 7.1 * sx - 3},${oy + 4}`} fill={SLATE} />
      <text x={ox + 7.1 * sx + 10} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={oy + 12} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[2, 4, 6].map((xi) => (
        <text key={`itx-${xi}`} x={ox + xi * sx} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {xi}
        </text>
      ))}
      {[2, 4, 6].map((yi) => (
        <text key={`ity-${yi}`} x={ox - 10} y={oy - yi * sy + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {yi}
        </text>
      ))}

      {/* Állandó területű téglalap szemléltetése (3 × 4 = 12) */}
      <rect
        x={ox}
        y={oy - 4 * sy}
        width={3 * sx}
        height={4 * sy}
        fill={LILAC}
        opacity={0.45}
        stroke={PURPLE}
        strokeWidth={1.2}
        strokeDasharray="4,3"
      />
      <text x={ox + 1.5 * sx} y={oy - 1.8 * sy} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Terület = 3 · 4 = 12
      </text>

      {/* Hiperbola görbe */}
      <path d={pathD} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Pontok */}
      {marked.map((p) => {
        const px = ox + p.x * sx;
        const py = oy - p.y * sy;
        return (
          <g key={`ip-${p.x}`}>
            <circle cx={px} cy={py} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
            <text x={px + 7} y={py - 6} fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
              ({p.x}; {p.y})
            </text>
          </g>
        );
      })}

      {/* Jobb oldali összefoglaló kártya */}
      <g transform="translate(306, 44)">
        <rect x={0} y={0} width={218} height={156} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={109} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
          Állandó a szorzat!
        </text>
        <rect x={16} y={32} width={186} height={30} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
        <text x={109} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          x · y = c = 12 (állandó)
        </text>
        <text x={109} y={84} textAnchor="middle" fontSize={10.5} fill={SLATE}>
          2 · 6 = 3 · 4 = 4 · 3 = 6 · 2 = 12
        </text>
        <text x={109} y={108} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
          Sosem metszi a tengelyeket!
        </text>
        <text x={109} y={125} textAnchor="middle" fontSize={10} fill={MUTED}>
          (x ≠ 0 és y ≠ 0, ha c ≠ 0)
        </text>
        <text x={109} y={145} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TEAL}>
          Ha x kétszerese → y a fele
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Egyenes vs Fordított vs Nem arányos (alapdíjas taxi) kártyák
// ─────────────────────────────────────────────────────────────

export function ProportionComparisonCards() {
  return (
    <svg
      viewBox="0 0 540 226"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Három összefüggés összehasonlítása: egyenes arányosság, fordított arányosság, és alapdíjas taxi amely nem arányos"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Egyenes, fordított vagy egyik sem? Nézd a képletet és a grafikont!
      </text>

      {/* 1. kártya: Egyenes */}
      <g transform="translate(12, 34)">
        <rect x={0} y={0} width={164} height={180} rx={12} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.6} />
        <rect x={0} y={0} width={164} height={28} rx={12} fill={INDIGO_BG} />
        <rect x={0} y={16} width={164} height={12} fill={INDIGO_BG} />
        <text x={82} y={19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          Egyenes arányosság
        </text>
        {/* Mini grafikon */}
        <line x1={26} y1={104} x2={138} y2={104} stroke={SLATE} strokeWidth={1.4} />
        <line x1={26} y1={104} x2={26} y2={42} stroke={SLATE} strokeWidth={1.4} />
        <line x1={26} y1={104} x2={126} y2={48} stroke={INDIGO} strokeWidth={2.5} />
        <circle cx={26} cy={104} r={3.5} fill={INDIGO} />
        <text x={82} y={125} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          y = c · x (y / x = c)
        </text>
        <text x={82} y={144} textAnchor="middle" fontSize={10} fill={SLATE}>
          Pl.: alma ára (Ft/kg)
        </text>
        <text x={82} y={160} textAnchor="middle" fontSize={10} fontWeight={600} fill={TEAL}>
          Átmegy a (0; 0) ponton!
        </text>
      </g>

      {/* 2. kártya: Fordított */}
      <g transform="translate(188, 34)">
        <rect x={0} y={0} width={164} height={180} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.6} />
        <rect x={0} y={0} width={164} height={28} rx={12} fill={LILAC} />
        <rect x={0} y={16} width={164} height={12} fill={LILAC} />
        <text x={82} y={19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
          Fordított arányosság
        </text>
        {/* Mini hiperbola */}
        <line x1={26} y1={104} x2={138} y2={104} stroke={SLATE} strokeWidth={1.4} />
        <line x1={26} y1={104} x2={26} y2={42} stroke={SLATE} strokeWidth={1.4} />
        <path d="M 38 46 Q 48 88 130 96" fill="none" stroke={PURPLE} strokeWidth={2.5} />
        <text x={82} y={125} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
          y = c / x (x · y = c)
        </text>
        <text x={82} y={144} textAnchor="middle" fontSize={10} fill={SLATE}>
          Pl.: sebesség és menetidő
        </text>
        <text x={82} y={160} textAnchor="middle" fontSize={10} fontWeight={600} fill={TEAL}>
          Szorzatuk állandó!
        </text>
      </g>

      {/* 3. kártya: Nem arányos (alapdíjas taxi) */}
      <g transform="translate(364, 34)">
        <rect x={0} y={0} width={164} height={180} rx={12} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} />
        <rect x={0} y={0} width={164} height={28} rx={12} fill={ROSE_BG} />
        <rect x={0} y={16} width={164} height={12} fill={ROSE_BG} />
        <text x={82} y={19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
          NEM arányos!
        </text>
        {/* Mini grafikon nem origóból */}
        <line x1={26} y1={104} x2={138} y2={104} stroke={SLATE} strokeWidth={1.4} />
        <line x1={26} y1={104} x2={26} y2={42} stroke={SLATE} strokeWidth={1.4} />
        <line x1={26} y1={82} x2={128} y2={46} stroke={ROSE} strokeWidth={2.5} />
        <circle cx={26} cy={82} r={3.5} fill={ROSE} />
        <text x={46} y={96} fontSize={9.5} fontWeight={700} fill={ROSE}>
          alapdíj
        </text>
        <text x={82} y={125} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
          y = 1100 + 440 · x
        </text>
        <text x={82} y={144} textAnchor="middle" fontSize={10} fill={SLATE}>
          Pl.: alapdíjas taxidíj
        </text>
        <text x={82} y={160} textAnchor="middle" fontSize={10} fontWeight={600} fill={ROSE}>
          Nem megy át az origón!
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Arányos osztás sávdiagramja (2 : 3 : 5 → 10 egyenlő rész)
// ─────────────────────────────────────────────────────────────

export function ProportionalDivisionBar() {
  const startX = 40;
  const barY = 74;
  const unitW = 46; // 10 egység = 460px
  const barH = 44;

  return (
    <svg
      viewBox="0 0 540 210"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Arányos osztás sávdiagramja: 60 000 Ft felosztása 2 : 3 : 5 arányban, összesen 10 egyenlő részre"
    >
      <text x={270} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Arányos osztás: 60 000 Ft felosztása 2 : 3 : 5 arányban
      </text>

      {/* Felső összeg zárójel */}
      <path d="M 40 58 L 40 50 L 500 50 L 500 58" fill="none" stroke={SLATE} strokeWidth={1.6} />
      <text x={270} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Összesen: 2 + 3 + 5 = 10 egyenlő rész = 60 000 Ft (1 rész = 6 000 Ft)
      </text>

      {/* 2 rész (Indigo) */}
      <rect x={startX} y={barY} width={2 * unitW} height={barH} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      {/* 3 rész (Purple) */}
      <rect x={startX + 2 * unitW} y={barY} width={3 * unitW} height={barH} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      {/* 5 rész (Teal) */}
      <rect x={startX + 5 * unitW} y={barY} width={5 * unitW} height={barH} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />

      {/* Egységhatárok (szaggatott) */}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <line
          key={`div-${i}`}
          x1={startX + i * unitW}
          y1={barY}
          x2={startX + i * unitW}
          y2={barY + barH}
          stroke={i === 2 || i === 5 ? SLATE : MUTED}
          strokeWidth={i === 2 || i === 5 ? 1.8 : 1}
          strokeDasharray={i === 2 || i === 5 ? undefined : '3,3'}
        />
      ))}

      {/* Egységfeliratok */}
      {Array.from({ length: 10 }, (_, i) => (
        <text
          key={`u-${i}`}
          x={startX + i * unitW + unitW / 2}
          y={barY + 26}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={700}
          fill={i < 2 ? DARK_INDIGO : i < 5 ? DARK_PURPLE : TEAL}
        >
          1r
        </text>
      ))}

      {/* Alsó kártyák a 3 részhez */}
      <g transform="translate(40, 134)">
        <rect x={0} y={0} width={90} height={56} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
        <text x={45} y={20} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
          2 rész
        </text>
        <text x={45} y={36} textAnchor="middle" fontSize={10} fill={SLATE}>
          2 · 6 000
        </text>
        <text x={45} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
          12 000 Ft
        </text>
      </g>

      <g transform="translate(136, 134)">
        <rect x={0} y={0} width={132} height={56} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
        <text x={66} y={20} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
          3 rész
        </text>
        <text x={66} y={36} textAnchor="middle" fontSize={10} fill={SLATE}>
          3 · 6 000
        </text>
        <text x={66} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
          18 000 Ft
        </text>
      </g>

      <g transform="translate(274, 134)">
        <rect x={0} y={0} width={226} height={56} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
        <text x={113} y={20} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
          5 rész
        </text>
        <text x={113} y={36} textAnchor="middle" fontSize={10} fill={SLATE}>
          5 · 6 000
        </text>
        <text x={113} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
          30 000 Ft
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Méretarány: 1 : M hosszúság vs 1 : M² terület
// ─────────────────────────────────────────────────────────────

export function MapScaleLengthVsArea() {
  return (
    <svg
      viewBox="0 0 540 226"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Méretarány 1 : 100 összehasonlítása: a hosszúság 100-szoros, a terület 100 a négyzeten vagyis 10 000-szeres"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Méretarány 1 : M — a hosszúság M-szeres, a terület M²-szeres!
      </text>

      {/* Bal oldal: Alaprajz (1 : 100) */}
      <g transform="translate(18, 38)">
        <rect x={0} y={0} width={174} height={172} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={87} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          Alaprajz (1 : 100)
        </text>
        <rect x={44} y={54} width={86} height={64} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
        {/* Magyar derékszög-jelölés a bal alsó sarokban (negyedkörív + pont) */}
        <path d="M 44 104 A 14 14 0 0 1 58 118" fill="none" stroke={DARK_INDIGO} strokeWidth={1.3} />
        <circle cx={49.5} cy={112.5} r={1.6} fill={DARK_INDIGO} />

        <text x={87} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
          4 cm
        </text>
        <text x={32} y={90} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
          3 cm
        </text>
        <text x={87} y={90} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          12 cm²
        </text>
        <text x={87} y={148} textAnchor="middle" fontSize={10} fill={MUTED}>
          Térképi / rajzi méret
        </text>
      </g>

      {/* Középső átváltó nyilak */}
      <g transform="translate(200, 62)">
        <rect x={0} y={0} width={140} height={48} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
        <text x={70} y={19} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
          Hosszúság: · M
        </text>
        <text x={70} y={37} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
          · 100 → 1 cm = 1 m
        </text>

        <rect x={0} y={66} width={140} height={54} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
        <text x={70} y={86} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
          Terület: · M²
        </text>
        <text x={70} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          · 100² = · 10 000
        </text>
      </g>

      {/* Jobb oldal: Valóság */}
      <g transform="translate(348, 38)">
        <rect x={0} y={0} width={174} height={172} rx={12} fill="#f8fafc" stroke={TEAL} strokeWidth={1.5} />
        <text x={87} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
          Valóságos szoba
        </text>
        <rect x={30} y={46} width={114} height={82} fill={TEAL_BG} stroke={TEAL} strokeWidth={2} />
        {/* Magyar derékszög-jelölés */}
        <path d="M 30 112 A 16 16 0 0 1 46 128" fill="none" stroke={TEAL} strokeWidth={1.3} />
        <circle cx={36} cy={122} r={1.7} fill={TEAL} />

        <text x={87} y={40} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
          400 cm = 4 m
        </text>
        <text x={87} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
          12 m²
        </text>
        <text x={87} y={102} textAnchor="middle" fontSize={10} fill={SLATE}>
          = 120 000 cm²
        </text>
        <text x={87} y={150} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
          300 cm = 3 m széles
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Aránypár és keresztbeszorzás
// ─────────────────────────────────────────────────────────────

export function ProportionCrossMultiply() {
  return (
    <svg
      viewBox="0 0 540 210"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Aránypár és keresztbeszorzás: a : b = c : d esetén a · d = b · c"
    >
      <text x={270} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Aránypár és keresztbeszorzás: külső tagok szorzata = belső tagok szorzata
      </text>

      {/* Bal doboz: Aránypár ívekkel */}
      <g transform="translate(18, 40)">
        <rect x={0} y={0} width={242} height={152} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={121} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          Aránypár alakban
        </text>

        {/* Külső ív (a és d) */}
        <path d="M 52 72 Q 121 30 190 72" fill="none" stroke={INDIGO} strokeWidth={2} />
        <text x={121} y={46} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
          külső tagok: a · d
        </text>

        {/* Tagok */}
        <circle cx={52} cy={84} r={15} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
        <text x={52} y={89} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          a
        </text>
        <text x={76} y={89} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
          :
        </text>
        <circle cx={98} cy={84} r={15} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
        <text x={98} y={89} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          b
        </text>
        <text x={121} y={89} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
          =
        </text>
        <circle cx={144} cy={84} r={15} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
        <text x={144} y={89} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          c
        </text>
        <text x={167} y={89} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
          :
        </text>
        <circle cx={190} cy={84} r={15} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
        <text x={190} y={89} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          d
        </text>

        {/* Belső ív (b és c) */}
        <path d="M 98 100 Q 121 124 144 100" fill="none" stroke={PURPLE} strokeWidth={2} />
        <text x={121} y={134} textAnchor="middle" fontSize={10} fontWeight={700} fill={PURPLE}>
          belső tagok: b · c
        </text>
      </g>

      {/* Középső nyíl */}
      <g transform="translate(264, 102)">
        <text x={10} y={16} textAnchor="middle" fontSize={18} fontWeight={700} fill={TEAL}>
          ⇔
        </text>
      </g>

      {/* Jobb doboz: Tört alakban keresztbeszorzás */}
      <g transform="translate(288, 40)">
        <rect x={0} y={0} width={234} height={152} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={117} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
          Tört alakban (keresztbeszorzás)
        </text>

        {/* Törtek */}
        <text x={72} y={58} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
          a
        </text>
        <line x1={54} y1={66} x2={90} y2={66} stroke={SLATE} strokeWidth={1.8} />
        <text x={72} y={86} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
          b
        </text>

        <text x={117} y={71} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
          =
        </text>

        <text x={162} y={58} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
          c
        </text>
        <line x1={144} y1={66} x2={180} y2={66} stroke={SLATE} strokeWidth={1.8} />
        <text x={162} y={86} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
          d
        </text>

        {/* Kereszt nyilak */}
        <line x1={84} y1={56} x2={150} y2={82} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="3,2" />
        <line x1={84} y1={82} x2={150} y2={56} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="3,2" />

        {/* Eredmény sáv */}
        <rect x={28} y={106} width={178} height={32} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
        <text x={117} y={127} textAnchor="middle" fontSize={13} fontWeight={700} fill={TEAL}>
          a · d = b · c (b, d ≠ 0)
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Összetett arányosság (több gép / több nap / több darab)
// ─────────────────────────────────────────────────────────────

export function CompoundProportionFlow() {
  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Összetett arányosság lépései: 4 gép 6 nap alatt 1200 darabot gyárt, 1 gép 1 nap alatt 50 darabot, 6 gép 5 nap alatt 1500 darabot"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Összetett arányosság: egységre hozás (1 gép, 1 nap)
      </text>

      {/* 1. doboz: Kiindulás */}
      <g transform="translate(14, 42)">
        <rect x={0} y={0} width={152} height={116} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
        <text x={76} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          1. Adott állapot
        </text>
        <text x={76} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          4 gép
        </text>
        <text x={76} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          6 nap
        </text>
        <rect x={20} y={80} width={112} height={24} rx={6} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
        <text x={76} y={96} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          1200 darab
        </text>
      </g>

      {/* Nyíl 1 → 2 */}
      <g transform="translate(170, 82)">
        <line x1={0} y1={18} x2={22} y2={18} stroke={PURPLE} strokeWidth={2.2} />
        <polygon points="28,18 19,13 19,23" fill={PURPLE} />
        <text x={14} y={10} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={PURPLE}>
          : 4, : 6
        </text>
      </g>

      {/* 2. doboz: Egységre hozás */}
      <g transform="translate(202, 42)">
        <rect x={0} y={0} width={136} height={116} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
        <text x={68} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
          2. Egység (1; 1)
        </text>
        <text x={68} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          1 gép
        </text>
        <text x={68} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          1 nap
        </text>
        <rect x={16} y={80} width={104} height={24} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
        <text x={68} y={96} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          50 darab
        </text>
      </g>

      {/* Nyíl 2 → 3 */}
      <g transform="translate(342, 82)">
        <line x1={0} y1={18} x2={22} y2={18} stroke={TEAL} strokeWidth={2.2} />
        <polygon points="28,18 19,13 19,23" fill={TEAL} />
        <text x={14} y={10} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
          · 6, · 5
        </text>
      </g>

      {/* 3. doboz: Cél */}
      <g transform="translate(374, 42)">
        <rect x={0} y={0} width={152} height={116} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
        <text x={76} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
          3. Keresett állapot
        </text>
        <text x={76} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          6 gép
        </text>
        <text x={76} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          5 nap
        </text>
        <rect x={20} y={80} width={112} height={24} rx={6} fill="#ffffff" stroke={TEAL} strokeWidth={1.2} />
        <text x={76} y={96} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
          1500 darab
        </text>
      </g>

      {/* Alsó magyarázó sáv */}
      <rect x={34} y={172} width={472} height={32} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={270} y={192} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Képletben: darab / (gép · nap) = 1200 / (4 · 6) = 50 = állandó → 6 · 5 · 50 = 1500 db
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Fizikai modell: átlagsebesség harmonikus közepe vs súlyozott átlag
// ─────────────────────────────────────────────────────────────

export function HarmonicVsWeightedSpeed() {
  return (
    <svg
      viewBox="0 0 540 222"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Átlagsebesség összehasonlítása: azonos útszakaszokon harmonikus közép (48 km/h), azonos időtartamokon számtani közép (50 km/h)"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Átlagsebesség: miért NEM mindig 50 km/h a 40 és 60 km/h átlaga?
      </text>

      {/* Bal kártya: Azonos utak → harmonikus közép */}
      <g transform="translate(14, 36)">
        <rect x={0} y={0} width={250} height={174} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.6} />
        <text x={125} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
          Azonos útszakaszok (pl. 120 km + 120 km)
        </text>

        {/* Út sáv */}
        <rect x={18} y={36} width={107} height={26} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
        <text x={71} y={53} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
          120 km (40 km/h)
        </text>
        <rect x={125} y={36} width={107} height={26} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
        <text x={178} y={53} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
          120 km (60 km/h)
        </text>

        <text x={71} y={80} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
          t₁ = 3 óra
        </text>
        <text x={178} y={80} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
          t₂ = 2 óra
        </text>

        <text x={125} y={106} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          Több időt tölt lassabban!
        </text>
        <text x={125} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          v = 240 km / (3 + 2) óra = 48 km/h
        </text>
        <rect x={24} y={140} width={202} height={24} rx={6} fill={LILAC} />
        <text x={125} y={156} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
          Harmonikus közép: 2v₁v₂ / (v₁ + v₂)
        </text>
      </g>

      {/* Jobb kártya: Azonos idők → számtani közép */}
      <g transform="translate(276, 36)">
        <rect x={0} y={0} width={250} height={174} rx={12} fill="#f8fafc" stroke={TEAL} strokeWidth={1.6} />
        <text x={125} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
          Azonos időtartamok (pl. 2 óra + 2 óra)
        </text>

        {/* Idő sáv */}
        <rect x={18} y={36} width={107} height={26} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.3} />
        <text x={71} y={53} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
          2 óra (40 km/h)
        </text>
        <rect x={125} y={36} width={107} height={26} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.3} />
        <text x={178} y={53} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
          2 óra (60 km/h)
        </text>

        <text x={71} y={80} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
          s₁ = 80 km
        </text>
        <text x={178} y={80} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
          s₂ = 120 km
        </text>

        <text x={125} y={106} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          Egyenlő ideig halad mindkét tempóval
        </text>
        <text x={125} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          v = (80 + 120) km / 4 óra = 50 km/h
        </text>
        <rect x={24} y={140} width={202} height={24} rx={6} fill={TEAL_BG} />
        <text x={125} y={156} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
          Számtani közép: (v₁ + v₂) / 2
        </text>
      </g>
    </svg>
  );
}
