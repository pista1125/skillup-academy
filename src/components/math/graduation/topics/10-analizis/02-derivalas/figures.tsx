/** 10.2 A derivált és a deriválási szabályok (emelt szint) – egyedi SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** Nyílhegy (x1, y1) -> (x2, y2) szakaszhoz, a hegy (x2, y2)-nél áll. */
function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.8) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 7;
  const hy = y2 - uy * 7;
  const px = -uy * 4;
  const py = ux * 4;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/**
 * Magyar derékszög-jelölés (negyedkörív + benne pont) tengelypárhuzamos befogókhoz.
 * dx ∈ {-1, 1} a vízszintes, dy ∈ {-1, 1} a függőleges irányt adja meg (SVG koordinátákban).
 */
function rightAngleCorner(cx: number, cy: number, dx: -1 | 1, dy: -1 | 1, r = 13, color = SLATE) {
  const ax = cx + dx * r;
  const ay = cy;
  const bx = cx;
  const by = cy + dy * r;
  const sweep = dx * dy > 0 ? 1 : 0;
  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={cx + dx * r * 0.45} cy={cy + dy * r * 0.45} r={2.2} fill={color} />
    </g>
  );
}

/**
 * Magyar derékszög-jelölés tetszőleges irányú két merőleges egységvektor (u és v) közé.
 */
function rotatedRightAngle(
  cx: number,
  cy: number,
  ux: number,
  uy: number,
  vx: number,
  vy: number,
  r = 14,
  color = SLATE,
) {
  const ax = cx + ux * r;
  const ay = cy + uy * r;
  const bx = cx + vx * r;
  const by = cy + vy * r;
  const cross = ux * vy - uy * vx;
  const sweep = cross > 0 ? 1 : 0;
  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={cx + (ux + vx) * r * 0.36} cy={cy + (uy + vy) * r * 0.36} r={2.2} fill={color} />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Szelőből érintő (differenciahányados határértéke)
// ─────────────────────────────────────────────────────────────

export function SecantToTangentFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // f(x) = 0.25x² + 0.5, x ∈ [0, 4.4]
  const ox = 64;
  const oy = 216;
  const sx = 64;
  const sy = 36;
  const X = (x: number) => ox + x * sx;
  const Y = (y: number) => oy - y * sy;
  const f = (x: number) => 0.25 * x * x + 0.5;

  const curvePts = Array.from({ length: 45 }, (_, i) => {
    const x = i * 0.1;
    return `${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`;
  }).join(' ');

  const x0 = 1.0;
  const y0 = f(x0); // 0.75
  const x1 = 3.4;
  const y1 = f(x1); // 3.39
  const x2 = 2.1;
  const y2 = f(x2); // 1.6025

  // Érintő x0 = 1-nél: y = 0.5(x - 1) + 0.75 = 0.5x + 0.25
  const tanY = (x: number) => 0.5 * x + 0.25;

  return (
    <svg
      viewBox="0 0 540 260"
      role="img"
      aria-label="Szelőből érintő: ahogy h tart a nullához, a P és Q pontokon átmenő szelő az érintő egyenesbe fordul át"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={244} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Szelőből érintő: a differenciahányados határértéke (h → 0)
      </text>

      {/* Tengelyek */}
      {arrowLine(40, oy, 365, oy, SLATE, 1.5)}
      {arrowLine(ox, 232, ox, 44, SLATE, 1.5)}
      <text x={372} y={oy + 4} fontSize={12} fontWeight={600} fill={SLATE}>
        x
      </text>
      <text x={ox - 14} y={48} fontSize={12} fontWeight={600} fill={SLATE}>
        y
      </text>

      {/* Vetítővonalak */}
      <line x1={X(x0)} y1={oy} x2={X(x0)} y2={Y(y0)} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={X(x1)} y1={oy} x2={X(x1)} y2={Y(y1)} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
      <text x={X(x0)} y={oy + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        x₀
      </text>
      <text x={X(x1)} y={oy + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={AMBER}>
        x₀ + h
      </text>

      {/* Meredekség-háromszög a szelőhöz */}
      <line x1={X(x0)} y1={Y(y0)} x2={X(x1)} y2={Y(y0)} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 3" />
      <line x1={X(x1)} y1={Y(y0)} x2={X(x1)} y2={Y(y1)} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 3" />
      {rightAngleCorner(X(x1), Y(y0), -1, -1, 13, AMBER)}

      <text x={(X(x0) + X(x1)) / 2} y={Y(y0) + 15} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        h
      </text>
      <text x={X(x1) + 7} y={(Y(y0) + Y(y1)) / 2 + 4} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        f(x₀+h) − f(x₀)
      </text>

      {/* Görbe */}
      <polyline points={curvePts} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <text x={X(4.15)} y={Y(f(4.15)) - 4} fontSize={12} fontWeight={700} fill={INDIGO}>
        y = f(x)
      </text>

      {/* 1. szelő (P -> Q1) */}
      <line x1={X(0.5)} y1={Y(y0 + ((y1 - y0) / (x1 - x0)) * (0.5 - x0))} x2={X(3.75)} y2={Y(y0 + ((y1 - y0) / (x1 - x0)) * (3.75 - x0))} stroke={AMBER} strokeWidth={1.8} />
      {/* 2. köztes szelő (P -> Q2) */}
      <line x1={X(0.4)} y1={Y(y0 + ((y2 - y0) / (x2 - x0)) * (0.4 - x0))} x2={X(3.6)} y2={Y(y0 + ((y2 - y0) / (x2 - x0)) * (3.6 - x0))} stroke={PURPLE} strokeWidth={1.5} strokeDasharray="5 3" />
      {/* Érintő */}
      <line x1={X(0.1)} y1={Y(tanY(0.1))} x2={X(4.1)} y2={Y(tanY(4.1))} stroke={ROSE} strokeWidth={2.2} />

      {/* Pontok */}
      <circle cx={X(x0)} cy={Y(y0)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <circle cx={X(x2)} cy={Y(y2)} r={3.8} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={X(x1)} cy={Y(y1)} r={4.2} fill={AMBER} stroke="#fff" strokeWidth={1.4} />

      <text x={X(x0) - 10} y={Y(y0) - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        P
      </text>
      <text x={X(x2) - 8} y={Y(y2) - 8} textAnchor="end" fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
        Q′
      </text>
      <text x={X(x1) - 8} y={Y(y1) - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        Q
      </text>

      {/* Jobb oldali összefoglaló kártya */}
      <rect x={378} y={54} width={144} height={174} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={450} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        Szelő meredeksége:
      </text>
      <text x={450} y={96} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        f(x₀ + h) − f(x₀)
      </text>
      <line x1={398} y1={102} x2={502} y2={102} stroke={SLATE} strokeWidth={1.2} />
      <text x={450} y={116} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        h
      </text>

      {arrowLine(450, 124, 450, 148, ROSE, 1.8)}
      <text x={476} y={140} fontSize={10.5} fontWeight={700} fill={ROSE}>
        h → 0
      </text>

      <rect x={390} y={154} width={120} height={62} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={450} y={174} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Érintő meredeksége:
      </text>
      <text x={450} y={195} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_ROSE}>
        m = f′(x₀)
      </text>
      <text x={450} y={210} textAnchor="middle" fontSize={10} fill={ROSE}>
        (differenciálhányados)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Az érintő egyenlete és meredekség-háromszög (+ normális)
// ─────────────────────────────────────────────────────────────

export function TangentEquationFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // f(x) = -0.18(x - 4)² + 3.4, érintési pont x0 = 2 -> y0 = 2.68, f'(2) = 0.72
  const ox = 58;
  const oy = 212;
  const sx = 64;
  const sy = 44;
  const X = (x: number) => ox + x * sx;
  const Y = (y: number) => oy - y * sy;
  const f = (x: number) => -0.18 * (x - 4) * (x - 4) + 3.4;

  const curvePts = Array.from({ length: 51 }, (_, i) => {
    const x = 0.2 + i * 0.095;
    return `${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`;
  }).join(' ');

  const x0 = 2.0;
  const y0 = f(x0); // 2.68
  const m = 0.72;
  const tanY = (x: number) => y0 + m * (x - x0);

  // Érintő egységvektora SVG koordinátákban
  const tdx = X(3) - X(2);
  const tdy = Y(tanY(3)) - Y(y0);
  const tLen = Math.hypot(tdx, tdy);
  const ux = tdx / tLen;
  const uy = tdy / tLen;
  // Normális egységvektora (lefelé-jobbra merőleges az érintőre)
  const nx = -uy;
  const ny = ux;

  return (
    <svg
      viewBox="0 0 540 256"
      role="img"
      aria-label="Az érintő egyenlete, a meredekség-háromszög magyar derékszöggel és a normális egyenes"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={240} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Az érintő egyenlete és a meredekség-háromszög
      </text>

      {/* Tengelyek */}
      {arrowLine(36, oy, 358, oy, SLATE, 1.5)}
      {arrowLine(ox, 232, ox, 42, SLATE, 1.5)}
      <text x={364} y={oy + 4} fontSize={12} fontWeight={600} fill={SLATE}>
        x
      </text>
      <text x={ox - 14} y={46} fontSize={12} fontWeight={600} fill={SLATE}>
        y
      </text>

      {/* Vetítés x0, y0 */}
      <line x1={X(x0)} y1={oy} x2={X(x0)} y2={Y(y0)} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={ox} y1={Y(y0)} x2={X(x0)} y2={Y(y0)} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
      <text x={X(x0)} y={oy + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        x₀
      </text>
      <text x={ox - 8} y={Y(y0) + 4} textAnchor="end" fontSize={11.5} fontWeight={600} fill={SLATE}>
        y₀
      </text>

      {/* Görbe */}
      <polyline points={curvePts} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <text x={X(4.45)} y={Y(f(4.45)) + 16} fontSize={12} fontWeight={700} fill={INDIGO}>
        y = f(x)
      </text>

      {/* Normális egyenes */}
      <line
        x1={X(x0) - nx * 42}
        y1={Y(y0) - ny * 42}
        x2={X(x0) + nx * 82}
        y2={Y(y0) + ny * 82}
        stroke={EMERALD}
        strokeWidth={1.7}
        strokeDasharray="5 3"
      />
      <text x={X(x0) + nx * 70 + 8} y={Y(y0) + ny * 70 + 4} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        normális
      </text>
      {/* Magyar derékszög az érintő és a normális között */}
      {rotatedRightAngle(X(x0), Y(y0), ux, uy, nx, ny, 14, EMERALD)}

      {/* Érintő egyenes */}
      <line x1={X(0.2)} y1={Y(tanY(0.2))} x2={X(4.1)} y2={Y(tanY(4.1))} stroke={ROSE} strokeWidth={2.3} />
      <text x={X(3.75)} y={Y(tanY(3.75)) - 10} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        érintő (e)
      </text>

      {/* Meredekség-háromszög: Δx = 1, Δy = f'(x0) */}
      <line x1={X(x0)} y1={Y(y0)} x2={X(x0 + 1)} y2={Y(y0)} stroke={AMBER} strokeWidth={1.7} />
      <line x1={X(x0 + 1)} y1={Y(y0)} x2={X(x0 + 1)} y2={Y(tanY(x0 + 1))} stroke={AMBER} strokeWidth={1.7} />
      {rightAngleCorner(X(x0 + 1), Y(y0), -1, -1, 12, AMBER)}

      <text x={X(x0 + 0.5)} y={Y(y0) + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        Δx = 1
      </text>
      <text x={X(x0 + 1) + 7} y={(Y(y0) + Y(tanY(x0 + 1))) / 2 + 4} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        Δy = f′(x₀)
      </text>

      {/* Érintési pont */}
      <circle cx={X(x0)} cy={Y(y0)} r={4.8} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={X(x0) - 8} y={Y(y0) - 10} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        P(x₀; y₀)
      </text>

      {/* Képletkártya jobbra */}
      <rect x={372} y={48} width={150} height={186} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <rect x={382} y={58} width={130} height={58} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={447} y={76} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        Érintő egyenlete:
      </text>
      <text x={447} y={96} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        y − y₀ = f′(x₀)(x − x₀)
      </text>
      <text x={447} y={110} textAnchor="middle" fontSize={9.5} fill={ROSE}>
        ahol y₀ = f(x₀), m = f′(x₀)
      </text>

      <rect x={382} y={124} width={130} height={46} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={447} y={143} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        Irányszög:
      </text>
      <text x={447} y={160} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        tan α = f′(x₀)
      </text>

      <rect x={382} y={178} width={130} height={46} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={447} y={197} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Normális meredeksége:
      </text>
      <text x={447} y={214} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        mₙ = −1 / f′(x₀)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Fizikai jelentés: út-idő -> sebesség -> gyorsulás
// ─────────────────────────────────────────────────────────────

export function PhysicsVelocityFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal panel: s(t) = 0.5 t² (t ∈ [0, 3.6])
  const ox1 = 48;
  const oy1 = 196;
  const sx1 = 48;
  const sy1 = 18;
  const X1 = (t: number) => ox1 + t * sx1;
  const Y1 = (s: number) => oy1 - s * sy1;
  const sPts = Array.from({ length: 37 }, (_, i) => {
    const t = i * 0.1;
    return `${X1(t).toFixed(1)},${Y1(0.5 * t * t).toFixed(1)}`;
  }).join(' ');

  // Jobb panel: v(t) = s'(t) = t (egyenes)
  const ox2 = 316;
  const oy2 = 196;
  const sx2 = 48;
  const sy2 = 32;
  const X2 = (t: number) => ox2 + t * sx2;
  const Y2 = (v: number) => oy2 - v * sy2;

  return (
    <svg
      viewBox="0 0 540 248"
      role="img"
      aria-label="A derivált fizikai jelentése: az út-idő függvény deriváltja a pillanatnyi sebesség, a sebesség deriváltja a gyorsulás"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={232} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Fizikai jelentés: út → pillanatnyi sebesség → gyorsulás
      </text>

      {/* Bal panel: s(t) */}
      <rect x={20} y={40} width={224} height={188} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={132} y={58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Út–idő grafikon: s(t)
      </text>
      {arrowLine(34, oy1, 230, oy1, SLATE, 1.4)}
      {arrowLine(ox1, 208, ox1, 68, SLATE, 1.4)}
      <text x={234} y={oy1 + 4} fontSize={11} fontWeight={600} fill={SLATE}>
        t
      </text>
      <text x={ox1 - 12} y={74} fontSize={11} fontWeight={600} fill={SLATE}>
        s
      </text>

      <polyline points={sPts} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      {/* Érintő t0 = 2-nél: s(2) = 2, v(2) = 2, érintő: s = 2t - 2 */}
      <line x1={X1(0.8)} y1={Y1(-0.4)} x2={X1(3.4)} y2={Y1(4.8)} stroke={ROSE} strokeWidth={2} />
      {/* Meredekség-háromszög */}
      <line x1={X1(2)} y1={Y1(2)} x2={X1(3)} y2={Y1(2)} stroke={AMBER} strokeWidth={1.5} />
      <line x1={X1(3)} y1={Y1(2)} x2={X1(3)} y2={Y1(4)} stroke={AMBER} strokeWidth={1.5} />
      {rightAngleCorner(X1(3), Y1(2), -1, -1, 10, AMBER)}
      <circle cx={X1(2)} cy={Y1(2)} r={4} fill={ROSE} stroke="#fff" strokeWidth={1.3} />

      <text x={X1(2.5)} y={Y1(2) + 13} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_AMBER}>
        Δt
      </text>
      <text x={X1(3) + 5} y={(Y1(2) + Y1(4)) / 2 + 3} fontSize={10} fontWeight={700} fill={DARK_AMBER}>
        Δs
      </text>
      <text x={X1(2)} y={oy1 + 14} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        t₀
      </text>
      <line x1={X1(2)} y1={oy1} x2={X1(2)} y2={Y1(2)} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />

      <text x={132} y={221} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        Érintő meredeksége = v(t₀) = s′(t₀)
      </text>

      {/* Középső nyíl */}
      {arrowLine(248, 134, 290, 134, PURPLE, 2.2)}
      <text x={269} y={124} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        deriválás
      </text>
      <text x={269} y={150} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        d / dt
      </text>

      {/* Jobb panel: v(t) */}
      <rect x={294} y={40} width={226} height={188} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={407} y={58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Sebesség–idő grafikon: v(t) = s′(t)
      </text>
      {arrowLine(306, oy2, 504, oy2, SLATE, 1.4)}
      {arrowLine(ox2, 208, ox2, 68, SLATE, 1.4)}
      <text x={508} y={oy2 + 4} fontSize={11} fontWeight={600} fill={SLATE}>
        t
      </text>
      <text x={ox2 - 12} y={74} fontSize={11} fontWeight={600} fill={SLATE}>
        v
      </text>

      <line x1={X2(0)} y1={Y2(0)} x2={X2(3.4)} y2={Y2(3.4)} stroke={EMERALD} strokeWidth={2.4} />
      {/* Meredekség-háromszög v(t)-n */}
      <line x1={X2(1.5)} y1={Y2(1.5)} x2={X2(2.5)} y2={Y2(1.5)} stroke={PURPLE} strokeWidth={1.5} />
      <line x1={X2(2.5)} y1={Y2(1.5)} x2={X2(2.5)} y2={Y2(2.5)} stroke={PURPLE} strokeWidth={1.5} />
      {rightAngleCorner(X2(2.5), Y2(1.5), -1, -1, 10, PURPLE)}
      <text x={X2(2.0)} y={Y2(1.5) + 13} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        1 s
      </text>
      <text x={X2(2.5) + 6} y={(Y2(1.5) + Y2(2.5)) / 2 + 3} fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        a(t)
      </text>

      <text x={407} y={221} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Meredekség = a(t) = v′(t) = s″(t)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Hol NEM deriválható egy függvény?
// ─────────────────────────────────────────────────────────────

export function NonDifferentiableFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // 3. panel: cbrt(x) görbe
  const cx3 = 442;
  const cy3 = 132;
  const cbrtPts = Array.from({ length: 49 }, (_, i) => {
    const t = -2.4 + i * 0.1;
    const x = cx3 + t * 22;
    const y = cy3 - Math.cbrt(t) * 26;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 540 232"
      role="img"
      aria-label="Három eset, amikor egy függvény nem deriválható: töréspont, szakadás és függőleges érintő"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={216} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Három tipikus eset, amikor a függvény NEM deriválható x₀-ban
      </text>

      {/* 1. Töréspont */}
      <rect x={20} y={40} width={158} height={172} rx={10} fill="#ffffff" stroke={ROSE} strokeWidth={1.4} />
      <text x={99} y={58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        1. Töréspont (|x|)
      </text>
      {arrowLine(32, 162, 166, 162, SLATE, 1.2)}
      {arrowLine(99, 174, 99, 72, SLATE, 1.2)}
      <polyline points="42,105 99,162 156,105" fill="none" stroke={INDIGO} strokeWidth={2.4} />
      <circle cx={99} cy={162} r={4.2} fill={ROSE} stroke="#fff" strokeWidth={1.3} />
      <text x={60} y={118} fontSize={10} fontWeight={700} fill={ROSE}>
        m = −1
      </text>
      <text x={118} y={118} fontSize={10} fontWeight={700} fill={EMERALD}>
        m = +1
      </text>
      <text x={99} y={190} textAnchor="middle" fontSize={10} fill={SLATE}>
        Folytonos, de bal és jobb
      </text>
      <text x={99} y={203} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_ROSE}>
        derivált nem egyezik!
      </text>

      {/* 2. Szakadás */}
      <rect x={191} y={40} width={158} height={172} rx={10} fill="#ffffff" stroke={AMBER} strokeWidth={1.4} />
      <text x={270} y={58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        2. Szakadási hely
      </text>
      {arrowLine(203, 162, 337, 162, SLATE, 1.2)}
      {arrowLine(270, 174, 270, 72, SLATE, 1.2)}
      <line x1={212} y1={144} x2={270} y2={144} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={270} y1={102} x2={328} y2={102} stroke={INDIGO} strokeWidth={2.4} />
      <circle cx={270} cy={144} r={4} fill="#ffffff" stroke={INDIGO} strokeWidth={2} />
      <circle cx={270} cy={102} r={4} fill={AMBER} stroke="#fff" strokeWidth={1.3} />
      <text x={270} y={190} textAnchor="middle" fontSize={10} fill={SLATE}>
        Nem folytonos x₀-ban,
      </text>
      <text x={270} y={203} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_AMBER}>
        ezért nem deriválható!
      </text>

      {/* 3. Függőleges érintő */}
      <rect x={362} y={40} width={158} height={172} rx={10} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
      <text x={441} y={58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        3. Függőleges érintő (∛x)
      </text>
      {arrowLine(374, cy3, 508, cy3, SLATE, 1.2)}
      {arrowLine(cx3, 174, cx3, 72, SLATE, 1.2)}
      <line x1={cx3} y1={78} x2={cx3} y2={172} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <polyline points={cbrtPts} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      <circle cx={cx3} cy={cy3} r={4} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      <text x={441} y={190} textAnchor="middle" fontSize={10} fill={SLATE}>
        Folytonos, de a meredekség
      </text>
      <text x={441} y={203} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        +∞ (nincs véges derivált)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Alapfüggvények derivált-táblázata
// ─────────────────────────────────────────────────────────────

export function BasicDerivativesTableFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const leftRows: [string, string][] = [
    ['c  (konstans)', '0'],
    ['x', '1'],
    ['xⁿ', 'n · xⁿ⁻¹'],
    ['√x', '1 / (2√x)'],
    ['1 / x', '−1 / x²'],
  ];
  const rightRows: [string, string][] = [
    ['eˣ', 'eˣ'],
    ['aˣ', 'aˣ · ln a'],
    ['ln x', '1 / x'],
    ['logₐ x', '1 / (x · ln a)'],
    ['sin x  /  cos x', 'cos x  /  −sin x'],
    ['tan x', '1 / cos² x'],
  ];

  return (
    <svg
      viewBox="0 0 540 250"
      role="img"
      aria-label="Az alapfüggvények deriváltjainak összefoglaló táblázata: hatvány, gyök, exponenciális, logaritmus és trigonometrikus függvények"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={234} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={270} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Alapfüggvények deriváltjai – kötelező emelt szintű eszköztár
      </text>

      {/* Bal oszlop: Hatvány és gyök */}
      <rect x={20} y={42} width={244} height={188} rx={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <rect x={20} y={42} width={244} height={28} rx={10} fill={INDIGO_BG} />
      <text x={82} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        f(x)
      </text>
      <text x={200} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        f′(x)
      </text>
      {leftRows.map(([fn, der], i) => {
        const y = 92 + i * 29;
        return (
          <g key={fn}>
            {i > 0 && <line x1={30} y1={y - 17} x2={254} y2={y - 17} stroke={GRID} strokeWidth={1} />}
            <text x={82} y={y} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
              {fn}
            </text>
            <text x={142} y={y} textAnchor="middle" fontSize={12} fill={MUTED}>
              →
            </text>
            <text x={202} y={y} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
              {der}
            </text>
          </g>
        );
      })}

      {/* Jobb oszlop: Exp, log, trig */}
      <rect x={276} y={42} width={244} height={188} rx={10} fill="#ffffff" stroke={EMERALD} strokeWidth={1.4} />
      <rect x={276} y={42} width={244} height={28} rx={10} fill={EMERALD_BG} />
      <text x={336} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        f(x)
      </text>
      <text x={456} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        f′(x)
      </text>
      {rightRows.map(([fn, der], i) => {
        const y = 89 + i * 25;
        return (
          <g key={fn}>
            {i > 0 && <line x1={286} y1={y - 15} x2={510} y2={y - 15} stroke={GRID} strokeWidth={1} />}
            <text x={338} y={y} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {fn}
            </text>
            <text x={392} y={y} textAnchor="middle" fontSize={11.5} fill={MUTED}>
              →
            </text>
            <text x={456} y={y} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
              {der}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Szorzat- és hányadosszabály szerkezeti sémája
// ─────────────────────────────────────────────────────────────

export function ProductQuotientRuleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 228"
      role="img"
      aria-label="A szorzatszabály és a hányadosszabály színekkel kiemelt szerkezeti sémája"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={212} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Szorzat- és hányadosszabály szerkezete
      </text>

      {/* Felső sáv: Szorzatszabály */}
      <rect x={22} y={42} width={496} height={74} rx={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={32} y={54} width={118} height={50} rx={8} fill={INDIGO_BG} />
      <text x={91} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Szorzatszabály
      </text>
      <text x={91} y={94} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        (f · g)′
      </text>

      <text x={166} y={84} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* f' · g */}
      <rect x={182} y={56} width={78} height={44} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={221} y={83} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        f′ · g
      </text>

      <text x={276} y={84} textAnchor="middle" fontSize={18} fontWeight={700} fill={EMERALD}>
        +
      </text>

      {/* f · g' */}
      <rect x={292} y={56} width={78} height={44} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.3} />
      <text x={331} y={83} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_EMERALD}>
        f · g′
      </text>

      {/* Figyelmeztetés */}
      <rect x={384} y={56} width={124} height={44} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={446} y={74} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        VIGYÁZAT!
      </text>
      <text x={446} y={91} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        NEM f′ · g′ !
      </text>

      {/* Alsó sáv: Hányadosszabály */}
      <rect x={22} y={128} width={496} height={82} rx={10} fill="#ffffff" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={32} y={142} width={118} height={54} rx={8} fill={LILAC} />
      <text x={91} y={163} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Hányadosszabály
      </text>
      <text x={91} y={183} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        (f / g)′
      </text>

      <text x={166} y={173} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* Számláló: f'·g − f·g' */}
      <text x={226} y={159} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_INDIGO}>
        f′ · g
      </text>
      <text x={274} y={159} textAnchor="middle" fontSize={17} fontWeight={700} fill={ROSE}>
        −
      </text>
      <text x={322} y={159} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_EMERALD}>
        f · g′
      </text>
      <line x1={186} y1={169} x2={364} y2={169} stroke={SLATE} strokeWidth={1.8} />
      {/* Nevező: g² */}
      <text x={275} y={193} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        g²
      </text>

      {/* Megjegyzés */}
      <rect x={384} y={144} width={124} height={50} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={446} y={163} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        Először a számláló
      </text>
      <text x={446} y={178} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        deriváltja (f′·g),
      </text>
      <text x={446} y={191} textAnchor="middle" fontSize={10} fill={AMBER}>
        és KIVONÁS van!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Láncszabály („hagyma-elv”)
// ─────────────────────────────────────────────────────────────

export function ChainRuleOnionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 232"
      role="img"
      aria-label="A láncszabály hagyma-elve: először a külső függvényt deriváljuk változatlan belsővel, majd szorozzuk a belső deriváltjával"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={216} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Láncszabály („hagyma-elv”): külső derivált × belső derivált
      </text>

      {/* Bal oldal: koncentrikus „hagyma” rétegek */}
      <ellipse cx={126} cy={126} rx={96} ry={70} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={126} y={77} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Külső réteg: f(u) = sin u
      </text>

      <ellipse cx={126} cy={136} rx={64} ry={40} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={126} y={120} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        Belső réteg:
      </text>
      <text x={126} y={138} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        u = g(x) = x² + 1
      </text>
      <text x={126} y={156} textAnchor="middle" fontSize={10} fill={INDIGO}>
        (először érintetlen marad!)
      </text>

      {/* Nyíl jobbra */}
      {arrowLine(228, 126, 260, 126, PURPLE, 2.2)}

      {/* Jobb oldal: képlet és példa */}
      <rect x={266} y={46} width={252} height={54} rx={10} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
      <text x={392} y={66} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        Általános képlet:
      </text>
      <text x={392} y={88} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        (f(g(x)))′ = f′(g(x)) · g′(x)
      </text>

      <rect x={266} y={112} width={252} height={96} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={392} y={132} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Példa: (sin(x² + 1))′
      </text>

      {/* Külső derivált */}
      <rect x={278} y={142} width={116} height={34} rx={7} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.3} />
      <text x={336} y={164} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        cos(x² + 1)
      </text>
      <text x={336} y={194} textAnchor="middle" fontSize={10} fontWeight={600} fill={EMERALD}>
        1. külső derivált
      </text>

      <text x={407} y={165} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ·
      </text>

      {/* Belső derivált */}
      <rect x={420} y={142} width={86} height={34} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={463} y={164} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        2x
      </text>
      <text x={463} y={194} textAnchor="middle" fontSize={10} fontWeight={600} fill={INDIGO}>
        2. belső derivált
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Külső pontból húzott érintő vázlata
// ─────────────────────────────────────────────────────────────

export function ExternalPointTangentFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Parabola y = x², külső pont A(1; -3), érintési pontok T1(-1; 1) és T2(3; 9)
  const ox = 160;
  const oy = 186;
  const sx = 42;
  const sy = 15;
  const X = (x: number) => ox + x * sx;
  const Y = (y: number) => oy - y * sy;

  const paraPts = Array.from({ length: 65 }, (_, i) => {
    const x = -2.8 + i * 0.1;
    return `${X(x).toFixed(1)},${Y(x * x).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 540 260"
      role="img"
      aria-label="Külső pontból húzott két érintő az y = x² parabolához az A(1; -3) pontból"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={244} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      <text x={270} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Külső pontból húzott érintők: az érintési pont x₀ koordinátája az ismeretlen!
      </text>

      {/* Tengelyek */}
      {arrowLine(32, oy, 336, oy, SLATE, 1.4)}
      {arrowLine(ox, 244, ox, 40, SLATE, 1.4)}
      <text x={342} y={oy + 4} fontSize={11.5} fontWeight={600} fill={SLATE}>
        x
      </text>
      <text x={ox - 13} y={46} fontSize={11.5} fontWeight={600} fill={SLATE}>
        y
      </text>

      {/* Parabola */}
      <polyline points={paraPts} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <text x={X(-2.45)} y={Y(6.4)} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        y = x²
      </text>

      {/* 1. érintő: y = -2x - 1, T1(-1; 1), A(1; -3) */}
      <line x1={X(-2.2)} y1={Y(3.4)} x2={X(1.4)} y2={Y(-3.8)} stroke={ROSE} strokeWidth={2} />
      {/* 2. érintő: y = 6x - 9, T2(3; 9), A(1; -3) */}
      <line x1={X(0.85)} y1={Y(-3.9)} x2={X(3.25)} y2={Y(10.5)} stroke={EMERALD} strokeWidth={2} />

      {/* Pontok */}
      <circle cx={X(-1)} cy={Y(1)} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.4} />
      <circle cx={X(3)} cy={Y(9)} r={4.5} fill={EMERALD} stroke="#fff" strokeWidth={1.4} />
      <circle cx={X(1)} cy={Y(-3)} r={4.8} fill={AMBER} stroke="#fff" strokeWidth={1.5} />

      <text x={X(-1) - 10} y={Y(1) - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        T₁(−1; 1)
      </text>
      <text x={X(3) + 8} y={Y(9) + 4} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        T₂(3; 9)
      </text>
      <text x={X(1) + 9} y={Y(-3) + 5} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        A(1; −3)
      </text>

      {/* Jobb oldali stratégia-kártya */}
      <rect x={358} y={48} width={162} height={190} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={439} y={68} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Megoldási stratégia:
      </text>
      <text x={370} y={90} fontSize={10.5} fontWeight={600} fill={SLATE}>
        1. Jelöld az érintési pontot:
      </text>
      <text x={439} y={107} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        T(x₀; f(x₀))
      </text>
      <text x={370} y={128} fontSize={10.5} fontWeight={600} fill={SLATE}>
        2. Írd fel az érintő egyenletét
      </text>
      <text x={370} y={142} fontSize={10.5} fontWeight={600} fill={SLATE}>
        x₀-lal: y−f(x₀) = f′(x₀)(x−x₀)
      </text>
      <text x={370} y={163} fontSize={10.5} fontWeight={600} fill={SLATE}>
        3. Helyettesítsd be a külső
      </text>
      <text x={370} y={177} fontSize={10.5} fontWeight={600} fill={SLATE}>
        A(x₁; y₁) pontot x és y helyére!
      </text>
      <rect x={368} y={190} width={142} height={38} rx={7} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={439} y={206} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        Oldd meg az x₀-ra kapott
      </text>
      <text x={439} y={221} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        egyenletet! (pl. x₀ = −1; 3)
      </text>
    </svg>
  );
}
