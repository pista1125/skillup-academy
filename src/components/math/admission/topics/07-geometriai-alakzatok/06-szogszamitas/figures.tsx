import { useId } from 'react';

/**
 * 7.6 Szögszámítás összetett ábrákon – altéma-specifikus egyedi SVG geometriai ábrák.
 * Szigorú magyar jelölés: minden derékszög kizárólag negyedkörív + pont (RightAngleMark).
 */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

const FILL_SOFT_PURPLE = 'rgba(124, 58, 237, 0.10)';
const FILL_SOFT_INDIGO = 'rgba(79, 70, 229, 0.10)';
const FILL_SOFT_EMERALD = 'rgba(5, 150, 105, 0.10)';

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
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

/** Szögív két irányvektor közötti kisebb (< 180°) szöghöz, opcionális felező-vonásokkal és felirattal. */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 26,
  color = PURPLE,
  label,
  labelR,
  ticks = 0,
  fill,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
  label?: string;
  labelR?: number;
  ticks?: 0 | 1 | 2;
  fill?: string;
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

  let bx = nux + nwx;
  let by = nuy + nwy;
  const bLen = Math.hypot(bx, by);
  if (bLen < 1e-4) {
    bx = -nuy;
    by = nux;
  } else {
    bx /= bLen;
    by /= bLen;
  }

  const tx = -by;
  const ty = bx;
  const lr = labelR ?? r + 15;
  const lx = vx + lr * bx;
  const ly = vy + lr * by;

  const tickOffsets = ticks === 1 ? [0] : ticks === 2 ? [-2.6, 2.6] : [];

  return (
    <g>
      {fill && (
        <path
          d={`M ${vx.toFixed(2)} ${vy.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`}
          fill={fill}
        />
      )}
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.7}
      />
      {tickOffsets.map((off, idx) => {
        const cx = vx + r * bx + off * tx;
        const cy = vy + r * by + off * ty;
        return (
          <line
            key={idx}
            x1={(cx - 4.2 * bx).toFixed(2)}
            y1={(cy - 4.2 * by).toFixed(2)}
            x2={(cx + 4.2 * bx).toFixed(2)}
            y2={(cy + 4.2 * by).toFixed(2)}
            stroke={color}
            strokeWidth={1.6}
          />
        );
      })}
      {label && (
        <text
          x={Number(lx.toFixed(2))}
          y={Number((ly + 4).toFixed(2))}
          fontSize="12.5"
          fontWeight="bold"
          textAnchor="middle"
          fill={color}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** Egyenlő szakaszok jelölése (1 vagy 2 merőleges vonás a szakasz felezőpontján). */
function EqualTick({
  x1,
  y1,
  x2,
  y2,
  count = 1,
  color = SLATE,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  count?: 1 | 2;
  color?: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const offsets = count === 1 ? [0] : [-3, 3];

  return (
    <g stroke={color} strokeWidth={1.7} strokeLinecap="round">
      {offsets.map((off, idx) => {
        const cx = mx + off * ux;
        const cy = my + off * uy;
        return (
          <line
            key={idx}
            x1={(cx - 5.5 * nx).toFixed(2)}
            y1={(cy - 5.5 * ny).toFixed(2)}
            x2={(cx + 5.5 * nx).toFixed(2)}
            y2={(cy + 5.5 * ny).toFixed(2)}
          />
        );
      })}
    </g>
  );
}

/** Párhuzamosság jelölése (kis nyílhegyek a szakaszon). */
function ParallelChevron({ x, y, color = SLATE, count = 1 }: { x: number; y: number; color?: string; count?: 1 | 2 }) {
  const offsets = count === 1 ? [0] : [-5, 5];
  return (
    <g fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      {offsets.map((dx, i) => (
        <polyline key={i} points={`${x + dx - 4},${y - 4.5} ${x + dx + 3},${y} ${x + dx - 4},${y + 4.5}`} />
      ))}
    </g>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 1. ChainedIsoscelesFigure – Láncolt egyenlő szárú háromszögek
// ───────────────────────────────────────────────────────────────────────────

export interface ChainedIsoscelesFigureProps {
  variant?: 'nested' | 'zigzag';
  /** 'nested' módban az A csúcs szöge fokban (rajzi arányhoz, 28..54). */
  apexDeg?: number;
  /** 'zigzag' módban az O csúcs nyílásszöge fokban (rajzi arányhoz, 16..25). */
  rayDeg?: number;
  /** Lánchossz zigzag esetén: 3 (OA=AB=BC) vagy 4 (OA=AB=BC=CD). */
  chainCount?: 3 | 4;
  /** Szakaszegyenlőség-jelölés (nested esetén AD=BD=BC vagy AB=AC, BD=BC). */
  nestedEqualMode?: 'ab-ac-bd-bc' | 'ad-bd-bc';
  /** Feliratok a szögekre (ha üres, nem jelenik meg → nincs válaszszivárgás!). */
  angleA?: string;
  angleABC?: string;
  angleDBC?: string;
  angleABD?: string;
  angleC?: string;
  angleADB?: string;
  /** Zigzag módú feliratok */
  angleO?: string;
  angleCBD?: string;
  angleBCD?: string;
  angleD?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function ChainedIsoscelesFigure({
  variant = 'nested',
  apexDeg = 40,
  rayDeg = 20,
  chainCount = 3,
  nestedEqualMode = 'ab-ac-bd-bc',
  angleA,
  angleABC,
  angleDBC,
  angleABD,
  angleC,
  angleADB,
  angleO,
  angleCBD,
  angleBCD,
  angleD,
  title,
  footer,
  ariaLabel = 'Láncolt egyenlő szárú háromszögek szögszámítási ábrája',
  maxWidth = 480,
}: ChainedIsoscelesFigureProps) {
  const W = 480;
  const H = title || footer ? 280 : 255;

  if (variant === 'zigzag') {
    const rad = (Math.min(25, Math.max(15, rayDeg)) * Math.PI) / 180;
    const ox = 54;
    const oy = title ? 225 : 210;
    const L = chainCount === 4 ? 102 : 128;

    const Ax = ox + L;
    const Ay = oy;
    const OB = 2 * L * Math.cos(rad);
    const Bx = ox + OB * Math.cos(rad);
    const By = oy - OB * Math.sin(rad);
    const OC = L + 2 * L * Math.cos(2 * rad);
    const Cx = ox + OC;
    const Cy = oy;
    const OD = 2 * L * Math.cos(rad) + 2 * L * Math.cos(3 * rad);
    const Dx = ox + OD * Math.cos(rad);
    const Dy = oy - OD * Math.sin(rad);

    const end1x = Math.min(448, (chainCount === 4 ? Math.max(Cx, Dx) : Cx) + 34);
    const end2Len = (chainCount === 4 ? OD : OB) + 52;
    const end2x = ox + end2Len * Math.cos(rad);
    const end2y = oy - end2Len * Math.sin(rad);
    const d3Len = OB + 38;
    const d3x = ox + d3Len * Math.cos(rad);
    const d3y = oy - d3Len * Math.sin(rad);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {title && (
          <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        {/* Szárak */}
        <line x1={ox} y1={oy} x2={end1x} y2={oy} stroke={SLATE} strokeWidth={2} />
        <line x1={ox} y1={oy} x2={end2x} y2={end2y} stroke={SLATE} strokeWidth={2} />

        {/* Cikkcakk szakaszok */}
        <polygon
          points={`${ox},${oy} ${Ax},${Ay} ${Bx},${By}`}
          fill={FILL_SOFT_PURPLE}
          stroke="none"
        />
        <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={PURPLE} strokeWidth={2} />
        <line x1={Bx} y1={By} x2={Cx} y2={Cy} stroke={INDIGO} strokeWidth={2} />
        {chainCount === 4 && <line x1={Cx} y1={Cy} x2={Dx} y2={Dy} stroke={EMERALD} strokeWidth={2} />}

        {/* Egyenlő szakaszok jelölése */}
        <EqualTick x1={ox} y1={oy} x2={Ax} y2={Ay} count={1} color={SLATE} />
        <EqualTick x1={Ax} y1={Ay} x2={Bx} y2={By} count={1} color={PURPLE} />
        <EqualTick x1={Bx} y1={By} x2={Cx} y2={Cy} count={1} color={INDIGO} />
        {chainCount === 4 && <EqualTick x1={Cx} y1={Cy} x2={Dx} y2={Dy} count={1} color={EMERALD} />}

        {/* Szögívek */}
        {angleO && (
          <AngleArc
            vx={ox}
            vy={oy}
            ux={1}
            uy={0}
            wx={Bx - ox}
            wy={By - oy}
            r={38}
            labelR={54}
            color={PURPLE}
            label={angleO}
          />
        )}
        {angleCBD && (
          <AngleArc
            vx={Bx}
            vy={By}
            ux={Cx - Bx}
            uy={Cy - By}
            wx={end2x - Bx}
            wy={end2y - By}
            r={24}
            labelR={38}
            color={ROSE}
            label={angleCBD}
          />
        )}
        {angleBCD && chainCount === 4 && (
          <AngleArc
            vx={Cx}
            vy={Cy}
            ux={Bx - Cx}
            uy={By - Cy}
            wx={Dx - Cx}
            wy={Dy - Cy}
            r={22}
            labelR={36}
            color={INDIGO}
            label={angleBCD}
          />
        )}
        {angleD && chainCount === 4 && (
          <AngleArc
            vx={Dx}
            vy={Dy}
            ux={ox - Dx}
            uy={oy - Dy}
            wx={Cx - Dx}
            wy={Cy - Dy}
            r={24}
            labelR={39}
            color={EMERALD}
            label={angleD}
          />
        )}

        {/* Csúcsok */}
        {chainCount === 3 && <circle cx={d3x} cy={d3y} r={3} fill={SLATE} />}
        {[
          { l: 'O', x: ox - 12, y: oy + 16 },
          { l: 'A', x: Ax, y: Ay + 18 },
          { l: 'B', x: Bx - 6, y: By - 11 },
          { l: 'C', x: Cx, y: Cy + 18 },
          ...(chainCount === 4 ? [{ l: 'D', x: Dx - 2, y: Dy - 11 }] : [{ l: 'D', x: d3x - 4, y: d3y - 10 }]),
        ].map((pt) => (
          <text key={pt.l} x={pt.x} y={pt.y} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {pt.l}
          </text>
        ))}

        {footer && (
          <text x={W / 2} y={H - 12} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'nested' mód: ABC egyenlő szárú (AB = AC), D az AC oldalon (BD = BC)
  const clampedAlpha = Math.min(54, Math.max(28, apexDeg));
  const betaRad = ((90 - clampedAlpha / 2) * Math.PI) / 180;
  const topY = title ? 42 : 24;
  const botY = footer ? 232 : 226;
  const triH = botY - topY;
  const halfBase = Math.min(115, Math.max(60, triH / Math.tan(betaRad)));

  const Ax = W / 2;
  const Ay = topY;
  const Bx = Ax - halfBase;
  const By = botY;
  const Cx = Ax + halfBase;
  const Cy = botY;

  // CD / AC = 4 * cos^2(beta) pontos arány
  const tCD = Math.min(0.82, Math.max(0.28, 4 * Math.cos(betaRad) * Math.cos(betaRad)));
  const Dx = Cx + tCD * (Ax - Cx);
  const Dy = Cy + tCD * (Ay - Cy);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={22} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={FILL_SOFT_PURPLE} stroke={SLATE} strokeWidth={2} />
      <line x1={Bx} y1={By} x2={Dx} y2={Dy} stroke={PURPLE} strokeWidth={2} />

      {/* Egyenlő szakaszok */}
      {nestedEqualMode === 'ad-bd-bc' ? (
        <>
          <EqualTick x1={Ax} y1={Ay} x2={Dx} y2={Dy} count={1} color={PURPLE} />
          <EqualTick x1={Bx} y1={By} x2={Dx} y2={Dy} count={1} color={PURPLE} />
          <EqualTick x1={Bx} y1={By} x2={Cx} y2={Cy} count={1} color={PURPLE} />
          <EqualTick x1={Ax} y1={Ay} x2={Bx} y2={By} count={2} color={SLATE} />
        </>
      ) : (
        <>
          <EqualTick x1={Ax} y1={Ay} x2={Bx} y2={By} count={2} color={SLATE} />
          <EqualTick x1={Ax} y1={Ay} x2={Cx} y2={Cy} count={2} color={SLATE} />
          <EqualTick x1={Bx} y1={By} x2={Dx} y2={Dy} count={1} color={PURPLE} />
          <EqualTick x1={Bx} y1={By} x2={Cx} y2={Cy} count={1} color={PURPLE} />
        </>
      )}

      {/* Szögek */}
      {angleA && (
        <AngleArc
          vx={Ax}
          vy={Ay}
          ux={Bx - Ax}
          uy={By - Ay}
          wx={Cx - Ax}
          wy={Cy - Ay}
          r={30}
          labelR={45}
          color={PURPLE}
          label={angleA}
        />
      )}
      {angleABC && (
        <AngleArc
          vx={Bx}
          vy={By}
          ux={Cx - Bx}
          uy={Cy - By}
          wx={Ax - Bx}
          wy={Ay - By}
          r={32}
          labelR={48}
          color={INDIGO}
          label={angleABC}
        />
      )}
      {angleDBC && (
        <AngleArc
          vx={Bx}
          vy={By}
          ux={Cx - Bx}
          uy={Cy - By}
          wx={Dx - Bx}
          wy={Dy - By}
          r={26}
          labelR={42}
          color={EMERALD}
          label={angleDBC}
        />
      )}
      {angleABD && (
        <AngleArc
          vx={Bx}
          vy={By}
          ux={Dx - Bx}
          uy={Dy - By}
          wx={Ax - Bx}
          wy={Ay - By}
          r={34}
          labelR={50}
          color={ROSE}
          label={angleABD}
        />
      )}
      {angleC && (
        <AngleArc
          vx={Cx}
          vy={Cy}
          ux={Ax - Cx}
          uy={Ay - Cy}
          wx={Bx - Cx}
          wy={By - Cy}
          r={28}
          labelR={44}
          color={AMBER}
          label={angleC}
        />
      )}
      {angleADB && (
        <AngleArc
          vx={Dx}
          vy={Dy}
          ux={Ax - Dx}
          uy={Ay - Dy}
          wx={Bx - Dx}
          wy={By - Dy}
          r={22}
          labelR={36}
          color={ROSE}
          label={angleADB}
        />
      )}

      {/* Csúcsbetűk */}
      <text x={Ax} y={Ay - 8} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>A</text>
      <text x={Bx - 13} y={By + 12} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>B</text>
      <text x={Cx + 13} y={Cy + 12} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
      <text x={Dx + 14} y={Dy + 3} fontSize="14.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>D</text>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 2. ParallelZigzagFigure – Párhuzamos egyenesek között megtört szár / háromszög
// ───────────────────────────────────────────────────────────────────────────

export interface ParallelZigzagFigureProps {
  variant?: 'v-bend' | 'triangle-bisector';
  showAuxiliary?: boolean;
  topAngle?: string;
  bottomAngle?: string;
  middleAngle?: string;
  extraAngle?: string;
  lineTopLabel?: string;
  lineBotLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function ParallelZigzagFigure({
  variant = 'v-bend',
  showAuxiliary = false,
  topAngle,
  bottomAngle,
  middleAngle,
  extraAngle,
  lineTopLabel = 'e',
  lineBotLabel = 'f',
  title,
  footer,
  ariaLabel = 'Párhuzamos egyenesek közötti szöglánc ábrája',
  maxWidth = 480,
}: ParallelZigzagFigureProps) {
  const W = 480;
  const H = title || footer ? 268 : 240;
  const yTop = title ? 60 : 48;
  const yBot = footer ? 210 : 196;

  if (variant === 'triangle-bisector') {
    // e || f; háromszög ABC, ahol A, B az f egyenesen, C az e egyenesen;
    // az A-nál lévő szöget szögfelező metszi e-n D-ben (vagy C-nél lévő külső/belső szög).
    const Ax = 95;
    const Ay = yBot;
    const Bx = 285;
    const By = yBot;
    const Cx = 235;
    const Cy = yTop;
    // A-nál szögfelező (felezi CAB szöget), metszi e-t? Nem, húzzuk B-nél felezve CBA-t vagy C-nél szögfelezőt!
    // Egyszerű, tiszta felvételi ábra: e || f, D az e-n van C-től balra, A-ból D-be nem, hanem A-nál szögfelező az f és AC között?
    // Klasszikus felvételi ábra: A és B az f-en, C az e-n, a BC oldal egyenesét vagy a C-n átmenő e || f-et használva:
    // AD szögfelező felezi BAC-t és metszi BC-t D-ben, miközben e || f áthalad C-n!
    const angleAC = Math.atan2(Ay - Cy, Cx - Ax); // pozitív szög felfelé-jobbra
    const halfAngle = angleAC / 2;
    // AD sugár iránya f-től felfelé: (cos(half), -sin(half))
    const uxD = Math.cos(halfAngle);
    const uyD = -Math.sin(halfAngle);
    // BC egyenes: B(Bx,By) + s*(Cx-Bx, Cy-By)
    const vBCx = Cx - Bx;
    const vBCy = Cy - By;
    // Metsszük A + t*uD = B + s*vBC
    const det = uxD * (-vBCy) - uyD * (-vBCx);
    const rhsX = Bx - Ax;
    const rhsY = By - Ay;
    const tHit = (rhsX * (-vBCy) - rhsY * (-vBCx)) / (det || 1);
    const Dx = Ax + tHit * uxD;
    const Dy = Ay + tHit * uyD;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {title && (
          <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}
        <g transform="translate(20, 0)">
        {/* e || f */}
        <line x1={38} y1={yTop} x2={402} y2={yTop} stroke={SLATE} strokeWidth={2} />
        <line x1={38} y1={yBot} x2={402} y2={yBot} stroke={SLATE} strokeWidth={2} />
        <ParallelChevron x={355} y={yTop} color={SLATE} count={2} />
        <ParallelChevron x={355} y={yBot} color={SLATE} count={2} />
        <text x={48} y={yTop - 8} fontSize="13.5" fontWeight="bold" fill={SLATE}>{lineTopLabel}</text>
        <text x={48} y={yBot + 18} fontSize="13.5" fontWeight="bold" fill={SLATE}>{lineBotLabel}</text>

        {/* ABC háromszög + AD szögfelező */}
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={FILL_SOFT_INDIGO} stroke={INDIGO} strokeWidth={2} />
        <line x1={Ax} y1={Ay} x2={Dx} y2={Dy} stroke={PURPLE} strokeWidth={2} />

        {/* Szögfelező félívei A-nál */}
        <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Dx - Ax} wy={Dy - Ay} r={28} ticks={1} color={PURPLE} />
        <AngleArc vx={Ax} vy={Ay} ux={Dx - Ax} uy={Dy - Ay} wx={Cx - Ax} wy={Cy - Ay} r={28} ticks={1} color={PURPLE} />

        {topAngle && (
          <AngleArc
            vx={Cx}
            vy={Cy}
            ux={38 - Cx}
            uy={0}
            wx={Ax - Cx}
            wy={Ay - Cy}
            r={28}
            labelR={44}
            color={ROSE}
            label={topAngle}
          />
        )}
        {bottomAngle && (
          <AngleArc
            vx={Bx}
            vy={By}
            ux={Cx - Bx}
            uy={Cy - By}
            wx={Ax - Bx}
            wy={Ay - By}
            r={28}
            labelR={43}
            color={EMERALD}
            label={bottomAngle}
          />
        )}
        {middleAngle && (
          <AngleArc
            vx={Dx}
            vy={Dy}
            ux={Ax - Dx}
            uy={Ay - Dy}
            wx={Bx - Dx}
            wy={By - Dy}
            r={22}
            labelR={38}
            color={AMBER}
            label={middleAngle}
          />
        )}
        {extraAngle && (
          <AngleArc
            vx={Cx}
            vy={Cy}
            ux={Ax - Cx}
            uy={Ay - Cy}
            wx={Bx - Cx}
            wy={By - Cy}
            r={24}
            labelR={39}
            color={INDIGO}
            label={extraAngle}
          />
        )}

        <text x={Ax - 10} y={Ay + 17} fontSize="14" fontWeight="bold" fill={SLATE}>A</text>
        <text x={Bx + 6} y={By + 17} fontSize="14" fontWeight="bold" fill={SLATE}>B</text>
        <text x={Cx} y={Cy - 10} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
        <text x={Dx + 11} y={Dy + 4} fontSize="14" fontWeight="bold" fill={PURPLE}>D</text>
        </g>

        {footer && (
          <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'v-bend' mód: e || f, megtört A-B-C szár
  const Ax = 135;
  const Ay = yTop;
  const Bx = 275;
  const By = (yTop + yBot) / 2;
  const Cx = 155;
  const Cy = yBot;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}
      <g transform="translate(20, 0)">
      {/* Párhuzamos egyenesek */}
      <line x1={40} y1={yTop} x2={400} y2={yTop} stroke={SLATE} strokeWidth={2} />
      <line x1={40} y1={yBot} x2={400} y2={yBot} stroke={SLATE} strokeWidth={2} />
      <ParallelChevron x={365} y={yTop} color={SLATE} count={1} />
      <ParallelChevron x={365} y={yBot} color={SLATE} count={1} />
      <text x={48} y={yTop - 8} fontSize="13.5" fontWeight="bold" fill={SLATE}>{lineTopLabel}</text>
      <text x={48} y={yBot + 18} fontSize="13.5" fontWeight="bold" fill={SLATE}>{lineBotLabel}</text>

      {/* Segédpárhuzamos B-n át */}
      {showAuxiliary && (
        <g>
          <line x1={55} y1={By} x2={385} y2={By} stroke={EMERALD} strokeWidth={1.7} strokeDasharray="6 4" />
          <ParallelChevron x={365} y={By} color={EMERALD} count={1} />
          <text x={60} y={By - 7} fontSize="12" fontWeight="bold" fill={EMERALD}>g (segéd)</text>
        </g>
      )}

      {/* Megtört szakasz */}
      <polyline points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill="none" stroke={PURPLE} strokeWidth={2.4} strokeLinejoin="round" />
      <circle cx={Ax} cy={Ay} r={3.5} fill={SLATE} />
      <circle cx={Bx} cy={By} r={3.5} fill={PURPLE} />
      <circle cx={Cx} cy={Cy} r={3.5} fill={SLATE} />

      {/* Szögek */}
      {topAngle && (
        <AngleArc
          vx={Ax}
          vy={Ay}
          ux={1}
          uy={0}
          wx={Bx - Ax}
          wy={By - Ay}
          r={28}
          labelR={45}
          color={INDIGO}
          label={topAngle}
        />
      )}
      {bottomAngle && (
        <AngleArc
          vx={Cx}
          vy={Cy}
          ux={Bx - Cx}
          uy={By - Cy}
          wx={1}
          wy={0}
          r={28}
          labelR={45}
          color={EMERALD}
          label={bottomAngle}
        />
      )}
      {middleAngle && (
        <AngleArc
          vx={Bx}
          vy={By}
          ux={Ax - Bx}
          uy={Ay - By}
          wx={Cx - Bx}
          wy={Cy - By}
          r={28}
          labelR={45}
          color={ROSE}
          label={middleAngle}
        />
      )}

      <text x={Ax - 4} y={Ay - 10} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>A</text>
      <text x={Bx + 14} y={By + 4} fontSize="13.5" fontWeight="bold" fill={PURPLE}>B</text>
      <text x={Cx - 4} y={Cy + 19} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
      </g>

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 3. BisectorAndAltitudeAngleFigure – Szögfelező és merőleges szakasz (OH 7. típus)
// ───────────────────────────────────────────────────────────────────────────

export interface BisectorAndAltitudeAngleFigureProps {
  /** Rajzi A és B csúcs szöge fokban (hegyesszögek). */
  alphaDeg?: number;
  betaDeg?: number;
  /** Megjelenített szögek (üres = rejtett!). */
  labelA?: string;
  labelB?: string;
  labelC?: string;
  labelDCT?: string;
  labelADC?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function BisectorAndAltitudeAngleFigure({
  alphaDeg = 64,
  betaDeg = 72,
  labelA,
  labelB,
  labelC,
  labelDCT,
  labelADC,
  title,
  footer,
  ariaLabel = 'ABC háromszög a CD szögfelezővel és a CT merőleges szakasszal',
  maxWidth = 480,
}: BisectorAndAltitudeAngleFigureProps) {
  const W = 480;
  const H = title || footer ? 290 : 265;
  const baseY = footer ? 245 : 235;
  const Ax = 82;
  const Bx = 398;
  const baseLen = Bx - Ax;

  const aRad = (Math.min(80, Math.max(30, alphaDeg)) * Math.PI) / 180;
  const bRad = (Math.min(80, Math.max(30, betaDeg)) * Math.PI) / 180;
  const tanA = Math.tan(aRad);
  const tanB = Math.tan(bRad);

  const rawT = (baseLen * tanB) / (tanA + tanB);
  const rawH = rawT * tanA;
  const maxAllowedH = baseY - (title ? 46 : 26);
  const scale = rawH > maxAllowedH ? maxAllowedH / rawH : 1;

  const midX = (Ax + Bx) / 2;
  const scaledAx = midX - (baseLen * scale) / 2;
  const scaledBx = midX + (baseLen * scale) / 2;
  const Cx = scaledAx + rawT * scale;
  const Cy = baseY - rawH * scale;
  const Tx = Cx;
  const Ty = baseY;

  // CD szögfelező iránya SVG koordinátarendszerben:
  const dirAx = scaledAx - Cx;
  const dirAy = baseY - Cy;
  const dirBx = scaledBx - Cx;
  const dirBy = baseY - Cy;
  const lenCA = Math.hypot(dirAx, dirAy);
  const lenCB = Math.hypot(dirBx, dirBy);
  const bisX = dirAx / lenCA + dirBx / lenCB;
  const bisY = dirAy / lenCA + dirBy / lenCB;
  const tD = (baseY - Cy) / (bisY || 1);
  const Dx = Cx + tD * bisX;
  const Dy = baseY;

  const dOnLeftOfT = Dx <= Tx;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* ABC háromszög */}
      <polygon
        points={`${scaledAx.toFixed(1)},${baseY} ${scaledBx.toFixed(1)},${baseY} ${Cx.toFixed(1)},${Cy.toFixed(1)}`}
        fill={FILL_SOFT_PURPLE}
        stroke={SLATE}
        strokeWidth={2}
      />

      {/* CD szögfelező */}
      <line x1={Cx} y1={Cy} x2={Dx} y2={Dy} stroke={PURPLE} strokeWidth={2} />
      {/* CT merőleges szakasz */}
      <line x1={Cx} y1={Cy} x2={Tx} y2={Ty} stroke={INDIGO} strokeWidth={1.7} strokeDasharray="5 4" />

      {/* Derékszög jelölése T-nél (RightAngleMark) */}
      <RightAngleMark
        vx={Tx}
        vy={Ty}
        ux={dOnLeftOfT ? 1 : -1}
        uy={0}
        wx={0}
        wy={-1}
        r={14}
        color={INDIGO}
      />

      {/* Szögfelező két egyenlő íve C-nél */}
      <AngleArc
        vx={Cx}
        vy={Cy}
        ux={scaledAx - Cx}
        uy={baseY - Cy}
        wx={Dx - Cx}
        wy={Dy - Cy}
        r={32}
        ticks={1}
        color={PURPLE}
      />
      <AngleArc
        vx={Cx}
        vy={Cy}
        ux={Dx - Cx}
        uy={Dy - Cy}
        wx={scaledBx - Cx}
        wy={baseY - Cy}
        r={32}
        ticks={1}
        color={PURPLE}
      />

      {labelA && (
        <AngleArc
          vx={scaledAx}
          vy={baseY}
          ux={scaledBx - scaledAx}
          uy={0}
          wx={Cx - scaledAx}
          wy={Cy - baseY}
          r={30}
          labelR={45}
          color={EMERALD}
          label={labelA}
        />
      )}
      {labelB && (
        <AngleArc
          vx={scaledBx}
          vy={baseY}
          ux={Cx - scaledBx}
          uy={Cy - baseY}
          wx={scaledAx - scaledBx}
          wy={0}
          r={30}
          labelR={45}
          color={INDIGO}
          label={labelB}
        />
      )}
      {labelC && (
        <text x={Cx + 24} y={Cy + 48} fontSize="12.5" fontWeight="bold" fill={PURPLE}>
          {labelC}
        </text>
      )}
      {labelDCT && (
        <text x={dOnLeftOfT ? (Dx + Tx) / 2 - 4 : (Dx + Tx) / 2 + 4} y={Cy + 96} fontSize="12.5" fontWeight="bold" textAnchor="middle" fill={ROSE}>
          {labelDCT}
        </text>
      )}
      {labelADC && (
        <AngleArc
          vx={Dx}
          vy={Dy}
          ux={Cx - Dx}
          uy={Cy - Dy}
          wx={scaledAx - Dx}
          wy={0}
          r={22}
          labelR={36}
          color={AMBER}
          label={labelADC}
        />
      )}

      {/* Csúcsbetűk */}
      <text x={scaledAx - 12} y={baseY + 16} fontSize="14" fontWeight="bold" fill={SLATE}>A</text>
      <text x={scaledBx + 6} y={baseY + 16} fontSize="14" fontWeight="bold" fill={SLATE}>B</text>
      <text x={Cx} y={Cy - 9} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
      <text x={dOnLeftOfT ? Dx - 12 : Dx + 4} y={baseY + 18} fontSize="14" fontWeight="bold" fill={PURPLE}>D</text>
      <text x={dOnLeftOfT ? Tx + 4 : Tx - 12} y={baseY + 18} fontSize="14" fontWeight="bold" fill={INDIGO}>T</text>

      {footer && (
        <text x={W / 2} y={H - 8} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 4. AuxiliaryLineAngleFigure – Segédegyeneses szögszámítás (bumeráng / meghosszabbítás)
// ───────────────────────────────────────────────────────────────────────────

export interface AuxiliaryLineAngleFigureProps {
  showAuxiliary?: boolean;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  angleD?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function AuxiliaryLineAngleFigure({
  showAuxiliary = true,
  angleA,
  angleB,
  angleC,
  angleD,
  title,
  footer,
  ariaLabel = 'Konkáv négyszög szögszámítása segédvonallal',
  maxWidth = 480,
}: AuxiliaryLineAngleFigureProps) {
  const W = 480;
  const H = title || footer ? 275 : 248;

  // ABCD konkáv négyszög ("nyílhegy"): A fent, B balra lent, D jobbra lent, C behorpadva középen.
  const Ax = 240;
  const Ay = title ? 44 : 26;
  const Bx = 112;
  const By = footer ? 222 : 210;
  const Dx = 368;
  const Dy = footer ? 222 : 210;
  const Cx = 240;
  const Cy = footer ? 150 : 138;

  // Segédvonal: AC meghosszabbítása E-ig az BD szakaszon (vagy BC meghosszabbítása AD-ig)
  // Válasszuk BC meghosszabbítását az AD oldal E pontjáig:
  const vBCx = Cx - Bx;
  const vBCy = Cy - By;
  const vADx = Dx - Ax;
  const vADy = Dy - Ay;
  const det = vBCx * (-vADy) - vBCy * (-vADx);
  const tHit = ((Ax - Bx) * (-vADy) - (Ay - By) * (-vADx)) / (det || 1);
  const Ex = Bx + tHit * vBCx;
  const Ey = By + tHit * vBCy;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Nyílhegy alakzat */}
      <polygon
        points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`}
        fill={FILL_SOFT_EMERALD}
        stroke={SLATE}
        strokeWidth={2}
      />

      {/* Segédvonal: BC meghosszabbítása AD-ig (E pont) */}
      {showAuxiliary && (
        <g>
          <line x1={Cx} y1={Cy} x2={Ex} y2={Ey} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="6 4" />
          <circle cx={Ex} cy={Ey} r={3.5} fill={EMERALD} />
          <text x={Ex + 12} y={Ey - 4} fontSize="13.5" fontWeight="bold" fill={EMERALD}>E</text>
        </g>
      )}

      {/* Szögívek */}
      {angleA && (
        <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Dx - Ax} wy={Dy - Ay} r={32} labelR={49} color={PURPLE} label={angleA} />
      )}
      {angleB && (
        <AngleArc vx={Bx} vy={By} ux={Cx - Bx} uy={Cy - By} wx={Ax - Bx} wy={Ay - By} r={32} labelR={49} color={INDIGO} label={angleB} />
      )}
      {angleD && (
        <AngleArc vx={Dx} vy={Dy} ux={Ax - Dx} uy={Ay - Dy} wx={Cx - Dx} wy={Cy - Dy} r={32} labelR={49} color={EMERALD} label={angleD} />
      )}
      {angleC && (
        <AngleArc
          vx={Cx}
          vy={Cy}
          ux={Bx - Cx}
          uy={By - Cy}
          wx={Dx - Cx}
          wy={Dy - Cy}
          r={24}
          labelR={42}
          color={ROSE}
          label={angleC}
        />
      )}

      <text x={Ax} y={Ay - 8} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>A</text>
      <text x={Bx - 12} y={By + 14} fontSize="14" fontWeight="bold" fill={SLATE}>B</text>
      <text x={Cx} y={Cy - 12} fontSize="14" fontWeight="bold" textAnchor="middle" fill={ROSE}>C</text>
      <text x={Dx + 6} y={Dy + 14} fontSize="14" fontWeight="bold" fill={SLATE}>D</text>

      {footer && (
        <text x={W / 2} y={H - 8} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 5. TriangleExteriorChainFigure – Külső szög + szögfelező / egyenlő szárú toldás
// ───────────────────────────────────────────────────────────────────────────

export interface TriangleExteriorChainFigureProps {
  variant?: 'isosceles-ext' | 'bisector-ext';
  angleA?: string;
  angleB?: string;
  angleExtC?: string;
  angleACD?: string;
  angleD?: string;
  equalAB_AC?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function TriangleExteriorChainFigure({
  variant = 'isosceles-ext',
  angleA,
  angleB,
  angleExtC,
  angleACD,
  angleD,
  equalAB_AC = false,
  title,
  footer,
  ariaLabel = 'Háromszög külső szöge és szögfelező vagy egyenlő szárú toldás',
  maxWidth = 480,
}: TriangleExteriorChainFigureProps) {
  const W = 480;
  const H = title || footer ? 270 : 245;
  const baseY = footer ? 225 : 215;

  if (variant === 'bisector-ext') {
    // ABC háromszög, BC meghosszabbítva E-ig, C-nél külső szög CD szögfelezője
    const Ax = 165;
    const Ay = title ? 50 : 34;
    const Bx = 68;
    const By = baseY;
    const Cx = 238;
    const Cy = baseY;
    const Ex = 395;
    const Ey = baseY;

    // A C csúcsnál lévő ACE külső szög szögfelezője:
    const dirCAx = Ax - Cx;
    const dirCAy = Ay - Cy;
    const lenCA = Math.hypot(dirCAx, dirCAy);
    const bisX = dirCAx / lenCA + 1;
    const bisY = dirCAy / lenCA;
    const bisLen = Math.hypot(bisX, bisY);
    const Dx = Cx + (145 * bisX) / bisLen;
    const Dy = Cy + (145 * bisY) / bisLen;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {title && (
          <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        <g transform="translate(20, 0)">
          <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={FILL_SOFT_PURPLE} stroke={SLATE} strokeWidth={2} />
          <line x1={Cx} y1={Cy} x2={Ex} y2={Ey} stroke={SLATE} strokeWidth={2} />
          <line x1={Cx} y1={Cy} x2={Dx} y2={Dy} stroke={PURPLE} strokeWidth={2} />
          {equalAB_AC && (
            <>
              <EqualTick x1={Ax} y1={Ay} x2={Bx} y2={By} count={1} color={SLATE} />
              <EqualTick x1={Ax} y1={Ay} x2={Cx} y2={Cy} count={1} color={SLATE} />
            </>
          )}

          {/* Szögfelező két egyenlő íve (és az esetleges ? jelölés a megfelelő szögtartományban) */}
          <AngleArc
            vx={Cx}
            vy={Cy}
            ux={Ax - Cx}
            uy={Ay - Cy}
            wx={Dx - Cx}
            wy={Dy - Cy}
            r={30}
            ticks={1}
            labelR={48}
            color={PURPLE}
            label={angleACD}
          />
          <AngleArc
            vx={Cx}
            vy={Cy}
            ux={Dx - Cx}
            uy={Dy - Cy}
            wx={1}
            wy={0}
            r={30}
            ticks={1}
            labelR={48}
            color={PURPLE}
            label={angleD}
          />

          {angleA && (
            <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Cx - Ax} wy={Cy - Ay} r={28} labelR={44} color={INDIGO} label={angleA} />
          )}
          {angleB && (
            <AngleArc vx={Bx} vy={By} ux={Cx - Bx} uy={Cy - By} wx={Ax - Bx} wy={Ay - By} r={28} labelR={44} color={EMERALD} label={angleB} />
          )}
          {angleExtC && (
            <text x={Cx + 52} y={Cy - 20} fontSize="13" fontWeight="bold" fill={ROSE}>{angleExtC}</text>
          )}

          <text x={Ax} y={Ay - 9} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>A</text>
          <text x={Bx - 12} y={By + 16} fontSize="14" fontWeight="bold" fill={SLATE}>B</text>
          <text x={Cx} y={Cy + 18} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
          <text x={Dx + 10} y={Dy - 10} fontSize="14" fontWeight="bold" fill={PURPLE}>D</text>
          <text x={Ex - 6} y={Ey + 18} fontSize="14" fontWeight="bold" fill={SLATE}>E</text>
        </g>

        {footer && (
          <text x={W / 2} y={H - 8} fontSize="11.5" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'isosceles-ext': ABC háromszög, B-C-D egy egyenesen, AC = CD (és/vagy AB = AC)
  const Ax = 160;
  const Ay = title ? 48 : 34;
  const Bx = 66;
  const By = baseY;
  const Cx = 236;
  const Cy = baseY;
  const lenAC = Math.hypot(Ax - Cx, Ay - Cy);
  const Dx = Math.min(406, Cx + lenAC);
  const Dy = baseY;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <g transform="translate(20, 0)">
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={FILL_SOFT_INDIGO} stroke={SLATE} strokeWidth={2} />
        <polygon points={`${Ax},${Ay} ${Cx},${Cy} ${Dx},${Dy}`} fill={FILL_SOFT_PURPLE} stroke={PURPLE} strokeWidth={2} />

        <EqualTick x1={Ax} y1={Ay} x2={Cx} y2={Cy} count={1} color={PURPLE} />
        <EqualTick x1={Cx} y1={Cy} x2={Dx} y2={Dy} count={1} color={PURPLE} />

        {angleA && (
          <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={By - Ay} wx={Cx - Ax} wy={Cy - Ay} r={28} labelR={44} color={INDIGO} label={angleA} />
        )}
        {angleB && (
          <AngleArc vx={Bx} vy={By} ux={Cx - Bx} uy={Cy - By} wx={Ax - Bx} wy={Ay - By} r={30} labelR={46} color={EMERALD} label={angleB} />
        )}
        {angleExtC && (
          <AngleArc vx={Cx} vy={Cy} ux={Ax - Cx} uy={Ay - Cy} wx={Dx - Cx} wy={Dy - Cy} r={26} labelR={42} color={ROSE} label={angleExtC} />
        )}
        {angleD && (
          <AngleArc vx={Dx} vy={Dy} ux={Cx - Dx} uy={Cy - Dy} wx={Ax - Dx} wy={Ay - Dy} r={32} labelR={49} color={PURPLE} label={angleD} />
        )}

        <text x={Ax} y={Ay - 9} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>A</text>
        <text x={Bx - 12} y={By + 16} fontSize="14" fontWeight="bold" fill={SLATE}>B</text>
        <text x={Cx} y={Cy + 18} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
        <text x={Dx + 10} y={Dy + 16} fontSize="14" fontWeight="bold" fill={PURPLE}>D</text>
      </g>

      {footer && (
        <text x={W / 2} y={H - 8} fontSize="11.5" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 6. ComplexAngleQuizFigure – Általános rugalmas szögszámításos ábra (kvíz + feladat)
// ───────────────────────────────────────────────────────────────────────────

export interface ComplexAngleQuizFigureProps {
  /**
   * 'right-bisector': Derékszögű ABC háromszög (derékszög C-nél vagy B-nél) + belső egyenlő szárú / szögfelező szakasz.
   * 'star-point': Egyenesen ülő két háromszög vagy közös csúcsban találkozó szögek + merőleges.
   * 'parallel-triangle': Két párhuzamos közötti két egymáshoz csatlakozó háromszög / külső szög.
   */
  mode: 'right-bisector' | 'perp-rays' | 'parallel-chain';
  label1?: string;
  label2?: string;
  label3?: string;
  labelTarget?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function ComplexAngleQuizFigure({
  mode,
  label1,
  label2,
  label3,
  labelTarget,
  title,
  footer,
  ariaLabel = 'Összetett szögszámítási ábra',
  maxWidth = 430,
}: ComplexAngleQuizFigureProps) {
  const uid = useId().replace(/:/g, '');
  const W = 430;
  const H = title || footer ? 268 : 240;

  if (mode === 'perp-rays') {
    // Egyenes e (A-O-B), O-ból induló OC és OD félegyenesek; OD ⊥ OC (RightAngleMark!)
    const Ox = 215;
    const Oy = footer ? 198 : 185;
    const Ax = 48;
    const Bx = 382;
    const rLen = 135;
    // OC megy fel-balra ~140°-ra (SVG-ben -140°), OD erre merőleges (-50°)
    const cAng = (-142 * Math.PI) / 180;
    const dAng = (-52 * Math.PI) / 180;
    const Cx = Ox + rLen * Math.cos(cAng);
    const Cy = Oy + rLen * Math.sin(cAng);
    const Dx = Ox + rLen * Math.cos(dAng);
    const Dy = Oy + rLen * Math.sin(dAng);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        {title && (
          <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        <line x1={Ax} y1={Oy} x2={Bx} y2={Oy} stroke={SLATE} strokeWidth={2} />
        <line x1={Ox} y1={Oy} x2={Cx} y2={Cy} stroke={PURPLE} strokeWidth={2} />
        <line x1={Ox} y1={Oy} x2={Dx} y2={Dy} stroke={INDIGO} strokeWidth={2} />
        <circle cx={Ox} cy={Oy} r={3.5} fill={SLATE} />

        {/* Derékszög OC és OD között */}
        <RightAngleMark
          vx={Ox}
          vy={Oy}
          ux={Cx - Ox}
          uy={Cy - Oy}
          wx={Dx - Ox}
          wy={Dy - Oy}
          r={16}
          color={INDIGO}
        />

        {label1 && (
          <AngleArc vx={Ox} vy={Oy} ux={Ax - Ox} uy={0} wx={Cx - Ox} wy={Cy - Oy} r={34} labelR={50} color={EMERALD} label={label1} />
        )}
        {labelTarget && (
          <AngleArc vx={Ox} vy={Oy} ux={Dx - Ox} uy={Dy - Oy} wx={Bx - Ox} wy={0} r={34} labelR={50} color={ROSE} label={labelTarget} />
        )}

        <text x={Ax + 6} y={Oy + 18} fontSize="13.5" fontWeight="bold" fill={SLATE}>A</text>
        <text x={Ox} y={Oy + 18} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>O</text>
        <text x={Bx - 10} y={Oy + 18} fontSize="13.5" fontWeight="bold" fill={SLATE}>B</text>
        <text x={Cx - 12} y={Cy - 6} fontSize="13.5" fontWeight="bold" fill={PURPLE}>C</text>
        <text x={Dx + 6} y={Dy - 6} fontSize="13.5" fontWeight="bold" fill={INDIGO}>D</text>

        {footer && (
          <text x={W / 2} y={H - 8} fontSize="12" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  if (mode === 'parallel-chain') {
    // Két párhuzamos egyenes e || f, egy egyenlő szárú (vagy általános) háromszög az f-en ül, csúcsa e-n,
    // és egy másik szakasz/szelő metszi e-t és f-et.
    const yTop = title ? 56 : 42;
    const yBot = footer ? 210 : 196;
    const Ax = 92;
    const Bx = 264;
    const Cx = 178; // szép csúcs e-n
    const Dx = 342; // D az e-n jobbra
    // CD és BD egy szakasz, amely az f-et B-ben metszi, és A-C-D szögeket kérdezünk
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <defs>
          <clipPath id={`clip-${uid}`}>
            <rect x={0} y={0} width={W} height={H} rx={10} />
          </clipPath>
        </defs>
        <g clipPath={`url(#clip-${uid})`}>
          <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
          {title && (
            <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
              {title}
            </text>
          )}

          <line x1={38} y1={yTop} x2={394} y2={yTop} stroke={SLATE} strokeWidth={2} />
          <line x1={38} y1={yBot} x2={394} y2={yBot} stroke={SLATE} strokeWidth={2} />
          <ParallelChevron x={368} y={yTop} color={SLATE} count={1} />
          <ParallelChevron x={368} y={yBot} color={SLATE} count={1} />
          <text x={44} y={yTop - 8} fontSize="13" fontWeight="bold" fill={SLATE}>e</text>
          <text x={44} y={yBot + 18} fontSize="13" fontWeight="bold" fill={SLATE}>f</text>

          <polygon points={`${Ax},${yBot} ${Bx},${yBot} ${Cx},${yTop}`} fill={FILL_SOFT_INDIGO} stroke={SLATE} strokeWidth={2} />
          <line x1={Bx} y1={yBot} x2={Dx} y2={yTop} stroke={PURPLE} strokeWidth={2} />
          <EqualTick x1={Ax} y1={yBot} x2={Cx} y2={yTop} count={1} color={INDIGO} />
          <EqualTick x1={Bx} y1={yBot} x2={Cx} y2={yTop} count={1} color={INDIGO} />

          {label1 && (
            <AngleArc vx={Ax} vy={yBot} ux={Bx - Ax} uy={0} wx={Cx - Ax} wy={yTop - yBot} r={28} labelR={43} color={EMERALD} label={label1} />
          )}
          {label2 && (
            <AngleArc vx={Dx} vy={yTop} ux={Cx - Dx} uy={0} wx={Bx - Dx} wy={yBot - yTop} r={26} labelR={42} color={INDIGO} label={label2} />
          )}
          {label3 && (
            <AngleArc vx={Cx} vy={yTop} ux={Ax - Cx} uy={yBot - yTop} wx={Bx - Cx} wy={yBot - yTop} r={24} labelR={39} color={PURPLE} label={label3} />
          )}
          {labelTarget && (
            <AngleArc vx={Bx} vy={yBot} ux={Dx - Bx} uy={yTop - yBot} wx={Cx - Bx} wy={yTop - yBot} r={28} labelR={46} color={ROSE} label={labelTarget} />
          )}

          <text x={Ax - 10} y={yBot + 17} fontSize="13.5" fontWeight="bold" fill={SLATE}>A</text>
          <text x={Bx} y={yBot + 17} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>B</text>
          <text x={Cx} y={yTop - 9} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
          <text x={Dx} y={yTop - 9} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={PURPLE}>D</text>

          {footer && (
            <text x={W / 2} y={H - 8} fontSize="12" textAnchor="middle" fill={MUTED}>
              {footer}
            </text>
          )}
        </g>
      </svg>
    );
  }

  // 'right-bisector': Derékszögű ABC háromszög (derékszög C-nél vagy A-nál -> A-nál derékszög, AC függőleges, AB vízszintes),
  // BD szögfelező metszi AC-t D-ben!
  const Ax = 92;
  const Ay = footer ? 212 : 200;
  const Bx = 344;
  const By = Ay;
  const Cx = 92;
  const Cy = title ? 50 : 34;

  // B-ből induló BD szögfelező az ABC szög felezője
  const angB = Math.atan2(Ay - Cy, Bx - Ax);
  const Dy = Ay - (Bx - Ax) * Math.tan(angB / 2);
  const Dx = Ax;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      {title && (
        <text x={W / 2} y={24} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={FILL_SOFT_PURPLE} stroke={SLATE} strokeWidth={2} />
      <line x1={Bx} y1={By} x2={Dx} y2={Dy} stroke={PURPLE} strokeWidth={2} />

      <RightAngleMark vx={Ax} vy={Ay} ux={1} uy={0} wx={0} wy={-1} r={15} color={SLATE} />
      <AngleArc vx={Bx} vy={By} ux={Ax - Bx} uy={0} wx={Dx - Bx} wy={Dy - By} r={34} ticks={1} color={PURPLE} />
      <AngleArc vx={Bx} vy={By} ux={Dx - Bx} uy={Dy - By} wx={Cx - Bx} wy={Cy - By} r={34} ticks={1} color={PURPLE} />

      {label1 && (
        <AngleArc vx={Cx} vy={Cy} ux={Ax - Cx} uy={Ay - Cy} wx={Bx - Cx} wy={By - Cy} r={28} labelR={44} color={INDIGO} label={label1} />
      )}
      {label2 && (
        <text x={Bx - 56} y={By - 16} fontSize="12.5" fontWeight="bold" fill={PURPLE}>{label2}</text>
      )}
      {labelTarget && (
        <AngleArc vx={Dx} vy={Dy} ux={Bx - Dx} uy={By - Dy} wx={Cx - Dx} wy={Cy - Dy} r={22} labelR={38} color={ROSE} label={labelTarget} />
      )}

      <text x={Ax - 14} y={Ay + 15} fontSize="14" fontWeight="bold" fill={SLATE}>A</text>
      <text x={Bx + 8} y={By + 15} fontSize="14" fontWeight="bold" fill={SLATE}>B</text>
      <text x={Cx - 4} y={Cy - 9} fontSize="14" fontWeight="bold" textAnchor="middle" fill={SLATE}>C</text>
      <text x={Dx - 15} y={Dy + 4} fontSize="14" fontWeight="bold" fill={PURPLE}>D</text>

      {footer && (
        <text x={W / 2} y={H - 8} fontSize="12" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 7. ParallelAnglesZFUFigure – Z-alak, F-alak, U-alak párhuzamos egyeneseknél
// ───────────────────────────────────────────────────────────────────────────

export interface ParallelAnglesZFUFigureProps {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function ParallelAnglesZFUFigure({
  title = 'Párhuzamos egyenesek és szelő: Z-alak, F-alak és U-alak',
  footer = 'Z-alak (váltószög): α = β  |  F-alak (egyállású): α = β  |  U-alak (társszög): α + β = 180°',
  ariaLabel = 'Párhuzamos egyenesek és szelő szögpárjai: Z-alak, F-alak és U-alak',
  maxWidth = 540,
}: ParallelAnglesZFUFigureProps) {
  const W = 540;
  const H = 228;
  const panels = [
    { key: 'z', cx: 92, label: 'Z-alak (váltó)', formula: 'α = β', color: PURPLE },
    { key: 'f', cx: 270, label: 'F-alak (egyállású)', formula: 'α = β', color: INDIGO },
    { key: 'u', cx: 448, label: 'U-alak (társszög)', formula: 'α + β = 180°', color: EMERALD },
  ] as const;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
      {title && (
        <text x={W / 2} y={22} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {panels.map((p) => {
        const xLeft = p.cx - 72;
        const xRight = p.cx + 72;
        const yTop = 76;
        const yBot = 150;
        // Szelő: felülről jobbra lefelé balra (M1 felül, M2 alul)
        const m1x = p.cx + 18;
        const m1y = yTop;
        const m2x = p.cx - 18;
        const m2y = yBot;
        const dx = m2x - m1x;
        const dy = m2y - m1y;
        const s1x = m1x - 0.32 * dx;
        const s1y = m1y - 0.32 * dy;
        const s2x = m2x + 0.32 * dx;
        const s2y = m2y + 0.32 * dy;

        return (
          <g key={p.key}>
            <rect x={p.cx - 78} y={36} width={156} height={158} rx={8} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
            <text x={p.cx} y={53} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={p.color}>
              {p.label}
            </text>

            {/* Párhuzamosok */}
            <line x1={xLeft} y1={yTop} x2={xRight} y2={yTop} stroke={SLATE} strokeWidth={1.8} />
            <line x1={xLeft} y1={yBot} x2={xRight} y2={yBot} stroke={SLATE} strokeWidth={1.8} />
            <ParallelChevron x={xRight - 14} y={yTop} color={SLATE} count={1} />
            <ParallelChevron x={xRight - 14} y={yBot} color={SLATE} count={1} />

            {/* Szelő */}
            <line x1={s1x} y1={s1y} x2={s2x} y2={s2y} stroke={SLATE} strokeWidth={1.8} />

            {/* Kiemelt Z / F / U szárak és szögek */}
            {p.key === 'z' && (
              <>
                <polyline
                  points={`${xLeft + 10},${yTop} ${m1x},${m1y} ${m2x},${m2y} ${xRight - 10},${yBot}`}
                  fill="none"
                  stroke={PURPLE}
                  strokeWidth={2.8}
                  strokeLinejoin="round"
                />
                <AngleArc vx={m1x} vy={m1y} ux={-1} uy={0} wx={m2x - m1x} wy={m2y - m1y} r={20} labelR={31} color={PURPLE} label="α" />
                <AngleArc vx={m2x} vy={m2y} ux={m1x - m2x} uy={m1y - m2y} wx={1} wy={0} r={20} labelR={31} color={PURPLE} label="β" />
              </>
            )}

            {p.key === 'f' && (
              <>
                <line x1={s1x} y1={s1y} x2={m2x} y2={m2y} stroke={INDIGO} strokeWidth={2.6} />
                <line x1={m1x} y1={m1y} x2={xRight - 8} y2={yTop} stroke={INDIGO} strokeWidth={2.6} />
                <line x1={m2x} y1={m2y} x2={xRight - 8} y2={yBot} stroke={INDIGO} strokeWidth={2.6} />
                <AngleArc vx={m1x} vy={m1y} ux={s1x - m1x} uy={s1y - m1y} wx={1} wy={0} r={19} labelR={30} color={INDIGO} label="α" />
                <AngleArc vx={m2x} vy={m2y} ux={m1x - m2x} uy={m1y - m2y} wx={1} wy={0} r={19} labelR={30} color={INDIGO} label="β" />
              </>
            )}

            {p.key === 'u' && (
              <>
                <polyline
                  points={`${xRight - 10},${yTop} ${m1x},${m1y} ${m2x},${m2y} ${xRight - 10},${yBot}`}
                  fill="none"
                  stroke={EMERALD}
                  strokeWidth={2.8}
                  strokeLinejoin="round"
                />
                <AngleArc vx={m1x} vy={m1y} ux={m2x - m1x} uy={m2y - m1y} wx={1} wy={0} r={18} labelR={29} color={ROSE} label="α" />
                <AngleArc vx={m2x} vy={m2y} ux={1} uy={0} wx={m1x - m2x} wy={m1y - m2y} r={20} labelR={31} color={EMERALD} label="β" />
              </>
            )}

            <text x={p.cx} y={183} fontSize="11.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
              {p.formula}
            </text>
          </g>
        );
      })}

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="10.8" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 8. CircleThalesAngleFigure – Szögszámítás körben és Thalész-körben
// ───────────────────────────────────────────────────────────────────────────

export interface CircleThalesAngleFigureProps {
  variant?: 'thales' | 'radii-isosceles';
  labelA?: string;
  labelB?: string;
  labelC?: string;
  labelO?: string;
  labelOBC?: string;
  showRadiusOC?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function CircleThalesAngleFigure({
  variant = 'thales',
  labelA,
  labelB,
  labelC,
  labelO,
  labelOBC,
  showRadiusOC = true,
  title,
  footer,
  ariaLabel = 'Szögszámítás körben a sugarak egyenlőségével',
  maxWidth = 440,
}: CircleThalesAngleFigureProps) {
  const W = 440;
  const H = title || footer ? 275 : 248;
  const Ox = 220;
  const Oy = variant === 'thales' ? 168 : 142;
  const R = variant === 'thales' ? 105 : 88;

  if (variant === 'thales') {
    const Ax = Ox - R;
    const Ay = Oy;
    const Bx = Ox + R;
    const By = Oy;
    // C pont a köríven kb. 122°-nál (felfelé-balra)
    const cRad = (-124 * Math.PI) / 180;
    const Cx = Ox + R * Math.cos(cRad);
    const Cy = Oy + R * Math.sin(cRad);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
        {title && (
          <text x={W / 2} y={22} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        {/* Félkör + átmérő */}
        <path
          d={`M ${Ax} ${Ay} A ${R} ${R} 0 0 1 ${Bx} ${By}`}
          fill="none"
          stroke={SLATE}
          strokeWidth={1.8}
          strokeDasharray="5 4"
        />
        <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={FILL_SOFT_PURPLE} stroke={SLATE} strokeWidth={2} />

        {/* OC sugár */}
        {showRadiusOC && (
          <>
            <line x1={Ox} y1={Oy} x2={Cx} y2={Cy} stroke={PURPLE} strokeWidth={2} strokeDasharray="6 4" />
            <EqualTick x1={Ox} y1={Oy} x2={Ax} y2={Ay} count={1} color={PURPLE} />
            <EqualTick x1={Ox} y1={Oy} x2={Bx} y2={By} count={1} color={PURPLE} />
            <EqualTick x1={Ox} y1={Oy} x2={Cx} y2={Cy} count={1} color={PURPLE} />
          </>
        )}

        {/* Thalész-féle derékszög C-nél */}
        <RightAngleMark vx={Cx} vy={Cy} ux={Ax - Cx} uy={Ay - Cy} wx={Bx - Cx} wy={By - Cy} r={15} color={INDIGO} />

        {labelA && (
          <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={0} wx={Cx - Ax} wy={Cy - Ay} r={28} labelR={43} color={EMERALD} label={labelA} />
        )}
        {labelB && (
          <AngleArc vx={Bx} vy={By} ux={Cx - Bx} uy={Cy - By} wx={Ax - Bx} wy={0} r={32} labelR={48} color={ROSE} label={labelB} />
        )}
        {labelO && showRadiusOC && (
          <AngleArc vx={Ox} vy={Oy} ux={Cx - Ox} uy={Cy - Oy} wx={Bx - Ox} wy={0} r={24} labelR={38} color={PURPLE} label={labelO} />
        )}

        {[
          { x: Ax, y: Ay, l: 'A', dx: -13, dy: 14 },
          { x: Bx, y: By, l: 'B', dx: 13, dy: 14 },
          { x: Cx, y: Cy, l: 'C', dx: -4, dy: -11 },
          { x: Ox, y: Oy, l: 'O', dx: 0, dy: 17 },
        ].map((pt) => (
          <g key={pt.l}>
            <circle cx={pt.x} cy={pt.y} r={3.2} fill={SLATE} />
            <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
              {pt.l}
            </text>
          </g>
        ))}

        {footer && (
          <text x={W / 2} y={H - 10} fontSize="11.2" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'radii-isosceles': teljes kör O középponttal, OA = OB = OC sugarakkal
  const aAng = (155 * Math.PI) / 180;
  const bAng = (-75 * Math.PI) / 180;
  const cAng = (15 * Math.PI) / 180;
  const Ax = Ox + R * Math.cos(aAng);
  const Ay = Oy + R * Math.sin(aAng);
  const Bx = Ox + R * Math.cos(bAng);
  const By = Oy + R * Math.sin(bAng);
  const Cx = Ox + R * Math.cos(cAng);
  const Cy = Oy + R * Math.sin(cAng);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
      {title && (
        <text x={W / 2} y={22} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      <circle cx={Ox} cy={Oy} r={R} fill="none" stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${Ox},${Oy} ${Ax},${Ay} ${Bx},${By}`} fill={FILL_SOFT_PURPLE} stroke="none" />
      <polygon points={`${Ox},${Oy} ${Bx},${By} ${Cx},${Cy}`} fill={FILL_SOFT_EMERALD} stroke="none" />

      {/* Sugarak és húrok */}
      <line x1={Ox} y1={Oy} x2={Ax} y2={Ay} stroke={PURPLE} strokeWidth={2} />
      <line x1={Ox} y1={Oy} x2={Bx} y2={By} stroke={PURPLE} strokeWidth={2} />
      <line x1={Ox} y1={Oy} x2={Cx} y2={Cy} stroke={PURPLE} strokeWidth={2} />
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={SLATE} strokeWidth={2} />
      <line x1={Bx} y1={By} x2={Cx} y2={Cy} stroke={SLATE} strokeWidth={2} />

      <EqualTick x1={Ox} y1={Oy} x2={Ax} y2={Ay} count={1} color={PURPLE} />
      <EqualTick x1={Ox} y1={Oy} x2={Bx} y2={By} count={1} color={PURPLE} />
      <EqualTick x1={Ox} y1={Oy} x2={Cx} y2={Cy} count={1} color={PURPLE} />

      {labelA && (
        <AngleArc vx={Ax} vy={Ay} ux={Ox - Ax} uy={Oy - Ay} wx={Bx - Ax} wy={By - Ay} r={24} labelR={39} color={INDIGO} label={labelA} />
      )}
      {labelO && (
        <AngleArc vx={Ox} vy={Oy} ux={Bx - Ox} uy={By - Oy} wx={Cx - Ox} wy={Cy - Oy} r={22} labelR={36} color={EMERALD} label={labelO} />
      )}
      {labelOBC && (
        <AngleArc vx={Bx} vy={By} ux={Ox - Bx} uy={Oy - By} wx={Cx - Bx} wy={Cy - By} r={24} labelR={39} color={ROSE} label={labelOBC} />
      )}
      {labelC && (
        <AngleArc vx={Cx} vy={Cy} ux={Bx - Cx} uy={By - Cy} wx={Ox - Cx} wy={Oy - Cy} r={24} labelR={39} color={AMBER} label={labelC} />
      )}

      {[
        { x: Ox, y: Oy, l: 'O', dx: -2, dy: 18 },
        { x: Ax, y: Ay, l: 'A', dx: -14, dy: 8 },
        { x: Bx, y: By, l: 'B', dx: 6, dy: -11 },
        { x: Cx, y: Cy, l: 'C', dx: 14, dy: 6 },
      ].map((pt) => (
        <g key={pt.l}>
          <circle cx={pt.x} cy={pt.y} r={3.2} fill={SLATE} />
          <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {pt.l}
          </text>
        </g>
      ))}

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.2" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 9. SquareEquilateralAngleFigure – Négyzetbe rajzolt szabályos háromszög / szabályos ötszög
// ───────────────────────────────────────────────────────────────────────────

export interface SquareEquilateralAngleFigureProps {
  variant?: 'square-inside' | 'regular-pentagon';
  label1?: string;
  label2?: string;
  labelTarget?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function SquareEquilateralAngleFigure({
  variant = 'square-inside',
  label1,
  label2,
  labelTarget,
  title,
  footer,
  ariaLabel = 'Sokszögbe rajzolt háromszög szögszámítása',
  maxWidth = 420,
}: SquareEquilateralAngleFigureProps) {
  const W = 420;
  const H = title || footer ? 286 : 258;

  if (variant === 'regular-pentagon') {
    const cx = 210;
    const cy = 148;
    const R = 92;
    // 5 csúcs: felül A (-90°), óramutatóval B, C, D, E
    const pts = Array.from({ length: 5 }, (_, i) => {
      const a = ((-90 + i * 72) * Math.PI) / 180;
      return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
    });
    const [A, B, C, D, E] = pts;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
        {title && (
          <text x={W / 2} y={22} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {title}
          </text>
        )}

        <polygon points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={FILL_SOFT_PURPLE} stroke="none" />
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={2.2} />
        <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="5 4" />

        <EqualTick x1={A.x} y1={A.y} x2={B.x} y2={B.y} count={1} color={SLATE} />
        <EqualTick x1={B.x} y1={B.y} x2={C.x} y2={C.y} count={1} color={SLATE} />
        <EqualTick x1={A.x} y1={A.y} x2={E.x} y2={E.y} count={1} color={SLATE} />
        <EqualTick x1={E.x} y1={E.y} x2={D.x} y2={D.y} count={1} color={SLATE} />

        {label1 && (
          <AngleArc vx={B.x} vy={B.y} ux={A.x - B.x} uy={A.y - B.y} wx={C.x - B.x} wy={C.y - B.y} r={22} labelR={36} color={INDIGO} label={label1} />
        )}
        {label2 && (
          <AngleArc vx={C.x} vy={C.y} ux={A.x - C.x} uy={A.y - C.y} wx={B.x - C.x} wy={B.y - C.y} r={28} labelR={43} color={EMERALD} label={label2} />
        )}
        {labelTarget && (
          <AngleArc vx={A.x} vy={A.y} ux={C.x - A.x} uy={C.y - A.y} wx={D.x - A.x} wy={D.y - A.y} r={34} labelR={50} color={ROSE} label={labelTarget} />
        )}

        {[
          { p: A, l: 'A', dx: 0, dy: -10 },
          { p: B, l: 'B', dx: 14, dy: 4 },
          { p: C, l: 'C', dx: 12, dy: 14 },
          { p: D, l: 'D', dx: -12, dy: 14 },
          { p: E, l: 'E', dx: -14, dy: 4 },
        ].map((v) => (
          <text key={v.l} x={v.p.x + v.dx} y={v.p.y + v.dy} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {v.l}
          </text>
        ))}

        {footer && (
          <text x={W / 2} y={H - 10} fontSize="11.2" textAnchor="middle" fill={MUTED}>
            {footer}
          </text>
        )}
      </svg>
    );
  }

  // 'square-inside': ABCD négyzet, belül ABE szabályos háromszög, DE és CE összekötve
  const s = 180;
  const Ax = 120;
  const Ay = 232;
  const Bx = Ax + s;
  const By = Ay;
  const Cx = Bx;
  const Cy = Ay - s;
  const Dx = Ax;
  const Dy = Cy;
  const Ex = Ax + s / 2;
  const Ey = Ay - (s * Math.sqrt(3)) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
      {title && (
        <text x={W / 2} y={22} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Négyzet és belső háromszögek */}
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <polygon points={`${Ax},${Ay} ${Bx},${By} ${Ex},${Ey}`} fill={FILL_SOFT_PURPLE} stroke={PURPLE} strokeWidth={2} />
      <polygon points={`${Ax},${Ay} ${Dx},${Dy} ${Ex},${Ey}`} fill={FILL_SOFT_EMERALD} stroke="none" />
      <line x1={Dx} y1={Dy} x2={Ex} y2={Ey} stroke={INDIGO} strokeWidth={2} />
      <line x1={Cx} y1={Cy} x2={Ex} y2={Ey} stroke={INDIGO} strokeWidth={2} />

      {/* Egyenlő oldalak jelölése */}
      <EqualTick x1={Ax} y1={Ay} x2={Bx} y2={By} count={1} color={SLATE} />
      <EqualTick x1={Ax} y1={Ay} x2={Dx} y2={Dy} count={1} color={SLATE} />
      <EqualTick x1={Bx} y1={By} x2={Cx} y2={Cy} count={1} color={SLATE} />
      <EqualTick x1={Ax} y1={Ay} x2={Ex} y2={Ey} count={1} color={PURPLE} />
      <EqualTick x1={Bx} y1={By} x2={Ex} y2={Ey} count={1} color={PURPLE} />

      {/* Derékszög jelölése D és C csúcsnál */}
      <RightAngleMark vx={Dx} vy={Dy} ux={1} uy={0} wx={0} wy={1} r={13} color={MUTED} />
      <RightAngleMark vx={Cx} vy={Cy} ux={-1} uy={0} wx={0} wy={1} r={13} color={MUTED} />

      {label1 && (
        <AngleArc vx={Ax} vy={Ay} ux={Ex - Ax} uy={Ey - Ay} wx={Dx - Ax} wy={Dy - Ay} r={34} labelR={50} color={EMERALD} label={label1} />
      )}
      {label2 && (
        <AngleArc vx={Ax} vy={Ay} ux={Bx - Ax} uy={0} wx={Ex - Ax} wy={Ey - Ay} r={28} labelR={44} color={PURPLE} label={label2} />
      )}
      {labelTarget && (
        <AngleArc vx={Ex} vy={Ey} ux={Dx - Ex} uy={Dy - Ey} wx={Cx - Ex} wy={Cy - Ey} r={22} labelR={34} color={ROSE} label={labelTarget} />
      )}

      {[
        { x: Ax, y: Ay, l: 'A', dx: -13, dy: 13 },
        { x: Bx, y: By, l: 'B', dx: 13, dy: 13 },
        { x: Cx, y: Cy, l: 'C', dx: 13, dy: -6 },
        { x: Dx, y: Dy, l: 'D', dx: -13, dy: -6 },
        { x: Ex, y: Ey, l: 'E', dx: 0, dy: 18 },
      ].map((v) => (
        <g key={v.l}>
          <circle cx={v.x} cy={v.y} r={3} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} fontSize="13.5" fontWeight="bold" textAnchor="middle" fill={v.l === 'E' ? PURPLE : SLATE}>
            {v.l}
          </text>
        </g>
      ))}

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.2" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// 10. DoubleZigzagMFigure – Kettős töréspontú „M-alakú” törtvonal párhuzamosok között
// ───────────────────────────────────────────────────────────────────────────

export interface DoubleZigzagMFigureProps {
  showAuxiliary?: boolean;
  topAngle?: string;
  midAngle1?: string;
  midAngle2?: string;
  bottomAngle?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}

export function DoubleZigzagMFigure({
  showAuxiliary = true,
  topAngle,
  midAngle1,
  midAngle2,
  bottomAngle,
  title = 'Kettős töréspontú törtvonal két segédpárhuzamossal',
  footer,
  ariaLabel = 'Párhuzamos egyenesek között kétszer megtört törtvonal',
  maxWidth = 480,
}: DoubleZigzagMFigureProps) {
  const W = 480;
  const H = title || footer ? 276 : 248;
  const yTop = 54;
  const y1 = 114;
  const y2 = 172;
  const yBot = 224;

  const Ax = 132;
  const Bx = 286;
  const Cx = 166;
  const Dx = 312;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
      {title && (
        <text x={W / 2} y={24} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
          {title}
        </text>
      )}

      {/* Párhuzamos alapegyenesek */}
      <line x1={48} y1={yTop} x2={432} y2={yTop} stroke={SLATE} strokeWidth={2} />
      <line x1={48} y1={yBot} x2={432} y2={yBot} stroke={SLATE} strokeWidth={2} />
      <ParallelChevron x={404} y={yTop} color={SLATE} count={1} />
      <ParallelChevron x={404} y={yBot} color={SLATE} count={1} />
      <text x={56} y={yTop - 7} fontSize="13" fontWeight="bold" fill={SLATE}>e</text>
      <text x={56} y={yBot + 17} fontSize="13" fontWeight="bold" fill={SLATE}>f</text>

      {/* Segédpárhuzamosok B-n és C-n át */}
      {showAuxiliary && (
        <g>
          <line x1={68} y1={y1} x2={412} y2={y1} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="6 4" />
          <line x1={68} y1={y2} x2={412} y2={y2} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="6 4" />
          <text x={74} y={y1 - 6} fontSize="11.5" fontWeight="bold" fill={EMERALD}>g₁</text>
          <text x={74} y={y2 - 6} fontSize="11.5" fontWeight="bold" fill={EMERALD}>g₂</text>
        </g>
      )}

      {/* A-B-C-D törtvonal */}
      <polyline
        points={`${Ax},${yTop} ${Bx},${y1} ${Cx},${y2} ${Dx},${yBot}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {topAngle && (
        <AngleArc vx={Ax} vy={yTop} ux={1} uy={0} wx={Bx - Ax} wy={y1 - yTop} r={26} labelR={44} color={INDIGO} label={topAngle} />
      )}
      {midAngle1 && (
        <AngleArc vx={Bx} vy={y1} ux={Ax - Bx} uy={yTop - y1} wx={Cx - Bx} wy={y2 - y1} r={26} labelR={43} color={ROSE} label={midAngle1} />
      )}
      {midAngle2 && (
        <AngleArc vx={Cx} vy={y2} ux={Bx - Cx} uy={y1 - y2} wx={Dx - Cx} wy={yBot - y2} r={26} labelR={43} color={AMBER} label={midAngle2} />
      )}
      {bottomAngle && (
        <AngleArc vx={Dx} vy={yBot} ux={Cx - Dx} uy={y2 - yBot} wx={-1} wy={0} r={26} labelR={44} color={EMERALD} label={bottomAngle} />
      )}

      {[
        { x: Ax, y: yTop, l: 'A', dx: -6, dy: -9 },
        { x: Bx, y: y1, l: 'B', dx: 14, dy: 4 },
        { x: Cx, y: y2, l: 'C', dx: -14, dy: 4 },
        { x: Dx, y: yBot, l: 'D', dx: 6, dy: 17 },
      ].map((v) => (
        <g key={v.l}>
          <circle cx={v.x} cy={v.y} r={3.3} fill={SLATE} />
          <text x={v.x + v.dx} y={v.y + v.dy} fontSize="13" fontWeight="bold" textAnchor="middle" fill={SLATE}>
            {v.l}
          </text>
        </g>
      ))}

      {footer && (
        <text x={W / 2} y={H - 10} fontSize="11.2" textAnchor="middle" fill={MUTED}>
          {footer}
        </text>
      )}
    </svg>
  );
}
