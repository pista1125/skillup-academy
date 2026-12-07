/** 5.2 Nevezetes azonosságok – emelt szintű kvíz segítő ábrái (nem árulják el a megoldást). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';
const AMBER_BG = '#fef3c7';
const LIGHT_BG = '#f8fafc';
const BORDER = '#cbd5e1';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_TEAL = '#115e59';
const DARK_AMBER = '#92400e';

/** Teljes négyzetté kiegészítés: x² + 4x + 4x + ? */
export function CompleteSquareQuizFig({ maxWidth = 260 }: { maxWidth?: number }) {
  const x0 = 44;
  const y0 = 30;
  const a = 104;
  const b = 52;
  return (
    <svg
      viewBox="0 0 240 214"
      role="img"
      aria-label="Teljes négyzet kiegészítése: x² és két 4x téglalap, a hiányzó sarok kérdőjellel jelölve"
      style={{ maxWidth }}
    >
      <rect x={x0} y={y0} width={a} height={a} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <rect x={x0 + a} y={y0} width={b} height={a} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <rect x={x0} y={y0 + a} width={a} height={b} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <rect
        x={x0 + a}
        y={y0 + a}
        width={b}
        height={b}
        fill={AMBER_BG}
        stroke={AMBER}
        strokeWidth={1.8}
        strokeDasharray="4 3"
      />

      <text x={x0 + a / 2} y={y0 + a / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_PURPLE}>
        x²
      </text>
      <text x={x0 + a + b / 2} y={y0 + a / 2 + 6} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_TEAL}>
        4x
      </text>
      <text x={x0 + a / 2} y={y0 + a + b / 2 + 6} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_TEAL}>
        4x
      </text>
      <text x={x0 + a + b / 2} y={y0 + a + b / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_AMBER}>
        ?
      </text>

      <text x={x0 + a / 2} y={y0 - 10} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        x
      </text>
      <text x={x0 + a + b / 2} y={y0 - 10} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_AMBER}>
        4
      </text>
      <text x={x0 - 14} y={y0 + a / 2 + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        x
      </text>
      <text x={x0 - 14} y={y0 + a + b / 2 + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_AMBER}>
        4
      </text>
    </svg>
  );
}

/** Két köb különbsége: (3x)³ − 1³ = (3x − 1)(?). */
export function CubeEdgeDiffFig({ maxWidth = 360 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 118"
      role="img"
      aria-label="Két köb különbsége séma: (3x)³ − 1³ = (3x − 1) szor kérdőjel"
      style={{ maxWidth }}
    >
      <rect x={14} y={24} width={118} height={54} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={73} y={57} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_PURPLE}>
        (3x)³ − 1³
      </text>

      <text x={150} y={57} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        =
      </text>

      <rect x={168} y={24} width={78} height={54} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={207} y={57} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_INDIGO}>
        (3x − 1)
      </text>

      <text x={256} y={57} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ·
      </text>

      <rect x={266} y={24} width={80} height={54} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.8} strokeDasharray="4 3" />
      <text x={306} y={58} textAnchor="middle" fontSize={20} fontWeight={700} fill={DARK_AMBER}>
        ?
      </text>

      <text x={180} y={102} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        a³ − b³ felbontás: milyen háromtagú kifejezés áll a második zárójelben?
      </text>
    </svg>
  );
}

/** Felfelé nyíló parabola csúcspontja (min = ?) a 2x² − 12x + 23 kifejezéshez. */
export function ParabolaMinQuizFig({ maxWidth = 300 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 280 164"
      role="img"
      aria-label="Felfelé nyíló parabola vázlata: a legalsó pont értéke kérdőjellel jelölve"
      style={{ maxWidth }}
    >
      {/* Tengelyek */}
      <line x1={26} y1={134} x2={256} y2={134} stroke={BORDER} strokeWidth={1.5} />
      <line x1={52} y1={18} x2={52} y2={146} stroke={BORDER} strokeWidth={1.5} />
      <text x={252} y={128} fontSize={12} fontWeight={700} fill={MUTED}>
        x
      </text>
      <text x={60} y={24} fontSize={12} fontWeight={700} fill={MUTED}>
        y
      </text>

      {/* Parabola ív */}
      <path d="M 78 24 Q 152 190 226 24" fill="none" stroke={PURPLE} strokeWidth={2.5} />

      {/* Csúcspont */}
      <circle cx={152} cy={107} r={5} fill={AMBER} stroke="#ffffff" strokeWidth={1.6} />
      <line x1={152} y1={107} x2={152} y2={134} stroke={AMBER} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={52} y1={107} x2={152} y2={107} stroke={AMBER} strokeWidth={1.4} strokeDasharray="3 3" />

      <text x={152} y={150} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        x₀ = ?
      </text>
      <text x={32} y={111} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        min = ?
      </text>
      <text x={152} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        f(x) = 2x² − 12x + 23
      </text>
    </svg>
  );
}

/** 2 + 2 csoportosítás vázlat: (x³ − 5x²) és (−4x + 20) → (?)(?)(?). */
export function GroupingBlocksQuizFig({ maxWidth = 380 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 380 124"
      role="img"
      aria-label="Négytagú kifejezés két párba rendezve: (x³ − 5x²) és (−4x + 20), eredmény három szorzótényező kérdőjelekkel"
      style={{ maxWidth }}
    >
      <rect x={16} y={14} width={160} height={38} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={96} y={38} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_INDIGO}>
        (x³ − 5x²)
      </text>

      <text x={190} y={38} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        +
      </text>

      <rect x={204} y={14} width={160} height={38} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={284} y={38} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_TEAL}>
        (−4x + 20)
      </text>

      <line x1={190} y1={56} x2={190} y2={72} stroke={SLATE} strokeWidth={1.8} />
      <path d="M 190 74 L 185 67 L 195 67 Z" fill={SLATE} />

      <rect x={70} y={78} width={240} height={36} rx={8} fill={LIGHT_BG} stroke={BORDER} strokeWidth={1.5} />
      <text x={190} y={102} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        ( ? ) · ( ? ) · ( ? )
      </text>
    </svg>
  );
}
