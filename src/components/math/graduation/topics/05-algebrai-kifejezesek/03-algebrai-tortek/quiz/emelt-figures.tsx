/** 5.3 Algebrai törtek – emelt szintű kvíz segítő ábrái (nem árulják el a megoldást, 0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

/** 1. Két nevező dobozban, alatta az LKKT helye „?”. */
export function QuizLcmBoxes({ den1, den2 }: { den1: string; den2: string }) {
  return (
    <svg
      viewBox="0 0 420 132"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Közös nevező keresése a ${den1} és ${den2} nevezőkhöz`}
    >
      <rect x={20} y={14} width={170} height={44} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={105} y={41} textAnchor="middle" fontSize={14} fontWeight={700} fill={INDIGO}>
        {den1}
      </text>

      <rect x={230} y={14} width={170} height={44} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={315} y={41} textAnchor="middle" fontSize={14} fontWeight={700} fill={PURPLE}>
        {den2}
      </text>

      <line x1={105} y1={58} x2={175} y2={82} stroke={SLATE} strokeWidth={1.5} />
      <line x1={315} y1={58} x2={245} y2={82} stroke={SLATE} strokeWidth={1.5} />

      <rect x={115} y={82} width={190} height={38} rx={9} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={210} y={106} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
        LKKT = ?
      </text>
    </svg>
  );
}

/** 2. Törtek osztása: 3 vizsgálandó hely kiemelve, értékek nélkül. */
export function QuizDivisionSlots({ a, b, c, d }: { a: string; b: string; c: string; d: string }) {
  return (
    <svg
      viewBox="0 0 400 120"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Osztás értelmezési tartománya: (${a})/(${b}) : (${c})/(${d})`}
    >
      <text x={105} y={38} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {a}
      </text>
      <line x1={40} y1={48} x2={170} y2={48} stroke={SLATE} strokeWidth={2} />
      <rect x={44} y={56} width={122} height={28} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} />
      <text x={105} y={75} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        {b}
      </text>

      <text x={198} y={55} textAnchor="middle" fontSize={22} fontWeight={800} fill={PURPLE}>
        :
      </text>

      <rect x={228} y={16} width={122} height={28} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={289} y={35} textAnchor="middle" fontSize={14} fontWeight={700} fill={AMBER}>
        {c}
      </text>
      <line x1={224} y1={48} x2={354} y2={48} stroke={SLATE} strokeWidth={2} />
      <rect x={228} y={56} width={122} height={28} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} />
      <text x={289} y={75} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        {d}
      </text>

      <text x={200} y={108} textAnchor="middle" fontSize={11} fill={MUTED}>
        Mely értékek kizártak a három kiemelt mezőből?
      </text>
    </svg>
  );
}

/** 3. Emeletes tört kártya kiemelt főtörtvonallal. */
export function QuizCompoundTower({ top, bottom }: { top: string; bottom: string }) {
  return (
    <svg
      viewBox="0 0 380 120"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Emeletes tört: számláló ${top}, nevező ${bottom}`}
    >
      <rect x={16} y={12} width={220} height={96} rx={10} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.6} />
      <text x={126} y={44} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {top}
      </text>
      <line x1={32} y1={60} x2={220} y2={60} stroke={PURPLE} strokeWidth={3} strokeLinecap="round" />
      <text x={126} y={86} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {bottom}
      </text>

      <text x={256} y={66} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        =
      </text>

      <rect x={280} y={34} width={78} height={52} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <text x={319} y={67} textAnchor="middle" fontSize={22} fontWeight={800} fill={TEAL}>
        ?
      </text>
    </svg>
  );
}

/** 4. Egész rész leválasztásának sablonja (q + r / nevező). */
export function QuizIntegerSplit({ num, den }: { num: string; den: string }) {
  return (
    <svg
      viewBox="0 0 420 100"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Egész rész leválasztása: (${num})/(${den}) = ? + ?/(${den})`}
    >
      <text x={74} y={40} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {num}
      </text>
      <line x1={26} y1={50} x2={122} y2={50} stroke={SLATE} strokeWidth={2} />
      <text x={74} y={71} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {den}
      </text>

      <text x={150} y={56} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        =
      </text>

      <rect x={174} y={32} width={44} height={36} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={196} y={56} textAnchor="middle" fontSize={16} fontWeight={800} fill={INDIGO}>
        ?
      </text>

      <text x={238} y={56} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        +
      </text>

      <rect x={274} y={14} width={44} height={30} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={296} y={34} textAnchor="middle" fontSize={15} fontWeight={800} fill={ROSE}>
        ?
      </text>
      <line x1={260} y1={50} x2={334} y2={50} stroke={SLATE} strokeWidth={2} />
      <text x={297} y={71} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {den}
      </text>

      <text x={378} y={55} textAnchor="middle" fontSize={14} fontWeight={700} fill={TEAL}>
        ∈ ℤ
      </text>
    </svg>
  );
}
