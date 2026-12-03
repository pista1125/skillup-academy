/** 2.1 A tört értelmezése – altéma-specifikus ábrák (a közösek: '../figures'). */
import type { ReactNode } from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ON = '#ddd6fe';

// ─────────────────────────────────────────────────────────────
// Alakzatok: egyenlő vagy nem egyenlő részekre osztva
// ─────────────────────────────────────────────────────────────

export type ShapeItem = { label?: string; filled?: number[] } & (
  | { kind: 'strips'; widths: number[] }
  | { kind: 'diagonals' }
  | { kind: 'cross'; fx: number; fy: number }
  | { kind: 'circle'; sizes: number[] }
);

function sector(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x1, y1] = p(a1);
  const [x2, y2] = p(a2);
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${x2} ${y2} Z`;
}

/** Alakzatok sorban, betűjellel; mindegyik részekre osztva, a `filled` indexű részek színezve. */
export function ShapeChoices({ items }: { items: ShapeItem[] }) {
  const CW = 118;
  const S = 84;
  const width = items.length * CW + 8;
  const height = S + 44;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Részekre osztott alakzatok" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      {items.map((it, i) => {
        const x0 = 4 + i * CW + (CW - S) / 2;
        const y0 = 8;
        const f = new Set(it.filled ?? []);
        const fill = (k: number) => (f.has(k) ? ON : '#ffffff');
        let body: ReactNode = null;
        if (it.kind === 'strips') {
          const tot = it.widths.reduce((a, b) => a + b, 0);
          let acc = 0;
          body = it.widths.map((w, k) => {
            const x = x0 + (acc / tot) * S;
            acc += w;
            return <rect key={k} x={x} y={y0 + 10} width={(w / tot) * S} height={S - 20} fill={fill(k)} stroke={PURPLE} strokeWidth={1.8} />;
          });
        } else if (it.kind === 'diagonals') {
          const c = [x0 + S / 2, y0 + S / 2];
          const pts = [
            [x0, y0],
            [x0 + S, y0],
            [x0 + S, y0 + S],
            [x0, y0 + S],
          ];
          body = pts.map((p, k) => {
            const q = pts[(k + 1) % 4];
            return <path key={k} d={`M ${p[0]} ${p[1]} L ${q[0]} ${q[1]} L ${c[0]} ${c[1]} Z`} fill={fill(k)} stroke={PURPLE} strokeWidth={1.8} strokeLinejoin="round" />;
          });
        } else if (it.kind === 'cross') {
          const mx = x0 + it.fx * S;
          const my = y0 + it.fy * S;
          const cells = [
            [x0, y0, mx - x0, my - y0],
            [mx, y0, x0 + S - mx, my - y0],
            [mx, my, x0 + S - mx, y0 + S - my],
            [x0, my, mx - x0, y0 + S - my],
          ];
          body = cells.map((c, k) => <rect key={k} x={c[0]} y={c[1]} width={c[2]} height={c[3]} fill={fill(k)} stroke={PURPLE} strokeWidth={1.8} />);
        } else {
          const tot = it.sizes.reduce((a, b) => a + b, 0);
          let acc = 0;
          const cx = x0 + S / 2;
          const cy = y0 + S / 2;
          body = it.sizes.map((s, k) => {
            const a1 = (acc / tot) * 2 * Math.PI;
            acc += s;
            const a2 = (acc / tot) * 2 * Math.PI;
            return <path key={k} d={sector(cx, cy, S / 2, a1, a2)} fill={fill(k)} stroke={PURPLE} strokeWidth={1.8} strokeLinejoin="round" />;
          });
        }
        return (
          <g key={i}>
            {body}
            {it.label && (
              <text x={4 + i * CW + CW / 2} y={S + 34} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
                {it.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Négyzetrács (téglalap kis négyzetekből)
// ─────────────────────────────────────────────────────────────

/**
 * `rows` × `cols` négyzetből álló téglalap. A színezett mezők: `filled` darab soronként balról,
 * vagy `cells` (sorfolytonos indexek). `colGroups`: minden oszlop köré szaggatott keret (egyenlő csoportok).
 */
export function SquareGrid({
  rows,
  cols,
  filled = 0,
  cells,
  colGroups = false,
  byColumn = false,
}: {
  rows: number;
  cols: number;
  filled?: number;
  cells?: number[];
  colGroups?: boolean;
  /** A `filled` mezők oszloponként (felülről lefelé) töltődnek. */
  byColumn?: boolean;
}) {
  const C = 34;
  const P = 8;
  const width = cols * C + 2 * P;
  const height = rows * C + 2 * P;
  const set = new Set(cells ?? []);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Négyzetrács" style={{ maxWidth: Math.min(360, width * 1.3) }}>
      {Array.from({ length: rows * cols }, (_, k) => {
        const i = Math.floor(k / cols);
        const j = k % cols;
        const order = byColumn ? j * rows + i : k;
        const on = cells ? set.has(k) : order < filled;
        return <rect key={k} x={P + j * C} y={P + i * C} width={C} height={C} fill={on ? ON : '#ffffff'} stroke={PURPLE} strokeWidth={1.4} />;
      })}
      <rect x={P} y={P} width={cols * C} height={rows * C} fill="none" stroke={SLATE} strokeWidth={2} />
      {colGroups &&
        Array.from({ length: cols }, (_, j) => (
          <rect key={j} x={P + j * C + 3} y={P + 3} width={C - 6} height={rows * C - 6} rx={5} fill="none" stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
        ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Egy csoport törtrésze: golyók egyenlő csoportokban
// ─────────────────────────────────────────────────────────────

export type GroupTone = 'on' | 'on2' | 'off';

/**
 * `groups` egyenlő csoport, mindegyikben `per` golyó (`perCols` oszlopban).
 * `tones[g]`: a g-edik csoport színe. Ha groups = 1, nincs keret (még nem csoportosított halmaz).
 */
export function DotGroups({ groups, per, perCols, tones = [] }: { groups: number; per: number; perCols: number; tones?: GroupTone[] }) {
  const D = 24;
  const rows = Math.ceil(per / perCols);
  const GW = perCols * D + 12;
  const GH = rows * D + 12;
  const G = groups > 1 ? 12 : 0;
  const width = groups * GW + (groups - 1) * G + 8;
  const height = GH + 8;
  const fills: Record<GroupTone, [string, string]> = { on: ['#a78bfa', PURPLE], on2: ['#a5b4fc', INDIGO], off: ['#ffffff', MUTED] };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Golyók csoportokban" style={{ maxWidth: Math.min(460, width * 1.2) }}>
      {Array.from({ length: groups }, (_, g) => {
        const gx = 4 + g * (GW + G);
        const [fill, stroke] = fills[tones[g] ?? 'off'];
        return (
          <g key={g}>
            {groups > 1 && <rect x={gx} y={4} width={GW} height={GH} rx={8} fill="none" stroke={ROSE} strokeWidth={1.5} strokeDasharray="5 3" />}
            {Array.from({ length: per }, (_, k) => (
              <circle key={k} cx={gx + 6 + (k % perCols) * D + D / 2} cy={10 + Math.floor(k / perCols) * D + D / 2} r={D / 2 - 3} fill={fill} stroke={stroke} strokeWidth={1.6} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Pizzák igazságos elosztása (a tört mint osztás)
// ─────────────────────────────────────────────────────────────

const KID_COLORS = ['#ddd6fe', '#c7d2fe', '#fce7f3', '#d1fae5', '#fef3c7', '#e0f2fe'];
const KIDS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** `pizzas` pizza, mindegyik `kids` szeletre vágva; minden szeletben annak a gyereknek a betűje, aki kapja. */
export function SharingPies({ pizzas, kids }: { pizzas: number; kids: number }) {
  const R = 40;
  const G = 18;
  const width = pizzas * 2 * R + (pizzas - 1) * G + 12;
  const height = 2 * R + 12;
  const step = (2 * Math.PI) / kids;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Pizzák elosztása" style={{ maxWidth: Math.min(460, width * 1.2) }}>
      {Array.from({ length: pizzas }, (_, i) => {
        const cx = 6 + R + i * (2 * R + G);
        const cy = 6 + R;
        return (
          <g key={i}>
            {Array.from({ length: kids }, (_, k) => {
              const mid = (k + 0.5) * step;
              return (
                <g key={k}>
                  <path d={sector(cx, cy, R, k * step, (k + 1) * step)} fill={KID_COLORS[k % 6]} stroke={PURPLE} strokeWidth={1.6} strokeLinejoin="round" />
                  <text x={cx + R * 0.6 * Math.sin(mid)} y={cy - R * 0.6 * Math.cos(mid) + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
                    {KIDS[k % 6]}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Különböző méretű pizzák: a tört az egészhez viszonyít
// ─────────────────────────────────────────────────────────────

/** Pizzák különböző sugárral, alul igazítva; `filled` cikk színezve, alattuk felirat. */
export function SizedPies({ items }: { items: { r: number; parts: number; filled: number; label: string }[] }) {
  const G = 20;
  const maxR = Math.max(...items.map((it) => it.r));
  // cellaszélesség: a kör vagy a felirat, amelyik szélesebb
  const cellW = items.map((it) => Math.max(2 * it.r, it.label.length * 7.4 + 8));
  const width = cellW.reduce((a, w) => a + w, 0) + (items.length - 1) * G + 12;
  const height = 2 * maxR + 40;
  let x = 6;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Különböző méretű pizzák" style={{ maxWidth: Math.min(420, width * 1.2) }}>
      {items.map((it, i) => {
        const cx = x + cellW[i] / 2;
        x += cellW[i] + G;
        const cy = 6 + 2 * maxR - it.r;
        const step = (2 * Math.PI) / it.parts;
        return (
          <g key={i}>
            {Array.from({ length: it.parts }, (_, k) => (
              <path key={k} d={sector(cx, cy, it.r, k * step, (k + 1) * step)} fill={k < it.filled ? ON : '#ffffff'} stroke={PURPLE} strokeWidth={1.6} strokeLinejoin="round" />
            ))}
            <text x={cx} y={2 * maxR + 30} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
              {it.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
