import type { ReactNode } from 'react';

/** 9.2 Szögfelező, a beírt kör – egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 13,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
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

/** Kis szögiív két irányvektor között. */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 26,
  color = PURPLE,
  fill = 'rgba(124, 58, 237, 0.14)',
  doubleArc = false,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
  fill?: string;
  doubleArc?: boolean;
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

  const r2 = r - 4.5;
  const q1x = vx + r2 * nux;
  const q1y = vy + r2 * nuy;
  const q2x = vx + r2 * nwx;
  const q2y = vy + r2 * nwy;

  return (
    <g>
      <path
        d={`M ${vx.toFixed(2)} ${vy.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`}
        fill={fill}
        stroke="none"
      />
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
      {doubleArc && (
        <path
          d={`M ${q1x.toFixed(2)} ${q1y.toFixed(2)} A ${r2} ${r2} 0 0 ${sweep} ${q2x.toFixed(2)} ${q2y.toFixed(2)}`}
          fill="none"
          stroke={color}
          strokeWidth={1.4}
        />
      )}
    </g>
  );
}

/** Szakaszon egyenlőségjelölő kis vonások. */
function TickMarks({
  x1,
  y1,
  x2,
  y2,
  count = 1,
  color = EMERALD,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  count?: 0 | 1 | 2;
  color?: string;
}) {
  if (!count) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const gap = 4.5;
  const halfTick = 5;
  const offsets = count === 1 ? [0] : [-gap / 2, gap / 2];

  return (
    <g>
      {offsets.map((off, idx) => {
        const cx = mx + off * tx;
        const cy = my + off * ty;
        return (
          <line
            key={idx}
            x1={cx - halfTick * nx}
            y1={cy - halfTick * ny}
            x2={cx + halfTick * nx}
            y2={cy + halfTick * ny}
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

/**
 * 1. Szögfelező definíciója (egyenlő félszögek) vagy mellékszögek szögfelezői (90°).
 */
export function AngleBisectorDefinitionFigure({
  mode = 'single',
  topLabel = 'α/2',
  bottomLabel = 'α/2',
  showRightAngle = true,
  leftAngleLabel = 'α',
  rightAngleLabel = 'β',
  title,
  footer,
  ariaLabel = 'Szög és szögfelezője egyenlő félszögekkel',
  maxWidth = 440,
}: {
  mode?: 'single' | 'supplementary';
  topLabel?: string;
  bottomLabel?: string;
  showRightAngle?: boolean;
  leftAngleLabel?: string;
  rightAngleLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 236;

  if (mode === 'supplementary') {
    const ox = 220;
    const oy = 186;
    const armLen = 148;
    // Közös elválasztó szár 124° (math deg: 0° = jobbra, nő óramutatóval ellentétesen)
    const theta = (124 * Math.PI) / 180;
    const rayX = ox + armLen * Math.cos(theta);
    const rayY = oy - armLen * Math.sin(theta);

    // f1 bisects 124°..180° -> 152°, f2 bisects 0°..124° -> 62°
    const f1Ang = (152 * Math.PI) / 180;
    const f2Ang = (62 * Math.PI) / 180;
    const f1X = ox + 136 * Math.cos(f1Ang);
    const f1Y = oy - 136 * Math.sin(f1Ang);
    const f2X = ox + 136 * Math.cos(f2Ang);
    const f2Y = oy - 136 * Math.sin(f2Ang);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Mellékszögek szögfelezői merőlegesek egymásra'}
        </text>

        {/* Egyenesszár */}
        <line x1={48} y1={oy} x2={392} y2={oy} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
        {/* Közös szár */}
        <line x1={ox} y1={oy} x2={rayX} y2={rayY} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />

        {/* Szögívek */}
        <AngleArc
          vx={ox}
          vy={oy}
          ux={rayX - ox}
          uy={rayY - oy}
          wx={-1}
          wy={0}
          r={48}
          color={AMBER}
          fill="rgba(217, 119, 6, 0.1)"
        />
        <AngleArc
          vx={ox}
          vy={oy}
          ux={1}
          uy={0}
          wx={rayX - ox}
          wy={rayY - oy}
          r={36}
          color={PURPLE}
          fill="rgba(124, 58, 237, 0.1)"
        />

        {/* f1 és f2 szögfelezők (nyíl nélkül!) */}
        <line x1={ox} y1={oy} x2={f1X} y2={f1Y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 3" />
        <text x={f1X - 10} y={f1Y - 4} textAnchor="end" fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
          f₁
        </text>
        <line x1={ox} y1={oy} x2={f2X} y2={f2Y} stroke={EMERALD} strokeWidth={2.2} strokeDasharray="6 3" />
        <text x={f2X + 8} y={f2Y - 4} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={EMERALD}>
          f₂
        </text>

        {showRightAngle && (
          <RightAngleMark
            vx={ox}
            vy={oy}
            ux={f2X - ox}
            uy={f2Y - oy}
            wx={f1X - ox}
            wy={f1Y - oy}
            r={18}
            color={SLATE}
          />
        )}

        <circle cx={ox} cy={oy} r={4} fill={INDIGO} />
        <text x={ox} y={oy + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          O
        </text>

        <text x={ox - 68} y={oy - 14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={AMBER}>
          {leftAngleLabel}
        </text>
        <text x={ox + 56} y={oy - 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          {rightAngleLabel}
        </text>

        <text x={18} y={222} fontSize={11} fill={MUTED}>
          {footer ?? 'Mivel α + β = 180°, a két szögfelező közti szög α/2 + β/2 = 90° (f₁ ⊥ f₂).'}
        </text>
      </svg>
    );
  }

  // single mode
  const Hs = 248;
  const ox = 86;
  const oy = 192;
  const arm1 = { x: 356, y: 192 }; // 0°
  const arm2Ang = (52 * Math.PI) / 180;
  const arm2 = { x: ox + 175 * Math.cos(arm2Ang), y: oy - 175 * Math.sin(arm2Ang) };
  const bisAng = (26 * Math.PI) / 180;
  const bisEnd = { x: ox + 245 * Math.cos(bisAng), y: oy - 245 * Math.sin(bisAng) };

  return (
    <svg viewBox={`0 0 ${W} ${Hs}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={Hs} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'A szögfelező (f) két egyenlő részre osztja a szöget'}
      </text>

      {/* Félegyenes szárak (szigorúan nyíl nélkül!) */}
      <line x1={ox} y1={oy} x2={arm1.x} y2={arm1.y} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
      <line x1={ox} y1={oy} x2={arm2.x} y2={arm2.y} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />

      {/* Egyenlő szögívek */}
      <AngleArc
        vx={ox}
        vy={oy}
        ux={arm1.x - ox}
        uy={arm1.y - oy}
        wx={bisEnd.x - ox}
        wy={bisEnd.y - oy}
        r={56}
        color={PURPLE}
        fill="rgba(124, 58, 237, 0.12)"
      />
      <AngleArc
        vx={ox}
        vy={oy}
        ux={bisEnd.x - ox}
        uy={bisEnd.y - oy}
        wx={arm2.x - ox}
        wy={arm2.y - oy}
        r={56}
        color={EMERALD}
        fill="rgba(5, 150, 105, 0.12)"
      />

      {/* Szögfelező f (szigorúan nyíl nélkül!) */}
      <line x1={ox} y1={oy} x2={bisEnd.x} y2={bisEnd.y} stroke={ROSE} strokeWidth={2.3} />
      <text x={bisEnd.x + 10} y={bisEnd.y + 4} fontSize={13.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        f
      </text>

      <text x={ox + 82} y={oy - 12} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {bottomLabel}
      </text>
      <text x={ox + 68} y={oy - 44} fontSize={12.5} fontWeight={700} fill={EMERALD}>
        {topLabel}
      </text>

      <circle cx={ox} cy={oy} r={4.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      <text x={ox - 12} y={oy + 14} textAnchor="end" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        O
      </text>
      <text x={arm1.x - 4} y={arm1.y + 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <text x={arm2.x - 10} y={arm2.y - 6} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        B
      </text>

      <text x={18} y={234} fontSize={11} fill={MUTED}>
        {footer ?? 'Az f félegyenes felezi az AOB szöget: ∠AOf = ∠fOB = α / 2.'}
      </text>
    </svg>
  );
}

/**
 * 2. Szögfelező szerkesztése körzővel és vonalzóval.
 */
export function AngleBisectorConstructionFigure({
  showBisector = true,
  title = 'Szögfelező szerkesztése körzővel és vonalzóval',
  footer,
  ariaLabel = 'Szögfelező szerkesztése körívekkel P, Q és M metszéspontokkal',
  maxWidth = 440,
}: {
  showBisector?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 250;
  const ox = 78;
  const oy = 192;
  const ang = (48 * Math.PI) / 180;
  const arm1 = { x: ox + 280, y: oy };
  const arm2 = { x: ox + 195 * Math.cos(ang), y: oy - 195 * Math.sin(ang) };

  const r1 = 96;
  const P = { x: ox + r1, y: oy };
  const Q = { x: ox + r1 * Math.cos(ang), y: oy - r1 * Math.sin(ang) };

  // P és Q középpontú r2 sugarú ívek metszéspontja a felezőn (ang/2 = 24°)
  const bisAng = ang / 2;
  const distOM = 196;
  const M = { x: ox + distOM * Math.cos(bisAng), y: oy - distOM * Math.sin(bisAng) };
  const r2 = Math.hypot(M.x - P.x, M.y - P.y);

  // Ívrészletek P-ből és Q-ból M környékén
  const angPM = Math.atan2(M.y - P.y, M.x - P.x);
  const pArc1 = { x: P.x + r2 * Math.cos(angPM - 0.35), y: P.y + r2 * Math.sin(angPM - 0.35) };
  const pArc2 = { x: P.x + r2 * Math.cos(angPM + 0.35), y: P.y + r2 * Math.sin(angPM + 0.35) };

  const angQM = Math.atan2(M.y - Q.y, M.x - Q.x);
  const qArc1 = { x: Q.x + r2 * Math.cos(angQM - 0.35), y: Q.y + r2 * Math.sin(angQM - 0.35) };
  const qArc2 = { x: Q.x + r2 * Math.cos(angQM + 0.35), y: Q.y + r2 * Math.sin(angQM + 0.35) };

  const bisEnd = { x: ox + 265 * Math.cos(bisAng), y: oy - 265 * Math.sin(bisAng) };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Szárak (nyíl nélkül) */}
      <line x1={ox} y1={oy} x2={arm1.x} y2={arm1.y} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={ox} y1={oy} x2={arm2.x} y2={arm2.y} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />

      {/* 1. lépés köríve O-ból */}
      <path
        d={`M ${(ox + r1 * Math.cos(-0.08)).toFixed(1)} ${(oy - r1 * Math.sin(-0.08)).toFixed(1)} A ${r1} ${r1} 0 0 0 ${(ox + r1 * Math.cos(ang + 0.08)).toFixed(1)} ${(oy - r1 * Math.sin(ang + 0.08)).toFixed(1)}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={1.7}
        strokeDasharray="5 3"
      />

      {/* 2. lépés körívei P-ből és Q-ból */}
      <path
        d={`M ${pArc1.x.toFixed(1)} ${pArc1.y.toFixed(1)} A ${r2.toFixed(1)} ${r2.toFixed(1)} 0 0 1 ${pArc2.x.toFixed(1)} ${pArc2.y.toFixed(1)}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={1.7}
        strokeDasharray="5 3"
      />
      <path
        d={`M ${qArc1.x.toFixed(1)} ${qArc1.y.toFixed(1)} A ${r2.toFixed(1)} ${r2.toFixed(1)} 0 0 1 ${qArc2.x.toFixed(1)} ${qArc2.y.toFixed(1)}`}
        fill="none"
        stroke={AMBER}
        strokeWidth={1.7}
        strokeDasharray="5 3"
      />

      {/* Szögfelező (nyíl nélkül) */}
      {showBisector && (
        <>
          <line x1={ox} y1={oy} x2={bisEnd.x} y2={bisEnd.y} stroke={ROSE} strokeWidth={2.2} />
          <text x={bisEnd.x + 8} y={bisEnd.y + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
            f
          </text>
        </>
      )}

      {/* P, Q, M, O pontok */}
      <circle cx={ox} cy={oy} r={4.2} fill={INDIGO} />
      <text x={ox - 10} y={oy + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        O
      </text>
      <circle cx={P.x} cy={P.y} r={3.8} fill={EMERALD} />
      <text x={P.x} y={P.y + 16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        P
      </text>
      <circle cx={Q.x} cy={Q.y} r={3.8} fill={EMERALD} />
      <text x={Q.x - 10} y={Q.y - 6} textAnchor="end" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        Q
      </text>
      <circle cx={M.x} cy={M.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={M.x + 8} y={M.y - 8} fontSize={12.5} fontWeight={700} fill={ROSE}>
        M
      </text>

      <text x={18} y={236} fontSize={11} fill={MUTED}>
        {footer ?? '1. Ív O-ból (P, Q). 2. Azonos ívek P-ből és Q-ból (M). 3. Húzd meg OM-et!'}
      </text>
    </svg>
  );
}

/**
 * 3. A szögfelező mint ponthalmaz: a szögfelező pontjai egyenlő távol vannak a két száregyenestől.
 */
export function AngleBisectorLocusFigure({
  d1Label = 'd',
  d2Label = 'd',
  showRightAngles = true,
  showEqualTicks = true,
  title = 'A szögfelező pontjai egyenlő távolságra vannak a száraktól',
  footer,
  ariaLabel = 'P pont a szögfelezőn, merőleges távolságai PT1 és PT2 a két szárhoz',
  maxWidth = 440,
}: {
  d1Label?: string;
  d2Label?: string;
  showRightAngles?: boolean;
  showEqualTicks?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 248;
  const ox = 76;
  const oy = 192;
  const ang = (48 * Math.PI) / 180;
  const bisAng = ang / 2;
  const arm1 = { x: ox + 285, y: oy };
  const arm2 = { x: ox + 195 * Math.cos(ang), y: oy - 195 * Math.sin(ang) };
  const bisEnd = { x: ox + 265 * Math.cos(bisAng), y: oy - 265 * Math.sin(bisAng) };

  // P pont a szögfelezőn
  const distOP = 180;
  const P = { x: ox + distOP * Math.cos(bisAng), y: oy - distOP * Math.sin(bisAng) };

  // Merőleges talppontok a két szárra: vetület hossza = distOP * cos(bisAng)
  const proj = distOP * Math.cos(bisAng);
  const T1 = { x: ox + proj, y: oy };
  const T2 = { x: ox + proj * Math.cos(ang), y: oy - proj * Math.sin(ang) };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Szárak */}
      <line x1={ox} y1={oy} x2={arm1.x} y2={arm1.y} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={ox} y1={oy} x2={arm2.x} y2={arm2.y} stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />

      {/* Szögfelező */}
      <line x1={ox} y1={oy} x2={bisEnd.x} y2={bisEnd.y} stroke={ROSE} strokeWidth={2.1} strokeDasharray="6 3" />
      <text x={bisEnd.x + 8} y={bisEnd.y + 4} fontSize={13} fontWeight={700} fontStyle="italic" fill={ROSE}>
        f
      </text>

      {/* Merőleges távolságok PT1 és PT2 */}
      <line x1={P.x} y1={P.y} x2={T1.x} y2={T1.y} stroke={EMERALD} strokeWidth={2} />
      <line x1={P.x} y1={P.y} x2={T2.x} y2={T2.y} stroke={EMERALD} strokeWidth={2} />

      {showEqualTicks && (
        <>
          <TickMarks x1={P.x} y1={P.y} x2={T1.x} y2={T1.y} count={1} color={EMERALD} />
          <TickMarks x1={P.x} y1={P.y} x2={T2.x} y2={T2.y} count={1} color={EMERALD} />
        </>
      )}

      {showRightAngles && (
        <>
          <RightAngleMark vx={T1.x} vy={T1.y} ux={-1} uy={0} wx={P.x - T1.x} wy={P.y - T1.y} r={12} color={EMERALD} />
          <RightAngleMark
            vx={T2.x}
            vy={T2.y}
            ux={ox - T2.x}
            uy={oy - T2.y}
            wx={P.x - T2.x}
            wy={P.y - T2.y}
            r={12}
            color={EMERALD}
          />
        </>
      )}

      <text x={T1.x + 12} y={(P.y + T1.y) / 2 + 4} fontSize={12.5} fontWeight={700} fill={EMERALD}>
        {d1Label}
      </text>
      <text x={(P.x + T2.x) / 2 - 14} y={(P.y + T2.y) / 2 - 10} textAnchor="end" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        {d2Label}
      </text>

      <circle cx={ox} cy={oy} r={4} fill={INDIGO} />
      <text x={ox - 10} y={oy + 14} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        O
      </text>
      <circle cx={T1.x} cy={T1.y} r={3.5} fill={EMERALD} />
      <text x={T1.x} y={T1.y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        T₁
      </text>
      <circle cx={T2.x} cy={T2.y} r={3.5} fill={EMERALD} />
      <text x={T2.x - 10} y={T2.y - 6} textAnchor="end" fontSize={12} fontWeight={700} fill={EMERALD}>
        T₂
      </text>
      <circle cx={P.x} cy={P.y} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={P.x + 8} y={P.y - 8} fontSize={13} fontWeight={700} fill={ROSE}>
        P
      </text>

      <text x={18} y={234} fontSize={11} fill={MUTED}>
        {footer ?? 'Merőleges távolságok: PT₁ ⊥ OA, PT₂ ⊥ OB, és PT₁ = PT₂.'}
      </text>
    </svg>
  );
}

/**
 * 4. Háromszög belső szögfelezői, O beírt kör középpontja és szögszámítás (∠AOB = 90° + γ/2).
 */
export function IncenterTriangleFigure({
  mode = 'incenter',
  showCircle = true,
  showRadii = true,
  showRightAngles = true,
  gammaLabel = 'γ',
  askedAobLabel = '∠AOB = ?',
  title,
  footer,
  ariaLabel = 'Háromszög belső szögfelezői és a beírt kör O középpontja',
  maxWidth = 430,
}: {
  mode?: 'incenter' | 'angle-chasing';
  showCircle?: boolean;
  showRadii?: boolean;
  showRightAngles?: boolean;
  gammaLabel?: string;
  askedAobLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 262;
  const A = { x: 86, y: 204 };
  const B = { x: 344, y: 204 };
  const C = { x: 234, y: 54 };

  const a = Math.hypot(B.x - C.x, B.y - C.y);
  const b = Math.hypot(A.x - C.x, A.y - C.y);
  const c = Math.hypot(A.x - B.x, A.y - B.y);
  const s = (a + b + c) / 2;

  const O = {
    x: (a * A.x + b * B.x + c * C.x) / (a + b + c),
    y: (a * A.y + b * B.y + c * C.y) / (a + b + c),
  };

  // Heron csak a koordináta-geometriai SVG-sugárhoz (belső rajz)
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  const r = area / s;

  // Merőleges talppontok a három oldalra
  const footOn = (P1: { x: number; y: number }, P2: { x: number; y: number }) => {
    const dx = P2.x - P1.x;
    const dy = P2.y - P1.y;
    const t = ((O.x - P1.x) * dx + (O.y - P1.y) * dy) / (dx * dx + dy * dy);
    return { x: P1.x + t * dx, y: P1.y + t * dy };
  };

  const Tc = footOn(A, B);
  const Ta = footOn(B, C);
  const Tb = footOn(C, A);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? (mode === 'incenter' ? 'A belső szögfelezők és a beírt kör (O)' : 'Szögszámítás két szögfelező metszéspontjánál')}
      </text>

      {mode === 'incenter' && showCircle && (
        <circle cx={O.x} cy={O.y} r={r} fill="rgba(5, 150, 105, 0.08)" stroke={EMERALD} strokeWidth={2} />
      )}

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Szögfelezők O-ig (szigorúan nyíl nélkül!) */}
      <line x1={A.x} y1={A.y} x2={O.x} y2={O.y} stroke={ROSE} strokeWidth={1.9} strokeDasharray="5 3" />
      <line x1={B.x} y1={B.y} x2={O.x} y2={O.y} stroke={ROSE} strokeWidth={1.9} strokeDasharray="5 3" />
      {mode === 'incenter' && (
        <line x1={C.x} y1={C.y} x2={O.x} y2={O.y} stroke={ROSE} strokeWidth={1.9} strokeDasharray="5 3" />
      )}

      {mode === 'incenter' && showRadii && (
        <>
          <line x1={O.x} y1={O.y} x2={Tc.x} y2={Tc.y} stroke={EMERALD} strokeWidth={1.7} />
          <line x1={O.x} y1={O.y} x2={Ta.x} y2={Ta.y} stroke={EMERALD} strokeWidth={1.7} />
          <line x1={O.x} y1={O.y} x2={Tb.x} y2={Tb.y} stroke={EMERALD} strokeWidth={1.7} />
          {showRightAngles && (
            <>
              <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
              <RightAngleMark
                vx={Ta.x}
                vy={Ta.y}
                ux={B.x - Ta.x}
                uy={B.y - Ta.y}
                wx={O.x - Ta.x}
                wy={O.y - Ta.y}
                r={10}
                color={EMERALD}
              />
              <RightAngleMark
                vx={Tb.x}
                vy={Tb.y}
                ux={A.x - Tb.x}
                uy={A.y - Tb.y}
                wx={O.x - Tb.x}
                wy={O.y - Tb.y}
                r={10}
                color={EMERALD}
              />
            </>
          )}
          <text x={Tc.x + 8} y={(O.y + Tc.y) / 2 + 4} fontSize={12} fontWeight={700} fill={EMERALD}>
            r
          </text>
        </>
      )}

      {mode === 'angle-chasing' && (
        <>
          <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={O.x - A.x} wy={O.y - A.y} r={26} color={PURPLE} />
          <AngleArc vx={A.x} vy={A.y} ux={O.x - A.x} uy={O.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={26} color={PURPLE} />
          <AngleArc
            vx={B.x}
            vy={B.y}
            ux={O.x - B.x}
            uy={O.y - B.y}
            wx={A.x - B.x}
            wy={A.y - B.y}
            r={26}
            color={AMBER}
            fill="rgba(217, 119, 6, 0.14)"
            doubleArc
          />
          <AngleArc
            vx={B.x}
            vy={B.y}
            ux={C.x - B.x}
            uy={C.y - B.y}
            wx={O.x - B.x}
            wy={O.y - B.y}
            r={26}
            color={AMBER}
            fill="rgba(217, 119, 6, 0.14)"
            doubleArc
          />
          <AngleArc
            vx={C.x}
            vy={C.y}
            ux={A.x - C.x}
            uy={A.y - C.y}
            wx={B.x - C.x}
            wy={B.y - C.y}
            r={24}
            color={EMERALD}
            fill="rgba(5, 150, 105, 0.14)"
          />
          <text x={C.x - 4} y={C.y + 38} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
            {gammaLabel}
          </text>
          <AngleArc
            vx={O.x}
            vy={O.y}
            ux={A.x - O.x}
            uy={A.y - O.y}
            wx={B.x - O.x}
            wy={B.y - O.y}
            r={22}
            color={ROSE}
            fill="rgba(225, 29, 72, 0.14)"
          />
          <text x={O.x} y={O.y + 34} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
            {askedAobLabel}
          </text>
        </>
      )}

      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>

      <circle cx={O.x} cy={O.y} r={4.4} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={O.x + 10} y={O.y - 6} fontSize={13} fontWeight={800} fill={ROSE}>
        O
      </text>

      <text x={18} y={248} fontSize={11} fill={MUTED}>
        {footer ??
          (mode === 'incenter'
            ? 'O mindhárom oldaltól r távolságra van, és mindig belül van.'
            : 'Az A és B csúcsok szögfelezői az O pontban metszik egymást.')}
      </text>
    </svg>
  );
}

/**
 * 5. Háromszög egy szögfelezővel (6. és 8. osztályos szögszámításhoz).
 */
export function BisectorAngleCalcFigure({
  alphaLabel = '70°',
  gammaLabel = '50°',
  askedLabel = '?',
  askedSide = 'left',
  title = 'Szögszámítás háromszög szögfelezőjével',
  footer,
  ariaLabel = 'ABC háromszög a C csúcsnál vagy B csúcsnál húzott szögfelezővel',
  maxWidth = 420,
}: {
  alphaLabel?: string;
  gammaLabel?: string;
  askedLabel?: string;
  askedSide?: 'left' | 'right';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 246;
  const A = { x: 74, y: 196 };
  const B = { x: 346, y: 196 };
  const C = { x: 248, y: 54 };

  // A csúcs szögfelezője metszi BC-t D-ben (belső osztás aránya AC : AB)
  const bLen = Math.hypot(C.x - A.x, C.y - A.y);
  const cLen = Math.hypot(B.x - A.x, B.y - A.y);
  const t = cLen / (bLen + cLen);
  const D = {
    x: B.x + t * (C.x - B.x),
    y: B.y + t * (C.y - B.y),
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.08)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* A-ból induló szögfelező szakasz AD */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={2.2} />

      <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={D.x - A.x} wy={D.y - A.y} r={30} color={PURPLE} />
      <AngleArc vx={A.x} vy={A.y} ux={D.x - A.x} uy={D.y - A.y} wx={C.x - A.x} wy={C.y - A.y} r={30} color={PURPLE} />
      <AngleArc
        vx={C.x}
        vy={C.y}
        ux={A.x - C.x}
        uy={A.y - C.y}
        wx={B.x - C.x}
        wy={B.y - C.y}
        r={24}
        color={EMERALD}
        fill="rgba(5, 150, 105, 0.14)"
      />
      {askedSide === 'left' ? (
        <>
          <AngleArc
            vx={D.x}
            vy={D.y}
            ux={A.x - D.x}
            uy={A.y - D.y}
            wx={B.x - D.x}
            wy={B.y - D.y}
            r={22}
            color={AMBER}
            fill="rgba(217, 119, 6, 0.14)"
          />
          <text x={D.x - 24} y={D.y + 22} textAnchor="end" fontSize={12} fontWeight={700} fill={AMBER}>
            {askedLabel}
          </text>
        </>
      ) : (
        <>
          <AngleArc
            vx={D.x}
            vy={D.y}
            ux={C.x - D.x}
            uy={C.y - D.y}
            wx={A.x - D.x}
            wy={A.y - D.y}
            r={22}
            color={AMBER}
            fill="rgba(217, 119, 6, 0.14)"
          />
          <text x={D.x - 22} y={D.y - 10} textAnchor="end" fontSize={12} fontWeight={700} fill={AMBER}>
            {askedLabel}
          </text>
        </>
      )}

      <text x={A.x + 42} y={A.y - 16} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        α = {alphaLabel}
      </text>
      <text x={C.x - 8} y={C.y + 38} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {gammaLabel}
      </text>

      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={D.x} cy={D.y} r={4} fill={ROSE} />
      <text x={D.x + 10} y={D.y - 4} fontSize={13} fontWeight={700} fill={ROSE}>
        D
      </text>

      <text x={18} y={232} fontSize={11} fill={MUTED}>
        {footer ?? 'Az AD szakasz az A csúcsnál lévő α szöget két egyenlő részre osztja.'}
      </text>
    </svg>
  );
}

/**
 * 6. Két egymást metsző egyenes (e és g) két egymásra merőleges szögfelezője (f₁ ⊥ f₂).
 */
export function IntersectingLinesBisectorsFigure({
  title = 'Két metsző egyenestől egyenlő távol lévő pontok: f₁ ⊥ f₂',
  footer = 'Két metsző egyenes (e, g) szögfelezői két egymásra merőleges egyenest alkotnak.',
  ariaLabel = 'Két metsző egyenes e és g, két egymásra merőleges szögfelezővel f1 és f2, valamint P ponttal',
  maxWidth = 440,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 250;
  const O = { x: 220, y: 132 };

  // e: vízszintes (0°), g: 56°-os egyenes
  const angG = (56 * Math.PI) / 180;
  const gLen = 104;
  const g1 = { x: O.x - gLen * Math.cos(angG), y: O.y + gLen * Math.sin(angG) };
  const g2 = { x: O.x + gLen * Math.cos(angG), y: O.y - gLen * Math.sin(angG) };

  // f1: 28° (hegyesszög felezője), f2: 118° (tompaszög felezője, merőleges f1-re)
  const angF1 = (28 * Math.PI) / 180;
  const angF2 = (118 * Math.PI) / 180;
  const f1Len = 136;
  const f2Len = 96;
  const f1a = { x: O.x - f1Len * Math.cos(angF1), y: O.y + f1Len * Math.sin(angF1) };
  const f1b = { x: O.x + f1Len * Math.cos(angF1), y: O.y - f1Len * Math.sin(angF1) };
  const f2a = { x: O.x - f2Len * Math.cos(angF2), y: O.y + f2Len * Math.sin(angF2) };
  const f2b = { x: O.x + f2Len * Math.cos(angF2), y: O.y - f2Len * Math.sin(angF2) };

  // P pont az f1-en, merőleges talppontjai T1 (e-n) és T2 (g-n)
  const distOP = 104;
  const P = { x: O.x + distOP * Math.cos(angF1), y: O.y - distOP * Math.sin(angF1) };
  const proj = distOP * Math.cos(angF1);
  const T1 = { x: O.x + proj, y: O.y };
  const T2 = { x: O.x + proj * Math.cos(angG), y: O.y - proj * Math.sin(angG) };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* e és g egyenesek */}
      <line x1={52} y1={O.y} x2={388} y2={O.y} stroke={INDIGO} strokeWidth={2.3} strokeLinecap="round" />
      <text x={384} y={O.y + 16} textAnchor="end" fontSize={12.5} fontWeight={700} fontStyle="italic" fill={INDIGO}>
        e
      </text>
      <line x1={g1.x} y1={g1.y} x2={g2.x} y2={g2.y} stroke={INDIGO} strokeWidth={2.3} strokeLinecap="round" />
      <text x={g2.x + 8} y={g2.y + 6} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={INDIGO}>
        g
      </text>

      {/* f1 és f2 szögfelező egyenesek */}
      <line x1={f1a.x} y1={f1a.y} x2={f1b.x} y2={f1b.y} stroke={ROSE} strokeWidth={2} strokeDasharray="6 3" />
      <text x={f1b.x + 8} y={f1b.y + 4} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        f₁
      </text>
      <line x1={f2a.x} y1={f2a.y} x2={f2b.x} y2={f2b.y} stroke={PURPLE} strokeWidth={2} strokeDasharray="6 3" />
      <text x={f2b.x - 10} y={f2b.y + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fontStyle="italic" fill={PURPLE}>
        f₂
      </text>

      {/* Merőlegesség jelölése O-nál (f1 ⊥ f2) */}
      <RightAngleMark
        vx={O.x}
        vy={O.y}
        ux={f1b.x - O.x}
        uy={f1b.y - O.y}
        wx={f2b.x - O.x}
        wy={f2b.y - O.y}
        r={14}
        color={SLATE}
      />

      {/* P merőleges távolságai */}
      <line x1={P.x} y1={P.y} x2={T1.x} y2={T1.y} stroke={EMERALD} strokeWidth={1.9} />
      <line x1={P.x} y1={P.y} x2={T2.x} y2={T2.y} stroke={EMERALD} strokeWidth={1.9} />
      <TickMarks x1={P.x} y1={P.y} x2={T1.x} y2={T1.y} count={1} color={EMERALD} />
      <TickMarks x1={P.x} y1={P.y} x2={T2.x} y2={T2.y} count={1} color={EMERALD} />
      <RightAngleMark vx={T1.x} vy={T1.y} ux={-1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <RightAngleMark
        vx={T2.x}
        vy={T2.y}
        ux={O.x - T2.x}
        uy={O.y - T2.y}
        wx={P.x - T2.x}
        wy={P.y - T2.y}
        r={10}
        color={EMERALD}
      />

      <circle cx={O.x} cy={O.y} r={4} fill={INDIGO} />
      <text x={O.x - 10} y={O.y + 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        O
      </text>
      <circle cx={P.x} cy={P.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={P.x + 8} y={P.y - 6} fontSize={12.5} fontWeight={700} fill={ROSE}>
        P
      </text>
      <circle cx={T1.x} cy={T1.y} r={3.2} fill={EMERALD} />
      <text x={T1.x} y={T1.y + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        T₁
      </text>
      <circle cx={T2.x} cy={T2.y} r={3.2} fill={EMERALD} />
      <text x={T2.x - 10} y={T2.y - 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        T₂
      </text>

      <text x={18} y={236} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 7. Párhuzamos egyenes és szögfelező: váltószögek miatt egyenlő szárú háromszög (EA = ED) keletkezik!
 */
export function ParallelAndBisectorIsoscelesFigure({
  halfAngleLabel = 'α/2',
  eaLabel = 'EA',
  edLabel = 'ED',
  title = 'Párhuzamos egyenes + szögfelező → egyenlő szárú háromszög',
  footer = 'DE ∥ AB miatt váltószögek: ∠EDA = ∠DAB = α/2, így EA = ED (AED egyenlő szárú).',
  ariaLabel = 'ABC háromszög AD szögfelezővel és DE párhuzamossal, amely egyenlő szárú AED háromszöget ad',
  maxWidth = 440,
}: {
  halfAngleLabel?: string;
  eaLabel?: string;
  edLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 254;
  const A = { x: 74, y: 198 };
  const B = { x: 362, y: 198 };
  const C = { x: 204, y: 54 };

  const bLen = Math.hypot(C.x - A.x, C.y - A.y);
  const cLen = Math.hypot(B.x - A.x, B.y - A.y);
  const t = cLen / (bLen + cLen);
  const D = { x: B.x + t * (C.x - B.x), y: B.y + t * (C.y - B.y) };

  // DE || AB (vízszintes) metszi AC-t E-ben
  const tE = (D.y - A.y) / (C.y - A.y);
  const E = { x: A.x + tE * (C.x - A.x), y: D.y };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* ABC háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(79, 70, 229, 0.06)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Kiemelt AED egyenlő szárú háromszög */}
      <polygon
        points={`${A.x},${A.y} ${E.x.toFixed(1)},${E.y.toFixed(1)} ${D.x.toFixed(1)},${D.y.toFixed(1)}`}
        fill="rgba(5, 150, 105, 0.11)"
        stroke="none"
      />

      {/* DE || AB szakasz */}
      <line x1={E.x} y1={E.y} x2={D.x} y2={D.y} stroke={EMERALD} strokeWidth={2.4} />
      {/* EA szakasz kiemelése */}
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={EMERALD} strokeWidth={2.4} />

      {/* AD szögfelező */}
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 3" />

      {/* Egyenlő oldalak jelölése (EA = ED) */}
      <TickMarks x1={A.x} y1={A.y} x2={E.x} y2={E.y} count={2} color={EMERALD} />
      <TickMarks x1={E.x} y1={E.y} x2={D.x} y2={D.y} count={2} color={EMERALD} />

      {/* Egyenlő szögek: ∠DAB, ∠EAD és a váltószög ∠EDA */}
      <AngleArc vx={A.x} vy={A.y} ux={B.x - A.x} uy={B.y - A.y} wx={D.x - A.x} wy={D.y - A.y} r={30} color={PURPLE} />
      <AngleArc vx={A.x} vy={A.y} ux={D.x - A.x} uy={D.y - A.y} wx={E.x - A.x} wy={E.y - A.y} r={30} color={PURPLE} />
      <AngleArc vx={D.x} vy={D.y} ux={E.x - D.x} uy={E.y - D.y} wx={A.x - D.x} wy={A.y - D.y} r={28} color={PURPLE} />

      <text x={A.x + 42} y={A.y - 6} fontSize={11} fontWeight={700} fill={PURPLE}>
        {halfAngleLabel}
      </text>
      <text x={A.x + 26} y={A.y - 34} fontSize={11} fontWeight={700} fill={PURPLE}>
        {halfAngleLabel}
      </text>
      <text x={D.x - 42} y={D.y + 18} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
        {halfAngleLabel}
      </text>

      <text x={(A.x + E.x) / 2 - 14} y={(A.y + E.y) / 2 - 2} textAnchor="end" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {eaLabel}
      </text>
      <text x={(E.x + D.x) / 2} y={E.y - 9} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {edLabel} (DE ∥ AB)
      </text>

      <circle cx={A.x} cy={A.y} r={4} fill={INDIGO} />
      <text x={A.x - 10} y={A.y + 15} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={INDIGO} />
      <text x={B.x + 10} y={B.y + 15} fontSize={13} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={INDIGO} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        C
      </text>
      <circle cx={E.x} cy={E.y} r={4} fill={EMERALD} />
      <text x={E.x - 10} y={E.y - 6} textAnchor="end" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        E
      </text>
      <circle cx={D.x} cy={D.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={D.x + 10} y={D.y - 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
        D
      </text>

      <text x={18} y={240} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 8. A beírt kör érintési pontjai és az érintőszakaszok egyenlősége (ATb = ATc = x, BTa = BTc = y, CTa = CTb = z).
 */
export function IncircleTangentSegmentsFigure({
  xLabel = 'x',
  yLabel = 'y',
  zLabel = 'z',
  title = 'A beírt kör érintési pontjai és az érintőszakaszok egyenlősége',
  footer = 'Egy csúcsból a beírt körhöz húzott két érintőszakasz egyenlő: x, y, z páronként azonosak.',
  ariaLabel = 'ABC háromszög beírt körrel, Ta, Tb, Tc érintési pontokkal és x, y, z érintőszakaszokkal',
  maxWidth = 440,
}: {
  xLabel?: string;
  yLabel?: string;
  zLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 264;
  const A = { x: 82, y: 206 };
  const B = { x: 358, y: 206 };
  const C = { x: 230, y: 54 };

  const a = Math.hypot(B.x - C.x, B.y - C.y);
  const b = Math.hypot(A.x - C.x, A.y - C.y);
  const c = Math.hypot(A.x - B.x, A.y - B.y);
  const s = (a + b + c) / 2;
  const O = {
    x: (a * A.x + b * B.x + c * C.x) / (a + b + c),
    y: (a * A.y + b * B.y + c * C.y) / (a + b + c),
  };
  const r = Math.sqrt(s * (s - a) * (s - b) * (s - c)) / s;

  const footOn = (P1: { x: number; y: number }, P2: { x: number; y: number }) => {
    const dx = P2.x - P1.x;
    const dy = P2.y - P1.y;
    const t = ((O.x - P1.x) * dx + (O.y - P1.y) * dy) / (dx * dx + dy * dy);
    return { x: P1.x + t * dx, y: P1.y + t * dy };
  };

  const Tc = footOn(A, B);
  const Ta = footOn(B, C);
  const Tb = footOn(C, A);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Beírt kör */}
      <circle cx={O.x} cy={O.y} r={r} fill="rgba(5, 150, 105, 0.07)" stroke={EMERALD} strokeWidth={1.9} />

      {/* Merőleges sugarak */}
      <line x1={O.x} y1={O.y} x2={Tc.x} y2={Tc.y} stroke={EMERALD} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={O.x} y1={O.y} x2={Ta.x} y2={Ta.y} stroke={EMERALD} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={O.x} y1={O.y} x2={Tb.x} y2={Tb.y} stroke={EMERALD} strokeWidth={1.4} strokeDasharray="4 3" />

      <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
      <RightAngleMark vx={Ta.x} vy={Ta.y} ux={B.x - Ta.x} uy={B.y - Ta.y} wx={O.x - Ta.x} wy={O.y - Ta.y} r={9} color={EMERALD} />
      <RightAngleMark vx={Tb.x} vy={Tb.y} ux={A.x - Tb.x} uy={A.y - Tb.y} wx={O.x - Tb.x} wy={O.y - Tb.y} r={9} color={EMERALD} />

      {/* Színkódolt érintőszakasz-párok */}
      {/* x-pár: A-ból (INDIGO) */}
      <line x1={A.x} y1={A.y} x2={Tc.x} y2={Tc.y} stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />
      <line x1={A.x} y1={A.y} x2={Tb.x} y2={Tb.y} stroke={INDIGO} strokeWidth={3} strokeLinecap="round" />
      <TickMarks x1={A.x} y1={A.y} x2={Tc.x} y2={Tc.y} count={1} color={INDIGO} />
      <TickMarks x1={A.x} y1={A.y} x2={Tb.x} y2={Tb.y} count={1} color={INDIGO} />

      {/* y-pár: B-ből (PURPLE) */}
      <line x1={B.x} y1={B.y} x2={Tc.x} y2={Tc.y} stroke={PURPLE} strokeWidth={3} strokeLinecap="round" />
      <line x1={B.x} y1={B.y} x2={Ta.x} y2={Ta.y} stroke={PURPLE} strokeWidth={3} strokeLinecap="round" />
      <TickMarks x1={B.x} y1={B.y} x2={Tc.x} y2={Tc.y} count={2} color={PURPLE} />
      <TickMarks x1={B.x} y1={B.y} x2={Ta.x} y2={Ta.y} count={2} color={PURPLE} />

      {/* z-pár: C-ből (AMBER) */}
      <line x1={C.x} y1={C.y} x2={Ta.x} y2={Ta.y} stroke={AMBER} strokeWidth={3} strokeLinecap="round" />
      <line x1={C.x} y1={C.y} x2={Tb.x} y2={Tb.y} stroke={AMBER} strokeWidth={3} strokeLinecap="round" />

      {/* Feliratok x, y, z */}
      <text x={(A.x + Tc.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {xLabel}
      </text>
      <text x={(A.x + Tb.x) / 2 - 14} y={(A.y + Tb.y) / 2} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
        {xLabel}
      </text>
      <text x={(B.x + Tc.x) / 2} y={B.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {yLabel}
      </text>
      <text x={(B.x + Ta.x) / 2 + 14} y={(B.y + Ta.y) / 2} fontSize={12} fontWeight={700} fill={PURPLE}>
        {yLabel}
      </text>
      <text x={(C.x + Tb.x) / 2 - 12} y={(C.y + Tb.y) / 2 - 2} textAnchor="end" fontSize={12} fontWeight={700} fill={AMBER}>
        {zLabel}
      </text>
      <text x={(C.x + Ta.x) / 2 + 12} y={(C.y + Ta.y) / 2 - 2} fontSize={12} fontWeight={700} fill={AMBER}>
        {zLabel}
      </text>

      {/* Csúcsok és érintési pontok */}
      <circle cx={A.x} cy={A.y} r={4} fill={SLATE} />
      <text x={A.x - 10} y={A.y + 16} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
        A
      </text>
      <circle cx={B.x} cy={B.y} r={4} fill={SLATE} />
      <text x={B.x + 10} y={B.y + 16} fontSize={13} fontWeight={700} fill={SLATE}>
        B
      </text>
      <circle cx={C.x} cy={C.y} r={4} fill={SLATE} />
      <text x={C.x} y={C.y - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        C
      </text>

      <circle cx={Tc.x} cy={Tc.y} r={3.6} fill={EMERALD} />
      <text x={Tc.x} y={Tc.y + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        T<tspan dy={3} fontSize={8.5}>c</tspan>
      </text>
      <circle cx={Ta.x} cy={Ta.y} r={3.6} fill={EMERALD} />
      <text x={Ta.x + 14} y={Ta.y - 4} fontSize={11} fontWeight={700} fill={EMERALD}>
        T<tspan dy={3} fontSize={8.5}>a</tspan>
      </text>
      <circle cx={Tb.x} cy={Tb.y} r={3.6} fill={EMERALD} />
      <text x={Tb.x - 14} y={Tb.y - 4} textAnchor="end" fontSize={11} fontWeight={700} fill={EMERALD}>
        T<tspan dy={3} fontSize={8.5}>b</tspan>
      </text>

      <circle cx={O.x} cy={O.y} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={O.x + 10} y={O.y - 4} fontSize={12.5} fontWeight={800} fill={ROSE}>
        O
      </text>

      <text x={18} y={252} fontSize={10.8} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 9. Egyenlő távolság két vagy három egyenestől (utak / szöveges szerkesztési feladat).
 *    - mode="two-roads" (6. o., beírt kör nélkül!): két út találkozása + keresztező ösvény.
 *    - mode="three-roads" (8. o.): három egyenes út által határolt háromszög belsejében az O pont.
 */
export function RoadEquidistantLocusFigure({
  mode = 'two-roads',
  title,
  footer,
  ariaLabel = 'Egyenlő távolságra lévő pont keresése két vagy három egyenes úttól szögfelezővel',
  maxWidth = 440,
}: {
  mode?: 'two-roads' | 'three-roads';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 256;

  if (mode === 'two-roads') {
    const O = { x: 76, y: 196 };
    const ang = (46 * Math.PI) / 180;
    const bisAng = ang / 2;
    const u1End = { x: 380, y: O.y };
    const u2End = { x: O.x + 216 * Math.cos(ang), y: O.y - 216 * Math.sin(ang) };

    // Keresztező ösvény: x = 264
    const pathX = 264;
    const P = { x: pathX, y: O.y - (pathX - O.x) * Math.tan(bisAng) };
    const bisEnd = { x: O.x + 276 * Math.cos(bisAng), y: O.y - 276 * Math.sin(bisAng) };
    const distOP = Math.hypot(P.x - O.x, P.y - O.y);
    const proj = distOP * Math.cos(bisAng);
    const T1 = { x: O.x + proj, y: O.y };
    const T2 = { x: O.x + proj * Math.cos(ang), y: O.y - proj * Math.sin(ang) };

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
        <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
          {title ?? 'Egyenlő távolság két úttól egy adott ösvényen'}
        </text>

        {/* Két út (u1, u2) */}
        <line x1={O.x} y1={O.y} x2={u1End.x} y2={u1End.y} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
        <text x={u1End.x - 4} y={u1End.y + 16} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
          u₁ út
        </text>
        <line x1={O.x} y1={O.y} x2={u2End.x} y2={u2End.y} stroke={INDIGO} strokeWidth={2.5} strokeLinecap="round" />
        <text x={u2End.x - 8} y={u2End.y - 6} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
          u₂ út
        </text>

        {/* Adott ösvény (e) */}
        <line x1={pathX} y1={46} x2={pathX} y2={216} stroke={AMBER} strokeWidth={2.2} />
        <text x={pathX + 8} y={58} fontSize={12} fontWeight={700} fill={AMBER}>
          e ösvény
        </text>

        {/* Szögfelező */}
        <line x1={O.x} y1={O.y} x2={bisEnd.x} y2={bisEnd.y} stroke={ROSE} strokeWidth={2.1} strokeDasharray="6 3" />
        <text x={bisEnd.x + 8} y={bisEnd.y + 4} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
          f
        </text>

        {/* Merőleges távolságok */}
        <line x1={P.x} y1={P.y} x2={T1.x} y2={T1.y} stroke={EMERALD} strokeWidth={2} />
        <line x1={P.x} y1={P.y} x2={T2.x} y2={T2.y} stroke={EMERALD} strokeWidth={2} />
        <TickMarks x1={P.x} y1={P.y} x2={T1.x} y2={T1.y} count={1} color={EMERALD} />
        <TickMarks x1={P.x} y1={P.y} x2={T2.x} y2={T2.y} count={1} color={EMERALD} />
        <RightAngleMark vx={T1.x} vy={T1.y} ux={-1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
        <RightAngleMark vx={T2.x} vy={T2.y} ux={O.x - T2.x} uy={O.y - T2.y} wx={P.x - T2.x} wy={P.y - T2.y} r={11} color={EMERALD} />

        <circle cx={O.x} cy={O.y} r={4} fill={INDIGO} />
        <text x={O.x - 10} y={O.y + 14} textAnchor="end" fontSize={13} fontWeight={700} fill={INDIGO}>
          O
        </text>
        <circle cx={P.x} cy={P.y} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
        <text x={P.x + 10} y={P.y - 6} fontSize={13} fontWeight={800} fill={ROSE}>
          P
        </text>

        <text x={18} y={242} fontSize={10.8} fill={MUTED}>
          {footer ?? 'Az u₁ és u₂ szögfelezője a P pontban metszi az e ösvényt: innen a két út egyenlő messze van.'}
        </text>
      </svg>
    );
  }

  // three-roads mode (8. o.)
  const A = { x: 100, y: 196 };
  const B = { x: 340, y: 196 };
  const C = { x: 228, y: 66 };
  const a = Math.hypot(B.x - C.x, B.y - C.y);
  const b = Math.hypot(A.x - C.x, A.y - C.y);
  const c = Math.hypot(A.x - B.x, A.y - B.y);
  const s = (a + b + c) / 2;
  const O = {
    x: (a * A.x + b * B.x + c * C.x) / (a + b + c),
    y: (a * A.y + b * B.y + c * C.y) / (a + b + c),
  };
  const r = Math.sqrt(s * (s - a) * (s - b) * (s - c)) / s;

  const footOn = (P1: { x: number; y: number }, P2: { x: number; y: number }) => {
    const dx = P2.x - P1.x;
    const dy = P2.y - P1.y;
    const t = ((O.x - P1.x) * dx + (O.y - P1.y) * dy) / (dx * dx + dy * dy);
    return { x: P1.x + t * dx, y: P1.y + t * dy };
  };
  const Tc = footOn(A, B);
  const Ta = footOn(B, C);
  const Tb = footOn(C, A);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={18} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title ?? 'Három egyenes úttól egyenlő távolságra: a beírt kör O középpontja'}
      </text>

      <circle cx={O.x} cy={O.y} r={r} fill="rgba(5, 150, 105, 0.08)" stroke={EMERALD} strokeWidth={1.8} />

      {/* Három út (enyhén túlnyúlva, de biztosan a viewBox-on belül) */}
      <line x1={52} y1={A.y} x2={388} y2={B.y} stroke={INDIGO} strokeWidth={2.3} strokeLinecap="round" />
      <line x1={A.x - 16} y1={A.y + 16} x2={C.x + 16} y2={C.y - 16} stroke={INDIGO} strokeWidth={2.3} strokeLinecap="round" />
      <line x1={B.x + 14} y1={B.y + 16} x2={C.x - 14} y2={C.y - 16} stroke={INDIGO} strokeWidth={2.3} strokeLinecap="round" />

      {/* Belső szögfelezők O-ig */}
      <line x1={A.x} y1={A.y} x2={O.x} y2={O.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <line x1={B.x} y1={B.y} x2={O.x} y2={O.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <line x1={C.x} y1={C.y} x2={O.x} y2={O.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />

      {/* Merőleges távolságok r */}
      <line x1={O.x} y1={O.y} x2={Tc.x} y2={Tc.y} stroke={EMERALD} strokeWidth={1.7} />
      <line x1={O.x} y1={O.y} x2={Ta.x} y2={Ta.y} stroke={EMERALD} strokeWidth={1.7} />
      <line x1={O.x} y1={O.y} x2={Tb.x} y2={Tb.y} stroke={EMERALD} strokeWidth={1.7} />
      <RightAngleMark vx={Tc.x} vy={Tc.y} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
      <RightAngleMark vx={Ta.x} vy={Ta.y} ux={B.x - Ta.x} uy={B.y - Ta.y} wx={O.x - Ta.x} wy={O.y - Ta.y} r={9} color={EMERALD} />
      <RightAngleMark vx={Tb.x} vy={Tb.y} ux={A.x - Tb.x} uy={A.y - Tb.y} wx={O.x - Tb.x} wy={O.y - Tb.y} r={9} color={EMERALD} />

      <circle cx={O.x} cy={O.y} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1} />
      <text x={O.x + 10} y={O.y - 5} fontSize={13} fontWeight={800} fill={ROSE}>
        O
      </text>
      <text x={Tc.x + 8} y={(O.y + Tc.y) / 2 + 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        r
      </text>

      <text x={66} y={A.y - 8} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        u₁
      </text>
      <text x={368} y={B.y - 8} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        u₂
      </text>
      <text x={C.x + 28} y={C.y + 4} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        u₃
      </text>

      <text x={18} y={242} fontSize={10.8} fill={MUTED}>
        {footer ?? 'Két belső szögfelező metszéspontja (O) mindhárom úttól azonos r távolságra van.'}
      </text>
    </svg>
  );
}
