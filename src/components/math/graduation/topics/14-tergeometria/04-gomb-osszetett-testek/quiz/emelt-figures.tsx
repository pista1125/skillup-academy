/** 14.4 Gömb, összetett és hasonló testek – emelt szintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const AMBER_BG = '#fef3c7';
const LILAC = '#ede9fe';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';
const DARK_PURPLE = '#4c1d95';

function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 11,
  color = SLATE,
) {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;
  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;
  const dotX = vx + 0.38 * r * (uAx + uBx);
  const dotY = vy + 0.38 * r * (uAy + uBy);
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Kúp köré írt gömbjének tengelymetszete (r = 6, m = 8, R = ?). */
export function QuizEmeltConeCircumFigure({ maxWidth = 320 }: { maxWidth?: number }) {
  const cx = 160;
  const cy = 116;
  const R = 76;
  const baseY = cy + 36;
  const halfB = Math.sqrt(R * R - 36 * 36);
  const topY = cy - R;

  return (
    <svg
      viewBox="0 0 320 220"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Kúp köré írt gömbjének tengelymetszete r egyenlő 6 és m egyenlő 8 adatokkal"
    >
      <circle cx={cx} cy={cy} r={R} fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={2} />
      <polygon
        points={`${cx},${topY} ${(cx - halfB).toFixed(1)},${baseY} ${(cx + halfB).toFixed(1)},${baseY}`}
        fill="#ffffff"
        fillOpacity={0.85}
        stroke={SLATE}
        strokeWidth={2}
      />
      <line x1={cx} y1={topY} x2={cx} y2={baseY} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={cx + halfB} y2={baseY} stroke={ROSE} strokeWidth={2.2} />
      {rightAngleMark(cx, baseY, cx, topY, cx + halfB, baseY, 11, SLATE)}
      <circle cx={cx} cy={cy} r={3} fill={DARK_ROSE} />
      <text x={cx - 15} y={cy + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        O
      </text>
      <text x={cx + 28} y={cy + 14} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        R = ?
      </text>
      <text x={cx + halfB / 2 - 12} y={baseY + 16} fontSize={12} fontWeight={700} fill={SLATE}>
        r = 6
      </text>
      <text x={cx - halfB - 38} y={cy} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        m = 8
      </text>
    </svg>
  );
}

/** 2. Kúpba írt gömb tengelymetszete (r = 5, m = 12, ρ = ?). */
export function QuizEmeltConeInSphereFigure({ maxWidth = 320 }: { maxWidth?: number }) {
  const cx = 160;
  const topY = 26;
  const baseY = 186;
  const halfB = 64;
  const slant = Math.hypot(halfB, baseY - topY);
  const inR = (halfB * (baseY - topY)) / (halfB + slant);
  const inCy = baseY - inR;
  const dx = halfB;
  const dy = baseY - topY;
  const t = ((inCy - topY) * dy) / (dx * dx + dy * dy);
  const tx = cx + t * dx;
  const ty = topY + t * dy;

  return (
    <svg
      viewBox="0 0 320 216"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Kúpba írt gömb tengelymetszete r egyenlő 5 és m egyenlő 12 adatokkal"
    >
      <polygon
        points={`${cx},${topY} ${cx - halfB},${baseY} ${cx + halfB},${baseY}`}
        fill={EMERALD_BG}
        fillOpacity={0.45}
        stroke={SLATE}
        strokeWidth={2}
      />
      <circle cx={cx} cy={inCy} r={inR} fill="#ffffff" fillOpacity={0.9} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={cx} y1={topY} x2={cx} y2={baseY} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={cx} y1={inCy} x2={tx} y2={ty} stroke={EMERALD} strokeWidth={2.2} />
      {rightAngleMark(tx, ty, cx, inCy, cx + halfB, baseY, 10, SLATE)}
      {rightAngleMark(cx, baseY, cx, topY, cx + halfB, baseY, 10, SLATE)}
      <circle cx={cx} cy={inCy} r={3} fill={DARK_EMERALD} />
      <text x={cx + 12} y={inCy - 8} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        ρ = ?
      </text>
      <text x={cx + halfB / 2 - 12} y={baseY + 16} fontSize={12} fontWeight={700} fill={SLATE}>
        r = 5
      </text>
      <text x={cx - halfB - 38} y={115} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        m = 12
      </text>
    </svg>
  );
}

/** 3. Derékszögű háromszög megforgatása átfogó körül (a = 6, b = 8). */
export function QuizEmeltRotatedTriFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const ax = 54;
  const bx = 286;
  const ty = 104;
  const tx = 138;
  const r = 72;

  return (
    <svg
      viewBox="0 0 340 206"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="6 és 8 cm befogójú derékszögű háromszög megforgatása az átfogója körül"
    >
      <line x1={26} y1={ty} x2={314} y2={ty} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />
      <polygon
        points={`${ax},${ty} ${tx},${ty - r} ${bx},${ty} ${tx},${ty + r}`}
        fill={LILAC}
        fillOpacity={0.5}
        stroke={PURPLE}
        strokeWidth={1.9}
      />
      <polygon
        points={`${ax},${ty} ${tx},${ty - r} ${bx},${ty}`}
        fill={INDIGO_BG}
        fillOpacity={0.8}
        stroke={INDIGO}
        strokeWidth={2.2}
      />
      <line x1={tx} y1={ty} x2={tx} y2={ty - r} stroke={ROSE} strokeWidth={2.2} />
      {rightAngleMark(tx, ty, tx, ty - r, bx, ty, 11, SLATE)}
      {rightAngleMark(tx, ty - r, ax, ty, bx, ty, 12, INDIGO)}
      <text x={82} y={62} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        a = 6
      </text>
      <text x={212} y={62} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        b = 8
      </text>
      <text x={tx + 6} y={ty - r / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        r = ?
      </text>
    </svg>
  );
}

/** 4. Gömbbe írt henger tengelymetszete (R = 5, m = 6, r = ?). */
export function QuizEmeltCylInSphereFigure({ maxWidth = 320 }: { maxWidth?: number }) {
  const cx = 160;
  const cy = 108;
  const R = 78;
  const halfM = 46;
  const r = Math.sqrt(R * R - halfM * halfM);

  return (
    <svg
      viewBox="0 0 320 216"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="5 cm sugarú gömbbe írt 6 cm magasságú henger tengelymetszete"
    >
      <circle cx={cx} cy={cy} r={R} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <rect
        x={cx - r}
        y={cy - halfM}
        width={2 * r}
        height={2 * halfM}
        fill={EMERALD_BG}
        fillOpacity={0.65}
        stroke={EMERALD}
        strokeWidth={2}
      />
      <line x1={cx} y1={cy} x2={cx} y2={cy - halfM} stroke={AMBER} strokeWidth={2} />
      <line x1={cx} y1={cy - halfM} x2={cx + r} y2={cy - halfM} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy - halfM} stroke={ROSE} strokeWidth={2.2} />
      {rightAngleMark(cx, cy - halfM, cx, cy, cx + r, cy - halfM, 11, SLATE)}
      <circle cx={cx} cy={cy} r={3} fill={DARK_INDIGO} />
      <text x={cx + r / 2 - 10} y={cy - halfM - 6} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        r = ?
      </text>
      <text x={cx + r / 2 + 12} y={cy - halfM / 2 + 14} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        R = 5
      </text>
      <text x={cx - r - 40} y={cy + 4} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        m = 6
      </text>
    </svg>
  );
}

/** 5. Gömbszelet / gömbsüveg (R = 10, m = 4). */
export function QuizEmeltSphereCapFigure({ maxWidth = 320 }: { maxWidth?: number }) {
  const cx = 160;
  const cy = 114;
  const R = 78;
  const capM = 34;
  const secY = cy - (R - capM);
  const r = Math.sqrt(R * R - (R - capM) * (R - capM));

  return (
    <svg
      viewBox="0 0 320 216"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="10 cm sugarú gömbből levágott 4 cm magasságú gömbszelet"
    >
      <circle cx={cx} cy={cy} r={R} fill={INDIGO_BG} fillOpacity={0.4} stroke={INDIGO} strokeWidth={1.8} />
      {/* Gömbszelet kitöltés */}
      <path
        d={`M ${(cx - r).toFixed(1)} ${secY} A ${R} ${R} 0 0 1 ${(cx + r).toFixed(1)} ${secY} Z`}
        fill={AMBER_BG}
        fillOpacity={0.85}
        stroke={AMBER}
        strokeWidth={2.2}
      />
      <line x1={cx} y1={cy - R} x2={cx} y2={secY} stroke={ROSE} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={cx + r} y2={secY} stroke={DARK_INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />
      <circle cx={cx} cy={cy} r={3} fill={DARK_INDIGO} />
      <text x={cx + 8} y={cy - R + capM / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        m = 4
      </text>
      <text x={cx + 28} y={cy - 10} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        R = 10
      </text>
      <text x={cx} y={206} textAnchor="middle" fontSize={11.5} fill={DARK_PURPLE} fontWeight={600}>
        Gömbszelet (R = 10, m = 4)
      </text>
    </svg>
  );
}
