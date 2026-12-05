/** 9.2 Számtani sorozat – az emelt szintű kvíz saját kis ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';

/**
 * Tagok egy sorban (dobozok), két ismert taggal; a többi doboz üres vagy „?”.
 * `known`: sorszám → felirat. `ask`: a keresett tag sorszáma („?”-lel).
 */
export function TermRow({
  count,
  known,
  ask,
}: {
  count: number;
  known: Record<number, string>;
  ask?: number;
}) {
  const box = 34;
  const gap = 8;
  const pad = 14;
  const width = Math.min(480, pad * 2 + count * box + (count - 1) * gap);
  const scale = (width - pad * 2) / (count * box + (count - 1) * gap);
  const b = box * scale;
  const g = gap * scale;
  return (
    <svg viewBox={`0 0 ${width} 92`} width="100%" style={{ maxWidth: width }} role="img" aria-label="A sorozat tagjai sorban">
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        const x = pad + i * (b + g);
        const isKnown = known[n] !== undefined;
        const isAsk = ask === n;
        return (
          <g key={n}>
            <rect
              x={x}
              y={22}
              width={b}
              height={b}
              rx={6}
              fill={isKnown ? LILAC : 'white'}
              stroke={isAsk ? ROSE : isKnown ? PURPLE : MUTED}
              strokeWidth={isKnown || isAsk ? 2 : 1}
            />
            <text x={x + b / 2} y={22 + b / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={isAsk ? ROSE : SLATE}>
              {isKnown ? known[n] : isAsk ? '?' : ''}
            </text>
            <text x={x + b / 2} y={16} textAnchor="middle" fontSize={11} fill={MUTED}>
              {`a${toSub(n)}`}
            </text>
          </g>
        );
      })}
      <text x={width / 2} y={86} textAnchor="middle" fontSize={11} fill={INDIGO}>
        szomszédos tagok különbsége: d
      </text>
    </svg>
  );
}

function toSub(n: number) {
  const subs = '₀₁₂₃₄₅₆₇₈₉';
  return String(n)
    .split('')
    .map((c) => subs[Number(c)])
    .join('');
}

/** Nézőtér: sorok egyre szélesebb csíkokkal, az első néhány sor ülésszámával. */
export function SeatRows({ labels }: { labels: string[] }) {
  const width = 360;
  const rowH = 26;
  const height = labels.length * rowH + 30;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width }} role="img" aria-label="Nézőtér sorai">
      <rect x={130} y={height - 18} width={100} height={12} rx={3} fill={MUTED} opacity={0.35} />
      <text x={180} y={height - 9} textAnchor="middle" fontSize={9} fill={SLATE}>
        színpad
      </text>
      {labels.map((lab, i) => {
        const w = 120 + i * 40;
        const y = height - 30 - (i + 1) * rowH + 6;
        const isLast = i === labels.length - 1;
        return (
          <g key={i}>
            <rect x={180 - w / 2} y={y} width={w} height={rowH - 8} rx={8} fill={isLast ? 'white' : LILAC} stroke={PURPLE} strokeDasharray={isLast ? '4 3' : undefined} />
            <text x={180} y={y + 13} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              {lab}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Derékszögű háromszög, oldalai a − d, a, a + d (magyar jelölés: negyedkörív + pont a derékszögnél).
 */
export function ApRightTriangle() {
  const A = { x: 60, y: 170 };
  const B = { x: 300, y: 170 };
  const C = { x: 60, y: 40 };
  return (
    <svg viewBox="0 0 360 210" width="100%" style={{ maxWidth: 360 }} role="img" aria-label="Derékszögű háromszög a − d, a, a + d oldalakkal">
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <path d={`M ${A.x + 22} ${A.y} A 22 22 0 0 0 ${A.x} ${A.y - 22}`} fill="none" stroke={SLATE} strokeWidth={1.5} />
      <circle cx={A.x + 8} cy={A.y - 8} r={2.2} fill={SLATE} />
      <text x={A.x - 10} y={(A.y + C.y) / 2 + 4} textAnchor="end" fontSize={14} fill={SLATE}>
        a − d
      </text>
      <text x={(A.x + B.x) / 2} y={A.y + 22} textAnchor="middle" fontSize={14} fill={SLATE}>
        a
      </text>
      <text x={(B.x + C.x) / 2 + 14} y={(B.y + C.y) / 2 - 8} fontSize={14} fill={SLATE}>
        a + d
      </text>
      <text x={200} y={130} fontSize={13} fill={ROSE} fontWeight={700}>
        T = ?
      </text>
    </svg>
  );
}
