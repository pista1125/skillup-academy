/** 1.3 Matematikai logika – emelt szintű kvízábrák (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';

/** Venn-diagram szükséges/elégséges feltétel kérdéshez (P ⊂ Q). */
export function VennConditionQuiz({
  innerName,
  outerName,
  questionHint,
}: {
  innerName: string;
  outerName: string;
  questionHint: string;
}) {
  return (
    <svg
      viewBox="0 0 380 170"
      className="w-full max-w-[380px] mx-auto block"
      role="img"
      aria-label={`Venn-diagram: ${innerName} valódi részhalmaza ${outerName}-nak`}
    >
      <rect x={8} y={6} width={364} height={158} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <ellipse cx={190} cy={88} rx={142} ry={58} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={190} y={48} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        {outerName}
      </text>

      <ellipse cx={190} cy={102} rx={78} ry={34} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={190} y={106} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {innerName}
      </text>

      <text x={190} y={156} textAnchor="middle" fontSize={11} fontWeight={600} fill={ROSE}>
        {questionHint}
      </text>
    </svg>
  );
}

/** Implikáció 4-es négyzete egy hiányzó '?' mezővel. */
export function SquareBlankQuiz({
  orig,
  conv,
  inv,
  contra,
}: {
  orig: string;
  conv: string;
  inv: string;
  contra: string;
}) {
  const cards = [
    { x: 14, y: 14, title: 'Eredeti', body: orig, isQ: orig === '?' },
    { x: 236, y: 14, title: 'Megfordítás', body: conv, isQ: conv === '?' },
    { x: 14, y: 108, title: 'Ellentett', body: inv, isQ: inv === '?' },
    { x: 236, y: 108, title: 'Kontrapozíció', body: contra, isQ: contra === '?' },
  ];

  return (
    <svg
      viewBox="0 0 430 184"
      className="w-full max-w-[430px] mx-auto block"
      role="img"
      aria-label="Az implikáció négy rokona, egy hiányzó mezővel"
    >
      <line x1={194} y1={46} x2={236} y2={140} stroke={GRID} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={236} y1={46} x2={194} y2={140} stroke={GRID} strokeWidth={1.6} strokeDasharray="4 3" />

      {cards.map((c) => (
        <g key={c.title}>
          <rect
            x={c.x}
            y={c.y}
            width={180}
            height={62}
            rx={10}
            fill={c.isQ ? ROSE_BG : '#f8fafc'}
            stroke={c.isQ ? ROSE : PURPLE}
            strokeWidth={c.isQ ? 2 : 1.4}
          />
          <text
            x={c.x + 90}
            y={c.y + 21}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill={c.isQ ? DARK_ROSE : DARK_PURPLE}
          >
            {c.title}
          </text>
          <text
            x={c.x + 90}
            y={c.y + 45}
            textAnchor="middle"
            fontSize={c.isQ ? 16 : 13}
            fontWeight={700}
            fill={c.isQ ? DARK_ROSE : SLATE}
          >
            {c.body}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Hiányos igazságtáblázat emelt szintű formulákhoz (XOR, De Morgan stb.). */
export function EmeltTruthTableQuiz({
  header,
  values,
}: {
  header: string;
  values: [string, string, string, string];
}) {
  const inputs: Array<['I' | 'H', 'I' | 'H']> = [
    ['I', 'I'],
    ['I', 'H'],
    ['H', 'I'],
    ['H', 'H'],
  ];
  const cols = [48, 108, 250];

  return (
    <svg
      viewBox="0 0 360 184"
      className="w-full max-w-[360px] mx-auto block"
      role="img"
      aria-label={`Igazságtáblázat a ${header} kifejezéshez hiányzó értékekkel`}
    >
      <rect x={8} y={6} width={344} height={172} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <rect x={8} y={6} width={344} height={34} rx={12} fill={INDIGO_BG} />
      <rect x={8} y={28} width={344} height={12} fill={INDIGO_BG} />
      <line x1={8} y1={40} x2={352} y2={40} stroke={INDIGO} strokeWidth={1.3} />
      <line x1={142} y1={6} x2={142} y2={178} stroke={INDIGO} strokeWidth={1.3} strokeDasharray="4 3" />

      <text x={cols[0]} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <text x={cols[1]} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
      <text x={cols[2]} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        {header}
      </text>

      {inputs.map(([a, b], i) => {
        const y = 60 + i * 32;
        const v = values[i];
        const isQ = v === '?';
        const isI = v === 'I';
        return (
          <g key={i}>
            {i > 0 && <line x1={18} y1={y - 16} x2={342} y2={y - 16} stroke={GRID} strokeWidth={1} />}
            <text x={cols[0]} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {a}
            </text>
            <text x={cols[1]} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {b}
            </text>
            <rect
              x={cols[2] - 20}
              y={y - 10}
              width={40}
              height={20}
              rx={6}
              fill={isQ ? ROSE_BG : isI ? LILAC : '#f1f5f9'}
              stroke={isQ ? ROSE : isI ? PURPLE : MUTED}
              strokeWidth={isQ ? 1.8 : 1}
            />
            <text
              x={cols[2]}
              y={y + 4}
              textAnchor="middle"
              fontSize={12}
              fontWeight={700}
              fill={isQ ? DARK_ROSE : isI ? DARK_PURPLE : SLATE}
            >
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Lovagok és lókötők kártyás elrendezés (megoldás nélkül). */
export function KnightsCardsQuiz({
  speakers,
}: {
  speakers: Array<{ name: string; quote: string }>;
}) {
  return (
    <svg
      viewBox="0 0 460 132"
      className="w-full max-w-[460px] mx-auto block"
      role="img"
      aria-label="Három szereplő állításai egy lovagok és lókötők feladatban"
    >
      {speakers.map((s, i) => {
        const x = 10 + i * 150;
        return (
          <g key={s.name}>
            <rect x={x} y={10} width={140} height={112} rx={10} fill="#ffffff" stroke={PURPLE} strokeWidth={1.5} />
            <rect x={x} y={10} width={140} height={28} rx={10} fill={LILAC} />
            <rect x={x} y={26} width={140} height={12} fill={LILAC} />
            <text x={x + 70} y={28.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
              {s.name}
            </text>
            <text x={x + 70} y={64} textAnchor="middle" fontSize={10.8} fontWeight={600} fill={SLATE}>
              „{s.quote}”
            </text>
            <rect x={x + 28} y={86} width={84} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
            <text x={x + 70} y={102} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
              I / H = ?
            </text>
          </g>
        );
      })}
    </svg>
  );
}
