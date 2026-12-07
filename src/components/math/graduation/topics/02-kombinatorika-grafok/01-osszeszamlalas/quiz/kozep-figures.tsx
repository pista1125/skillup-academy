/** 2.1 Összeszámlálás – középszintű kvíz ábrái (megoldást nem árulnak el). */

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

/** 1. Étlap kártya: 3 leves, 4 főétel, 2 desszert. */
export function MenuBoardQuiz() {
  const cols = [
    { title: 'Levesek', items: ['Gulyás', 'Húsleves', 'Gyümölcs'], accent: PURPLE, bg: LILAC, dark: DARK_PURPLE },
    { title: 'Főételek', items: ['Rántott hús', 'Lazac', 'Tészta', 'Saláta'], accent: INDIGO, bg: INDIGO_BG, dark: DARK_INDIGO },
    { title: 'Desszertek', items: ['Palacsinta', 'Somlói'], accent: ROSE, bg: '#fff1f2', dark: ROSE },
  ];
  return (
    <svg viewBox="0 0 430 132" role="img" aria-label="Étlap: 3 leves, 4 főétel és 2 desszert" style={{ maxWidth: 420 }}>
      {cols.map((col, ci) => {
        const x = 14 + ci * 138;
        return (
          <g key={col.title}>
            <rect x={x} y={10} width={126} height={112} rx={10} fill="#ffffff" stroke={col.accent} strokeWidth={1.6} />
            <rect x={x} y={10} width={126} height={26} rx={10} fill={col.bg} />
            <text x={x + 63} y={27} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={col.dark}>
              {col.title}
            </text>
            {col.items.map((it, ii) => (
              <text key={it} x={x + 63} y={54 + ii * 18} textAnchor="middle" fontSize={10.5} fill={SLATE}>
                • {it}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Úthálózat A -> B -> C plusz közvetlen A -> C utak. */
export function RoadMapQuiz() {
  return (
    <svg viewBox="0 0 430 156" role="img" aria-label="Úthálózat: A-ból B-be 3 út, B-ből C-be 4 út, A-ból C-be 2 közvetlen út" style={{ maxWidth: 420 }}>
      {/* A -> B: 3 út */}
      <path d="M 62 66 Q 135 28 208 66" fill="none" stroke={PURPLE} strokeWidth={2} />
      <path d="M 62 66 L 208 66" fill="none" stroke={PURPLE} strokeWidth={2} />
      <path d="M 62 66 Q 135 104 208 66" fill="none" stroke={PURPLE} strokeWidth={2} />

      {/* B -> C: 4 út */}
      <path d="M 222 66 Q 295 16 368 66" fill="none" stroke={INDIGO} strokeWidth={2} />
      <path d="M 222 66 Q 295 44 368 66" fill="none" stroke={INDIGO} strokeWidth={2} />
      <path d="M 222 66 Q 295 88 368 66" fill="none" stroke={INDIGO} strokeWidth={2} />
      <path d="M 222 66 Q 295 116 368 66" fill="none" stroke={INDIGO} strokeWidth={2} />

      {/* A -> C közvetlen: 2 út alul */}
      <path d="M 55 78 Q 215 138 375 78" fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <path d="M 55 78 Q 215 164 375 78" fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />

      {/* Címkék */}
      <text x={135} y={24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>3 út</text>
      <text x={295} y={18} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>4 út</text>
      <text x={215} y={146} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>2 közvetlen út</text>

      {/* Város csomópontok */}
      {[
        { x: 48, label: 'A' },
        { x: 215, label: 'B' },
        { x: 382, label: 'C' },
      ].map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={66} r={16} fill="#ffffff" stroke={SLATE} strokeWidth={2.2} />
          <text x={n.x} y={71} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 3. Számkártyák sora: 0, 2, 3, 5, 7. */
export function CardSetQuiz({ cards = ['0', '2', '3', '5', '7'] }: { cards?: string[] }) {
  const cw = 48;
  const gap = 14;
  const x0 = 20;
  const w = x0 * 2 + cards.length * cw + (cards.length - 1) * gap;
  return (
    <svg viewBox={`0 0 ${w} 86`} role="img" aria-label={`Számkártyák: ${cards.join(', ')}`} style={{ maxWidth: 340 }}>
      {cards.map((c, i) => {
        const x = x0 + i * (cw + gap);
        const isZero = c === '0';
        return (
          <g key={c}>
            <rect
              x={x}
              y={14}
              width={cw}
              height={58}
              rx={8}
              fill={isZero ? '#fff1f2' : LILAC}
              stroke={isZero ? ROSE : PURPLE}
              strokeWidth={2}
            />
            <text x={x + cw / 2} y={50} textAnchor="middle" fontSize={22} fontWeight={800} fill={isZero ? ROSE : DARK_PURPLE}>
              {c}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 4. 4-tárcsás számzár (0–9). */
export function CodeLockQuiz() {
  const slots = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 320 100" role="img" aria-label="Négy tárcsás számzár, minden tárcsán 0-tól 9-ig" style={{ maxWidth: 310 }}>
      <rect x={22} y={14} width={276} height={72} rx={14} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      {slots.map((i) => {
        const x = 44 + i * 62;
        return (
          <g key={i}>
            <rect x={x} y={26} width={44} height={48} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
            <text x={x + 22} y={56} textAnchor="middle" fontSize={18} fontWeight={800} fill={DARK_INDIGO}>
              ?
            </text>
            <text x={x + 22} y={96} textAnchor="middle" fontSize={9.5} fill={MUTED}>
              0–9
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 5. Két dobókocka ikonja (nem mutatja a megoldást). */
export function DicePairQuiz() {
  return (
    <svg viewBox="0 0 260 92" role="img" aria-label="Két dobókocka" style={{ maxWidth: 250 }}>
      {/* Bal kocka */}
      <rect x={42} y={16} width={60} height={60} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
      {[
        [58, 32],
        [86, 32],
        [72, 46],
        [58, 60],
        [86, 60],
      ].map(([cx, cy], idx) => (
        <circle key={`l-${idx}`} cx={cx} cy={cy} r={4.2} fill={DARK_PURPLE} />
      ))}

      <text x={130} y={53} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        +
      </text>

      {/* Jobb kocka */}
      <rect x={158} y={16} width={60} height={60} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      {[
        [174, 32],
        [188, 46],
        [202, 60],
      ].map(([cx, cy], idx) => (
        <circle key={`r-${idx}`} cx={cx} cy={cy} r={4.2} fill={DARK_INDIGO} />
      ))}

      <line x1={26} y1={86} x2={234} y2={86} stroke={GRID} strokeWidth={1.2} />
    </svg>
  );
}
