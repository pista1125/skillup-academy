/** 14.4 Gömb, összetett és hasonló testek – középszintű kvíz ábrák (nem spoileresek, magyar derékszög-jelöléssel). */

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
  r = 12,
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

/** 1. Gömb síkmetszet (R = 10 cm, d = 6 cm, r = ?). */
export function QuizKozepSphereSliceFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 170;
  const cy = 115;
  const R = 82;
  const d = 46;
  const r = Math.sqrt(R * R - d * d);
  const secY = cy - d;

  return (
    <svg
      viewBox="0 0 340 220"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="10 cm sugarú gömb síkmetszete a középponttól 6 cm távolságra"
    >
      <circle cx={cx} cy={cy} r={R} fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={2} />
      <ellipse cx={cx} cy={secY} rx={r} ry={14} fill={EMERALD_BG} fillOpacity={0.75} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={cx} y1={cy} x2={cx} y2={secY} stroke={AMBER} strokeWidth={2.2} />
      <line x1={cx} y1={secY} x2={cx + r} y2={secY} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={cx + r} y2={secY} stroke={ROSE} strokeWidth={2.2} />
      {rightAngleMark(cx, secY, cx, cy, cx + r, secY, 12, SLATE)}
      <circle cx={cx} cy={cy} r={3} fill={DARK_INDIGO} />
      <text x={cx - 16} y={cy + 14} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        O
      </text>
      <text x={cx - 38} y={cy - d / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        d = 6
      </text>
      <text x={cx + r / 2 - 10} y={secY - 6} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        r = ?
      </text>
      <text x={cx + r / 2 + 10} y={cy - d / 2 + 16} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        R = 10
      </text>
    </svg>
  );
}

/** 2. Kapszula (henger + 2 félgömb): r = 3 cm, m = 8 cm. */
export function QuizKozepCapsuleFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const cy = 96;
  const r = 42;
  const leftX = 112;
  const rightX = 248;

  return (
    <svg
      viewBox="0 0 360 190"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Kapszula alakú test: 3 cm sugarú, 8 cm hosszú henger két végén egy-egy félgömbbel"
    >
      {/* Bal félgömb */}
      <path
        d={`M ${leftX} ${cy - r} A ${r} ${r} 0 0 0 ${leftX} ${cy + r} Z`}
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth={2}
      />
      {/* Jobb félgömb */}
      <path
        d={`M ${rightX} ${cy - r} A ${r} ${r} 0 0 1 ${rightX} ${cy + r} Z`}
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth={2}
      />
      {/* Középső henger */}
      <rect
        x={leftX}
        y={cy - r}
        width={rightX - leftX}
        height={2 * r}
        fill={INDIGO_BG}
        stroke={INDIGO}
        strokeWidth={2}
      />
      {/* Belső körlapok szaggatottan */}
      <line x1={leftX} y1={cy - r} x2={leftX} y2={cy + r} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={rightX} y1={cy - r} x2={rightX} y2={cy + r} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      {/* Sugár */}
      <line x1={leftX} y1={cy} x2={leftX} y2={cy - r} stroke={ROSE} strokeWidth={2} />
      <circle cx={leftX} cy={cy} r={2.8} fill={DARK_ROSE} />
      <text x={leftX - 38} y={cy - 14} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        r = 3
      </text>
      <text x={(leftX + rightX) / 2} y={cy + r + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        m = 8 cm
      </text>
      <text x={180} y={30} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_PURPLE}>
        Henger + két félgömb
      </text>
    </svg>
  );
}

/** 3. Hengerből kivájt kúp (r = 3 cm, m = 4 cm). */
export function QuizKozepHollowCylinderFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 170;
  const r = 56;
  const topY = 42;
  const botY = 166;

  return (
    <svg
      viewBox="0 0 340 200"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="3 cm sugarú és 4 cm magasságú hengerből kivájt azonos sugarú és magasságú kúp"
    >
      <path
        d={`M ${cx - r} ${topY} L ${cx - r} ${botY} A ${r} 13 0 0 0 ${cx + r} ${botY} L ${cx + r} ${topY} Z`}
        fill={INDIGO_BG}
        fillOpacity={0.7}
        stroke={INDIGO}
        strokeWidth={2}
      />
      <polygon
        points={`${cx - r},${topY} ${cx + r},${topY} ${cx},${botY}`}
        fill={AMBER_BG}
        fillOpacity={0.85}
        stroke={AMBER}
        strokeWidth={1.9}
        strokeDasharray="5 3"
      />
      <ellipse cx={cx} cy={topY} rx={r} ry={13} fill="#ffffff" fillOpacity={0.85} stroke={ROSE} strokeWidth={1.9} />
      <line x1={cx} y1={topY} x2={cx + r} y2={topY} stroke={DARK_ROSE} strokeWidth={1.8} />
      <text x={cx + r / 2 - 10} y={topY - 6} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        r = 3
      </text>
      <text x={cx - r - 44} y={(topY + botY) / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        m = 4
      </text>
      <text x={cx} y={botY + 26} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Kivájt kúp (alul zárt henger)
      </text>
    </svg>
  );
}

/** 4. Két hasonló gömb (R₁ és R₂). */
export function QuizKozepSimilarSpheresFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 175"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Két különböző sugarú hasonló gömb összehasonlítása"
    >
      {/* Kis gömb */}
      <circle cx={92} cy={96} r={34} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <line x1={92} y1={96} x2={126} y2={96} stroke={DARK_INDIGO} strokeWidth={1.8} />
      <circle cx={92} cy={96} r={2.6} fill={DARK_INDIGO} />
      <text x={108} y={90} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        r
      </text>
      <text x={92} y={148} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Kis gömb (A₁, V₁)
      </text>

      {/* Nagy gömb */}
      <circle cx={250} cy={82} r={60} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <line x1={250} y1={82} x2={310} y2={82} stroke={DARK_EMERALD} strokeWidth={1.8} />
      <circle cx={250} cy={82} r={2.8} fill={DARK_EMERALD} />
      <text x={274} y={76} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        R = λ·r
      </text>
      <text x={250} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Nagy gömb (A₂, V₂)
      </text>
    </svg>
  );
}

/** 5. 3 darab teniszlabda szorosan egy hengeres dobozban. */
export function QuizKozepTennisTubeFigure({ maxWidth = 300 }: { maxWidth?: number }) {
  const cx = 150;
  const R = 28;
  const topY = 26;
  const botY = topY + 6 * R;

  return (
    <svg
      viewBox="0 0 300 220"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Három azonos sugarú labda szorosan egymás fölött egy hengeres dobozban"
    >
      <rect
        x={cx - R}
        y={topY}
        width={2 * R}
        height={6 * R}
        fill={INDIGO_BG}
        fillOpacity={0.45}
        stroke={INDIGO}
        strokeWidth={2}
      />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={cx}
          cy={topY + R + i * 2 * R}
          r={R - 1}
          fill={AMBER_BG}
          stroke={AMBER}
          strokeWidth={1.8}
        />
      ))}
      <line x1={cx} y1={topY + R} x2={cx + R} y2={topY + R} stroke={DARK_AMBER} strokeWidth={1.8} />
      <text x={cx + R + 12} y={topY + R + 4} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        R
      </text>
      <text x={cx - R - 48} y={(topY + botY) / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        m = 6R
      </text>
    </svg>
  );
}
