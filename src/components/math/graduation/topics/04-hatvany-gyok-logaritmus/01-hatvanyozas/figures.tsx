/** 4.1 Hatványozás és azonosságai – altéma-specifikus ábrák (a közös színpalettával). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const GREEN = '#059669';
const GREEN_BG = '#d1fae5';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';
const DARK_GREEN = '#065f46';

/** Vízszintes kapcsos zárójel x1-től x2-ig; dir = 1: lefelé nyílik, dir = -1: felfelé. */
function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = 10 * dir;
  const m = (x1 + x2) / 2;
  const r = Math.min(6, (x2 - x1) / 4);
  return `M ${x1} ${y} q 0 ${h / 2} ${r} ${h / 2} L ${m - r} ${y + h / 2} q ${r} 0 ${r} ${h / 2} q 0 ${-h / 2} ${r} ${-h / 2} L ${x2 - r} ${y + h / 2} q ${r} 0 ${r} ${-h / 2}`;
}

/** Kis ív-nyíl (x1 → x2) a vonal fölött, a hegy a végponton. */
function jumpArc(x1: number, x2: number, y: number, h: number, color: string) {
  const mx = (x1 + x2) / 2;
  const dir = x2 >= x1 ? 1 : -1;
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${mx} ${y - h} ${x2} ${y}`} fill="none" stroke={color} strokeWidth={1.7} />
      <path d={`M ${x2} ${y} l ${-6 * dir} -5 l ${2 * dir} 7 z`} fill={color} />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Hatvány anatómiája: alap, kitevő, érték
// ─────────────────────────────────────────────────────────────

export function PowerAnatomy({ maxWidth = 440 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 440 185" role="img" aria-label="A hatvány anatómiája: 2 az 5-ödiken egyenlő 32, alap, kitevő és hatványérték" style={{ maxWidth }}>
      {/* Fő doboz: 2⁵ = 32 */}
      <rect x={115} y={44} width={210} height={62} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Alap: 2 */}
      <rect x={135} y={54} width={38} height={42} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={154} y={84} textAnchor="middle" fontSize={26} fontWeight={700} fill={DARK_INDIGO}>
        2
      </text>

      {/* Kitevő: 5 */}
      <rect x={176} y={48} width={24} height={24} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={188} y={66} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_PURPLE}>
        5
      </text>

      {/* Egyenlőségjel */}
      <text x={224} y={84} textAnchor="middle" fontSize={24} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* Hatványérték: 32 */}
      <rect x={246} y={54} width={60} height={42} rx={7} fill={GREEN_BG} stroke={GREEN} strokeWidth={1.6} />
      <text x={276} y={84} textAnchor="middle" fontSize={24} fontWeight={700} fill={DARK_GREEN}>
        32
      </text>

      {/* Mutató vonalak és címkék */}
      <path d="M 154 54 L 154 34 L 84 34" fill="none" stroke={INDIGO} strokeWidth={1.5} />
      <circle cx={154} cy={54} r={2.5} fill={INDIGO} />
      <text x={78} y={38} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        alap (a)
      </text>

      <path d="M 188 48 L 188 20 L 240 20" fill="none" stroke={PURPLE} strokeWidth={1.5} />
      <circle cx={188} cy={48} r={2.5} fill={PURPLE} />
      <text x={246} y={24} textAnchor="start" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        kitevő (n)
      </text>

      <path d="M 306 75 L 336 75" fill="none" stroke={GREEN} strokeWidth={1.5} />
      <circle cx={306} cy={75} r={2.5} fill={GREEN} />
      <text x={342} y={71} textAnchor="start" fontSize={13} fontWeight={700} fill={DARK_GREEN}>
        hatvány-
      </text>
      <text x={342} y={87} textAnchor="start" fontSize={13} fontWeight={700} fill={DARK_GREEN}>
        érték
      </text>

      {/* Szorzat kibontva */}
      <text x={220} y={136} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        2 · 2 · 2 · 2 · 2 = 32
      </text>
      <path d={hBrace(136, 260, 144, 1)} fill="none" stroke={PURPLE} strokeWidth={1.5} />
      <text x={198} y={172} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        5 darab 2-es tényező
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Permanencia-elv lépcsője: 2³ → 2² → 2¹ → 2⁰ → 2⁻¹ → 2⁻²
// ─────────────────────────────────────────────────────────────

export function PermanenceLadder({ maxWidth = 480 }: { maxWidth?: number }) {
  const items = [
    { pow: '2³', val: '8', kind: 'pos' as const },
    { pow: '2²', val: '4', kind: 'pos' as const },
    { pow: '2¹', val: '2', kind: 'pos' as const },
    { pow: '2⁰', val: '1', kind: 'zero' as const },
    { pow: '2⁻¹', val: '1/2', kind: 'neg' as const },
    { pow: '2⁻²', val: '1/4', kind: 'neg' as const },
  ];
  const bw = 56;
  const gap = 18;
  const x0 = 16;
  const width = x0 * 2 + items.length * bw + (items.length - 1) * gap;
  const xOf = (i: number) => x0 + i * (bw + gap);

  return (
    <svg viewBox={`0 0 ${width} 152`} role="img" aria-label="Permanencia-elv lépcsője: a kitevő 1-gyel csökken, az érték feleződik" style={{ maxWidth }}>
      {/* Felső nyilak: ÷ 2 */}
      {items.slice(0, -1).map((_, i) => {
        const x1 = xOf(i) + bw / 2 + 6;
        const x2 = xOf(i + 1) + bw / 2 - 6;
        return (
          <g key={i}>
            {jumpArc(x1, x2, 42, 20, PURPLE)}
            <text x={(x1 + x2) / 2} y={19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
              ÷ 2
            </text>
          </g>
        );
      })}

      {/* Dobozok */}
      {items.map((it, i) => {
        const x = xOf(i);
        const bg = it.kind === 'zero' ? LILAC : it.kind === 'neg' ? ROSE_BG : INDIGO_BG;
        const stroke = it.kind === 'zero' ? PURPLE : it.kind === 'neg' ? ROSE : INDIGO;
        const fg = it.kind === 'zero' ? DARK_PURPLE : it.kind === 'neg' ? DARK_ROSE : DARK_INDIGO;
        return (
          <g key={i}>
            <rect x={x} y={48} width={bw} height={58} rx={7} fill={bg} stroke={stroke} strokeWidth={1.6} />
            <text x={x + bw / 2} y={71} textAnchor="middle" fontSize={15} fontWeight={700} fill={fg}>
              {it.pow}
            </text>
            <line x1={x + 8} y1={79} x2={x + bw - 8} y2={79} stroke={stroke} strokeOpacity={0.35} strokeWidth={1} />
            <text x={x + bw / 2} y={98} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
              {it.val}
            </text>
          </g>
        );
      })}

      {/* Alsó címkék */}
      <text x={xOf(1) + bw / 2} y={130} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        pozitív kitevő
      </text>
      <text x={xOf(3) + bw / 2} y={130} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        nulla
      </text>
      <text x={(xOf(4) + xOf(5) + bw) / 2} y={130} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        negatív kitevő (reciprok!)
      </text>
      <text x={width / 2} y={146} textAnchor="middle" fontSize={11} fill={MUTED}>
        A kitevő mindig 1-gyel csökken → az érték mindig az alappal (2-vel) osztódik
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Előjel-összehasonlítás: (−a)ⁿ vs −aⁿ
// ─────────────────────────────────────────────────────────────

export function SignComparison({ maxWidth = 460 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 460 176" role="img" aria-label="Előjel és zárójel összehasonlítása: mínusz 3 a négyzeten zárójellel és zárójel nélkül" style={{ maxWidth }}>
      {/* Bal kártya: Páros kitevő */}
      <rect x={12} y={12} width={212} height={152} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={118} y={34} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Páros kitevő (n = 2): ELTÉR!
      </text>

      <rect x={24} y={46} width={188} height={48} rx={7} fill={GREEN_BG} stroke={GREEN} strokeWidth={1.5} />
      <text x={118} y={67} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_GREEN}>
        (−3)² = (−3) · (−3) = +9
      </text>
      <text x={118} y={85} textAnchor="middle" fontSize={11} fill={DARK_GREEN}>
        a mínusz jel is az alap része
      </text>

      <rect x={24} y={104} width={188} height={48} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={118} y={125} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_ROSE}>
        −3² = −(3 · 3) = −9
      </text>
      <text x={118} y={143} textAnchor="middle" fontSize={11} fill={DARK_ROSE}>
        előbb hatványozás, aztán ellentett
      </text>

      {/* Jobb kártya: Páratlan kitevő */}
      <rect x={236} y={12} width={212} height={152} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={342} y={34} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Páratlan kitevő (n = 3): EGYEZIK
      </text>

      <rect x={248} y={46} width={188} height={48} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={342} y={67} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_INDIGO}>
        (−3)³ = (−3)·(−3)·(−3) = −27
      </text>
      <text x={342} y={85} textAnchor="middle" fontSize={11} fill={DARK_INDIGO}>
        három negatív szorzata negatív
      </text>

      <rect x={248} y={104} width={188} height={48} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={342} y={125} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_PURPLE}>
        −3³ = −(3 · 3 · 3) = −27
      </text>
      <text x={342} y={143} textAnchor="middle" fontSize={11} fill={DARK_PURPLE}>
        a 3³ = 27 ellentettje −27
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Az 5 hatványazonosság áttekintő táblája
// ─────────────────────────────────────────────────────────────

export function PowerIdentitiesTable({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 480 210" role="img" aria-label="A hatványozás öt azonossága két csoportban: azonos alap és azonos kitevő" style={{ maxWidth }}>
      {/* Bal oszlop: Azonos alap */}
      <rect x={10} y={10} width={235} height={190} rx={10} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={1.5} />
      <rect x={10} y={10} width={235} height={32} rx={10} fill={INDIGO} />
      <text x={127} y={31} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#ffffff">
        AZONOS ALAP (a)
      </text>

      <rect x={20} y={52} width={215} height={40} rx={6} fill="#ffffff" stroke={GRID} />
      <text x={127} y={70} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_INDIGO}>
        aᵐ · aⁿ = aᵐ⁺ⁿ
      </text>
      <text x={127} y={86} textAnchor="middle" fontSize={11} fill={MUTED}>
        szorzás → kitevők összeadása
      </text>

      <rect x={20} y={100} width={215} height={40} rx={6} fill="#ffffff" stroke={GRID} />
      <text x={127} y={118} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_INDIGO}>
        aᵐ / aⁿ = aᵐ⁻ⁿ
      </text>
      <text x={127} y={134} textAnchor="middle" fontSize={11} fill={MUTED}>
        osztás → kitevők kivonása
      </text>

      <rect x={20} y={148} width={215} height={40} rx={6} fill="#ffffff" stroke={GRID} />
      <text x={127} y={166} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_INDIGO}>
        (aᵐ)ⁿ = aᵐ·ⁿ
      </text>
      <text x={127} y={182} textAnchor="middle" fontSize={11} fill={MUTED}>
        hatvány hatványa → kitevők szorzata
      </text>

      {/* Jobb oszlop: Azonos kitevő */}
      <rect x={255} y={10} width={215} height={190} rx={10} fill={LILAC} fillOpacity={0.5} stroke={PURPLE} strokeWidth={1.5} />
      <rect x={255} y={10} width={215} height={32} rx={10} fill={PURPLE} />
      <text x={362} y={31} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#ffffff">
        AZONOS KITEVŐ (n)
      </text>

      <rect x={265} y={52} width={195} height={46} rx={6} fill="#ffffff" stroke={GRID} />
      <text x={362} y={72} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_PURPLE}>
        aⁿ · bⁿ = (a · b)ⁿ
      </text>
      <text x={362} y={90} textAnchor="middle" fontSize={11} fill={MUTED}>
        szorzat hatványa
      </text>

      <rect x={265} y={108} width={195} height={46} rx={6} fill="#ffffff" stroke={GRID} />
      <text x={362} y={128} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_PURPLE}>
        aⁿ / bⁿ = (a / b)ⁿ
      </text>
      <text x={362} y={146} textAnchor="middle" fontSize={11} fill={MUTED}>
        hányados hatványa (b ≠ 0)
      </text>

      <rect x={265} y={162} width={195} height={28} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={362} y={180} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Összegre NEM igaz: (a+b)ⁿ ≠ aⁿ+bⁿ
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Racionális kitevő ↔ gyök híd
// ─────────────────────────────────────────────────────────────

export function RationalPowerBridge({ maxWidth = 460 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 460 182" role="img" aria-label="Racionális kitevő és gyök kapcsolata: a az m per n-ediken egyenlő n-edik gyök a az m-ediken" style={{ maxWidth }}>
      {/* Bal doboz: tört kitevő */}
      <rect x={16} y={22} width={160} height={82} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={96} y={42} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Tört kitevős alak
      </text>
      <text x={78} y={84} textAnchor="middle" fontSize={28} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      {/* Tört kitevő: m / n */}
      <text x={112} y={63} textAnchor="middle" fontSize={15} fontWeight={700} fill={PURPLE}>
        m
      </text>
      <line x1={100} y1={68} x2={124} y2={68} stroke={SLATE} strokeWidth={1.6} />
      <text x={112} y={83} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>
        n
      </text>

      {/* Kétirányú nyíl */}
      <path d="M 186 63 L 264 63" stroke={SLATE} strokeWidth={2} />
      <path d="M 186 63 L 195 57 L 195 69 Z" fill={SLATE} />
      <path d="M 264 63 L 255 57 L 255 69 Z" fill={SLATE} />
      <text x={225} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        a &gt; 0, n ≥ 2
      </text>

      {/* Jobb doboz: gyökös alak */}
      <rect x={274} y={22} width={170} height={82} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={359} y={42} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Gyökös alak
      </text>
      {/* Gyökjel + n + aᵐ */}
      <text x={315} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        n
      </text>
      <path d="M 310 75 L 318 75 L 325 90 L 336 56 L 392 56" fill="none" stroke={DARK_PURPLE} strokeWidth={2} strokeLinejoin="round" />
      <text x={358} y={86} textAnchor="middle" fontSize={24} fontWeight={700} fill={DARK_PURPLE}>
        a
      </text>
      <text x={375} y={73} textAnchor="middle" fontSize={15} fontWeight={700} fill={PURPLE}>
        m
      </text>

      {/* Színmagyarázat */}
      <circle cx={68} cy={122} r={4.5} fill={PURPLE} />
      <text x={78} y={126} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        számláló (m) = hatványkitevő
      </text>
      <circle cx={264} cy={122} r={4.5} fill={ROSE} />
      <text x={274} y={126} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        nevező (n) = gyökkitevő
      </text>

      {/* Példa csík */}
      <rect x={40} y={140} width={380} height={32} rx={7} fill={GREEN_BG} stroke={GREEN} strokeWidth={1.3} />
      <text x={230} y={161} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_GREEN}>
        Példa: 8
        <tspan dy="-5" fontSize={10.5}>2/3</tspan>
        <tspan dy="5"> = (∛8)² = 2² = 4   (előbb gyök, aztán hatvány!)</tspan>
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Közös alapra hozás fája: 4, 8, 16, 32 → 2ᵏ
// ─────────────────────────────────────────────────────────────

export function CommonBaseTree({ maxWidth = 460 }: { maxWidth?: number }) {
  const nodes = [
    { label: '4', pow: '2²', x: 64 },
    { label: '8', pow: '2³', x: 168 },
    { label: '16', pow: '2⁴', x: 272 },
    { label: '32', pow: '2⁵', x: 376 },
  ];
  return (
    <svg viewBox="0 0 440 192" role="img" aria-label="Közös alapra hozás fája: 4, 8, 16 és 32 átírása 2-es alapra" style={{ maxWidth }}>
      {/* Gyökér csúcs */}
      <rect x={165} y={10} width={110} height={34} rx={17} fill={PURPLE} />
      <text x={220} y={32} textAnchor="middle" fontSize={14} fontWeight={700} fill="#ffffff">
        Közös alap: 2
      </text>

      {/* Ágak és csomópontok */}
      {nodes.map((nd, i) => (
        <g key={i}>
          <path d={`M 220 44 L ${nd.x} 72`} stroke={INDIGO} strokeWidth={1.6} strokeOpacity={0.65} />
          <rect x={nd.x - 36} y={72} width={72} height={50} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
          <text x={nd.x} y={93} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_INDIGO}>
            {nd.label}
          </text>
          <text x={nd.x} y={113} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PURPLE}>
            = {nd.pow}
          </text>
        </g>
      ))}

      {/* Alkalmazási példa */}
      <rect x={20} y={138} width={400} height={42} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={220} y={156} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        16³ · 8⁻² = (2⁴)³ · (2³)⁻² = 2¹² · 2⁻⁶ = 2⁶ = 64
      </text>
      <text x={220} y={172} textAnchor="middle" fontSize={11} fill={MUTED}>
        Ugyanígy: 9, 27, 81 → 3-as alap;   25, 125 → 5-ös alap;   0,5 = 2⁻¹
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Értelmezési tartomány táblázata (mikor kell a > 0?)
// ─────────────────────────────────────────────────────────────

export function DomainTable({ maxWidth = 480 }: { maxWidth?: number }) {
  const rows = [
    { kind: 'Pozitív egész (n ∈ ℕ⁺)', domain: 'minden valós a ∈ ℝ', ex: '(−2)³ = −8,   0⁴ = 0', ok: true },
    { kind: 'Nulla kitevő (a⁰)', domain: 'a ≠ 0', ex: '(−5)⁰ = 1,   0⁰ nem ért.', ok: true },
    { kind: 'Negatív egész (a⁻ⁿ)', domain: 'a ≠ 0', ex: '(−2)⁻³ = −1/8,   0⁻² tilos', ok: true },
    { kind: 'Pozitív tört (aᵐ/ⁿ)', domain: 'a > 0  (esetleg a ≥ 0)', ex: '8²/³ = 4,   (−8)²/³ tilos!', ok: false },
    { kind: 'Negatív tört / irrac.', domain: 'szigorúan a > 0', ex: '', ok: false },
  ];
  // Figyelem: a rows utolsó elemében NE legyen nyers ^! Javítjuk a szövegben Unicode-ra / tspan-ra.
  return (
    <svg viewBox="0 0 480 212" role="img" aria-label="A hatványozás értelmezési tartománya a kitevő típusától függően" style={{ maxWidth }}>
      {/* Fejléc */}
      <rect x={8} y={8} width={464} height={30} rx={6} fill={SLATE} />
      <text x={18} y={27} fontSize={12} fontWeight={700} fill="#ffffff">
        Kitevő típusa
      </text>
      <text x={196} y={27} fontSize={12} fontWeight={700} fill="#ffffff">
        Alap feltétele
      </text>
      <text x={338} y={27} fontSize={12} fontWeight={700} fill="#ffffff">
        Példa / tilalom
      </text>

      {rows.map((r, i) => {
        const y = 42 + i * 33;
        const bg = i >= 3 ? ROSE_BG : i % 2 === 0 ? '#f8fafc' : '#ffffff';
        const domColor = i >= 3 ? DARK_ROSE : DARK_INDIGO;
        return (
          <g key={i}>
            <rect x={8} y={y} width={464} height={30} rx={4} fill={bg} stroke={GRID} strokeWidth={1} />
            <text x={18} y={y + 19} fontSize={11.5} fontWeight={700} fill={SLATE}>
              {r.kind}
            </text>
            <text x={196} y={y + 19} fontSize={11.5} fontWeight={700} fill={domColor}>
              {r.domain}
            </text>
            {i < 4 ? (
              <text x={338} y={y + 19} fontSize={11} fill={SLATE}>
                {r.ex}
              </text>
            ) : (
              <text x={338} y={y + 19} fontSize={11} fill={SLATE}>
                4
                <tspan dy="-4" fontSize={8.5}>−1/2</tspan>
                <tspan dy="4"> = 1/2,   2</tspan>
                <tspan dy="-4" fontSize={8.5}>√2</tspan>
                <tspan dy="4"> ≈ 2,665</tspan>
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Irracionális kitevő közelítése: 2^(√2) közrefogása
// ─────────────────────────────────────────────────────────────

export function IrrationalPowerApprox({ maxWidth = 480 }: { maxWidth?: number }) {
  // Számegyenes a [2,62 ; 2,84] szakaszon
  const xMin = 36;
  const xMax = 444;
  const vMin = 2.62;
  const vMax = 2.84;
  const xOf = (v: number) => xMin + ((v - vMin) / (vMax - vMin)) * (xMax - xMin);

  const xTarget = xOf(2.66514);
  const leftPts = [
    { v: 2.639, exp: '1,4', yOff: -24 },
    { v: 2.657, exp: '1,41', yOff: -48 },
  ];
  const rightPts = [
    { v: 2.828, exp: '1,5', yOff: -24 },
    { v: 2.676, exp: '1,42', yOff: -48 },
  ];

  return (
    <svg viewBox="0 0 480 176" role="img" aria-label="2 a négyzetgyök 2-ediken közelítése alulról és felülről racionális kitevőjű hatványokkal" style={{ maxWidth }}>
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Közrefogás: 2
        <tspan dy="-4" fontSize={10}>1,4</tspan>
        <tspan dy="4"> &lt; 2</tspan>
        <tspan dy="-4" fontSize={10}>1,41</tspan>
        <tspan dy="4"> &lt; … &lt; 2</tspan>
        <tspan dy="-4" fontSize={10}>√2</tspan>
        <tspan dy="4"> &lt; … &lt; 2</tspan>
        <tspan dy="-4" fontSize={10}>1,42</tspan>
        <tspan dy="4"> &lt; 2</tspan>
        <tspan dy="-4" fontSize={10}>1,5</tspan>
      </text>

      {/* Intervallum sávok */}
      <rect x={xOf(2.639)} y={98} width={xOf(2.828) - xOf(2.639)} height={12} rx={6} fill={INDIGO_BG} />
      <rect x={xOf(2.657)} y={100} width={xOf(2.676) - xOf(2.657)} height={8} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={1} />

      {/* Számegyenes */}
      <line x1={20} y1={104} x2={460} y2={104} stroke={SLATE} strokeWidth={1.8} />
      <path d="M 460 104 L 452 99 L 452 109 Z" fill={SLATE} />

      {/* Bal (alulról közelítő) pontok */}
      {leftPts.map((p, i) => {
        const x = xOf(p.v);
        return (
          <g key={`l-${i}`}>
            <line x1={x} y1={104} x2={x} y2={104 + p.yOff + 10} stroke={INDIGO} strokeWidth={1.3} strokeDasharray="3 2" />
            <circle cx={x} cy={104} r={4} fill={INDIGO} />
            <text x={x} y={104 + p.yOff} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
              2
              <tspan dy="-4" fontSize={8.5}>{p.exp}</tspan>
              <tspan dy="4"> ≈ {String(p.v).replace('.', ',')}</tspan>
            </text>
          </g>
        );
      })}

      {/* Jobb (felülről közelítő) pontok */}
      {rightPts.map((p, i) => {
        const x = xOf(p.v);
        return (
          <g key={`r-${i}`}>
            <line x1={x} y1={104} x2={x} y2={104 + p.yOff + 10} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 2" />
            <circle cx={x} cy={104} r={4} fill={ROSE} />
            <text x={x} y={104 + p.yOff} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
              2
              <tspan dy="-4" fontSize={8.5}>{p.exp}</tspan>
              <tspan dy="4"> ≈ {String(p.v).replace('.', ',')}</tspan>
            </text>
          </g>
        );
      })}

      {/* Célpont: 2^(√2) */}
      <line x1={xTarget} y1={104} x2={xTarget} y2={132} stroke={PURPLE} strokeWidth={2} />
      <circle cx={xTarget} cy={104} r={5.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
      <rect x={xTarget - 62} y={132} width={124} height={32} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={xTarget} y={153} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        2
        <tspan dy="-4" fontSize={9.5}>√2</tspan>
        <tspan dy="4"> ≈ 2,66514…</tspan>
      </text>
    </svg>
  );
}
