/** 2.1 Összeszámlálás – emelt szintű kvíz ábrái (megoldást nem árulnak el). */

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

/** 1. Üres 3-halmazos Venn-diagram (2, 3, 5 oszthatóság). */
export function VennThreeBlankQuiz() {
  return (
    <svg viewBox="0 0 360 205" role="img" aria-label="Három átfedő halmaz Venn-diagramja: 2-vel, 3-mal és 5-tel osztható számok" style={{ maxWidth: 340 }}>
      <rect x={14} y={10} width={332} height={185} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />
      <text x={326} y={28} textAnchor="end" fontSize={10.5} fontWeight={700} fill={MUTED}>
        U = {'{1, …, 60}'}
      </text>
      <circle cx={146} cy={82} r={50} fill={LILAC} fillOpacity={0.55} stroke={PURPLE} strokeWidth={2} />
      <circle cx={214} cy={82} r={50} fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={2} />
      <circle cx={180} cy={130} r={50} fill="#fce7f3" fillOpacity={0.55} stroke={ROSE} strokeWidth={2} />
      <text x={112} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>2-vel</text>
      <text x={248} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>3-mal</text>
      <text x={180} y={170} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>5-tel</text>
      <text x={42} y={178} fontSize={11} fontWeight={700} fill={SLATE}>?</text>
    </svg>
  );
}

/** 2. Rekeszek megkötésekkel: > 500, páros, különböző jegyek. */
export function DigitConstraintQuiz() {
  const boxes = [
    { label: 'Százasok', sub: '∈ {5,6,7,8,9}', stroke: ROSE, bg: '#fff1f2', fg: ROSE },
    { label: 'Tízesek', sub: 'szabad (≠ többi)', stroke: PURPLE, bg: LILAC, fg: DARK_PURPLE },
    { label: 'Egyesek', sub: 'páros {0,2,4,6,8}', stroke: INDIGO, bg: INDIGO_BG, fg: DARK_INDIGO },
  ];
  return (
    <svg viewBox="0 0 420 112" role="img" aria-label="Háromjegyű szám megkötései: 500-nál nagyobb, páros, különböző számjegyek" style={{ maxWidth: 410 }}>
      {boxes.map((b, i) => {
        const x = 18 + i * 134;
        return (
          <g key={b.label}>
            <text x={x + 58} y={20} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
              {b.label}
            </text>
            <rect x={x} y={28} width={116} height={44} rx={8} fill={b.bg} stroke={b.stroke} strokeWidth={2} />
            <text x={x + 58} y={56} textAnchor="middle" fontSize={16} fontWeight={800} fill={b.fg}>
              ?
            </text>
            <text x={x + 58} y={90} textAnchor="middle" fontSize={10} fontWeight={600} fill={b.fg}>
              {b.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 3. Tiltott polchelyek: 5 hely, az 1. és 2. helyen tiltás. */
export function ForbiddenSeatsQuiz() {
  const seats = [
    { pos: '1. hely', rule: '≠ 1', forbidden: true },
    { pos: '2. hely', rule: '≠ 2', forbidden: true },
    { pos: '3. hely', rule: 'bármi', forbidden: false },
    { pos: '4. hely', rule: 'bármi', forbidden: false },
    { pos: '5. hely', rule: 'bármi', forbidden: false },
  ];
  return (
    <svg viewBox="0 0 420 96" role="img" aria-label="Öt polchely: az 1. helyre nem kerülhet az 1-es, a 2. helyre nem kerülhet a 2-es könyv" style={{ maxWidth: 410 }}>
      {seats.map((s, i) => {
        const x = 14 + i * 80;
        return (
          <g key={s.pos}>
            <text x={x + 34} y={18} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
              {s.pos}
            </text>
            <rect
              x={x}
              y={26}
              width={68}
              height={42}
              rx={8}
              fill={s.forbidden ? '#fff1f2' : LILAC}
              stroke={s.forbidden ? ROSE : PURPLE}
              strokeWidth={1.8}
            />
            <text
              x={x + 34}
              y={52}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={700}
              fill={s.forbidden ? ROSE : DARK_PURPLE}
            >
              {s.rule}
            </text>
          </g>
        );
      })}
      <line x1={10} y1={82} x2={410} y2={82} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
    </svg>
  );
}

/** 4. Háromjegyű szám 4-gyel osztható utolsó két jeggyel. */
export function Div4EndingQuiz() {
  return (
    <svg viewBox="0 0 360 104" role="img" aria-label="Háromjegyű 4-gyel osztható szám sémája: az utolsó két jegy együtt osztható 4-gyel" style={{ maxWidth: 350 }}>
      <text x={74} y={20} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>Százasok</text>
      <rect x={30} y={28} width={88} height={44} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={74} y={56} textAnchor="middle" fontSize={17} fontWeight={800} fill={DARK_PURPLE}>?</text>

      <text x={236} y={20} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Utolsó két jegy (4-gyel osztható)
      </text>
      <rect x={144} y={28} width={184} height={44} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <line x1={236} y1={34} x2={236} y2={66} stroke={INDIGO} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={190} y={56} textAnchor="middle" fontSize={17} fontWeight={800} fill={DARK_INDIGO}>?</text>
      <text x={282} y={56} textAnchor="middle" fontSize={17} fontWeight={800} fill={DARK_INDIGO}>?</text>

      <text x={180} y={92} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        Készlet: {'{1, 2, 3, 4, 5}'}, minden számjegy különböző
      </text>
    </svg>
  );
}

/** 5. Elágazó úthálózat A -> B -> C -> D átkötésekkel. */
export function GridPathQuiz() {
  const nodes = [
    { id: 'A', x: 42, y: 78 },
    { id: 'B', x: 152, y: 78 },
    { id: 'C', x: 262, y: 78 },
    { id: 'D', x: 372, y: 78 },
  ];
  return (
    <svg viewBox="0 0 414 156" role="img" aria-label="Úthálózat A, B, C, D között elágazásokkal" style={{ maxWidth: 410 }}>
      {/* A->B: 3 */}
      <path d="M 56 78 Q 97 56 138 78" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <path d="M 56 78 L 138 78" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <path d="M 56 78 Q 97 100 138 78" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={97} y={58} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>3</text>

      {/* B->C: 2 */}
      <path d="M 166 78 Q 207 62 248 78" fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <path d="M 166 78 Q 207 94 248 78" fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <text x={207} y={62} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>2</text>

      {/* C->D: 4 */}
      <path d="M 276 78 Q 317 48 358 78" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <path d="M 276 78 Q 317 68 358 78" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <path d="M 276 78 Q 317 88 358 78" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <path d="M 276 78 Q 317 108 358 78" fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={317} y={54} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>4</text>

      {/* A->C közvetlen: 2 (felül) */}
      <path d="M 48 64 Q 152 6 256 64" fill="none" stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={152} y={24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>2 közvetlen út</text>

      {/* B->D közvetlen: 3 (alul) */}
      <path d="M 158 92 Q 262 150 366 92" fill="none" stroke={INDIGO} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={262} y={142} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>3 közvetlen út</text>

      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={15} fill="#ffffff" stroke={SLATE} strokeWidth={2.2} />
          <text x={n.x} y={n.y + 4.5} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
}
