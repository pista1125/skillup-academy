/** 5.2 Nevezetes azonosságok – középszintű kvíz segítő ábrái (nem árulják el a megoldást). */

const PURPLE = '#7c3aed';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const SLATE = '#334155';
const LILAC = '#ede9fe';
const TEAL_BG = '#ccfbf1';
const AMBER_BG = '#fef3c7';
const ROSE_BG = '#ffe4e6';
const DARK_PURPLE = '#4c1d95';
const DARK_TEAL = '#115e59';
const DARK_AMBER = '#92400e';
const DARK_ROSE = '#9f1239';

/** (3x + 4)² területmodellje a két hiányzó vegyes téglalappal („?”). */
export function SquareMissingTermFig({ maxWidth = 280 }: { maxWidth?: number }) {
  const x0 = 46;
  const y0 = 32;
  const a = 110;
  const b = 56;
  return (
    <svg
      viewBox="0 0 248 220"
      role="img"
      aria-label="Négyzet 3x és 4 részekre bontva: a két vegyes téglalap területe kérdőjellel jelölve"
      style={{ maxWidth }}
    >
      <rect x={x0} y={y0} width={a} height={a} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <rect x={x0 + a} y={y0} width={b} height={a} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <rect x={x0} y={y0 + a} width={a} height={b} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <rect x={x0 + a} y={y0 + a} width={b} height={b} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <rect x={x0} y={y0} width={a + b} height={a + b} fill="none" stroke={SLATE} strokeWidth={2} />

      <text x={x0 + a / 2} y={y0 + a / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_PURPLE}>
        9x²
      </text>
      <text x={x0 + a + b / 2} y={y0 + a / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_TEAL}>
        ?
      </text>
      <text x={x0 + a / 2} y={y0 + a + b / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_TEAL}>
        ?
      </text>
      <text x={x0 + a + b / 2} y={y0 + a + b / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_AMBER}>
        16
      </text>

      <text x={x0 + a / 2} y={y0 - 10} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        3x
      </text>
      <text x={x0 + a + b / 2} y={y0 - 10} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_AMBER}>
        4
      </text>
      <text x={x0 - 16} y={y0 + a / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        3x
      </text>
      <text x={x0 - 16} y={y0 + a + b / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_AMBER}>
        4
      </text>
    </svg>
  );
}

/** 29 oldalú négyzetből kivágott 21 oldalú saroknégyzet: maradék terület = ?. */
export function CutSquareFig({ maxWidth = 260 }: { maxWidth?: number }) {
  const x0 = 46;
  const y0 = 28;
  const big = 148;
  const small = 104;
  return (
    <svg
      viewBox="0 0 240 206"
      role="img"
      aria-label="29 oldalú négyzet, amelyből kivágtak egy 21 oldalú négyzetet; a megmaradó terület kérdőjellel jelölve"
      style={{ maxWidth }}
    >
      <rect x={x0} y={y0} width={big} height={big} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <rect
        x={x0 + big - small}
        y={y0}
        width={small}
        height={small}
        fill={ROSE_BG}
        stroke={ROSE}
        strokeWidth={1.6}
        strokeDasharray="5 3"
      />
      <text x={x0 + big - small / 2} y={y0 + small / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_ROSE}>
        21 × 21
      </text>
      <text x={x0 + 24} y={y0 + big - 16} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        T = ?
      </text>
      <text x={x0 - 16} y={y0 + big / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        29
      </text>
      <text x={x0 + big / 2} y={y0 + big + 18} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        29
      </text>
    </svg>
  );
}

/** (x + 6) × (x − 6) téglalap területe (T = ?). */
export function RectangleDiffFig({ maxWidth = 300 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 290 132"
      role="img"
      aria-label="Téglalap x + 6 és x − 6 oldalakkal, területe kérdőjellel jelölve"
      style={{ maxWidth }}
    >
      <rect x={44} y={32} width={196} height={74} rx={4} fill={TEAL_BG} stroke={TEAL} strokeWidth={2} />
      <text x={142} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_TEAL}>
        T = ?
      </text>
      <text x={142} y={20} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        x + 6
      </text>
      <text x={256} y={73} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        x − 6
      </text>
    </svg>
  );
}

/** (x + 5) oldalú négyzetből kivágott x oldalú belső négyzet (keret területe = ?). */
export function FrameAreaFig({ maxWidth = 260 }: { maxWidth?: number }) {
  const x0 = 42;
  const y0 = 28;
  const outer = 148;
  const inner = 92;
  const pad = (outer - inner) / 2;
  return (
    <svg
      viewBox="0 0 236 206"
      role="img"
      aria-label="x + 5 oldalú négyzet, közepén kivágott x oldalú négyzettel; a színezett keret területe kérdőjellel jelölve"
      style={{ maxWidth }}
    >
      <rect x={x0} y={y0} width={outer} height={outer} fill={AMBER_BG} stroke={AMBER} strokeWidth={2} />
      <rect x={x0 + pad} y={y0 + pad} width={inner} height={inner} fill="#ffffff" stroke={SLATE} strokeWidth={1.6} />
      <text x={x0 + outer / 2} y={y0 + outer / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        x × x
      </text>
      <text x={x0 + outer / 2} y={y0 + pad / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        keret: T = ?
      </text>
      <text x={x0 + outer / 2} y={y0 + outer + 18} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        x + 5
      </text>
      <text x={x0 - 20} y={y0 + outer / 2 + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        x + 5
      </text>
    </svg>
  );
}
