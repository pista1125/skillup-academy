/** 16.2 Események – középszintű kvíz ábrák (nem-spoileres). */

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

/** 1. Kvíz ábra: Venn-diagram (csak A = 0,25, metszet = 0,15, csak B = 0,30, kívül = ?). */
export function QuizKozepVennFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Venn-diagram két eseményről: csak A 0,25, metszet 0,15, csak B 0,30"
    >
      <rect x={8} y={8} width={324} height={159} rx={10} fill="#f8fafc" stroke={SLATE} strokeWidth={1.4} />
      <text x={20} y={28} fontSize={12} fontWeight={700} fill={SLATE}>
        Ω
      </text>

      <circle cx={126} cy={92} r={52} fill={INDIGO_BG} fillOpacity={0.75} stroke={INDIGO} strokeWidth={2} />
      <circle cx={196} cy={92} r={52} fill={AMBER_BG} fillOpacity={0.75} stroke={AMBER} strokeWidth={2} />

      <text x={96} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <text x={96} y={97} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        0,25
      </text>

      <text x={161} y={97} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        0,15
      </text>

      <text x={226} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        B
      </text>
      <text x={226} y={97} textAnchor="middle" fontSize={13} fontWeight={700} fill={AMBER}>
        0,30
      </text>

      <text x={294} y={152} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        kívül: ?
      </text>
    </svg>
  );
}

/** 2. Kvíz ábra: Kétlépéses független fa-diagram (0,7 és 0,5). */
export function QuizKozepTreeFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 190"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kétlépéses fa-diagram független kísérletekhez: első szint 0,7 és 0,3, második szint 0,5 és 0,5"
    >
      <rect x={6} y={6} width={328} height={178} rx={10} fill="#f8fafc" stroke={LIGHT_GRAY} />
      <circle cx={34} cy={95} r={6} fill={PURPLE} />

      <line x1={40} y1={92} x2={125} y2={52} stroke={EMERALD} strokeWidth={2} />
      <line x1={40} y1={98} x2={125} y2={138} stroke={ROSE} strokeWidth={2} />
      <text x={74} y={64} fontSize={11} fontWeight={700} fill={EMERALD}>
        0,7
      </text>
      <text x={74} y={134} fontSize={11} fontWeight={700} fill={ROSE}>
        0,3
      </text>

      <rect x={125} y={39} width={38} height={26} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.5} />
      <text x={144} y={56} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        A
      </text>
      <rect x={125} y={125} width={38} height={26} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={144} y={142} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Ā
      </text>

      <line x1={163} y1={48} x2={250} y2={32} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={163} y1={56} x2={250} y2={74} stroke={MUTED} strokeWidth={1.8} />
      <line x1={163} y1={134} x2={250} y2={116} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={163} y1={142} x2={250} y2={158} stroke={MUTED} strokeWidth={1.8} />

      <text x={204} y={34} fontSize={10.5} fontWeight={700} fill={INDIGO}>
        0,5
      </text>
      <text x={204} y={76} fontSize={10.5} fontWeight={700} fill={MUTED}>
        0,5
      </text>
      <text x={204} y={118} fontSize={10.5} fontWeight={700} fill={INDIGO}>
        0,5
      </text>
      <text x={204} y={160} fontSize={10.5} fontWeight={700} fill={MUTED}>
        0,5
      </text>

      {[
        { y: 32, lbl: 'B', bg: INDIGO_BG, st: INDIGO, tc: DARK_INDIGO },
        { y: 74, lbl: 'B̄', bg: '#f1f5f9', st: MUTED, tc: SLATE },
        { y: 116, lbl: 'B', bg: INDIGO_BG, st: INDIGO, tc: DARK_INDIGO },
        { y: 158, lbl: 'B̄', bg: '#f1f5f9', st: MUTED, tc: SLATE },
      ].map((n) => (
        <g key={n.y}>
          <rect x={250} y={n.y - 12} width={34} height={24} rx={5} fill={n.bg} stroke={n.st} strokeWidth={1.4} />
          <text x={267} y={n.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={n.tc}>
            {n.lbl}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 3. Kvíz ábra: Párhuzamosan kapcsolt két független elem (0,8 és 0,9). */
export function QuizKozepParallelFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 135"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Párhuzamosan kapcsolt két független elem: A 0,8 és B 0,9 megbízhatósággal"
    >
      <rect x={6} y={6} width={328} height={123} rx={10} fill="#f8fafc" stroke={LIGHT_GRAY} />

      <circle cx={34} cy={68} r={4.5} fill={SLATE} />
      <line x1={34} y1={68} x2={82} y2={68} stroke={SLATE} strokeWidth={2.2} />
      <line x1={82} y1={42} x2={82} y2={94} stroke={SLATE} strokeWidth={2.2} />
      <line x1={82} y1={42} x2={122} y2={42} stroke={SLATE} strokeWidth={2} />
      <line x1={82} y1={94} x2={122} y2={94} stroke={SLATE} strokeWidth={2} />

      <rect x={122} y={26} width={96} height={32} rx={7} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.8} />
      <text x={170} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        A (p = 0,8)
      </text>

      <rect x={122} y={78} width={96} height={32} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={170} y={98} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B (p = 0,9)
      </text>

      <line x1={218} y1={42} x2={258} y2={42} stroke={SLATE} strokeWidth={2} />
      <line x1={218} y1={94} x2={258} y2={94} stroke={SLATE} strokeWidth={2} />
      <line x1={258} y1={42} x2={258} y2={94} stroke={SLATE} strokeWidth={2.2} />
      <line x1={258} y1={68} x2={306} y2={68} stroke={SLATE} strokeWidth={2.2} />
      <circle cx={306} cy={68} r={4.5} fill={SLATE} />
    </svg>
  );
}

/** 4. Kvíz ábra: Soros kapcsolás három független elemmel (0,9; 0,8; 0,5). */
export function QuizKozepSeriesFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 110"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Sorba kapcsolt három független alkatrész 0,9, 0,8 és 0,5 megbízhatósággal"
    >
      <rect x={6} y={6} width={328} height={98} rx={10} fill="#f8fafc" stroke={LIGHT_GRAY} />

      <circle cx={22} cy={55} r={4} fill={SLATE} />
      <line x1={22} y1={55} x2={44} y2={55} stroke={SLATE} strokeWidth={2.2} />

      <rect x={44} y={37} width={72} height={36} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={80} y={59} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        0,9
      </text>

      <line x1={116} y1={55} x2={134} y2={55} stroke={SLATE} strokeWidth={2.2} />

      <rect x={134} y={37} width={72} height={36} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={170} y={59} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        0,8
      </text>

      <line x1={206} y1={55} x2={224} y2={55} stroke={SLATE} strokeWidth={2.2} />

      <rect x={224} y={37} width={72} height={36} rx={7} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.8} />
      <text x={260} y={59} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        0,5
      </text>

      <line x1={296} y1={55} x2={318} y2={55} stroke={SLATE} strokeWidth={2.2} />
      <circle cx={318} cy={55} r={4} fill={SLATE} />
    </svg>
  );
}

/** 5. Kvíz ábra: Három szektoros szerencsekerék (teljes eseményrendszer: 45%, 35%, 20%). */
export function QuizKozepWheelFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 170"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Három szektorra osztott szerencsekerék: Piros 45 százalék, Kék 35 százalék, Zöld 20 százalék"
    >
      <rect x={6} y={6} width={328} height={158} rx={10} fill="#f8fafc" stroke={LIGHT_GRAY} />

      {/* Kör középpont (106, 85), sugár 60 */}
      {/* Piros: 0° -> 162° (45%) */}
      <path d="M 106 85 L 106 25 A 60 60 0 0 1 124.5 142.1 Z" fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      {/* Kék: 162° -> 288° (35%) */}
      <path d="M 106 85 L 124.5 142.1 A 60 60 0 0 1 48.9 66.5 Z" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      {/* Zöld: 288° -> 360° (20%) */}
      <path d="M 106 85 L 48.9 66.5 A 60 60 0 0 1 106 25 Z" fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.8} />
      <circle cx={106} cy={85} r={4} fill={SLATE} />

      {/* Jelmagyarázat */}
      <rect x={196} y={38} width={16} height={16} rx={4} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={220} y={51} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Piros: 45%
      </text>

      <rect x={196} y={76} width={16} height={16} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={220} y={89} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Kék: 35%
      </text>

      <rect x={196} y={114} width={16} height={16} rx={4} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.5} />
      <text x={220} y={127} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Zöld: 20%
      </text>
    </svg>
  );
}
