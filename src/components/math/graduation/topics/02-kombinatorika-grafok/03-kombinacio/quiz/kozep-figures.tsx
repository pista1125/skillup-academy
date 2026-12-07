/**
 * 2.3 Kombináció – középszintű kvíz segítő SVG-ábrái.
 * Egyik ábra sem árulja el a megoldást (az ismeretlen „?”).
 */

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

/** 1. Pascal-háromszög részlet hiányzó „?” elemmel. */
export function QuizPascalSnippet() {
  const row5 = [1, 5, 10, 10, 5, 1];
  const row6: (number | string)[] = [1, 6, 15, '?', 15, 6, 1];
  const cx = 210;
  const dx = 48;

  return (
    <svg
      viewBox="0 0 420 120"
      className="w-full max-w-[420px] mx-auto block"
      role="img"
      aria-label="Pascal-háromszög 5. és 6. sora, a 6. sor középső eleme kérdőjellel jelölve"
    >
      <text x="16" y="42" fontSize="11.5" fontWeight="600" fill={MUTED}>
        n = 5
      </text>
      <text x="16" y="88" fontSize="11.5" fontWeight="600" fill={MUTED}>
        n = 6
      </text>

      {row5.map((v, i) => {
        const x = cx + (i - 2.5) * dx;
        const hi = i === 2 || i === 3;
        return (
          <g key={`r5-${i}`}>
            <rect
              x={x - 17}
              y="24"
              width="34"
              height="26"
              rx="7"
              fill={hi ? LILAC : '#f8fafc'}
              stroke={hi ? PURPLE : GRID}
              strokeWidth={hi ? 1.8 : 1.2}
            />
            <text x={x} y="41" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={hi ? DARK_PURPLE : SLATE}>
              {v}
            </text>
          </g>
        );
      })}

      {row6.map((v, i) => {
        const x = cx + (i - 3) * dx;
        const isQ = v === '?';
        return (
          <g key={`r6-${i}`}>
            <rect
              x={x - 17}
              y="70"
              width="34"
              height="26"
              rx="7"
              fill={isQ ? ROSE : '#f8fafc'}
              stroke={isQ ? ROSE : GRID}
              strokeWidth={isQ ? 2 : 1.2}
            />
            <text x={x} y="87" textAnchor="middle" fontSize="13" fontWeight="700" fill={isQ ? '#ffffff' : SLATE}>
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Konvex n-szög körvonala (átlók nélkül, hogy ne árulja el a darabszámot). */
export function QuizPolygon({ n = 9 }: { n?: number }) {
  const cx = 140;
  const cy = 96;
  const r = 68;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  const poly = pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg
      viewBox="0 0 360 190"
      className="w-full max-w-[360px] mx-auto block"
      role="img"
      aria-label={`Konvex ${n}-szög, amelynek az átlóinak számát keressük`}
    >
      <polygon points={poly} fill={INDIGO_BG} fillOpacity="0.45" stroke={INDIGO} strokeWidth="2.4" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4.5" fill="#ffffff" stroke={DARK_INDIGO} strokeWidth="2" />
      ))}
      <rect x="235" y="58" width="110" height="72" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.4" />
      <text x="290" y="86" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        n = {n} csúcs
      </text>
      <text x="290" y="110" textAnchor="middle" fontSize="12" fontWeight="600" fill={ROSE}>
        Átlók = ?
      </text>
    </svg>
  );
}

/** 3. Rácsutak üres rácsa A-ból B-be (opcionális C köztes ponttal). */
export function QuizGrid({
  cols,
  rows,
  mid,
}: {
  cols: number;
  rows: number;
  mid?: { x: number; y: number };
}) {
  const cell = 38;
  const x0 = 46;
  const y0 = 24;
  const w = cols * cell;
  const h = rows * cell;
  const svgW = w + 100;
  const svgH = h + 62;

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      className="w-full max-w-[380px] mx-auto block"
      role="img"
      aria-label={`${cols}×${rows}-as rács A és B ponttal${mid ? ` és köztes C(${mid.x},${mid.y}) ponttal` : ''}`}
    >
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line
          key={`v-${i}`}
          x1={x0 + i * cell}
          y1={y0}
          x2={x0 + i * cell}
          y2={y0 + h}
          stroke={GRID}
          strokeWidth="1.8"
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line
          key={`h-${j}`}
          x1={x0}
          y1={y0 + j * cell}
          x2={x0 + w}
          y2={y0 + j * cell}
          stroke={GRID}
          strokeWidth="1.8"
        />
      ))}

      <circle cx={x0} cy={y0 + h} r="6" fill={INDIGO} />
      <text x={x0 - 15} y={y0 + h + 5} fontSize="12.5" fontWeight="700" fill={DARK_INDIGO}>
        A
      </text>

      <circle cx={x0 + w} cy={y0} r="6" fill={ROSE} />
      <text x={x0 + w + 12} y={y0 + 5} fontSize="12.5" fontWeight="700" fill={ROSE}>
        B
      </text>

      {mid && (
        <g>
          <circle cx={x0 + mid.x * cell} cy={y0 + (rows - mid.y) * cell} r="6" fill={PURPLE} />
          <text
            x={x0 + mid.x * cell + 10}
            y={y0 + (rows - mid.y) * cell - 8}
            fontSize="12"
            fontWeight="700"
            fill={DARK_PURPLE}
          >
            C
          </text>
        </g>
      )}

      <text x={x0 + w / 2} y={y0 + h + 24} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>
        {cols} jobbra, {rows} fel → utak = ?
      </text>
    </svg>
  );
}

/** 4. Két párhuzamos egyenes adott számú ponttal. */
export function QuizParallelPoints({ topCount = 4, bottomCount = 5 }: { topCount?: number; bottomCount?: number }) {
  const xStart = 55;
  const xEnd = 345;
  const topPts = Array.from({ length: topCount }, (_, i) => xStart + ((xEnd - xStart) * i) / (topCount - 1));
  const botPts = Array.from({ length: bottomCount }, (_, i) => xStart + ((xEnd - xStart) * i) / (bottomCount - 1));

  return (
    <svg
      viewBox="0 0 400 130"
      className="w-full max-w-[400px] mx-auto block"
      role="img"
      aria-label={`Két párhuzamos egyenes: a felsőn ${topCount}, az alsón ${bottomCount} pont`}
    >
      <line x1="25" y1="36" x2="375" y2="36" stroke={INDIGO} strokeWidth="2" />
      <text x="16" y="40" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        e
      </text>
      {topPts.map((x, i) => (
        <circle key={`t-${i}`} cx={x} cy="36" r="5.5" fill={PURPLE} stroke="#ffffff" strokeWidth="1.5" />
      ))}

      <line x1="25" y1="94" x2="375" y2="94" stroke={INDIGO} strokeWidth="2" />
      <text x="16" y="98" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        f
      </text>
      {botPts.map((x, i) => (
        <circle key={`b-${i}`} cx={x} cy="94" r="5.5" fill={ROSE} stroke="#ffffff" strokeWidth="1.5" />
      ))}

      <text x="200" y="122" textAnchor="middle" fontSize="11.5" fill={MUTED}>
        e ∥ f — felső egyenesen {topCount} pont, alsón {bottomCount} pont
      </text>
    </svg>
  );
}

/** 5. Doboz színes golyókkal (kiválasztáshoz). */
export function QuizUrn({
  red,
  blue,
  draw,
}: {
  red: number;
  blue: number;
  draw: number;
}) {
  return (
    <svg
      viewBox="0 0 380 124"
      className="w-full max-w-[380px] mx-auto block"
      role="img"
      aria-label={`Doboz ${red} piros és ${blue} kék golyóval, egyszerre ${draw} golyót húzunk`}
    >
      <rect x="20" y="16" width="210" height="92" rx="12" fill="#f8fafc" stroke={SLATE} strokeWidth="2" />
      {Array.from({ length: red }, (_, i) => (
        <circle key={`r-${i}`} cx={44 + (i % 5) * 36} cy={42 + Math.floor(i / 5) * 28} r="11" fill={ROSE} />
      ))}
      {Array.from({ length: blue }, (_, i) => (
        <circle key={`b-${i}`} cx={44 + (i % 5) * 36} cy={86} r="11" fill={INDIGO} />
      ))}

      <rect x="246" y="16" width="116" height="92" rx="10" fill={LILAC} stroke={PURPLE} strokeWidth="1.4" />
      <text x="304" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill={ROSE}>
        {red} piros
      </text>
      <text x="304" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        {blue} kék
      </text>
      <text x="304" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        Húzás: {draw} db
      </text>
    </svg>
  );
}
