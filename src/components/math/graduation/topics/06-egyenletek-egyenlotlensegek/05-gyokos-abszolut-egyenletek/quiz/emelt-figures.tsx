/** 6.5 Négyzetgyökös és abszolútértékes egyenletek – emelt szintű kvíz SVG-ábrái (megoldást nem árulnak el, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const INDIGO_BG = '#e0e7ff';
const LILAC = '#ede9fe';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';
const DARK_PURPLE = '#4c1d95';

// 1. Esetszétválasztás 3 tartománya számegyenesen (eredmények nélkül)
export function QuizEmeltCaseLine({
  z1Label,
  z2Label,
  eqLabel,
}: {
  z1Label: string;
  z2Label: string;
  eqLabel: string;
}) {
  const W = 450;
  const H = 135;
  const x1 = 160;
  const x2 = 290;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`A ${eqLabel} egyenlet három tartománya a ${z1Label} és ${z2Label} zérushelyek mentén`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={W / 2} y={28} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
        {eqLabel}
      </text>

      <rect x={22} y={40} width={x1 - 22} height={74} rx={6} fill={INDIGO_BG} opacity={0.5} />
      <rect x={x1} y={40} width={x2 - x1} height={74} fill={AMBER_BG} opacity={0.5} />
      <rect x={x2} y={40} width={428 - x2} height={74} rx={6} fill={TEAL_BG} opacity={0.5} />

      <line x1={26} y1={82} x2={420} y2={82} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="426,82 418,78 418,86" fill={SLATE} />

      <line x1={x1} y1={40} x2={x1} y2={114} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={x2} y1={40} x2={x2} y2={114} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />

      <circle cx={x1} cy={82} r={5} fill={PURPLE} />
      <circle cx={x2} cy={82} r={5} fill={PURPLE} />
      <text x={x1} y={102} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_PURPLE}>
        {z1Label}
      </text>
      <text x={x2} y={102} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_PURPLE}>
        {z2Label}
      </text>

      <text x={91} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        I. eset (?)
      </text>
      <text x={225} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill="#92400e">
        II. eset (?)
      </text>
      <text x={359} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill="#115e59">
        III. eset (?)
      </text>
    </svg>
  );
}

// 2. V-alakú grafikon és ferde egyenes metszéspontja (x = ?)
export function QuizEmeltVAndSlope({
  vLabel,
  lineLabel,
}: {
  vLabel: string;
  lineLabel: string;
}) {
  const W = 440;
  const H = 195;
  const oy = 152;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`A ${vLabel} V-alakú grafikon és a ${lineLabel} egyenes sematikus metszéspontja`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <line x1={28} y1={oy} x2={408} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="413,152 405,148 405,156" fill={SLATE} />
      <text x={412} y={168} textAnchor="end" fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* V-alakú grafikon */}
      <polyline points="75,32 195,152 335,28" fill="none" stroke={INDIGO} strokeWidth={2.7} strokeLinejoin="round" />
      <text x={78} y={44} fontSize={11} fontWeight={700} fill={INDIGO}>
        {vLabel}
      </text>

      {/* Meredekebb ferde egyenes */}
      <line x1={210} y1={178} x2={340} y2={24} stroke={PURPLE} strokeWidth={2.4} />
      <text x={346} y={40} fontSize={11} fontWeight={700} fill={PURPLE}>
        {lineLabel}
      </text>

      {/* Metszéspont x = ? */}
      <line x1={286} y1={72} x2={286} y2={oy} stroke={TEAL} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={286} cy={72} r={5.5} fill={TEAL} stroke="#ffffff" strokeWidth={2} />
      <text x={286} y={oy + 17} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
        x = ?
      </text>
    </svg>
  );
}

// 3. Két gyök közös értelmezési tartománya
export function QuizEmeltTwoRadicalsDomain({
  expr1,
  expr2,
}: {
  expr1: string;
  expr2: string;
}) {
  const W = 440;
  const H = 130;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Két gyökjel alatti feltétel (${expr1} ≥ 0 és ${expr2} ≥ 0) közös értelmezési tartománya`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <rect x={24} y={24} width={175} height={36} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={111} y={46} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
        {expr1} ≥ 0
      </text>

      <rect x={241} y={24} width={175} height={36} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={328} y={46} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_PURPLE}>
        {expr2} ≥ 0
      </text>

      <text x={220} y={47} textAnchor="middle" fontSize={13} fontWeight={800} fill={MUTED}>
        ∩
      </text>

      <rect x={115} y={76} width={210} height={34} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={220} y={97} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#115e59">
        Közös É.T.: x ∈ ?
      </text>
    </svg>
  );
}

// 4. Új ismeretlen bevezetése (t = √… ≥ 0)
export function QuizEmeltSubstitutionBox({ subLabel }: { subLabel: string }) {
  const W = 440;
  const H = 115;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Új ismeretlen bevezetése: ${subLabel} nemnegatív, majd másodfokú egyenlet és visszahelyettesítés`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <rect x={20} y={30} width={132} height={54} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={86} y={53} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={DARK_INDIGO}>
        {subLabel}
      </text>
      <text x={86} y={71} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        (t ≥ 0)
      </text>

      <line x1={156} y1={57} x2={174} y2={57} stroke={MUTED} strokeWidth={2} />
      <polygon points="178,57 171,53 171,61" fill={MUTED} />

      <rect x={182} y={30} width={112} height={54} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={238} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill={DARK_PURPLE}>
        Másodfokú
      </text>
      <text x={238} y={71} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        t = ?
      </text>

      <line x1={298} y1={57} x2={316} y2={57} stroke={MUTED} strokeWidth={2} />
      <polygon points="320,57 313,53 313,61" fill={MUTED} />

      <rect x={324} y={30} width={96} height={54} rx={9} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={372} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill="#115e59">
        Vissza:
      </text>
      <text x={372} y={71} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        x = ?
      </text>
    </svg>
  );
}

// 5. Derékszögű háromszög gyökös oldalakkal (magyar derékszög-jelölés: negyedkörív + pont!)
export function QuizEmeltRightTriangle({
  leg1Label,
  leg2Label,
  hypLabel,
}: {
  leg1Label: string;
  leg2Label: string;
  hypLabel: string;
}) {
  const W = 400;
  const H = 175;
  // Derékszög csúcs: (100, 140), jobb csúcs: (290, 140), felső csúcs: (100, 36)
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Derékszögű háromszög ${leg1Label} és ${leg2Label} befogókkal, valamint ${hypLabel} átfogóval`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <polygon points="100,140 290,140 100,36" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.4} strokeLinejoin="round" />

      {/* Magyar derékszög-jelölés (negyedkörív + benne pont) a (100, 140) csúcsnál */}
      <path d="M 120 140 A 20 20 0 0 0 100 120" fill="none" stroke={DARK_INDIGO} strokeWidth={1.7} />
      <circle cx={107} cy={133} r={2} fill={DARK_INDIGO} />

      {/* Oldalfeliratok */}
      <text x={88} y={92} textAnchor="end" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
        {leg1Label}
      </text>
      <text x={195} y={160} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
        {leg2Label}
      </text>
      <text x={212} y={78} textAnchor="start" fontSize={12} fontWeight={800} fill={PURPLE}>
        {hypLabel}
      </text>
    </svg>
  );
}
