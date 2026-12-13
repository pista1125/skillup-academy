/** 15.3 Statisztikai elemzés és manipuláció – középszintű kvíz ábrák (nem spoileres). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const EMERALD_BG = '#d1fae5';

/** 1. Csonkított tengelyű oszlopdiagram (y-tengely 80-tól indul: A = 84, B = 92). */
export function QuizKozepTruncatedBarFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 190"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Oszlopdiagram 80-tól induló függőleges tengellyel, ahol az A oszlop 84, a B oszlop 92"
    >
      <rect x={8} y={8} width={324} height={174} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <text x={170} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Ügyfélelégedettségi pontszám
      </text>

      <line x1={58} y1={42} x2={58} y2={152} stroke={SLATE} strokeWidth={1.4} />
      <line x1={58} y1={152} x2={305} y2={152} stroke={SLATE} strokeWidth={1.4} />

      {[
        { label: '95', y: 47 },
        { label: '90', y: 82 },
        { label: '85', y: 117 },
        { label: '80', y: 152 },
      ].map((t) => (
        <g key={t.label}>
          <line x1={54} y1={t.y} x2={300} y2={t.y} stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth={1} />
          <text x={48} y={t.y + 4} textAnchor="end" fontSize={10} fill={SLATE}>
            {t.label}
          </text>
        </g>
      ))}

      {/* A = 84 (4 egység = 28px), B = 92 (12 egység = 84px) */}
      <rect x={105} y={124} width={52} height={28} rx={3} fill={INDIGO} />
      <text x={131} y={118} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        84
      </text>
      <text x={131} y={169} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        A termék
      </text>

      <rect x={205} y={68} width={52} height={84} rx={3} fill={ROSE} />
      <text x={231} y={62} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        92
      </text>
      <text x={231} y={169} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        B termék
      </text>
    </svg>
  );
}

/** 2. Ferde eloszlásgörbe három jelölt függőleges vonallal (1, 2, 3). */
export function QuizKozepSkewCurveFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Jobbra elnyúló eloszlásgörbe három függőleges vonallal megjelölve: I, II és III"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <line x1={28} y1={134} x2={312} y2={134} stroke={SLATE} strokeWidth={1.4} />

      <path
        d="M 34 134 C 42 128, 54 96, 68 58 C 82 26, 102 28, 126 62 C 166 116, 224 130, 304 134 Z"
        fill={INDIGO_BG}
        stroke={INDIGO}
        strokeWidth={2}
      />

      {/* I (csúcs), II (középső), III (jobbra húzott) */}
      <line x1={90} y1={34} x2={90} y2={134} stroke={PURPLE} strokeWidth={2} />
      <text x={90} y={150} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        I.
      </text>

      <line x1={116} y1={52} x2={116} y2={134} stroke={EMERALD} strokeWidth={2} />
      <text x={116} y={150} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        II.
      </text>

      <line x1={148} y1={88} x2={148} y2={134} stroke={ROSE} strokeWidth={2} strokeDasharray="3 2" />
      <text x={148} y={150} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        III.
      </text>
    </svg>
  );
}

/** 3. Két hasonló négyzet piktogram (oldalhossz 1x és 3x). */
export function QuizKozepPictogramFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Két hasonló négyzet alakú doboz piktogram: 2022-ben 100 db (kis négyzet), 2024-ben 300 db (háromszoros oldalhosszú nagy négyzet)"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <text x={170} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Kiszállított csomagok száma (hasonló ikonok)
      </text>

      {/* Kis négyzet: 30x30 */}
      <rect x={65} y={102} width={30} height={30} rx={3} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={80} y={150} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        2022: 100 db
      </text>
      <text x={54} y={120} textAnchor="end" fontSize={10} fill={MUTED}>
        a
      </text>

      {/* Nagy négyzet: 90x90 */}
      <rect x={180} y={42} width={90} height={90} rx={4} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={225} y={150} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        2024: 300 db
      </text>
      <text x={172} y={90} textAnchor="end" fontSize={10} fill={MUTED}>
        3a
      </text>
    </svg>
  );
}

/** 4. Egyenlőtlen vízszintes tengelyű vonaldiagram. */
export function QuizKozepUnevenAxisFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const pts = [
    { x: 64, y: 132, yr: '2010', val: '10' },
    { x: 122, y: 108, yr: '2015', val: '20' },
    { x: 180, y: 84, yr: '2020', val: '30' },
    { x: 238, y: 60, yr: '2021', val: '40' },
    { x: 296, y: 36, yr: '2022', val: '50' },
  ];
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Vonaldiagram egyenlőtlen időközű vízszintes tengellyel: 2010, 2015, 2020, 2021, 2022"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <line x1={46} y1={24} x2={46} y2={142} stroke={SLATE} strokeWidth={1.4} />
      <line x1={46} y1={142} x2={316} y2={142} stroke={SLATE} strokeWidth={1.4} />

      <polyline
        points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
        fill="none"
        stroke={AMBER}
        strokeWidth={2.4}
      />
      {pts.map((p) => (
        <g key={p.yr}>
          <circle cx={p.x} cy={p.y} r={4} fill={AMBER} />
          <text x={p.x} y={p.y - 8} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
            {p.val}
          </text>
          <text x={p.x} y={157} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
            {p.yr}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 5. Két azonos átlagú, eltérő szórású eloszlás (A keskeny, B széles). */
export function QuizKozepTwoClassesFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Két szimmetrikus eloszlás azonos 70 pontos átlaggal: az A csoport keskenyebb és magasabb, a B csoport szélesebb és laposabb"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <line x1={26} y1={136} x2={314} y2={136} stroke={SLATE} strokeWidth={1.4} />

      {/* B (széles, lapos) */}
      <path
        d="M 36 136 C 85 134, 120 82, 170 82 C 220 82, 255 134, 304 136 Z"
        fill={ROSE_BG}
        fillOpacity={0.65}
        stroke={ROSE}
        strokeWidth={2}
      />
      {/* A (keskeny, magas) */}
      <path
        d="M 105 136 C 132 134, 148 34, 170 34 C 192 34, 208 134, 235 136 Z"
        fill={EMERALD_BG}
        fillOpacity={0.7}
        stroke={EMERALD}
        strokeWidth={2}
      />
      <line x1={170} y1={28} x2={170} y2={136} stroke={SLATE} strokeDasharray="4 3" strokeWidth={1.3} />

      <text x={170} y={152} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Átlag = 70 pont
      </text>
      <text x={208} y={52} fontSize={11} fontWeight={700} fill={EMERALD}>
        A csoport
      </text>
      <text x={246} y={96} fontSize={11} fontWeight={700} fill={ROSE}>
        B csoport
      </text>
    </svg>
  );
}
