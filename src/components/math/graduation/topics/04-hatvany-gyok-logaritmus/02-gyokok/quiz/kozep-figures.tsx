/** 4.2 Négyzetgyök és n-edik gyök – középszintű kvíz segítő SVG ábrái (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Négyzet adott területtel, ismeretlen oldallal (magyar derékszög-jelölés). */
export function KozepSquareAreaFig() {
  return (
    <svg
      viewBox="0 0 240 165"
      style={{ width: '100%', maxWidth: 240 }}
      role="img"
      aria-label="72 négyzetcentiméter területű négyzet, oldala ismeretlen"
    >
      <rect x={58} y={20} width={116} height={116} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
      {/* Magyar derékszög-jelölés (negyedkörív + pont) */}
      <path d="M 58 114 A 22 22 0 0 1 80 136" fill="none" stroke={DARK_PURPLE} strokeWidth={1.6} />
      <circle cx={66} cy={128} r={2.2} fill={DARK_PURPLE} />
      <text x={116} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        T = 72 cm²
      </text>
      <text x={116} y={156} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        a = ?
      </text>
    </svg>
  );
}

/** 2. Derékszögű háromszög befogókkal √5 és √20, átfogó c = ? (magyar derékszög-jelölés). */
export function KozepRightTriFig() {
  return (
    <svg
      viewBox="0 0 280 165"
      style={{ width: '100%', maxWidth: 280 }}
      role="img"
      aria-label="Derékszögű háromszög gyök 5 és gyök 20 befogókkal, ismeretlen átfogóval"
    >
      <polygon points="56,132 224,132 56,32" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      {/* Magyar derékszög-jelölés a (56, 132) csúcsban */}
      <path d="M 56 110 A 22 22 0 0 1 78 132" fill="none" stroke={DARK_INDIGO} strokeWidth={1.6} />
      <circle cx={64} cy={124} r={2.2} fill={DARK_INDIGO} />
      <text x={32} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        √5
      </text>
      <text x={140} y={152} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        √20
      </text>
      <text x={154} y={72} textAnchor="start" fontSize={14} fontWeight={700} fill={ROSE}>
        c = ?
      </text>
    </svg>
  );
}

/** 3. Számegyenes egész beosztásokkal (2, 3, 4, 5) egy ismeretlen pont becsléséhez. */
export function KozepNumberLineFig() {
  const ticks = [
    { x: 40, label: '2' },
    { x: 110, label: '3' },
    { x: 180, label: '4' },
    { x: 250, label: '5' },
  ];
  return (
    <svg
      viewBox="0 0 300 90"
      style={{ width: '100%', maxWidth: 300 }}
      role="img"
      aria-label="Számegyenes 2-től 5-ig, rajta jelölt ismeretlen ponttal 3 és 4 között"
    >
      <line x1={20} y1={48} x2={278} y2={48} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="284,48 275,43 275,53" fill={SLATE} />
      {ticks.map((t) => (
        <g key={t.label}>
          <line x1={t.x} y1={40} x2={t.x} y2={56} stroke={SLATE} strokeWidth={1.8} />
          <text x={t.x} y={74} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
            {t.label}
          </text>
        </g>
      ))}
      <circle cx={142} cy={48} r={5.5} fill={ROSE} />
      <text x={142} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        P = ?
      </text>
    </svg>
  );
}

/** 4. Kocka megadott térfogattal, ismeretlen élhosszal. */
export function KozepCubeVolFig() {
  return (
    <svg
      viewBox="0 0 240 170"
      style={{ width: '100%', maxWidth: 240 }}
      role="img"
      aria-label="54 köbcentiméter térfogatú kocka, ismeretlen élhosszal"
    >
      {/* Hátsó lap */}
      <polygon points="94,26 174,26 174,106 94,106" fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      {/* Felső és jobb lap */}
      <polygon points="58,54 94,26 174,26 138,54" fill={LILAC} stroke={PURPLE} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="138,54 174,26 174,106 138,134" fill={INDIGO_BG} stroke={PURPLE} strokeWidth={1.8} strokeLinejoin="round" />
      {/* Elülső lap */}
      <rect x={58} y={54} width={80} height={80} fill="#f5f3ff" stroke={PURPLE} strokeWidth={2.2} />
      {/* Hátsó rejtett él */}
      <line x1={58} y1={134} x2={94} y2={106} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <text x={98} y={98} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        V = 54 cm³
      </text>
      <text x={98} y={154} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        a = ?
      </text>
    </svg>
  );
}

/** 5. Téglalap gyökös oldalakkal (√18 és √8), ismeretlen területtel (magyar derékszög-jelölés). */
export function KozepRectSidesFig() {
  return (
    <svg
      viewBox="0 0 280 155"
      style={{ width: '100%', maxWidth: 280 }}
      role="img"
      aria-label="Téglalap gyök 18 és gyök 8 oldalakkal, ismeretlen területtel"
    >
      <rect x={44} y={24} width={172} height={92} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      {/* Magyar derékszög-jelölés */}
      <path d="M 44 96 A 20 20 0 0 1 64 116" fill="none" stroke={DARK_INDIGO} strokeWidth={1.6} />
      <circle cx={51} cy={109} r={2.2} fill={DARK_INDIGO} />
      <text x={130} y={76} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>
        T = ?
      </text>
      <text x={130} y={138} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        a = √18 cm
      </text>
      <text x={228} y={75} textAnchor="start" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        b = √8 cm
      </text>
    </svg>
  );
}
