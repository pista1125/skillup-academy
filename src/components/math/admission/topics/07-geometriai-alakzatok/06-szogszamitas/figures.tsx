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
