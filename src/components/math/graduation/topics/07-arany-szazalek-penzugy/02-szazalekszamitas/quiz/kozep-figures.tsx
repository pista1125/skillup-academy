/** 7.2 Százalékszámítás – középszintű kvíz segítő ábrák (megoldást nem árulnak el, 0 nyers ^ és _). */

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

/** 1. Árcédula / egyetlen változás (eredeti → változás → új) */
export function QuizPriceTagPrompt({
  original,
  change,
  finalPrice,
  positive = false,
}: {
  original: string;
  change: string;
  finalPrice: string;
  positive?: boolean;
}) {
  const accent = positive ? TEAL : ROSE;
  const accentBg = positive ? TEAL_BG : ROSE_BG;
  return (
    <svg
      viewBox="0 0 460 124"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Árváltozás sémája: eredeti ár ${original}, változás ${change}, új ár ${finalPrice}`}
    >
      <rect x={10} y={10} width={440} height={104} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={28} y={34} width={128} height={56} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={92} y={55} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Eredeti ár (100%)
      </text>
      <text x={92} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        {original}
      </text>

      <line x1={164} y1={62} x2={288} y2={62} stroke={accent} strokeWidth={2.4} />
      <polygon points="296,62 284,56 284,68" fill={accent} />
      <rect x={192} y={34} width={76} height={24} rx={6} fill={accentBg} stroke={accent} strokeWidth={1.3} />
      <text x={230} y={50} textAnchor="middle" fontSize={12} fontWeight={800} fill={accent}>
        {change}
      </text>

      <rect x={304} y={34} width={128} height={56} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={368} y={55} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Új ár
      </text>
      <text x={368} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        {finalPrice}
      </text>
    </svg>
  );
}

/** 2. Egymás utáni két változás láncábrája */
export function QuizSuccessiveChainPrompt({
  start,
  step1,
  step2,
  end = '?',
}: {
  start: string;
  step1: string;
  step2: string;
  end?: string;
}) {
  return (
    <svg
      viewBox="0 0 480 128"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Egymás utáni változások: ${start}, majd ${step1}, majd ${step2}, végeredmény ${end}`}
    >
      <rect x={8} y={10} width={464} height={108} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <rect x={22} y={38} width={98} height={52} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={71} y={58} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        Kezdő érték
      </text>
      <text x={71} y={77} textAnchor="middle" fontSize={13} fontWeight={800} fill={INDIGO}>
        {start}
      </text>

      <line x1={124} y1={64} x2={176} y2={64} stroke={TEAL} strokeWidth={2.2} />
      <polygon points="184,64 173,58 173,70" fill={TEAL} />
      <rect x={126} y={34} width={54} height={22} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={153} y={49} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAL}>
        {step1}
      </text>

      <rect x={188} y={38} width={96} height={52} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={236} y={58} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        Köztes érték
      </text>
      <text x={236} y={77} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
        ...
      </text>

      <line x1={288} y1={64} x2={340} y2={64} stroke={ROSE} strokeWidth={2.2} />
      <polygon points="348,64 337,58 337,70" fill={ROSE} />
      <rect x={290} y={34} width={54} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={317} y={49} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
        {step2}
      </text>

      <rect x={352} y={38} width={104} height={52} rx={9} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={404} y={58} textAnchor="middle" fontSize={10} fontWeight={700} fill={AMBER}>
        Végső érték
      </text>
      <text x={404} y={77} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={SLATE}>
        {end}
      </text>
    </svg>
  );
}

/** 3. ÁFA számla-séma (Nettó + ÁFA = Bruttó) */
export function QuizVatReceiptPrompt({
  netto,
  vatRate,
  brutto,
}: {
  netto: string;
  vatRate: string;
  brutto: string;
}) {
  return (
    <svg
      viewBox="0 0 460 132"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`ÁFA számla séma: nettó ${netto}, ÁFA kulcs ${vatRate}, bruttó ${brutto}`}
    >
      <rect x={14} y={10} width={432} height={112} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={230} y={30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Számlaösszesítő (ÁFA-kulcs: {vatRate})
      </text>

      <rect x={32} y={42} width={132} height={62} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={98} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Nettó ár (100%)
      </text>
      <text x={98} y={87} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        {netto}
      </text>

      <text x={182} y={78} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        +
      </text>

      <rect x={198} y={42} width={86} height={62} rx={9} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={241} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        ÁFA
      </text>
      <text x={241} y={87} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={AMBER}>
        +{vatRate}
      </text>

      <text x={300} y={78} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        =
      </text>

      <rect x={316} y={42} width={114} height={62} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={373} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Bruttó ár
      </text>
      <text x={373} y={87} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        {brutto}
      </text>
    </svg>
  );
}

/** 4. Két százalékos adat összehasonlítása (százalékpont / százalék) */
export function QuizBarComparePrompt({
  label1,
  val1,
  label2,
  val2,
  h1,
  h2,
}: {
  label1: string;
  val1: string;
  label2: string;
  val2: string;
  h1: number;
  h2: number;
}) {
  const baseY = 128;
  return (
    <svg
      viewBox="0 0 360 154"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Két százalékos érték összehasonlítása: ${label1} ${val1}, ${label2} ${val2}`}
    >
      <rect x={10} y={8} width={340} height={138} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <line x1={48} y1={baseY} x2={312} y2={baseY} stroke={SLATE} strokeWidth={1.6} />

      <rect x={86} y={baseY - h1} width={64} height={h1} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={118} y={baseY - h1 - 7} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>
        {val1}
      </text>
      <text x={118} y={142} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        {label1}
      </text>

      <rect x={210} y={baseY - h2} width={64} height={h2} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={242} y={baseY - h2 - 7} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={TEAL}>
        {val2}
      </text>
      <text x={242} y={142} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        {label2}
      </text>

      <text x={180} y={76} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
        ?
      </text>
    </svg>
  );
}

/** 5. Rész–egész aránysáv */
export function QuizPartWholeBarPrompt({
  wholeLabel,
  partLabel,
  partFraction,
}: {
  wholeLabel: string;
  partLabel: string;
  partFraction: number;
}) {
  const barW = 380;
  const partW = Math.max(44, Math.min(barW - 44, Math.round(barW * partFraction)));
  return (
    <svg
      viewBox="0 0 440 110"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Rész és egész aránysáv: teljes ${wholeLabel}, kiemelt rész ${partLabel}`}
    >
      <rect x={10} y={10} width={420} height={90} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={220} y={30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Teljes mennyiség (100%): {wholeLabel}
      </text>
      <rect x={30} y={42} width={barW} height={38} rx={7} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={30} y={42} width={partW} height={38} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={30 + partW / 2} y={66} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_PURPLE}>
        {partLabel}
      </text>
      <text x={30 + partW + (barW - partW) / 2} y={66} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        maradék
      </text>
    </svg>
  );
}
