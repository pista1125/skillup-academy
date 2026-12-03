/** 2.3 Törtek összehasonlítása és sorba rendezése – altéma-specifikus SVG-ábrák (a közösek: '../figures'). */
import type { Lbl } from '../figures';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ON = '#ddd6fe';
const ON2 = '#c7d2fe';
const REST = '#ffe4e6';

function SvgLabel({
  lbl,
  x,
  y,
  size = 13,
  color = SLATE,
  anchor = 'middle',
}: {
  lbl: Lbl;
  x: number;
  y: number;
  size?: number;
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  if (typeof lbl === 'string') {
    return (
      <text x={x} y={y + size * 0.36} textAnchor={anchor} fontSize={size} fontWeight={700} fill={color}>
        {lbl}
      </text>
    );
  }
  const fw = Math.max(String(lbl.n).length, String(lbl.d).length) * size * 0.62 + 6;
  const pre = `${lbl.neg ? '−' : ''}${lbl.whole ?? ''}`;
  const preW = pre ? pre.length * size * 0.62 + 2 : 0;
  const total = preW + fw;
  const left = anchor === 'start' ? x : anchor === 'end' ? x - total : x - total / 2;
  const fx = left + preW + fw / 2;
  return (
    <g>
      {pre && (
        <text x={left + preW - 1} y={y + size * 0.36} textAnchor="end" fontSize={size} fontWeight={700} fill={color}>
          {pre}
        </text>
      )}
      <text x={fx} y={y - 3} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.n}
      </text>
      <line x1={fx - fw / 2 + 1} x2={fx + fw / 2 - 1} y1={y} y2={y} stroke={color} strokeWidth={1.5} />
      <text x={fx} y={y + size + 1} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.d}
      </text>
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. CompareBars – szalagok összehasonlítása opcionális 1/2 vagy egyéni segédvonallal
// ─────────────────────────────────────────────────────────────

export interface CompareBarRow {
  parts: number;
  filled: number;
  label?: Lbl;
  /** Ha true, a kitöltetlen maradék rózsaszínnel kiemelve („mennyi hiányzik az egészhez”). */
  highlightRest?: boolean;
  /** Második szín (indigó) az összehasonlítás megkülönböztetéséhez. */
  altColor?: boolean;
}

/**
 * Egymás alatti, azonos hosszúságú szalagok összehasonlításhoz, opcionális függőleges segédvonallal (pl. 1/2).
 */
export function CompareBars({
  rows,
  guideAt,
  guideLabel,
  width = 340,
  rowHeight = 30,
}: {
  rows: CompareBarRow[];
  guideAt?: number;
  guideLabel?: string;
  width?: number;
  rowHeight?: number;
}) {
  const L = rows.some((r) => r.label !== undefined) ? 54 : 10;
  const topPad = guideLabel ? 26 : 10;
  const gap = 14;
  const totalW = L + width + 14;
  const height = topPad + rows.length * rowHeight + (rows.length - 1) * gap + 12;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${height}`}
      role="img"
      aria-label="Törtszalagok összehasonlítása"
      style={{ maxWidth: Math.min(460, totalW * 1.12) }}
    >
      {rows.map((row, i) => {
        const y = topPad + i * (rowHeight + gap);
        const fillOn = row.altColor ? ON2 : ON;
        const strokeOn = row.altColor ? INDIGO : PURPLE;
        return (
          <g key={i}>
            {row.label !== undefined && <SvgLabel lbl={row.label} x={L - 10} y={y + rowHeight / 2} anchor="end" size={13} />}
            {Array.from({ length: row.parts }, (_, k) => {
              const x1 = L + (k * width) / row.parts;
              const w = width / row.parts;
              const isOn = k < row.filled;
              const fill = isOn ? fillOn : row.highlightRest ? REST : '#ffffff';
              const stroke = isOn ? strokeOn : row.highlightRest ? ROSE : PURPLE;
              return <rect key={k} x={x1} y={y} width={w} height={rowHeight} fill={fill} stroke={stroke} strokeWidth={1.6} />;
            })}
          </g>
        );
      })}

      {guideAt !== undefined && (
        <g>
          <line
            x1={L + guideAt * width}
            x2={L + guideAt * width}
            y1={topPad - 6}
            y2={height - 6}
            stroke={ROSE}
            strokeWidth={2}
            strokeDasharray="5 3"
          />
          {guideLabel && (
            <text x={L + guideAt * width} y={15} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
              {guideLabel}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. CrossCompare – két tört keresztbe szorzásos vagy relációs összehasonlítása
// ─────────────────────────────────────────────────────────────

export function CrossCompare({
  left,
  right,
  relation = '?',
  showProducts = false,
}: {
  left: { n: number | string; d: number | string; neg?: boolean };
  right: { n: number | string; d: number | string; neg?: boolean };
  relation?: '<' | '>' | '=' | '?';
  showProducts?: boolean;
}) {
  const width = 320;
  const height = showProducts ? 128 : 88;
  const midY = showProducts ? 74 : 46;
  const lx = 96;
  const rx = 224;
  const mx = 160;

  const leftProd =
    typeof left.n === 'number' && typeof right.d === 'number' ? (left.neg ? -left.n : left.n) * right.d : '';
  const rightProd =
    typeof right.n === 'number' && typeof left.d === 'number' ? (right.neg ? -right.n : right.n) * left.d : '';

  const barW = (n: number | string, d: number | string) => Math.max(String(n).length, String(d).length) * 11 + 16;
  const lbw = barW(left.n, left.d);
  const rbw = barW(right.n, right.d);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Két tört összehasonlítása"
      style={{ maxWidth: 360 }}
    >
      <defs>
        <marker id="cc-arrow-p" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M 0 0.6 L 5.5 3 L 0 5.4 Z" fill={PURPLE} />
        </marker>
        <marker id="cc-arrow-i" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M 0 0.6 L 5.5 3 L 0 5.4 Z" fill={INDIGO} />
        </marker>
      </defs>

      {showProducts && (
        <g>
          <line x1={rx - 18} y1={midY + 18} x2={lx + 18} y2={midY - 18} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" markerEnd="url(#cc-arrow-p)" />
          <line x1={lx + 18} y1={midY + 18} x2={rx - 18} y2={midY - 18} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" markerEnd="url(#cc-arrow-i)" />
          <rect x={lx - 26} y={10} width={52} height={22} rx={7} fill="#f5f3ff" stroke={PURPLE} strokeWidth={1.2} />
          <text x={lx} y={25} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
            {leftProd}
          </text>
          <rect x={rx - 26} y={10} width={52} height={22} rx={7} fill="#eef2ff" stroke={INDIGO} strokeWidth={1.2} />
          <text x={rx} y={25} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
            {rightProd}
          </text>
        </g>
      )}

      {/* Bal tört */}
      {left.neg && (
        <text x={lx - lbw / 2 - 10} y={midY + 6} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
          −
        </text>
      )}
      <text x={lx} y={midY - 8} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {left.n}
      </text>
      <line x1={lx - lbw / 2} x2={lx + lbw / 2} y1={midY} y2={midY} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
      <text x={lx} y={midY + 22} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {left.d}
      </text>

      {/* Relációjel körben */}
      <circle cx={mx} cy={midY} r={16} fill={relation === '?' ? '#fff1f2' : '#f5f3ff'} stroke={relation === '?' ? ROSE : PURPLE} strokeWidth={1.8} />
      <text x={mx} y={midY + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill={relation === '?' ? ROSE : PURPLE}>
        {relation}
      </text>

      {/* Jobb tört */}
      {right.neg && (
        <text x={rx - rbw / 2 - 10} y={midY + 6} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
          −
        </text>
      )}
      <text x={rx} y={midY - 8} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {right.n}
      </text>
      <line x1={rx - rbw / 2} x2={rx + rbw / 2} y1={midY} y2={midY} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
      <text x={rx} y={midY + 22} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {right.d}
      </text>
    </svg>
  );
}
