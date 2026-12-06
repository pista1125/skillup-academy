import { useId } from 'react';

/** 7.5 A kör és részei, Thalész-tétel – altéma-specifikus egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

/** Magyar derékszög-jelölés: negyedkörív + középponti pont (SOHA nem kis négyzet). */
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
  /** Irányvektor az 1. szár mentén */
  ux: number;
  uy: number;
  /** Irányvektor a 2. szár mentén */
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

/** Egyenlő szakaszok jelölése kis keresztvonással a szakasz felezőpontján. */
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
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const tickLen = 5;
  const offsets = count === 1 ? [0] : [-2.6, 2.6];

  return (
    <g>
      {offsets.map((off, idx) => {
        const cx = mx + off * tx;
        const cy = my + off * ty;
        return (
          <line
            key={idx}
            x1={cx - tickLen * nx}
            y1={cy - tickLen * ny}
            x2={cx + tickLen * nx}
            y2={cy + tickLen * ny}
            stroke={color}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

/** Szögív rajzolása (a középponttól az u és w irányok között). */
function AngleArc({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 22,
  color = PURPLE,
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

  return (
    <g>
      {fill && (
        <path
          d={`M ${vx} ${vy} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)} Z`}
          fill={fill}
          stroke="none"
        />
      )}
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      />
    </g>
  );
}

/**
 * 1. A kör és részei: középpont (O), sugár (r), átmérő (d), húr (AB), körív;
 * 8. osztályos változatban szelő (s) és érintő (e, merőleges a sugárra).
 */
export function CirclePartsFigure({
  variant = 'basic',
  hideLabel,
  title,
  maxWidth = 420,
  ariaLabel,
}: {
  variant?: 'basic' | 'extended';
  hideLabel?: 'r' | 'd' | 'chord' | 'tangent';
  title?: string;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const W = variant === 'extended' ? 420 : 380;
  const H = variant === 'extended' ? 290 : 265;
  const cx = variant === 'extended' ? 185 : 190;
  const cy = variant === 'extended' ? 148 : 138;
  const R = 90;

  // P pont a sugárhoz (jobbra-felfelé -35°)
  const radAngle = (-35 * Math.PI) / 180;
  const px = cx + R * Math.cos(radAngle);
  const py = cy + R * Math.sin(radAngle);

  // M, N átmérő (-15° és 165°)
  const diaAngle = (15 * Math.PI) / 180;
  const mx = cx - R * Math.cos(diaAngle);
  const my = cy - R * Math.sin(diaAngle);
  const nx = cx + R * Math.cos(diaAngle);
  const ny = cy + R * Math.sin(diaAngle);

  // A, B húr (alsó részen: 45° és 140°)
  const aAngle = (142 * Math.PI) / 180;
  const bAngle = (42 * Math.PI) / 180;
  const ax = cx + R * Math.cos(aAngle);
  const ay = cy + R * Math.sin(aAngle);
  const bx = cx + R * Math.cos(bAngle);
  const by = cy + R * Math.sin(bAngle);

  // Körív kiemelés (-135° és -68° között)
  const arc1 = (-138 * Math.PI) / 180;
  const arc2 = (-72 * Math.PI) / 180;
  const arc1x = cx + R * Math.cos(arc1);
  const arc1y = cy + R * Math.sin(arc1);
  const arc2x = cx + R * Math.cos(arc2);
  const arc2y = cy + R * Math.sin(arc2);

  // Érintési pont T (jobbra fent vagy jobb oldalon 0°: (cx + R, cy))
  const tx = cx + R;
  const ty = cy;

  // Szelő s (balról jobbra átszeli a kört felül)
  const sec1 = (-162 * Math.PI) / 180;
  const sec2 = (-98 * Math.PI) / 180;
  const s1x = cx + R * Math.cos(sec1);
  const s1y = cy + R * Math.sin(sec1);
  const s2x = cx + R * Math.cos(sec2);
  const s2y = cy + R * Math.sin(sec2);
  const sdx = s2x - s1x;
  const sdy = s2y - s1y;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? (variant === 'extended' ? 'A kör részei: sugár, átmérő, húr, szelő és érintő' : 'A kör részei: középpont, sugár, átmérő, húr és körív')}
    >
      <defs>
        <clipPath id={`clip-${uid}`}>
          <rect x={0} y={0} width={W} height={H} rx={10} />
        </clipPath>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
      <g clipPath={`url(#clip-${uid})`}>
        {title && (
          <text x={W / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
            {title}
          </text>
        )}

        {/* Alap kör */}
        <circle cx={cx} cy={cy} r={R} fill="rgba(124, 58, 237, 0.04)" stroke={SLATE} strokeWidth={2.2} />

        {/* Körív kiemelése */}
        <path
          d={`M ${arc1x.toFixed(2)} ${arc1y.toFixed(2)} A ${R} ${R} 0 0 1 ${arc2x.toFixed(2)} ${arc2y.toFixed(2)}`}
          fill="none"
          stroke={AMBER}
          strokeWidth={4.2}
          strokeLinecap="round"
        />
        <text x={cx - 64} y={cy - 86} fontSize={11.5} fontWeight={700} fill={AMBER} textAnchor="end">
          körív
        </text>

        {/* Átmérő d (MN) */}
        <line x1={mx} y1={my} x2={nx} y2={ny} stroke={INDIGO} strokeWidth={2.2} />
        <circle cx={mx} cy={my} r={3.2} fill={INDIGO} />
        <circle cx={nx} cy={ny} r={3.2} fill={INDIGO} />
        <text x={mx - 12} y={my - 2} fontSize={12} fontWeight={700} fill={INDIGO} textAnchor="end">
          M
        </text>
        <text x={nx + 10} y={ny + 12} fontSize={12} fontWeight={700} fill={INDIGO}>
          N
        </text>
        {hideLabel !== 'd' && (
          <text x={cx - 42} y={cy - 18} fontSize={11.5} fontWeight={700} fill={INDIGO}>
            átmérő (d)
          </text>
        )}

        {/* Sugár r (OP) */}
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={PURPLE} strokeWidth={2.4} />
        <circle cx={px} cy={py} r={3.2} fill={PURPLE} />
        <text x={px + 7} y={py - 4} fontSize={12} fontWeight={700} fill={PURPLE}>
          P
        </text>
        {hideLabel !== 'r' && (
          <text x={(cx + px) / 2 - 4} y={(cy + py) / 2 - 8} fontSize={12} fontWeight={700} fill={PURPLE}>
            r
          </text>
        )}

        {/* Húr AB */}
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={EMERALD} strokeWidth={2.4} />
        <circle cx={ax} cy={ay} r={3.2} fill={EMERALD} />
        <circle cx={bx} cy={by} r={3.2} fill={EMERALD} />
        <text x={ax - 12} y={ay + 12} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="end">
          A
        </text>
        <text x={bx + 10} y={by + 12} fontSize={12} fontWeight={700} fill={EMERALD}>
          B
        </text>
        {hideLabel !== 'chord' && (
          <text x={(ax + bx) / 2} y={ay + 19} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="middle">
            húr (AB)
          </text>
        )}

        {/* 8. osztály: szelő és érintő */}
        {variant === 'extended' && (
          <g>
            {/* Szelő s */}
            <line
              x1={s1x - 0.35 * sdx}
              y1={s1y - 0.35 * sdy}
              x2={s2x + 0.45 * sdx}
              y2={s2y + 0.45 * sdy}
              stroke={MUTED}
              strokeWidth={1.8}
              strokeDasharray="6 3"
            />
            <circle cx={s1x} cy={s1y} r={3} fill={MUTED} />
            <circle cx={s2x} cy={s2y} r={3} fill={MUTED} />
            <text x={s2x + 0.48 * sdx} y={s2y + 0.48 * sdy - 5} fontSize={11.5} fontWeight={700} fill={MUTED}>
              szelő (s)
            </text>

            {/* Érintési sugár OT és érintő e */}
            <line x1={cx} y1={cy} x2={tx} y2={ty} stroke={ROSE} strokeWidth={1.9} strokeDasharray="4 3" />
            <line x1={tx} y1={cy - 102} x2={tx} y2={cy + 98} stroke={ROSE} strokeWidth={2.3} />
            <RightAngleMark vx={tx} vy={ty} ux={-1} uy={0} wx={0} wy={-1} r={13} color={ROSE} />
            <circle cx={tx} cy={ty} r={3.5} fill={ROSE} />
            <text x={tx + 8} y={ty + 4} fontSize={12} fontWeight={700} fill={ROSE}>
              T
            </text>
            {hideLabel !== 'tangent' && (
              <text x={tx + 8} y={cy - 86} fontSize={11.5} fontWeight={700} fill={ROSE}>
                érintő (e)
              </text>
            )}
          </g>
        )}

        {/* Középpont O */}
        <circle cx={cx} cy={cy} r={4} fill={SLATE} />
        <text x={cx - 8} y={cy + 16} fontSize={12.5} fontWeight={700} fill={SLATE} textAnchor="end">
          O
        </text>
      </g>
    </svg>
  );
}

/**
 * 2. Körvonal vs. körlap (6. osztály), illetve körcikk vs. körszelet (8. osztály).
 */
export function CircleRegionsFigure({
  mode = 'line-vs-disk',
  hideDescriptions = false,
  maxWidth = 430,
  ariaLabel,
}: {
  mode?: 'line-vs-disk' | 'sector-segment';
  hideDescriptions?: boolean;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 430;
  const H = 225;
  const r = 64;
  const c1x = 112;
  const c2x = 318;
  const cy = 104;

  if (mode === 'line-vs-disk') {
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={
          ariaLabel ??
          (hideDescriptions
            ? 'A és B körös ábrák összehasonlítása'
            : 'A körvonal és a körlap összehasonlítása')
        }
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

        {/* Bal: körvonal */}
        <circle cx={c1x} cy={cy} r={r} fill="none" stroke={PURPLE} strokeWidth={3.2} />
        <circle cx={c1x} cy={cy} r={3.5} fill={SLATE} />
        <line x1={c1x} y1={cy} x2={c1x + r * 0.8} y2={cy - r * 0.6} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
        <text x={c1x + 26} y={cy - 24} fontSize={11.5} fontWeight={700} fill={MUTED}>
          r
        </text>
        <text x={c1x - 10} y={cy + 14} fontSize={12} fontWeight={700} fill={SLATE}>
          O
        </text>
        <text x={c1x} y={190} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
          {hideDescriptions ? 'A' : 'Kör (körvonal)'}
        </text>
        {!hideDescriptions && (
          <text x={c1x} y={207} textAnchor="middle" fontSize={11} fill={MUTED}>
            csak a határpontok (d = r)
          </text>
        )}

        {/* Elválasztó vonal */}
        <line x1={W / 2} y1={24} x2={W / 2} y2={205} stroke={GRID} strokeWidth={1.5} />

        {/* Jobb: körlap */}
        <circle cx={c2x} cy={cy} r={r} fill="rgba(79, 70, 229, 0.18)" stroke={INDIGO} strokeWidth={2.4} />
        <circle cx={c2x} cy={cy} r={3.5} fill={SLATE} />
        <line x1={c2x} y1={cy} x2={c2x + r * 0.8} y2={cy - r * 0.6} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
        <text x={c2x + 26} y={cy - 24} fontSize={11.5} fontWeight={700} fill={INDIGO}>
          r
        </text>
        <text x={c2x - 10} y={cy + 14} fontSize={12} fontWeight={700} fill={SLATE}>
          O
        </text>
        <text x={c2x} y={190} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {hideDescriptions ? 'B' : 'Körlap'}
        </text>
        {!hideDescriptions && (
          <text x={c2x} y={207} textAnchor="middle" fontSize={11} fill={MUTED}>
            körvonal + belső pontok (d ≤ r)
          </text>
        )}
      </svg>
    );
  }

  // mode === 'sector-segment' (8. osztály: körcikk vs. körszelet)
  const a1 = (-70 * Math.PI) / 180;
  const a2 = (15 * Math.PI) / 180;
  const s1x = c1x + r * Math.cos(a1);
  const s1y = cy + r * Math.sin(a1);
  const s2x = c1x + r * Math.cos(a2);
  const s2y = cy + r * Math.sin(a2);

  const b1 = (-145 * Math.PI) / 180;
  const b2 = (-35 * Math.PI) / 180;
  const k1x = c2x + r * Math.cos(b1);
  const k1y = cy + r * Math.sin(b1);
  const k2x = c2x + r * Math.cos(b2);
  const k2y = cy + r * Math.sin(b2);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'A körcikk és a körszelet összehasonlítása'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Bal: körcikk */}
      <circle cx={c1x} cy={cy} r={r} fill="rgba(148, 163, 184, 0.08)" stroke={SLATE} strokeWidth={1.9} />
      <path
        d={`M ${c1x} ${cy} L ${s1x.toFixed(2)} ${s1y.toFixed(2)} A ${r} ${r} 0 0 1 ${s2x.toFixed(2)} ${s2y.toFixed(2)} Z`}
        fill="rgba(124, 58, 237, 0.24)"
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <circle cx={c1x} cy={cy} r={3.5} fill={SLATE} />
      <text x={c1x - 12} y={cy + 14} fontSize={12} fontWeight={700} fill={SLATE}>
        O
      </text>
      <text x={c1x} y={190} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        Körcikk
      </text>
      <text x={c1x} y={207} textAnchor="middle" fontSize={11} fill={MUTED}>
        két sugár + körív határolja
      </text>

      <line x1={W / 2} y1={24} x2={W / 2} y2={205} stroke={GRID} strokeWidth={1.5} />

      {/* Jobb: körszelet */}
      <circle cx={c2x} cy={cy} r={r} fill="rgba(148, 163, 184, 0.08)" stroke={SLATE} strokeWidth={1.9} />
      <path
        d={`M ${k1x.toFixed(2)} ${k1y.toFixed(2)} A ${r} ${r} 0 0 1 ${k2x.toFixed(2)} ${k2y.toFixed(2)} Z`}
        fill="rgba(5, 150, 105, 0.24)"
        stroke={EMERALD}
        strokeWidth={2.2}
      />
      <circle cx={c2x} cy={cy} r={3.5} fill={SLATE} />
      <text x={c2x} y={cy + 16} fontSize={12} fontWeight={700} fill={SLATE} textAnchor="middle">
        O
      </text>
      <text x={c2x} y={190} textAnchor="middle" fontSize={13} fontWeight={700} fill={EMERALD}>
        Körszelet
      </text>
      <text x={c2x} y={207} textAnchor="middle" fontSize={11} fill={MUTED}>
        egy húr + körív határolja
      </text>
    </svg>
  );
}

/**
 * 3. Két kör egymáshoz viszonyított helyzete (6. osztály: különálló, metsző, közös középpontú).
 */
export function TwoCirclesRelationFigure({
  mode = 'gallery',
  maxWidth = 440,
  ariaLabel,
}: {
  mode?: 'gallery' | 'concentric-quiz' | 'row-circles';
  maxWidth?: number;
  ariaLabel?: string;
}) {
  if (mode === 'concentric-quiz') {
    const W = 340;
    const H = 220;
    const cx = 170;
    const cy = 110;
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Két közös középpontú kör'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        <circle cx={cx} cy={cy} r={82} fill="rgba(79, 70, 229, 0.06)" stroke={INDIGO} strokeWidth={2.2} />
        <circle cx={cx} cy={cy} r={46} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
        <line x1={cx} y1={cy} x2={cx + 82} y2={cy} stroke={SLATE} strokeWidth={1.8} />
        <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
        <circle cx={cx + 46} cy={cy} r={3} fill={PURPLE} />
        <circle cx={cx + 82} cy={cy} r={3} fill={INDIGO} />
        <text x={cx - 10} y={cy + 15} fontSize={12} fontWeight={700} fill={SLATE}>
          O
        </text>
        <text x={cx + 23} y={cy - 7} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">
          r₁ = 5 cm
        </text>
        <text x={cx + 64} y={cy + 16} fontSize={11.5} fontWeight={700} fill={AMBER} textAnchor="middle">
          ?
        </text>
        <text x={cx} y={208} fontSize={11.5} fill={MUTED} textAnchor="middle">
          A nagyobb kör sugara 9 cm
        </text>
      </svg>
    );
  }

  if (mode === 'row-circles') {
    const W = 400;
    const H = 195;
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Egyenes mentén elhelyezett két kör átmérőkkel'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        <line x1={26} y1={95} x2={374} y2={95} stroke={GRID} strokeWidth={1.6} />
        {/* Bal kör: r = 64 */}
        <circle cx={110} cy={95} r={64} fill="rgba(124, 58, 237, 0.08)" stroke={PURPLE} strokeWidth={2.2} />
        <line x1={110} y1={95} x2={174} y2={95} stroke={PURPLE} strokeWidth={2} />
        <circle cx={110} cy={95} r={3.5} fill={PURPLE} />
        <text x={110} y={85} fontSize={12} fontWeight={700} fill={PURPLE} textAnchor="middle">
          O₁
        </text>
        <text x={142} y={111} fontSize={11.5} fontWeight={700} fill={PURPLE} textAnchor="middle">
          r₁ = 6 cm
        </text>

        {/* Jobb kör: r = 44, központja 110 + 64 + 44 = 218, így pontosan a (174, 95) pontban találkoznak */}
        <circle cx={218} cy={95} r={44} fill="rgba(5, 150, 105, 0.08)" stroke={EMERALD} strokeWidth={2.2} />
        <line x1={218} y1={95} x2={262} y2={95} stroke={EMERALD} strokeWidth={2} />
        <circle cx={174} cy={95} r={3} fill={SLATE} />
        <circle cx={218} cy={95} r={3.5} fill={EMERALD} />
        <text x={218} y={85} fontSize={12} fontWeight={700} fill={EMERALD} textAnchor="middle">
          O₂
        </text>
        <text x={240} y={111} fontSize={11.5} fontWeight={700} fill={EMERALD} textAnchor="middle">
          r₂ = 4 cm
        </text>

        <text x={200} y={180} fontSize={12} fontWeight={600} fill={SLATE} textAnchor="middle">
          A két középpont közötti távolság: ?
        </text>
      </svg>
    );
  }

  const W = 440;
  const H = 205;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Két kör lehetséges helyzete: különálló, metsző és közös középpontú'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* 1. Különálló */}
      <circle cx={52} cy={92} r={28} fill="rgba(124, 58, 237, 0.08)" stroke={PURPLE} strokeWidth={2} />
      <circle cx={116} cy={92} r={22} fill="rgba(79, 70, 229, 0.08)" stroke={INDIGO} strokeWidth={2} />
      <circle cx={52} cy={92} r={2.8} fill={SLATE} />
      <circle cx={116} cy={92} r={2.8} fill={SLATE} />
      <text x={82} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Különálló
      </text>
      <text x={82} y={173} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        0 közös pont
      </text>

      <line x1={154} y1={24} x2={154} y2={182} stroke={GRID} strokeWidth={1.4} />

      {/* 2. Metsző */}
      <circle cx={206} cy={92} r={34} fill="rgba(124, 58, 237, 0.08)" stroke={PURPLE} strokeWidth={2} />
      <circle cx={244} cy={92} r={30} fill="rgba(5, 150, 105, 0.08)" stroke={EMERALD} strokeWidth={2} />
      <circle cx={227.6} cy={66.1} r={3.2} fill={ROSE} />
      <circle cx={227.6} cy={117.9} r={3.2} fill={ROSE} />
      <text x={227} y={58} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        P
      </text>
      <text x={227} y={132} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Q
      </text>
      <text x={225} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Metsző körök
      </text>
      <text x={225} y={173} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        2 közös pont (P, Q)
      </text>

      <line x1={296} y1={24} x2={296} y2={182} stroke={GRID} strokeWidth={1.4} />

      {/* 3. Közös középpontú (koncentrikus) */}
      <circle cx={368} cy={92} r={44} fill="rgba(79, 70, 229, 0.07)" stroke={INDIGO} strokeWidth={2} />
      <circle cx={368} cy={92} r={24} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
      <circle cx={368} cy={92} r={3} fill={SLATE} />
      <text x={368} y={106} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        O
      </text>
      <text x={368} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Koncentrikus
      </text>
      <text x={368} y={173} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        közös középpont (O)
      </text>
    </svg>
  );
}

/**
 * 4. Érintő és sugár merőlegessége (OT ⊥ e), illetve húrhoz tartozó egyenlő szárú háromszög (8. osztály).
 */
export function CircleTangentFigure({
  mode = 'tangent',
  givenAngle,
  unknownLabel,
  hideRightAngle = false,
  maxWidth = 390,
  ariaLabel,
}: {
  mode?: 'tangent' | 'chord-isosceles';
  givenAngle?: string;
  unknownLabel?: string;
  hideRightAngle?: boolean;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 390;
  const H = 250;

  if (mode === 'chord-isosceles') {
    const cx = 195;
    const cy = 128;
    const R = 84;
    const a1 = (-145 * Math.PI) / 180;
    const a2 = (-35 * Math.PI) / 180;
    const ax = cx + R * Math.cos(a1);
    const ay = cy + R * Math.sin(a1);
    const bx = cx + R * Math.cos(a2);
    const by = cy + R * Math.sin(a2);

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Kör középpontjából a húr végpontjaiba húzott sugarak egyenlő szárú háromszöge'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        <circle cx={cx} cy={cy} r={R} fill="rgba(124, 58, 237, 0.04)" stroke={SLATE} strokeWidth={2} />
        <polygon points={`${cx},${cy} ${ax},${ay} ${bx},${by}`} fill="rgba(124, 58, 237, 0.1)" stroke="none" />
        <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={PURPLE} strokeWidth={2.2} />
        <line x1={cx} y1={cy} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2.2} />
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={EMERALD} strokeWidth={2.4} />
        <EqualTick x1={cx} y1={cy} x2={ax} y2={ay} color={PURPLE} />
        <EqualTick x1={cx} y1={cy} x2={bx} y2={by} color={PURPLE} />

        {/* Szögívek */}
        <AngleArc vx={cx} vy={cy} ux={ax - cx} uy={ay - cy} wx={bx - cx} wy={by - cy} r={22} color={INDIGO} />
        {givenAngle && (
          <text x={cx} y={cy - 29} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
            {givenAngle}
          </text>
        )}
        <AngleArc vx={ax} vy={ay} ux={bx - ax} uy={by - ay} wx={cx - ax} wy={cy - ay} r={22} color={ROSE} />
        {unknownLabel && (
          <text x={ax + 29} y={ay + 20} fontSize={12.5} fontWeight={700} fill={ROSE}>
            {unknownLabel}
          </text>
        )}

        <circle cx={cx} cy={cy} r={3.8} fill={SLATE} />
        <circle cx={ax} cy={ay} r={3.5} fill={EMERALD} />
        <circle cx={bx} cy={by} r={3.5} fill={EMERALD} />
        <text x={cx} y={cy + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          O
        </text>
        <text x={ax - 12} y={ay - 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
          A
        </text>
        <text x={bx + 10} y={by - 4} fontSize={12.5} fontWeight={700} fill={SLATE}>
          B
        </text>
        <text x={cx} y={232} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          OA = OB = r (egyenlő szárú háromszög)
        </text>
      </svg>
    );
  }

  // mode === 'tangent'
  const cx = 135;
  const cy = 132;
  const R = 74;
  // T érintési pont felül (0, -R)
  const tx = cx;
  const ty = cy - R;
  // Külső pont P jobbra az érintőn
  const px = 315;
  const py = ty;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'Az érintő merőleges az érintési pontba húzott sugárra'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <circle cx={cx} cy={cy} r={R} fill="rgba(124, 58, 237, 0.05)" stroke={SLATE} strokeWidth={2} />
      {/* OTP háromszög enyhe kiemelése */}
      <polygon points={`${cx},${cy} ${tx},${ty} ${px},${py}`} fill="rgba(225, 29, 72, 0.07)" stroke="none" />

      {/* Érintő egyenes e */}
      <line x1={38} y1={ty} x2={352} y2={ty} stroke={ROSE} strokeWidth={2.2} />
      <text x={356} y={ty + 4} fontSize={12.5} fontWeight={700} fontStyle="italic" fill={ROSE}>
        e
      </text>

      {/* OT sugár és OP szakasz */}
      <line x1={cx} y1={cy} x2={tx} y2={ty} stroke={PURPLE} strokeWidth={2.3} />
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={INDIGO} strokeWidth={2} strokeDasharray="5 3" />

      {/* Derékszög jelölés T-nél */}
      {!hideRightAngle && (
        <RightAngleMark vx={tx} vy={ty} ux={1} uy={0} wx={0} wy={1} r={14} color={ROSE} />
      )}

      {/* Szögívek */}
      {givenAngle && (
        <g>
          <AngleArc vx={cx} vy={cy} ux={tx - cx} uy={ty - cy} wx={px - cx} wy={py - cy} r={24} color={INDIGO} />
          <text x={cx + 30} y={cy - 22} fontSize={12.5} fontWeight={700} fill={INDIGO}>
            {givenAngle}
          </text>
        </g>
      )}
      {unknownLabel && (
        <g>
          <AngleArc vx={px} vy={py} ux={cx - px} uy={cy - py} wx={tx - px} wy={ty - py} r={28} color={AMBER} />
          <text x={px - 44} y={py + 18} fontSize={12.5} fontWeight={700} fill={AMBER}>
            {unknownLabel}
          </text>
        </g>
      )}

      <circle cx={cx} cy={cy} r={3.8} fill={SLATE} />
      <circle cx={tx} cy={ty} r={3.6} fill={ROSE} />
      <circle cx={px} cy={py} r={3.6} fill={INDIGO} />
      <text x={cx - 14} y={cy + 6} fontSize={12.5} fontWeight={700} fill={SLATE}>
        O
      </text>
      <text x={tx} y={ty - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        T
      </text>
      <text x={px + 6} y={py - 10} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        P
      </text>
      <text x={cx + 92} y={232} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        OT ⊥ e az érintési pontban
      </text>
    </svg>
  );
}

/**
 * 5. A Thalész-tétel és bizonyítási vázlata (AB átmérő, C a körvonalon, 90°-os szög C-nél).
 */
export function ThalesTheoremFigure({
  cAngleDeg = -58,
  showProofRadii = true,
  showRightAngle = true,
  angleLabels,
  maxWidth = 400,
  ariaLabel,
}: {
  cAngleDeg?: number;
  showProofRadii?: boolean;
  showRightAngle?: boolean;
  angleLabels?: { a?: string; b?: string; c?: string };
  maxWidth?: number;
  ariaLabel?: string;
}) {
  const W = 400;
  const H = 260;
  const cx = 200;
  const cy = 152;
  const R = 104;

  const ax = cx - R;
  const ay = cy;
  const bx = cx + R;
  const by = cy;

  const rad = (cAngleDeg * Math.PI) / 180;
  const px = cx + R * Math.cos(rad);
  const py = cy + R * Math.sin(rad);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? 'A Thalész-tétel ábrája: AB átmérő fölötti derékszögű háromszög'}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* Alsó félkör szaggatottan, felső félkör erősebben */}
      <path
        d={`M ${ax} ${ay} A ${R} ${R} 0 0 0 ${bx} ${by}`}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth={1.6}
        strokeDasharray="5 4"
      />
      <path
        d={`M ${ax} ${ay} A ${R} ${R} 0 0 1 ${bx} ${by}`}
        fill="rgba(79, 70, 229, 0.05)"
        stroke={SLATE}
        strokeWidth={2.2}
      />

      {/* Háromszög kitöltés */}
      <polygon points={`${ax},${ay} ${bx},${by} ${px},${py}`} fill="rgba(124, 58, 237, 0.09)" stroke="none" />

      {/* Átmérő és befogók */}
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={ax} y1={ay} x2={px} y2={py} stroke={SLATE} strokeWidth={2.2} />
      <line x1={bx} y1={by} x2={px} y2={py} stroke={SLATE} strokeWidth={2.2} />

      {/* Bizonyításhoz OC sugár és egyenlőség-vonalak */}
      {showProofRadii && (
        <g>
          <line x1={cx} y1={cy} x2={px} y2={py} stroke={PURPLE} strokeWidth={1.9} strokeDasharray="5 3" />
          <EqualTick x1={ax} y1={ay} x2={cx} y2={cy} color={PURPLE} />
          <EqualTick x1={cx} y1={cy} x2={bx} y2={by} color={PURPLE} />
          <EqualTick x1={cx} y1={cy} x2={px} y2={py} color={PURPLE} />
          {/* α az A-nál és C bal felén, β a B-nél és C jobb felén */}
          <AngleArc vx={ax} vy={ay} ux={bx - ax} uy={by - ay} wx={px - ax} wy={py - ay} r={24} color={EMERALD} />
          <AngleArc vx={bx} vy={by} ux={px - bx} uy={py - by} wx={ax - bx} wy={ay - by} r={24} color={ROSE} />
          <text x={ax + 30} y={ay - 8} fontSize={12} fontWeight={700} fill={EMERALD}>
            {angleLabels?.a ?? 'α'}
          </text>
          <text x={bx - 33} y={by - 10} fontSize={12} fontWeight={700} fill={ROSE}>
            {angleLabels?.b ?? 'β'}
          </text>
        </g>
      )}

      {/* Ha nincs proofRadii, opcionális szögjelölések A-nál és B-nél */}
      {!showProofRadii && angleLabels?.a && (
        <g>
          <AngleArc vx={ax} vy={ay} ux={bx - ax} uy={by - ay} wx={px - ax} wy={py - ay} r={26} color={EMERALD} />
          <text x={ax + 32} y={ay - 8} fontSize={12.5} fontWeight={700} fill={EMERALD}>
            {angleLabels.a}
          </text>
        </g>
      )}
      {!showProofRadii && angleLabels?.b && (
        <g>
          <AngleArc vx={bx} vy={by} ux={px - bx} uy={py - by} wx={ax - bx} wy={ay - by} r={26} color={ROSE} />
          <text x={bx - 36} y={by - 10} fontSize={12.5} fontWeight={700} fill={ROSE}>
            {angleLabels.b}
          </text>
        </g>
      )}

      {/* Derékszög jelölés C-nél */}
      {showRightAngle && (
        <RightAngleMark vx={px} vy={py} ux={ax - px} uy={ay - py} wx={bx - px} wy={by - py} r={15} color={PURPLE} />
      )}
      {!showRightAngle && angleLabels?.c && (
        <g>
          <AngleArc vx={px} vy={py} ux={ax - px} uy={ay - py} wx={bx - px} wy={by - py} r={20} color={PURPLE} />
          <text x={px - 2} y={py + 32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
            {angleLabels.c}
          </text>
        </g>
      )}

      {/* Csúcspontok */}
      <circle cx={ax} cy={ay} r={3.6} fill={INDIGO} />
      <circle cx={bx} cy={by} r={3.6} fill={INDIGO} />
      <circle cx={cx} cy={cy} r={3.6} fill={SLATE} />
      <circle cx={px} cy={py} r={3.8} fill={PURPLE} />

      <text x={ax - 12} y={ay + 5} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
        A
      </text>
      <text x={bx + 12} y={by + 5} fontSize={13} fontWeight={700} fill={SLATE}>
        B
      </text>
      <text x={cx} y={cy + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        O
      </text>
      <text x={px + 4} y={py - 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        C
      </text>
    </svg>
  );
}

/**
 * 6. Rugalmas kör- és szögszámítási feladatábra példákhoz és kvízekhez (válaszszivárgás nélkül).
 */
export function CircleAngleQuizFigure({
  kind,
  label1,
  label2,
  label3,
  showRightAngle = true,
  maxWidth = 380,
  ariaLabel,
}: {
  kind: 'thales-right' | 'thales-with-radius' | 'tangent-quad' | 'chord-triangle';
  label1?: string;
  label2?: string;
  label3?: string;
  showRightAngle?: boolean;
  maxWidth?: number;
  ariaLabel?: string;
}) {
  if (kind === 'thales-right') {
    return (
      <ThalesTheoremFigure
        cAngleDeg={-122}
        showProofRadii={false}
        showRightAngle={showRightAngle}
        angleLabels={{ a: label1, b: label2, c: label3 }}
        maxWidth={maxWidth}
        ariaLabel={ariaLabel}
      />
    );
  }

  const W = 380;
  const H = 250;

  if (kind === 'thales-with-radius') {
    const cx = 190;
    const cy = 152;
    const R = 98;
    const ax = cx - R;
    const ay = cy;
    const bx = cx + R;
    const by = cy;
    const rad = (-56 * Math.PI) / 180;
    const px = cx + R * Math.cos(rad);
    const py = cy + R * Math.sin(rad);

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Thalész-háromszög középponti sugárral'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        <path d={`M ${ax} ${ay} A ${R} ${R} 0 0 1 ${bx} ${by}`} fill="rgba(79, 70, 229, 0.05)" stroke={SLATE} strokeWidth={2.2} />
        <path d={`M ${ax} ${ay} A ${R} ${R} 0 0 0 ${bx} ${by}`} fill="none" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="4 4" />
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={INDIGO} strokeWidth={2.3} />
        <line x1={ax} y1={ay} x2={px} y2={py} stroke={SLATE} strokeWidth={2.1} />
        <line x1={bx} y1={by} x2={px} y2={py} stroke={SLATE} strokeWidth={2.1} />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={PURPLE} strokeWidth={2} />
        {showRightAngle && (
          <RightAngleMark vx={px} vy={py} ux={ax - px} uy={ay - py} wx={bx - px} wy={by - py} r={14} color={PURPLE} />
        )}
        {label1 && (
          <g>
            <AngleArc vx={ax} vy={ay} ux={bx - ax} uy={by - ay} wx={px - ax} wy={py - ay} r={24} color={EMERALD} />
            <text x={ax + 30} y={ay - 8} fontSize={12.5} fontWeight={700} fill={EMERALD}>
              {label1}
            </text>
          </g>
        )}
        {label2 && (
          <g>
            <AngleArc vx={cx} vy={cy} ux={px - cx} uy={py - cy} wx={bx - cx} wy={by - cy} r={22} color={ROSE} />
            <text x={cx + 28} y={cy - 10} fontSize={12.5} fontWeight={700} fill={ROSE}>
              {label2}
            </text>
          </g>
        )}
        <circle cx={ax} cy={ay} r={3.5} fill={INDIGO} />
        <circle cx={bx} cy={by} r={3.5} fill={INDIGO} />
        <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
        <circle cx={px} cy={py} r={3.5} fill={PURPLE} />
        <text x={ax - 10} y={ay + 5} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
          A
        </text>
        <text x={bx + 10} y={by + 5} fontSize={12.5} fontWeight={700} fill={SLATE}>
          B
        </text>
        <text x={cx} y={cy + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          O
        </text>
        <text x={px + 2} y={py - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
          C
        </text>
      </svg>
    );
  }

  if (kind === 'tangent-quad') {
    const cx = 135;
    const cy = 128;
    const R = 72;
    // Két érintési pont T1 (fent-jobbra) és T2 (lent-jobbra)
    const a1 = (-52 * Math.PI) / 180;
    const a2 = (52 * Math.PI) / 180;
    const t1x = cx + R * Math.cos(a1);
    const t1y = cy + R * Math.sin(a1);
    const t2x = cx + R * Math.cos(a2);
    const t2y = cy + R * Math.sin(a2);
    // Külső P pont az érintők metszéspontjában: x = cx + R / cos(52°), y = cy
    const px = cx + R / Math.cos(a2);
    const py = cy;

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        style={{ maxWidth }}
        role="img"
        aria-label={ariaLabel ?? 'Külső P pontból a körhöz húzott két érintő és a sugarak négyszöge'}
      >
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />
        <circle cx={cx} cy={cy} r={R} fill="rgba(124, 58, 237, 0.05)" stroke={SLATE} strokeWidth={2} />
        <polygon points={`${cx},${cy} ${t1x},${t1y} ${px},${py} ${t2x},${t2y}`} fill="rgba(79, 70, 229, 0.07)" stroke="none" />
        <line x1={cx} y1={cy} x2={t1x} y2={t1y} stroke={PURPLE} strokeWidth={2.1} />
        <line x1={cx} y1={cy} x2={t2x} y2={t2y} stroke={PURPLE} strokeWidth={2.1} />
        <line x1={t1x} y1={t1y} x2={px} y2={py} stroke={ROSE} strokeWidth={2.2} />
        <line x1={t2x} y1={t2y} x2={px} y2={py} stroke={ROSE} strokeWidth={2.2} />

        {showRightAngle && (
          <g>
            <RightAngleMark vx={t1x} vy={t1y} ux={cx - t1x} uy={cy - t1y} wx={px - t1x} wy={py - t1y} r={13} color={ROSE} />
            <RightAngleMark vx={t2x} vy={t2y} ux={px - t2x} uy={py - t2y} wx={cx - t2x} wy={cy - t2y} r={13} color={ROSE} />
          </g>
        )}

        {label1 && (
          <g>
            <AngleArc vx={cx} vy={cy} ux={t1x - cx} uy={t1y - cy} wx={t2x - cx} wy={t2y - cy} r={22} color={INDIGO} />
            <text x={cx + 28} y={cy + 4} fontSize={12.5} fontWeight={700} fill={INDIGO}>
              {label1}
            </text>
          </g>
        )}
        {label2 && (
          <g>
            <AngleArc vx={px} vy={py} ux={t2x - px} uy={t2y - py} wx={t1x - px} wy={t1y - py} r={24} color={AMBER} />
            <text x={px - 38} y={py + 4} fontSize={12.5} fontWeight={700} fill={AMBER}>
              {label2}
            </text>
          </g>
        )}

        <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
        <circle cx={t1x} cy={t1y} r={3.5} fill={ROSE} />
        <circle cx={t2x} cy={t2y} r={3.5} fill={ROSE} />
        <circle cx={px} cy={py} r={3.5} fill={INDIGO} />
        <text x={cx - 12} y={cy + 5} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
          O
        </text>
        <text x={t1x} y={t1y - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          A
        </text>
        <text x={t2x} y={t2y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          B
        </text>
        <text x={px + 10} y={py + 5} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          P
        </text>
      </svg>
    );
  }

  // kind === 'chord-triangle'
  return (
    <CircleTangentFigure
      mode="chord-isosceles"
      givenAngle={label1}
      unknownLabel={label2}
      maxWidth={maxWidth}
      ariaLabel={ariaLabel}
    />
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Egyenes és kör kölcsönös helyzete (külső, érintő, szelő)
// ─────────────────────────────────────────────────────────────

export function LineCirclePositionsFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const W = 540;
  const H = 205;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Egyenes és kör három kölcsönös helyzete: külső egyenes, érintő és szelő"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* 1. Külső egyenes */}
      <g>
        <text x={90} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
          Külső egyenes (0 pont)
        </text>
        <circle cx={90} cy={88} r={42} fill="rgba(100,116,139,0.08)" stroke={SLATE} strokeWidth={2.1} />
        <circle cx={90} cy={88} r={3} fill={SLATE} />
        <text x={78} y={85} fontSize={11} fontWeight={800} fill={SLATE}>O</text>
        {/* Egyenes nyíl nélkül */}
        <line x1={24} y1={148} x2={156} y2={148} stroke={MUTED} strokeWidth={2.2} />
        <text x={150} y={142} fontSize={11} fontWeight={700} fill={MUTED}>e</text>
        {/* Távolság d > r */}
        <line x1={90} y1={88} x2={90} y2={148} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
        <RightAngleMark vx={90} vy={148} ux={1} uy={0} wx={0} wy={-1} r={11} color={INDIGO} />
        <text x={96} y={122} fontSize={10.5} fontWeight={700} fill={INDIGO}>d</text>
        <text x={90} y={175} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>d &gt; r</text>
        <text x={90} y={192} textAnchor="middle" fontSize={10} fill={MUTED}>nincs közös pont</text>
      </g>

      <line x1={180} y1={20} x2={180} y2={192} stroke={GRID} strokeWidth={1.2} />

      {/* 2. Érintő */}
      <g>
        <text x={270} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
          Érintő (1 közös pont)
        </text>
        <circle cx={270} cy={92} r={44} fill="rgba(225,29,72,0.07)" stroke={SLATE} strokeWidth={2.1} />
        <circle cx={270} cy={92} r={3} fill={SLATE} />
        <text x={257} y={90} fontSize={11} fontWeight={800} fill={SLATE}>O</text>
        {/* Érintő egyenes nyíl nélkül */}
        <line x1={202} y1={136} x2={338} y2={136} stroke={ROSE} strokeWidth={2.3} />
        <text x={332} y={130} fontSize={11} fontWeight={700} fill={ROSE}>e</text>
        {/* Sugár OT ⊥ e */}
        <line x1={270} y1={92} x2={270} y2={136} stroke={PURPLE} strokeWidth={2} />
        <RightAngleMark vx={270} vy={136} ux={1} uy={0} wx={0} wy={-1} r={12} color={ROSE} />
        <circle cx={270} cy={136} r={3.5} fill={ROSE} />
        <text x={270} y={151} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>T</text>
        <text x={258} y={118} fontSize={10.5} fontWeight={700} fill={PURPLE}>r</text>
        <text x={270} y={175} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>d = r</text>
        <text x={270} y={192} textAnchor="middle" fontSize={10} fill={MUTED}>OT ⊥ e az érintési pontban</text>
      </g>

      <line x1={360} y1={20} x2={360} y2={192} stroke={GRID} strokeWidth={1.2} />

      {/* 3. Szelő */}
      <g>
        <text x={450} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill={EMERALD}>
          Szelő (2 közös pont)
        </text>
        <circle cx={450} cy={92} r={44} fill="rgba(5,150,105,0.08)" stroke={SLATE} strokeWidth={2.1} />
        <circle cx={450} cy={92} r={3} fill={SLATE} />
        <text x={438} y={88} fontSize={11} fontWeight={800} fill={SLATE}>O</text>
        {/* Szelő egyenes nyíl nélkül */}
        <line x1={382} y1={116} x2={518} y2={116} stroke={EMERALD} strokeWidth={2.3} />
        <text x={512} y={110} fontSize={11} fontWeight={700} fill={EMERALD}>e</text>
        {/* Távolság d < r */}
        <line x1={450} y1={92} x2={450} y2={116} stroke={INDIGO} strokeWidth={1.7} strokeDasharray="4 2" />
        <RightAngleMark vx={450} vy={116} ux={1} uy={0} wx={0} wy={-1} r={10} color={INDIGO} />
        {/* Metszéspontok A, B: dx = sqrt(44^2 - 24^2) ≈ 36.88 */}
        <circle cx={413.1} cy={116} r={3.5} fill={EMERALD} />
        <circle cx={486.9} cy={116} r={3.5} fill={EMERALD} />
        <text x={404} y={131} fontSize={10.5} fontWeight={800} fill={EMERALD}>A</text>
        <text x={491} y={131} fontSize={10.5} fontWeight={800} fill={EMERALD}>B</text>
        <text x={450} y={175} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>d &lt; r</text>
        <text x={450} y={192} textAnchor="middle" fontSize={10} fill={MUTED}>az AB szakasz húr a körben</text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Külső pontból húzott két érintőszakasz egyenlősége (8. o.)
// ─────────────────────────────────────────────────────────────

export function TwoTangentsDeltoidFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  const W = 420;
  const H = 215;
  const cx = 126;
  const cy = 104;
  const r = 64;
  const px = 342;
  const py = 104;
  // cos(theta) = r / (px - cx) = 64 / 216
  const d = px - cx;
  const cosT = r / d;
  const sinT = Math.sqrt(1 - cosT * cosT);
  const ax = cx + r * cosT;
  const ay = cy - r * sinT;
  const bx = cx + r * cosT;
  const by = cy + r * sinT;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Külső P pontból a körhöz húzott PA és PB érintőszakaszok egyenlő hosszúak, OAPB szimmetrikus deltoid"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <circle cx={cx} cy={cy} r={r} fill="rgba(79,70,229,0.06)" stroke={SLATE} strokeWidth={2.1} />

      {/* Szimmetriatengely OP */}
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 4" />

      {/* Sugarak OA, OB */}
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={PURPLE} strokeWidth={2.1} />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2.1} />
      <EqualTick x1={cx} y1={cy} x2={ax} y2={ay} count={1} color={PURPLE} />
      <EqualTick x1={cx} y1={cy} x2={bx} y2={by} count={1} color={PURPLE} />

      {/* Érintőszakaszok PA, PB (nyíl nélkül!) */}
      <line x1={ax} y1={ay} x2={px} y2={py} stroke={ROSE} strokeWidth={2.4} />
      <line x1={bx} y1={by} x2={px} y2={py} stroke={ROSE} strokeWidth={2.4} />
      <EqualTick x1={ax} y1={ay} x2={px} y2={py} count={2} color={ROSE} />
      <EqualTick x1={bx} y1={by} x2={px} y2={py} count={2} color={ROSE} />

      {/* Derékszögek A-nál és B-nél */}
      <RightAngleMark vx={ax} vy={ay} ux={cx - ax} uy={cy - ay} wx={px - ax} wy={py - ay} r={13} color={ROSE} />
      <RightAngleMark vx={bx} vy={by} ux={px - bx} uy={py - by} wx={cx - bx} wy={cy - by} r={13} color={ROSE} />

      {/* Pontok és feliratok */}
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <circle cx={ax} cy={ay} r={3.8} fill={ROSE} />
      <circle cx={bx} cy={by} r={3.8} fill={ROSE} />
      <circle cx={px} cy={py} r={3.8} fill={INDIGO} />

      <text x={cx - 12} y={cy + 4} textAnchor="end" fontSize={12.5} fontWeight={800} fill={SLATE}>O</text>
      <text x={ax} y={ay - 10} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>A</text>
      <text x={bx} y={by + 16} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>B</text>
      <text x={px + 10} y={py + 4} fontSize={12.5} fontWeight={800} fill={INDIGO}>P</text>

      <text x={122} y={66} fontSize={11} fontWeight={700} fill={PURPLE}>r</text>
      <text x={122} y={149} fontSize={11} fontWeight={700} fill={PURPLE}>r</text>
      <text x={256} y={62} fontSize={11} fontWeight={800} fill={ROSE}>PA = PB</text>

      <text x={W / 2} y={200} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        PA = PB,   OA ⊥ PA,   OB ⊥ PB   és   AOB∠ + APB∠ = 180°
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Két kör kölcsönös helyzete a centrális alapján (8. o.)
// ─────────────────────────────────────────────────────────────

export function TwoCirclesCentralisFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const W = 540;
  const H = 205;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Két kör kölcsönös helyzete a középpontok távolsága és a sugarak összege vagy különbsége alapján"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      {/* 1. Kívül különálló */}
      <g>
        <rect x={8} y={10} width={125} height={185} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.1} />
        <text x={70} y={29} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={SLATE}>Különálló (0 pont)</text>
        <circle cx={42} cy={92} r={24} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={1.9} />
        <circle cx={104} cy={92} r={18} fill="rgba(5,150,105,0.08)" stroke={EMERALD} strokeWidth={1.9} />
        <line x1={42} y1={92} x2={104} y2={92} stroke={ROSE} strokeWidth={1.7} strokeDasharray="3 2" />
        <circle cx={42} cy={92} r={2.6} fill={INDIGO} />
        <circle cx={104} cy={92} r={2.6} fill={EMERALD} />
        <text x={70} y={154} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>d &gt; r₁ + r₂</text>
        <text x={70} y={173} textAnchor="middle" fontSize={9.5} fill={MUTED}>nem érnek össze</text>
      </g>

      {/* 2. Kívülről érintkező */}
      <g>
        <rect x={141} y={10} width={125} height={185} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.1} />
        <text x={203} y={29} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={INDIGO}>Kívülről érintkező</text>
        <circle cx={180} cy={92} r={26} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={1.9} />
        <circle cx={225} cy={92} r={19} fill="rgba(5,150,105,0.08)" stroke={EMERALD} strokeWidth={1.9} />
        <line x1={180} y1={92} x2={225} y2={92} stroke={ROSE} strokeWidth={1.8} />
        <circle cx={180} cy={92} r={2.6} fill={INDIGO} />
        <circle cx={225} cy={92} r={2.6} fill={EMERALD} />
        <circle cx={206} cy={92} r={3} fill={ROSE} />
        <text x={203} y={154} textAnchor="middle" fontSize={11} fontWeight={800} fill={INDIGO}>d = r₁ + r₂</text>
        <text x={203} y={173} textAnchor="middle" fontSize={9.5} fill={MUTED}>1 közös érintési pont</text>
      </g>

      {/* 3. Metsző */}
      <g>
        <rect x={274} y={10} width={125} height={185} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.1} />
        <text x={336} y={29} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={EMERALD}>Metsző (2 pont)</text>
        <circle cx={320} cy={92} r={28} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={1.9} />
        <circle cx={352} cy={92} r={22} fill="rgba(5,150,105,0.08)" stroke={EMERALD} strokeWidth={1.9} />
        <line x1={320} y1={92} x2={352} y2={92} stroke={ROSE} strokeWidth={1.8} />
        <circle cx={320} cy={92} r={2.6} fill={INDIGO} />
        <circle cx={352} cy={92} r={2.6} fill={EMERALD} />
        <text x={336} y={154} textAnchor="middle" fontSize={10.2} fontWeight={800} fill={EMERALD}>|r₁−r₂| &lt; d &lt; r₁+r₂</text>
        <text x={336} y={173} textAnchor="middle" fontSize={9.5} fill={MUTED}>2 közös metszéspont</text>
      </g>

      {/* 4. Belülről érintkező */}
      <g>
        <rect x={407} y={10} width={125} height={185} rx={8} fill="#f8fafc" stroke={GRID} strokeWidth={1.1} />
        <text x={469} y={29} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={PURPLE}>Belülről érintkező</text>
        <circle cx={466} cy={92} r={34} fill="rgba(79,70,229,0.07)" stroke={INDIGO} strokeWidth={1.9} />
        <circle cx={481} cy={92} r={19} fill="rgba(5,150,105,0.10)" stroke={EMERALD} strokeWidth={1.9} />
        <line x1={466} y1={92} x2={481} y2={92} stroke={ROSE} strokeWidth={1.8} />
        <circle cx={466} cy={92} r={2.6} fill={INDIGO} />
        <circle cx={481} cy={92} r={2.6} fill={EMERALD} />
        <circle cx={500} cy={92} r={3} fill={ROSE} />
        <text x={469} y={154} textAnchor="middle" fontSize={11} fontWeight={800} fill={PURPLE}>d = |r₁ − r₂|</text>
        <text x={469} y={173} textAnchor="middle" fontSize={9.5} fill={MUTED}>1 közös pont belül</text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Húr és az egyenlő szárú sugár-háromszög felező merőlegese
// ─────────────────────────────────────────────────────────────

export function ChordRadiusIsoscelesFigure({ maxWidth = 390 }: { maxWidth?: number }) {
  const W = 390;
  const H = 220;
  const cx = 195;
  const cy = 104;
  const r = 74;
  // Húr y = 148 -> dy = 44 -> dx = sqrt(74^2 - 44^2) = sqrt(5476 - 1936) = sqrt(3540) ≈ 59.5
  const ax = cx - 59.5;
  const ay = 148;
  const bx = cx + 59.5;
  const by = 148;
  const mx = cx;
  const my = 148;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Húrhoz tartozó egyenlő szárú OAB sugár-háromszög és a középpontból bocsátott merőleges felezőpontja"
      style={{ maxWidth }}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" />

      <circle cx={cx} cy={cy} r={r} fill="rgba(79,70,229,0.06)" stroke={SLATE} strokeWidth={2.1} />

      {/* OAB háromszög kitöltése */}
      <polygon
        points={`${cx},${cy} ${ax},${ay} ${bx},${by}`}
        fill="rgba(124,58,237,0.10)"
        stroke="none"
      />

      {/* Sugarak OA és OB */}
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2.2} />
      <EqualTick x1={cx} y1={cy} x2={ax} y2={ay} count={1} color={PURPLE} />
      <EqualTick x1={cx} y1={cy} x2={bx} y2={by} count={1} color={PURPLE} />

      {/* Húr AB */}
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={INDIGO} strokeWidth={2.4} />
      <EqualTick x1={ax} y1={ay} x2={mx} y2={my} count={2} color={INDIGO} />
      <EqualTick x1={mx} y1={my} x2={bx} y2={by} count={2} color={INDIGO} />

      {/* Középpontból húzott merőleges OM */}
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 3" />
      <RightAngleMark vx={mx} vy={my} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />

      {/* Egyenlő alapszögek */}
      <AngleArc vx={ax} vy={ay} ux={bx - ax} uy={0} wx={cx - ax} wy={cy - ay} r={20} color={ROSE} />
      <AngleArc vx={bx} vy={by} ux={cx - bx} uy={cy - by} wx={ax - bx} wy={0} r={20} color={ROSE} />
      <text x={ax + 26} y={ay - 6} fontSize={11.5} fontWeight={800} fill={ROSE}>α</text>
      <text x={bx - 33} y={by - 6} fontSize={11.5} fontWeight={800} fill={ROSE}>α</text>

      {/* Pontok és nevek */}
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <circle cx={ax} cy={ay} r={3.5} fill={INDIGO} />
      <circle cx={bx} cy={by} r={3.5} fill={INDIGO} />
      <circle cx={mx} cy={my} r={3} fill={EMERALD} />

      <text x={cx} y={cy - 10} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>O</text>
      <text x={ax - 12} y={ay + 12} fontSize={12.5} fontWeight={800} fill={INDIGO}>A</text>
      <text x={bx + 6} y={by + 12} fontSize={12.5} fontWeight={800} fill={INDIGO}>B</text>
      <text x={mx} y={my + 16} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>F</text>
      <text x={cx - 38} y={cy + 20} fontSize={11} fontWeight={700} fill={PURPLE}>r</text>
      <text x={cx + 31} y={cy + 20} fontSize={11} fontWeight={700} fill={PURPLE}>r</text>

      <text x={W / 2} y={204} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        OA = OB = r  ⇒  OAB egyenlő szárú, és OF ⊥ AB felezi a húrt!
      </text>
    </svg>
  );
}
