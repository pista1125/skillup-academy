/** 6.5 Négyzetgyökös és abszolútértékes egyenletek – altéma-specifikus SVG-ábrák (0 nyers ^ és _). */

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
// 1. Négyzetgyökös egyenlet 4 lépése (folyamatábra)
// ─────────────────────────────────────────────────────────────

export function RadicalEquationFourSteps() {
  const W = 560;
  const H = 190;

  const steps = [
    {
      num: '1.',
      title: 'Kikötés (É.T.)',
      sub1: 'Gyökjel alatt ≥ 0',
      sub2: 'Jobb oldal ≥ 0',
      fill: INDIGO_BG,
      stroke: INDIGO,
      text: DARK_INDIGO,
    },
    {
      num: '2.',
      title: 'Izolálás',
      sub1: 'Gyökös tag egy',
      sub2: 'oldalra rendezése',
      fill: LILAC,
      stroke: PURPLE,
      text: DARK_PURPLE,
    },
    {
      num: '3.',
      title: 'Négyzetre emelés',
      sub1: 'Mindkét oldal²',
      sub2: '(nem ekvivalens!)',
      fill: AMBER_BG,
      stroke: AMBER,
      text: '#92400e',
    },
    {
      num: '4.',
      title: 'ELLENŐRZÉS!',
      sub1: 'Visszahelyettesítés',
      sub2: 'az EREDETIBE',
      fill: ROSE_BG,
      stroke: ROSE,
      text: '#9f1239',
    },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A négyzetgyökös egyenlet megoldásának négy lépése: kikötés, izolálás, négyzetre emelés és kötelező ellenőrzés az eredeti egyenletbe"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={W / 2} y={32} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A négyzetgyökös egyenlet 4 kötelező lépése
      </text>

      {steps.map((s, i) => {
        const x = 22 + i * 134;
        const y = 48;
        const w = 116;
        const h = 92;
        return (
          <g key={s.num}>
            <rect x={x} y={y} width={w} height={h} rx={10} fill={s.fill} stroke={s.stroke} strokeWidth={1.8} />
            <circle cx={x + 18} cy={y + 18} r={11} fill={s.stroke} />
            <text x={x + 18} y={y + 22} textAnchor="middle" fontSize={11} fontWeight={800} fill="#ffffff">
              {s.num}
            </text>
            <text x={x + w / 2 + 6} y={y + 22} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={s.text}>
              {s.title}
            </text>
            <text x={x + w / 2} y={y + 54} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
              {s.sub1}
            </text>
            <text x={x + w / 2} y={y + 72} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={s.text}>
              {s.sub2}
            </text>
            {i < steps.length - 1 && (
              <g>
                <line x1={x + w + 2} y1={y + h / 2} x2={x + w + 13} y2={y + h / 2} stroke={MUTED} strokeWidth={2} />
                <polygon
                  points={`${x + w + 17},${y + h / 2} ${x + w + 10},${y + h / 2 - 4} ${x + w + 10},${y + h / 2 + 4}`}
                  fill={MUTED}
                />
              </g>
            )}
          </g>
        );
      })}

      <rect x={22} y={152} width={W - 44} height={22} rx={6} fill={TEAL_BG} />
      <text x={W / 2} y={167} textAnchor="middle" fontSize={10.8} fontWeight={700} fill="#115e59">
        Figyelem: a négyzetre emelés bővítheti a megoldáshalmazt → hamis gyökök kiszűrése csak ellenőrzéssel biztos!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Hamis gyök keletkezése (grafikus kép: √(x + 2) = x vs −√(x + 2))
// ─────────────────────────────────────────────────────────────

export function ExtraneousRootGraph() {
  const W = 540;
  const H = 260;

  // Koordináta-rendszer: x ∈ [-3, 4], y ∈ [-2.5, 3.2]
  const ox = 165;
  const oy = 148;
  const sx = 52;
  const sy = 38;
  const tx = (x: number) => ox + x * sx;
  const ty = (y: number) => oy - y * sy;

  // y = √(x + 2) görbe pontjai x = -2 .. 3.8
  const upperPts: string[] = [];
  const lowerPts: string[] = [];
  for (let i = 0; i <= 58; i++) {
    const x = -2 + i * 0.1;
    const y = Math.sqrt(Math.max(0, x + 2));
    upperPts.push(`${tx(x).toFixed(1)},${ty(y).toFixed(1)}`);
    lowerPts.push(`${tx(x).toFixed(1)},${ty(-y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Hamis gyök grafikus magyarázata: a √(x + 2) = x egyenletnek csak az x = 2 a valódi gyöke, míg az x = −1 az alsó, −√(x + 2) ággal való metszéspont"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Rács */}
      {[-2, -1, 1, 2, 3].map((gx) => (
        <line key={`gx-${gx}`} x1={tx(gx)} y1={24} x2={tx(gx)} y2={240} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3].map((gy) => (
        <line key={`gy-${gy}`} x1={32} y1={ty(gy)} x2={375} y2={ty(gy)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={32} y1={oy} x2={378} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="383,148 375,144 375,152" fill={SLATE} />
      <text x={383} y={163} textAnchor="end" fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={242} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="165,19 161,27 169,27" fill={SLATE} />
      <text x={ox + 10} y={29} fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Tengely-feliratok */}
      {[-2, -1, 1, 2, 3].map((n) => (
        <text key={`lx-${n}`} x={tx(n)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {n < 0 ? `−${Math.abs(n)}` : n}
        </text>
      ))}
      {[-2, -1, 1, 2].map((n) => (
        <text key={`ly-${n}`} x={ox - 9} y={ty(n) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {n < 0 ? `−${Math.abs(n)}` : n}
        </text>
      ))}

      {/* Alsó ág (szaggatott): y = −√(x + 2) */}
      <polyline
        points={lowerPts.join(' ')}
        fill="none"
        stroke={ROSE}
        strokeWidth={2.2}
        strokeDasharray="6 4"
      />

      {/* Felső ág (folytonos): y = √(x + 2) */}
      <polyline
        points={upperPts.join(' ')}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.8}
        strokeLinecap="round"
      />

      {/* Egyenes: y = x */}
      <line
        x1={tx(-2.2)}
        y1={ty(-2.2)}
        x2={tx(3.1)}
        y2={ty(3.1)}
        stroke={TEAL}
        strokeWidth={2.4}
      />

      {/* Valódi metszéspont: (2, 2) */}
      <circle cx={tx(2)} cy={ty(2)} r={6} fill={TEAL} stroke="#ffffff" strokeWidth={2} />
      <text x={tx(2) + 9} y={ty(2) - 8} fontSize={11} fontWeight={800} fill={TEAL}>
        Valódi: (2; 2)
      </text>

      {/* Hamis metszéspont: (-1, -1) */}
      <circle cx={tx(-1)} cy={ty(-1)} r={6} fill="#ffffff" stroke={ROSE} strokeWidth={2.4} />
      <line x1={tx(-1) - 3.5} y1={ty(-1) - 3.5} x2={tx(-1) + 3.5} y2={ty(-1) + 3.5} stroke={ROSE} strokeWidth={2} />
      <line x1={tx(-1) + 3.5} y1={ty(-1) - 3.5} x2={tx(-1) - 3.5} y2={ty(-1) + 3.5} stroke={ROSE} strokeWidth={2} />
      <text x={tx(-1) + 10} y={ty(-1) + 16} fontSize={10.8} fontWeight={800} fill={ROSE}>
        Hamis: (−1; −1)
      </text>

      {/* Görbe-feliratok */}
      <text x={tx(3.0)} y={ty(2.4)} fontSize={11} fontWeight={700} fill={INDIGO}>
        y = √(x + 2)
      </text>
      <text x={tx(2.6)} y={ty(-2.35)} fontSize={10.5} fontWeight={700} fill={ROSE}>
        y = −√(x + 2)
      </text>
      <text x={tx(2.9)} y={ty(3.05)} fontSize={11} fontWeight={700} fill={TEAL}>
        y = x
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={392} y={32} width={132} height={196} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={458} y={54} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_INDIGO}>
        √(x + 2) = x
      </text>
      <text x={458} y={76} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        Négyzetre emelve:
      </text>
      <text x={458} y={94} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={PURPLE}>
        x + 2 = x²
      </text>
      <text x={458} y={112} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        Ez a TELJES
      </text>
      <text x={458} y={126} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        fekvő parabolát
      </text>
      <text x={458} y={140} textAnchor="middle" fontSize={10.2} fill={SLATE}>
        metszi y = x-szel!
      </text>
      <line x1={404} y1={154} x2={512} y2={154} stroke={GRID} strokeWidth={1.2} />
      <text x={458} y={174} textAnchor="middle" fontSize={10.8} fontWeight={800} fill={TEAL}>
        x₁ = 2 ✓ (≥ 0)
      </text>
      <text x={458} y={194} textAnchor="middle" fontSize={10.8} fontWeight={800} fill={ROSE}>
        x₂ = −1 ✗ (&lt; 0)
      </text>
      <text x={458} y={214} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        √1 = 1 ≠ −1
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. √f(x) = g(x) két feltétele (f ≥ 0 és g ≥ 0)
// ─────────────────────────────────────────────────────────────

export function RadicalTwoConditions() {
  const W = 540;
  const H = 195;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A négyzetgyök f(x) egyenlő g(x) egyenlet két nemnegativitási feltétele: f(x) nagyobb vagy egyenlő nulla és g(x) nagyobb vagy egyenlő nulla"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Középső egyenlet doboz */}
      <rect x={165} y={22} width={210} height={42} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={270} y={48} textAnchor="middle" fontSize={17} fontWeight={800} fill={DARK_INDIGO}>
        √f(x) = g(x)
      </text>

      {/* Bal nyíl */}
      <path d="M 215 64 L 145 96" stroke={PURPLE} strokeWidth={2} fill="none" />
      <polygon points="141,98 150,98 147,91" fill={PURPLE} />

      {/* Jobb nyíl */}
      <path d="M 325 64 L 395 96" stroke={TEAL} strokeWidth={2} fill="none" />
      <polygon points="399,98 393,91 390,98" fill={TEAL} />

      {/* Bal feltétel: f(x) ≥ 0 */}
      <rect x={26} y={102} width={226} height={74} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={139} y={124} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_PURPLE}>
        1. Értelmezési tartomány
      </text>
      <text x={139} y={145} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        f(x) ≥ 0
      </text>
      <text x={139} y={165} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Negatív számnak nincs valós négyzetgyöke
      </text>

      {/* Jobb feltétel: g(x) ≥ 0 */}
      <rect x={288} y={102} width={226} height={74} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <text x={401} y={124} textAnchor="middle" fontSize={13} fontWeight={800} fill="#115e59">
        2. Értékkészlet-feltétel
      </text>
      <text x={401} y={145} textAnchor="middle" fontSize={14} fontWeight={800} fill={TEAL}>
        g(x) ≥ 0
      </text>
      <text x={401} y={165} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        A négyzetgyök eredménye mindig ≥ 0!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. |x − a| = b távolság-értelmezése számegyenesen (b > 0, b = 0, b < 0)
// ─────────────────────────────────────────────────────────────

export function AbsDistanceNumberLine() {
  const W = 540;
  const H = 235;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az |x − a| = b egyenlet távolság-értelmezése számegyenesen a három esetre: b > 0 esetén két megoldás, b = 0 esetén egy megoldás, b < 0 esetén nincs megoldás"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* 1. sor: b > 0 */}
      <rect x={20} y={20} width={500} height={72} rx={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={28} y={28} width={96} height={24} rx={6} fill={INDIGO_BG} />
      <text x={76} y={44} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_INDIGO}>
        b &gt; 0 (2 gyök)
      </text>
      <line x1={142} y1={62} x2={495} y2={62} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="500,62 492,58 492,66" fill={SLATE} />

      {/* Középpont a és a két pont */}
      <circle cx={318} cy={62} r={4} fill={SLATE} />
      <text x={318} y={80} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        a
      </text>

      <circle cx={218} cy={62} r={5.5} fill={TEAL} />
      <text x={218} y={80} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        a − b
      </text>

      <circle cx={418} cy={62} r={5.5} fill={TEAL} />
      <text x={418} y={80} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        a + b
      </text>

      {/* Távolság-ívek */}
      <path d="M 218 54 Q 268 30 318 54" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={268} y={38} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        b
      </text>
      <path d="M 318 54 Q 368 30 418 54" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={368} y={38} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        b
      </text>

      {/* 2. sor: b = 0 */}
      <rect x={20} y={102} width={500} height={54} rx={10} fill="#ffffff" stroke={AMBER} strokeWidth={1.5} />
      <rect x={28} y={116} width={96} height={24} rx={6} fill={AMBER_BG} />
      <text x={76} y={132} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
        b = 0 (1 gyök)
      </text>
      <line x1={142} y1={128} x2={495} y2={128} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="500,128 492,124 492,132" fill={SLATE} />
      <circle cx={318} cy={128} r={5.5} fill={AMBER} />
      <text x={318} y={146} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
        x = a (0 távolságra)
      </text>

      {/* 3. sor: b < 0 */}
      <rect x={20} y={166} width={500} height={54} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <rect x={28} y={180} width={96} height={24} rx={6} fill="#ffffff" />
      <text x={76} y={196} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
        b &lt; 0 (0 gyök)
      </text>
      <text x={318} y={197} textAnchor="middle" fontSize={12} fontWeight={800} fill="#9f1239">
        Nincs megoldás (∅) — távolság nem lehet negatív!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Két négyzetgyökös egyenlet kétszeri négyzetre emelésének sémája
// ─────────────────────────────────────────────────────────────

export function DoubleSquaringSchema() {
  const W = 550;
  const H = 225;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Két négyzetgyököt tartalmazó egyenlet megoldási sémája: szétválasztás, első négyzetre emelés, maradék gyök izolálása, második négyzetre emelés és kötelező ellenőrzés"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={W / 2} y={31} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Két gyökös egyenlet: a kétszeri négyzetre emelés stratégiája
      </text>

      {/* 1. doboz */}
      <rect x={24} y={46} width={155} height={58} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.7} />
      <text x={101} y={66} textAnchor="middle" fontSize={11} fontWeight={800} fill={DARK_INDIGO}>
        1. Gyökök szétválasztása
      </text>
      <text x={101} y={87} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        √A = c + √B
      </text>

      <line x1={182} y1={75} x2={200} y2={75} stroke={MUTED} strokeWidth={2} />
      <polygon points="204,75 197,71 197,79" fill={MUTED} />

      {/* 2. doboz */}
      <rect x={208} y={46} width={150} height={58} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={283} y={66} textAnchor="middle" fontSize={11} fontWeight={800} fill={DARK_PURPLE}>
        2. Első négyzetre emelés
      </text>
      <text x={283} y={87} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        A = c² + 2c·√B + B
      </text>

      <line x1={361} y1={75} x2={379} y2={75} stroke={MUTED} strokeWidth={2} />
      <polygon points="383,75 376,71 376,79" fill={MUTED} />

      {/* 3. doboz */}
      <rect x={387} y={46} width={139} height={58} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.7} />
      <text x={456} y={66} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        3. Egy gyök marad!
      </text>
      <text x={456} y={87} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        2c·√B = A − B − c²
      </text>

      {/* Lefelé kanyarodó nyíl */}
      <path d="M 456 106 L 456 125 L 145 125 L 145 137" fill="none" stroke={MUTED} strokeWidth={2} />
      <polygon points="145,141 141,134 149,134" fill={MUTED} />

      {/* 4. doboz */}
      <rect x={24} y={143} width={235} height={62} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.7} />
      <text x={141} y={165} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#115e59">
        4. Második négyzetre emelés
      </text>
      <text x={141} y={187} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        4c²·B = (A − B − c²)² → polinomegyenlet
      </text>

      <line x1={263} y1={174} x2={287} y2={174} stroke={MUTED} strokeWidth={2} />
      <polygon points="291,174 284,170 284,178" fill={MUTED} />

      {/* 5. doboz */}
      <rect x={295} y={143} width={231} height={62} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.9} />
      <text x={410} y={165} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#9f1239">
        5. KÖTELEZŐ ellenőrzés!
      </text>
      <text x={410} y={187} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={SLATE}>
        Minden jelöltet az EREDETI egyenletbe!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Esetszétválasztás számegyenesen (|x − 1| + |x + 2| = 5 – 3 tartomány)
// ─────────────────────────────────────────────────────────────

export function CaseSplitNumberLine() {
  const W = 550;
  const H = 225;

  const xA = 195; // x = -2
  const xB = 355; // x = 1

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Esetszétválasztás számegyenesen az |x − 1| + |x + 2| = 5 egyenlethez: a −2 és az 1 zérushelyek három tartományra osztják a számegyenest"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={W / 2} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Esetszétválasztás: |x − 1| + |x + 2| = 5 (zérushelyek: −2 és 1)
      </text>

      {/* Három tartomány háttérsávja */}
      <rect x={24} y={44} width={xA - 24} height={160} rx={8} fill={INDIGO_BG} opacity={0.45} />
      <rect x={xA} y={44} width={xB - xA} height={160} rx={0} fill={AMBER_BG} opacity={0.45} />
      <rect x={xB} y={44} width={526 - xB} height={160} rx={8} fill={TEAL_BG} opacity={0.45} />

      {/* Számegyenes */}
      <line x1={26} y1={84} x2={522} y2={84} stroke={SLATE} strokeWidth={2} />
      <polygon points="528,84 519,80 519,88" fill={SLATE} />

      {/* Határvonalak */}
      <line x1={xA} y1={44} x2={xA} y2={204} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 3" />
      <line x1={xB} y1={44} x2={xB} y2={204} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 3" />

      {/* Zérushely pontok */}
      <circle cx={xA} cy={84} r={5.5} fill={PURPLE} />
      <circle cx={xB} cy={84} r={5.5} fill={PURPLE} />
      <text x={xA} y={102} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_PURPLE}>
        −2
      </text>
      <text x={xB} y={102} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_PURPLE}>
        1
      </text>

      {/* Tartománycímek */}
      <text x={110} y={64} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_INDIGO}>
        I. eset: x &lt; −2
      </text>
      <text x={275} y={64} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
        II. eset: −2 ≤ x &lt; 1
      </text>
      <text x={440} y={64} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#115e59">
        III. eset: x ≥ 1
      </text>

      {/* Előjelek és felbontás */}
      <text x={110} y={126} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        (x − 1) &lt; 0, (x + 2) &lt; 0
      </text>
      <text x={110} y={146} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        −(x − 1) − (x + 2) = 5
      </text>
      <text x={110} y={168} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAL}>
        x = −3 ✓ (&lt; −2)
      </text>

      <text x={275} y={126} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        (x − 1) &lt; 0, (x + 2) ≥ 0
      </text>
      <text x={275} y={146} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
        −(x − 1) + (x + 2) = 5
      </text>
      <text x={275} y={168} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
        3 = 5 → ∅
      </text>

      <text x={440} y={126} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        (x − 1) ≥ 0, (x + 2) ≥ 0
      </text>
      <text x={440} y={146} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#115e59">
        (x − 1) + (x + 2) = 5
      </text>
      <text x={440} y={168} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAL}>
        x = 2 ✓ (≥ 1)
      </text>

      <text x={W / 2} y={194} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={DARK_PURPLE}>
        Végső megoldáshalmaz: a három eset érvényes gyökeinek uniója → M = {'{−3; 2}'}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Abszolútértékes egyenlet grafikus megoldása (V-grafikon + egyenes)
// ─────────────────────────────────────────────────────────────

export function AbsGraphicalSolution() {
  const W = 540;
  const H = 250;

  // x ∈ [-2, 5.5], y ∈ [-0.8, 4.2]
  const ox = 115;
  const oy = 205;
  const sx = 54;
  const sy = 40;
  const tx = (x: number) => ox + x * sx;
  const ty = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az |x − 1| = 0,5x + 1 egyenlet grafikus megoldása: az y = |x − 1| V-alakú grafikon és az y = 0,5x + 1 egyenes metszéspontjai a (0; 1) és a (4; 3) pontok"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Rács */}
      {[-1, 1, 2, 3, 4, 5].map((gx) => (
        <line key={`gx-${gx}`} x1={tx(gx)} y1={24} x2={tx(gx)} y2={228} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4].map((gy) => (
        <line key={`gy-${gy}`} x1={32} y1={ty(gy)} x2={412} y2={ty(gy)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={32} y1={oy} x2={414} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="419,205 411,201 411,209" fill={SLATE} />
      <text x={418} y={221} textAnchor="end" fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={230} x2={ox} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="115,19 111,27 119,27" fill={SLATE} />
      <text x={ox + 9} y={29} fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Tengely-feliratok */}
      {[-1, 1, 2, 3, 4, 5].map((n) => (
        <text key={`lx-${n}`} x={tx(n)} y={oy + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
          {n < 0 ? `−${Math.abs(n)}` : n}
        </text>
      ))}
      {[1, 2, 3, 4].map((n) => (
        <text key={`ly-${n}`} x={ox - 9} y={ty(n) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {n}
        </text>
      ))}

      {/* V-alakú grafikon: y = |x − 1| */}
      <polyline
        points={`${tx(-1.4)},${ty(2.4)} ${tx(1)},${ty(0)} ${tx(5)},${ty(4)}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.8}
        strokeLinejoin="round"
      />
      <text x={tx(4.25)} y={ty(3.85)} fontSize={11} fontWeight={700} fill={INDIGO}>
        y = |x − 1|
      </text>

      {/* Egyenes: y = 0,5x + 1 */}
      <line
        x1={tx(-1.4)}
        y1={ty(0.3)}
        x2={tx(5.2)}
        y2={ty(3.6)}
        stroke={PURPLE}
        strokeWidth={2.4}
      />
      <text x={tx(4.5)} y={ty(2.85)} fontSize={10.8} fontWeight={700} fill={PURPLE}>
        y = 0,5x + 1
      </text>

      {/* Vetítő szaggatott vonalak a megoldásokhoz */}
      <line x1={tx(4)} y1={ty(3)} x2={tx(4)} y2={oy} stroke={TEAL} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Metszéspontok: (0, 1) és (4, 3) */}
      <circle cx={tx(0)} cy={ty(1)} r={5.5} fill={TEAL} stroke="#ffffff" strokeWidth={2} />
      <text x={tx(0) - 8} y={ty(1) - 10} textAnchor="end" fontSize={10.8} fontWeight={800} fill={TEAL}>
        (0; 1)
      </text>

      <circle cx={tx(4)} cy={ty(3)} r={5.5} fill={TEAL} stroke="#ffffff" strokeWidth={2} />
      <text x={tx(4) - 8} y={ty(3) - 10} textAnchor="end" fontSize={10.8} fontWeight={800} fill={TEAL}>
        (4; 3)
      </text>

      {/* Jobb oldali összegző doboz */}
      <rect x={426} y={42} width={100} height={155} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={476} y={64} textAnchor="middle" fontSize={11} fontWeight={800} fill={DARK_INDIGO}>
        Metszéspontok
      </text>
      <text x={476} y={84} textAnchor="middle" fontSize={10} fill={SLATE}>
        Az x-koordináták
      </text>
      <text x={476} y={98} textAnchor="middle" fontSize={10} fill={SLATE}>
        adják az egyenlet
      </text>
      <text x={476} y={112} textAnchor="middle" fontSize={10} fill={SLATE}>
        valós gyökeit:
      </text>
      <rect x={436} y={124} width={80} height={24} rx={6} fill={TEAL_BG} />
      <text x={476} y={140} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#115e59">
        x₁ = 0
      </text>
      <rect x={436} y={156} width={80} height={24} rx={6} fill={TEAL_BG} />
      <text x={476} y={172} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#115e59">
        x₂ = 4
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. √(x²) = |x| kapcsolat gyökös és abszolútértékes egyenletek között
// ─────────────────────────────────────────────────────────────

export function SqrtSquareAbsBridge() {
  const W = 540;
  const H = 195;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A négyzetgyök x négyzet egyenlő abszolútérték x azonosság összeköti a gyökös és az abszolútértékes egyenleteket; példával x = −3 esetén"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={14} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Központi azonosság */}
      <rect x={140} y={22} width={260} height={44} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={270} y={50} textAnchor="middle" fontSize={18} fontWeight={800} fill={DARK_INDIGO}>
        √(x²) = |x|  (minden x ∈ ℝ)
      </text>

      {/* Bal panel: Hibás vs Helyes */}
      <rect x={24} y={82} width={236} height={96} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={142} y={104} textAnchor="middle" fontSize={12} fontWeight={800} fill="#9f1239">
        Gyakori csapda (x = −3):
      </text>
      <text x={142} y={128} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        √((−3)²) = −3  ✗ HIBÁS!
      </text>
      <text x={142} y={150} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        Valójában: √9 = 3 = |−3| ✓
      </text>
      <text x={142} y={168} textAnchor="middle" fontSize={10} fill={SLATE}>
        A négyzetgyök sosem negatív!
      </text>

      {/* Jobb panel: Egyenletek kapcsolata */}
      <rect x={280} y={82} width={236} height={96} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={398} y={104} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_PURPLE}>
        Alkalmazás egyenletekben:
      </text>
      <text x={398} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        √(x² − 6x + 9) = 5
      </text>
      <text x={398} y={148} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        ⇓  √((x − 3)²) = |x − 3| = 5
      </text>
      <text x={398} y={168} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        x₁ = 8  vagy  x₂ = −2
      </text>
    </svg>
  );
}
