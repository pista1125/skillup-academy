/** 11.1 Alapfogalmak, szögek, ponthalmazok – középszintű kvíz ábrái (megoldást nem eláruló, magyar derékszöggel). */

import { hungarianRightAngle } from '../figures';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const LILAC = '#ede9fe';
const ROSE_BG = '#ffe4e6';
const TEAL_BG = '#ccfbf1';
const DARK_PURPLE = '#4c1d95';
const DARK_ROSE = '#9f1239';
const DARK_TEAL = '#115e59';

function arcSector(cx: number, cy: number, r: number, startDeg: number, endDeg: number, stroke: string, fill: string) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(startDeg));
  const y1 = cy + r * Math.sin(rad(startDeg));
  const x2 = cx + r * Math.cos(rad(endDeg));
  const y2 = cy + r * Math.sin(rad(endDeg));
  return (
    <g>
      <path d={`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`} fill={fill} opacity={0.55} />
      <path d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`} fill="none" stroke={stroke} strokeWidth={1.8} />
    </g>
  );
}

/** 1. Párhuzamos egyeneseket metsző szelő: 58° és ismeretlen ? társszög. */
export function KozepParallelQuizFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const p1x = 196;
  const p1y = 56;
  const p2x = 148;
  const p2y = 132;
  return (
    <svg viewBox="0 0 340 176" role="img" aria-label="Párhuzamos egyeneseket metsző szelő, 58 fokos szög és ismeretlen x szög" style={{ maxWidth }}>
      {arcSector(p1x, p1y, 26, -58, 0, PURPLE, LILAC)}
      {arcSector(p2x, p2y, 24, -180, -58, ROSE, ROSE_BG)}

      <line x1={26} y1={p1y} x2={304} y2={p1y} stroke={SLATE} strokeWidth={2.3} />
      <line x1={26} y1={p2y} x2={304} y2={p2y} stroke={SLATE} strokeWidth={2.3} />
      <path d="M 62 51 L 72 56 L 62 61" fill="none" stroke={TEAL} strokeWidth={2} />
      <path d="M 62 127 L 72 132 L 62 137" fill="none" stroke={TEAL} strokeWidth={2} />
      <line x1={224} y1={12} x2={122} y2={172} stroke={INDIGO} strokeWidth={2.3} />

      <text x={312} y={60} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={312} y={136} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>
      <text x={38} y={44} fontSize={12} fontWeight={700} fill={TEAL}>e ∥ f</text>
      <text x={232} y={48} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>58°</text>
      <text x={118} y={118} fontSize={15} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 2. Derékszög (magyar jelöléssel) kettéosztva 34°-ra és ?-re. */
export function KozepRightAngleSplitFig({ maxWidth = 300 }: { maxWidth?: number }) {
  const ox = 72;
  const oy = 136;
  return (
    <svg viewBox="0 0 300 166" role="img" aria-label="Derékszög kettéosztva 34 fokos és ismeretlen szögre" style={{ maxWidth }}>
      {hungarianRightAngle(ox, oy, 0, -1, 1, 0, 22, TEAL, TEAL_BG)}
      {arcSector(ox, oy, 48, -34, 0, PURPLE, LILAC)}
      {arcSector(ox, oy, 40, -90, -34, ROSE, ROSE_BG)}

      <line x1={ox} y1={oy} x2={228} y2={oy} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={ox} y1={oy} x2={ox} y2={24} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={ox} y1={oy} x2={204} y2={47} stroke={INDIGO} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={ox} cy={oy} r={3.5} fill={SLATE} />

      <text x={ox - 16} y={oy + 6} fontSize={13.5} fontWeight={700} fill={SLATE}>O</text>
      <text x={136} y={124} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>34°</text>
      <text x={102} y={84} fontSize={15} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 3. Két párhuzamos közötti töröttvonal: 42° és 35°, középső szög ?. */
export function KozepZigzagParallelFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const ax = 120;
  const ay = 40;
  const cx = 204;
  const cy = 96;
  const bx = 104;
  const by = 152;
  return (
    <svg viewBox="0 0 340 184" role="img" aria-label="Két párhuzamos egyenes közötti töröttvonal 42 fokos és 35 fokos szöggel" style={{ maxWidth }}>
      {arcSector(ax, ay, 28, 0, 34, PURPLE, LILAC)}
      {arcSector(bx, by, 28, -29, 0, PURPLE, LILAC)}
      {arcSector(cx, cy, 24, 151, 214, ROSE, ROSE_BG)}

      <line x1={26} y1={ay} x2={304} y2={ay} stroke={SLATE} strokeWidth={2.3} />
      <line x1={26} y1={by} x2={304} y2={by} stroke={SLATE} strokeWidth={2.3} />
      <path d="M 52 35 L 62 40 L 52 45" fill="none" stroke={TEAL} strokeWidth={2} />
      <path d="M 52 147 L 62 152 L 52 157" fill="none" stroke={TEAL} strokeWidth={2} />

      <polyline points={`${ax},${ay} ${cx},${cy} ${bx},${by}`} fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={3.5} fill={ROSE} />

      <text x={312} y={44} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={312} y={156} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>
      <text x={162} y={56} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>42°</text>
      <text x={152} y={146} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>35°</text>
      <text x={162} y={101} fontSize={15} fontWeight={700} fill={DARK_ROSE}>?</text>
      <text x={214} y={100} fontSize={13.5} fontWeight={700} fill={SLATE}>C</text>
    </svg>
  );
}

/** 4. Szakaszfelező merőleges: AB = 16 cm, PA = 10 cm, PF = ?. */
export function KozepBisectorDistanceFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const ax = 52;
  const bx = 288;
  const y = 136;
  const fx = 170;
  const py = 46;
  return (
    <svg viewBox="0 0 340 174" role="img" aria-label="AB szakasz felezőmerőlegese, PA = 10 cm, AB = 16 cm, PF ismeretlen" style={{ maxWidth }}>
      {hungarianRightAngle(fx, y, 0, -1, 1, 0, 15, PURPLE, LILAC)}
      <line x1={fx} y1={18} x2={fx} y2={164} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="6 4" />
      <line x1={ax} y1={y} x2={bx} y2={y} stroke={SLATE} strokeWidth={2.4} />
      <line x1={fx} y1={py} x2={ax} y2={y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={fx} y1={py} x2={bx} y2={y} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 4" />
      <line x1={fx} y1={py} x2={fx} y2={y} stroke={ROSE} strokeWidth={2.5} />

      <circle cx={ax} cy={y} r={4} fill={SLATE} />
      <circle cx={bx} cy={y} r={4} fill={SLATE} />
      <circle cx={fx} cy={y} r={3.5} fill={PURPLE} />
      <circle cx={fx} cy={py} r={4.2} fill={ROSE} />

      <text x={ax - 12} y={y + 18} fontSize={13.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={bx + 6} y={y + 18} fontSize={13.5} fontWeight={700} fill={SLATE}>B</text>
      <text x={fx - 14} y={y + 18} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>F</text>
      <text x={fx + 10} y={py + 4} fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>P</text>
      <text x={96} y={84} fontSize={13} fontWeight={700} fill={INDIGO}>10 cm</text>
      <text x={fx + 10} y={98} fontSize={15} fontWeight={700} fill={DARK_ROSE}>?</text>
      <text x={fx} y={160} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>AB = 16 cm</text>
    </svg>
  );
}

/** 5. Szögfelező: ∠AOB = 84°, PT₁ ⊥ OA, PT₂ ⊥ OB, ∠OPT₁ = ?. */
export function KozepAngleBisectorFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const ox = 42;
  const oy = 90;
  const rad = (26 * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const px = 232;
  const py = 90;
  const ot = (px - ox) * c;
  const t1x = ox + ot * c;
  const t1y = oy - ot * s;
  const t2x = ox + ot * c;
  const t2y = oy + ot * s;

  return (
    <svg viewBox="0 0 340 180" role="img" aria-label="84 fokos szög szögfelezője és a szárakra bocsátott merőlegesek" style={{ maxWidth }}>
      {arcSector(ox, oy, 32, -26, 26, PURPLE, LILAC)}
      {hungarianRightAngle(t1x, t1y, -c, s, px - t1x, py - t1y, 13, TEAL, TEAL_BG)}
      {hungarianRightAngle(t2x, t2y, -c, -s, px - t2x, py - t2y, 13, TEAL, TEAL_BG)}

      <line x1={ox} y1={oy} x2={ox + 260 * c} y2={oy - 260 * s} stroke={SLATE} strokeWidth={2.3} />
      <line x1={ox} y1={oy} x2={ox + 260 * c} y2={oy + 260 * s} stroke={SLATE} strokeWidth={2.3} />
      <line x1={ox} y1={oy} x2={296} y2={oy} stroke={PURPLE} strokeWidth={2.3} />
      <line x1={px} y1={py} x2={t1x} y2={t1y} stroke={TEAL} strokeWidth={2.1} strokeDasharray="5 3" />
      <line x1={px} y1={py} x2={t2x} y2={t2y} stroke={TEAL} strokeWidth={2.1} strokeDasharray="5 3" />

      <circle cx={ox} cy={oy} r={3.5} fill={SLATE} />
      <circle cx={px} cy={py} r={4.2} fill={PURPLE} />

      <text x={ox - 16} y={oy + 5} fontSize={13.5} fontWeight={700} fill={SLATE}>O</text>
      <text x={px + 10} y={py - 6} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>P</text>
      <text x={t1x - 4} y={t1y - 10} fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>T₁</text>
      <text x={t2x - 4} y={t2y + 18} fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>T₂</text>
      <text x={82} y={76} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>84°</text>
      <text x={202} y={78} fontSize={14} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}
