/** 11.1 Alapfogalmak, szögek, ponthalmazok – emelt szintű kvíz ábrái (megoldást nem eláruló, magyar derékszöggel). */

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

/** 1. Merőleges szárú szögek: 38°-os hegyesszög és ismeretlen tompaszög ?. */
export function EmeltPerpArmsFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const o1x = 58;
  const o1y = 140;
  const ux = 0.788;
  const uy = -0.616;
  const o2x = 228;
  const o2y = 124;
  const t = (o2x - o1x) * ux + (o2y - o1y) * uy;
  const m2x = o1x + t * ux;
  const m2y = o1y + t * uy;

  return (
    <svg viewBox="0 0 340 176" role="img" aria-label="Merőleges szárú szögek: 38 fokos hegyesszög és ismeretlen tompaszög" style={{ maxWidth }}>
      {arcSector(o1x, o1y, 32, -38, 0, PURPLE, LILAC)}
      {arcSector(o2x, o2y, 24, -90, 52, ROSE, ROSE_BG)}
      {hungarianRightAngle(o2x, o1y, -1, 0, 0, -1, 14, TEAL, TEAL_BG)}
      {hungarianRightAngle(m2x, m2y, -ux, -uy, o2x - m2x, o2y - m2y, 14, TEAL, TEAL_BG)}

      <line x1={o1x} y1={o1y} x2={292} y2={o1y} stroke={SLATE} strokeWidth={2.2} />
      <line x1={o1x} y1={o1y} x2={o1x + 195 * ux} y2={o1y + 195 * uy} stroke={SLATE} strokeWidth={2.2} />
      <line x1={o2x} y1={158} x2={o2x} y2={24} stroke={INDIGO} strokeWidth={2.2} />
      <line
        x1={m2x - 16 * (o2x - m2x) / Math.hypot(o2x - m2x, o2y - m2y)}
        y1={m2y - 16 * (o2y - m2y) / Math.hypot(o2x - m2x, o2y - m2y)}
        x2={o2x + 42 * (o2x - m2x) / Math.hypot(o2x - m2x, o2y - m2y)}
        y2={o2y + 42 * (o2y - m2y) / Math.hypot(o2x - m2x, o2y - m2y)}
        stroke={INDIGO}
        strokeWidth={2.2}
      />

      <text x={102} y={131} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>38°</text>
      <text x={262} y={114} fontSize={15} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 2. Két metsző egyenes (54°) és két szögfelező egyenese (s₁, s₂): e és s₂ szöge = ?. */
export function EmeltTwoBisectorsFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 170;
  const cy = 92;
  // e: vízszintes (0°), f: -54° (felfelé-jobbra)
  // s1: -27°, s2: -117° (vagy +63°)
  const rad = (d: number) => (d * Math.PI) / 180;
  return (
    <svg viewBox="0 0 340 184" role="img" aria-label="54 fokos szöget bezáró két egyenes és a két szögfelező egyenesük" style={{ maxWidth }}>
      {arcSector(cx, cy, 34, -54, 0, PURPLE, LILAC)}
      {arcSector(cx, cy, 26, -180, -117, ROSE, ROSE_BG)}

      {/* e és f */}
      <line x1={32} y1={cy} x2={308} y2={cy} stroke={SLATE} strokeWidth={2.3} />
      <line x1={cx - 108 * Math.cos(rad(54))} y1={cy + 108 * Math.sin(rad(54))} x2={cx + 108 * Math.cos(rad(54))} y2={cy - 108 * Math.sin(rad(54))} stroke={SLATE} strokeWidth={2.3} />

      {/* s1 és s2 */}
      <line x1={cx - 120 * Math.cos(rad(27))} y1={cy + 120 * Math.sin(rad(27))} x2={cx + 120 * Math.cos(rad(27))} y2={cy - 120 * Math.sin(rad(27))} stroke={TEAL} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={cx - 90 * Math.cos(rad(117))} y1={cy - 90 * Math.sin(rad(117))} x2={cx + 90 * Math.cos(rad(117))} y2={cy + 90 * Math.sin(rad(117))} stroke={INDIGO} strokeWidth={2} strokeDasharray="6 4" />
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />

      <text x={312} y={96} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={238} y={24} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>
      <text x={282} y={42} fontSize={13} fontWeight={700} fontStyle="italic" fill={DARK_TEAL}>s₁</text>
      <text x={118} y={22} fontSize={13} fontWeight={700} fontStyle="italic" fill={INDIGO}>s₂</text>
      <text x={218} y={76} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>54°</text>
      <text x={122} y={76} fontSize={15} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 3. Kör és felezőmerőleges metszete: d(O, f) = 8 cm, r = 10 cm, P₁P₂ = ?. */
export function EmeltCompoundCircleBisectorFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const fx = 160;
  const ox = 216;
  const oy = 92;
  const r = 70; // 10 cm arányosan, d = 56 px = 8 cm, félszakasz = sqrt(70²-56²) = 42 px
  return (
    <svg viewBox="0 0 340 184" role="img" aria-label="Szakaszfelező merőleges és kör metszéspontjai: d(O, f) = 8 cm, r = 10 cm" style={{ maxWidth }}>
      {hungarianRightAngle(fx, oy, 1, 0, 0, -1, 13, TEAL, TEAL_BG)}
      <circle cx={ox} cy={oy} r={r} fill={LILAC} fillOpacity={0.28} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={fx} y1={14} x2={fx} y2={170} stroke={SLATE} strokeWidth={2.3} />
      <line x1={ox} y1={oy} x2={fx} y2={oy} stroke={TEAL} strokeWidth={2.1} strokeDasharray="5 3" />
      <line x1={ox} y1={oy} x2={fx} y2={oy - 42} stroke={INDIGO} strokeWidth={2} />

      <circle cx={ox} cy={oy} r={3.8} fill={PURPLE} />
      <circle cx={fx} cy={oy - 42} r={4.5} fill={ROSE} />
      <circle cx={fx} cy={oy + 42} r={4.5} fill={ROSE} />

      <text x={ox + 8} y={oy + 4} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>O</text>
      <text x={fx - 16} y={24} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>
      <text x={fx - 22} y={oy - 38} fontSize={13} fontWeight={700} fill={DARK_ROSE}>P₁</text>
      <text x={fx - 22} y={oy + 48} fontSize={13} fontWeight={700} fill={DARK_ROSE}>P₂</text>
      <text x={188} y={oy + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_TEAL}>8 cm</text>
      <text x={198} y={62} fontSize={12} fontWeight={700} fill={INDIGO}>10 cm</text>
      <text x={118} y={96} fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>P₁P₂ = ?</text>
    </svg>
  );
}

/** 4. Két párhuzamos közötti töröttvonal: felső 30°, középső 115°, alsó ?. */
export function EmeltZigzagThreeLinesFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const ax = 104;
  const ay = 36;
  const cx = 210;
  const cy = 92;
  const bx = 186;
  const by = 150;
  return (
    <svg viewBox="0 0 340 182" role="img" aria-label="Párhuzamos egyenesek közötti töröttvonal 30 és 115 fokos szöggel" style={{ maxWidth }}>
      {arcSector(ax, ay, 30, 0, 28, PURPLE, LILAC)}
      {arcSector(cx, cy, 24, 112, 208, PURPLE, LILAC)}
      {arcSector(bx, by, 26, -68, 0, ROSE, ROSE_BG)}

      <line x1={26} y1={ay} x2={304} y2={ay} stroke={SLATE} strokeWidth={2.3} />
      <line x1={26} y1={by} x2={304} y2={by} stroke={SLATE} strokeWidth={2.3} />
      <path d="M 52 31 L 62 36 L 52 41" fill="none" stroke={TEAL} strokeWidth={2} />
      <path d="M 52 145 L 62 150 L 52 155" fill="none" stroke={TEAL} strokeWidth={2} />

      <polyline points={`${ax},${ay} ${cx},${cy} ${bx},${by}`} fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinejoin="round" />

      <text x={312} y={40} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={312} y={154} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>
      <text x={154} y={52} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>30°</text>
      <text x={164} y={96} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>115°</text>
      <text x={224} y={142} fontSize={15} fontWeight={700} fill={DARK_ROSE}>?</text>
    </svg>
  );
}

/** 5. Két párhuzamos egyenes (d = 12 cm), középvonal g, A ∈ e, k(A; 10 cm): P₁P₂ = ?. */
export function EmeltMidlineCircleFig({ maxWidth = 340 }: { maxWidth?: number }) {
  const ey = 46;
  const gy = 94;
  const fy = 142;
  const ax = 170;
  const r = 80; // d(e,g) = 48 px (= 6 cm), r = 80 px (= 10 cm) -> half chord = 64 px (= 8 cm)
  return (
    <svg viewBox="0 0 340 184" role="img" aria-label="Két párhuzamos egyenes középvonala és az A középpontú kör metszéspontjai" style={{ maxWidth }}>
      {hungarianRightAngle(ax, gy, 0, -1, 1, 0, 13, TEAL, TEAL_BG)}
      <circle cx={ax} cy={ey} r={r} fill={LILAC} fillOpacity={0.22} stroke={PURPLE} strokeWidth={2} />

      <line x1={24} y1={ey} x2={310} y2={ey} stroke={SLATE} strokeWidth={2.2} />
      <line x1={24} y1={gy} x2={310} y2={gy} stroke={TEAL} strokeWidth={2.1} strokeDasharray="6 4" />
      <line x1={24} y1={fy} x2={310} y2={fy} stroke={SLATE} strokeWidth={2.2} />
      <line x1={ax} y1={ey} x2={ax} y2={gy} stroke={TEAL} strokeWidth={1.9} />

      <circle cx={ax} cy={ey} r={4} fill={PURPLE} />
      <circle cx={ax - 64} cy={gy} r={4.5} fill={ROSE} />
      <circle cx={ax + 64} cy={gy} r={4.5} fill={ROSE} />

      <text x={316} y={ey + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={SLATE}>e</text>
      <text x={316} y={gy + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={DARK_TEAL}>g</text>
      <text x={316} y={fy + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={SLATE}>f</text>
      <text x={ax + 8} y={ey - 6} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>A</text>
      <text x={ax - 76} y={gy - 8} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>P₁</text>
      <text x={ax + 68} y={gy - 8} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>P₂</text>
      <text x={ax + 8} y={76} fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>6 cm</text>
      <text x={ax} y={168} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>r = 10 cm, P₁P₂ = ?</text>
    </svg>
  );
}
