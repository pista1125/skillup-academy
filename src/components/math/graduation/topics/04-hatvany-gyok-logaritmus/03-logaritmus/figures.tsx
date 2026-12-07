/** 4.3 A logaritmus és azonosságai – 8 egyedi SVG-ábra a közös érettségi színpalettával. */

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

/** 1. Logaritmus ↔ hatvány átváltó séma: logₐ b = c ⇔ aᶜ = b */
export function LogPowerConvertFigure() {
  return (
    <svg viewBox="0 0 560 225" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="Logaritmus és hatvány átváltása: logₐ b = c pontosan akkor, ha aᶜ = b">
      {/* Cím */}
      <text x={280} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A logaritmus nem más, mint a keresett kitevő!
      </text>

      {/* Bal oldali kártya: logaritmus */}
      <rect x={24} y={38} width={220} height={116} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={134} y={58} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        LOGARITMUSOS ALAK
      </text>
      <text x={134} y={100} textAnchor="middle" fontSize={26} fontWeight={800} fill={DARK_PURPLE}>
        log
        <tspan dy={7} fontSize={17} fill={INDIGO}>a</tspan>
        <tspan dy={-7} fontSize={26} fill={TEAL}> b</tspan>
        <tspan fontSize={24} fill={SLATE}> = </tspan>
        <tspan fontSize={26} fill={ROSE}>c</tspan>
      </text>
      {/* Szerep címkék */}
      <text x={92} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>alap</text>
      <text x={134} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>szám</text>
      <text x={182} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>kitevő</text>

      {/* Középső ekvivalencia-nyíl */}
      <line x1={254} y1={90} x2={306} y2={90} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={254} y1={100} x2={306} y2={100} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="252,95 262,86 262,104" fill={PURPLE} />
      <polygon points="308,95 298,86 298,104" fill={PURPLE} />
      <text x={280} y={76} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        ekvivalens
      </text>

      {/* Jobb oldali kártya: hatvány */}
      <rect x={316} y={38} width={220} height={116} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={426} y={58} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        HATVÁNYOS ALAK
      </text>
      <text x={426} y={102} textAnchor="middle" fontSize={28} fontWeight={800} fill={INDIGO}>
        a
        <tspan dy={-11} fontSize={18} fill={ROSE}>c</tspan>
        <tspan dy={11} fontSize={24} fill={SLATE}> = </tspan>
        <tspan fontSize={28} fill={TEAL}>b</tspan>
      </text>
      <text x={387} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>alap</text>
      <text x={412} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>kitevő</text>
      <text x={463} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>eredmény</text>

      {/* Alsó konkrét példasáv */}
      <rect x={44} y={168} width={472} height={42} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={280} y={193} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Példa:{' '}
        <tspan fill={DARK_PURPLE}>log</tspan>
        <tspan dy={4} fontSize={10.5} fill={INDIGO}>2</tspan>
        <tspan dy={-4} fill={TEAL}> 8</tspan>
        <tspan fill={SLATE}> = </tspan>
        <tspan fill={ROSE}>3</tspan>
        <tspan fill={MUTED}>   ⇔   </tspan>
        <tspan fill={INDIGO}>2</tspan>
        <tspan dy={-5} fontSize={10.5} fill={ROSE}>3</tspan>
        <tspan dy={5} fill={SLATE}> = </tspan>
        <tspan fill={TEAL}>8</tspan>
        <tspan fill={MUTED} fontSize={11.5} fontWeight={500}>  („Hanyadikra emeljem a 2-t, hogy 8 legyen?”)</tspan>
      </text>
    </svg>
  );
}

/** 2. Értelmezési feltételek kártya: a > 0, a ≠ 1, b > 0 */
export function LogDomainCardFigure() {
  return (
    <svg viewBox="0 0 560 220" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="A logaritmus értelmezési feltételei: az alap pozitív és nem 1, az argumentum pozitív">
      {/* Felső feltételsáv */}
      <rect x={20} y={14} width={520} height={64} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={280} y={35} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Mikor létezik log
        <tspan dy={3} fontSize={9.5}>a</tspan>
        <tspan dy={-3}> b a valós számok halmazán?</tspan>
      </text>
      {/* Három feltétel-pill */}
      <rect x={44} y={44} width={136} height={24} rx={12} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <text x={112} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>alap: a &gt; 0</text>

      <rect x={212} y={44} width={136} height={24} rx={12} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <text x={280} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>alap: a ≠ 1</text>

      <rect x={380} y={44} width={136} height={24} rx={12} fill="#ffffff" stroke={TEAL} strokeWidth={1.2} />
      <text x={448} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>szám: b &gt; 0</text>

      {/* Bal kártya: ÉRTELMEZETT */}
      <rect x={20} y={92} width={250} height={114} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={145} y={113} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        ✓ ÉRTELMEZETT
      </text>
      <text x={38} y={136} fontSize={12} fill={SLATE} fontWeight={600}>
        • log<tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}> 16 = 4   (a = 2, b = 16)</tspan>
      </text>
      <text x={38} y={160} fontSize={12} fill={SLATE} fontWeight={600}>
        • log<tspan dy={3} fontSize={9}>1/2</tspan><tspan dy={-3}> 4 = −2   (0 &lt; a &lt; 1 szabad!)</tspan>
      </text>
      <text x={38} y={184} fontSize={12} fill={SLATE} fontWeight={600}>
        • log<tspan dy={3} fontSize={9}>3</tspan><tspan dy={-3}> (1/9) = −2  (eredmény lehet negatív!)</tspan>
      </text>

      {/* Jobb kártya: NEM ÉRTELMEZETT */}
      <rect x={290} y={92} width={250} height={114} rx={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={415} y={113} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        ✗ NEM ÉRTELMEZETT
      </text>
      <text x={306} y={136} fontSize={12} fill={SLATE} fontWeight={600}>
        • log<tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}> 5  (mert 1ˣ mindig 1, sosem 5)</tspan>
      </text>
      <text x={306} y={160} fontSize={12} fill={SLATE} fontWeight={600}>
        • log<tspan dy={3} fontSize={9}>3</tspan><tspan dy={-3}> 0  (mert 3ˣ &gt; 0 minden x-re)</tspan>
      </text>
      <text x={306} y={184} fontSize={12} fill={SLATE} fontWeight={600}>
        • log<tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}> (−8) és log</tspan><tspan dy={3} fontSize={9}>−2</tspan><tspan dy={-3}> 8  (negatív tiltott)</tspan>
      </text>
    </svg>
  );
}

/** 3. Nevezetes értékek és a két definíciós azonosság */
export function LogNotableValuesFigure() {
  const cards = [
    { x: 20, formula: 'logₐ 1 = 0', reason: 'mert a⁰ = 1', ex: 'lg 1 = 0,  ln 1 = 0', bg: LILAC, border: PURPLE, ink: DARK_PURPLE },
    { x: 200, formula: 'logₐ a = 1', reason: 'mert a¹ = a', ex: 'lg 10 = 1,  ln e = 1', bg: INDIGO_BG, border: INDIGO, ink: DARK_INDIGO },
    { x: 380, formula: 'logₐ (1/a) = −1', reason: 'mert a⁻¹ = 1/a', ex: 'log₂ (1/2) = −1', bg: TEAL_BG, border: TEAL, ink: TEAL },
  ];
  return (
    <svg viewBox="0 0 560 205" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="A logaritmus nevezetes értékei és két definíciós azonossága">
      {cards.map((c) => (
        <g key={c.formula}>
          <rect x={c.x} y={14} width={162} height={96} rx={12} fill={c.bg} stroke={c.border} strokeWidth={1.5} />
          <text x={c.x + 81} y={44} textAnchor="middle" fontSize={17} fontWeight={800} fill={c.ink}>
            {c.formula}
          </text>
          <text x={c.x + 81} y={69} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
            {c.reason}
          </text>
          <text x={c.x + 81} y={93} textAnchor="middle" fontSize={11} fill={MUTED}>
            {c.ex}
          </text>
        </g>
      ))}

      {/* Alsó sáv: két definíciós azonosság */}
      <rect x={20} y={126} width={522} height={64} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.4} strokeDasharray="5 3" />
      <text x={281} y={147} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Két definíciós visszahelyettesítés („kiütik egymást”):
      </text>
      <text x={152} y={174} textAnchor="middle" fontSize={15} fontWeight={800} fill={INDIGO}>
        a<tspan dy={-6} fontSize={11}>logₐ b</tspan><tspan dy={6}> = b   (b &gt; 0)</tspan>
      </text>
      <line x1={281} y1={154} x2={281} y2={182} stroke={GRID} strokeWidth={1.6} />
      <text x={410} y={174} textAnchor="middle" fontSize={15} fontWeight={800} fill={PURPLE}>
        log<tspan dy={4} fontSize={11}>a</tspan><tspan dy={-4}> (aˣ) = x   (minden x ∈ ℝ)</tspan>
      </text>
    </svg>
  );
}

/** 4. Tízes (lg) és természetes (ln) logaritmus + számológépes áttérés */
export function LogSpecialCalcFigure() {
  return (
    <svg viewBox="0 0 560 220" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="Tízes és természetes logaritmus, valamint tetszőleges alap kiszámítása számológéppel">
      {/* Bal: lg */}
      <rect x={20} y={14} width={250} height={96} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <rect x={36} y={26} width={44} height={26} rx={6} fill={INDIGO} />
      <text x={58} y={44} textAnchor="middle" fontSize={13} fontWeight={800} fill="#ffffff">log</text>
      <text x={92} y={43} fontSize={14} fontWeight={800} fill={DARK_INDIGO}>Tízes alapú: lg x</text>
      <text x={36} y={73} fontSize={13} fontWeight={600} fill={SLATE}>lg x = log₁₀ x  (alap = 10)</text>
      <text x={36} y={94} fontSize={11.5} fill={MUTED}>lg 100 = 2,   lg 0,001 = −3</text>

      {/* Jobb: ln */}
      <rect x={290} y={14} width={250} height={96} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <rect x={306} y={26} width={44} height={26} rx={6} fill={TEAL} />
      <text x={328} y={44} textAnchor="middle" fontSize={13} fontWeight={800} fill="#ffffff">ln</text>
      <text x={362} y={43} fontSize={14} fontWeight={800} fill={TEAL}>Természetes: ln x</text>
      <text x={306} y={73} fontSize={13} fontWeight={600} fill={SLATE}>ln x = logₑ x  (e ≈ 2,71828)</text>
      <text x={306} y={94} fontSize={11.5} fill={MUTED}>ln e = 1,   ln (e³) = 3,   ln 1 = 0</text>

      {/* Alsó kártya: Számológépes áttérés */}
      <rect x={20} y={124} width={520} height={82} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={280} y={146} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Tetszőleges alap kiszámítása számológéppel (ha nincs log□■ gomb):
      </text>
      <text x={190} y={180} textAnchor="middle" fontSize={17} fontWeight={800} fill={DARK_PURPLE}>
        log<tspan dy={4} fontSize={12}>a</tspan><tspan dy={-4}> b  =  lg b / lg a  =  ln b / ln a</tspan>
      </text>
      <rect x={378} y={156} width={144} height={38} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
      <text x={450} y={172} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>log₂ 5 ≈ lg 5 / lg 2</text>
      <text x={450} y={187} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>≈ 0,699 / 0,301 ≈ 2,32</text>
    </svg>
  );
}

/** 5. A 3 fő logaritmus-azonosság párhuzama a hatványazonosságokkal */
export function LogIdentitiesParallelFigure() {
  const rows = [
    {
      y: 44,
      label: 'Szorzat → Összeg',
      pow: 'aˣ · aʸ = aˣ⁺ʸ',
      log: 'logₐ (x · y) = logₐ x + logₐ y',
      bg: LILAC,
      border: PURPLE,
      ink: DARK_PURPLE,
    },
    {
      y: 108,
      label: 'Hányados → Különbség',
      pow: 'aˣ / aʸ = aˣ⁻ʸ',
      log: 'logₐ (x / y) = logₐ x − logₐ y',
      bg: INDIGO_BG,
      border: INDIGO,
      ink: DARK_INDIGO,
    },
    {
      y: 172,
      label: 'Hatvány → Szorzó',
      pow: '(aˣ)ᵏ = aᵏ·ˣ',
      log: 'logₐ (xᵏ) = k · logₐ x',
      bg: TEAL_BG,
      border: TEAL,
      ink: TEAL,
    },
  ];
  return (
    <svg viewBox="0 0 560 242" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="A három fő logaritmus-azonosság párhuzama a hatványazonosságokkal">
      <text x={118} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
        HATVÁNYOZÁS
      </text>
      <text x={392} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        LOGARITMUS  (a &gt; 0, a ≠ 1, x &gt; 0, y &gt; 0)
      </text>

      {rows.map((r) => (
        <g key={r.label}>
          {/* Bal doboz */}
          <rect x={20} y={r.y} width={196} height={50} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
          <text x={118} y={r.y + 30} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
            {r.pow}
          </text>

          {/* Nyíl */}
          <line x1={222} y1={r.y + 25} x2={248} y2={r.y + 25} stroke={r.border} strokeWidth={2} />
          <polygon points={`252,${r.y + 25} 244,${r.y + 20} 244,${r.y + 30}`} fill={r.border} />

          {/* Jobb doboz */}
          <rect x={256} y={r.y} width={284} height={50} rx={10} fill={r.bg} stroke={r.border} strokeWidth={1.5} />
          <text x={398} y={r.y + 18} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
            {r.label}
          </text>
          <text x={398} y={r.y + 39} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={r.ink}>
            {r.log}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 6. „Tilos szétbontani!” figyelmeztető kártya */
export function LogForbiddenCardFigure() {
  const traps = [
    {
      y: 44,
      wrong: 'logₐ (x + y)  ≠  logₐ x + logₐ y',
      counter: 'Ellenpélda: log₂ (4 + 4) = log₂ 8 = 3,  de  log₂ 4 + log₂ 4 = 2 + 2 = 4',
    },
    {
      y: 106,
      wrong: 'logₐ x / logₐ y  ≠  logₐ (x / y)',
      counter: 'Ellenpélda: log₂ 8 / log₂ 2 = 3 / 1 = 3,  de  log₂ (8 / 2) = log₂ 4 = 2',
    },
    {
      y: 168,
      wrong: '(logₐ x)²  ≠  2 · logₐ x',
      counter: 'Ellenpélda: (log₂ 8)² = 3² = 9,  de  2 · log₂ 8 = 2 · 3 = 6',
    },
  ];
  return (
    <svg viewBox="0 0 560 232" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="Három gyakori tilos logaritmus-átalakítás ellenpéldákkal">
      <rect x={16} y={10} width={528} height={212} rx={14} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={280} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
        ⚠ TILOS SZÉTBONTANI! – A 3 leggyakoribb érettségi tévhit
      </text>

      {traps.map((t) => (
        <g key={t.wrong}>
          <rect x={30} y={t.y} width={500} height={50} rx={9} fill="#ffffff" stroke={ROSE} strokeWidth={1.2} />
          <text x={280} y={t.y + 21} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
            ✗  {t.wrong}
          </text>
          <text x={280} y={t.y + 40} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
            {t.counter}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 7. Alapváltási képlet és következményei (Emelt) */
export function LogBaseChangeFigure() {
  return (
    <svg viewBox="0 0 560 225" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="Alapváltási képlet és három fontos következménye">
      {/* Fő képlet kártya */}
      <rect x={70} y={12} width={420} height={72} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={280} y={33} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        ALAPVÁLTÁSI KÉPLET  (a, b, c &gt; 0;  a, c ≠ 1)
      </text>
      <text x={280} y={66} textAnchor="middle" fontSize={20} fontWeight={800} fill={DARK_PURPLE}>
        log<tspan dy={4} fontSize={13}>a</tspan><tspan dy={-4}> b  =  log</tspan>
        <tspan dy={4} fontSize={13} fill={INDIGO}>c</tspan>
        <tspan dy={-4}> b  /  log</tspan>
        <tspan dy={4} fontSize={13} fill={INDIGO}>c</tspan>
        <tspan dy={-4}> a</tspan>
      </text>

      {/* 3 leágazó nyíl */}
      <line x1={140} y1={84} x2={98} y2={112} stroke={PURPLE} strokeWidth={1.6} />
      <line x1={280} y1={84} x2={280} y2={112} stroke={PURPLE} strokeWidth={1.6} />
      <line x1={420} y1={84} x2={462} y2={112} stroke={PURPLE} strokeWidth={1.6} />

      {/* 1. következmény: reciprok */}
      <rect x={16} y={114} width={166} height={96} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={99} y={134} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        1. Reciprok-szabály
      </text>
      <text x={99} y={162} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        log<tspan dy={3} fontSize={10}>a</tspan><tspan dy={-3}> b = 1 / log</tspan><tspan dy={3} fontSize={10}>b</tspan><tspan dy={-3}> a</tspan>
      </text>
      <text x={99} y={182} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        (b ≠ 1 esetén)
      </text>
      <text x={99} y={199} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        log₈ 2 = 1 / log₂ 8 = 1/3
      </text>

      {/* 2. következmény: láncszabály */}
      <rect x={197} y={114} width={166} height={96} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={280} y={134} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        2. Láncszabály
      </text>
      <text x={280} y={162} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={TEAL}>
        log<tspan dy={3} fontSize={10}>a</tspan><tspan dy={-3}> b · log</tspan><tspan dy={3} fontSize={10}>b</tspan><tspan dy={-3}> c = log</tspan><tspan dy={3} fontSize={10}>a</tspan><tspan dy={-3}> c</tspan>
      </text>
      <text x={280} y={182} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        („b kiesik középről”)
      </text>
      <text x={280} y={199} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        log₂ 3 · log₃ 8 = log₂ 8 = 3
      </text>

      {/* 3. következmény: alap hatványa */}
      <rect x={378} y={114} width={166} height={96} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={461} y={134} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        3. Alap hatványa
      </text>
      <text x={461} y={162} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={AMBER}>
        log(aᵏ) b = (1/k) · logₐ b
      </text>
      <text x={461} y={182} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        (k ≠ 0, kitevő a nevezőbe!)
      </text>
      <text x={461} y={199} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        log₉ 5 = (1/2) · log₃ 5
      </text>
    </svg>
  );
}

/** 8. Logaritmikus skála a való életben: 10× változás → +1 egység */
export function LogScaleRealWorldFigure() {
  const ticks = [
    { x: 64, pow: '10⁰ = 1', lg: '0' },
    { x: 172, pow: '10¹ = 10', lg: '1' },
    { x: 280, pow: '10² = 100', lg: '2' },
    { x: 388, pow: '10³ = 1000', lg: '3' },
    { x: 496, pow: '10⁴ = 10 000', lg: '4' },
  ];
  return (
    <svg viewBox="0 0 560 220" className="w-full max-w-[540px] mx-auto block" role="img" aria-label="Logaritmikus skála: minden tízszeres szorzás plusz egy egység a logaritmuson, példák a pH, Richter és decibel skáláról">
      <text x={280} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Logaritmikus skála: 10-szeres szorzás → +1 lépés a logaritmuson
      </text>

      {/* Tengely */}
      <line x1={40} y1={72} x2={526} y2={72} stroke={PURPLE} strokeWidth={2.4} />
      <polygon points="532,72 522,67 522,77" fill={PURPLE} />

      {/* Ugró ívek (×10) */}
      {[0, 1, 2, 3].map((i) => {
        const x1 = ticks[i].x + 6;
        const x2 = ticks[i + 1].x - 6;
        const mx = (x1 + x2) / 2;
        return (
          <g key={i}>
            <path d={`M ${x1} 66 Q ${mx} 38 ${x2} 66`} fill="none" stroke={INDIGO} strokeWidth={1.4} strokeDasharray="3 2" />
            <text x={mx} y={48} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>×10</text>
          </g>
        );
      })}

      {/* Osztáspontok */}
      {ticks.map((t) => (
        <g key={t.lg}>
          <circle cx={t.x} cy={72} r={5} fill={PURPLE} />
          <text x={t.x} y={92} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>{t.pow}</text>
          <text x={t.x} y={109} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>lg = {t.lg}</text>
        </g>
      ))}

      {/* Három alkalmazási kártya */}
      <rect x={20} y={128} width={164} height={78} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={102} y={148} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>pH-skála (kémia)</text>
      <text x={102} y={168} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>pH = −lg [H⁺]</text>
      <text x={102} y={188} textAnchor="middle" fontSize={10.5} fill={MUTED}>pH 4 → 10× savasabb mint pH 5</text>

      <rect x={198} y={128} width={164} height={78} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={280} y={148} textAnchor="middle" fontSize={12} fontWeight={800} fill={AMBER}>Richter-skála</text>
      <text x={280} y={168} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>M = lg (A / A₀)</text>
      <text x={280} y={188} textAnchor="middle" fontSize={10.5} fill={MUTED}>+1 magnitúdó = 10× amplitúdó</text>

      <rect x={376} y={128} width={164} height={78} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={458} y={148} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>Decibel (hang)</text>
      <text x={458} y={168} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>L = 10 · lg (I / I₀)</text>
      <text x={458} y={188} textAnchor="middle" fontSize={10.5} fill={MUTED}>+10 dB = 10× hangintenzitás</text>
    </svg>
  );
}
