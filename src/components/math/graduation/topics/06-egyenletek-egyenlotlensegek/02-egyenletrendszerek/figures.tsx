/** 6.2 Egyenletrendszerek – altéma-specifikus SVG-ábrák (0 nyers ^ és _). */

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
// 1. Két egyenes 3 kölcsönös helyzete (1, 0, végtelen sok megoldás)
// ─────────────────────────────────────────────────────────────

export function TwoLinesCases() {
  const panels = [
    {
      x: 10,
      title: '1. Metsző egyenesek',
      subtitle: '1 megoldás: (x₀; y₀)',
      badgeBg: TEAL_BG,
      badgeColor: TEAL,
      eq: 'm₁ ≠ m₂',
    },
    {
      x: 190,
      title: '2. Párhuzamos egyenesek',
      subtitle: '0 megoldás (ellentmondás)',
      badgeBg: ROSE_BG,
      badgeColor: ROSE,
      eq: 'm₁ = m₂, b₁ ≠ b₂',
    },
    {
      x: 370,
      title: '3. Egybeeső egyenesek',
      subtitle: 'Végtelen sok megoldás',
      badgeBg: LILAC,
      badgeColor: PURPLE,
      eq: 'm₁ = m₂, b₁ = b₂',
    },
  ];

  return (
    <svg
      viewBox="0 0 550 212"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Két egyenes három lehetséges kölcsönös helyzete a síkon: metsző (1 megoldás), párhuzamos (0 megoldás), egybeeső (végtelen sok megoldás)"
    >
      {panels.map((p, i) => {
        const cx = p.x + 85;
        const oy = 112;
        return (
          <g key={i}>
            <rect x={p.x} y={8} width={170} height={196} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
            <text x={cx} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {p.title}
            </text>

            {/* Koordináta-tengelyek */}
            <line x1={p.x + 22} y1={oy} x2={p.x + 148} y2={oy} stroke="#94a3b8" strokeWidth={1.2} />
            <polygon points={`${p.x + 152},${oy} ${p.x + 145},${oy - 3} ${p.x + 145},${oy + 3}`} fill="#94a3b8" />
            <line x1={cx} y1={146} x2={cx} y2={48} stroke="#94a3b8" strokeWidth={1.2} />
            <polygon points={`${cx},44 ${cx - 3},51 ${cx + 3},51`} fill="#94a3b8" />
            <text x={p.x + 154} y={oy + 4} fontSize={10} fontStyle="italic" fill={MUTED}>
              x
            </text>
            <text x={cx + 6} y={50} fontSize={10} fontStyle="italic" fill={MUTED}>
              y
            </text>

            {/* Egyenesek panelenként */}
            {i === 0 && (
              <>
                <line x1={p.x + 30} y1={134} x2={p.x + 140} y2={58} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
                <line x1={p.x + 32} y1={62} x2={p.x + 138} y2={132} stroke={PURPLE} strokeWidth={2.4} strokeLinecap="round" />
                <circle cx={p.x + 93} cy={90.5} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={1.8} />
                <text x={p.x + 102} y={87} fontSize={10.5} fontWeight={700} fill={TEAL}>
                  M(x₀; y₀)
                </text>
              </>
            )}

            {i === 1 && (
              <>
                <line x1={p.x + 28} y1={122} x2={p.x + 136} y2={56} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
                <line x1={p.x + 36} y1={142} x2={p.x + 144} y2={76} stroke={ROSE} strokeWidth={2.4} strokeLinecap="round" />
                <text x={p.x + 124} y={132} fontSize={10.5} fontWeight={700} fill={ROSE}>
                  e₁ ∥ e₂
                </text>
              </>
            )}

            {i === 2 && (
              <>
                <line x1={p.x + 28} y1={134} x2={p.x + 142} y2={60} stroke={INDIGO} strokeWidth={6} opacity={0.28} strokeLinecap="round" />
                <line
                  x1={p.x + 28}
                  y1={134}
                  x2={p.x + 142}
                  y2={60}
                  stroke={PURPLE}
                  strokeWidth={2.4}
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                <text x={p.x + 116} y={128} fontSize={10.5} fontWeight={700} fill={PURPLE}>
                  e₁ = e₂
                </text>
              </>
            )}

            {/* Feltétel */}
            <text x={cx} y={166} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
              {p.eq}
            </text>

            {/* Eredmény badge */}
            <rect x={p.x + 12} y={174} width={146} height={22} rx={6} fill={p.badgeBg} />
            <text x={cx} y={189} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={p.badgeColor}>
              {p.subtitle}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Behelyettesítő módszer lépései
// ─────────────────────────────────────────────────────────────

export function SubstitutionFlow() {
  return (
    <svg
      viewBox="0 0 540 210"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="A behelyettesítő módszer négy lépése: kifejezés, behelyettesítés a másik egyenletbe, visszahelyettesítés, ellenőrzés"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Behelyettesítő módszer – 4 biztos lépés
      </text>

      {/* Kiinduló rendszer bal oldalon */}
      <rect x={14} y={38} width={128} height={74} rx={10} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.6} />
      <text x={78} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        Kiinduló rendszer
      </text>
      <text x={26} y={78} fontSize={12.5} fontWeight={700} fill={SLATE}>
        (1) y − 2x = 1
      </text>
      <text x={26} y={98} fontSize={12.5} fontWeight={700} fill={SLATE}>
        (2) 3x + y = 11
      </text>

      {/* Nyíl 1 */}
      <line x1={146} y1={75} x2={166} y2={75} stroke={INDIGO} strokeWidth={2} />
      <polygon points="172,75 164,71 164,79" fill={INDIGO} />

      {/* 1. lépés */}
      <rect x={176} y={38} width={166} height={74} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={259} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        1. Kifejezés az (1)-ből
      </text>
      <text x={259} y={79} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        y = 2x + 1
      </text>
      <text x={259} y={99} textAnchor="middle" fontSize={10} fill={SLATE}>
        (együtthatója +1 → nincs tört!)
      </text>

      {/* Nyíl 2 */}
      <line x1={346} y1={75} x2={366} y2={75} stroke={PURPLE} strokeWidth={2} />
      <polygon points="372,75 364,71 364,79" fill={PURPLE} />

      {/* 2. lépés */}
      <rect x={376} y={38} width={150} height={74} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={451} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        2. Beírás a MÁSIKBA (2)
      </text>
      <text x={451} y={78} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        3x + (2x + 1) = 11
      </text>
      <text x={451} y={98} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        5x = 10 → x = 2
      </text>

      {/* Lefelé nyíl 2 -> 3 */}
      <path d="M 451 116 L 451 128 L 352 128 L 352 138" fill="none" stroke={TEAL} strokeWidth={2} />
      <polygon points="352,143 348,135 356,135" fill={TEAL} />

      {/* 3. lépés */}
      <rect x={228} y={145} width={196} height={54} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={326} y={164} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        3. Visszahelyettesítés: y kiszámítása
      </text>
      <text x={326} y={186} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        y = 2·2 + 1 = 5 → (2; 5)
      </text>

      {/* Balra nyíl 3 -> 4 */}
      <line x1={224} y1={172} x2={204} y2={172} stroke={AMBER} strokeWidth={2} />
      <polygon points="198,172 206,168 206,176" fill={AMBER} />

      {/* 4. lépés */}
      <rect x={14} y={145} width={180} height={54} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={104} y={164} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        4. Ellenőrzés MINDKÉT egyenletben
      </text>
      <text x={104} y={185} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        5 − 4 = 1 ✓ és 6 + 5 = 11 ✓
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Egyenlő együtthatók módszere (kieső ismeretlen)
// ─────────────────────────────────────────────────────────────

export function EliminationFlow() {
  return (
    <svg
      viewBox="0 0 540 206"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Egyenlő együtthatók módszere: beszorzás ellentett együtthatókra, összeadás, az y kiesik"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Egyenlő együtthatók módszere – ellentett együtthatók összeadása
      </text>

      {/* Bal kártya: kiinduló + szorzók */}
      <rect x={14} y={38} width={174} height={92} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={101} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        Eredeti rendszer
      </text>
      <text x={24} y={82} fontSize={12.5} fontWeight={700} fill={SLATE}>
        2x + 3y = 13
      </text>
      <text x={134} y={82} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        / · 2
      </text>
      <text x={24} y={108} fontSize={12.5} fontWeight={700} fill={SLATE}>
        5x − 2y = 4
      </text>
      <text x={134} y={108} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        / · 3
      </text>

      {/* Nyíl */}
      <line x1={194} y1={84} x2={214} y2={84} stroke={INDIGO} strokeWidth={2} />
      <polygon points="220,84 212,80 212,88" fill={INDIGO} />

      {/* Középső kártya: összeadás, +6y és -6y kiesik */}
      <rect x={224} y={38} width={164} height={144} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={306} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Ellentett y-együtthatók
      </text>
      <text x={244} y={82} fontSize={13} fontWeight={700} fill={SLATE}>
        4x
      </text>
      <rect x={268} y={67} width={38} height={20} rx={5} fill={ROSE_BG} />
      <text x={287} y={82} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        + 6y
      </text>
      <text x={314} y={82} fontSize={13} fontWeight={700} fill={SLATE}>
        = 26
      </text>

      <text x={240} y={108} fontSize={13} fontWeight={700} fill={SLATE}>
        15x
      </text>
      <rect x={268} y={93} width={38} height={20} rx={5} fill={ROSE_BG} />
      <text x={287} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        − 6y
      </text>
      <text x={314} y={108} fontSize={13} fontWeight={700} fill={SLATE}>
        = 12
      </text>

      {/* Összeadó vonal */}
      <text x={232} y={128} fontSize={13} fontWeight={700} fill={TEAL}>
        +
      </text>
      <line x1={242} y1={122} x2={374} y2={122} stroke={DARK_INDIGO} strokeWidth={1.6} />

      <text x={240} y={145} fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        19x
      </text>
      <text x={287} y={145} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
        + 0
      </text>
      <text x={314} y={145} fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        = 38
      </text>

      <rect x={252} y={155} width={108} height={20} rx={6} fill={TEAL_BG} />
      <text x={306} y={169} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        x = 2 (y kiesett!)
      </text>

      {/* Nyíl jobbra */}
      <line x1={394} y1={110} x2={414} y2={110} stroke={TEAL} strokeWidth={2} />
      <polygon points="420,110 412,106 412,114" fill={TEAL} />

      {/* Jobb kártya: visszahelyettesítés */}
      <rect x={424} y={58} width={104} height={106} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={476} y={78} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Visszaírás (1)-be
      </text>
      <text x={476} y={100} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        2·2 + 3y = 13
      </text>
      <text x={476} y={119} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        3y = 9 → y = 3
      </text>
      <rect x={438} y={132} width={76} height={22} rx={6} fill="#ffffff" stroke={TEAL} strokeWidth={1.2} />
      <text x={476} y={147} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        (2; 3)
      </text>

      {/* Alul figyelmeztetés */}
      <text x={101} y={156} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={AMBER}>
        Minden tagot szorozz meg
      </text>
      <text x={101} y={172} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={AMBER}>
        (a jobb oldalt is)!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Szöveges feladat modellje (két ismeretlen, két egyenlet)
// ─────────────────────────────────────────────────────────────

export function WordProblemModel() {
  return (
    <svg
      viewBox="0 0 540 198"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Szöveges feladat fordítása kétismeretlenes egyenletrendszerre: jegyek darabszáma és összára"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Szöveges feladat → Két ismeretlen, két egyenlet
      </text>

      {/* Bal: Ismeretlenek kijelölése */}
      <rect x={14} y={38} width={154} height={106} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={91} y={57} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        1. Ismeretlenek
      </text>
      <text x={26} y={82} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x = diákjegyek száma
      </text>
      <text x={26} y={102} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y = felnőttjegyek száma
      </text>
      <text x={91} y={128} textAnchor="middle" fontSize={10} fill={PURPLE}>
        (x, y ∈ ℕ — egész, ≥ 0!)
      </text>

      {/* Nyilak */}
      <line x1={172} y1={68} x2={196} y2={68} stroke={INDIGO} strokeWidth={2} />
      <polygon points="202,68 194,64 194,72" fill={INDIGO} />
      <line x1={172} y1={116} x2={196} y2={116} stroke={TEAL} strokeWidth={2} />
      <polygon points="202,116 194,112 194,120" fill={TEAL} />

      {/* Közép: Két mondat -> Két egyenlet */}
      <rect x={206} y={38} width={186} height={50} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={299} y={56} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        „Összesen 30 jegyet vettek”
      </text>
      <text x={299} y={76} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        x + y = 30
      </text>

      <rect x={206} y={96} width={186} height={50} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={299} y={114} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        „Diák 1500 Ft, felnőtt 2500 Ft, összesen 57 000 Ft”
      </text>
      <text x={299} y={134} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        1500x + 2500y = 57 000
      </text>

      {/* Nyíl jobbra */}
      <line x1={396} y1={92} x2={418} y2={92} stroke={SLATE} strokeWidth={2} />
      <polygon points="424,92 416,88 416,96" fill={SLATE} />

      {/* Jobb: Megoldás + szöveges ellenőrzés */}
      <rect x={428} y={44} width={98} height={96} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={477} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        3. Válasz
      </text>
      <text x={477} y={88} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        x = 18
      </text>
      <text x={477} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        y = 12
      </text>
      <text x={477} y={128} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={AMBER}>
        18 + 12 = 30 ✓
      </text>

      {/* Alul emlékeztető sáv */}
      <rect x={14} y={158} width={512} height={28} rx={8} fill="#f1f5f9" stroke={GRID} strokeWidth={1.2} />
      <text x={270} y={176} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Ökölszabály: 2 ismeretlen → 2 független kapcsolat a szövegből (pl. darabszám + összérték, vagy odaút + visszaút).
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Másodfokú rendszer grafikus jelentése (egyenes + parabola)
// ─────────────────────────────────────────────────────────────

export function LineParabolaCases() {
  const cases = [
    {
      x: 10,
      title: '2 metszéspont',
      disc: 'D > 0',
      badgeBg: TEAL_BG,
      badgeColor: TEAL,
      yLine: 88,
      pts: [
        { cx: 56, cy: 88 },
        { cx: 134, cy: 88 },
      ],
    },
    {
      x: 190,
      title: '1 érintési pont',
      disc: 'D = 0',
      badgeBg: AMBER_BG,
      badgeColor: AMBER,
      yLine: 126,
      pts: [{ cx: 275, cy: 126 }],
    },
    {
      x: 370,
      title: '0 metszéspont',
      disc: 'D < 0',
      badgeBg: ROSE_BG,
      badgeColor: ROSE,
      yLine: 146,
      pts: [],
    },
  ];

  return (
    <svg
      viewBox="0 0 550 202"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Egyenes és parabola kölcsönös helyzete a diszkrimináns előjele szerint: D > 0 esetén 2, D = 0 esetén 1, D < 0 esetén 0 metszéspont"
    >
      {cases.map((c, idx) => {
        const cx = c.x + 85;
        return (
          <g key={idx}>
            <rect x={c.x} y={8} width={170} height={186} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
            <text x={cx} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {c.title}
            </text>

            {/* Tengelyek */}
            <line x1={c.x + 22} y1={126} x2={c.x + 148} y2={126} stroke="#cbd5e1" strokeWidth={1.1} />
            <line x1={cx} y1={154} x2={cx} y2={44} stroke="#cbd5e1" strokeWidth={1.1} />

            {/* Parabola: csúcs (cx, 126), felnyíló */}
            <path
              d={`M ${cx - 52} 58 Q ${cx} 194 ${cx + 52} 58`}
              fill="none"
              stroke={INDIGO}
              strokeWidth={2.4}
              strokeLinecap="round"
            />

            {/* Egyenes */}
            {idx === 0 && (
              <line x1={c.x + 24} y1={104} x2={c.x + 148} y2={74} stroke={PURPLE} strokeWidth={2.2} strokeLinecap="round" />
            )}
            {idx === 1 && (
              <line x1={c.x + 26} y1={126} x2={c.x + 144} y2={126} stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" />
            )}
            {idx === 2 && (
              <line x1={c.x + 26} y1={142} x2={c.x + 144} y2={150} stroke={ROSE} strokeWidth={2.2} strokeLinecap="round" />
            )}

            {/* Metszéspontok */}
            {idx === 0 && (
              <>
                <circle cx={cx - 35} cy={95} r={4.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.6} />
                <circle cx={cx + 42} cy={76.5} r={4.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.6} />
              </>
            )}
            {idx === 1 && <circle cx={cx} cy={126} r={4.5} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />}

            {/* Diszkrimináns badge */}
            <rect x={c.x + 32} y={162} width={106} height={22} rx={6} fill={c.badgeBg} />
            <text x={cx} y={177} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c.badgeColor}>
              {c.disc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Kör és egyenes metszéspontjai (x² + y² = 25 és x + y = 7)
// ─────────────────────────────────────────────────────────────

export function CircleLineIntersections() {
  const ox = 165;
  const oy = 128;
  const unit = 16; // 1 egység = 16 px, r = 5 -> 80 px
  const r = 5 * unit;
  const toX = (x: number) => ox + x * unit;
  const toY = (y: number) => oy - y * unit;

  return (
    <svg
      viewBox="0 0 540 240"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Az x² + y² = 25 kör és az x + y = 7 egyenes két metszéspontja: (3; 4) és (4; 3)"
    >
      {/* Bal oldal: koordináta-rendszer */}
      <rect x={14} y={12} width={302} height={216} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Rács */}
      {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map((n) => (
        <line key={`vx-${n}`} x1={toX(n)} y1={24} x2={toX(n)} y2={216} stroke={GRID} strokeWidth={0.8} />
      ))}
      {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map((n) => (
        <line key={`hy-${n}`} x1={26} y1={toY(n)} x2={304} y2={toY(n)} stroke={GRID} strokeWidth={0.8} />
      ))}

      {/* Tengelyek */}
      <line x1={26} y1={oy} x2={302} y2={oy} stroke={SLATE} strokeWidth={1.4} />
      <polygon points="307,128 300,124.5 300,131.5" fill={SLATE} />
      <line x1={ox} y1={216} x2={ox} y2={28} stroke={SLATE} strokeWidth={1.4} />
      <polygon points="165,23 161.5,30 168.5,30" fill={SLATE} />
      <text x={298} y={oy + 14} fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={32} fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Kör: x² + y² = 25 */}
      <circle cx={ox} cy={oy} r={r} fill={INDIGO_BG} fillOpacity={0.28} stroke={INDIGO} strokeWidth={2.4} />
      <text x={toX(-4.6)} y={toY(4.4)} fontSize={11} fontWeight={700} fill={INDIGO}>
        x² + y² = 25
      </text>

      {/* Egyenes: x + y = 7 -> (0.5, 6.5) - (7.5, -0.5) */}
      <line x1={toX(1)} y1={toY(6)} x2={toX(7.5)} y2={toY(-0.5)} stroke={PURPLE} strokeWidth={2.3} strokeLinecap="round" />
      <text x={toX(5.2)} y={toY(2.2)} fontSize={11} fontWeight={700} fill={PURPLE}>
        x + y = 7
      </text>

      {/* Metszéspontok: (3; 4) és (4; 3) */}
      <circle cx={toX(3)} cy={toY(4)} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={1.8} />
      <text x={toX(3) - 6} y={toY(4) - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={TEAL}>
        P₁(3; 4)
      </text>

      <circle cx={toX(4)} cy={toY(3)} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={1.8} />
      <text x={toX(4) + 8} y={toY(3) - 5} fontSize={11} fontWeight={700} fill={TEAL}>
        P₂(4; 3)
      </text>

      {/* Jobb oldal: összefoglaló kártya */}
      <rect x={332} y={24} width={194} height={192} rx={12} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={429} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Kör + egyenes rendszer
      </text>
      <text x={346} y={74} fontSize={11.5} fontWeight={600} fill={SLATE}>
        1. Fejezd ki az egyenesből:
      </text>
      <text x={429} y={94} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        y = 7 − x
      </text>
      <text x={346} y={118} fontSize={11.5} fontWeight={600} fill={SLATE}>
        2. Helyettesítsd a körbe:
      </text>
      <text x={429} y={138} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        x² + (7 − x)² = 25
      </text>
      <text x={429} y={158} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        x² − 7x + 12 = 0
      </text>
      <rect x={348} y={172} width={162} height={32} rx={8} fill={TEAL_BG} />
      <text x={429} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        (3; 4) és (4; 3) — párban!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Szimmetrikus rendszer (x + y = s, xy = p -> Viète-egyenlet)
// ─────────────────────────────────────────────────────────────

export function SymmetricVieteDiagram() {
  return (
    <svg
      viewBox="0 0 540 190"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Szimmetrikus egyenletrendszer megoldása a Viète-formulákkal: x + y = s és xy = p esetén t² - st + p = 0"
    >
      <text x={270} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Szimmetrikus rendszer: a Viète-trükk
      </text>

      {/* Bal: s és p */}
      <rect x={14} y={42} width={144} height={90} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={86} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Összeg és szorzat
      </text>
      <text x={86} y={88} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        x + y = s
      </text>
      <text x={86} y={114} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        x · y = p
      </text>

      {/* Nyíl 1 */}
      <line x1={164} y1={87} x2={188} y2={87} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="194,87 186,82.5 186,91.5" fill={PURPLE} />

      {/* Közép: Segédegyenlet */}
      <rect x={198} y={42} width={164} height={90} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={280} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Viète-segédegyenlet
      </text>
      <text x={280} y={92} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        t² − s·t + p = 0
      </text>
      <text x={280} y={116} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        gyökei: t₁ és t₂
      </text>

      {/* Nyíl 2 */}
      <line x1={368} y1={87} x2={392} y2={87} stroke={TEAL} strokeWidth={2.2} />
      <polygon points="398,87 390,82.5 390,91.5" fill={TEAL} />

      {/* Jobb: Szimmetrikus gyökpárok */}
      <rect x={402} y={42} width={124} height={90} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={464} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Mindkét sorrend!
      </text>
      <text x={464} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (t₁; t₂)
      </text>
      <text x={464} y={114} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (t₂; t₁)
      </text>

      {/* Alsó kiegészítő azonosság */}
      <rect x={14} y={148} width={512} height={30} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={270} y={167} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Hasznos segédazonosság: x² + y² = (x + y)² − 2xy = s² − 2p
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. 3-ismeretlenes Gauss-lépcső (lépcsős elimináció)
// ─────────────────────────────────────────────────────────────

export function GaussStaircase() {
  return (
    <svg
      viewBox="0 0 540 208"
      className="w-full max-w-2xl mx-auto block"
      role="img"
      aria-label="Háromismeretlenes lineáris egyenletrendszer megoldása Gauss-féle lépcsős eliminációval és visszahelyettesítéssel"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Háromismeretlenes rendszer: lépcsős (Gauss-) elimináció
      </text>

      {/* Bal: 3x3 rendszer */}
      <rect x={14} y={38} width={156} height={110} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={92} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        1. Teljes 3×3 rendszer
      </text>
      <text x={26} y={80} fontSize={12} fontWeight={700} fill={SLATE}>
        x + y + z = 6
      </text>
      <text x={26} y={104} fontSize={12} fontWeight={700} fill={SLATE}>
        2x − y + z = 3
      </text>
      <text x={26} y={128} fontSize={12} fontWeight={700} fill={SLATE}>
        x + 2y − z = 2
      </text>

      {/* Nyíl 1 */}
      <line x1={174} y1={93} x2={196} y2={93} stroke={INDIGO} strokeWidth={2} />
      <polygon points="202,93 194,89 194,97" fill={INDIGO} />

      {/* Közép: Lépcsős alak */}
      <rect x={206} y={38} width={166} height={110} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={289} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        2. Lépcsős alak (z, y, x)
      </text>
      {/* Lépcsővonal */}
      <path d="M 218 88 L 246 88 L 246 112 L 282 112 L 282 138" fill="none" stroke={PURPLE} strokeWidth={2} strokeDasharray="4 2" />
      <text x={222} y={80} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        x + y + z = 6
      </text>
      <text x={252} y={104} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        −3y − z = −9
      </text>
      <text x={288} y={128} fontSize={12} fontWeight={700} fill={PURPLE}>
        −7z = −21
      </text>

      {/* Nyíl 2 */}
      <line x1={376} y1={93} x2={398} y2={93} stroke={TEAL} strokeWidth={2} />
      <polygon points="404,93 396,89 396,97" fill={TEAL} />

      {/* Jobb: Visszafejtés alulról felfelé */}
      <rect x={408} y={38} width={118} height={110} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={467} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        3. Visszafejtés ↑
      </text>
      <text x={467} y={128} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        z = 3
      </text>
      <text x={467} y={104} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        y = 2
      </text>
      <text x={467} y={80} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        x = 1
      </text>

      {/* Alul összefoglaló */}
      <rect x={14} y={162} width={512} height={32} rx={8} fill="#f1f5f9" stroke={GRID} strokeWidth={1.2} />
      <text x={270} y={182} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Cél: először ugyanazt az 1 ismeretlent küszöböld ki két pár egyenletből → kapsz egy 2×2-es rendszert!
      </text>
    </svg>
  );
}
