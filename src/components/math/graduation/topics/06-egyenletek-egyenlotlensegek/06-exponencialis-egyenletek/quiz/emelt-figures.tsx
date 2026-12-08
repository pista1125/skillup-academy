/** 6.6 Exponenciális egyenletek – emelt szintű kvíz ábrái (nem árulják el a megoldást, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const DARK_INDIGO = '#312e81';
const INDIGO_BG = '#e0e7ff';
const PURPLE = '#7c3aed';
const DARK_PURPLE = '#4c1d95';
const LILAC = '#ede9fe';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';

/** 1. Exponenciális egyenlőtlenség grafikon (a > 1 vagy 0 < a < 1) küszöbvonallal, x = ? jelöléssel. */
export function QuizExpInequalityGraph({
  funcLabel,
  thresholdLabel,
  decreasing = true,
}: {
  funcLabel: string;
  thresholdLabel: string;
  decreasing?: boolean;
}) {
  const W = 380;
  const H = 175;
  const hitX = decreasing ? 150 : 230;
  const hitY = 74;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Az ${funcLabel} függvény grafikonja az y = ${thresholdLabel} küszöbvonallal, a keresett határpont x = ?`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={32} y1={134} x2={346} y2={134} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="351,134 343,130 343,138" fill={SLATE} />
      <text x={352} y={148} textAnchor="end" fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={190} y1={154} x2={190} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="190,19 186,27 194,27" fill={SLATE} />

      {decreasing ? (
        <path
          d="M 116 32 C 140 68 164 94 190 107 C 224 123 272 130 334 131"
          fill="none"
          stroke={ROSE}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M 46 131 C 108 130 156 123 190 107 C 216 94 240 68 264 32"
          fill="none"
          stroke={INDIGO}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      )}

      <line x1={36} y1={hitY} x2={336} y2={hitY} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={44} y={hitY - 6} fontSize={10.5} fontWeight={700} fill="#92400e">
        y = {thresholdLabel}
      </text>

      <circle cx={hitX} cy={hitY} r={4.5} fill={AMBER} />
      <line x1={hitX} y1={hitY} x2={hitX} y2={134} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
      <rect x={hitX - 18} y={139} width={36} height={20} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={hitX} y={153} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        x = ?
      </text>

      <rect x={246} y={16} width={114} height={22} rx={6} fill={decreasing ? ROSE_BG : INDIGO_BG} />
      <text x={303} y={31} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={decreasing ? ROSE : DARK_INDIGO}>
        {funcLabel}
      </text>
    </svg>
  );
}

/** 2. Helyettesítési séma (u = aˣ > 0, érvényes gyökök = ?). */
export function QuizSubstitutionSchema({
  equationLabel,
  subLabel,
}: {
  equationLabel: string;
  subLabel: string;
}) {
  const W = 400;
  const H = 132;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Helyettesítéses séma: ${equationLabel} egyenlethez ${subLabel} bevezetése, keresett megoldások x = ?`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <rect x={20} y={24} width={174} height={46} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
      <text x={107} y={52} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_INDIGO}>
        {equationLabel}
      </text>

      <line x1={198} y1={47} x2={228} y2={47} stroke={PURPLE} strokeWidth={2} />
      <polygon points="233,47 225,42 225,52" fill={PURPLE} />

      <rect x={236} y={24} width={144} height={46} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={308} y={44} textAnchor="middle" fontSize={11} fontWeight={800} fill={DARK_PURPLE}>
        {subLabel}
      </text>
      <text x={308} y={61} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        Csak u &gt; 0 érvényes!
      </text>

      <rect x={76} y={84} width={248} height={28} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={200} y={102} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        Hány / mely valós x megoldást ad?  (?)
      </text>
    </svg>
  );
}

/** 3. Két különböző alapú görbe metszéspontja (x₀ = ?). */
export function QuizTwoCurvesIntersection({
  leftLabel,
  rightLabel,
}: {
  leftLabel: string;
  rightLabel: string;
}) {
  const W = 380;
  const H = 170;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Két különböző alapú exponenciális görbe (${leftLabel} és ${rightLabel}) metszéspontja az x₀ = ? helyen`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={32} y1={134} x2={346} y2={134} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="351,134 343,130 343,138" fill={SLATE} />
      <line x1={150} y1={150} x2={150} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="150,19 146,27 154,27" fill={SLATE} />

      {/* Első görbe */}
      <path d="M 44 128 C 106 122 162 104 226 68 C 258 50 286 38 318 28" fill="none" stroke={INDIGO} strokeWidth={2.5} />
      {/* Második görbe (meredekebb) */}
      <path d="M 70 132 C 140 128 190 108 226 68 C 248 44 264 30 276 22" fill="none" stroke={PURPLE} strokeWidth={2.5} />

      {/* Metszéspont */}
      <circle cx={226} cy={68} r={4.8} fill={TEAL} />
      <line x1={226} y1={68} x2={226} y2={134} stroke={TEAL} strokeWidth={1.4} strokeDasharray="3 3" />
      <rect x={206} y={138} width={40} height={20} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={226} y={152} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAL}>
        x₀ = ?
      </text>

      <text x={324} y={44} textAnchor="end" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        {leftLabel}
      </text>
      <text x={270} y={24} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        {rightLabel}
      </text>
    </svg>
  );
}

/** 4. Paraméteres parabola az u-síkon (u > 0 félsík kiemelve, p = ?). */
export function QuizParametricParabolaU({
  polyLabel,
  goalLabel,
}: {
  polyLabel: string;
  goalLabel: string;
}) {
  const W = 390;
  const H = 175;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Paraméteres másodfokú függvény (${polyLabel}) az u > 0 félsíkon, feltétel: ${goalLabel}`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      {/* u > 0 tartomány háttér */}
      <rect x={140} y={24} width={226} height={122} rx={6} fill={TEAL_BG} opacity={0.4} />
      <text x={356} y={40} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TEAL}>
        u &gt; 0 (érvényes!)
      </text>
      <text x={74} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        u ≤ 0 (tilos)
      </text>

      {/* Tengelyek */}
      <line x1={26} y1={116} x2={364} y2={116} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="369,116 361,112 361,120" fill={SLATE} />
      <text x={366} y={131} textAnchor="end" fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        u
      </text>
      <line x1={140} y1={148} x2={140} y2={24} stroke={SLATE} strokeWidth={1.5} />

      {/* Parabola */}
      <path d="M 164 46 Q 238 206 312 46" fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <circle cx={196} cy={116} r={3.8} fill="#ffffff" stroke={INDIGO} strokeWidth={2} />
      <circle cx={280} cy={116} r={3.8} fill="#ffffff" stroke={INDIGO} strokeWidth={2} />
      <text x={196} y={132} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        u₁
      </text>
      <text x={280} y={132} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        u₂
      </text>

      <rect x={24} y={144} width={342} height={20} rx={5} fill={INDIGO_BG} />
      <text x={195} y={158} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        {polyLabel}  |  {goalLabel}  (p = ?)
      </text>
    </svg>
  );
}

/** 5. Kétoldalas exponenciális korlát számegyenesen (a < bˣ < c, x ∈ ?). */
export function QuizInequalityNumberLine({
  condLabel,
}: {
  condLabel: string;
}) {
  const W = 380;
  const H = 115;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Számegyenes az ${condLabel} egyenlőtlenség megoldáshalmazának kereséséhez`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={190} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_INDIGO}>
        {condLabel}
      </text>

      <line x1={32} y1={68} x2={344} y2={68} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="349,68 341,64 341,72" fill={SLATE} />
      <text x={350} y={84} textAnchor="end" fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Kiemelt ismeretlen szakasz */}
      <line x1={120} y1={68} x2={260} y2={68} stroke={TEAL} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={120} cy={68} r={5} fill="#ffffff" stroke={TEAL} strokeWidth={2.2} />
      <circle cx={260} cy={68} r={5} fill="#ffffff" stroke={TEAL} strokeWidth={2.2} />
      <text x={120} y={92} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        ?
      </text>
      <text x={260} y={92} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        ?
      </text>
    </svg>
  );
}
