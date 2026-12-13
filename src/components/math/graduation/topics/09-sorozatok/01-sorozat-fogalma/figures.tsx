/** 9.1 A sorozat fogalma és megadása – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/**
 * 1. Sorozat mint diszkrét pontsorozat: (n; aₙ) pontok a koordináta-rendszerben,
 * szándékosan nem összekötve.
 */
export function DiscretePlot({
  values = [2, 5, 8, 11, 14],
  yMin = 0,
  yMax = 15,
  yStep = 3,
  formulaLabel = 'aₙ = 3n − 1',
  maxWidth = 420,
}: {
  values?: number[];
  yMin?: number;
  yMax?: number;
  yStep?: number;
  formulaLabel?: string;
  maxWidth?: number;
}) {
  const width = 400;
  const height = 240;
  const left = 46;
  const right = 24;
  const top = 28;
  const bottom = 36;
  const nMax = values.length + 1;
  const W = width - left - right;
  const H = height - top - bottom;
  const x = (n: number) => left + (n / nMax) * W;
  const y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * H;
  const yTicks: number[] = [];
  for (let v = yMin; v <= yMax; v += yStep) yTicks.push(v);
  const y0 = y(Math.max(yMin, Math.min(0, yMax)));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Sorozat grafikonja diszkrét pontokkal" style={{ maxWidth }}>
      {yTicks.map((v) => (
        <line key={`h${v}`} x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
      ))}
      {values.map((_, i) => (
        <line key={`v${i}`} x1={x(i + 1)} x2={x(i + 1)} y1={top} y2={top + H} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={left} x2={left + W + 10} y1={y0} y2={y0} stroke={SLATE} strokeWidth={1.8} />
      <line x1={left} x2={left} y1={top + H} y2={top - 8} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${left + W + 12},${y0} ${left + W + 5},${y0 - 4} ${left + W + 5},${y0 + 4}`} fill={SLATE} />
      <polygon points={`${left},${top - 10} ${left - 4},${top - 3} ${left + 4},${top - 3}`} fill={SLATE} />
      <text x={left + W + 10} y={y0 + 18} fontSize={13} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 8} y={top - 2} fontSize={13} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>
      {yTicks.map((v) => (
        <text key={`ty${v}`} x={left - 7} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
          {String(v).replace('-', '−')}
        </text>
      ))}
      {values.map((_, i) => (
        <text key={`tx${i}`} x={x(i + 1)} y={y0 + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
          {i + 1}
        </text>
      ))}
      {values.map((v, i) => (
        <g key={`p${i}`}>
          <line x1={x(i + 1)} x2={x(i + 1)} y1={y0} y2={y(v)} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.55} />
          <circle cx={x(i + 1)} cy={y(v)} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
          <text x={x(i + 1)} y={y(v) - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
            {String(v).replace('-', '−')}
          </text>
        </g>
      ))}
      <rect x={left + W - 110} y={top - 4} width={104} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={left + W - 58} y={top + 12} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        {formulaLabel}
      </text>
    </svg>
  );
}

/**
 * 2. Explicit vs. rekurzív megadás folyamatábra.
 */
export function ExplicitVsRecursive({ maxWidth = 460 }: { maxWidth?: number }) {
  const width = 460;
  const height = 196;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Explicit és rekurzív megadás összehasonlítása" style={{ maxWidth }}>
      {/* Explicit sor */}
      <rect x={10} y={12} width={440} height={74} rx={10} fill="#f5f3ff" stroke={PURPLE} strokeWidth={1.4} />
      <text x={24} y={32} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Explicit (zárt) képlet: közvetlen ugrás
      </text>
      <rect x={28} y={42} width={76} height={32} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={66} y={63} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        n = 50
      </text>
      <line x1={108} y1={58} x2={178} y2={58} stroke={PURPLE} strokeWidth={2} />
      <polygon points="184,58 176,53 176,63" fill={PURPLE} />
      <rect x={188} y={42} width={132} height={32} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
      <text x={254} y={62} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        aₙ = 2n + 3
      </text>
      <line x1={324} y1={58} x2={358} y2={58} stroke={PURPLE} strokeWidth={2} />
      <polygon points="364,58 356,53 356,63" fill={PURPLE} />
      <rect x={368} y={42} width={70} height={32} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.4} />
      <text x={403} y={63} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46">
        a₅₀ = 103
      </text>

      {/* Rekurzív sor */}
      <rect x={10} y={102} width={440} height={82} rx={10} fill="#eef2ff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={24} y={122} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Rekurzív megadás: lépésről lépésre az előző tagból
      </text>
      {[
        { x: 26, lab: 'a₁ = 5' },
        { x: 118, lab: 'a₂ = 7' },
        { x: 210, lab: 'a₃ = 9' },
        { x: 302, lab: '…' },
        { x: 368, lab: 'a₅₀' },
      ].map((b, i) => (
        <g key={i}>
          {b.lab !== '…' ? (
            <rect x={b.x} y={136} width={68} height={32} rx={6} fill={i === 0 ? ROSE_BG : INDIGO_BG} stroke={i === 0 ? ROSE : INDIGO} strokeWidth={1.4} />
          ) : null}
          <text
            x={b.lab === '…' ? b.x + 18 : b.x + 34}
            y={157}
            textAnchor="middle"
            fontSize={b.lab === '…' ? 18 : 12.5}
            fontWeight={700}
            fill={i === 0 ? '#9f1239' : DARK_INDIGO}
          >
            {b.lab}
          </text>
        </g>
      ))}
      {[
        { x1: 96, x2: 114 },
        { x1: 188, x2: 206 },
        { x1: 280, x2: 300 },
        { x1: 342, x2: 364 },
      ].map((arr, i) => (
        <g key={i}>
          <line x1={arr.x1} y1={152} x2={arr.x2 - 4} y2={152} stroke={INDIGO} strokeWidth={1.8} />
          <polygon points={`${arr.x2},152 ${arr.x2 - 6},148 ${arr.x2 - 6},156`} fill={INDIGO} />
        </g>
      ))}
      <text x={230} y={178} textAnchor="middle" fontSize={11} fill={MUTED}>
        szabály: aₙ₊₁ = aₙ + 2 (előbb minden előző tag kell)
      </text>
    </svg>
  );
}

/**
 * 3. Fibonacci-sorozat lépcsője: minden tag az előző kettő összege.
 */
export function FibonacciSteps({ maxWidth = 460 }: { maxWidth?: number }) {
  const width = 460;
  const height = 165;
  const terms = [
    { idx: 'a₁', val: '1' },
    { idx: 'a₂', val: '1' },
    { idx: 'a₃', val: '2' },
    { idx: 'a₄', val: '3' },
    { idx: 'a₅', val: '5' },
    { idx: 'a₆', val: '8' },
    { idx: 'a₇', val: '13' },
  ];
  const bw = 50;
  const gap = 12;
  const x0 = 18;
  const by = 52;
  const xOf = (i: number) => x0 + i * (bw + gap);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Fibonacci-sorozat képzési szabálya" style={{ maxWidth }}>
      <text x={width / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Fibonacci-sorozat: a₁ = 1, a₂ = 1, aₙ₊₂ = aₙ + aₙ₊₁
      </text>
      {terms.map((t, i) => {
        const x = xOf(i);
        const isSeed = i < 2;
        return (
          <g key={i}>
            <rect
              x={x}
              y={by}
              width={bw}
              height={46}
              rx={8}
              fill={isSeed ? ROSE_BG : LILAC}
              stroke={isSeed ? ROSE : PURPLE}
              strokeWidth={1.6}
            />
            <text x={x + bw / 2} y={by + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
              {t.idx}
            </text>
            <text x={x + bw / 2} y={by + 37} textAnchor="middle" fontSize={16} fontWeight={700} fill={isSeed ? '#9f1239' : DARK_PURPLE}>
              {t.val}
            </text>
          </g>
        );
      })}
      {/* Példa összegző ívek: a₁+a₂→a₃ és a₄+a₅→a₆ */}
      <path d={`M ${xOf(0) + 25} ${by + 50} Q ${xOf(1) + 25} ${by + 84} ${xOf(2) + 25} ${by + 50}`} fill="none" stroke={EMERALD} strokeWidth={1.8} />
      <path d={`M ${xOf(1) + 25} ${by + 50} Q ${xOf(1) + 55} ${by + 74} ${xOf(2) + 25} ${by + 50}`} fill="none" stroke={EMERALD} strokeWidth={1.8} />
      <text x={xOf(1) + 28} y={by + 92} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        1 + 1 = 2
      </text>

      <path d={`M ${xOf(3) + 25} ${by + 50} Q ${xOf(4) + 25} ${by + 84} ${xOf(5) + 25} ${by + 50}`} fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <path d={`M ${xOf(4) + 25} ${by + 50} Q ${xOf(4) + 55} ${by + 74} ${xOf(5) + 25} ${by + 50}`} fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <text x={xOf(4) + 28} y={by + 92} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        3 + 5 = 8
      </text>
    </svg>
  );
}

/**
 * 4. Monotonitás típusai: szigorúan növekvő, szigorúan csökkenő, váltakozó előjelű (nem monoton).
 */
export function MonotonicityTypes({ maxWidth = 480 }: { maxWidth?: number }) {
  const width = 480;
  const height = 172;
  const panels = [
    { title: 'Szigorúan növekvő', sub: 'aₙ₊₁ > aₙ', vals: [1, 2.2, 3.6, 5, 6.5], color: EMERALD },
    { title: 'Szigorúan csökkenő', sub: 'aₙ₊₁ < aₙ', vals: [6.5, 5, 3.6, 2.4, 1.3], color: INDIGO },
    { title: 'Nem monoton', sub: 'váltakozó előjel', vals: [1.5, 5.8, 1.5, 5.8, 1.5], color: ROSE },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Növekvő, csökkenő és nem monoton sorozatok grafikonjai" style={{ maxWidth }}>
      {panels.map((p, idx) => {
        const ox = 10 + idx * 158;
        const pw = 146;
        const top = 36;
        const H = 96;
        const left = ox + 16;
        const W = pw - 26;
        const x = (i: number) => left + ((i + 1) / 5.5) * W;
        const y = (v: number) => top + ((7 - v) / 7) * H;
        return (
          <g key={idx}>
            <rect x={ox} y={8} width={pw} height={156} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
            <text x={ox + pw / 2} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {p.title}
            </text>
            <line x1={left} x2={left + W + 4} y1={top + H} y2={top + H} stroke={SLATE} strokeWidth={1.4} />
            <line x1={left} x2={left} y1={top + H} y2={top} stroke={SLATE} strokeWidth={1.4} />
            {p.vals.map((v, i) => (
              <g key={i}>
                <line x1={x(i)} x2={x(i)} y1={top + H} y2={y(v)} stroke={p.color} strokeWidth={1} strokeDasharray="2 2" opacity={0.4} />
                <circle cx={x(i)} cy={y(v)} r={4.2} fill={p.color} stroke="#ffffff" strokeWidth={1.2} />
              </g>
            ))}
            <text x={ox + pw / 2} y={154} textAnchor="middle" fontSize={11} fontWeight={600} fill={p.color}>
              {p.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 5. Különbségsorozat lépcsői: aₙ₊₁ − aₙ függőleges ugrások szemléltetése.
 */
export function DifferenceSteps({
  values = [1, 4, 9, 16],
  label = 'aₙ = n²',
  maxWidth = 420,
}: {
  values?: number[];
  label?: string;
  maxWidth?: number;
}) {
  const width = 400;
  const height = 225;
  const left = 44;
  const right = 24;
  const top = 26;
  const bottom = 34;
  const yMax = Math.max(...values) + 2;
  const W = width - left - right;
  const H = height - top - bottom;
  const x = (n: number) => left + (n / (values.length + 0.8)) * W;
  const y = (v: number) => top + ((yMax - v) / yMax) * H;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Szomszédos tagok különbségei lépcsőként" style={{ maxWidth }}>
      <line x1={left} x2={left + W + 8} y1={top + H} y2={top + H} stroke={SLATE} strokeWidth={1.8} />
      <line x1={left} x2={left} y1={top + H} y2={top - 6} stroke={SLATE} strokeWidth={1.8} />
      <text x={left + W + 8} y={top + H + 15} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 8} y={top + 2} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>

      {values.map((v, i) => {
        const cx = x(i + 1);
        const cy = y(v);
        const nextV = values[i + 1];
        const nextX = x(i + 2);
        const nextY = nextV !== undefined ? y(nextV) : 0;
        const diff = nextV !== undefined ? nextV - v : 0;
        return (
          <g key={i}>
            {nextV !== undefined && (
              <>
                <line x1={cx} x2={nextX} y1={cy} y2={cy} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
                <line x1={nextX} x2={nextX} y1={cy} y2={nextY + 5} stroke={EMERALD} strokeWidth={2.2} />
                <polygon points={`${nextX},${nextY + 4} ${nextX - 4},${nextY + 11} ${nextX + 4},${nextY + 11}`} fill={EMERALD} />
                <text x={nextX + 8} y={(cy + nextY) / 2 + 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
                  +{diff}
                </text>
              </>
            )}
            <circle cx={cx} cy={cy} r={5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
            <text x={cx} y={top + H + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
              {i + 1}
            </text>
            <text x={cx - 8} y={cy - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
              {v}
            </text>
          </g>
        );
      })}
      <rect x={left + 12} y={top} width={150} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={left + 87} y={top + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {label}: aₙ₊₁ − aₙ &gt; 0
      </text>
    </svg>
  );
}

/**
 * 6. Korlátos sorozat alsó (k) és felső (K) korlát közötti sávban.
 */
export function BoundedBand({ maxWidth = 440 }: { maxWidth?: number }) {
  const width = 440;
  const height = 220;
  const left = 46;
  const right = 54;
  const top = 24;
  const bottom = 32;
  const W = width - left - right;
  const H = height - top - bottom;
  // aₙ = (-1)ⁿ / n + 2, n = 1..8 -> values in [1, 2.5], band [k=1, K=3]
  const vals = [1, 2.5, 1.67, 2.25, 1.8, 2.17, 1.86, 2.13];
  const yMin = 0;
  const yMax = 4;
  const x = (n: number) => left + (n / 9) * W;
  const y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * H;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Korlátos sorozat alsó és felső korlát között" style={{ maxWidth }}>
      {/* Sáv k=1 és K=3 között */}
      <rect x={left} y={y(3)} width={W} height={y(1) - y(3)} fill={LILAC} opacity={0.55} />
      <line x1={left} x2={left + W} y1={y(3)} y2={y(3)} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={left} x2={left + W} y1={y(1)} y2={y(1)} stroke={EMERALD} strokeWidth={2} strokeDasharray="6 4" />

      <text x={left + W + 6} y={y(3) + 4} fontSize={12} fontWeight={700} fill={ROSE}>
        K = 3
      </text>
      <text x={left + W + 6} y={y(1) + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
        k = 1
      </text>

      <line x1={left} x2={left + W + 8} y1={y(0)} y2={y(0)} stroke={SLATE} strokeWidth={1.8} />
      <line x1={left} x2={left} y1={y(0)} y2={top - 8} stroke={SLATE} strokeWidth={1.8} />
      <text x={left + W + 10} y={y(0) + 14} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 8} y={top - 2} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>

      {[0, 1, 2, 3, 4].map((v) => (
        <text key={v} x={left - 8} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
          {v}
        </text>
      ))}
      {vals.map((v, i) => (
        <g key={i}>
          <circle cx={x(i + 1)} cy={y(v)} r={4.6} fill={INDIGO} stroke="#ffffff" strokeWidth={1.4} />
          <text x={x(i + 1)} y={y(0) + 15} textAnchor="middle" fontSize={11} fill={MUTED}>
            {i + 1}
          </text>
        </g>
      ))}
      <text x={left + W / 2} y={y(3) - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Minden tagra teljesül: k ≤ aₙ ≤ K
      </text>
    </svg>
  );
}

/**
 * 7. aₙ = (2n + 1) / (n + 3) közelítése a 2-es felső korláthoz.
 */
export function RationalLimitPlot({ maxWidth = 440 }: { maxWidth?: number }) {
  const width = 440;
  const height = 225;
  const left = 46;
  const right = 56;
  const top = 26;
  const bottom = 32;
  const W = width - left - right;
  const H = height - top - bottom;
  const ns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const vals = ns.map((n) => (2 * n + 1) / (n + 3));
  const yMin = 0;
  const yMax = 2.5;
  const x = (n: number) => left + (n / 11) * W;
  const y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * H;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="A (2n+1)/(n+3) sorozat grafikonja a 2 felső korláttal" style={{ maxWidth }}>
      {[0.5, 1, 1.5, 2].map((v) => (
        <line key={v} x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
      ))}
      {/* Felső korlát y = 2 */}
      <line x1={left} x2={left + W} y1={y(2)} y2={y(2)} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <text x={left + W + 6} y={y(2) + 4} fontSize={12} fontWeight={700} fill={ROSE}>
        K = 2
      </text>
      {/* Alsó korlát y = 0.75 */}
      <line x1={left} x2={left + W} y1={y(0.75)} y2={y(0.75)} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 4" />
      <text x={left + W + 6} y={y(0.75) + 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        a₁ = 0,75
      </text>

      <line x1={left} x2={left + W + 8} y1={y(0)} y2={y(0)} stroke={SLATE} strokeWidth={1.8} />
      <line x1={left} x2={left} y1={y(0)} y2={top - 8} stroke={SLATE} strokeWidth={1.8} />
      <text x={left + W + 10} y={y(0) + 14} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 8} y={top - 2} fontSize={12.5} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>

      {[0, 0.5, 1, 1.5, 2].map((v) => (
        <text key={v} x={left - 7} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
          {String(v).replace('.', ',')}
        </text>
      ))}
      {ns.map((n, i) => (
        <g key={n}>
          <circle cx={x(n)} cy={y(vals[i])} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.3} />
          <text x={x(n)} y={y(0) + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}
      <rect x={left + 12} y={y(2) - 26} width={220} height={22} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.1} />
      <text x={left + 122} y={y(2) - 11} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        aₙ = 2 − 5/(n + 3): szigorúan nő, de &lt; 2
      </text>
    </svg>
  );
}

/**
 * 8. Rekurzív sorozat pókháló/lépcső ábrája: a₁ = 2, aₙ₊₁ = 0,5·aₙ + 3 (fixpont: 6).
 */
export function RecursiveCobweb({ maxWidth = 420 }: { maxWidth?: number }) {
  const width = 400;
  const height = 240;
  const left = 46;
  const right = 26;
  const top = 22;
  const bottom = 36;
  const W = width - left - right;
  const H = height - top - bottom;
  const maxVal = 8;
  const x = (v: number) => left + (v / maxVal) * W;
  const y = (v: number) => top + ((maxVal - v) / maxVal) * H;

  // Iterációk: a₁=2 -> a₂=4 -> a₃=5 -> a₄=5.5 -> a₅=5.75
  const seq = [2, 4, 5, 5.5, 5.75];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Rekurzív sorozat lépcsős pókháló-ábrája a fixpont felé" style={{ maxWidth }}>
      {[2, 4, 6, 8].map((v) => (
        <g key={v}>
          <line x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
          <line x1={x(v)} x2={x(v)} y1={top} y2={top + H} stroke={GRID} strokeWidth={1} />
          <text x={left - 7} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
            {v}
          </text>
          <text x={x(v)} y={top + H + 15} textAnchor="middle" fontSize={11} fill={MUTED}>
            {v}
          </text>
        </g>
      ))}
      <line x1={left} x2={left + W + 8} y1={y(0)} y2={y(0)} stroke={SLATE} strokeWidth={1.8} />
      <line x1={left} x2={left} y1={y(0)} y2={top - 8} stroke={SLATE} strokeWidth={1.8} />
      <text x={left + W + 8} y={y(0) + 15} fontSize={12} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>
      <text x={left + 8} y={top - 2} fontSize={12} fontStyle="italic" fill={SLATE}>
        aₙ₊₁
      </text>

      {/* y = x egyenes */}
      <line x1={x(0)} y1={y(0)} x2={x(8)} y2={y(8)} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={x(7.1)} y={y(7.5)} fontSize={11} fill={MUTED}>
        y = x
      </text>

      {/* y = 0.5x + 3 egyenes */}
      <line x1={x(0)} y1={y(3)} x2={x(8)} y2={y(7)} stroke={INDIGO} strokeWidth={2.2} />
      <text x={x(0.4)} y={y(3.7)} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        y = 0,5x + 3
      </text>

      {/* Lépcső (pókháló) */}
      <line x1={x(seq[0])} y1={y(0)} x2={x(seq[0])} y2={y(seq[1])} stroke={AMBER} strokeWidth={2} />
      {seq.slice(0, -1).map((val, i) => {
        const nxt = seq[i + 1];
        const nxt2 = seq[i + 2];
        return (
          <g key={i}>
            <line x1={x(val)} y1={y(nxt)} x2={x(nxt)} y2={y(nxt)} stroke={AMBER} strokeWidth={2} />
            {nxt2 !== undefined && <line x1={x(nxt)} y1={y(nxt)} x2={x(nxt)} y2={y(nxt2)} stroke={AMBER} strokeWidth={2} />}
            <circle cx={x(val)} cy={y(nxt)} r={3.5} fill={AMBER} />
          </g>
        );
      })}

      {/* Fixpont (6; 6) */}
      <circle cx={x(6)} cy={y(6)} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={x(6) + 8} y={y(6) + 14} fontSize={11.5} fontWeight={700} fill={ROSE}>
        fixpont (6; 6)
      </text>
      <text x={x(2)} y={y(0) + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        a₁ = 2
      </text>
    </svg>
  );
}
