/** 7.1 Arányosság – emelt szintű gyakorló kvíz ábrái (megoldást nem árulnak el; 0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

// 1. Arányok láncba kapcsolása
export function QuizRatioChainPrompt({
  ab,
  bc,
}: {
  ab: string;
  bc: string;
}) {
  return (
    <svg
      viewBox="0 0 430 124"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Arányok láncba kapcsolása: a : b = ${ab} és b : c = ${bc}, keressük az a : b : c arányt`}
    >
      <rect x={24} y={18} width={166} height={46} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={107} y={46} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        a : b = {ab}
      </text>

      <rect x={240} y={18} width={166} height={46} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={323} y={46} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        b : c = {bc}
      </text>

      <text x={215} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={MUTED}>
        és
      </text>

      <rect x={115} y={78} width={200} height={34} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.5} />
      <text x={215} y={100} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        a : b : c = ?
      </text>
    </svg>
  );
}

// 2. Területarány alaprajzon (magyar derékszög-jelöléssel!)
export function QuizAreaScalePrompt({
  scale,
  planArea,
}: {
  scale: string;
  planArea: string;
}) {
  return (
    <svg
      viewBox="0 0 430 144"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Alaprajz ${scale} méretaránnyal, rajzi terület ${planArea}, keressük a valóságos területet`}
    >
      {/* Bal: Alaprajz */}
      <rect x={26} y={24} width={144} height={96} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={98} y={42} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        Térkép / alaprajz
      </text>
      <rect x={54} y={52} width={88} height={54} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      {/* Magyar derékszög-jelölés */}
      <path d="M 54 94 A 12 12 0 0 1 66 106" fill="none" stroke={DARK_INDIGO} strokeWidth={1.2} />
      <circle cx={59} cy={101} r={1.4} fill={DARK_INDIGO} />
      <text x={98} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        {planArea}
      </text>

      {/* Középső nyíl */}
      <line x1={178} y1={72} x2={244} y2={72} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="250,72 241,67 241,77" fill={PURPLE} />
      <text x={212} y={62} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        {scale}
      </text>

      {/* Jobb: Valóság */}
      <rect x={258} y={24} width={146} height={96} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={331} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        Valóságos terület
      </text>
      <text x={331} y={86} textAnchor="middle" fontSize={16} fontWeight={700} fill={ROSE}>
        T = ?
      </text>
    </svg>
  );
}

// 3. Összetett arányosság táblázat
export function QuizCompoundTablePrompt({
  row1,
  row2,
}: {
  row1: [string, string, string];
  row2: [string, string, string];
}) {
  const headers = ['Gépek', 'Napok', 'Darabszám'];
  return (
    <svg
      viewBox="0 0 420 124"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Összetett arányosság táblázat: gépek száma, napok száma és legyártott darabszám"
    >
      <rect x={24} y={14} width={372} height={96} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <rect x={24} y={14} width={372} height={30} rx={10} fill={INDIGO_BG} />
      <rect x={24} y={32} width={372} height={12} fill={INDIGO_BG} />
      <line x1={24} y1={44} x2={396} y2={44} stroke={GRID} strokeWidth={1.4} />
      <line x1={24} y1={77} x2={396} y2={77} stroke={GRID} strokeWidth={1.4} />
      <line x1={148} y1={14} x2={148} y2={110} stroke={GRID} strokeWidth={1.3} />
      <line x1={272} y1={14} x2={272} y2={110} stroke={GRID} strokeWidth={1.3} />

      {headers.map((h, i) => (
        <text key={h} x={86 + i * 124} y={34} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          {h}
        </text>
      ))}
      {row1.map((v, i) => (
        <text key={`r1-${i}`} x={86 + i * 124} y={65} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
          {v}
        </text>
      ))}
      {row2.map((v, i) => (
        <text
          key={`r2-${i}`}
          x={86 + i * 124}
          y={98}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={700}
          fill={v === '?' ? ROSE : PURPLE}
        >
          {v}
        </text>
      ))}
    </svg>
  );
}

// 4. Oda-vissza út átlagsebesség ábra
export function QuizRoundTripSpeedPrompt({ v1, v2 }: { v1: string; v2: string }) {
  return (
    <svg
      viewBox="0 0 430 128"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Oda-vissza út: oda ${v1}, vissza ${v2}, keressük az átlagsebességet`}
    >
      <circle cx={64} cy={62} r={16} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={64} y={67} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <circle cx={366} cy={62} r={16} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <text x={366} y={67} textAnchor="middle" fontSize={13} fontWeight={700} fill={TEAL}>
        B
      </text>

      {/* Oda nyíl */}
      <path d="M 88 50 Q 215 24 340 50" fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <polygon points="346,51 336,44 337,54" fill={INDIGO} />
      <text x={215} y={30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Oda: {v1}
      </text>

      {/* Vissza nyíl */}
      <path d="M 342 74 Q 215 100 90 74" fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="84,73 94,80 93,70" fill={PURPLE} />
      <text x={215} y={106} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Vissza (azonos út): {v2}
      </text>

      <text x={215} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        v átlag = ?
      </text>
    </svg>
  );
}

// 5. Térfogat-/tömegarány makett ábra
export function QuizModelScaleCubePrompt({ scale, modelMass }: { scale: string; modelMass: string }) {
  return (
    <svg
      viewBox="0 0 430 138"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Makett és valóságos test ${scale} méretaránnyal, a makett tömege ${modelMass}`}
    >
      {/* Kis kocka (makett) */}
      <g transform="translate(56, 54)">
        <rect x={0} y={14} width={44} height={44} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
        <polygon points="0,14 14,2 58,2 44,14" fill="#fde68a" stroke={AMBER} strokeWidth={1.4} />
        <polygon points="44,14 58,2 58,46 44,58" fill="#fcd34d" stroke={AMBER} strokeWidth={1.4} />
        <text x={29} y={76} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
          Makett: {modelMass}
        </text>
      </g>

      {/* Méretarány nyíl */}
      <line x1={144} y1={76} x2={228} y2={76} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="234,76 225,71 225,81" fill={PURPLE} />
      <text x={188} y={65} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {scale}
      </text>
      <text x={188} y={94} textAnchor="middle" fontSize={10} fill={MUTED}>
        (azonos anyag)
      </text>

      {/* Nagy kocka (valóság) */}
      <g transform="translate(260, 22)">
        <rect x={0} y={22} width={76} height={76} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
        <polygon points="0,22 22,4 98,4 76,22" fill="#99f6e4" stroke={TEAL} strokeWidth={1.5} />
        <polygon points="76,22 98,4 98,80 76,98" fill="#5eead4" stroke={TEAL} strokeWidth={1.5} />
        <text x={38} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
          m = ?
        </text>
      </g>
    </svg>
  );
}
