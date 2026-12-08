/** 7.3 Kamatos kamat, exponenciális növekedés és csökkenés – elméleti és példaábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const TEAL = '#0d9488';
const ROSE = '#e11d48';
const AMBER = '#d97706';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const LILAC = '#ede9fe';
const ROSE_BG = '#ffe4e6';
const TEAL_BG = '#ccfbf1';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_TEAL = '#115e59';

/** Ív-nyíl (x1 -> x2) a vonal fölött; a nyílhegy az ív érintőjének irányában áll. */
function arcArrow(x1: number, x2: number, y: number, h: number, color: string) {
  const mx = (x1 + x2) / 2;
  const cy = y - h;
  const tx = x2 - mx;
  const ty = y - cy;
  const len = Math.hypot(tx, ty);
  const ux = tx / len;
  const uy = ty / len;
  const L = 7;
  const w = 3.5;
  const bx = x2 - ux * L;
  const by = y - uy * L;
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${mx} ${cy} ${bx} ${by}`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <path d={`M ${x2} ${y} L ${bx - uy * w} ${by + ux * w} L ${bx + uy * w} ${by - ux * w} Z`} fill={color} />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Egyszerű kamat vs kamatos kamat grafikonja
// ─────────────────────────────────────────────────────────────

export function SimpleVsCompoundChart() {
  const W = 460;
  const H = 250;
  const padL = 56;
  const padR = 24;
  const padT = 24;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxN = 15;
  const maxY = 4.5; // millió Ft

  const xOf = (n: number) => padL + (n / maxN) * plotW;
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH;

  const compPts = Array.from({ length: 61 }, (_, i) => {
    const t = (i / 60) * maxN;
    return `${xOf(t).toFixed(1)},${yOf(Math.pow(1.1, t)).toFixed(1)}`;
  }).join(' ');

  const simpX0 = xOf(0);
  const simpY0 = yOf(1);
  const simpX1 = xOf(15);
  const simpY1 = yOf(2.5);

  const comp15 = Math.pow(1.1, 15); // 4.177
  const simp15 = 2.5;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Egyszerű és kamatos kamat összehasonlítása 15 éven át, évi 10 százalékos kamattal" style={{ maxWidth: 460 }}>
      {[1, 2, 3, 4].map((v) => (
        <g key={v}>
          <line x1={padL} y1={yOf(v)} x2={W - padR} y2={yOf(v)} stroke={GRID} strokeWidth={1} />
          <text x={padL - 8} y={yOf(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
            {v} M
          </text>
        </g>
      ))}
      {[0, 5, 10, 15].map((n) => (
        <g key={n}>
          <line x1={xOf(n)} y1={padT} x2={xOf(n)} y2={padT + plotH} stroke={GRID} strokeWidth={1} />
          <text x={xOf(n)} y={padT + plotH + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}

      {/* Tengelyek */}
      <line x1={padL} y1={padT + plotH} x2={W - padR + 6} y2={padT + plotH} stroke={SLATE} strokeWidth={1.6} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 6} stroke={SLATE} strokeWidth={1.6} />
      <text x={W - padR} y={padT + plotH + 32} textAnchor="end" fontSize={11} fontWeight={600} fill={SLATE}>
        Évek száma (n)
      </text>
      <text x={padL - 8} y={padT - 8} textAnchor="end" fontSize={11} fontWeight={600} fill={SLATE}>
        Tőke (Ft)
      </text>

      {/* Különbség sáv n=15-nél */}
      <line x1={xOf(15)} y1={yOf(simp15)} x2={xOf(15)} y2={yOf(comp15)} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      <text x={xOf(15) - 6} y={(yOf(simp15) + yOf(comp15)) / 2 + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={ROSE}>
        +1,68 M Ft előny
      </text>

      {/* Egyszerű kamat egyenes */}
      <line x1={simpX0} y1={simpY0} x2={simpX1} y2={simpY1} stroke={TEAL} strokeWidth={2.4} strokeDasharray="6 4" />
      {/* Kamatos kamat görbe */}
      <polyline points={compPts} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      {/* Kiemelt pontok */}
      <circle cx={xOf(0)} cy={yOf(1)} r={4} fill={SLATE} />
      <circle cx={xOf(15)} cy={yOf(simp15)} r={4.5} fill={TEAL} />
      <circle cx={xOf(15)} cy={yOf(comp15)} r={4.5} fill={PURPLE} />

      <text x={xOf(15) - 6} y={yOf(comp15) - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
        4,18 M Ft
      </text>
      <text x={xOf(15) - 6} y={yOf(simp15) + 15} textAnchor="end" fontSize={11} fontWeight={700} fill={TEAL}>
        2,50 M Ft
      </text>

      {/* Jelmagyarázat */}
      <rect x={padL + 10} y={padT + 4} width={198} height={44} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <line x1={padL + 18} y1={padT + 19} x2={padL + 40} y2={padT + 19} stroke={PURPLE} strokeWidth={2.8} />
      <text x={padL + 46} y={padT + 23} fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
        Kamatos kamat: 1 · 1,1ⁿ
      </text>
      <line x1={padL + 18} y1={padT + 37} x2={padL + 40} y2={padT + 37} stroke={TEAL} strokeWidth={2.4} strokeDasharray="5 3" />
      <text x={padL + 46} y={padT + 41} fontSize={11} fontWeight={600} fill={DARK_TEAL}>
        Egyszerű kamat: 1 + 0,1 · n
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Kamatos kamat lépcsős idővonala (paraméterezhető)
// ─────────────────────────────────────────────────────────────

export interface TimelineNode {
  label: string;
  sub: string;
  tone?: 'main' | 'unknown' | 'muted';
}

export function CompoundTimeline({
  nodes = [
    { label: 'T₀', sub: '0. év' },
    { label: 'T₀ · q', sub: '1. év' },
    { label: 'T₀ · q²', sub: '2. év' },
    { label: '…', sub: '', tone: 'muted' },
    { label: 'T₀ · qⁿ', sub: 'n. év', tone: 'main' },
  ],
  stepLabel = '· q',
  summaryLabel = 'n év alatt: · qⁿ',
}: {
  nodes?: TimelineNode[];
  stepLabel?: string;
  summaryLabel?: string;
}) {
  const n = nodes.length;
  const bw = 72;
  const gap = 22;
  const padX = 16;
  const W = padX * 2 + n * bw + (n - 1) * gap;
  const H = 138;
  const by = 48;
  const bh = 36;
  const xOf = (i: number) => padX + i * (bw + gap);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kamatos kamat lépcsős idővonala" style={{ maxWidth: 480 }}>
      {nodes.map((node, i) => {
        const x = xOf(i);
        const cx = x + bw / 2;
        const isDots = node.label === '…';
        const fill = node.tone === 'unknown' ? ROSE_BG : node.tone === 'muted' ? '#f1f5f9' : LILAC;
        const stroke = node.tone === 'unknown' ? ROSE : node.tone === 'muted' ? MUTED : PURPLE;
        const color = node.tone === 'unknown' ? ROSE : node.tone === 'muted' ? MUTED : DARK_PURPLE;

        return (
          <g key={i}>
            {isDots ? (
              <text x={cx} y={by + bh / 2 + 5} textAnchor="middle" fontSize={18} fontWeight={700} fill={MUTED}>
                …
              </text>
            ) : (
              <>
                <rect x={x} y={by} width={bw} height={bh} rx={8} fill={fill} stroke={stroke} strokeWidth={1.7} />
                <text x={cx} y={by + bh / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={color}>
                  {node.label}
                </text>
              </>
            )}
            {node.sub && (
              <text x={cx} y={by + bh + 17} textAnchor="middle" fontSize={11} fill={MUTED}>
                {node.sub}
              </text>
            )}
            {i < n - 1 && (
              <g>
                {arcArrow(x + bw - 6, xOf(i + 1) + 6, by - 4, 24, INDIGO)}
                <text x={(x + bw + xOf(i + 1)) / 2} y={by - 22} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
                  {stepLabel}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Alsó összesítő nyíl */}
      <path
        d={`M ${xOf(0) + bw / 2} ${by + bh + 28} Q ${W / 2} ${H + 2} ${xOf(n - 1) + bw / 2} ${by + bh + 28}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={1.6}
        strokeDasharray="4 3"
      />
      <text x={W / 2} y={H - 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {summaryLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Exponenciális növekedés vs csökkenés (q > 1 vs 0 < q < 1)
// ─────────────────────────────────────────────────────────────

export function GrowthVsDecayChart() {
  const W = 460;
  const H = 240;
  const padL = 52;
  const padR = 26;
  const padT = 22;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxN = 10;
  const maxY = 4.2;

  const xOf = (n: number) => padL + (n / maxN) * plotW;
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH;

  const growPts = Array.from({ length: 51 }, (_, i) => {
    const t = (i / 50) * maxN;
    return `${xOf(t).toFixed(1)},${yOf(Math.pow(1.15, t)).toFixed(1)}`;
  }).join(' ');

  const decayPts = Array.from({ length: 51 }, (_, i) => {
    const t = (i / 50) * maxN;
    return `${xOf(t).toFixed(1)},${yOf(Math.pow(0.85, t)).toFixed(1)}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Exponenciális növekedés és csökkenés görbéi" style={{ maxWidth: 460 }}>
      {[0, 1, 2, 3, 4].map((v) => (
        <g key={v}>
          <line x1={padL} y1={yOf(v)} x2={W - padR} y2={yOf(v)} stroke={GRID} strokeWidth={1} />
          <text x={padL - 8} y={yOf(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
            {v === 1 ? 'T₀' : v === 0 ? '0' : `${v}·T₀`}
          </text>
        </g>
      ))}
      {[0, 2, 4, 6, 8, 10].map((n) => (
        <text key={n} x={xOf(n)} y={padT + plotH + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
          {n}
        </text>
      ))}

      {/* Tengelyek */}
      <line x1={padL} y1={padT + plotH} x2={W - padR + 6} y2={padT + plotH} stroke={SLATE} strokeWidth={1.6} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 6} stroke={SLATE} strokeWidth={1.6} />

      {/* q = 1 állandó vonal */}
      <line x1={padL} y1={yOf(1)} x2={W - padR} y2={yOf(1)} stroke={MUTED} strokeWidth={1.4} strokeDasharray="5 4" />
      <text x={W - padR - 4} y={yOf(1) - 6} textAnchor="end" fontSize={11} fill={MUTED}>
        q = 1 (változatlan)
      </text>

      {/* Görbék */}
      <polyline points={growPts} fill="none" stroke={TEAL} strokeWidth={2.8} strokeLinecap="round" />
      <polyline points={decayPts} fill="none" stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={xOf(0)} cy={yOf(1)} r={4.5} fill={SLATE} />

      {/* Feliratok */}
      <text x={xOf(8.2)} y={yOf(Math.pow(1.15, 8.2)) - 12} textAnchor="end" fontSize={11.5} fontWeight={700} fill={TEAL}>
        Növekedés: q = 1,15 (+15%/év)
      </text>
      <text x={xOf(9.8)} y={yOf(Math.pow(0.85, 9.8)) - 10} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Csökkenés: q = 0,85 (−15%/év)
      </text>
      <text x={xOf(9.8)} y={yOf(0) - 4} textAnchor="end" fontSize={10.5} fontStyle="italic" fill={MUTED}>
        Soha nem éri el a 0-t!
      </text>
      <text x={W - padR} y={H - 4} textAnchor="end" fontSize={11} fontWeight={600} fill={SLATE}>
        Idő (n)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Felezési idő és duplázódási idő görbéje
// ─────────────────────────────────────────────────────────────

export function HalfLifeDoublingChart() {
  const W = 460;
  const H = 225;
  const padL = 48;
  const padR = 24;
  const padT = 26;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxT = 4; // felezési idők száma

  const xOf = (k: number) => padL + (k / maxT) * plotW;
  const yOf = (frac: number) => padT + plotH - frac * plotH;

  const pts = Array.from({ length: 61 }, (_, i) => {
    const k = (i / 60) * maxT;
    return `${xOf(k).toFixed(1)},${yOf(Math.pow(0.5, k)).toFixed(1)}`;
  }).join(' ');

  const marks = [
    { k: 0, frac: 1, yLabel: 'N₀', xLabel: '0' },
    { k: 1, frac: 0.5, yLabel: 'N₀/2', xLabel: 'T½' },
    { k: 2, frac: 0.25, yLabel: 'N₀/4', xLabel: '2·T½' },
    { k: 3, frac: 0.125, yLabel: 'N₀/8', xLabel: '3·T½' },
    { k: 4, frac: 0.0625, yLabel: '', xLabel: '4·T½' },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Radioaktív bomlás felezési idő görbéje" style={{ maxWidth: 460 }}>
      {/* Tengelyek */}
      <line x1={padL} y1={padT + plotH} x2={W - padR + 6} y2={padT + plotH} stroke={SLATE} strokeWidth={1.6} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 8} stroke={SLATE} strokeWidth={1.6} />

      {/* Segédvonalak és pontok */}
      {marks.map((m) => (
        <g key={m.k}>
          {m.k > 0 && (
            <>
              <line x1={xOf(m.k)} y1={yOf(m.frac)} x2={xOf(m.k)} y2={padT + plotH} stroke={GRID} strokeWidth={1.2} strokeDasharray="4 3" />
              <line x1={padL} y1={yOf(m.frac)} x2={xOf(m.k)} y2={yOf(m.frac)} stroke={GRID} strokeWidth={1.2} strokeDasharray="4 3" />
            </>
          )}
          <text x={xOf(m.k)} y={padT + plotH + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
            {m.xLabel}
          </text>
          {m.yLabel && (
            <text x={padL - 8} y={yOf(m.frac) + 4} textAnchor="end" fontSize={11} fontWeight={600} fill={MUTED}>
              {m.yLabel}
            </text>
          )}
        </g>
      ))}

      {/* Görbe */}
      <polyline points={pts} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      {marks.map((m) => (
        <circle key={m.k} cx={xOf(m.k)} cy={yOf(m.frac)} r={4.5} fill={m.k === 0 ? SLATE : PURPLE} />
      ))}

      {/* Képletdoboz */}
      <rect x={xOf(1.55)} y={padT + 4} width={220} height={54} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={xOf(1.55) + 12} y={padT + 24} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Feleződés: N(t) = N₀ · (1/2)
        <tspan dy={-5} fontSize={9.5}>t / T½</tspan>
      </text>
      <text x={xOf(1.55) + 12} y={padT + 45} fontSize={11.5} fontWeight={600} fill={INDIGO}>
        Duplázódás: N(t) = N₀ · 2
        <tspan dy={-5} fontSize={9.5}>t / T₂</tspan>
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Időtartam kiszámítása logaritmussal
// ─────────────────────────────────────────────────────────────

export function LogTimeSolveFigure({
  q = 1.08,
  targetRatio = 2,
  nExact = 9.01,
}: {
  q?: number;
  targetRatio?: number;
  nExact?: number;
}) {
  const W = 460;
  const H = 225;
  const padL = 52;
  const padR = 24;
  const padT = 24;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxN = Math.ceil(nExact * 1.35);
  const maxY = Math.max(targetRatio * 1.35, Math.pow(q, maxN));

  const xOf = (n: number) => padL + (n / maxN) * plotW;
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH;

  const pts = Array.from({ length: 51 }, (_, i) => {
    const t = (i / 50) * maxN;
    return `${xOf(t).toFixed(1)},${yOf(Math.pow(q, t)).toFixed(1)}`;
  }).join(' ');

  const qStr = String(q).replace('.', ',');
  const nStr = nExact.toFixed(2).replace('.', ',');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Az időtartam grafikus és logaritmusos meghatározása" style={{ maxWidth: 460 }}>
      <line x1={padL} y1={padT + plotH} x2={W - padR + 6} y2={padT + plotH} stroke={SLATE} strokeWidth={1.6} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 6} stroke={SLATE} strokeWidth={1.6} />

      {/* Célvonal */}
      <line x1={padL} y1={yOf(targetRatio)} x2={xOf(nExact)} y2={yOf(targetRatio)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <line x1={xOf(nExact)} y1={yOf(targetRatio)} x2={xOf(nExact)} y2={padT + plotH} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />

      <text x={padL - 8} y={yOf(1) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
        1
      </text>
      <text x={padL - 8} y={yOf(targetRatio) + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        {targetRatio}
      </text>
      <text x={xOf(nExact)} y={padT + plotH + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        n ≈ {nStr}
      </text>
      <text x={W - padR} y={padT + plotH + 32} textAnchor="end" fontSize={11} fill={SLATE}>
        Évek (n)
      </text>
      <text x={padL - 8} y={padT - 8} textAnchor="end" fontSize={11} fill={SLATE}>
        Tₙ / T₀
      </text>

      <polyline points={pts} fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={xOf(nExact)} cy={yOf(targetRatio)} r={5} fill={ROSE} />

      {/* Képletkártya */}
      <rect x={padL + 14} y={padT + 4} width={220} height={54} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={padL + 24} y={padT + 24} fontSize={11.5} fontWeight={700} fill={ROSE}>
        {qStr}ⁿ = {targetRatio}  ⇒  n = lg({targetRatio}) / lg({qStr})
      </text>
      <text x={padL + 24} y={padT + 44} fontSize={11} fontWeight={600} fill={SLATE}>
        Egész években felfelé kerekítve: {Math.ceil(nExact)} év
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Éven belüli tőkésítés (effektív éves kamatláb)
// ─────────────────────────────────────────────────────────────

export function SubAnnualCompoundingChart() {
  const W = 460;
  const H = 215;
  const items = [
    { label: 'Éves (m = 1)', eff: 12.0, color: INDIGO, desc: '1,12¹ − 1' },
    { label: 'Féléves (m = 2)', eff: 12.36, color: PURPLE, desc: '1,06² − 1' },
    { label: 'Negyedéves (m = 4)', eff: 12.55, color: TEAL, desc: '1,03⁴ − 1' },
    { label: 'Havi (m = 12)', eff: 12.68, color: AMBER, desc: '1,01¹² − 1' },
  ];

  const padL = 132;
  const padR = 76;
  const startY = 44;
  const rowH = 38;
  const barMaxW = W - padL - padR;

  // Skála: 11,5% .. 12,8% hogy a különbség jól látsszon
  const minVal = 11.5;
  const maxVal = 12.8;
  const wOf = (v: number) => ((v - minVal) / (maxVal - minVal)) * barMaxW;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Névleges 12 százalékos kamat effektív éves kamatlába különböző tőkésítési gyakoriságokkal" style={{ maxWidth: 460 }}>
      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Névleges évi 12% kamat → effektív éves kamatláb (m tőkésítés/év)
      </text>

      {items.map((it, i) => {
        const y = startY + i * rowH;
        const bw = wOf(it.eff);
        return (
          <g key={it.label}>
            <text x={padL - 10} y={y + 18} textAnchor="end" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {it.label}
            </text>
            <rect x={padL} y={y + 4} width={bw} height={22} rx={5} fill={it.color} opacity={0.88} />
            <text x={padL + 8} y={y + 19} fontSize={10.5} fontWeight={600} fill="#ffffff">
              {it.desc}
            </text>
            <text x={padL + bw + 8} y={y + 19} fontSize={12} fontWeight={700} fill={it.color}>
              {it.eff.toFixed(2).replace('.', ',')}%
            </text>
          </g>
        );
      })}

      <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fill={MUTED}>
        Gyakoribb tőkésítés ⇒ magasabb effektív kamat (a kamat hamarabb kamatozik tovább).
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Két exponenciális folyamat találkozása (metszéspont)
// ─────────────────────────────────────────────────────────────

export function TwoProcessesIntersection({
  a0 = 100,
  qa = 1.12,
  b0 = 150,
  qb = 1.05,
  labelA = 'A: 100 · 1,12ⁿ',
  labelB = 'B: 150 · 1,05ⁿ',
  unit = 'ezer Ft',
}: {
  a0?: number;
  qa?: number;
  b0?: number;
  qb?: number;
  labelA?: string;
  labelB?: string;
  unit?: string;
}) {
  const W = 460;
  const H = 240;
  const padL = 54;
  const padR = 24;
  const padT = 24;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const tStar = Math.log(b0 / a0) / Math.log(qa / qb);
  const yStar = a0 * Math.pow(qa, tStar);
  const maxN = Math.ceil(tStar * 1.6);
  const maxY = Math.max(a0 * Math.pow(qa, maxN), b0 * Math.pow(qb, maxN)) * 1.08;

  const xOf = (n: number) => padL + (n / maxN) * plotW;
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH;

  const ptsA = Array.from({ length: 51 }, (_, i) => {
    const t = (i / 50) * maxN;
    return `${xOf(t).toFixed(1)},${yOf(a0 * Math.pow(qa, t)).toFixed(1)}`;
  }).join(' ');

  const ptsB = Array.from({ length: 51 }, (_, i) => {
    const t = (i / 50) * maxN;
    return `${xOf(t).toFixed(1)},${yOf(b0 * Math.pow(qb, t)).toFixed(1)}`;
  }).join(' ');

  const tStarStr = tStar.toFixed(2).replace('.', ',');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Két exponenciális folyamat metszéspontja" style={{ maxWidth: 460 }}>
      <line x1={padL} y1={padT + plotH} x2={W - padR + 6} y2={padT + plotH} stroke={SLATE} strokeWidth={1.6} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 6} stroke={SLATE} strokeWidth={1.6} />

      {/* Metszéspont segédvonalak */}
      <line x1={xOf(tStar)} y1={yOf(yStar)} x2={xOf(tStar)} y2={padT + plotH} stroke={ROSE} strokeWidth={1.7} strokeDasharray="4 3" />
      <line x1={padL} y1={yOf(yStar)} x2={xOf(tStar)} y2={yOf(yStar)} stroke={ROSE} strokeWidth={1.7} strokeDasharray="4 3" />

      <polyline points={ptsB} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={ptsA} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />

      <circle cx={xOf(0)} cy={yOf(a0)} r={4} fill={PURPLE} />
      <circle cx={xOf(0)} cy={yOf(b0)} r={4} fill={TEAL} />
      <circle cx={xOf(tStar)} cy={yOf(yStar)} r={5.5} fill={ROSE} />

      <text x={padL - 8} y={yOf(a0) + 4} textAnchor="end" fontSize={10.5} fill={PURPLE} fontWeight={600}>
        {a0}
      </text>
      <text x={padL - 8} y={yOf(b0) + 4} textAnchor="end" fontSize={10.5} fill={TEAL} fontWeight={600}>
        {b0}
      </text>
      <text x={padL - 8} y={yOf(yStar) + 4} textAnchor="end" fontSize={10.5} fill={ROSE} fontWeight={700}>
        {Math.round(yStar)}
      </text>
      <text x={xOf(tStar)} y={padT + plotH + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        n* ≈ {tStarStr}
      </text>
      <text x={W - padR} y={padT + plotH + 32} textAnchor="end" fontSize={11} fill={SLATE}>
        Idő (év)
      </text>
      <text x={padL - 8} y={padT - 8} textAnchor="end" fontSize={10.5} fill={SLATE}>
        {unit}
      </text>

      {/* Jelmagyarázat */}
      <rect x={padL + 10} y={padT + 2} width={160} height={44} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <line x1={padL + 18} y1={padT + 17} x2={padL + 38} y2={padT + 17} stroke={PURPLE} strokeWidth={2.8} />
      <text x={padL + 44} y={padT + 21} fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
        {labelA}
      </text>
      <line x1={padL + 18} y1={padT + 35} x2={padL + 38} y2={padT + 35} stroke={TEAL} strokeWidth={2.6} />
      <text x={padL + 44} y={padT + 39} fontSize={11} fontWeight={600} fill={DARK_TEAL}>
        {labelB}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Kamatadó és infláció hatása a végső tőkére
// ─────────────────────────────────────────────────────────────

export function TaxInflationWaterfall() {
  const W = 460;
  const H = 225;
  const cols = [
    { label: 'Kezdő tőke', val: '1 000 000 Ft', h: 100, fill: '#e2e8f0', stroke: SLATE, text: SLATE },
    { label: 'Bruttó (8%)', val: '1 080 000 Ft', h: 132, fill: LILAC, stroke: PURPLE, text: DARK_PURPLE },
    { label: 'Nettó (−15% adó)', val: '1 068 000 Ft', h: 123, fill: TEAL_BG, stroke: TEAL, text: DARK_TEAL },
    { label: 'Reál (5% infl.)', val: '1 017 143 Ft', h: 106, fill: AMBER_BG, stroke: AMBER, text: '#92400e' },
  ];

  const baseY = 178;
  const colW = 86;
  const gap = 22;
  const startX = (W - (cols.length * colW + (cols.length - 1) * gap)) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kamatadó és infláció hatása egy 1 millió forintos betét 1 éves hozamára" style={{ maxWidth: 460 }}>
      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        1 millió Ft betét 1 év múlva: bruttó 8% kamat, 15% kamatadó, 5% infláció
      </text>

      <line x1={24} y1={baseY} x2={W - 24} y2={baseY} stroke={SLATE} strokeWidth={1.5} />

      {cols.map((c, i) => {
        const x = startX + i * (colW + gap);
        const y = baseY - c.h;
        return (
          <g key={c.label}>
            <rect x={x} y={y} width={colW} height={c.h} rx={6} fill={c.fill} stroke={c.stroke} strokeWidth={1.7} />
            <text x={x + colW / 2} y={y - 7} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={c.text}>
              {c.val}
            </text>
            <text x={x + colW / 2} y={baseY + 16} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
              {c.label}
            </text>
          </g>
        );
      })}

      <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={AMBER}>
        Reálkamatláb: (1 + 0,068) / 1,05 − 1 ≈ +1,71% (nem 6,8% − 5% = 1,8%!)
      </text>
    </svg>
  );
}
