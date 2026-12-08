/** 7.2 Százalékszámítás – egyedi SVG-ábrák (0 nyers ^ és _). */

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
// 1. Alap – százalékláb – százalékérték háromszög
// ─────────────────────────────────────────────────────────────

export function PercentageTriangleDiagram() {
  return (
    <svg
      viewBox="0 0 540 235"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Alap, százalékláb és százalékérték összefüggés-háromszög: É = A · p%, A = É / p%, p% = É / A"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Az alapösszefüggés háromszöge: takard le, amit keresel!
      </text>

      {/* Bal oldali háromszög */}
      <g transform="translate(26, 36)">
        <polygon points="110,10 14,174 206,174" fill="#f8fafc" stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
        {/* Felső rész: É */}
        <polygon points="110,10 62,92 158,92" fill={LILAC} stroke={INDIGO} strokeWidth={1.6} strokeLinejoin="round" />
        {/* Bal alsó: A */}
        <polygon points="62,92 14,174 110,174 110,92" fill={TEAL_BG} stroke={INDIGO} strokeWidth={1.6} strokeLinejoin="round" />
        {/* Jobb alsó: p% */}
        <polygon points="110,92 110,174 206,174 158,92" fill={AMBER_BG} stroke={INDIGO} strokeWidth={1.6} strokeLinejoin="round" />

        <text x={110} y={62} textAnchor="middle" fontSize={20} fontWeight={800} fill={DARK_PURPLE}>
          É
        </text>
        <text x={110} y={80} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DARK_PURPLE}>
          százalékérték
        </text>

        <text x={68} y={136} textAnchor="middle" fontSize={19} fontWeight={800} fill={TEAL}>
          A
        </text>
        <text x={68} y={154} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TEAL}>
          alap (100%)
        </text>

        <text x={152} y={136} textAnchor="middle" fontSize={18} fontWeight={800} fill={AMBER}>
          p%
        </text>
        <text x={152} y={154} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={AMBER}>
          százalékláb
        </text>

        {/* Osztás / szorzás jelzők */}
        <circle cx={110} cy={134} r={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.3} />
        <text x={110} y={138} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_INDIGO}>
          ·
        </text>
        <circle cx={110} cy={92} r={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.3} />
        <text x={110} y={96} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
          :
        </text>
      </g>

      {/* Jobb oldali 3 képletkártya */}
      <g transform="translate(260, 42)">
        <rect x={0} y={0} width={256} height={50} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
        <text x={14} y={20} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
          1. Százalékérték keresése
        </text>
        <text x={14} y={39} fontSize={12.5} fontWeight={700} fill={SLATE}>
          É = A · (p / 100)
        </text>
        <text x={244} y={39} textAnchor="end" fontSize={10.5} fill={MUTED}>
          pl. 250 · 0,20 = 50
        </text>

        <rect x={0} y={60} width={256} height={50} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
        <text x={14} y={80} fontSize={11.5} fontWeight={700} fill={TEAL}>
          2. Alap keresése
        </text>
        <text x={14} y={99} fontSize={12.5} fontWeight={700} fill={SLATE}>
          A = É / (p / 100)
        </text>
        <text x={244} y={99} textAnchor="end" fontSize={10.5} fill={MUTED}>
          pl. 50 / 0,20 = 250
        </text>

        <rect x={0} y={120} width={256} height={50} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
        <text x={14} y={140} fontSize={11.5} fontWeight={700} fill={AMBER}>
          3. Százalékláb keresése
        </text>
        <text x={14} y={159} fontSize={12.5} fontWeight={700} fill={SLATE}>
          p% = (É / A) · 100%
        </text>
        <text x={244} y={159} textAnchor="end" fontSize={10.5} fill={MUTED}>
          pl. 50 / 250 = 20%
        </text>
      </g>

      <text x={270} y={226} textAnchor="middle" fontSize={10.8} fill={MUTED}>
        Tipp: a p% mindig tizedes alakban (p / 100) működik a leggyorsabban szorzásnál és osztásnál.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Növekedés és csökkenés szorzója (× 1,20 és × 0,80)
// ─────────────────────────────────────────────────────────────

export function MultiplierChangeDiagram() {
  return (
    <svg
      viewBox="0 0 540 230"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Százalékos növekedés és csökkenés szorzóval: +20% szorzója 1,20; −20% szorzója 0,80"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Százalékos változás egyetlen szorzással (százalékszorzó)
      </text>

      {/* Felső sáv: +20% növekedés */}
      <g transform="translate(20, 38)">
        <rect x={0} y={0} width={500} height={74} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={16} y={21} fontSize={11.5} fontWeight={700} fill={TEAL}>
          Növekedés (+20%): 100% + 20% = 120% = 1,20
        </text>

        {/* Kiinduló doboz */}
        <rect x={16} y={30} width={118} height={32} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
        <text x={75} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
          Eredeti: 10 000 Ft
        </text>

        {/* Nyíl × 1,20 */}
        <line x1={142} y1={46} x2={250} y2={46} stroke={TEAL} strokeWidth={2.5} />
        <polygon points="258,46 246,40 246,52" fill={TEAL} />
        <rect x={166} y={29} width={66} height={22} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.3} />
        <text x={199} y={44} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
          × 1,20
        </text>

        {/* Új doboz */}
        <rect x={266} y={30} width={118} height={32} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
        <text x={325} y={50} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
          Új: 12 000 Ft
        </text>

        {/* Képlet */}
        <text x={442} y={43} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          q = 1 + p/100
        </text>
        <text x={442} y={59} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          +20% → q = 1,20
        </text>
      </g>

      {/* Alsó sáv: −20% csökkenés */}
      <g transform="translate(20, 124)">
        <rect x={0} y={0} width={500} height={74} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={16} y={21} fontSize={11.5} fontWeight={700} fill={ROSE}>
          Csökkenés (−20%): 100% − 20% = 80% = 0,80
        </text>

        {/* Kiinduló doboz */}
        <rect x={16} y={30} width={118} height={32} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
        <text x={75} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
          Eredeti: 10 000 Ft
        </text>

        {/* Nyíl × 0,80 */}
        <line x1={142} y1={46} x2={250} y2={46} stroke={ROSE} strokeWidth={2.5} />
        <polygon points="258,46 246,40 246,52" fill={ROSE} />
        <rect x={166} y={29} width={66} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
        <text x={199} y={44} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
          × 0,80
        </text>

        {/* Új doboz */}
        <rect x={266} y={30} width={118} height={32} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
        <text x={325} y={50} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
          Új: 8 000 Ft
        </text>

        {/* Képlet */}
        <text x={442} y={43} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          q = 1 − p/100
        </text>
        <text x={442} y={59} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          −20% → q = 0,80
        </text>
      </g>

      <text x={270} y={219} textAnchor="middle" fontSize={10.8} fill={MUTED}>
        Egy lépésben megkapod az új értéket, nincs szükség külön „kiszámolom, majd hozzáadom / kivonom” műveletre.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Visszaszámolás az eredeti alapra (osztás 1,27-tel, NEM −27%)
// ─────────────────────────────────────────────────────────────

export function ReverseBaseDiagram() {
  return (
    <svg
      viewBox="0 0 540 240"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Visszaszámolás alaphoz: +27% növelés után az eredeti árat 1,27-tel való osztással kapjuk vissza, nem 27% kivonásával"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Visszaszámolás az eredeti alapra: a szorzás inverze az osztás!
      </text>

      {/* Felső helyes oda-vissza ciklus */}
      <g transform="translate(24, 38)">
        <rect x={0} y={0} width={492} height={114} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

        {/* Bal doboz: Eredeti ár */}
        <rect x={18} y={32} width={144} height={54} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
        <text x={90} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          Eredeti ár (100%)
        </text>
        <text x={90} y={73} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
          10 000 Ft
        </text>

        {/* Jobb doboz: Emelt ár */}
        <rect x={330} y={32} width={144} height={54} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
        <text x={402} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
          Emelt ár (127%)
        </text>
        <text x={402} y={73} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
          12 700 Ft
        </text>

        {/* Felső nyíl: × 1,27 */}
        <path d="M 166 44 Q 246 12 322 42" fill="none" stroke={PURPLE} strokeWidth={2.3} />
        <polygon points="328,44 316,35 318,47" fill={PURPLE} />
        <rect x={208} y={8} width={76} height={22} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
        <text x={246} y={23} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_PURPLE}>
          × 1,27 (+27%)
        </text>

        {/* Alsó nyíl: ÷ 1,27 (HELYES) */}
        <path d="M 326 76 Q 246 108 170 78" fill="none" stroke={TEAL} strokeWidth={2.4} />
        <polygon points="164,76 176,85 174,73" fill={TEAL} />
        <rect x={198} y={82} width={96} height={24} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
        <text x={246} y={98} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
          HELYES: ÷ 1,27
        </text>
      </g>

      {/* Alsó figyelmeztető doboz: miért hibás a −27% */}
      <g transform="translate(24, 164)">
        <rect x={0} y={0} width={492} height={60} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
        <text x={16} y={22} fontSize={12} fontWeight={800} fill={ROSE}>
          HIBÁS: 12 700 Ft − 27% = 12 700 · 0,73 = 9 271 Ft ≠ 10 000 Ft !
        </text>
        <text x={16} y={44} fontSize={11} fill={SLATE}>
          Ok: a 27%-ot itt már a nagyobb, 12 700 Ft-os alapból vonnád le, így túl sokat (3 429 Ft-ot) vonsz le!
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Egymás utáni változások szorzása (+20%, majd −20% → 0,96)
// ─────────────────────────────────────────────────────────────

export function SuccessiveChangesDiagram() {
  return (
    <svg
      viewBox="0 0 540 235"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Egymás utáni százalékos változások: +20% majd −20% szorzója 1,20 · 0,80 = 0,96, vagyis összesen −4%"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Egymás utáni változások: a szorzók szorzódnak, NEM összeadódnak!
      </text>

      {/* 3 doboz egymás mellett */}
      <g transform="translate(18, 42)">
        {/* 1. doboz */}
        <rect x={0} y={24} width={122} height={62} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.7} />
        <text x={61} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
          Kezdőár (100%)
        </text>
        <text x={61} y={70} textAnchor="middle" fontSize={15} fontWeight={800} fill={INDIGO}>
          10 000 Ft
        </text>

        {/* Nyíl 1: × 1,20 */}
        <line x1={128} y1={55} x2={182} y2={55} stroke={TEAL} strokeWidth={2.5} />
        <polygon points="190,55 178,49 178,61" fill={TEAL} />
        <rect x={130} y={22} width={58} height={24} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.3} />
        <text x={159} y={38} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
          × 1,20
        </text>
        <text x={159} y={74} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TEAL}>
          +20%
        </text>

        {/* 2. doboz */}
        <rect x={192} y={24} width={122} height={62} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
        <text x={253} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
          Köztes ár (120%)
        </text>
        <text x={253} y={70} textAnchor="middle" fontSize={15} fontWeight={800} fill={PURPLE}>
          12 000 Ft
        </text>

        {/* Nyíl 2: × 0,80 */}
        <line x1={320} y1={55} x2={374} y2={55} stroke={ROSE} strokeWidth={2.5} />
        <polygon points="382,55 370,49 370,61" fill={ROSE} />
        <rect x={322} y={22} width={58} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
        <text x={351} y={38} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
          × 0,80
        </text>
        <text x={351} y={74} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
          −20%
        </text>

        {/* 3. doboz */}
        <rect x={384} y={24} width={120} height={62} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.7} />
        <text x={444} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
          Végső ár (96%)
        </text>
        <text x={444} y={70} textAnchor="middle" fontSize={15} fontWeight={800} fill={AMBER}>
          9 600 Ft
        </text>

        {/* Átívelő összesített nyíl */}
        <path d="M 61 92 Q 252 146 438 94" fill="none" stroke={DARK_PURPLE} strokeWidth={2.2} strokeDasharray="5 4" />
        <polygon points="444,92 431,90 436,101" fill={DARK_PURPLE} />
        <rect x={142} y={114} width={220} height={28} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.5} />
        <text x={252} y={132} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_PURPLE}>
          Összesen: 1,20 · 0,80 = 0,96 (−4%)
        </text>
      </g>

      <text x={270} y={216} textAnchor="middle" fontSize={11} fill={MUTED}>
        A sorrend felcserélhető: 0,80 · 1,20 = 0,96 (szorzás kommutativitása), de az eredmény NEM 1,00!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Százalék vs százalékpont (10% → 15%)
// ─────────────────────────────────────────────────────────────

export function PercentVsPercentagePointDiagram() {
  return (
    <svg
      viewBox="0 0 540 235"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Százalék és százalékpont különbsége: 10%-ról 15%-ra emelkedés +5 százalékpont, de +50% relatív növekedés"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Százalékpont (különbség) vs. Százalék (arány): 10% → 15%
      </text>

      {/* Bal oldali oszlopdiagram */}
      <g transform="translate(28, 42)">
        <rect x={0} y={0} width={220} height={172} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        {/* Alapvonal */}
        <line x1={26} y1={146} x2={198} y2={146} stroke={SLATE} strokeWidth={1.6} />

        {/* 10% oszlop (magasság 70px) */}
        <rect x={44} y={76} width={52} height={70} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.7} />
        <text x={70} y={116} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_INDIGO}>
          10%
        </text>
        <text x={70} y={162} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
          Korábbi
        </text>

        {/* 15% oszlop (magasság 105px: 70px + 35px) */}
        <rect x={122} y={76} width={52} height={70} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
        <rect x={122} y={41} width={52} height={35} rx={4} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.7} />
        <text x={148} y={63} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
          +5 pp
        </text>
        <text x={148} y={116} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          10%
        </text>
        <text x={148} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
          15%
        </text>
        <text x={148} y={162} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
          Új érték
        </text>

        {/* Szaggatott szintvonal */}
        <line x1={96} y1={76} x2={122} y2={76} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      </g>

      {/* Jobb oldali 2 magyarázókártya */}
      <g transform="translate(264, 42)">
        <rect x={0} y={0} width={250} height={80} rx={11} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
        <text x={14} y={22} fontSize={12} fontWeight={800} fill={TEAL}>
          1. Abszolút eltérés: százalékpont (pp)
        </text>
        <text x={14} y={44} fontSize={13} fontWeight={700} fill={SLATE}>
          15% − 10% = +5 százalékpont
        </text>
        <text x={14} y={65} fontSize={10.8} fill={MUTED}>
          Két százalékos adat egyszerű különbsége.
        </text>

        <rect x={0} y={92} width={250} height={80} rx={11} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
        <text x={14} y={114} fontSize={12} fontWeight={800} fill={DARK_PURPLE}>
          2. Relatív változás: százalék (%)
        </text>
        <text x={14} y={136} fontSize={13} fontWeight={700} fill={SLATE}>
          (15 − 10) / 10 = 5 / 10 = +50%
        </text>
        <text x={14} y={157} fontSize={10.8} fill={MUTED}>
          A régi 10% másfélszeresére nőtt (× 1,50)!
        </text>
      </g>

      <text x={270} y={228} textAnchor="middle" fontSize={10.6} fill={MUTED}>
        Érettségi alapszabály: kamat, adókulcs, szavazati arány változásánál mindig figyelj, melyiket kérdezik!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Nettó ↔ Bruttó ÁFA-séma (27% ÁFA, ÁFA-tartalom ≈ 21,26%)
// ─────────────────────────────────────────────────────────────

export function VatNetGrossDiagram() {
  return (
    <svg
      viewBox="0 0 540 242"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Magyar 27%-os ÁFA séma: bruttó = 1,27 · nettó, nettó = bruttó / 1,27, a bruttó ár ÁFA-tartalma körülbelül 21,26%"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Nettó és bruttó ár kapcsolata (27%-os magyar ÁFA)
      </text>

      {/* Aránysáv */}
      <g transform="translate(24, 38)">
        <rect x={0} y={0} width={492} height={88} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

        <text x={16} y={20} fontSize={11} fontWeight={700} fill={MUTED}>
          A bruttó ár felépítése:
        </text>

        {/* Nettó rész: 100 / 127 ≈ 78,74% → 360px */}
        <rect x={16} y={28} width={362} height={36} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.7} />
        <text x={197} y={50} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>
          Nettó ár (a nettó 100%-a ≈ a bruttó 78,74%-a)
        </text>

        {/* ÁFA rész: 27 / 127 ≈ 21,26% → 98px */}
        <rect x={378} y={28} width={98} height={36} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.7} />
        <text x={427} y={44} textAnchor="middle" fontSize={11} fontWeight={800} fill={AMBER}>
          ÁFA (+27%)
        </text>
        <text x={427} y={58} textAnchor="middle" fontSize={10} fontWeight={700} fill={AMBER}>
          ≈ 21,26%
        </text>

        <text x={246} y={79} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          Teljes bruttó ár = Nettó + ÁFA = 127% · Nettó = 1,27 · Nettó
        </text>
      </g>

      {/* Alsó két átváltási doboz */}
      <g transform="translate(24, 138)">
        <rect x={0} y={0} width={238} height={88} rx={11} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
        <text x={14} y={22} fontSize={12} fontWeight={800} fill={TEAL}>
          Nettó → Bruttó (felfelé)
        </text>
        <text x={14} y={45} fontSize={13} fontWeight={700} fill={SLATE}>
          Bruttó = Nettó · 1,27
        </text>
        <text x={14} y={66} fontSize={11} fill={MUTED}>
          Pl. 20 000 Ft · 1,27 = 25 400 Ft
        </text>

        <rect x={254} y={0} width={238} height={88} rx={11} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
        <text x={268} y={22} fontSize={12} fontWeight={800} fill={DARK_PURPLE}>
          Bruttó → Nettó (visszafelé)
        </text>
        <text x={268} y={45} fontSize={13} fontWeight={700} fill={SLATE}>
          Nettó = Bruttó / 1,27
        </text>
        <text x={268} y={66} fontSize={11} fill={MUTED}>
          ÁFA-tartalom: 27 / 127 ≈ 21,26%
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Árrés vs Haszonkulcs (beszerzési vs eladási ár alapja)
// ─────────────────────────────────────────────────────────────

export function MarginVsMarkupDiagram() {
  return (
    <svg
      viewBox="0 0 540 245"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Haszonkulcs és árrés összehasonlítása: 8000 Ft beszerzés és 10000 Ft eladási ár esetén a haszon 2000 Ft, a haszonkulcs 25%, az árrés 20%"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Haszonkulcs vs. Árrés: ugyanaz a 2 000 Ft haszon, két különböző alap!
      </text>

      {/* Közös sáv */}
      <g transform="translate(24, 38)">
        <rect x={0} y={0} width={492} height={74} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <rect x={16} y={16} width={368} height={36} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
        <text x={200} y={39} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>
          Beszerzési ár (B): 8 000 Ft
        </text>

        <rect x={384} y={16} width={92} height={36} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
        <text x={430} y={33} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAL}>
          Haszon (H)
        </text>
        <text x={430} y={47} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAL}>
          2 000 Ft
        </text>

        <text x={246} y={66} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          Eladási ár (E) = B + H = 10 000 Ft
        </text>
      </g>

      {/* Két kártya: Haszonkulcs vs Árrés */}
      <g transform="translate(24, 124)">
        {/* Bal: Haszonkulcs */}
        <rect x={0} y={0} width={238} height={106} rx={11} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
        <text x={14} y={22} fontSize={12.5} fontWeight={800} fill={DARK_PURPLE}>
          Haszonkulcs (alap: B)
        </text>
        <text x={14} y={44} fontSize={12.5} fontWeight={700} fill={SLATE}>
          k = (E − B) / B = H / B
        </text>
        <text x={14} y={66} fontSize={12} fontWeight={800} fill={PURPLE}>
          2 000 / 8 000 = 0,25 = 25%
        </text>
        <text x={14} y={88} fontSize={10.5} fill={MUTED}>
          Eladási ár: E = B · (1 + k)
        </text>

        {/* Jobb: Árrés */}
        <rect x={254} y={0} width={238} height={106} rx={11} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
        <text x={268} y={22} fontSize={12.5} fontWeight={800} fill={AMBER}>
          Árrés (alap: E)
        </text>
        <text x={268} y={44} fontSize={12.5} fontWeight={700} fill={SLATE}>
          m = (E − B) / E = H / E
        </text>
        <text x={268} y={66} fontSize={12} fontWeight={800} fill={AMBER}>
          2 000 / 10 000 = 0,20 = 20%
        </text>
        <text x={268} y={88} fontSize={10.5} fill={MUTED}>
          Mindig kisebb a haszonkulcsnál (m &lt; k)
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Infláció és reálbér: 1 + r_reál = (1 + r_nom) / (1 + i)
// ─────────────────────────────────────────────────────────────

export function InflationRealWageDiagram() {
  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Infláció és reálbér kapcsolata: 1 plusz r reál egyenlő 1 plusz r nominál osztva 1 plusz i. Példa: 15% béremelés és 10% infláció esetén a reálbér +4,55%"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Infláció és reálbér (Fisher-összefüggés)
      </text>

      {/* Középső főképlet doboz */}
      <g transform="translate(24, 34)">
        <rect x={0} y={0} width={492} height={60} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.7} />
        <text x={246} y={26} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_INDIGO}>
          1 + r
          <tspan dy={4} fontSize={10}>
            reál
          </tspan>
          <tspan dy={-4}> = (1 + r</tspan>
          <tspan dy={4} fontSize={10}>
            nom
          </tspan>
          <tspan dy={-4}>) / (1 + i)</tspan>
        </text>
        <text x={246} y={48} textAnchor="middle" fontSize={11} fill={SLATE}>
          A reálérték a vásárlóerő aránya: nominális szorzó osztva az inflációs szorzóval.
        </text>
      </g>

      {/* Számpélda folyamat: +15% nominálbér, 10% infláció */}
      <g transform="translate(24, 108)">
        <rect x={0} y={0} width={148} height={82} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
        <text x={74} y={22} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
          Nominális béremelés
        </text>
        <text x={74} y={44} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
          r
          <tspan dy={3} fontSize={10}>
            nom
          </tspan>
          <tspan dy={-3}> = +15%</tspan>
        </text>
        <text x={74} y={66} textAnchor="middle" fontSize={11} fill={MUTED}>
          Szorzó: × 1,15
        </text>

        {/* Osztás jel */}
        <circle cx={166} cy={41} r={12} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
        <text x={166} y={46} textAnchor="middle" fontSize={15} fontWeight={800} fill={DARK_INDIGO}>
          ÷
        </text>

        <rect x={184} y={0} width={132} height={82} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
        <text x={250} y={22} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
          Infláció (árak)
        </text>
        <text x={250} y={44} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
          i = +10%
        </text>
        <text x={250} y={66} textAnchor="middle" fontSize={11} fill={MUTED}>
          Szorzó: × 1,10
        </text>

        {/* Egyenlőség jel */}
        <circle cx={334} cy={41} r={12} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
        <text x={334} y={46} textAnchor="middle" fontSize={15} fontWeight={800} fill={DARK_INDIGO}>
          =
        </text>

        <rect x={352} y={0} width={140} height={82} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
        <text x={422} y={22} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_PURPLE}>
          Reálbér-szorzó
        </text>
        <text x={422} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={PURPLE}>
          1,15 / 1,10 ≈ 1,0455
        </text>
        <text x={422} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
          r
          <tspan dy={3} fontSize={9.5}>
            reál
          </tspan>
          <tspan dy={-3}> ≈ +4,55%</tspan>
        </text>
      </g>

      <text x={270} y={214} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Figyelem: az egyszerű kivonás (15% − 10% = 5%) csak kis számoknál jó közelítés!
      </text>
      <text x={270} y={232} textAnchor="middle" fontSize={10.6} fill={MUTED}>
        Nagyobb inflációnál vagy emelt szintű feladatban mindig a pontos hányadosképletet használd.
      </text>
    </svg>
  );
}
