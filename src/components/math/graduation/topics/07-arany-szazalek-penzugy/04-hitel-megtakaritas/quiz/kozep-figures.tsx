/** 7.4 Megtakarítás, hitel, törlesztés – középszintű kvíz saját ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const DARK_PURPLE = '#4c1d95';
const LILAC = '#ede9fe';
const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';

/** 1. Befizetési idővonal (év eleji vagy év végi, ? végösszeggel). */
export function QuizTimeline({
  mode,
  amount,
  rate,
  years,
  maxWidth = 440,
}: {
  mode: 'beg' | 'end';
  amount: string;
  rate: string;
  years: number;
  maxWidth?: number;
}) {
  const width = 440;
  const height = 132;
  const x0 = 42;
  const xEnd = 360;
  const step = (xEnd - x0) / years;
  const y = 74;
  const color = mode === 'beg' ? TEAL : INDIGO;
  const bg = mode === 'beg' ? TEAL_BG : INDIGO_BG;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Rendszeres befizetések idővonala" style={{ maxWidth }}>
      <text x={width / 2} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {mode === 'beg' ? 'Időszak eleji befizetések' : 'Időszak végi befizetések'} ({rate} kamat)
      </text>
      <line x1={x0} y1={y} x2={xEnd} y2={y} stroke={SLATE} strokeWidth={2} />
      {Array.from({ length: years + 1 }, (_, i) => {
        const x = x0 + i * step;
        const hasDeposit = mode === 'beg' ? i < years : i > 0;
        return (
          <g key={i}>
            <line x1={x} y1={y - 6} x2={x} y2={y + 6} stroke={SLATE} strokeWidth={1.6} />
            <text x={x} y={y + 22} textAnchor="middle" fontSize={10} fill={MUTED}>
              {i}. év
            </text>
            {hasDeposit && (
              <>
                <circle cx={x} cy={y} r={5} fill={color} />
                <rect x={x - 28} y={y - 36} width={56} height={22} rx={5} fill={bg} stroke={color} strokeWidth={1.3} />
                <text x={x} y={y - 21} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={color}>
                  {amount}
                </text>
              </>
            )}
          </g>
        );
      })}
      <rect x={374} y={y - 18} width={54} height={36} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={401} y={y + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={ROSE}>
        ?
      </text>
      <text x={401} y={y + 32} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        Végösszeg
      </text>
    </svg>
  );
}

/** 2. Törlesztőrészlet bontása kamatra és tőkére (egyik rész ismeretlen). */
export function QuizSplitBar({
  totalLabel,
  interestLabel,
  principalLabel,
  maxWidth = 420,
}: {
  totalLabel: string;
  interestLabel: string;
  principalLabel: string;
  maxWidth?: number;
}) {
  const width = 420;
  const height = 112;
  const isIntQ = interestLabel.includes('?');
  const isPrincQ = principalLabel.includes('?');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Törlesztőrészlet bontása kamatra és tőketörlesztésre" style={{ maxWidth }}>
      <text x={width / 2} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Teljes törlesztőrészlet: {totalLabel}
      </text>
      <rect x={24} y={36} width={150} height={42} rx={6} fill={isIntQ ? ROSE_BG : AMBER_BG} stroke={isIntQ ? ROSE : AMBER} strokeWidth={1.6} />
      <text x={99} y={54} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        Kamatrész
      </text>
      <text x={99} y={70} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isIntQ ? ROSE : AMBER}>
        {interestLabel}
      </text>

      <rect x={182} y={36} width={214} height={42} rx={6} fill={isPrincQ ? ROSE_BG : INDIGO_BG} stroke={isPrincQ ? ROSE : INDIGO} strokeWidth={1.6} />
      <text x={289} y={54} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        Tőketörlesztés
      </text>
      <text x={289} y={70} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isPrincQ ? ROSE : INDIGO}>
        {principalLabel}
      </text>

      <text x={width / 2} y={98} textAnchor="middle" fontSize={10} fill={MUTED}>
        Törlesztőrészlet = Kamat + Tőketörlesztés
      </text>
    </svg>
  );
}

/** 3. Devizahitel árfolyamváltozásának ábrája (? új forint törlesztővel). */
export function QuizCurrencyJump({
  eurPayment,
  oldRate,
  newRate,
  maxWidth = 430,
}: {
  eurPayment: string;
  oldRate: string;
  newRate: string;
  maxWidth?: number;
}) {
  const width = 430;
  const height = 116;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Devizahitel törlesztőrészletének változása árfolyamugráskor" style={{ maxWidth }}>
      <rect x={16} y={20} width={166} height={74} rx={8} fill={TEAL_BG} fillOpacity={0.5} stroke={TEAL} strokeWidth={1.5} />
      <text x={99} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Felvételkor ({oldRate})
      </text>
      <text x={99} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {eurPayment}
      </text>
      <text x={99} y={79} textAnchor="middle" fontSize={10} fill={MUTED}>
        eredeti Ft összeg
      </text>

      <text x={215} y={62} textAnchor="middle" fontSize={20} fontWeight={800} fill={ROSE}>
        →
      </text>

      <rect x={248} y={20} width={166} height={74} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={331} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Gyengülő forint ({newRate})
      </text>
      <text x={331} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {eurPayment}
      </text>
      <text x={331} y={81} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
        ? Ft (+ mennyi?)
      </text>
    </svg>
  );
}

/** 4. Két futamidő összehasonlítása (4 év vs. 6 év, ? különbséggel). */
export function QuizTermCompare({
  loan,
  rate,
  termA,
  termB,
  maxWidth = 430,
}: {
  loan: string;
  rate: string;
  termA: string;
  termB: string;
  maxWidth?: number;
}) {
  const width = 430;
  const height = 122;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Két különböző futamidejű hitel összehasonlítása" style={{ maxWidth }}>
      <text x={width / 2} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {loan} hitel · {rate} kamat
      </text>
      <rect x={20} y={32} width={178} height={74} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={109} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Rövidebb: {termA}
      </text>
      <text x={109} y={76} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Magasabb havi törlesztő
      </text>
      <text x={109} y={94} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        Összes kamat: ?
      </text>

      <rect x={232} y={32} width={178} height={74} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={321} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        Hosszabb: {termB}
      </text>
      <text x={321} y={76} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Alacsonyabb havi törlesztő
      </text>
      <text x={321} y={94} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Összes kamat: ?
      </text>
    </svg>
  );
}

/** 5. Kockázati skála (kérdéshez, megoldás nélkül). */
export function QuizRiskScale({ maxWidth = 430 }: { maxWidth?: number }) {
  const width = 430;
  const height = 96;
  const items = [
    { x: 64, label: 'A', sub: 'alacsony', color: TEAL, bg: TEAL_BG },
    { x: 164, label: 'B', sub: 'mérsékelt', color: INDIGO, bg: INDIGO_BG },
    { x: 266, label: 'C', sub: 'közepes', color: PURPLE, bg: LILAC },
    { x: 366, label: 'D', sub: 'magas', color: ROSE, bg: ROSE_BG },
  ];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Négy fokozatú kockázati skála alacsonytól magasig" style={{ maxWidth }}>
      <line x1={32} y1={42} x2={398} y2={42} stroke={GRID} strokeWidth={5} strokeLinecap="round" />
      {items.map((it) => (
        <g key={it.label}>
          <circle cx={it.x} cy={42} r={16} fill={it.bg} stroke={it.color} strokeWidth={2} />
          <text x={it.x} y={47} textAnchor="middle" fontSize={13} fontWeight={700} fill={it.color}>
            {it.label}
          </text>
          <text x={it.x} y={74} textAnchor="middle" fontSize={10} fill={MUTED}>
            {it.sub}
          </text>
        </g>
      ))}
      <text x={width / 2} y={16} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Kockázat és várható hozam növekedése →
      </text>
    </svg>
  );
}
