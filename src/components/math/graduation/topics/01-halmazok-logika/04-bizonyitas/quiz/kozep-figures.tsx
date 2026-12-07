/** 1.4 Tételek és bizonyítási módszerek – középszintű kvíz ábrák (nem árulják el a választ). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Egymásba ágyazott Venn-diagram (A ⊂ B) feltétel–állítás kapcsolathoz. */
export function VennImplicationFig({
  outerLabel = 'B (egész számok: páros)',
  innerLabel = 'A (4-gyel osztható)',
  maxWidth = 340,
}: {
  outerLabel?: string;
  innerLabel?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 340 160"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`Venn-diagram: ${innerLabel} részhalmaza ${outerLabel}-nek`}
    >
      <rect x={10} y={10} width={320} height={140} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <ellipse cx={170} cy={82} rx={132} ry={54} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={170} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        {outerLabel}
      </text>
      <ellipse cx={170} cy={95} rx={78} ry={28} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={170} y={99} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {innerLabel}
      </text>
    </svg>
  );
}

/** 2. Számozott lépések kártya (álbizonyítás hibakereséséhez – nem jelöli ki a hibás lépést). */
export function ProofStepsCard({
  title = 'Levezetés (x = 1 esetén)',
  steps = [
    '1. lépés:  x = 1',
    '2. lépés:  x² = x',
    '3. lépés:  x² − 1 = x − 1',
    '4. lépés:  (x − 1)(x + 1) = x − 1  ⇒  x + 1 = 1',
  ],
  maxWidth = 380,
}: {
  title?: string;
  steps?: string[];
  maxWidth?: number;
}) {
  const rowH = 30;
  const h = 44 + steps.length * rowH + 10;
  return (
    <svg
      viewBox={`0 0 380 ${h}`}
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`${title}: ${steps.join('; ')}`}
    >
      <rect x={8} y={8} width={364} height={h - 16} rx={10} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.6} />
      <rect x={8} y={8} width={364} height={30} rx={10} fill={INDIGO_BG} />
      <text x={190} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        {title}
      </text>
      {steps.map((s, i) => (
        <g key={i}>
          <rect
            x={18}
            y={46 + i * rowH}
            width={344}
            height={24}
            rx={5}
            fill={i % 2 === 0 ? '#ffffff' : '#f1f5f9'}
            stroke={GRID}
            strokeWidth={1}
          />
          <text x={28} y={62 + i * rowH} fontSize={11.5} fontWeight={600} fill={SLATE}>
            {s}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 3. Háromszög belső szögei és a C csúcson átmenő párhuzamos egyenes. */
export function TriangleAnglesFig({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="ABC háromszög alfa, béta, gamma belső szögekkel és a C csúcson átmenő, AB-vel párhuzamos e egyenessel"
    >
      {/* Párhuzamos egyenes C-n át */}
      <line x1={40} y1={40} x2={300} y2={40} stroke={PURPLE} strokeWidth={2} strokeDasharray="6 4" />
      <text x={300} y={32} textAnchor="end" fontSize={12} fontWeight={700} fill={PURPLE}>
        e ∥ AB
      </text>

      {/* Háromszög */}
      <polygon points="62,146 278,146 184,40" fill={INDIGO_BG} fillOpacity={0.55} stroke={SLATE} strokeWidth={2.2} />

      {/* Csúcsok */}
      <text x={48} y={156} fontSize={12.5} fontWeight={700} fill={SLATE}>
        A
      </text>
      <text x={284} y={156} fontSize={12.5} fontWeight={700} fill={SLATE}>
        B
      </text>
      <text x={184} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        C
      </text>

      {/* Belső szögek */}
      <text x={92} y={136} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        α
      </text>
      <text x={246} y={136} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        β
      </text>
      <text x={182} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        γ
      </text>

      {/* C-nél lévő két külső szög (α' és β') */}
      <text x={148} y={56} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        α&apos;
      </text>
      <text x={218} y={56} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        β&apos;
      </text>
    </svg>
  );
}

/** 4. Páros (2k) és páratlan (2m+1) számok sematikus blokkja. */
export function ParityTilesFig({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 124"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="Két páratlan szám (2a+1 és 2b+1) összeadásának sematikus ábrája"
    >
      {/* Első páratlan: 2a + 1 */}
      <rect x={24} y={20} width={110} height={30} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={79} y={39} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        2a (páros)
      </text>
      <rect x={142} y={20} width={34} height={30} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={159} y={39} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        +1
      </text>

      {/* Második páratlan: 2b + 1 */}
      <rect x={24} y={64} width={140} height={30} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={94} y={83} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        2b (páros)
      </text>
      <rect x={172} y={64} width={34} height={30} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={189} y={83} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        +1
      </text>

      {/* Összeadás jel és kérdőjel */}
      <text x={242} y={60} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ⇒
      </text>
      <rect x={264} y={34} width={58} height={42} rx={8} fill="#f8fafc" stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={293} y={60} textAnchor="middle" fontSize={14} fontWeight={700} fill={MUTED}>
        ?
      </text>
      <text x={170} y={114} textAnchor="middle" fontSize={9.8} fill={MUTED}>
        Két tetszőleges páratlan szám: 2a + 1 és 2b + 1 (a, b ∈ ℤ)
      </text>
    </svg>
  );
}

/** 5. Halmazkártya számokkal (ellenpélda választásához). */
export function CounterexampleSetFig({
  numbers = [2, 4, 6, 9, 12, 15],
  label = 'Vizsgált egész számok:',
  maxWidth = 340,
}: {
  numbers?: number[];
  label?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 340 96"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`${label} ${numbers.join(', ')}`}
    >
      <rect x={8} y={8} width={324} height={80} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />
      <text x={170} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {label}
      </text>
      {numbers.map((n, i) => {
        const cx = 38 + i * 52;
        return (
          <g key={n}>
            <circle cx={cx} cy={58} r={18} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
            <text x={cx} y={63} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
