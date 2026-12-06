
/** 7.2 Szögek és szögpárok – altéma-specifikus egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

/**
 * Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet).
 */
function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 14,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  /** Irányvektor az 1. szár mentén (SVG képernyő-koordinátákban) */
  ux: number;
  uy: number;
  /** Irányvektor a 2. szár mentén (merőleges az 1.-re) */
  wx: number;
  wy: number;
  r?: number;
  color?: string;
}) {
  const lenU = Math.hypot(ux, uy) || 1;
  const lenW = Math.hypot(wx, wy) || 1;
  const nux = ux / lenU;
  const nuy = uy / lenU;
  const nwx = wx / lenW;
  const nwy = wy / lenW;

  const p1x = vx + r * nux;
  const p1y = vy + r * nuy;
  const p2x = vx + r * nwx;
  const p2y = vy + r * nwy;

  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  const dx = vx + 0.35 * r * (nux + nwx);
  const dy = vy + 0.35 * r * (nuy + nwy);

  return (
    <g data-right-angle="mark">
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={Number(dx.toFixed(2))} cy={Number(dy.toFixed(2))} r={2} fill={color} />
    </g>
  );
}

/** Szögív rajzolása matematikai fokokban (0° = jobbra, 90° = fel, óramutatóval ellentétesen nő). */
function degPt(cx: number, cy: number, r: number, mathDeg: number): [number, number] {
  const rad = (mathDeg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
}

function AngleSector({
  cx,
  cy,
  r,
  startDeg,
  endDeg,
  color,
  fillOpacity = 0.14,
  doubleArc = false,
  label,
  labelR,
}: {
  cx: number;
  cy: number;
  r: number;
  startDeg: number;
  endDeg: number;
  color: string;
  fillOpacity?: number;
  doubleArc?: boolean;
  label?: string;
  labelR?: number;
}) {
  let diff = ((endDeg - startDeg) % 360 + 360) % 360;
  if (diff === 0 && endDeg !== startDeg) diff = 360;
  const largeArc = diff > 180 ? 1 : 0;
  const [x1, y1] = degPt(cx, cy, r, startDeg);
  const [x2, y2] = degPt(cx, cy, r, startDeg + diff);
  const mid = startDeg + diff / 2;
  const [lx, ly] = degPt(cx, cy, labelR ?? r + 15, mid);

  return (
    <g>
      {diff >= 359.9 ? (
        <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity={fillOpacity} stroke={color} strokeWidth={1.8} />
      ) : (
        <>
          <path
            d={`M ${cx.toFixed(2)} ${cy.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`}
            fill={color}
            fillOpacity={fillOpacity}
          />
          <path
            d={`M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${x2.toFixed(2)} ${y2.toFixed(2)}`}
            fill="none"
            stroke={color}
            strokeWidth={1.8}
          />
        </>
      )}
      {doubleArc && diff < 359.9 && (() => {
        const r2 = r + 5;
        const [ax1, ay1] = degPt(cx, cy, r2, startDeg);
        const [ax2, ay2] = degPt(cx, cy, r2, startDeg + diff);
        return (
          <path
            d={`M ${ax1.toFixed(2)} ${ay1.toFixed(2)} A ${r2} ${r2} 0 ${largeArc} 0 ${ax2.toFixed(2)} ${ay2.toFixed(2)}`}
            fill="none"
            stroke={color}
            strokeWidth={1.4}
          />
        );
      })()}
      {label && (
        <text
          x={Number(lx.toFixed(2))}
          y={Number((ly + 4).toFixed(2))}
          textAnchor="middle"
          fontSize={12}
          fontWeight={800}
          fill={color}
          stroke="#ffffff"
          strokeWidth={3}
          paintOrder="stroke"
        >
          {label}
        </text>
      )}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Szögek fajtái (4. o. alap 3-as és 6–8. o. teljes 6-os nézet)
// ─────────────────────────────────────────────────────────────

export function AngleTypesFigure({
  mode = 'full',
  hideDegrees = false,
  ariaText,
  maxWidth = 520,
}: {
  mode?: 'basic' | 'full';
  hideDegrees?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {

  if (mode === 'basic') {
    const W = 510;
    const H = 165;
    const cards = [
      { cx: 45, cy: 112, deg: 42, title: 'Hegyesszög', sub: 'kisebb a derékszögnél', color: EMERALD, isRight: false },
      { cx: 215, cy: 112, deg: 90, title: 'Derékszög', sub: 'mint a füzet sarka', color: INDIGO, isRight: true },
      { cx: 395, cy: 112, deg: 132, title: 'Tompaszög', sub: 'nagyobb a derékszögnél', color: ROSE, isRight: false },
    ];
    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'Hegyesszög, derékszög és tompaszög összehasonlítása'} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {cards.map((c, idx) => {
          const rayLen = 64;
          const [ex, ey] = degPt(c.cx, c.cy, rayLen, c.deg);
          const [ux, uy] = degPt(0, 0, 1, 0);
          const [wx, wy] = degPt(0, 0, 1, c.deg);
          return (
            <g key={idx}>
              <rect x={12 + idx * 166} y={12} width={154} height={140} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
              {!c.isRight ? (
                <AngleSector cx={c.cx} cy={c.cy} r={22} startDeg={0} endDeg={c.deg} color={c.color} />
              ) : (
                <g>
                  <path d={`M ${c.cx} ${c.cy} L ${c.cx + 22} ${c.cy} A 22 22 0 0 0 ${c.cx} ${c.cy - 22} Z`} fill={c.color} fillOpacity={0.14} />
                  <RightAngleMark vx={c.cx} vy={c.cy} ux={ux} uy={uy} wx={wx} wy={wy} r={22} color={c.color} />
                </g>
              )}
              <line x1={c.cx} y1={c.cy} x2={c.cx + rayLen} y2={c.cy} stroke={SLATE} strokeWidth={2.2} />
              <line x1={c.cx} y1={c.cy} x2={ex} y2={ey} stroke={SLATE} strokeWidth={2.2} />
              <circle cx={c.cx} cy={c.cy} r={3.5} fill={c.color} />
              <text x={89 + idx * 166} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill={c.color}>
                {c.title}
              </text>
              <text x={89 + idx * 166} y={138} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
                {c.sub}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  const W = 540;
  const H = 286;
  const items = [
    { x: 14, y: 12, cx: 65, cy: 96, deg: 45, title: 'Hegyesszög', sub: hideDegrees ? '' : '0° < α < 90°', color: EMERALD, kind: 'acute' as const },
    { x: 192, y: 12, cx: 242, cy: 96, deg: 90, title: 'Derékszög', sub: hideDegrees ? '' : 'α = 90°', color: INDIGO, kind: 'right' as const },
    { x: 370, y: 12, cx: 454, cy: 96, deg: 130, title: 'Tompaszög', sub: hideDegrees ? '' : '90° < α < 180°', color: ROSE, kind: 'obtuse' as const },
    { x: 14, y: 150, cx: 93, cy: 222, deg: 180, title: 'Egyenesszög', sub: hideDegrees ? '' : 'α = 180°', color: PURPLE, kind: 'straight' as const },
    { x: 192, y: 150, cx: 268, cy: 208, deg: 245, title: 'Homorúszög', sub: hideDegrees ? '' : '180° < α < 360°', color: AMBER, kind: 'reflex' as const },
    { x: 370, y: 150, cx: 440, cy: 214, deg: 360, title: 'Teljesszög', sub: hideDegrees ? '' : 'α = 360°', color: SLATE, kind: 'full' as const },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'A szögek hat fajtája: hegyesszög, derékszög, tompaszög, egyenesszög, homorúszög, teljesszög'} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {items.map((it, idx) => {
        const rayLen = it.kind === 'straight' ? 50 : it.kind === 'reflex' ? 40 : 54;
        const [ex, ey] = degPt(it.cx, it.cy, rayLen, it.deg);
        return (
          <g key={idx}>
            <rect x={it.x} y={it.y} width={158} height={126} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
            {it.kind === 'right' ? (
              <g>
                <path d={`M ${it.cx} ${it.cy} L ${it.cx + 20} ${it.cy} A 20 20 0 0 0 ${it.cx} ${it.cy - 20} Z`} fill={it.color} fillOpacity={0.14} />
                <RightAngleMark vx={it.cx} vy={it.cy} ux={1} uy={0} wx={0} wy={-1} r={20} color={it.color} />
              </g>
            ) : (
              <AngleSector cx={it.cx} cy={it.cy} r={it.kind === 'full' ? 20 : 21} startDeg={0} endDeg={it.deg} color={it.color} />
            )}
            <line x1={it.cx} y1={it.cy} x2={it.cx + rayLen} y2={it.cy} stroke={SLATE} strokeWidth={2} />
            {it.kind !== 'full' && (
              <line x1={it.cx} y1={it.cy} x2={ex} y2={ey} stroke={SLATE} strokeWidth={2} />
            )}
            <circle cx={it.cx} cy={it.cy} r={3.2} fill={it.color} />
            <text x={it.x + 79} y={it.y + 20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={it.color}>
              {it.title}
            </text>
            {it.sub && (
              <text x={it.x + 79} y={it.y + 116} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
                {it.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Egyedi szög vagy összehasonlítás / alakzat szögei (4–8. o.)
// ─────────────────────────────────────────────────────────────

export function SingleAngleFigure({
  ray1Deg = 0,
  ray2Deg = 55,
  arcLabel = '?',
  isRightAngle = false,
  showCornerHelper = false,
  vertexLabel = 'O',
  armLength = 105,
  color = INDIGO,
  secondAngle,
  ariaText,
  maxWidth = 340,
}: {
  ray1Deg?: number;
  ray2Deg?: number;
  arcLabel?: string;
  isRightAngle?: boolean;
  showCornerHelper?: boolean;
  vertexLabel?: string;
  armLength?: number;
  color?: string;
  secondAngle?: { ray1Deg: number; ray2Deg: number; label: string; color?: string; armLength?: number };
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = secondAngle ? 420 : 280;
  const H = 180;
  const cx = secondAngle ? 105 : 130;
  const cy = 128;

  const drawSingle = (
    vx: number,
    vy: number,
    d1: number,
    d2: number,
    len: number,
    col: string,
    lbl: string,
    rightMark: boolean,
    helper: boolean,
    vLbl?: string,
  ) => {
    const [x1, y1] = degPt(vx, vy, len, d1);
    const [x2, y2] = degPt(vx, vy, len, d2);
    const [ux, uy] = degPt(0, 0, 1, d1);
    const [wx, wy] = degPt(0, 0, 1, d2);
    const [hx, hy] = degPt(vx, vy, 58, d1 + 90);
    return (
      <g>
        {helper && (
          <g>
            <line x1={vx} y1={vy} x2={hx} y2={hy} stroke={AMBER} strokeWidth={1.7} strokeDasharray="5 4" />
            <RightAngleMark vx={vx} vy={vy} ux={ux} uy={uy} wx={hx - vx} wy={hy - vy} r={16} color={AMBER} />
          </g>
        )}
        {rightMark ? (
          <RightAngleMark vx={vx} vy={vy} ux={ux} uy={uy} wx={wx} wy={wy} r={18} color={col} />
        ) : (
          <AngleSector cx={vx} cy={vy} r={28} startDeg={d1} endDeg={d2} color={col} label={lbl} labelR={44} />
        )}
        <line x1={vx} y1={vy} x2={x1} y2={y1} stroke={SLATE} strokeWidth={2.3} />
        <line x1={vx} y1={vy} x2={x2} y2={y2} stroke={SLATE} strokeWidth={2.3} />
        <circle cx={vx} cy={vy} r={3.8} fill={col} />
        {vLbl && (
          <text x={vx - 12} y={vy + 16} fontSize={12.5} fontWeight={800} fill={SLATE}>
            {vLbl}
          </text>
        )}
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'Szög ábrázolása'} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {drawSingle(cx, cy, ray1Deg, ray2Deg, armLength, color, arcLabel, isRightAngle, showCornerHelper, vertexLabel)}
      {secondAngle &&
        drawSingle(
          300,
          128,
          secondAngle.ray1Deg,
          secondAngle.ray2Deg,
          secondAngle.armLength ?? 72,
          secondAngle.color ?? EMERALD,
          secondAngle.label,
          false,
          false,
          'P',
        )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Óralap mutatókkal (4. o. és 6–8. o.)
// ─────────────────────────────────────────────────────────────

export function ClockAngleFigure({
  hour,
  minute = 0,
  showRightAngleMark = false,
  showArc = true,
  arcLabel = '?',
  reflexArc = false,
  ariaText,
  maxWidth = 240,
}: {
  hour: number;
  minute?: number;
  showRightAngleMark?: boolean;
  showArc?: boolean;
  arcLabel?: string;
  reflexArc?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 240;
  const H = 240;
  const cx = 120;
  const cy = 120;
  const R = 94;

  // Óra mutatók: 12-es felfelé van (mathDeg = 90°), óramutató járásával egyezően csökken a mathDeg
  const minuteMathDeg = 90 - minute * 6;
  const hourMathDeg = 90 - ((hour % 12) + minute / 60) * 30;

  const [hx, hy] = degPt(cx, cy, 52, hourMathDeg);
  const [mx, my] = degPt(cx, cy, 74, minuteMathDeg);

  // Kisebbik közrezárt szög tartománya
  const a1 = ((hourMathDeg % 360) + 360) % 360;
  const a2 = ((minuteMathDeg % 360) + 360) % 360;
  const ccwDiff = ((a2 - a1) % 360 + 360) % 360;
  let arcStart = a1;
  let arcEnd = a1 + ccwDiff;
  if (!reflexArc && ccwDiff > 180) {
    arcStart = a2;
    arcEnd = a2 + (360 - ccwDiff);
  } else if (reflexArc && ccwDiff < 180) {
    arcStart = a2;
    arcEnd = a2 + (360 - ccwDiff);
  }

  const [ux, uy] = degPt(0, 0, 1, hourMathDeg);
  const [wx, wy] = degPt(0, 0, 1, minuteMathDeg);

  const timeText = `${hour}:${String(minute).padStart(2, '0')}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? `Óralap ${timeText} állásban`} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <circle cx={cx} cy={cy} r={R} fill="#f8fafc" stroke={SLATE} strokeWidth={2.5} />

      {/* Óraosztások */}
      {Array.from({ length: 12 }, (_, idx) => {
        const num = idx === 0 ? 12 : idx;
        const mDeg = 90 - idx * 30;
        const [t1x, t1y] = degPt(cx, cy, R - 7, mDeg);
        const [t2x, t2y] = degPt(cx, cy, R, mDeg);
        const [nx, ny] = degPt(cx, cy, R - 19, mDeg);
        return (
          <g key={num}>
            <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke={SLATE} strokeWidth={1.8} />
            <text x={nx} y={ny + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {num}
            </text>
          </g>
        );
      })}

      {showRightAngleMark ? (
        <RightAngleMark vx={cx} vy={cy} ux={ux} uy={uy} wx={wx} wy={wy} r={18} color={INDIGO} />
      ) : (
        showArc && (
          <AngleSector
            cx={cx}
            cy={cy}
            r={26}
            startDeg={arcStart}
            endDeg={arcEnd}
            color={PURPLE}
            label={arcLabel}
            labelR={40}
          />
        )
      )}

      {/* Óramutató */}
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={SLATE} strokeWidth={4.2} strokeLinecap="round" />
      {/* Percmutató */}
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Szögmérő (6. o. szögleolvasáshoz és méréshez)
// ─────────────────────────────────────────────────────────────

export function ProtractorFigure({
  ray1Deg = 0,
  ray2Deg = 60,
  hideValue = true,
  labelText,
  ariaText,
  maxWidth = 380,
}: {
  ray1Deg?: number;
  ray2Deg?: number;
  hideValue?: boolean;
  labelText?: string;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 380;
  const H = 220;
  const cx = 190;
  const cy = 180;
  const R = 142;

  const [x1, y1] = degPt(cx, cy, R + 16, ray1Deg);
  const [x2, y2] = degPt(cx, cy, R + 16, ray2Deg);
  const shownLabel = labelText ?? (hideValue ? '?' : `${Math.abs(ray2Deg - ray1Deg)}°`);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'Szögmérőn ábrázolt szög leolvasása'} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Szögmérő félkör */}
      <path
        d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`}
        fill="#f8fafc"
        stroke={SLATE}
        strokeWidth={1.8}
      />
      <path
        d={`M ${cx - (R - 42)} ${cy} A ${R - 42} ${R - 42} 0 0 1 ${cx + (R - 42)} ${cy}`}
        fill="none"
        stroke={GRID}
        strokeWidth={1.2}
      />

      {/* Skála beosztások 0°..180° */}
      {Array.from({ length: 37 }, (_, i) => {
        const deg = i * 5;
        const isMajor = deg % 10 === 0;
        const innerR = isMajor ? R - 13 : R - 7;
        const [p1x, p1y] = degPt(cx, cy, innerR, deg);
        const [p2x, p2y] = degPt(cx, cy, R, deg);
        const [lx, ly] = degPt(cx, cy, R - 24, deg);
        return (
          <g key={deg}>
            <line
              x1={p1x}
              y1={p1y}
              x2={p2x}
              y2={p2y}
              stroke={isMajor ? SLATE : MUTED}
              strokeWidth={isMajor ? 1.4 : 0.9}
            />
            {deg % 20 === 0 && (
              <text
                x={lx}
                y={deg === 0 || deg === 180 ? cy - 6 : ly + 3.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={SLATE}
              >
                {deg}
              </text>
            )}
          </g>
        );
      })}

      {/* Szögív és szárak */}
      <AngleSector
        cx={cx}
        cy={cy}
        r={42}
        startDeg={Math.min(ray1Deg, ray2Deg)}
        endDeg={Math.max(ray1Deg, ray2Deg)}
        color={PURPLE}
        label={shownLabel}
        labelR={58}
      />
      <line x1={cx} y1={cy} x2={x1} y2={y1} stroke={ROSE} strokeWidth={2.4} />
      <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={ROSE} strokeWidth={2.4} />
      <circle cx={cx} cy={cy} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Metsző egyenesek: csúcsszögek és mellékszögek
// ─────────────────────────────────────────────────────────────

export function IntersectingAnglesFigure({
  mode = 'cross',
  acuteDeg = 50,
  labels = {},
  rightAngle = false,
  ariaText,
  maxWidth = 360,
}: {
  mode?: 'cross' | 'straight';
  acuteDeg?: number;
  labels?: { top?: string; right?: string; bottom?: string; left?: string };
  rightAngle?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 360;
  const H = mode === 'straight' ? 185 : 220;
  const cx = 180;
  const cy = mode === 'straight' ? 136 : 112;
  const L = 128;

  const [rx1, ry1] = degPt(cx, cy, L, 0);
  const [lx1, ly1] = degPt(cx, cy, L, 180);
  const [tx, ty] = degPt(cx, cy, mode === 'straight' ? 105 : 95, acuteDeg);
  const [bx, by] = degPt(cx, cy, 95, acuteDeg + 180);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'Metsző egyenesek és szögpárok'} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {rightAngle ? (
        <RightAngleMark vx={cx} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={18} color={INDIGO} />
      ) : (
        <>
          {labels.right && (
            <AngleSector cx={cx} cy={cy} r={30} startDeg={0} endDeg={acuteDeg} color={EMERALD} label={labels.right} labelR={48} />
          )}
          {labels.top && (
            <AngleSector
              cx={cx}
              cy={cy}
              r={26}
              startDeg={acuteDeg}
              endDeg={180}
              color={ROSE}
              doubleArc
              label={labels.top}
              labelR={45}
            />
          )}
          {mode === 'cross' && labels.left && (
            <AngleSector
              cx={cx}
              cy={cy}
              r={30}
              startDeg={180}
              endDeg={180 + acuteDeg}
              color={EMERALD}
              label={labels.left}
              labelR={48}
            />
          )}
          {mode === 'cross' && labels.bottom && (
            <AngleSector
              cx={cx}
              cy={cy}
              r={26}
              startDeg={180 + acuteDeg}
              endDeg={360}
              color={ROSE}
              doubleArc
              label={labels.bottom}
              labelR={45}
            />
          )}
        </>
      )}

      {/* Vízszintes egyenes */}
      <line x1={lx1} y1={ly1} x2={rx1} y2={ry1} stroke={SLATE} strokeWidth={2.2} />
      {/* Metsző egyenes vagy félegyenes */}
      <line x1={mode === 'straight' ? cx : bx} y1={mode === 'straight' ? cy : by} x2={tx} y2={ty} stroke={SLATE} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={3.6} fill={SLATE} />
      <text x={rx1 - 8} y={ry1 - 8} fontSize={12} fontStyle="italic" fontWeight={700} fill={MUTED}>
        e
      </text>
      <text x={tx + 8} y={ty + 4} fontSize={12} fontStyle="italic" fontWeight={700} fill={MUTED}>
        f
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Párhuzamos egyeneseket metsző szelő szögpárjai (8. o.)
// ─────────────────────────────────────────────────────────────

export function ParallelTransversalAnglesFigure({
  transversalDeg = 60,
  topLabels = {},
  bottomLabels = {},
  parallelMark = true,
  ariaText,
  maxWidth = 400,
}: {
  transversalDeg?: number;
  topLabels?: { tr?: string; tl?: string; bl?: string; br?: string };
  bottomLabels?: { tr?: string; tl?: string; bl?: string; br?: string };
  parallelMark?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 400;
  const H = 240;
  const yTop = 76;
  const yBot = 168;
  const dy = yBot - yTop;
  const rad = (transversalDeg * Math.PI) / 180;
  const dx = dy / Math.tan(rad);

  const cxTop = 200 + dx / 2;
  const cxBot = 200 - dx / 2;

  const [t1x, t1y] = degPt(cxTop, yTop, 56, transversalDeg);
  const [b1x, b1y] = degPt(cxBot, yBot, 56, transversalDeg + 180);

  const drawAnglesAt = (cx: number, cy: number, lbls: { tr?: string; tl?: string; bl?: string; br?: string }) => (
    <g>
      {lbls.tr && <AngleSector cx={cx} cy={cy} r={24} startDeg={0} endDeg={transversalDeg} color={INDIGO} label={lbls.tr} labelR={40} />}
      {lbls.tl && (
        <AngleSector cx={cx} cy={cy} r={22} startDeg={transversalDeg} endDeg={180} color={ROSE} doubleArc label={lbls.tl} labelR={39} />
      )}
      {lbls.bl && (
        <AngleSector
          cx={cx}
          cy={cy}
          r={24}
          startDeg={180}
          endDeg={180 + transversalDeg}
          color={INDIGO}
          label={lbls.bl}
          labelR={40}
        />
      )}
      {lbls.br && (
        <AngleSector
          cx={cx}
          cy={cy}
          r={22}
          startDeg={180 + transversalDeg}
          endDeg={360}
          color={ROSE}
          doubleArc
          label={lbls.br}
          labelR={39}
        />
      )}
    </g>
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'Két párhuzamos egyenest metsző szelő szögpárjai'} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {drawAnglesAt(cxTop, yTop, topLabels)}
      {drawAnglesAt(cxBot, yBot, bottomLabels)}

      {/* Párhuzamos egyenesek */}
      <line x1={32} y1={yTop} x2={368} y2={yTop} stroke={SLATE} strokeWidth={2.2} />
      <line x1={32} y1={yBot} x2={368} y2={yBot} stroke={SLATE} strokeWidth={2.2} />

      {/* Párhuzamossági nyíljelek */}
      {parallelMark && (
        <g fill="none" stroke={EMERALD} strokeWidth={1.8}>
          <path d={`M 74 ${yTop - 5} L 83 ${yTop} L 74 ${yTop + 5}`} />
          <path d={`M 74 ${yBot - 5} L 83 ${yBot} L 74 ${yBot + 5}`} />
        </g>
      )}

      {/* Metsző szelő */}
      <line x1={b1x} y1={b1y} x2={t1x} y2={t1y} stroke={PURPLE} strokeWidth={2.2} />

      <circle cx={cxTop} cy={yTop} r={3.5} fill={SLATE} />
      <circle cx={cxBot} cy={yBot} r={3.5} fill={SLATE} />

      <text x={356} y={yTop - 9} fontSize={12.5} fontStyle="italic" fontWeight={700} fill={MUTED}>
        e
      </text>
      <text x={356} y={yBot - 9} fontSize={12.5} fontStyle="italic" fontWeight={700} fill={MUTED}>
        f
      </text>
      <text x={t1x + 8} y={t1y + 5} fontSize={12.5} fontStyle="italic" fontWeight={700} fill={PURPLE}>
        m
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Közös csúcsból induló sugarak / összetett szögszámítási alapábra
// ─────────────────────────────────────────────────────────────

export interface RayAngleSpec {
  startDeg: number;
  endDeg: number;
  label?: string;
  color?: string;
  isRight?: boolean;
  doubleArc?: boolean;
  r?: number;
}

export function AngleCalculationDiagramFigure({
  raysDeg,
  sectors,
  straightBaseline = false,
  ariaText,
  maxWidth = 360,
}: {
  /** A közös csúcsból induló félegyenesek szögei (fokban, 0° jobbra, 90° fel) */
  raysDeg: number[];
  /** Kiemelt szögívek / derékszög-jelölések */
  sectors: RayAngleSpec[];
  straightBaseline?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 360;
  const H = straightBaseline ? 200 : 240;
  const cx = 180;
  const cy = straightBaseline ? 152 : 124;
  const L = 112;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'Szögszámítási ábra közös csúcsnál'} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {sectors.map((s, idx) => {
        if (s.isRight) {
          const [ux, uy] = degPt(0, 0, 1, s.startDeg);
          const [wx, wy] = degPt(0, 0, 1, s.endDeg);
          return <RightAngleMark key={idx} vx={cx} vy={cy} ux={ux} uy={uy} wx={wx} wy={wy} r={s.r ?? 18} color={s.color ?? INDIGO} />;
        }
        return (
          <AngleSector
            key={idx}
            cx={cx}
            cy={cy}
            r={s.r ?? 30}
            startDeg={s.startDeg}
            endDeg={s.endDeg}
            color={s.color ?? PURPLE}
            doubleArc={s.doubleArc}
            label={s.label}
            labelR={(s.r ?? 30) + 17}
          />
        );
      })}

      {raysDeg.map((deg, idx) => {
        const [ex, ey] = degPt(cx, cy, L, deg);
        return <line key={idx} x1={cx} y1={cy} x2={ex} y2={ey} stroke={SLATE} strokeWidth={2.2} />;
      })}
      <circle cx={cx} cy={cy} r={3.8} fill={SLATE} />
      <text x={cx - 12} y={cy + 16} fontSize={12} fontWeight={800} fill={MUTED}>
        O
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Sokszög / alakzat szögeinek felismerése (4. o. és általános ábra)
// ─────────────────────────────────────────────────────────────

export interface ShapeAngleCorner {
  /** Csúcsindex, amelynél a szögjelölés van */
  vertexIdx: number;
  kind: 'right' | 'acute' | 'obtuse' | 'arc';
  label?: string;
  color?: string;
}

export function ShapeAnglesFigure({
  points,
  corners = [],
  fill = 'rgba(79, 70, 229, 0.08)',
  stroke = SLATE,
  ariaText,
  maxWidth = 340,
}: {
  points: [number, number][];
  corners?: ShapeAngleCorner[];
  fill?: string;
  stroke?: string;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 340;
  const H = 200;
  const n = points.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText ?? 'Síkidom belső szögeinek jelölése'} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <polygon
        points={points.map(([x, y]) => `${x},${y}`).join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />
      {corners.map((c, idx) => {
        const curr = points[c.vertexIdx];
        const prev = points[(c.vertexIdx - 1 + n) % n];
        const next = points[(c.vertexIdx + 1) % n];
        if (!curr || !prev || !next) return null;
        const [vx, vy] = curr;
        const ux = prev[0] - vx;
        const uy = prev[1] - vy;
        const wx = next[0] - vx;
        const wy = next[1] - vy;
        const col = c.color ?? (c.kind === 'right' ? INDIGO : c.kind === 'acute' ? EMERALD : ROSE);

        if (c.kind === 'right') {
          return <RightAngleMark key={idx} vx={vx} vy={vy} ux={ux} uy={uy} wx={wx} wy={wy} r={15} color={col} />;
        }

        // Belső szög íve: az SVG koordinátákból matematikai fokba konvertálva (y lefelé -> atan2(-dy, dx))
        const a1 = (Math.atan2(-uy, ux) * 180) / Math.PI;
        const a2 = (Math.atan2(-wy, wx) * 180) / Math.PI;
        const diff = ((a2 - a1) % 360 + 360) % 360;
        const start = diff <= 180 ? a1 : a2;
        const end = diff <= 180 ? a1 + diff : a2 + (360 - diff);
        return (
          <AngleSector
            key={idx}
            cx={vx}
            cy={vy}
            r={20}
            startDeg={start}
            endDeg={end}
            color={col}
            label={c.label}
            labelR={32}
          />
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. A szög részei: csúcs, szárak, nyílás / jelölés (4–8. o.)
// ─────────────────────────────────────────────────────────────

export function AnglePartsFigure({
  showNotation = true,
  ariaText = 'A szög részei: csúcs, két szár és a bezárt szög',
  maxWidth = 380,
}: {
  showNotation?: boolean;
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 380;
  const H = 190;
  const cx = 86;
  const cy = 142;
  const L = 190;
  const deg2 = 42;
  const [ax, ay] = degPt(cx, cy, L, 0);
  const [bx, by] = degPt(cx, cy, L, deg2);
  const [paX, paY] = degPt(cx, cy, 132, 0);
  const [pbX, pbY] = degPt(cx, cy, 132, deg2);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      <AngleSector
        cx={cx}
        cy={cy}
        r={46}
        startDeg={0}
        endDeg={deg2}
        color={PURPLE}
        label={showNotation ? 'α' : ''}
        labelR={64}
      />

      {/* Szárak */}
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={SLATE} strokeWidth={2.5} />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={SLATE} strokeWidth={2.5} />

      {/* Pontok: O, A, B */}
      <circle cx={cx} cy={cy} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
      <circle cx={paX} cy={paY} r={3.6} fill={INDIGO} />
      <circle cx={pbX} cy={pbY} r={3.6} fill={INDIGO} />

      <text x={cx - 12} y={cy + 18} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={ROSE}>
        O
      </text>
      <text x={cx - 12} y={cy + 33} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        (csúcs)
      </text>

      <text x={paX} y={paY + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <text x={pbX - 8} y={pbY - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>

      <text x={252} y={132} fontSize={11.5} fontWeight={700} fill={SLATE}>
        szár (OA félegyenes)
      </text>
      <text x={238} y={34} fontSize={11.5} fontWeight={700} fill={SLATE}>
        szár (OB félegyenes)
      </text>
      <text x={182} y={96} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        nyílás (szög)
      </text>

      {showNotation && (
        <text x={20} y={24} fontSize={12} fontWeight={700} fill={MUTED}>
          Jelölés: ∡AOB (a csúcs betűje középen!)
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 10. Fok és szögperc: 1° = 60' és kölcsönvétel (6–8. o.)
// ─────────────────────────────────────────────────────────────

export function DegreeMinuteScaleFigure({
  ariaText = 'Egy fok hatvan szögpercre osztva, és kölcsönvétel kivonáshoz',
  maxWidth = 460,
}: {
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 196;
  const x0 = 42;
  const x1 = 418;
  const yBar = 72;
  const span = x1 - x0;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={20} y={25} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Hatvanas váltószám: 1° = 60′ (szögperc)
      </text>

      {/* Nagyított 1 fokos skála */}
      <line x1={x0} y1={yBar} x2={x1} y2={yBar} stroke={INDIGO} strokeWidth={3} />
      {[0, 15, 30, 45, 60].map((m) => {
        const px = x0 + (m / 60) * span;
        return (
          <g key={m}>
            <line x1={px} y1={yBar - 11} x2={px} y2={yBar + 11} stroke={INDIGO} strokeWidth={2} />
            <text x={px} y={yBar + 26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {m}′
            </text>
          </g>
        );
      })}
      {Array.from({ length: 13 }, (_, i) => {
        const m = i * 5;
        if (m % 15 === 0) return null;
        const px = x0 + (m / 60) * span;
        return <line key={m} x1={px} y1={yBar - 5} x2={px} y2={yBar + 5} stroke={MUTED} strokeWidth={1.2} />;
      })}
      <text x={x0} y={yBar - 17} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        0°
      </text>
      <text x={x1} y={yBar - 17} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        1° = 60′
      </text>

      {/* Kölcsönvételi dobozok (széles kártyák, >24px) */}
      <rect x={24} y={118} width={196} height={60} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={122} y={141} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
        90° = 89° 60′
      </text>
      <text x={122} y={162} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Pótszögnél 1°-ot 60′-re váltunk
      </text>

      <rect x={240} y={118} width={196} height={60} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={338} y={141} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        180° = 179° 60′
      </text>
      <text x={338} y={162} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Mellékszögnél 1°-ot 60′-re váltunk
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 11. Párhuzamos és merőleges szárú szögek (8. o.)
// ─────────────────────────────────────────────────────────────

export function ParallelPerpArmsAnglesFigure({
  ariaText = 'Párhuzamos szárú és merőleges szárú szögek összehasonlítása',
  maxWidth = 500,
}: {
  ariaText?: string;
  maxWidth?: number;
}) {
  const W = 500;
  const H = 224;

  // Bal panel: párhuzamos szárú szögek (50°-os)
  const deg = 50;
  const a1x = 42;
  const a1y = 166;
  const [a1e1x, a1e1y] = degPt(a1x, a1y, 108, 0);
  const [a1e2x, a1e2y] = degPt(a1x, a1y, 104, deg);

  const a2x = 112;
  const a2y = 132;
  const [a2e1x, a2e1y] = degPt(a2x, a2y, 102, 0);
  const [a2e2x, a2e2y] = degPt(a2x, a2y, 92, deg);

  // Jobb panel: merőleges szárú szögek (α = 40°, egyik szár 0°, másik 40°; másik szög szárai 90° és 130°)
  const b1x = 294;
  const b1y = 170;
  const pDeg = 40;
  const [b1e1x, b1e1y] = degPt(b1x, b1y, 152, 0);
  const [b1e2x, b1e2y] = degPt(b1x, b1y, 152, pDeg);

  // Második csúcs feljebb: b2 = (352, 62)
  // Szár 1 függőlegesen lefelé (270°): metszi a vízszintes b1 szárat (352, 170)-nél -> derékszög!
  const b2x = 352;
  const b2y = 62;
  // Szár 2: merőleges a 40°-os szárra (irány 310°), talppont f a 40°-os száron:
  const rad = (pDeg * Math.PI) / 180;
  const dirX = Math.cos(rad);
  const dirY = -Math.sin(rad);
  const proj = (b2x - b1x) * dirX + (b2y - b1y) * dirY;
  const fx = b1x + proj * dirX;
  const fy = b1y + proj * dirY;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaText} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />

      {/* Bal panel: Párhuzamos szárú szögek */}
      <rect x={14} y={14} width={228} height={196} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.1} />
      <text x={128} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Párhuzamos szárú szögek
      </text>

      <AngleSector cx={a1x} cy={a1y} r={28} startDeg={0} endDeg={deg} color={INDIGO} label="α" labelR={42} />
      <AngleSector cx={a2x} cy={a2y} r={26} startDeg={0} endDeg={deg} color={EMERALD} label="β" labelR={40} />

      <line x1={a1x} y1={a1y} x2={a1e1x} y2={a1e1y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={a1x} y1={a1y} x2={a1e2x} y2={a1e2y} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={a1x} cy={a1y} r={3.5} fill={INDIGO} />

      <line x1={a2x} y1={a2y} x2={a2e1x} y2={a2e1y} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={a2x} y1={a2y} x2={a2e2x} y2={a2e2y} stroke={EMERALD} strokeWidth={2.2} />
      <circle cx={a2x} cy={a2y} r={3.5} fill={EMERALD} />

      <text x={128} y={196} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        α = β (vagy α + β = 180°)
      </text>

      {/* Jobb panel: Merőleges szárú szögek */}
      <rect x={258} y={14} width={228} height={196} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.1} />
      <text x={372} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Merőleges szárú szögek
      </text>

      <AngleSector cx={b1x} cy={b1y} r={30} startDeg={0} endDeg={pDeg} color={INDIGO} label="α" labelR={45} />
      <AngleSector cx={b2x} cy={b2y} r={24} startDeg={270} endDeg={310} color={ROSE} label="β" labelR={39} />

      {/* Első szög szárai */}
      <line x1={b1x} y1={b1y} x2={b1e1x} y2={b1e1y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={b1x} y1={b1y} x2={b1e2x} y2={b1e2y} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={b1x} cy={b1y} r={3.5} fill={INDIGO} />

      {/* Második szög szárai (merőlegesek az elsőre) */}
      <line x1={b2x} y1={b2y} x2={b2x} y2={b1y} stroke={ROSE} strokeWidth={2.2} />
      <line x1={b2x} y1={b2y} x2={fx} y2={fy} stroke={ROSE} strokeWidth={2.2} />
      <circle cx={b2x} cy={b2y} r={3.5} fill={ROSE} />

      {/* Magyar derékszög-jelölések a két talppontnál */}
      <RightAngleMark vx={b2x} vy={b1y} ux={-1} uy={0} wx={0} wy={-1} r={12} color={SLATE} />
      <RightAngleMark vx={fx} vy={fy} ux={dirX} uy={dirY} wx={b2x - fx} wy={b2y - fy} r={12} color={SLATE} />

      <text x={372} y={196} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        α = β (mindkettő hegyes)
      </text>
    </svg>
  );
}
