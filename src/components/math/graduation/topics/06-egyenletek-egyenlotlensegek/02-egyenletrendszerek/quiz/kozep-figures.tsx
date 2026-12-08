/** 6.2 Egyenletrendszerek – középszintű kvíz ábrák (megoldást nem árulnak el, 0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

// 1. Két egyenes vázlata (kölcsönös helyzet felismerése vagy metszéspont = ?)
export function QuizTwoLinesGraph({
  mode = 'intersect',
  label1 = 'e₁',
  label2 = 'e₂',
}: {
  mode?: 'intersect' | 'parallel' | 'coincident';
  label1?: string;
  label2?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 170"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Két egyenes koordináta-rendszerben"
    >
      <rect x={8} y={8} width={304} height={154} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      {/* Tengelyek */}
      <line x1={30} y1={115} x2={290} y2={115} stroke="#94a3b8" strokeWidth={1.3} />
      <polygon points="295,115 288,111.5 288,118.5" fill="#94a3b8" />
      <line x1={120} y1={152} x2={120} y2={24} stroke="#94a3b8" strokeWidth={1.3} />
      <polygon points="120,19 116.5,26 123.5,26" fill="#94a3b8" />
      <text x={294} y={130} fontSize={11} fontStyle="italic" fill={MUTED}>
        x
      </text>
      <text x={127} y={29} fontSize={11} fontStyle="italic" fill={MUTED}>
        y
      </text>

      {mode === 'intersect' && (
        <>
          <line x1={55} y1={142} x2={265} y2={38} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
          <line x1={65} y1={42} x2={255} y2={138} stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={161} cy={90} r={5.5} fill={AMBER} stroke="#ffffff" strokeWidth={1.8} />
          <text x={172} y={85} fontSize={12} fontWeight={700} fill={AMBER}>
            M(? ; ?)
          </text>
          <text x={246} y={36} fontSize={11.5} fontWeight={700} fill={INDIGO}>
            {label1}
          </text>
          <text x={244} y={148} fontSize={11.5} fontWeight={700} fill={PURPLE}>
            {label2}
          </text>
        </>
      )}

      {mode === 'parallel' && (
        <>
          <line x1={50} y1={124} x2={250} y2={36} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
          <line x1={66} y1={148} x2={266} y2={60} stroke={ROSE} strokeWidth={2.5} strokeLinecap="round" />
          <text x={238} y={34} fontSize={11.5} fontWeight={700} fill={INDIGO}>
            {label1}
          </text>
          <text x={256} y={78} fontSize={11.5} fontWeight={700} fill={ROSE}>
            {label2}
          </text>
        </>
      )}

      {mode === 'coincident' && (
        <>
          <line x1={55} y1={138} x2={265} y2={42} stroke={INDIGO} strokeWidth={6} opacity={0.3} strokeLinecap="round" />
          <line x1={55} y1={138} x2={265} y2={42} stroke={PURPLE} strokeWidth={2.5} strokeDasharray="6 4" strokeLinecap="round" />
          <text x={220} y={40} fontSize={11.5} fontWeight={700} fill={PURPLE}>
            {label1}, {label2}
          </text>
        </>
      )}
    </svg>
  );
}

// 2. Két mérleg vizuális egyenletrendszer (x és y nélkül, szimbólumokkal)
export function QuizBalanceScale({
  row1 = '2·x + y = 13',
  row2 = 'x + y = 8',
}: {
  row1?: string;
  row2?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 124"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Két egyenlet mérleg-vázlata: ${row1} és ${row2}`}
    >
      <rect x={8} y={8} width={344} height={48} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={32} y={37} fontSize={12} fontWeight={700} fill={INDIGO}>
        (1)
      </text>
      <text x={190} y={38} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {row1}
      </text>

      <rect x={8} y={66} width={344} height={48} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={32} y={95} fontSize={12} fontWeight={700} fill={PURPLE}>
        (2)
      </text>
      <text x={190} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {row2}
      </text>
    </svg>
  );
}

// 3. Téglalap ismeretlen a, b oldalakkal (kerület + oldalkülönbség)
export function QuizRectPerimeter({
  perimeterText = 'K = 36 cm',
  diffText = 'a − b = 4 cm',
}: {
  perimeterText?: string;
  diffText?: string;
}) {
  return (
    <svg
      viewBox="0 0 340 148"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Téglalap a és b oldalakkal, ${perimeterText}, ${diffText}`}
    >
      <rect x={60} y={30} width={166} height={86} rx={3} fill={TEAL_BG} fillOpacity={0.55} stroke={TEAL} strokeWidth={2.3} />
      {/* Magyar derékszög-jelölés a bal alsó sarokban: negyedkörív + pont */}
      <path d="M 60 100 A 16 16 0 0 1 76 116" fill="none" stroke={TEAL} strokeWidth={1.5} />
      <circle cx={66.5} cy={109.5} r={1.8} fill={TEAL} />

      <text x={143} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        a = ?
      </text>
      <text x={42} y={77} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        b = ?
      </text>

      <rect x={238} y={38} width={92} height={70} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={284} y={64} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {perimeterText}
      </text>
      <text x={284} y={90} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {diffText}
      </text>
    </svg>
  );
}

// 4. Szöveges feladat összefoglaló kártya (jegyvásárlás / keverés)
export function QuizTicketsCard({
  item1 = 'Diákjegy: 1200 Ft',
  item2 = 'Felnőttjegy: 2000 Ft',
  totalCount = 'Összesen: 20 db',
  totalSum = 'Összár: 30 400 Ft',
}: {
  item1?: string;
  item2?: string;
  totalCount?: string;
  totalSum?: string;
}) {
  return (
    <svg
      viewBox="0 0 380 124"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Szöveges feladat adatai: ${item1}, ${item2}, ${totalCount}, ${totalSum}`}
    >
      <rect x={8} y={8} width={174} height={108} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={95} y={34} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        Egységárak
      </text>
      <text x={95} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {item1}
      </text>
      <text x={95} y={86} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {item2}
      </text>
      <text x={95} y={106} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        x = ?, y = ?
      </text>

      <rect x={198} y={8} width={174} height={108} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={285} y={34} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        Összesített adatok
      </text>
      <text x={285} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {totalCount}
      </text>
      <text x={285} y={92} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {totalSum}
      </text>
    </svg>
  );
}
