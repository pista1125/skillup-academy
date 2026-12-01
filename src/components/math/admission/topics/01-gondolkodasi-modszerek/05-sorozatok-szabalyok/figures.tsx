/** 1.5 Sorozatok, szabályok – altéma-specifikus ábrák. */
import type { ReactNode } from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const LIGHT = '#ede9fe';
const RED = '#e11d48';
const STICK = '#b45309';
const HEAD = '#dc2626';

const isQ = (v: unknown) => v === '?';

// ─────────────────────────────────────────────────────────────
// Számsorozat „ugrásokkal”
// ─────────────────────────────────────────────────────────────

/**
 * Számsorozat dobozokban, a szomszédos tagok fölött ívvel és a lépéssel (pl. „+4”).
 * A `jumps[i]` az i. és az (i+1). tag közötti lépés; `null` → nincs ív. A „?” piros.
 */
export function JumpSequence({
  terms,
  jumps,
  ellipsis = false,
  showIndex = false,
}: {
  terms: (number | string)[];
  jumps?: (string | null)[];
  ellipsis?: boolean;
  showIndex?: boolean;
}) {
  const W = 54;
  const BW = 44;
  const BH = 30;
  const Y = jumps ? 46 : 6;
  const n = terms.length;
  const width = 8 + n * W + (ellipsis ? 30 : 0);
  const height = Y + BH + (showIndex ? 22 : 6);
  const cx = (i: number) => 4 + i * W + W / 2;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Számsorozat a lépésekkel" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      {jumps &&
        terms.slice(0, -1).map((_, i) => {
          const j = jumps[i];
          if (j == null) return null;
          const x1 = cx(i) + 5;
          const x2 = cx(i + 1) - 5;
          const mx = (x1 + x2) / 2;
          return (
            <g key={`j${i}`}>
              <path d={`M ${x1} ${Y - 3} Q ${mx} ${Y - 34} ${x2} ${Y - 3}`} fill="none" stroke={isQ(j) ? RED : INDIGO} strokeWidth={1.6} />
              <path d={`M ${x2 - 6} ${Y - 9} L ${x2} ${Y - 3} L ${x2 - 8} ${Y - 3}`} fill="none" stroke={isQ(j) ? RED : INDIGO} strokeWidth={1.6} />
              <text x={mx} y={Y - 23} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={isQ(j) ? RED : INDIGO}>
                {j}
              </text>
            </g>
          );
        })}
      {terms.map((t, i) => {
        const q = isQ(t);
        const dots = t === '…';
        return (
          <g key={`t${i}`}>
            {!dots && (
              <rect x={cx(i) - BW / 2} y={Y} width={BW} height={BH} rx={8} fill={q ? LIGHT : '#ffffff'} stroke={q ? PURPLE : '#94a3b8'} strokeWidth={q ? 2 : 1.4} />
            )}
            <text x={cx(i)} y={Y + BH / 2 + 5.5} textAnchor="middle" fontSize={String(t).length > 3 ? 13 : 15} fontWeight={800} fill={q ? RED : SLATE}>
              {t}
            </text>
            {showIndex && !dots && (
              <text x={cx(i)} y={Y + BH + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
                {`${i + 1}.`}
              </text>
            )}
          </g>
        );
      })}
      {ellipsis && (
        <text x={4 + n * W + 12} y={Y + BH / 2 + 5} textAnchor="middle" fontSize={16} fontWeight={800} fill={MUTED}>
          …
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Bemenet → gép → kimenet
// ─────────────────────────────────────────────────────────────

export function IoMachine({ rule, input, output }: { rule: string; input: string; output: string }) {
  const box = (x: number, v: string, label: string) => (
    <g>
      <rect x={x} y={26} width={58} height={40} rx={8} fill={isQ(v) ? LIGHT : '#ffffff'} stroke={isQ(v) ? PURPLE : '#94a3b8'} strokeWidth={1.6} />
      <text x={x + 29} y={52} textAnchor="middle" fontSize={17} fontWeight={800} fill={isQ(v) ? RED : SLATE}>
        {v}
      </text>
      <text x={x + 29} y={84} textAnchor="middle" fontSize={11} fill={MUTED}>
        {label}
      </text>
    </g>
  );
  const arrow = (x1: number, x2: number) => (
    <g>
      <line x1={x1} y1={46} x2={x2} y2={46} stroke={INDIGO} strokeWidth={2} />
      <path d={`M ${x2 - 8} 40 L ${x2} 46 L ${x2 - 8} 52`} fill="none" stroke={INDIGO} strokeWidth={2} />
    </g>
  );
  return (
    <svg viewBox="0 0 372 92" role="img" aria-label="Számológép: bemenet, szabály, kimenet" style={{ maxWidth: 400 }}>
      {box(6, input, 'bemenet')}
      {arrow(68, 104)}
      <rect x={108} y={14} width={156} height={64} rx={12} fill={LIGHT} stroke={PURPLE} strokeWidth={2} />
      <text x={186} y={32} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        GÉP
      </text>
      <text x={186} y={58} textAnchor="middle" fontSize={15} fontWeight={800} fill="#4c1d95">
        {rule}
      </text>
      {arrow(268, 304)}
      {box(308, output, 'kimenet')}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Kétsoros szabálytáblázat
// ─────────────────────────────────────────────────────────────

export function RuleTable({
  labels,
  top,
  bottom,
  labelWidth = 86,
}: {
  labels: [string, string];
  top: (number | string)[];
  bottom: (number | string)[];
  labelWidth?: number;
}) {
  const C = 44;
  const H = 32;
  const width = labelWidth + top.length * C + 8;
  const cell = (v: number | string, x: number, y: number, k: string) => (
    <g key={k}>
      <rect x={x} y={y} width={C} height={H} fill={isQ(v) ? LIGHT : '#ffffff'} stroke="#94a3b8" />
      <text x={x + C / 2} y={y + H / 2 + 5} textAnchor="middle" fontSize={String(v).length > 3 ? 12 : 14} fontWeight={isQ(v) ? 800 : 600} fill={isQ(v) ? RED : SLATE}>
        {v}
      </text>
    </g>
  );
  return (
    <svg viewBox={`0 0 ${width} ${2 * H + 8}`} role="img" aria-label="Szabálytáblázat" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      {[0, 1].map((r) => (
        <g key={r}>
          <rect x={4} y={4 + r * H} width={labelWidth} height={H} fill={r === 0 ? '#e0e7ff' : '#f5f3ff'} stroke="#94a3b8" />
          <text x={4 + labelWidth / 2} y={4 + r * H + H / 2 + 4.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={r === 0 ? '#3730a3' : '#5b21b6'}>
            {labels[r]}
          </text>
        </g>
      ))}
      {top.map((v, i) => cell(v, 4 + labelWidth + i * C, 4, `a${i}`))}
      {bottom.map((v, i) => cell(v, 4 + labelWidth + i * C, 4 + H, `b${i}`))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Ismétlődő minta (színek, alakzatok, betűk)
// ─────────────────────────────────────────────────────────────

export type PatternItem = { s: 'circle' | 'square' | 'triangle' | 'letter'; c?: string; t?: string };

const COLORS: Record<string, string> = {
  piros: '#ef4444',
  kék: '#3b82f6',
  sárga: '#eab308',
  zöld: '#22c55e',
  lila: '#a855f7',
};

function patternShape(it: PatternItem, x: number, y: number, S: number): ReactNode {
  const fill = COLORS[it.c ?? ''] ?? it.c ?? '#94a3b8';
  if (it.s === 'circle') return <circle cx={x + S / 2} cy={y + S / 2} r={S / 2 - 2} fill={fill} stroke="#1e293b" strokeOpacity={0.25} />;
  if (it.s === 'square') return <rect x={x + 3} y={y + 3} width={S - 6} height={S - 6} rx={3} fill={fill} stroke="#1e293b" strokeOpacity={0.25} />;
  if (it.s === 'triangle')
    return <path d={`M ${x + S / 2} ${y + 2} L ${x + S - 2} ${y + S - 3} L ${x + 2} ${y + S - 3} Z`} fill={fill} stroke="#1e293b" strokeOpacity={0.25} />;
  return (
    <g>
      <rect x={x + 1} y={y + 1} width={S - 2} height={S - 2} rx={4} fill="#ffffff" stroke="#94a3b8" />
      <text x={x + S / 2} y={y + S / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        {it.t}
      </text>
    </g>
  );
}

/**
 * Ismétlődő minta sorban; `period` megadásakor a teljes csoportok alá zárójel kerül.
 * `ask`: a sor végén kérdőjeles hely a megadott sorszámmal (pl. „17.”).
 */
export function PeriodPattern({
  items,
  period,
  ellipsis = true,
  ask,
  showIndex = true,
}: {
  items: PatternItem[];
  period?: number;
  ellipsis?: boolean;
  ask?: string;
  showIndex?: boolean;
}) {
  const S = 30;
  const G = 5;
  const n = items.length;
  const x0 = 6;
  const endX = x0 + n * (S + G);
  const width = endX + (ellipsis ? 26 : 0) + (ask ? S + 14 : 0) + 4;
  const groupY = S + (showIndex ? 22 : 8);
  const height = groupY + (period ? 24 : 0);
  const groups = period ? Math.floor(n / period) : 0;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Ismétlődő minta" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      {items.map((it, i) => (
        <g key={i}>
          {patternShape(it, x0 + i * (S + G), 4, S)}
          {showIndex && (
            <text x={x0 + i * (S + G) + S / 2} y={S + 18} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {i + 1}.
            </text>
          )}
        </g>
      ))}
      {ellipsis && (
        <text x={endX + 10} y={S / 2 + 9} textAnchor="middle" fontSize={16} fontWeight={800} fill={MUTED}>
          …
        </text>
      )}
      {ask && (
        <g>
          <rect x={width - S - 6} y={4} width={S} height={S} rx={6} fill={LIGHT} stroke={PURPLE} strokeWidth={2} />
          <text x={width - S / 2 - 6} y={S / 2 + 10} textAnchor="middle" fontSize={17} fontWeight={800} fill={RED}>
            ?
          </text>
          {showIndex && (
            <text x={width - S / 2 - 6} y={S + 18} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={RED}>
              {ask}
            </text>
          )}
        </g>
      )}
      {Array.from({ length: groups }, (_, g) => {
        const a = x0 + g * period! * (S + G) + 1;
        const b = x0 + ((g + 1) * period! - 1) * (S + G) + S - 1;
        return (
          <g key={`g${g}`}>
            <path d={`M ${a} ${groupY} L ${a} ${groupY + 6} L ${b} ${groupY + 6} L ${b} ${groupY}`} fill="none" stroke={PURPLE} strokeWidth={1.6} />
            <text x={(a + b) / 2} y={groupY + 19} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
              {g + 1}. csoport
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Gyufaszálas alakzatsorozatok
// ─────────────────────────────────────────────────────────────

type Seg = [number, number, number, number];

function stickSegs(kind: 'squares' | 'triangles' | 'houses', n: number, rows: number, L: number): { segs: Seg[]; w: number; h: number } {
  const segs: Seg[] = [];
  if (kind === 'squares') {
    for (let r = 0; r <= rows; r++) for (let c = 0; c < n; c++) segs.push([c * L, r * L, (c + 1) * L, r * L]);
    for (let r = 0; r < rows; r++) for (let c = 0; c <= n; c++) segs.push([c * L, r * L, c * L, (r + 1) * L]);
    return { segs, w: n * L, h: rows * L };
  }
  const th = L * 0.866;
  if (kind === 'triangles') {
    const B = (j: number): [number, number] => [j * L, th];
    const T = (j: number): [number, number] => [(j + 0.5) * L, 0];
    for (let i = 0; i <= n; i++) {
      const [p, q] = i % 2 === 0 ? [B(i / 2), T(i / 2)] : [T((i - 1) / 2), B((i + 1) / 2)];
      segs.push([p[0], p[1], q[0], q[1]]);
    }
    for (let k = 0; k < n; k++) {
      if (k % 2 === 0) segs.push([...B(k / 2), ...B(k / 2 + 1)] as Seg);
      else segs.push([...T((k - 1) / 2), ...T((k + 1) / 2)] as Seg);
    }
    return { segs, w: ((n + 1) / 2) * L, h: th };
  }
  // házak: négyzet + háromszög tető, a szomszédos házak fala közös
  for (let c = 0; c < n; c++) {
    segs.push([c * L, th + L, (c + 1) * L, th + L]); // padló
    segs.push([c * L, th, (c + 1) * L, th]); // mennyezet
    segs.push([c * L, th, (c + 0.5) * L, 0]); // tető bal
    segs.push([(c + 0.5) * L, 0, (c + 1) * L, th]); // tető jobb
  }
  for (let c = 0; c <= n; c++) segs.push([c * L, th, c * L, th + L]);
  return { segs, w: n * L, h: th + L };
}

/**
 * Gyufaszálakból kirakott alakzatsorozat: `counts` = hány négyzet / háromszög / ház van az egyes ábrákon.
 * `showCounts`: a gyufaszám az ábra alatt; `unknown`: a sor végén egy „?” hely a következő sorszámmal.
 */
export function MatchFigures({
  kind,
  counts,
  rows = 1,
  showCounts = false,
  unknown = false,
}: {
  kind: 'squares' | 'triangles' | 'houses';
  counts: number[];
  rows?: number;
  showCounts?: boolean;
  unknown?: boolean;
}) {
  const L = 26;
  const GAP = 22;
  const figs = counts.map((n) => stickSegs(kind, n, rows, L));
  const maxH = Math.max(...figs.map((f) => f.h));
  const slotW = figs.map((f) => Math.max(f.w + 8, 64));
  const qW = unknown ? 64 : 0;
  const width = 8 + slotW.reduce((a, b) => a + b, 0) + GAP * (counts.length - (unknown ? 0 : 1)) + qW;
  const top = 8;
  const labelY = top + maxH + 18;
  const height = labelY + (showCounts ? 16 : 0) + 6;
  let x = 4;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Gyufaszálas alakzatsorozat" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      {figs.map((f, i) => {
        const ox = x + (slotW[i] - f.w) / 2;
        const oy = top + (maxH - f.h);
        const cxs = x + slotW[i] / 2;
        x += slotW[i] + GAP;
        const sticks = f.segs.length;
        return (
          <g key={i}>
            {f.segs.map(([x1, y1, x2, y2], k) => {
              // a gyufa két végét kicsit rövidítjük, hogy a szálak külön látszódjanak
              const dx = x2 - x1;
              const dy = y2 - y1;
              const len = Math.hypot(dx, dy);
              const ux = (dx / len) * 2.5;
              const uy = (dy / len) * 2.5;
              return (
                <g key={k}>
                  <line x1={ox + x1 + ux} y1={oy + y1 + uy} x2={ox + x2 - ux} y2={oy + y2 - uy} stroke={STICK} strokeWidth={3} strokeLinecap="round" />
                  <circle cx={ox + x2 - ux} cy={oy + y2 - uy} r={2.6} fill={HEAD} />
                </g>
              );
            })}
            <text x={cxs} y={labelY} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
              {i + 1}. ábra
            </text>
            {showCounts && (
              <text x={cxs} y={labelY + 15} textAnchor="middle" fontSize={11} fill={PURPLE} fontWeight={700}>
                {sticks} gyufa
              </text>
            )}
          </g>
        );
      })}
      {unknown && (
        <g>
          <rect x={x} y={top + maxH / 2 - 16} width={44} height={32} rx={8} fill={LIGHT} stroke={PURPLE} strokeWidth={2} strokeDasharray="4 3" />
          <text x={x + 22} y={top + maxH / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={800} fill={RED}>
            ?
          </text>
          <text x={x + 22} y={labelY} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
            {counts.length + 1}. ábra
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Pöttyös alakzatszámok
// ─────────────────────────────────────────────────────────────

/** Háromszögszámok (pöttyös háromszög) vagy négyzetszámok (pöttyös négyzet). */
export function DotPattern({
  kind,
  ns,
  showValues = true,
  unknown = false,
}: {
  kind: 'triangle' | 'square';
  ns: number[];
  showValues?: boolean;
  unknown?: boolean;
}) {
  const D = 14;
  const R = 4.6;
  const GAP = 18;
  const maxN = Math.max(...ns);
  const figH = maxN * D;
  const slot = ns.map((n) => Math.max(n * D + 4, 46));
  const width = 8 + slot.reduce((a, b) => a + b, 0) + GAP * (ns.length - (unknown ? 0 : 1)) + (unknown ? 46 : 0);
  const labelY = 6 + figH + 16;
  const height = labelY + (showValues ? 15 : 0) + 5;
  let x = 4;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={kind === 'triangle' ? 'Háromszögszámok' : 'Négyzetszámok'} style={{ maxWidth: Math.min(460, width * 1.2) }}>
      {ns.map((n, i) => {
        const cx = x + slot[i] / 2;
        x += slot[i] + GAP;
        const dots: [number, number][] = [];
        for (let r = 0; r < n; r++) {
          const cnt = kind === 'triangle' ? r + 1 : n;
          for (let k = 0; k < cnt; k++) dots.push([cx + (k - (cnt - 1) / 2) * D, 6 + figH - (n - r) * D + D / 2]);
        }
        const value = kind === 'triangle' ? (n * (n + 1)) / 2 : n * n;
        return (
          <g key={i}>
            {dots.map(([a, b], k) => (
              <circle key={k} cx={a} cy={b} r={R} fill={kind === 'triangle' ? PURPLE : INDIGO} />
            ))}
            <text x={cx} y={labelY} textAnchor="middle" fontSize={11} fill={MUTED}>
              {i + 1}.
            </text>
            {showValues && (
              <text x={cx} y={labelY + 15} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
                {value}
              </text>
            )}
          </g>
        );
      })}
      {unknown && (
        <g>
          <text x={x + 23} y={6 + figH / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={800} fill={RED}>
            ?
          </text>
          <text x={x + 23} y={labelY} textAnchor="middle" fontSize={11} fill={MUTED}>
            {ns.length + 1}.
          </text>
        </g>
      )}
    </svg>
  );
}

/** Két egyforma pöttyös háromszög téglalappá illesztve: n · (n + 1) pötty, ennek fele a háromszögszám. */
export function TriangleDoubling({ n }: { n: number }) {
  const D = 20;
  const R = 6;
  const w = (n + 1) * D;
  const h = n * D;
  const ox = 30;
  const oy = 22;
  return (
    <svg viewBox={`0 0 ${ox + w + 120} ${oy + h + 10}`} role="img" aria-label="Két háromszögből téglalap" style={{ maxWidth: 340 }}>
      <text x={ox + w / 2} y={13} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        {n + 1} oszlop
      </text>
      <text x={14} y={oy + h / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE} transform={`rotate(-90 14 ${oy + h / 2})`}>
        {n} sor
      </text>
      {Array.from({ length: n }, (_, r) =>
        Array.from({ length: n + 1 }, (_, c) => (
          <circle key={`${r}-${c}`} cx={ox + c * D + D / 2} cy={oy + r * D + D / 2} r={R} fill={c <= r ? PURPLE : '#fda4af'} />
        )),
      )}
      <circle cx={ox + w + 20} cy={oy + 12} r={R} fill={PURPLE} />
      <text x={ox + w + 32} y={oy + 16} fontSize={11} fill={SLATE}>1. háromszög</text>
      <circle cx={ox + w + 20} cy={oy + 36} r={R} fill="#fda4af" />
      <text x={ox + w + 32} y={oy + 40} fontSize={11} fill={SLATE}>2. háromszög</text>
    </svg>
  );
}

/** Négyzetekből álló lépcsők (1, 3, 6, … négyzet); `unknown`: kérdőjeles következő hely. */
export function Staircase({ ns, unknown = false }: { ns: number[]; unknown?: boolean }) {
  const S = 15;
  const GAP = 22;
  const maxN = Math.max(...ns);
  const slot = ns.map((n) => Math.max(n * S + 4, 50));
  const width = 8 + slot.reduce((a, b) => a + b, 0) + GAP * (ns.length - (unknown ? 0 : 1)) + (unknown ? 50 : 0);
  const base = 6 + maxN * S;
  const labelY = base + 16;
  let x = 4;
  return (
    <svg viewBox={`0 0 ${width} ${labelY + 6}`} role="img" aria-label="Négyzetekből álló lépcsők" style={{ maxWidth: Math.min(440, width * 1.25) }}>
      {ns.map((n, i) => {
        const ox = x + (slot[i] - n * S) / 2;
        const cx = x + slot[i] / 2;
        x += slot[i] + GAP;
        const cells: ReactNode[] = [];
        for (let c = 0; c < n; c++)
          for (let r = 0; r <= c; r++)
            cells.push(<rect key={`${c}-${r}`} x={ox + c * S} y={base - (r + 1) * S} width={S} height={S} fill="#c4b5fd" stroke="#5b21b6" strokeWidth={1.2} />);
        return (
          <g key={i}>
            {cells}
            <text x={cx} y={labelY} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
              {i + 1}. lépcső
            </text>
          </g>
        );
      })}
      {unknown && (
        <g>
          <text x={x + 25} y={base - 10} textAnchor="middle" fontSize={20} fontWeight={800} fill={RED}>
            ?
          </text>
          <text x={x + 25} y={labelY} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
            {ns.length + 1}. lépcső
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Sorozat pontjai koordináta-rendszerben (utalás a lineáris függvényre)
// ─────────────────────────────────────────────────────────────

export function SequencePoints({ a1, d, count }: { a1: number; d: number; count: number }) {
  const ox = 34;
  const oy = 178;
  const sx = 42;
  const maxV = a1 + (count - 1) * d;
  const sy = 150 / (maxV + 1);
  const P = (n: number, v: number): [number, number] => [ox + n * sx, oy - v * sy];
  const pts = Array.from({ length: count }, (_, i) => P(i + 1, a1 + i * d));
  const [lx1, ly1] = P(0.3, a1 + (0.3 - 1) * d);
  const [lx2, ly2] = P(count + 0.4, a1 + (count + 0.4 - 1) * d);
  const width = ox + (count + 1) * sx + 10;
  return (
    <svg viewBox={`0 0 ${width} ${oy + 26}`} role="img" aria-label="A sorozat tagjai pontokként" style={{ maxWidth: 320 }}>
      <line x1={ox} y1={oy} x2={width - 8} y2={oy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={ox} y1={oy} x2={ox} y2={8} stroke={SLATE} strokeWidth={1.4} />
      <text x={width - 10} y={oy - 6} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>n</text>
      <text x={ox + 6} y={16} fontSize={11} fontWeight={700} fill={SLATE}>tag</text>
      <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} stroke="#a5b4fc" strokeWidth={1.6} strokeDasharray="5 4" />
      {pts.map(([x, y], i) => {
        const v = a1 + i * d;
        return (
          <g key={i}>
            <line x1={x} y1={oy - 3} x2={x} y2={oy + 3} stroke={SLATE} />
            <text x={x} y={oy + 16} textAnchor="middle" fontSize={11} fill={SLATE}>{i + 1}</text>
            <line x1={ox - 3} y1={y} x2={ox + 3} y2={y} stroke={SLATE} />
            <text x={ox - 6} y={y + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>{v}</text>
            <circle cx={x} cy={y} r={4.5} fill={PURPLE} />
          </g>
        );
      })}
    </svg>
  );
}
