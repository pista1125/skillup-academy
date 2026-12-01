/** 1.1 Halmazok – altéma-specifikus ábrák (paraméterezhető Venn-diagram). */
import { useId } from 'react';

/**
 * Tartományok:
 *  - 'A', 'B', 'C'      → csak az adott halmazban (a többiben nem)
 *  - 'AB', 'AC', 'BC'   → pontosan a két halmazban (a harmadikban nem)
 *  - 'ABC'              → mindháromban
 *  - 'none'             → egyikben sem (az alaphalmaz többi része)
 * Két halmaznál csak 'A', 'B', 'AB', 'none'; egy halmaznál 'A', 'none' értelmes.
 */
export type VennRegion = 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BC' | 'ABC' | 'none';

type RegionValue = string | number | (string | number)[];

export interface VennProps {
  /** A halmazok nevei (1–3 db), sorrendben A, B, C. */
  sets: string[];
  /** Alaphalmaz-téglalap. Szöveg: a felirata (bal alsó sarokban); '' → csak a téglalap. */
  universe?: string;
  /** A tartományokba írt számok / elemek (tömb → vesszővel, sorokra tördelve). */
  values?: Partial<Record<VennRegion, RegionValue>>;
  /** Apró dőlt felirat a tartományban (pl. „csak A”, „mindkettő”). */
  regionNames?: Partial<Record<VennRegion, string>>;
  /** Kiemelt (színezett) tartományok. */
  highlight?: VennRegion[];
  /** Kérdéses tartományok: piros „?” kerül beléjük. */
  question?: VennRegion[];
  /** Ennyi elem kerül egy sorba (alapból 2). */
  perLine?: number;
  /** Megjelenítési szélesség (px). */
  maxWidth?: number;
}

type Pt = [number, number];
interface Geo {
  W: number;
  H: number;
  r: number;
  centers: Pt[];
  labels: { x: number; y: number; anchor: 'start' | 'middle' | 'end' }[];
  pos: Partial<Record<VennRegion, Pt>>;
}

const GEO: Record<1 | 2 | 3, Geo> = {
  1: {
    W: 300,
    H: 220,
    r: 80,
    centers: [[150, 118]],
    labels: [{ x: 150, y: 30, anchor: 'middle' }],
    pos: { A: [150, 118], none: [256, 196] },
  },
  2: {
    W: 400,
    H: 248,
    r: 82,
    centers: [
      [160, 130],
      [240, 130],
    ],
    labels: [
      { x: 130, y: 36, anchor: 'middle' },
      { x: 270, y: 36, anchor: 'middle' },
    ],
    pos: { A: [116, 130], AB: [200, 130], B: [284, 130], none: [352, 222] },
  },
  3: {
    W: 420,
    H: 300,
    r: 74,
    centers: [
      [170, 126],
      [250, 126],
      [210, 195],
    ],
    labels: [
      { x: 140, y: 42, anchor: 'middle' },
      { x: 280, y: 42, anchor: 'middle' },
      { x: 142, y: 252, anchor: 'end' },
    ],
    pos: { A: [140, 109], B: [280, 109], C: [210, 229], AB: [210, 92], AC: [176, 168], BC: [244, 168], ABC: [210, 148], none: [372, 274] },
  },
};

const SET_COLORS = ['#7c3aed', '#4f46e5', '#475569'];
const SET_TINTS = ['#7c3aed', '#4f46e5', '#64748b'];
const LETTERS = ['A', 'B', 'C'];

function regionMembers(region: VennRegion, n: number): { inc: number[]; exc: number[] } {
  const inc: number[] = [];
  const exc: number[] = [];
  for (let k = 0; k < n; k++) {
    if (region !== 'none' && region.includes(LETTERS[k])) inc.push(k);
    else exc.push(k);
  }
  return { inc, exc };
}

function toLines(v: RegionValue, perLine: number): string[] {
  if (!Array.isArray(v)) return [String(v)];
  const lines: string[] = [];
  for (let i = 0; i < v.length; i += perLine) lines.push(v.slice(i, i + perLine).join(', '));
  return lines;
}

/** A Venn-diagram tartalma egy <g>-ben (hogy több diagram egy SVG-be is kerülhessen). `fs`: betűméret-szorzó. */
function VennContent({ sets, universe, values, regionNames, highlight, question, perLine = 2, fs = 1 }: VennProps & { fs?: number }) {
  const n = Math.min(3, Math.max(1, sets.length)) as 1 | 2 | 3;
  const g = GEO[n];
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const hasU = universe !== undefined;
  const ux = 8;
  const uy = 8;
  const uw = g.W - 16;
  const uh = g.H - 16;

  const regionShape = (region: VennRegion, fill: string) => {
    const { inc, exc } = regionMembers(region, n);
    let node = (
      <rect
        x={hasU ? ux : 0}
        y={hasU ? uy : 0}
        width={hasU ? uw : g.W}
        height={hasU ? uh : g.H}
        fill={fill}
        mask={exc.length ? `url(#${id}-m-${region})` : undefined}
      />
    );
    for (const k of inc) node = <g clipPath={`url(#${id}-c${k})`}>{node}</g>;
    return node;
  };

  const allRegions = Object.keys(g.pos) as VennRegion[];
  const usedMasks = Array.from(new Set([...(highlight ?? [])])).filter((r) => allRegions.includes(r));

  return (
    <g>
      <defs>
        {g.centers.map(([cx, cy], k) => (
          <clipPath key={k} id={`${id}-c${k}`}>
            <circle cx={cx} cy={cy} r={g.r} />
          </clipPath>
        ))}
        {usedMasks.map((region) => {
          const { exc } = regionMembers(region, n);
          return (
            <mask key={region} id={`${id}-m-${region}`} maskUnits="userSpaceOnUse" x={0} y={0} width={g.W} height={g.H}>
              <rect x={0} y={0} width={g.W} height={g.H} fill="#fff" />
              {exc.map((k) => (
                <circle key={k} cx={g.centers[k][0]} cy={g.centers[k][1]} r={g.r} fill="#000" />
              ))}
            </mask>
          );
        })}
      </defs>

      {hasU && <rect x={ux} y={uy} width={uw} height={uh} rx={6} fill="#ffffff" stroke="#94a3b8" strokeWidth={1.5} />}
      {g.centers.map(([cx, cy], k) => (
        <circle key={`t${k}`} cx={cx} cy={cy} r={g.r} fill={SET_TINTS[k]} fillOpacity={0.05} />
      ))}
      {usedMasks.map((region) => (
        <g key={`h-${region}`}>{regionShape(region, '#ddd6fe')}</g>
      ))}
      {g.centers.map(([cx, cy], k) => (
        <circle key={`s${k}`} cx={cx} cy={cy} r={g.r} fill="none" stroke={SET_COLORS[k]} strokeWidth={2.2} />
      ))}

      {hasU && universe && (
        <text x={16} y={g.H - 15} fontSize={12.5 * fs} fontWeight={700} fill="#475569">
          {universe}
        </text>
      )}
      {sets.slice(0, n).map((s, k) => (
        <text key={`l${k}`} x={g.labels[k].x} y={g.labels[k].y} textAnchor={g.labels[k].anchor} fontSize={13.5 * fs} fontWeight={800} fill={SET_COLORS[k]}>
          {s}
        </text>
      ))}

      {allRegions.map((region) => {
        const [x, y] = g.pos[region]!;
        const isQ = question?.includes(region);
        const v = values?.[region];
        const name = regionNames?.[region];
        const lines = isQ ? ['?'] : v !== undefined ? toLines(v, perLine) : [];
        const size = (isQ ? 20 : 13.5) * fs;
        const lh = 16 * fs;
        const nameGap = name && lines.length ? 13 * fs : 0;
        const blockH = (lines.length - 1) * lh + nameGap;
        const y0 = y - blockH / 2 + size * 0.36;
        return (
          <g key={`v-${region}`}>
            {lines.map((ln, i) => (
              <text
                key={i}
                x={x}
                y={y0 + i * lh}
                textAnchor="middle"
                fontSize={size}
                fontWeight={800}
                fill={isQ ? '#e11d48' : '#1e293b'}
              >
                {ln}
              </text>
            ))}
            {name && (
              <text
                x={x}
                y={lines.length ? y0 + (lines.length - 1) * lh + nameGap + 2 * fs : y + 4 * fs}
                textAnchor="middle"
                fontSize={10.5 * fs}
                fontStyle="italic"
                fontWeight={600}
                fill="#64748b"
              >
                {name}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Paraméterezhető Venn-diagram 1–3 halmazzal. */
export function VennDiagram(props: VennProps) {
  const n = Math.min(3, Math.max(1, props.sets.length)) as 1 | 2 | 3;
  const g = GEO[n];
  return (
    <svg viewBox={`0 0 ${g.W} ${g.H}`} role="img" aria-label="Venn-diagram" style={{ maxWidth: props.maxWidth ?? Math.min(g.W * 1.1, 440) }}>
      <VennContent {...props} />
    </svg>
  );
}

/**
 * Több kis Venn-diagram egymás mellett, mindegyik alatt felirattal (pl. műveletek, lépések).
 * A betűméreteket úgy nagyítja, hogy megjelenítéskor is olvashatók maradjanak.
 */
export function VennPanels({ panels, columns, maxWidth = 480 }: { panels: { venn: VennProps; caption: string }[]; columns?: number; maxWidth?: number }) {
  const cols = columns ?? Math.min(panels.length, 3);
  const n = Math.min(3, Math.max(1, panels[0]?.venn.sets.length ?? 2)) as 1 | 2 | 3;
  const g = GEO[n];
  const gap = 24;
  const rows = Math.ceil(panels.length / cols);
  const outerW = cols * g.W + (cols - 1) * gap;
  const scale = maxWidth / outerW;
  const fs = Math.max(1, 0.95 / scale);
  const capH = 20 * fs;
  const cellH = g.H + capH + 10;
  const outerH = rows * cellH;
  return (
    <svg viewBox={`0 0 ${outerW} ${outerH}`} role="img" aria-label="Venn-diagramok" style={{ maxWidth }}>
      {panels.map((p, i) => {
        const cx = (i % cols) * (g.W + gap);
        const cy = Math.floor(i / cols) * cellH;
        return (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <VennContent {...p.venn} fs={fs} />
            <text x={g.W / 2} y={g.H + capH * 0.85} textAnchor="middle" fontSize={13 * fs} fontWeight={700} fill="#334155">
              {p.caption}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Két halmaz különleges helyzetben: B részhalmaza A-nak (`subset`), vagy nincs közös elemük (`disjoint`). */
export function TwoSetLayout({
  mode,
  a,
  b,
  maxWidth = 380,
}: {
  mode: 'subset' | 'disjoint';
  a: { label: string; elements: (string | number)[] };
  b: { label: string; elements: (string | number)[] };
  maxWidth?: number;
}) {
  const W = 360;
  const H = 210;
  const join = (els: (string | number)[]) => {
    const out: string[] = [];
    for (let i = 0; i < els.length; i += 3) out.push(els.slice(i, i + 3).join(', '));
    return out;
  };
  const lines = (els: (string | number)[], x: number, y: number) => {
    const ls = join(els);
    return ls.map((t, i) => (
      <text key={i} x={x} y={y - ((ls.length - 1) * 16) / 2 + 5 + i * 16} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e293b">
        {t}
      </text>
    ));
  };
  if (mode === 'subset') {
    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Részhalmaz" style={{ maxWidth }}>
        <ellipse cx={180} cy={112} rx={160} ry={86} fill="#7c3aed" fillOpacity={0.05} stroke="#7c3aed" strokeWidth={2.2} />
        <circle cx={228} cy={114} r={58} fill="#ede9fe" stroke="#4f46e5" strokeWidth={2.2} />
        <text x={70} y={24} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#7c3aed">
          {a.label}
        </text>
        <text x={228} y={50} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4f46e5">
          {b.label}
        </text>
        {lines(a.elements, 100, 118)}
        {lines(b.elements, 228, 118)}
      </svg>
    );
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Diszjunkt halmazok" style={{ maxWidth }}>
      <circle cx={95} cy={115} r={78} fill="#7c3aed" fillOpacity={0.05} stroke="#7c3aed" strokeWidth={2.2} />
      <circle cx={265} cy={115} r={78} fill="#4f46e5" fillOpacity={0.05} stroke="#4f46e5" strokeWidth={2.2} />
      <text x={95} y={26} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#7c3aed">
        {a.label}
      </text>
      <text x={265} y={26} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4f46e5">
        {b.label}
      </text>
      {lines(a.elements, 95, 115)}
      {lines(b.elements, 265, 115)}
    </svg>
  );
}
