/** 16.2 Események – emelt szintű kvíz ábrák (nem-spoileres). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const LIGHT_GRAY = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** 1. Emelt kvíz ábra: 2x2-es kontingenciatáblázat (100 fős minta). */
export function QuizEmeltContingencyFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 154"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kontingenciatáblázat 100 tanulóról: sportol és nyelvvizsga megoszlása"
    >
      <rect x={8} y={8} width={344} height={138} rx={10} fill="#ffffff" stroke={LIGHT_GRAY} strokeWidth={1.4} />
      <rect x={8} y={8} width={344} height={32} rx={10} fill={INDIGO_BG} />

      <text x={66} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Csoport
      </text>
      <text x={162} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Sportol (S)
      </text>
      <text x={246} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Nem sportol
      </text>
      <text x={320} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Össz.
      </text>

      <line x1={8} y1={72} x2={352} y2={72} stroke={LIGHT_GRAY} />
      <line x1={8} y1={108} x2={352} y2={108} stroke={SLATE} strokeWidth={1.2} />
      <line x1={122} y1={8} x2={122} y2={146} stroke={LIGHT_GRAY} />
      <line x1={202} y1={8} x2={202} y2={146} stroke={LIGHT_GRAY} />
      <line x1={290} y1={8} x2={290} y2={146} stroke={LIGHT_GRAY} />

      <text x={66} y={59} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        Nyelvvizsga (N)
      </text>
      <text x={162} y={59} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        24
      </text>
      <text x={246} y={59} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        16
      </text>
      <text x={320} y={59} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        40
      </text>

      <text x={66} y={95} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        Nincs (N̄)
      </text>
      <text x={162} y={95} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        36
      </text>
      <text x={246} y={95} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        24
      </text>
      <text x={320} y={95} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        60
      </text>

      <text x={66} y={131} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Összesen
      </text>
      <text x={162} y={131} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        60
      </text>
      <text x={246} y={131} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        40
      </text>
      <text x={320} y={131} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        100
      </text>
    </svg>
  );
}

/** 2. Emelt kvíz ábra: Kétlépcsős teljes valószínűség fa-diagram (B₁: 0,7 -> 0,1; B₂: 0,3 -> 0,2). */
export function QuizEmeltTreeFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 192"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kétlépcsős fa-diagram teljes valószínűség és Bayes-tétel számításához"
    >
      <rect x={6} y={6} width={348} height={180} rx={10} fill="#f8fafc" stroke={LIGHT_GRAY} />
      <circle cx={34} cy={96} r={6} fill={INDIGO} />

      <line x1={40} y1={93} x2={126} y2={52} stroke={INDIGO} strokeWidth={2} />
      <line x1={40} y1={99} x2={126} y2={140} stroke={AMBER} strokeWidth={2} />
      <text x={74} y={64} fontSize={11} fontWeight={700} fill={INDIGO}>
        0,7
      </text>
      <text x={74} y={136} fontSize={11} fontWeight={700} fill={AMBER}>
        0,3
      </text>

      <rect x={126} y={39} width={44} height={26} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={148} y={56} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B₁
      </text>
      <rect x={126} y={127} width={44} height={26} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={148} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        B₂
      </text>

      <line x1={170} y1={48} x2={266} y2={32} stroke={ROSE} strokeWidth={2} />
      <line x1={170} y1={56} x2={266} y2={74} stroke={MUTED} strokeWidth={1.6} />
      <line x1={170} y1={136} x2={266} y2={118} stroke={ROSE} strokeWidth={2} />
      <line x1={170} y1={144} x2={266} y2={160} stroke={MUTED} strokeWidth={1.6} />

      <text x={214} y={33} fontSize={10.5} fontWeight={700} fill={ROSE}>
        0,1
      </text>
      <text x={214} y={76} fontSize={10.5} fill={MUTED}>
        0,9
      </text>
      <text x={214} y={119} fontSize={10.5} fontWeight={700} fill={ROSE}>
        0,2
      </text>
      <text x={214} y={162} fontSize={10.5} fill={MUTED}>
        0,8
      </text>

      {[
        { y: 32, lbl: 'A', bg: ROSE_BG, st: ROSE, tc: DARK_ROSE },
        { y: 74, lbl: 'Ā', bg: '#f1f5f9', st: MUTED, tc: SLATE },
        { y: 118, lbl: 'A', bg: ROSE_BG, st: ROSE, tc: DARK_ROSE },
        { y: 160, lbl: 'Ā', bg: '#f1f5f9', st: MUTED, tc: SLATE },
      ].map((n) => (
        <g key={n.y}>
          <rect x={266} y={n.y - 12} width={36} height={24} rx={5} fill={n.bg} stroke={n.st} strokeWidth={1.4} />
          <text x={284} y={n.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={n.tc}>
            {n.lbl}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 3. Emelt kvíz ábra: Venn-diagram ismeretlen metszettel x (P(A)=0,5, P(B)=0,4, P(A ∪ B)=0,7). */
export function QuizEmeltVennFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Venn-diagram két eseményről ismeretlen x metszettel"
    >
      <rect x={8} y={8} width={324} height={159} rx={10} fill="#f8fafc" stroke={SLATE} strokeWidth={1.4} />
      <text x={20} y={28} fontSize={11.5} fontWeight={700} fill={SLATE}>
        P(A) = 0,5  |  P(B) = 0,4  |  P(A ∪ B) = 0,7
      </text>

      <circle cx={132} cy={100} r={48} fill={INDIGO_BG} fillOpacity={0.75} stroke={INDIGO} strokeWidth={2} />
      <circle cx={200} cy={100} r={48} fill={EMERALD_BG} fillOpacity={0.75} stroke={EMERALD} strokeWidth={2} />

      <text x={102} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        A \ B
      </text>
      <text x={166} y={104} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        x
      </text>
      <text x={230} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        B \ A
      </text>
    </svg>
  );
}

/** 4. Emelt kvíz ábra: Vegyes soros-párhuzamos rendszer (A és B párhuzamos, majd sorban C-vel). */
export function QuizEmeltMixedSystemFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 135"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Vegyes kapcsolású rendszer: A és B párhuzamosan, majd C-vel sorosan kapcsolva"
    >
      <rect x={6} y={6} width={348} height={123} rx={10} fill="#f8fafc" stroke={LIGHT_GRAY} />

      <circle cx={24} cy={68} r={4} fill={SLATE} />
      <line x1={24} y1={68} x2={56} y2={68} stroke={SLATE} strokeWidth={2.2} />
      <line x1={56} y1={42} x2={56} y2={94} stroke={SLATE} strokeWidth={2.2} />
      <line x1={56} y1={42} x2={82} y2={42} stroke={SLATE} strokeWidth={2} />
      <line x1={56} y1={94} x2={82} y2={94} stroke={SLATE} strokeWidth={2} />

      <rect x={82} y={27} width={80} height={30} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.7} />
      <text x={122} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        A (0,8)
      </text>

      <rect x={82} y={79} width={80} height={30} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.7} />
      <text x={122} y={98} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        B (0,5)
      </text>

      <line x1={162} y1={42} x2={188} y2={42} stroke={SLATE} strokeWidth={2} />
      <line x1={162} y1={94} x2={188} y2={94} stroke={SLATE} strokeWidth={2} />
      <line x1={188} y1={42} x2={188} y2={94} stroke={SLATE} strokeWidth={2.2} />
      <line x1={188} y1={68} x2={224} y2={68} stroke={SLATE} strokeWidth={2.2} />

      <rect x={224} y={51} width={82} height={34} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={265} y={72} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        C (0,9)
      </text>

      <line x1={306} y1={68} x2={336} y2={68} stroke={SLATE} strokeWidth={2.2} />
      <circle cx={336} cy={68} r={4} fill={SLATE} />
    </svg>
  );
}

/** 5. Emelt kvíz ábra: Két urna (1. urna: 3 piros, 2 kék; 2. urna: 1 piros, 4 kék). */
export function QuizEmeltUrnsFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 150"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két urna golyókkal: elsőben 3 piros és 2 kék, másodikban 1 piros és 4 kék"
    >
      <rect x={6} y={6} width={348} height={138} rx={10} fill="#f8fafc" stroke={LIGHT_GRAY} />

      {/* 1. urna */}
      <rect x={28} y={24} width={138} height={102} rx={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.6} />
      <text x={97} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        1. urna (P = 0,5)
      </text>
      <circle cx={62} cy={78} r={11} fill={ROSE} />
      <circle cx={92} cy={78} r={11} fill={ROSE} />
      <circle cx={122} cy={78} r={11} fill={ROSE} />
      <circle cx={77} cy={106} r={11} fill={INDIGO} />
      <circle cx={107} cy={106} r={11} fill={INDIGO} />

      {/* 2. urna */}
      <rect x={194} y={24} width={138} height={102} rx={10} fill="#ffffff" stroke={AMBER} strokeWidth={1.6} />
      <text x={263} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        2. urna (P = 0,5)
      </text>
      <circle cx={228} cy={78} r={11} fill={ROSE} />
      <circle cx={258} cy={78} r={11} fill={INDIGO} />
      <circle cx={288} cy={78} r={11} fill={INDIGO} />
      <circle cx={243} cy={106} r={11} fill={INDIGO} />
      <circle cx={273} cy={106} r={11} fill={INDIGO} />
    </svg>
  );
}
