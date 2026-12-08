/** 7.2 Százalékszámítás – emelt szintű kvíz segítő ábrák (megoldást nem árulnak el, 0 nyers ^ és _). */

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

/** 1. Beszerzés – Haszon – Eladás (árrés / haszonkulcs séma) */
export function QuizMarginMarkupPrompt({
  cost,
  profit,
  sell,
}: {
  cost: string;
  profit: string;
  sell: string;
}) {
  return (
    <svg
      viewBox="0 0 460 124"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Kereskedelmi árképzés: beszerzés ${cost}, haszon ${profit}, eladási ár ${sell}`}
    >
      <rect x={10} y={10} width={440} height={104} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={230} y={30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Nettó eladási ár = Beszerzési ár + Haszon
      </text>

      <rect x={28} y={42} width={236} height={42} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={146} y={67} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>
        Beszerzés (B): {cost}
      </text>

      <rect x={264} y={42} width={168} height={42} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={348} y={67} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={TEAL}>
        Haszon (H): {profit}
      </text>

      <text x={230} y={103} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Eladási ár (E): {sell}
      </text>
    </svg>
  );
}

/** 2. Nominális változás és infláció → Reálváltozás */
export function QuizInflationPrompt({
  nominal,
  inflation,
  real = '?',
}: {
  nominal: string;
  inflation: string;
  real?: string;
}) {
  return (
    <svg
      viewBox="0 0 460 122"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Inflációs séma: nominális változás ${nominal}, infláció ${inflation}, reálváltozás ${real}`}
    >
      <rect x={10} y={10} width={440} height={102} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <rect x={24} y={30} width={126} height={62} rx={9} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={87} y={52} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Nominális
      </text>
      <text x={87} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {nominal}
      </text>

      <circle cx={168} cy={61} r={11} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={168} y={66} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_INDIGO}>
        ÷
      </text>

      <rect x={186} y={30} width={116} height={62} rx={9} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={244} y={52} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Infláció
      </text>
      <text x={244} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {inflation}
      </text>

      <circle cx={320} cy={61} r={11} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={320} y={66} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_INDIGO}>
        =
      </text>

      <rect x={338} y={30} width={98} height={62} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={387} y={52} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Reálváltozás
      </text>
      <text x={387} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        {real}
      </text>
    </svg>
  );
}

/** 3. Szorzatmennyiség (pl. Bevétel = Ár × Mennyiség) */
export function QuizProductChangePrompt({
  factor1Name,
  factor1Change,
  factor2Name,
  factor2Change,
  productName,
  productChange = '?',
}: {
  factor1Name: string;
  factor1Change: string;
  factor2Name: string;
  factor2Change: string;
  productName: string;
  productChange?: string;
}) {
  return (
    <svg
      viewBox="0 0 460 122"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Szorzatmennyiség változása: ${factor1Name} ${factor1Change}, ${factor2Name} ${factor2Change}, ${productName} ${productChange}`}
    >
      <rect x={10} y={10} width={440} height={102} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <rect x={24} y={30} width={122} height={62} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={85} y={52} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        {factor1Name}
      </text>
      <text x={85} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        {factor1Change}
      </text>

      <text x={165} y={66} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        ×
      </text>

      <rect x={182} y={30} width={122} height={62} rx={9} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={243} y={52} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        {factor2Name}
      </text>
      <text x={243} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {factor2Change}
      </text>

      <text x={322} y={66} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        =
      </text>

      <rect x={338} y={30} width={98} height={62} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={387} y={52} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        {productName}
      </text>
      <text x={387} y={76} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        {productChange}
      </text>
    </svg>
  );
}

/** 4. Súlyozott kétcsoportos megoszlás */
export function QuizWeightedSplitPrompt({
  weight1,
  change1,
  weight2,
  change2,
  w1Fraction,
}: {
  weight1: string;
  change1: string;
  weight2: string;
  change2: string;
  w1Fraction: number;
}) {
  const barW = 400;
  const w1 = Math.max(80, Math.min(barW - 80, Math.round(barW * w1Fraction)));
  return (
    <svg
      viewBox="0 0 460 124"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Súlyozott változás: ${weight1} rész ${change1}, ${weight2} rész ${change2}`}
    >
      <rect x={10} y={10} width={440} height={104} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={230} y={30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Összesített változás = ?
      </text>

      <rect x={30} y={42} width={w1} height={52} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={30 + w1 / 2} y={63} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        A rész ({weight1})
      </text>
      <text x={30 + w1 / 2} y={83} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {change1}
      </text>

      <rect x={30 + w1} y={42} width={barW - w1} height={52} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={30 + w1 + (barW - w1) / 2} y={63} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        B rész ({weight2})
      </text>
      <text x={30 + w1 + (barW - w1) / 2} y={83} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {change2}
      </text>
    </svg>
  );
}

/** 5. Többlépcsős árképzési lánc (Beszerzés → Haszonkulcs → Akció → Bruttó) */
export function QuizPricingPipelinePrompt({
  cost,
  markup,
  discount,
  vat,
  finalVal = '?',
}: {
  cost: string;
  markup: string;
  discount: string;
  vat: string;
  finalVal?: string;
}) {
  return (
    <svg
      viewBox="0 0 480 124"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Többlépcsős árképzés: beszerzés ${cost}, haszonkulcs ${markup}, akció ${discount}, ÁFA ${vat}, végeredmény ${finalVal}`}
    >
      <rect x={8} y={10} width={464} height={104} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <rect x={20} y={36} width={92} height={52} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={66} y={56} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DARK_INDIGO}>
        Beszerzés
      </text>
      <text x={66} y={76} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
        {cost}
      </text>

      <line x1={116} y1={62} x2={156} y2={62} stroke={TEAL} strokeWidth={2} />
      <polygon points="162,62 153,57 153,67" fill={TEAL} />
      <text x={138} y={49} textAnchor="middle" fontSize={10} fontWeight={800} fill={TEAL}>
        {markup}
      </text>

      <rect x={166} y={36} width={66} height={52} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={199} y={58} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
        Nettó
      </text>
      <text x={199} y={74} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
        eladás
      </text>

      <line x1={236} y1={62} x2={276} y2={62} stroke={ROSE} strokeWidth={2} />
      <polygon points="282,62 273,57 273,67" fill={ROSE} />
      <text x={258} y={49} textAnchor="middle" fontSize={10} fontWeight={800} fill={ROSE}>
        {discount}
      </text>

      <rect x={286} y={36} width={62} height={52} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={317} y={58} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={AMBER}>
        Akciós
      </text>
      <text x={317} y={74} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={AMBER}>
        nettó
      </text>

      <line x1={352} y1={62} x2={384} y2={62} stroke={PURPLE} strokeWidth={2} />
      <polygon points="390,62 381,57 381,67" fill={PURPLE} />
      <text x={370} y={49} textAnchor="middle" fontSize={9.5} fontWeight={800} fill={PURPLE}>
        {vat}
      </text>

      <rect x={394} y={36} width={66} height={52} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={427} y={56} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DARK_PURPLE}>
        Bruttó
      </text>
      <text x={427} y={76} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
        {finalVal}
      </text>
    </svg>
  );
}
