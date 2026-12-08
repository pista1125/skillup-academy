/** 6.6 Exponenciális egyenletek – középszintű kvíz ábrái (nem árulják el a megoldást, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const DARK_INDIGO = '#312e81';
const INDIGO_BG = '#e0e7ff';
const PURPLE = '#7c3aed';
const DARK_PURPLE = '#4c1d95';
const LILAC = '#ede9fe';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';

/** 1. Exponenciális grafikon vízszintes y = b egyenessel, x = ? jelöléssel. */
export function QuizExpGraph({
  funcLabel,
  targetY,
  increasing = true,
}: {
  funcLabel: string;
  targetY: string;
  increasing?: boolean;
}) {
  const W = 380;
  const H = 175;
  const hitX = increasing ? 236 : 144;
  const hitY = 72;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Az ${funcLabel} függvény grafikonja az y = ${targetY} egyenessel való metszéspontnál, az ismeretlen x = ?`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      {/* Tengelyek */}
      <line x1={32} y1={134} x2={346} y2={134} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="351,134 343,130 343,138" fill={SLATE} />
      <text x={352} y={148} textAnchor="end" fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={190} y1={154} x2={190} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="190,19 186,27 194,27" fill={SLATE} />
      <text x={198} y={29} fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Görbe */}
      {increasing ? (
        <path
          d="M 46 131 C 110 130 156 122 190 106 C 216 93 240 70 268 32"
          fill="none"
          stroke={INDIGO}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M 112 32 C 140 70 164 93 190 106 C 224 122 270 130 334 131"
          fill="none"
          stroke={PURPLE}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      )}

      {/* (0; 1) */}
      <circle cx={190} cy={106} r={3.5} fill="#ffffff" stroke={increasing ? INDIGO : PURPLE} strokeWidth={2} />
      <text x={increasing ? 182 : 198} y={109} textAnchor={increasing ? 'end' : 'start'} fontSize={10} fontWeight={700} fill={MUTED}>
        1
      </text>

      {/* y = targetY vonal */}
      <line x1={38} y1={hitY} x2={334} y2={hitY} stroke={TEAL} strokeWidth={1.4} strokeDasharray="4 3" />
      <text x={52} y={hitY - 6} fontSize={11} fontWeight={700} fill={TEAL}>
        y = {targetY}
      </text>

      {/* Metszéspont és x = ? */}
      <circle cx={hitX} cy={hitY} r={4.5} fill={TEAL} />
      <line x1={hitX} y1={hitY} x2={hitX} y2={134} stroke={TEAL} strokeWidth={1.4} strokeDasharray="3 3" />
      <rect x={hitX - 18} y={139} width={36} height={20} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={hitX} y={153} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        x = ?
      </text>

      {/* Függvény felirat */}
      <rect x={262} y={16} width={96} height={22} rx={6} fill={increasing ? INDIGO_BG : LILAC} />
      <text x={310} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={increasing ? DARK_INDIGO : DARK_PURPLE}>
        {funcLabel}
      </text>
    </svg>
  );
}

/** 2. Felezési idő lépcsős ábra (m₀ → m₀/2 → ... → célmennyiség, t = ?). */
export function QuizHalfLifeDiagram({
  startLabel,
  endLabel,
  halfLifeLabel,
}: {
  startLabel: string;
  endLabel: string;
  halfLifeLabel: string;
}) {
  const W = 400;
  const H = 148;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Felezési idejű bomlás ábrája: induló mennyiség ${startLabel}, célmennyiség ${endLabel}, felezési idő ${halfLifeLabel}, keresett idő t = ?`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={200} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Felezési idő: T = {halfLifeLabel}
      </text>

      {/* Oszlopok: 100%, 50%, ..., cél */}
      <rect x={36} y={46} width={58} height={66} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={65} y={84} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_INDIGO}>
        {startLabel}
      </text>
      <text x={65} y={128} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        t = 0
      </text>

      {/* Nyíl */}
      <line x1={100} y1={78} x2={126} y2={78} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points="130,78 122,74 122,82" fill={PURPLE} />
      <text x={114} y={71} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={PURPLE}>
        ÷2
      </text>

      <rect x={136} y={78} width={58} height={34} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={165} y={99} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        fele
      </text>
      <text x={165} y={128} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        t = T
      </text>

      {/* Szaggatott nyíl ... */}
      <line x1={202} y1={94} x2={272} y2={94} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
      <polygon points="277,94 269,90 269,98" fill={MUTED} />
      <text x={238} y={86} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        több lépés
      </text>

      {/* Cél oszlop */}
      <rect x={284} y={92} width={82} height={20} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={325} y={106} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAL}>
        {endLabel}
      </text>
      <rect x={298} y={117} width={54} height={19} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={325} y={130} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#92400e">
        t = ?
      </text>
    </svg>
  );
}

/** 3. Kamatos kamat idővonal (K₀ → qⁿ → Kₙ, n = ?). */
export function QuizCompoundInterestFlow({
  startAmount,
  rateLabel,
  targetAmount,
}: {
  startAmount: string;
  rateLabel: string;
  targetAmount: string;
}) {
  const W = 400;
  const H = 130;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Kamatos kamat idővonal: induló összeg ${startAmount}, kamatláb ${rateLabel}, célösszeg ${targetAmount}, keresett évek száma n = ?`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      {/* Bal doboz: K₀ */}
      <rect x={20} y={36} width={112} height={54} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={76} y={56} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
        Kezdeti összeg (K₀)
      </text>
      <text x={76} y={77} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>
        {startAmount}
      </text>

      {/* Középső nyíl */}
      <line x1={136} y1={63} x2={256} y2={63} stroke={TEAL} strokeWidth={2.2} />
      <polygon points="262,63 253,58 253,68" fill={TEAL} />
      <rect x={150} y={28} width={96} height={24} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={198} y={44} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        {rateLabel} / év
      </text>
      <text x={198} y={84} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
        n = ? év
      </text>

      {/* Jobb doboz: Kₙ */}
      <rect x={266} y={36} width={114} height={54} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={323} y={56} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        Célösszeg (Kₙ)
      </text>
      <text x={323} y={77} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {targetAmount}
      </text>
    </svg>
  );
}

/** 4. Közös alapra hozás sémája (bal és jobb oldal → közös alap b, x = ?). */
export function QuizCommonBaseBox({
  leftExpr,
  rightExpr,
  hintBase,
}: {
  leftExpr: string;
  rightExpr: string;
  hintBase: string;
}) {
  const W = 380;
  const H = 128;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Közös alapra hozás séma: ${leftExpr} = ${rightExpr}, javasolt közös alap ${hintBase}`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <rect x={26} y={24} width={136} height={46} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.6} />
      <text x={94} y={53} textAnchor="middle" fontSize={15} fontWeight={800} fill={DARK_INDIGO}>
        {leftExpr}
      </text>

      <text x={190} y={53} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        =
      </text>

      <rect x={218} y={24} width={136} height={46} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={286} y={53} textAnchor="middle" fontSize={15} fontWeight={800} fill={DARK_PURPLE}>
        {rightExpr}
      </text>

      <rect x={76} y={84} width={228} height={28} rx={7} fill={LILAC} />
      <text x={190} y={102} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Írd át mindkét oldalt {hintBase}-es alapra!  x = ?
      </text>
    </svg>
  );
}

/** 5. Baktériumszaporodás / duplázódási görbe t = ? jelöléssel. */
export function QuizGrowthCurve({
  startLabel,
  targetLabel,
  ruleLabel,
}: {
  startLabel: string;
  targetLabel: string;
  ruleLabel: string;
}) {
  const W = 380;
  const H = 165;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Exponenciális növekedés grafikonja: kezdeti érték ${startLabel}, cél ${targetLabel}, szabály ${ruleLabel}, t = ?`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={62} y1={134} x2={348} y2={134} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="353,134 345,130 345,138" fill={SLATE} />
      <text x={352} y={148} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
        t (idő)
      </text>
      <line x1={62} y1={140} x2={62} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="62,19 58,27 66,27" fill={SLATE} />

      <path d="M 62 116 C 140 112 210 92 296 34" fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={62} cy={116} r={3.5} fill="#ffffff" stroke={TEAL} strokeWidth={2} />
      <text x={55} y={120} textAnchor="end" fontSize={10} fontWeight={700} fill={SLATE}>
        {startLabel}
      </text>

      <circle cx={262} cy={58} r={4.2} fill={TEAL} />
      <line x1={62} y1={58} x2={262} y2={58} stroke={TEAL} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={262} y1={58} x2={262} y2={134} stroke={TEAL} strokeWidth={1.3} strokeDasharray="3 3" />
      <text x={55} y={62} textAnchor="end" fontSize={10} fontWeight={700} fill={TEAL}>
        {targetLabel}
      </text>
      <rect x={242} y={137} width={40} height={19} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={262} y={150} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={TEAL}>
        t = ?
      </text>

      <rect x={80} y={18} width={170} height={22} rx={6} fill={INDIGO_BG} />
      <text x={165} y={33} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        {ruleLabel}
      </text>
    </svg>
  );
}
