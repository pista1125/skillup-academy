/** 9.2 Számtani sorozat – altéma-specifikus ábrák (a felvételi ábráinak színeivel és stílusával). */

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

/** Vízszintes kapcsos zárójel x1-től x2-ig; dir = 1: lefelé nyílik, dir = -1: felfelé. */
function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = 10 * dir;
  const m = (x1 + x2) / 2;
  const r = Math.min(6, (x2 - x1) / 4);
  return `M ${x1} ${y} q 0 ${h / 2} ${r} ${h / 2} L ${m - r} ${y + h / 2} q ${r} 0 ${r} ${h / 2} q 0 ${-h / 2} ${r} ${-h / 2} L ${x2 - r} ${y + h / 2} q ${r} 0 ${r} ${-h / 2}`;
}

/** Számformázás magyarul: tizedesvessző, a mínusz jel valódi mínusz. */
function fmt(v: number) {
  const r = Math.round(v * 100) / 100;
  return String(r).replace('.', ',').replace('-', '−');
}

/** Kis ív-nyíl (x1 → x2) a vonal fölött, a hegy a végponton. */
function jumpArc(x1: number, x2: number, y: number, h: number, color: string) {
  const mx = (x1 + x2) / 2;
  const dir = x2 >= x1 ? 1 : -1;
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${mx} ${y - h} ${x2} ${y}`} fill="none" stroke={color} strokeWidth={1.8} />
      <path d={`M ${x2} ${y} l ${-7 * dir} -6 l ${2 * dir} 8 z`} fill={color} />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// „Kerítésoszlop”: n tag között n − 1 lépés
// ─────────────────────────────────────────────────────────────

/**
 * Tagok sora (dobozok), két szomszéd között egy-egy „+d” ugrás, alatta kapcsos zárójel a lépések számával.
 * A „…” címkéjű elem doboz nélküli kihagyás (az ugrások ott is látszanak).
 */
export function FencePost({
  labels = ['a₁', 'a₂', 'a₃', 'a₄', 'a₅'],
  gapLabel = '+d',
  braceLabel = '4 lépés: 4d',
  highlightLast = true,
  maxWidth = 460,
}: {
  labels?: string[];
  gapLabel?: string;
  braceLabel?: string;
  highlightLast?: boolean;
  maxWidth?: number;
}) {
  const n = labels.length;
  const bw = 50;
  const gap = 30;
  const x0 = 14;
  const width = x0 * 2 + n * bw + (n - 1) * gap;
  const by = 46;
  const bh = 34;
  const xOf = (i: number) => x0 + i * (bw + gap);
  return (
    <svg viewBox={`0 0 ${width} 132`} role="img" aria-label="Kerítésoszlop: n tag között n − 1 lépés" style={{ maxWidth }}>
      {labels.map((lab, i) => {
        const x = xOf(i);
        const isDots = lab === '…';
        const strong = highlightLast && (i === 0 || i === n - 1);
        return (
          <g key={i}>
            {!isDots && (
              <rect x={x} y={by} width={bw} height={bh} rx={6} fill={strong ? LILAC : INDIGO_BG} stroke={strong ? PURPLE : INDIGO} strokeWidth={1.6} />
            )}
            <text x={x + bw / 2} y={by + 23} textAnchor="middle" fontSize={isDots ? 20 : 16} fontWeight={700} fill={strong ? DARK_PURPLE : DARK_INDIGO}>
              {lab}
            </text>
          </g>
        );
      })}
      {Array.from({ length: n - 1 }, (_, i) => {
        const x1 = xOf(i) + bw / 2 + 6;
        const x2 = xOf(i + 1) + bw / 2 - 6;
        return (
          <g key={i}>
            {jumpArc(x1, x2, by - 3, 30, ROSE)}
            <text x={(x1 + x2) / 2} y={by - 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
              {gapLabel}
            </text>
          </g>
        );
      })}
      <path d={hBrace(xOf(0) + bw / 2, xOf(n - 1) + bw / 2, by + bh + 8, 1)} fill="none" stroke={PURPLE} strokeWidth={1.6} />
      <text x={(xOf(0) + xOf(n - 1) + bw) / 2} y={by + bh + 38} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        {braceLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Számegyenes ugrásokkal (tagok, lépések)
// ─────────────────────────────────────────────────────────────

export interface JumpTerm {
  value: number;
  /** Felirat a pont fölött (pl. „a₃ = 11”, „?”). */
  label: string;
  tone?: 'main' | 'unknown' | 'muted';
}

/**
 * Számegyenes `from`-tól `to`-ig, `tick` lépésközű beosztással. A `terms` pontjai fölé felirat kerül,
 * a `jumps` ívei a vonal fölött, pontból pontba futnak; a nyílhegy az ív végén, az ív irányában áll.
 * Az ismeretlen (`unknown`) tag alatt nincs számcímke, hogy az ábra ne árulja el a választ.
 */
export function JumpLine({
  from,
  to,
  tick,
  terms,
  jumps = [],
  tickLabelEvery = 1,
  maxWidth = 460,
}: {
  from: number;
  to: number;
  tick: number;
  terms: JumpTerm[];
  jumps?: { from: number; to: number; label: string }[];
  tickLabelEvery?: number;
  maxWidth?: number;
}) {
  const width = 460;
  const height = 156;
  const pad = 26;
  const W = width - 2 * pad;
  const y = 108;
  const x = (v: number) => pad + ((v - from) / (to - from)) * W;
  const nTicks = Math.round((to - from) / tick);
  const toneColor = (t: JumpTerm['tone']) => (t === 'unknown' ? ROSE : t === 'muted' ? MUTED : PURPLE);
  const hidden = terms.filter((t) => t.tone === 'unknown').map((t) => t.value);
  const base = y - 9; // az ívek a pont fölött indulnak és érkeznek
  const arcH = (j: { from: number; to: number }) => Math.min(84, 0.32 * Math.abs(x(j.to) - x(j.from)) + 22);
  // a vázlat teteje az ívek magasságához igazodik (ne maradjon üres sáv)
  const top = Math.min(y - 30, ...jumps.map((j) => base - arcH(j) / 2 - 24));
  return (
    <svg viewBox={`0 ${top} ${width} ${height - top}`} role="img" aria-label="Számegyenes a sorozat tagjaival" style={{ maxWidth }}>
      <line x1={pad - 12} x2={pad + W + 12} y1={y} y2={y} stroke={SLATE} strokeWidth={2} />
      <path d={`M ${pad + W + 18} ${y} l -9 -5 l 0 10 z`} fill={SLATE} />
      {Array.from({ length: nTicks + 1 }, (_, i) => {
        const v = from + i * tick;
        const labeled = i % tickLabelEvery === 0 && !hidden.some((h) => Math.abs(h - v) < 1e-9);
        return (
          <g key={i}>
            <line x1={x(v)} x2={x(v)} y1={y - 5} y2={y + 5} stroke={SLATE} strokeWidth={1.3} />
            {labeled && (
              <text x={x(v)} y={y + 20} textAnchor="middle" fontSize={11} fill={MUTED}>
                {fmt(v)}
              </text>
            )}
          </g>
        );
      })}
      {jumps.map((j, i) => {
        const x1 = x(j.from);
        const x2 = x(j.to);
        const h = arcH(j); // a kontrollpont magassága; az ív csúcsa ennek a fele
        const mx = (x1 + x2) / 2;
        const cy = base - h;
        // az ív érintője a végpontban: (x2 − mx, base − cy)
        const tx = x2 - mx;
        const ty = base - cy;
        const len = Math.hypot(tx, ty);
        const ux = tx / len;
        const uy = ty / len;
        const L = 9;
        const w = 4.5;
        const bx = x2 - ux * L;
        const by = base - uy * L;
        const head = `M ${x2} ${base} L ${bx - uy * w} ${by + ux * w} L ${bx + uy * w} ${by - ux * w} Z`;
        return (
          <g key={i}>
            <path d={`M ${x1} ${base} Q ${mx} ${cy} ${bx} ${by}`} fill="none" stroke={INDIGO} strokeWidth={1.7} strokeLinecap="round" />
            <path d={head} fill={INDIGO} />
            <text x={mx} y={base - h / 2 - 9} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
              {j.label}
            </text>
          </g>
        );
      })}
      {terms.map((t, i) => (
        <g key={i}>
          <circle cx={x(t.value)} cy={y} r={5.5} fill={toneColor(t.tone)} stroke="#fff" strokeWidth={1.5} />
          {t.label && (
            <text x={x(t.value)} y={y + 38} textAnchor="middle" fontSize={13} fontWeight={700} fill={toneColor(t.tone)}>
              {t.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Koordináta-rendszer: a sorozat pontjai (n; aₙ), illetve (n; Sₙ)
// ─────────────────────────────────────────────────────────────

interface PlotFrame {
  count: number;
  yMin: number;
  yMax: number;
  yTick: number;
  width: number;
  height: number;
}

function frame({ count, yMin, yMax, width, height }: PlotFrame) {
  const left = 40;
  const right = 18;
  const top = 16;
  const bottom = 30;
  const X = (n: number) => left + (n / (count + 0.6)) * (width - left - right);
  const Y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * (height - top - bottom);
  return { X, Y, left, right, top, bottom };
}

function Axes({ f, p, xLabel, yLabel }: { f: ReturnType<typeof frame>; p: PlotFrame; xLabel: string; yLabel: string }) {
  const { X, Y } = f;
  const y0 = Y(Math.max(p.yMin, Math.min(p.yMax, 0)));
  const ticks: number[] = [];
  for (let v = Math.ceil(p.yMin / p.yTick) * p.yTick; v <= p.yMax + 1e-9; v += p.yTick) ticks.push(v);
  return (
    <g>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={X(0)} x2={X(p.count + 0.5)} y1={Y(v)} y2={Y(v)} stroke={GRID} strokeWidth={1} />
          <text x={X(0) - 6} y={Y(v) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
            {fmt(v)}
          </text>
        </g>
      ))}
      {Array.from({ length: p.count }, (_, i) => (
        <g key={i}>
          <line x1={X(i + 1)} x2={X(i + 1)} y1={y0 - 4} y2={y0 + 4} stroke={SLATE} strokeWidth={1.2} />
          <text x={X(i + 1)} y={p.height - 12} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {i + 1}
          </text>
        </g>
      ))}
      <line x1={X(0)} x2={X(p.count + 0.55)} y1={y0} y2={y0} stroke={SLATE} strokeWidth={1.6} />
      <path d={`M ${X(p.count + 0.6)} ${y0} l -8 -4.5 l 0 9 z`} fill={SLATE} />
      <line x1={X(0)} x2={X(0)} y1={Y(p.yMax) - 4} y2={Y(p.yMin)} stroke={SLATE} strokeWidth={1.6} />
      <path d={`M ${X(0)} ${Y(p.yMax) - 10} l -4.5 8 l 9 0 z`} fill={SLATE} />
      <text x={X(p.count + 0.6)} y={y0 - 8} textAnchor="end" fontSize={12} fontStyle="italic" fill={SLATE}>
        {xLabel}
      </text>
      <text x={X(0) + 8} y={Y(p.yMax) + 4} fontSize={12} fontStyle="italic" fill={SLATE}>
        {yLabel}
      </text>
    </g>
  );
}

/**
 * A számtani sorozat grafikonja: az (n; aₙ) pontok egy egyenesen vannak (szaggatott segédvonal), de NEM kötjük össze őket.
 * `stepAt`: a k-adik és (k+1)-edik pont közé „lépcső” rajzolódik (1 jobbra, d fel/le).
 * `hideValues`: a pontok fölött nincs számérték.
 */
export function SequencePlot({
  a1,
  d,
  count = 6,
  yMin,
  yMax,
  yTick,
  showLine = true,
  stepAt,
  hideValues = false,
  maxWidth = 440,
}: {
  a1: number;
  d: number;
  count?: number;
  yMin: number;
  yMax: number;
  yTick: number;
  showLine?: boolean;
  stepAt?: number;
  hideValues?: boolean;
  maxWidth?: number;
}) {
  const p: PlotFrame = { count, yMin, yMax, yTick, width: 440, height: 250 };
  const f = frame(p);
  const { X, Y } = f;
  const a = (n: number) => a1 + (n - 1) * d;
  return (
    <svg viewBox={`0 0 ${p.width} ${p.height}`} role="img" aria-label="A számtani sorozat pontjai egy egyenesen" style={{ maxWidth }}>
      <Axes f={f} p={p} xLabel="n" yLabel="aₙ" />
      {showLine && (
        <line x1={X(0.4)} x2={X(count + 0.4)} y1={Y(a(0.4))} y2={Y(a(count + 0.4))} stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" />
      )}
      {stepAt !== undefined && (
        <g>
          <line x1={X(stepAt)} x2={X(stepAt + 1)} y1={Y(a(stepAt))} y2={Y(a(stepAt))} stroke={INDIGO} strokeWidth={2} />
          <line x1={X(stepAt + 1)} x2={X(stepAt + 1)} y1={Y(a(stepAt))} y2={Y(a(stepAt + 1))} stroke={ROSE} strokeWidth={2.2} />
          <text x={(X(stepAt) + X(stepAt + 1)) / 2} y={Y(a(stepAt)) + (d >= 0 ? 15 : -7)} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
            1
          </text>
          <text x={X(stepAt + 1) + 6} y={(Y(a(stepAt)) + Y(a(stepAt + 1))) / 2 + 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
            {`d = ${fmt(d)}`}
          </text>
        </g>
      )}
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        return (
          <g key={n}>
            <circle cx={X(n)} cy={Y(a(n))} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
            {!hideValues && (
              <text x={X(n) - 7} y={Y(a(n)) - 9} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
                {fmt(a(n))}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Az összegek (n; Sₙ) pontjai csökkenő számtani sorozatnál: egy lefelé nyíló parabolán vannak (szaggatott),
 * a legnagyobb összeg kiemelve (`best`). A parabola csúcsa nem feltétlenül egész n-nél van.
 */
export function SumPlot({
  a1,
  d,
  count,
  yMin,
  yMax,
  yTick,
  best,
  showVertex = true,
  maxWidth = 460,
}: {
  a1: number;
  d: number;
  count: number;
  yMin: number;
  yMax: number;
  yTick: number;
  best?: number;
  showVertex?: boolean;
  maxWidth?: number;
}) {
  const p: PlotFrame = { count, yMin, yMax, yTick, width: 460, height: 260 };
  const f = frame(p);
  const { X, Y } = f;
  const S = (n: number) => (d / 2) * n * n + (a1 - d / 2) * n;
  const nv = (d / 2 - a1) / d;
  const path = Array.from({ length: 121 }, (_, i) => {
    const n = 0.3 + (i / 120) * (count + 0.2 - 0.3);
    const v = Math.max(yMin, Math.min(yMax, S(n)));
    return `${i === 0 ? 'M' : 'L'} ${X(n).toFixed(1)} ${Y(v).toFixed(1)}`;
  }).join(' ');
  return (
    <svg viewBox={`0 0 ${p.width} ${p.height}`} role="img" aria-label="Az összegek pontjai egy parabolán" style={{ maxWidth }}>
      <Axes f={f} p={p} xLabel="n" yLabel="Sₙ" />
      <path d={path} fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" />
      {showVertex && (
        <g>
          <line x1={X(nv)} x2={X(nv)} y1={Y(S(nv)) - 6} y2={Y(Math.max(yMin, 0))} stroke={INDIGO} strokeWidth={1.2} strokeDasharray="3 3" />
          <text x={X(nv) + 5} y={Y(Math.max(yMin, 0)) - 6} fontSize={11} fill={INDIGO}>
            {`csúcs: n ${Math.abs(Math.round(nv * 100) / 100 - nv) < 1e-9 ? "=" : "≈"} ${fmt(nv)}`}
          </text>
        </g>
      )}
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        const v = S(n);
        if (v < yMin || v > yMax) return null;
        const isBest = best === n;
        return (
          <g key={n}>
            <circle cx={X(n)} cy={Y(v)} r={isBest ? 6.5 : 4} fill={isBest ? ROSE : PURPLE} stroke="#fff" strokeWidth={1.4} />
            {isBest && (
              <text x={X(n)} y={Y(v) - 12} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
                {`S${toSub(n)} = ${fmt(v)}`}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Szám alsó indexbe (Unicode). */
function toSub(n: number) {
  const sub = '₀₁₂₃₄₅₆₇₈₉';
  return String(n)
    .split('')
    .map((c) => sub[Number(c)] ?? c)
    .join('');
}

// ─────────────────────────────────────────────────────────────
// Gauss-párosítás: az összeg kétszer felírva, oszloponként azonos összegek
// ─────────────────────────────────────────────────────────────

/**
 * Két sor: felül a tagok (`top`), alul ugyanezek fordított sorrendben; minden oszlop összege `sumLabel`.
 * A „…” elem doboz nélküli kihagyás.
 */
export function GaussPairing({
  top = ['1', '2', '3', '…', '98', '99', '100'],
  sumLabel = '101',
  rowLabels = ['S =', 'S ='],
  maxWidth = 470,
}: {
  top?: string[];
  sumLabel?: string;
  rowLabels?: [string, string];
  maxWidth?: number;
}) {
  const bottom = [...top].reverse();
  const n = top.length;
  const lw = 44;
  const bw = 46;
  const gap = 12;
  const x0 = 10 + lw;
  const width = x0 + n * bw + (n - 1) * gap + 12;
  const y1 = 14;
  const y2 = 60;
  const bh = 32;
  const xOf = (i: number) => x0 + i * (bw + gap);
  const cell = (lab: string, x: number, y: number, tone: 'a' | 'b') => {
    const isDots = lab === '…';
    return (
      <g>
        {!isDots && (
          <rect x={x} y={y} width={bw} height={bh} rx={6} fill={tone === 'a' ? INDIGO_BG : LILAC} stroke={tone === 'a' ? INDIGO : PURPLE} strokeWidth={1.5} />
        )}
        <text x={x + bw / 2} y={y + 21} textAnchor="middle" fontSize={isDots ? 18 : 14} fontWeight={700} fill={tone === 'a' ? DARK_INDIGO : DARK_PURPLE}>
          {lab}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 ${width} 150`} role="img" aria-label="Gauss-párosítás" style={{ maxWidth }}>
      <text x={x0 - 8} y={y1 + 21} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        {rowLabels[0]}
      </text>
      <text x={x0 - 8} y={y2 + 21} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        {rowLabels[1]}
      </text>
      {top.map((lab, i) => (
        <g key={i}>
          {cell(lab, xOf(i), y1, 'a')}
          {cell(bottom[i], xOf(i), y2, 'b')}
          {i < n - 1 && top[i] !== '…' && top[i + 1] !== '…' && (
            <text x={xOf(i) + bw + gap / 2} y={y1 + 21} textAnchor="middle" fontSize={13} fill={MUTED}>
              +
            </text>
          )}
          {lab !== '…' && (
            <g>
              <line x1={xOf(i) + bw / 2} x2={xOf(i) + bw / 2} y1={y2 + bh + 4} y2={y2 + bh + 20} stroke={ROSE} strokeWidth={1.5} />
              <text x={xOf(i) + bw / 2} y={y2 + bh + 36} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
                {sumLabel}
              </text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Oszlopok és elforgatott másolatuk: téglalap = 2·Sₙ
// ─────────────────────────────────────────────────────────────

/**
 * A tagokat oszlopokként rajzolja (`values`, pozitív számok); `showCopy` esetén fölé a 180°-kal elforgatott másolat
 * kerül (más színnel), és a kettő együtt egy n × (a₁ + aₙ) téglalapot tölt ki.
 */
export function SumBars({ values, showCopy = true, maxWidth = 420 }: { values: number[]; showCopy?: boolean; maxWidth?: number }) {
  const n = values.length;
  const total = values[0] + values[n - 1];
  const width = 420;
  const height = 250;
  const left = 46;
  const right = 120;
  const top = 18;
  const bottom = 34;
  const bw = (width - left - right) / n;
  const unit = (height - top - bottom) / total;
  const base = height - bottom;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Az összeg kétszerese téglalapként" style={{ maxWidth }}>
      {values.map((v, i) => {
        const x = left + i * bw;
        const copy = values[n - 1 - i];
        return (
          <g key={i}>
            <rect x={x + 1} y={base - v * unit} width={bw - 2} height={v * unit} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
            <text x={x + bw / 2} y={base - v * unit / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
              {fmt(v)}
            </text>
            {showCopy && (
              <g>
                <rect x={x + 1} y={base - total * unit} width={bw - 2} height={copy * unit} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
                <text x={x + bw / 2} y={base - total * unit + (copy * unit) / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
                  {fmt(copy)}
                </text>
              </g>
            )}
            <text x={x + bw / 2} y={base + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {`a${toSub(i + 1)}`}
            </text>
          </g>
        );
      })}
      <line x1={left - 4} x2={left + n * bw + 4} y1={base} y2={base} stroke={SLATE} strokeWidth={1.6} />
      {showCopy && (
        <g>
          <rect x={left} y={base - total * unit} width={n * bw} height={total * unit} fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
          <text x={left + n * bw + 10} y={base - (total * unit) / 2 - 8} fontSize={12} fontWeight={700} fill={ROSE}>
            {`magasság: ${fmt(total)}`}
          </text>
          <text x={left + n * bw + 10} y={base - (total * unit) / 2 + 10} fontSize={11} fill={ROSE}>
            {`= a₁ + a${toSub(n)}`}
          </text>
          <text x={left + (n * bw) / 2} y={base + 30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
            {`szélesség: ${n} oszlop`}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Nézőtér: soronként egyenletesen növő székszám
// ─────────────────────────────────────────────────────────────

/**
 * Trapéz alakú nézőtér: alul (elöl) az 1. sor, felfelé egyre hosszabb sorok. `rows`: a jobb oldalon megjelenő
 * feliratok elölről hátrafelé (pl. „1. sor: 18 hely”, „…”, „24. sor: ?”). A „…” sor halványan, rövidítve jelenik meg.
 */
export function SeatRows({ rows, maxWidth = 440 }: { rows: string[]; maxWidth?: number }) {
  const n = rows.length;
  const width = 440;
  const rh = 22;
  const top = 12;
  const stageH = 26;
  const height = top + n * (rh + 6) + stageH + 16;
  const cx = 140;
  const wFront = 130;
  const wBack = 240;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Nézőtér sorai" style={{ maxWidth }}>
      {rows.map((lab, i) => {
        // i = 0: első sor (legalul)
        const y = top + (n - 1 - i) * (rh + 6);
        const w = wFront + ((wBack - wFront) * i) / Math.max(1, n - 1);
        const isDots = lab === '…';
        const unknown = lab.includes('?');
        return (
          <g key={i}>
            {isDots ? (
              <text x={cx} y={y + 16} textAnchor="middle" fontSize={18} fontWeight={700} fill={MUTED}>
                ⋮
              </text>
            ) : (
              <g>
                <rect x={cx - w / 2} y={y} width={w} height={rh} rx={5} fill={unknown ? '#ffe4e6' : INDIGO_BG} stroke={unknown ? ROSE : INDIGO} strokeWidth={1.4} />
                {Array.from({ length: Math.floor(w / 14) }, (_, k) => (
                  <circle key={k} cx={cx - w / 2 + 7 + k * 14} cy={y + rh / 2} r={3.4} fill={unknown ? ROSE : INDIGO} opacity={0.55} />
                ))}
              </g>
            )}
            {!isDots && (
              <text x={cx + wBack / 2 + 16} y={y + 16} fontSize={13} fontWeight={700} fill={unknown ? ROSE : DARK_INDIGO}>
                {lab}
              </text>
            )}
          </g>
        );
      })}
      <rect x={cx - 90} y={height - stageH - 6} width={180} height={stageH} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={cx} y={height - 14} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        színpad
      </text>
    </svg>
  );
}
