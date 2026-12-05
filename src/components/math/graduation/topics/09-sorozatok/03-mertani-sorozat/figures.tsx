/** 9.3 Mértani sorozat – altéma-specifikus ábrák (a 9.2 ábráinak színeivel és stílusával). */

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
const TEAL = '#0d9488';

/** Számformázás magyarul: tizedesvessző, valódi mínuszjel, ezres tagolás (szűk szóköz). */
function fmt(v: number, digits = 2) {
  const p = 10 ** digits;
  const r = Math.round(v * p) / p;
  const [int, dec] = String(Math.abs(r)).split('.');
  const grouped = int.length > 4 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : int;
  return (r < 0 ? '−' : '') + grouped + (dec ? `,${dec}` : '');
}

/** Vízszintes kapcsos zárójel x1-től x2-ig, lefelé nyílik. */
function hBrace(x1: number, x2: number, y: number) {
  const h = 10;
  const m = (x1 + x2) / 2;
  const r = Math.min(6, (x2 - x1) / 4);
  return `M ${x1} ${y} q 0 ${h / 2} ${r} ${h / 2} L ${m - r} ${y + h / 2} q ${r} 0 ${r} ${h / 2} q 0 ${-h / 2} ${r} ${-h / 2} L ${x2 - r} ${y + h / 2} q ${r} 0 ${r} ${-h / 2}`;
}

/** Ív-nyíl (x1 → x2) a vonal fölött; a nyílhegy az ív érintőjének irányában áll. */
function arcArrow(x1: number, x2: number, y: number, h: number, color: string) {
  const mx = (x1 + x2) / 2;
  const cy = y - h;
  const tx = x2 - mx;
  const ty = y - cy;
  const len = Math.hypot(tx, ty);
  const ux = tx / len;
  const uy = ty / len;
  const L = 8;
  const w = 4;
  const bx = x2 - ux * L;
  const by = y - uy * L;
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${mx} ${cy} ${bx} ${by}`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <path d={`M ${x2} ${y} L ${bx - uy * w} ${by + ux * w} L ${bx + uy * w} ${by - ux * w} Z`} fill={color} />
    </g>
  );
}

/** Másodfokú Bézier-ív (x1;y1) → (x2;y2) a (cx;cy) kontrollponttal, a végén érintőirányú nyílheggyel. */
function bezArrow(x1: number, y1: number, cx: number, cy: number, x2: number, y2: number, color: string) {
  const tx = x2 - cx;
  const ty = y2 - cy;
  const len = Math.hypot(tx, ty);
  const ux = tx / len;
  const uy = ty / len;
  const L = 8;
  const w = 4;
  const bx = x2 - ux * L;
  const by = y2 - uy * L;
  return (
    <g>
      <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${bx} ${by}`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
      <path d={`M ${x2} ${y2} L ${bx - uy * w} ${by + ux * w} L ${bx + uy * w} ${by - ux * w} Z`} fill={color} />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// Szorzólánc: a tagok dobozokban, közöttük „·q” ugrások
// ─────────────────────────────────────────────────────────────

export interface ChainItem {
  /** A doboz tartalma (érték vagy „?”); „…” esetén doboz nélküli kihagyás. */
  value: string;
  /** A doboz alatti név (pl. „a₁”). */
  name?: string;
  tone?: 'main' | 'unknown' | 'muted';
}

/**
 * Mértani sorozat tagjai dobozokban, két szomszéd között egy-egy szorzó-ugrás (`gapLabel` vagy `gapLabels[i]`).
 * `braceLabel`: az első és az utolsó doboz alá kapcsos zárójel a lépések számával.
 * Az ismeretlen (`unknown`) doboz „?”-et mutat, az ábra nem árulja el az értékét.
 */
export function RatioChain({
  items,
  gapLabel = '·q',
  gapLabels,
  braceLabel,
  maxWidth = 460,
}: {
  items: ChainItem[];
  gapLabel?: string;
  gapLabels?: string[];
  braceLabel?: string;
  maxWidth?: number;
}) {
  const n = items.length;
  const bw = Math.max(46, ...items.map((it) => 14 + it.value.length * 8.5));
  const gap = 28;
  const x0 = 12;
  const width = x0 * 2 + n * bw + (n - 1) * gap;
  const by = 46;
  const bh = 34;
  const hasNames = items.some((it) => it.name);
  const nameY = by + bh + 18;
  const braceY = hasNames ? nameY + 8 : by + bh + 8;
  const height = braceLabel ? braceY + 40 : hasNames ? nameY + 10 : by + bh + 12;
  const xOf = (i: number) => x0 + i * (bw + gap);
  const fillOf = (t: ChainItem['tone']) => (t === 'unknown' ? ROSE_BG : t === 'muted' ? '#f1f5f9' : LILAC);
  const strokeOf = (t: ChainItem['tone']) => (t === 'unknown' ? ROSE : t === 'muted' ? MUTED : PURPLE);
  const textOf = (t: ChainItem['tone']) => (t === 'unknown' ? ROSE : t === 'muted' ? MUTED : DARK_PURPLE);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Mértani sorozat tagjai szorzó-ugrásokkal" style={{ maxWidth }}>
      {items.map((it, i) => {
        const x = xOf(i);
        const isDots = it.value === '…';
        return (
          <g key={i}>
            {!isDots && <rect x={x} y={by} width={bw} height={bh} rx={6} fill={fillOf(it.tone)} stroke={strokeOf(it.tone)} strokeWidth={1.6} />}
            <text x={x + bw / 2} y={by + 23} textAnchor="middle" fontSize={isDots ? 20 : 15} fontWeight={700} fill={textOf(it.tone)}>
              {it.value}
            </text>
            {it.name && (
              <text x={x + bw / 2} y={nameY} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={MUTED}>
                {it.name}
              </text>
            )}
          </g>
        );
      })}
      {Array.from({ length: n - 1 }, (_, i) => {
        const x1 = xOf(i) + bw / 2 + 6;
        const x2 = xOf(i + 1) + bw / 2 - 6;
        return (
          <g key={i}>
            {arcArrow(x1, x2, by - 3, 30, INDIGO)}
            <text x={(x1 + x2) / 2} y={by - 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
              {gapLabels?.[i] ?? gapLabel}
            </text>
          </g>
        );
      })}
      {braceLabel && (
        <g>
          <path d={hBrace(xOf(0) + bw / 2, xOf(n - 1) + bw / 2, braceY)} fill="none" stroke={ROSE} strokeWidth={1.6} />
          <text x={(xOf(0) + xOf(n - 1) + bw) / 2} y={braceY + 30} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
            {braceLabel}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Koordináta-rendszer: a sorozat pontjai (n; aₙ)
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
  return { X, Y };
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
 * A mértani sorozat grafikonja: az (n; aₙ) pontok (lila) egy exponenciális görbén vannak (szaggatott segédgörbe,
 * csak q > 0 esetén), de NEM kötjük össze őket. `arith` megadásakor összehasonlításként egy számtani sorozat
 * pontjai (zöldeskék) és az egyenesük is megjelennek, jelmagyarázattal.
 */
export function GeoPlot({
  a1,
  q,
  count = 6,
  yMin,
  yMax,
  yTick,
  arith,
  hideValues = false,
  maxWidth = 440,
}: {
  a1: number;
  q: number;
  count?: number;
  yMin: number;
  yMax: number;
  yTick: number;
  arith?: { a1: number; d: number };
  hideValues?: boolean;
  maxWidth?: number;
}) {
  const p: PlotFrame = { count, yMin, yMax, yTick, width: 440, height: 260 };
  const f = frame(p);
  const { X, Y } = f;
  const g = (n: number) => a1 * q ** (n - 1);
  const ar = (n: number) => (arith ? arith.a1 + (n - 1) * arith.d : 0);
  const clampY = (v: number) => Y(Math.max(yMin, Math.min(yMax, v)));
  const curve =
    q > 0
      ? Array.from({ length: 121 }, (_, i) => {
          const n = 0.5 + (i / 120) * (count + 0.3 - 0.5);
          return `${i === 0 ? 'M' : 'L'} ${X(n).toFixed(1)} ${clampY(g(n)).toFixed(1)}`;
        }).join(' ')
      : null;
  return (
    <svg viewBox={`0 0 ${p.width} ${p.height}`} role="img" aria-label="A mértani sorozat pontjai" style={{ maxWidth }}>
      <Axes f={f} p={p} xLabel="n" yLabel="aₙ" />
      {curve && <path d={curve} fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="5 4" />}
      {arith && (
        <line x1={X(0.5)} x2={X(count + 0.3)} y1={clampY(ar(0.5))} y2={clampY(ar(count + 0.3))} stroke={TEAL} strokeWidth={1.2} strokeDasharray="5 4" opacity={0.8} />
      )}
      {arith &&
        Array.from({ length: count }, (_, i) => {
          const v = ar(i + 1);
          if (v < yMin || v > yMax) return null;
          return <rect key={`a${i}`} x={X(i + 1) - 4.5} y={Y(v) - 4.5} width={9} height={9} fill={TEAL} stroke="#fff" strokeWidth={1.4} />;
        })}
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        const v = g(n);
        if (v < yMin - 1e-9 || v > yMax + 1e-9) return null;
        const above = v >= 0;
        return (
          <g key={n}>
            <circle cx={X(n)} cy={Y(v)} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
            {!hideValues && (
              <text x={X(n) - 7} y={Y(v) + (above ? -9 : 17)} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
                {fmt(v)}
              </text>
            )}
          </g>
        );
      })}
      {arith && (
        <g>
          <rect x={X(0) + 26} y={22} width={150} height={42} rx={6} fill="#fff" stroke={GRID} />
          <circle cx={X(0) + 40} cy={35} r={5} fill={PURPLE} />
          <text x={X(0) + 52} y={39} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
            {`mértani (q = ${fmt(q)})`}
          </text>
          <rect x={X(0) + 35.5} y={47.5} width={9} height={9} fill={TEAL} />
          <text x={X(0) + 52} y={56} fontSize={11.5} fontWeight={700} fill={TEAL}>
            {`számtani (d = ${fmt(arith.d)})`}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Négyzetfelezés (papírhajtogatás): ½ + ¼ + ⅛ + …
// ─────────────────────────────────────────────────────────────

/**
 * Egységnyi négyzet, amelyből lépésenként a megmaradt rész felét színezzük be (felváltva függőleges és
 * vízszintes vágással). A beszínezett részek területe 1/2, 1/4, 1/8, …; a fehér maradék 1/2ⁿ.
 */
export function HalvingSquare({ steps = 4, maxWidth = 420 }: { steps?: number; maxWidth?: number }) {
  const s = 210;
  const x0 = 16;
  const y0 = 14;
  const pieces: { x: number; y: number; w: number; h: number; k: number }[] = [];
  let r = { x: x0, y: y0, w: s, h: s };
  for (let k = 1; k <= steps; k++) {
    if (k % 2 === 1) {
      pieces.push({ x: r.x, y: r.y, w: r.w / 2, h: r.h, k });
      r = { x: r.x + r.w / 2, y: r.y, w: r.w / 2, h: r.h };
    } else {
      pieces.push({ x: r.x, y: r.y, w: r.w, h: r.h / 2, k });
      r = { x: r.x, y: r.y + r.h / 2, w: r.w, h: r.h / 2 };
    }
  }
  const last = 2 ** steps;
  const sumText = pieces.map((p) => `1/${2 ** p.k}`).join(' + ');
  return (
    <svg viewBox={`0 0 420 ${s + 30}`} role="img" aria-label="Négyzetfelezés: a részek területe 1/2, 1/4, 1/8, …" style={{ maxWidth }}>
      {pieces.map((p) => (
        <g key={p.k}>
          <rect x={p.x} y={p.y} width={p.w} height={p.h} fill={p.k % 2 ? LILAC : INDIGO_BG} stroke={p.k % 2 ? PURPLE : INDIGO} strokeWidth={1.5} />
          <text
            x={p.x + p.w / 2}
            y={p.y + p.h / 2 + 5}
            textAnchor="middle"
            fontSize={Math.max(10, 18 - 2 * p.k)}
            fontWeight={700}
            fill={p.k % 2 ? DARK_PURPLE : DARK_INDIGO}
          >
            {`1/${2 ** p.k}`}
          </text>
        </g>
      ))}
      <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="#fff" stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
      <rect x={x0} y={y0} width={s} height={s} fill="none" stroke={SLATE} strokeWidth={2} />
      <text x={x0 + s + 20} y={y0 + 40} fontSize={13} fontWeight={700} fill={SLATE}>
        beszínezve:
      </text>
      <text x={x0 + s + 20} y={y0 + 62} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {sumText}
      </text>
      <text x={x0 + s + 20} y={y0 + 84} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {`= ${last - 1}/${last}`}
      </text>
      <text x={x0 + s + 20} y={y0 + 124} fontSize={13} fontWeight={700} fill={ROSE}>
        {`fehér maradék: 1/${last}`}
      </text>
      <text x={x0 + s + 20} y={y0 + 146} fontSize={11.5} fill={MUTED}>
        a teljes négyzet területe 1
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Oszlopdiagram: évről évre ugyanazzal a szorzóval változó érték
// ─────────────────────────────────────────────────────────────

/**
 * Oszlopok (`values`, pozitív számok), alattuk a `labels` (pl. „0. év”), az oszlopokban a `valueLabels`
 * (alapból a kerekített érték). Két szomszédos oszlop teteje között szorzó-ív (`factorLabel`).
 * `unknownIndex`: ennek az oszlopnak az értéke „?” (a rajzolt magassága csak jelzésértékű).
 */
export function GrowthBars({
  values,
  labels,
  valueLabels,
  factorLabel,
  unit,
  unknownIndex,
  maxWidth = 460,
}: {
  values: number[];
  labels: string[];
  valueLabels?: string[];
  factorLabel: string;
  unit?: string;
  unknownIndex?: number;
  maxWidth?: number;
}) {
  const n = values.length;
  const width = 460;
  const height = 250;
  const left = 16;
  const right = 16;
  const top = 58;
  const bottom = 30;
  const slot = (width - left - right) / n;
  const bw = Math.min(54, slot * 0.62);
  const max = Math.max(...values);
  const base = height - bottom;
  const H = (v: number) => (v / max) * (base - top);
  const cx = (i: number) => left + slot * i + slot / 2;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Évről évre azonos szorzóval változó érték" style={{ maxWidth }}>
      {values.map((v, i) => {
        const unknown = i === unknownIndex;
        const y = base - H(v);
        return (
          <g key={i}>
            <rect x={cx(i) - bw / 2} y={y} width={bw} height={H(v)} rx={3} fill={unknown ? ROSE_BG : i % 2 ? INDIGO_BG : LILAC} stroke={unknown ? ROSE : i % 2 ? INDIGO : PURPLE} strokeWidth={1.4} />
            <text x={cx(i)} y={y + 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={unknown ? ROSE : i % 2 ? DARK_INDIGO : DARK_PURPLE}>
              {unknown ? '?' : (valueLabels?.[i] ?? fmt(v, 0))}
            </text>
            <text x={cx(i)} y={base + 17} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {labels[i]}
            </text>
          </g>
        );
      })}
      {values.slice(0, -1).map((v, i) => {
        const x1 = cx(i) + 4;
        const x2 = cx(i + 1) - 4;
        const y1 = base - H(v) - 4;
        const y2 = base - H(values[i + 1]) - 4;
        const yTop = Math.min(y1, y2);
        return (
          <g key={`f${i}`}>
            {bezArrow(x1, y1, (x1 + x2) / 2, yTop - 34, x2, y2, ROSE)}
            <text x={(x1 + x2) / 2} y={yTop - 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
              {factorLabel}
            </text>
          </g>
        );
      })}
      <line x1={left} x2={width - right} y1={base} y2={base} stroke={SLATE} strokeWidth={1.6} />
      {unit && (
        <text x={left} y={14} fontSize={11} fontStyle="italic" fill={MUTED}>
          {unit}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Pattogó labda: egyre alacsonyabb visszapattanások
// ─────────────────────────────────────────────────────────────

/**
 * A labdát `heights[0]` magasságból ejtjük le, utána a k-adik visszapattanás csúcsa `heights[k]`.
 * A csúcsoknál függőleges szaggatott vonal és felirat (`labels[k]`); „?”-et tartalmazó felirat pirossal.
 * Az ívek magassága arányos a magassággal, szélessége a magasság négyzetgyökével.
 */
export function BounceHeights({ heights, labels, maxWidth = 460 }: { heights: number[]; labels: string[]; maxWidth?: number }) {
  const width = 460;
  const height = 230;
  const base = 196;
  const top = 34;
  const h0 = heights[0];
  const Y = (h: number) => base - (h / h0) * (base - top);
  const halfW = heights.map((h) => Math.sqrt(h / h0));
  const total = halfW[0] + 2 * halfW.slice(1).reduce((a, b) => a + b, 0);
  const k = (width - 70) / total;
  const xStart = 40;
  // a csúcsok és a talajérintések x-koordinátái
  const peaks: number[] = [xStart];
  const hits: number[] = [xStart + halfW[0] * k];
  for (let i = 1; i < heights.length; i++) {
    peaks.push(hits[i - 1] + halfW[i] * k);
    hits.push(hits[i - 1] + 2 * halfW[i] * k);
  }
  let d = `M ${xStart} ${Y(h0)} Q ${xStart + halfW[0] * k * 0.55} ${Y(h0)} ${hits[0]} ${base}`;
  for (let i = 1; i < heights.length; i++) {
    d += ` Q ${peaks[i]} ${2 * Y(heights[i]) - base} ${hits[i]} ${base}`;
  }
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Pattogó labda egyre alacsonyabb visszapattanásai" style={{ maxWidth }}>
      <line x1={10} x2={width - 10} y1={base} y2={base} stroke={SLATE} strokeWidth={2} />
      {Array.from({ length: 23 }, (_, i) => (
        <line key={i} x1={14 + i * 20} x2={6 + i * 20} y1={base + 2} y2={base + 10} stroke={MUTED} strokeWidth={1} />
      ))}
      <path d={d} fill="none" stroke={INDIGO} strokeWidth={1.8} strokeDasharray="6 4" />
      {heights.map((h, i) => {
        const unknown = labels[i]?.includes('?');
        const color = unknown ? ROSE : i === 0 ? DARK_PURPLE : DARK_INDIGO;
        return (
          <g key={i}>
            <line x1={peaks[i]} x2={peaks[i]} y1={Y(h)} y2={base} stroke={unknown ? ROSE : PURPLE} strokeWidth={1.2} strokeDasharray="3 3" />
            <circle cx={peaks[i]} cy={Y(h)} r={i === 0 ? 8 : 5.5} fill={unknown ? ROSE : i === 0 ? PURPLE : INDIGO} stroke="#fff" strokeWidth={1.5} />
            <text x={peaks[i] + (i === 0 ? 12 : 0)} y={Y(h) - (i === 0 ? -4 : 10)} textAnchor={i === 0 ? 'start' : 'middle'} fontSize={12} fontWeight={700} fill={color}>
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Rendszeres befizetés: melyik befizetés hány évig kamatozik
// ─────────────────────────────────────────────────────────────

/**
 * Idővonal 0-tól `years`-ig (évek). Minden sor egy befizetés: a pont a befizetés pillanata (`start` = hányadik
 * év elején), a nyíl a futamidő végéig tart, jobbra a felirat (pl. „·1,05¹⁰”). `'dots'` sor: kihagyás (⋮).
 */
export function DepositTimeline({
  years,
  rows,
  rowLabel = (start: number) => `${start}. befizetés`,
  maxWidth = 460,
}: {
  years: number;
  rows: ({ start: number; label: string } | 'dots')[];
  rowLabel?: (start: number) => string;
  maxWidth?: number;
}) {
  const width = 460;
  const left = 94;
  const right = 92;
  const rowH = 24;
  const top = 12;
  const height = top + rows.length * rowH + 44;
  const X = (t: number) => left + (t / years) * (width - left - right);
  const axisY = top + rows.length * rowH + 8;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Rendszeres befizetések kamatozási ideje" style={{ maxWidth }}>
      {rows.map((r, i) => {
        const y = top + i * rowH + 12;
        if (r === 'dots') {
          return (
            <text key={i} x={X(years / 2)} y={y + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={MUTED}>
              ⋮
            </text>
          );
        }
        const x1 = X(r.start - 1);
        const x2 = X(years);
        return (
          <g key={i}>
            <text x={left - 10} y={y + 4} textAnchor="end" fontSize={11.5} fill={SLATE}>
              {rowLabel(r.start)}
            </text>
            <line x1={x1} x2={x2 - 7} y1={y} y2={y} stroke={INDIGO} strokeWidth={2} />
            <path d={`M ${x2} ${y} l -8 -4.5 l 0 9 z`} fill={INDIGO} />
            <circle cx={x1} cy={y} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
            <text x={x2 + 8} y={y + 4} fontSize={12} fontWeight={700} fill={ROSE}>
              {r.label}
            </text>
          </g>
        );
      })}
      <line x1={X(0)} x2={X(years) + 6} y1={axisY} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      {Array.from({ length: years + 1 }, (_, t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1={axisY - 4} y2={axisY + 4} stroke={SLATE} strokeWidth={1.2} />
          <text x={X(t)} y={axisY + 17} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {t}
          </text>
        </g>
      ))}
      <text x={X(years) + 8} y={axisY + 17} fontSize={11} fontStyle="italic" fill={MUTED}>
        év
      </text>
    </svg>
  );
}
