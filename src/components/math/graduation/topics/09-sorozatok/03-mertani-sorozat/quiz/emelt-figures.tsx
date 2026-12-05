/** 9.3 Mértani sorozat – az emelt szintű kvíz saját kis ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';

function toSub(n: number) {
  const subs = '₀₁₂₃₄₅₆₇₈₉';
  return String(n)
    .split('')
    .map((c) => subs[Number(c)])
    .join('');
}

/**
 * Tagok egy sorban (dobozok), a szomszédos dobozok között „·q” ívekkel.
 * `known`: sorszám → felirat. `ask`: a keresett tag sorszáma („?”-lel).
 */
export function GeoTermRow({
  count,
  known,
  ask,
}: {
  count: number;
  known: Record<number, string>;
  ask?: number;
}) {
  const box = 40;
  const gap = 22;
  const pad = 14;
  const natural = pad * 2 + count * box + (count - 1) * gap;
  const width = Math.min(480, natural);
  const scale = (width - pad * 2) / (count * box + (count - 1) * gap);
  const b = box * scale;
  const g = gap * scale;
  const top = 44;
  return (
    <svg viewBox={`0 0 ${width} 112`} width="100%" style={{ maxWidth: width }} role="img" aria-label="A mértani sorozat tagjai sorban">
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        const x = pad + i * (b + g);
        const isKnown = known[n] !== undefined;
        const isAsk = ask === n;
        const next = x + b + g;
        return (
          <g key={n}>
            {i < count - 1 && (
              <>
                <path
                  d={`M ${x + b / 2 + 4} ${top - 2} Q ${(x + b / 2 + next + b / 2) / 2} ${top - 26} ${next + b / 2 - 4} ${top - 2}`}
                  fill="none"
                  stroke={INDIGO}
                  strokeWidth={1.3}
                />
                <text x={(x + next + b) / 2} y={top - 17} textAnchor="middle" fontSize={10} fill={INDIGO}>
                  ·q
                </text>
              </>
            )}
            <rect
              x={x}
              y={top}
              width={b}
              height={b}
              rx={6}
              fill={isKnown ? LILAC : 'white'}
              stroke={isAsk ? ROSE : isKnown ? PURPLE : MUTED}
              strokeWidth={isKnown || isAsk ? 2 : 1}
            />
            <text x={x + b / 2} y={top + b / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={isAsk ? ROSE : SLATE}>
              {isKnown ? known[n] : isAsk ? '?' : ''}
            </text>
            <text x={x + b / 2} y={top + b + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
              {`a${toSub(n)}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Pattogó labda: a kezdőmagasság és az első néhány felpattanás egyre alacsonyabb íve.
 * Csak a kezdőmagasság és az arány felirata látszik, a keresett magasság nem.
 */
export function BounceArcs({ start, ratio, arcs, ask }: { start: string; ratio: string; arcs: number; ask: string }) {
  const width = 420;
  const height = 200;
  const ground = 170;
  const h0 = 130;
  const arcW = 64;
  let x = 60;
  const paths: string[] = [`M 40 ${ground - h0} Q 52 ${ground - h0 / 3} ${x} ${ground}`];
  let h = h0;
  for (let k = 0; k < arcs; k++) {
    h *= 0.72;
    const w = arcW * Math.pow(0.86, k);
    paths.push(`M ${x} ${ground} Q ${x + w / 2} ${ground - 2 * h} ${x + w} ${ground}`);
    x += w;
  }
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width }} role="img" aria-label="Pattogó labda egyre alacsonyabb ívei">
      <line x1={20} y1={ground} x2={width - 20} y2={ground} stroke={SLATE} strokeWidth={1.5} />
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={PURPLE} strokeWidth={1.8} strokeDasharray={i === 0 ? '5 4' : undefined} />
      ))}
      <circle cx={40} cy={ground - h0 - 7} r={7} fill={ROSE} />
      <line x1={26} y1={ground - h0} x2={26} y2={ground} stroke={MUTED} strokeDasharray="3 3" />
      <text x={30} y={ground - h0 / 2} fontSize={12} fill={SLATE} fontWeight={600}>
        {start}
      </text>
      <text x={width - 24} y={40} textAnchor="end" fontSize={12} fill={INDIGO}>
        {ratio}
      </text>
      <text x={width - 24} y={60} textAnchor="end" fontSize={12} fill={ROSE} fontWeight={700}>
        {ask}
      </text>
    </svg>
  );
}

/**
 * Rendszeres befizetés idővonala: minden év elején azonos befizetés (lila nyíl),
 * a végén a felgyűlt összeg „?”.
 */
export function DepositTimeline({ years, amount, rate }: { years: number; amount: string; rate: string }) {
  const width = 440;
  const left = 40;
  const right = width - 50;
  const axisY = 110;
  const step = (right - left) / years;
  return (
    <svg viewBox={`0 0 ${width} 160`} width="100%" style={{ maxWidth: width }} role="img" aria-label="Évenkénti befizetések idővonala">
      <line x1={left - 10} y1={axisY} x2={right + 20} y2={axisY} stroke={SLATE} strokeWidth={1.5} />
      <path d={`M ${right + 20} ${axisY} l -8 -4 l 0 8 z`} fill={SLATE} />
      {Array.from({ length: years + 1 }, (_, i) => {
        const x = left + i * step;
        return (
          <g key={i}>
            <line x1={x} y1={axisY - 5} x2={x} y2={axisY + 5} stroke={SLATE} />
            <text x={x} y={axisY + 20} textAnchor="middle" fontSize={11} fill={MUTED}>
              {i === 0 ? 'ma' : `${i}. év`}
            </text>
            {i < years && (
              <>
                <line x1={x} y1={axisY - 48} x2={x} y2={axisY - 10} stroke={PURPLE} strokeWidth={2} />
                <path d={`M ${x} ${axisY - 8} l -4 -8 l 8 0 z`} fill={PURPLE} />
                <text x={x} y={axisY - 54} textAnchor="middle" fontSize={10} fill={PURPLE}>
                  {amount}
                </text>
              </>
            )}
          </g>
        );
      })}
      <rect x={right - 22} y={axisY - 52} width={44} height={26} rx={6} fill="white" stroke={ROSE} strokeWidth={2} />
      <text x={right} y={axisY - 34} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        ?
      </text>
      <text x={width / 2} y={152} textAnchor="middle" fontSize={11} fill={INDIGO}>
        {`kamat: évi ${rate}, minden év elején befizetés`}
      </text>
    </svg>
  );
}

