import { useId } from 'react';

/**
 * Közös ábrák a próbafelvételi feladataihoz (SVG, max. 480 px széles, világos háttér).
 * Az ábra nem árulhatja el a választ: amit kérdezünk, az nincs ráírva.
 */

const INK = '#334155';
const GRID = '#e2e8f0';
const ACCENT = '#7c3aed';

/** Oszlopdiagram (függőleges oszlopok, egész skála). */
export function BarChart({
  bars,
  yMax,
  yStep = 1,
  xTitle,
  yTitle,
  width = 420,
}: {
  bars: { label: string; value: number }[];
  yMax: number;
  yStep?: number;
  xTitle?: string;
  yTitle?: string;
  width?: number;
}) {
  const H = 260;
  const L = 44;
  const B = 44;
  const T = 26;
  const plotW = width - L - 12;
  const plotH = H - B - T;
  const bw = plotW / bars.length;
  const y = (v: number) => T + plotH - (v / yMax) * plotH;
  const ticks = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep);
  return (
    <svg viewBox={`0 0 ${width} ${H}`} className="w-full h-auto" role="img" aria-label="oszlopdiagram">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={L + plotW} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={L - 6} y={y(t) + 4} fontSize="11" textAnchor="end" fill={INK}>
            {t}
          </text>
        </g>
      ))}
      {bars.map((b, i) => (
        <g key={b.label}>
          <rect x={L + i * bw + bw * 0.18} y={y(b.value)} width={bw * 0.64} height={y(0) - y(b.value)} fill="#a78bfa" stroke={ACCENT} />
          <text x={L + i * bw + bw / 2} y={T + plotH + 16} fontSize="12" textAnchor="middle" fill={INK}>
            {b.label}
          </text>
        </g>
      ))}
      <line x1={L} x2={L} y1={T - 6} y2={y(0)} stroke={INK} />
      <line x1={L} x2={L + plotW} y1={y(0)} y2={y(0)} stroke={INK} />
      {yTitle && (
        <text x={L - 30} y={T - 12} fontSize="11" fill={INK} fontWeight="bold">
          {yTitle}
        </text>
      )}
      {xTitle && (
        <text x={L + plotW / 2} y={H - 6} fontSize="11" textAnchor="middle" fill={INK} fontWeight="bold">
          {xTitle}
        </text>
      )}
    </svg>
  );
}

/** Koordináta-rendszer négyzetráccsal, megjelölt pontokkal és (opcionálisan) sokszöggel. */
export function CoordPlane({
  xMin,
  xMax,
  yMin,
  yMax,
  points = [],
  polygon,
  size = 380,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  points?: { name: string; x: number; y: number; dx?: number; dy?: number }[];
  /** a sokszög csúcsai (a points neveivel) */
  polygon?: string[];
  size?: number;
}) {
  const cols = xMax - xMin;
  const rows = yMax - yMin;
  const u = (size - 30) / Math.max(cols, rows);
  const W = cols * u + 30;
  const H = rows * u + 30;
  const X = (x: number) => 15 + (x - xMin) * u;
  const Y = (y: number) => 15 + (yMax - y) * u;
  const byName = Object.fromEntries(points.map((p) => [p.name, p]));
  const arr = `arr${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="koordináta-rendszer">
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`v${i}`} x1={X(xMin + i)} x2={X(xMin + i)} y1={Y(yMax)} y2={Y(yMin)} stroke={GRID} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`h${i}`} x1={X(xMin)} x2={X(xMax)} y1={Y(yMin + i)} y2={Y(yMin + i)} stroke={GRID} />
      ))}
      <line x1={X(xMin)} x2={X(xMax) + 6} y1={Y(0)} y2={Y(0)} stroke={INK} strokeWidth="1.5" markerEnd={`url(#${arr})`} />
      <line x1={X(0)} x2={X(0)} y1={Y(yMin)} y2={Y(yMax) - 6} stroke={INK} strokeWidth="1.5" markerEnd={`url(#${arr})`} />
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={INK} />
        </marker>
      </defs>
      <text x={X(xMax) + 2} y={Y(0) - 6} fontSize="12" fill={INK} fontStyle="italic">
        x
      </text>
      <text x={X(0) + 6} y={Y(yMax) + 2} fontSize="12" fill={INK} fontStyle="italic">
        y
      </text>
      <text x={X(1)} y={Y(0) + 14} fontSize="11" textAnchor="middle" fill={INK}>
        1
      </text>
      <text x={X(0) - 8} y={Y(1) + 4} fontSize="11" textAnchor="middle" fill={INK}>
        1
      </text>
      <text x={X(0) - 8} y={Y(0) + 14} fontSize="11" textAnchor="middle" fill={INK}>
        0
      </text>
      {polygon && (
        <polygon
          points={polygon.map((n) => `${X(byName[n].x)},${Y(byName[n].y)}`).join(' ')}
          fill="rgba(167,139,250,0.25)"
          stroke={ACCENT}
          strokeWidth="2"
        />
      )}
      {points.map((p) => (
        <g key={p.name}>
          <circle cx={X(p.x)} cy={Y(p.y)} r="3.5" fill={ACCENT} />
          <text x={X(p.x) + (p.dx ?? 6)} y={Y(p.y) + (p.dy ?? -6)} fontSize="13" fontWeight="bold" fill={INK}>
            {p.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Téglatestekből összerakott test ferde (kavalier) vetületben.
 * A dobozokat hátulról előre, alulról felfelé rajzolja (festő-algoritmus): így a takart részek eltűnnek.
 * x = hossz (jobbra), y = mélység (hátrafelé), z = magasság.
 */
export function CuboidSolid({
  boxes,
  unit = 22,
  labels = [],
  width = 420,
}: {
  boxes: { x: number; y: number; z: number; dx: number; dy: number; dz: number }[];
  unit?: number;
  /** méretjelölés két 3D pont közé (pl. „6 cm”) */
  labels?: { from: [number, number, number]; to: [number, number, number]; text: string; off?: [number, number] }[];
  width?: number;
}) {
  const k = 0.5;
  const c = Math.cos(Math.PI / 4) * k;
  const P = (x: number, y: number, z: number): [number, number] => [x * unit + y * unit * c, -z * unit - y * unit * c];
  const all = boxes.flatMap((b) => [P(b.x, b.y, b.z), P(b.x + b.dx, b.y + b.dy, b.z + b.dz)]);
  const minX = Math.min(...all.map((p) => p[0])) - 50;
  const maxX = Math.max(...all.map((p) => p[0])) + 40;
  const minY = Math.min(...all.map((p) => p[1])) - 24;
  const maxY = Math.max(...all.map((p) => p[1])) + 30;
  const pts = (arr: [number, number][]) => arr.map((p) => p.join(',')).join(' ');
  const order = [...boxes].sort((a, b) => b.y - a.y || a.z - b.z || a.x - b.x);
  return (
    <svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} width={width} className="w-full h-auto" role="img" aria-label="test">
      {order.map((b, i) => {
        const { x, y, z, dx, dy, dz } = b;
        const front: [number, number][] = [P(x, y, z), P(x + dx, y, z), P(x + dx, y, z + dz), P(x, y, z + dz)];
        const top: [number, number][] = [P(x, y, z + dz), P(x + dx, y, z + dz), P(x + dx, y + dy, z + dz), P(x, y + dy, z + dz)];
        const side: [number, number][] = [P(x + dx, y, z), P(x + dx, y + dy, z), P(x + dx, y + dy, z + dz), P(x + dx, y, z + dz)];
        return (
          <g key={i} stroke={INK} strokeWidth="1.4" strokeLinejoin="round">
            <polygon points={pts(side)} fill="#c4b5fd" />
            <polygon points={pts(top)} fill="#ede9fe" />
            <polygon points={pts(front)} fill="#ddd6fe" />
          </g>
        );
      })}
      {labels.map((l, i) => {
        const a = P(...l.from);
        const b = P(...l.to);
        const [ox, oy] = l.off ?? [0, 14];
        return (
          <text key={i} x={(a[0] + b[0]) / 2 + ox} y={(a[1] + b[1]) / 2 + oy} fontSize="12" textAnchor="middle" fill={INK} fontWeight="bold">
            {l.text}
          </text>
        );
      })}
    </svg>
  );
}

export const SKETCH_NOTE = '*(Az ábra csak tájékoztató jellegű vázlat, nem pontos méretű.)*';
