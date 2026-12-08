/** 6.2 Egyenletrendszerek – emelt szintű kvíz ábrák (megoldást nem árulnak el, 0 nyers ^ és _). */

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

// 1. Parabola és egyenes vázlata (0, 1 vagy 2 metszéspont)
export function QuizParabolaLine({
  mode = 'two',
  parabolaLabel = 'y = x²',
  lineLabel = 'y = mx + b',
}: {
  mode?: 'two' | 'tangent' | 'none';
  parabolaLabel?: string;
  lineLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 176"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Parabola (${parabolaLabel}) és egyenes (${lineLabel}) kölcsönös helyzete`}
    >
      <rect x={8} y={8} width={304} height={160} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      {/* Tengelyek */}
      <line x1={32} y1={130} x2={288} y2={130} stroke="#94a3b8" strokeWidth={1.2} />
      <polygon points="293,130 286,126.5 286,133.5" fill="#94a3b8" />
      <line x1={160} y1={156} x2={160} y2={24} stroke="#94a3b8" strokeWidth={1.2} />
      <polygon points="160,19 156.5,26 163.5,26" fill="#94a3b8" />

      {/* Parabola */}
      <path d="M 88 32 Q 160 228 232 32" fill="none" stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
      <text x={244} y={36} fontSize={11} fontWeight={700} fill={INDIGO}>
        {parabolaLabel}
      </text>

      {mode === 'two' && (
        <>
          <line x1={52} y1={108} x2={268} y2={58} stroke={PURPLE} strokeWidth={2.3} strokeLinecap="round" />
          <circle cx={116} cy={93} r={4.8} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
          <circle cx={213} cy={70.5} r={4.8} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
          <text x={72} y={86} fontSize={10.5} fontWeight={700} fill={AMBER}>
            P₁(? ; ?)
          </text>
          <text x={222} y={88} fontSize={10.5} fontWeight={700} fill={AMBER}>
            P₂(? ; ?)
          </text>
          <text x={242} y={56} fontSize={10.5} fontWeight={700} fill={PURPLE}>
            {lineLabel}
          </text>
        </>
      )}

      {mode === 'tangent' && (
        <>
          <line x1={52} y1={130} x2={268} y2={130} stroke={AMBER} strokeWidth={2.3} strokeLinecap="round" />
          <circle cx={160} cy={130} r={5} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
          <text x={172} y={148} fontSize={10.5} fontWeight={700} fill={AMBER}>
            Érintési pont (?)
          </text>
          <text x={54} y={122} fontSize={10.5} fontWeight={700} fill={AMBER}>
            {lineLabel}
          </text>
        </>
      )}

      {mode === 'none' && (
        <>
          <line x1={52} y1={146} x2={268} y2={152} stroke={ROSE} strokeWidth={2.3} strokeLinecap="round" />
          <text x={56} y={142} fontSize={10.5} fontWeight={700} fill={ROSE}>
            {lineLabel}
          </text>
        </>
      )}
    </svg>
  );
}

// 2. Kör és egyenes vázlata (metszéspontok = ?)
export function QuizCircleLine({
  circleLabel = 'x² + y² = 25',
  lineLabel = 'x + y = 7',
}: {
  circleLabel?: string;
  lineLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 180"
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Kör (${circleLabel}) és egyenes (${lineLabel}) metszéspontjai`}
    >
      <rect x={8} y={8} width={304} height={164} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={34} y1={102} x2={286} y2={102} stroke="#94a3b8" strokeWidth={1.2} />
      <line x1={148} y1={164} x2={148} y2={22} stroke="#94a3b8" strokeWidth={1.2} />

      <circle cx={148} cy={102} r={54} fill={INDIGO_BG} fillOpacity={0.3} stroke={INDIGO} strokeWidth={2.3} />
      <line x1={116} y1={24} x2={256} y2={146} stroke={PURPLE} strokeWidth={2.3} strokeLinecap="round" />

      <circle cx={166} cy={51} r={4.6} fill={TEAL} stroke="#ffffff" strokeWidth={1.6} />
      <circle cx={199} cy={83} r={4.6} fill={TEAL} stroke="#ffffff" strokeWidth={1.6} />
      <text x={175} y={48} fontSize={10.5} fontWeight={700} fill={TEAL}>
        A(? ; ?)
      </text>
      <text x={208} y={82} fontSize={10.5} fontWeight={700} fill={TEAL}>
        B(? ; ?)
      </text>

      <text x={22} y={40} fontSize={11} fontWeight={700} fill={INDIGO}>
        {circleLabel}
      </text>
      <text x={224} y={156} fontSize={11} fontWeight={700} fill={PURPLE}>
        {lineLabel}
      </text>
    </svg>
  );
}

// 3. Szimmetrikus rendszer kártya (Viète-trükk)
export function QuizSymmetricCard({
  eq1 = 'x + y = 9',
  eq2 = 'x · y = 14',
}: {
  eq1?: string;
  eq2?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 118"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Szimmetrikus egyenletrendszer: ${eq1} és ${eq2}`}
    >
      <rect x={8} y={10} width={166} height={98} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={91} y={32} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        Szimmetrikus rendszer
      </text>
      <text x={91} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {eq1}
      </text>
      <text x={91} y={88} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {eq2}
      </text>

      <line x1={178} y1={59} x2={200} y2={59} stroke={INDIGO} strokeWidth={2} />
      <polygon points="206,59 198,55 198,63" fill={INDIGO} />

      <rect x={210} y={10} width={142} height={98} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
      <text x={281} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Viète-segédegyenlet
      </text>
      <text x={281} y={66} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        t² − s·t + p = 0
      </text>
      <text x={281} y={90} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        (x; y) = (? ; ?)
      </text>
    </svg>
  );
}

// 4. 3×3-as rendszer kártya (Gauss-elimináció)
export function QuizThreeByThreeCard({
  eq1 = 'x + y + z = 6',
  eq2 = 'y + z = 5',
  eq3 = '2z = 6',
}: {
  eq1?: string;
  eq2?: string;
  eq3?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 132"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Háromismeretlenes egyenletrendszer: ${eq1}, ${eq2}, ${eq3}`}
    >
      <rect x={10} y={8} width={212} height={116} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={26} y={38} fontSize={13} fontWeight={700} fill={SLATE}>
        (1) {eq1}
      </text>
      <text x={26} y={70} fontSize={13} fontWeight={700} fill={SLATE}>
        (2) {eq2}
      </text>
      <text x={26} y={102} fontSize={13} fontWeight={700} fill={SLATE}>
        (3) {eq3}
      </text>

      <rect x={236} y={24} width={114} height={84} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={293} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        Keresett hármas
      </text>
      <text x={293} y={76} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (x; y; z) = ?
      </text>
      <text x={293} y={96} textAnchor="middle" fontSize={10} fill={MUTED}>
        (3×3-as rendszer)
      </text>
    </svg>
  );
}
