/** 3.2 Számrendszerek – emelt szintű kvízábrák (a megoldást nem árulják el!). */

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

/** 1. Írásbeli összeadás vagy kivonás más alapú számrendszerben, eredmény nélkül. */
export function ColumnOpQuiz({
  op,
  a,
  b,
  base,
  maxWidth = 300,
}: {
  op: '+' | '−';
  a: string;
  b: string;
  base: number;
  maxWidth?: number;
}) {
  const cols = Math.max(a.length, b.length);
  const padA = a.padStart(cols, ' ');
  const padB = b.padStart(cols, ' ');
  const colW = 34;
  const xStart = 64;
  const w = xStart + cols * colW + 44;

  return (
    <svg
      viewBox={`0 0 ${w} 142`}
      role="img"
      aria-label={`${a} ${op} ${b} a ${base}-es számrendszerben`}
      style={{ maxWidth }}
    >
      <text x={w / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Művelet {base}-es számrendszerben
      </text>
      {padA.split('').map((ch, i) => (
        <text key={`a-${i}`} x={xStart + i * colW + 16} y={54} textAnchor="middle" fontSize={22} fontWeight={700} fill={SLATE}>
          {ch}
        </text>
      ))}
      <text x={xStart + cols * colW + 10} y={58} fontSize={11.5} fontWeight={700} fill={MUTED}>
        ({base})
      </text>

      <text x={34} y={84} textAnchor="middle" fontSize={22} fontWeight={800} fill={PURPLE}>
        {op}
      </text>
      {padB.split('').map((ch, i) => (
        <text key={`b-${i}`} x={xStart + i * colW + 16} y={86} textAnchor="middle" fontSize={22} fontWeight={700} fill={SLATE}>
          {ch}
        </text>
      ))}
      <text x={xStart + cols * colW + 10} y={90} fontSize={11.5} fontWeight={700} fill={MUTED}>
        ({base})
      </text>

      <line x1={22} y1={98} x2={w - 18} y2={98} stroke={DARK_PURPLE} strokeWidth={2} />
      <rect x={xStart - 8} y={106} width={cols * colW + 14} height={28} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />
      <text x={xStart + (cols * colW) / 2 - 1} y={125} textAnchor="middle" fontSize={16} fontWeight={800} fill={DARK_PURPLE}>
        ? ({base})
      </text>
    </svg>
  );
}

/** 2. Oszthatósági kártya hiányzó számjeggyel. */
export function DivisibilityCard({
  digits,
  base,
  divisor,
  maxWidth = 360,
}: {
  digits: string[];
  base: number;
  divisor: number;
  maxWidth?: number;
}) {
  const bw = 46;
  const gap = 10;
  const x0 = 24;
  const w = x0 * 2 + digits.length * bw + (digits.length - 1) * gap + 48;

  return (
    <svg
      viewBox={`0 0 ${w} 102`}
      role="img"
      aria-label={`${digits.join('')} a ${base}-es számrendszerben, osztható ${divisor}-tal`}
      style={{ maxWidth }}
    >
      <text x={w / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Osztható legyen {divisor}-tal (alap: {base})
      </text>
      {digits.map((d, i) => {
        const x = x0 + i * (bw + gap);
        const isVar = d === 'x' || d === '?';
        return (
          <g key={i}>
            <rect
              x={x}
              y={30}
              width={bw}
              height={44}
              rx={7}
              fill={isVar ? '#fff1f2' : INDIGO_BG}
              stroke={isVar ? ROSE : INDIGO}
              strokeWidth={1.7}
              strokeDasharray={isVar ? '4 3' : undefined}
            />
            <text x={x + bw / 2} y={60} textAnchor="middle" fontSize={22} fontWeight={800} fill={isVar ? ROSE : DARK_INDIGO}>
              {d}
            </text>
          </g>
        );
      })}
      <text x={x0 + digits.length * (bw + gap) + 12} y={72} fontSize={14} fontWeight={800} fill={MUTED}>
        ({base})
      </text>
    </svg>
  );
}

/** 3. Ismeretlen alapszámú egyenletkártya. */
export function UnknownBaseCard({ equation, maxWidth = 340 }: { equation: string; maxWidth?: number }) {
  return (
    <svg viewBox="0 0 340 84" role="img" aria-label={`Ismeretlen alapú egyenlet: ${equation}`} style={{ maxWidth }}>
      <rect x={12} y={12} width={316} height={60} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={128} y={48} textAnchor="middle" fontSize={20} fontWeight={800} fill={DARK_PURPLE}>
        {equation}
      </text>
      <rect x={238} y={24} width={76} height={36} rx={7} fill="#ffffff" stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={276} y={48} textAnchor="middle" fontSize={16} fontWeight={800} fill={ROSE}>
        a = ?
      </text>
    </svg>
  );
}

/** 4. Szorzási kártya más alapú számrendszerben. */
export function BaseMulBox({ a, b, base, maxWidth = 340 }: { a: string; b: string; base: number; maxWidth?: number }) {
  return (
    <svg viewBox="0 0 340 84" role="img" aria-label={`${a} szorozva ${b} a ${base}-es számrendszerben`} style={{ maxWidth }}>
      <rect x={12} y={12} width={316} height={60} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.6} />
      <rect x={24} y={24} width={78} height={36} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={63} y={48} textAnchor="middle" fontSize={18} fontWeight={800} fill={DARK_INDIGO}>
        {a} ({base})
      </text>
      <text x={118} y={49} textAnchor="middle" fontSize={20} fontWeight={800} fill={PURPLE}>
        ·
      </text>
      <rect x={134} y={24} width={78} height={36} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={173} y={48} textAnchor="middle" fontSize={18} fontWeight={800} fill={DARK_INDIGO}>
        {b} ({base})
      </text>
      <text x={228} y={49} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        =
      </text>
      <rect x={244} y={24} width={72} height={36} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={280} y={48} textAnchor="middle" fontSize={16} fontWeight={800} fill={DARK_PURPLE}>
        ? ({base})
      </text>
    </svg>
  );
}
