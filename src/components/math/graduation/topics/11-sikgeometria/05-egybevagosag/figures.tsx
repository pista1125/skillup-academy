/** 11.5 Egybevágósági transzformációk, szimmetria – elméleti és kidolgozott példa ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne egy pont.
 * A (vx, vy) csúcsból az (ax, ay) és (bx, by) irányokba mutató merőleges szárak közé rajzolja.
 */
function RightAngle({
  vx,
  vy,
  ax,
  ay,
  bx,
  by,
  r = 14,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  r?: number;
  color?: string;
}) {
  const la = Math.hypot(ax - vx, ay - vy) || 1;
  const lb = Math.hypot(bx - vx, by - vy) || 1;
  const ux = (ax - vx) / la;
  const uy = (ay - vy) / la;
  const vx2 = (bx - vx) / lb;
  const vy2 = (by - vy) / lb;
  const p1x = vx + r * ux;
  const p1y = vy + r * uy;
  const p2x = vx + r * vx2;
  const p2y = vy + r * vy2;
  const cross = ux * vy2 - uy * vx2;
  const sweep = cross > 0 ? 1 : 0;
  const dotX = vx + 0.37 * r * (ux + vx2);
  const dotY = vy + 0.37 * r * (uy + vy2);
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Egyenlő szakaszok jelölése (1, 2 vagy 3 kis merőleges vonás a szakasz felezőpontján). */
function TickMark({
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
  count?: 1 | 2 | 3;
  color?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const offsets = count === 1 ? [0] : count === 2 ? [-3.5, 3.5] : [-5.5, 0, 5.5];
  return (
    <g>
      {offsets.map((off, i) => {
        const cx = mx + off * ux;
        const cy = my + off * uy;
        return (
          <line
            key={i}
            x1={cx - 4.5 * nx}
            y1={cy - 4.5 * ny}
            x2={cx + 4.5 * nx}
            y2={cy + 4.5 * ny}
            stroke={color}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Tengelyes tükrözés (t ⊥ AA′, irányításváltó)
// ─────────────────────────────────────────────────────────────

export function AxialReflectionFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // Függőleges tengely x = 230
  const tx = 230;
  const A = { x: 85, y: 78 };
  const B = { x: 165, y: 122 };
  const C = { x: 108, y: 196 };
  const Ap = { x: 2 * tx - A.x, y: A.y };
  const Bp = { x: 2 * tx - B.x, y: B.y };
  const Cp = { x: 2 * tx - C.x, y: C.y };

  return (
    <svg
      viewBox="0 0 460 250"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Tengelyes tükrözés a t tengelyre: az AA′ szakasz merőleges a t tengelyre, a tengely felezi AA′-t, és a körüljárási irány megfordul."
    >
      {/* Tengely */}
      <line x1={tx} y1={24} x2={tx} y2={228} stroke={ROSE} strokeWidth={2.4} strokeDasharray="8 5" />
      <text x={tx + 8} y={38} fontSize={14} fontWeight={700} fill={ROSE}>
        t
      </text>

      {/* Összekötő szakaszok */}
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />

      {/* Magyar derékszög-jelölések a tengelynél */}
      <RightAngle vx={tx} vy={A.y} ax={A.x} ay={A.y} bx={tx} by={A.y + 40} r={13} color={ROSE} />
      <RightAngle vx={tx} vy={C.y} ax={Cp.x} ay={C.y} bx={tx} by={C.y - 40} r={13} color={ROSE} />

      {/* Egyenlő távolságok jelölése */}
      <TickMark x1={A.x} y1={A.y} x2={tx} y2={A.y} count={1} color={MUTED} />
      <TickMark x1={tx} y1={A.y} x2={Ap.x} y2={Ap.y} count={1} color={MUTED} />
      <TickMark x1={C.x} y1={C.y} x2={tx} y2={C.y} count={2} color={MUTED} />
      <TickMark x1={tx} y1={C.y} x2={Cp.x} y2={Cp.y} count={2} color={MUTED} />

      {/* Eredeti háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={LILAC}
        fillOpacity={0.75}
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      {/* Tükörkép háromszög */}
      <polygon
        points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`}
        fill={TEAL_BG}
        fillOpacity={0.75}
        stroke={TEAL}
        strokeWidth={2.2}
      />

      {/* Irányítás-jelölő kis körívek a háromszögek belsejében */}
      <path d="M 110 132 A 14 14 0 1 0 124 146" fill="none" stroke={DARK_PURPLE} strokeWidth={1.5} />
      <polygon points="124,146 117,142 121,150" fill={DARK_PURPLE} />
      <path d="M 350 132 A 14 14 0 1 1 336 146" fill="none" stroke={TEAL} strokeWidth={1.5} />
      <polygon points="336,146 343,142 339,150" fill={TEAL} />

      {/* Csúcspontok */}
      {[
        { p: A, label: 'A', dx: -16, dy: 4, col: PURPLE },
        { p: B, label: 'B', dx: 8, dy: -6, col: PURPLE },
        { p: C, label: 'C', dx: -16, dy: 12, col: PURPLE },
        { p: Ap, label: 'A′', dx: 8, dy: 4, col: TEAL },
        { p: Bp, label: 'B′', dx: -22, dy: -6, col: TEAL },
        { p: Cp, label: 'C′', dx: 8, dy: 12, col: TEAL },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={3.6} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={13} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}

      {/* Talppont F */}
      <circle cx={tx} cy={A.y} r={2.8} fill={ROSE} />
      <text x={tx + 6} y={A.y - 8} fontSize={11.5} fontWeight={600} fill={ROSE}>
        F
      </text>

      {/* Alsó összefoglaló felirat */}
      <text x={230} y={240} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        t ⊥ AA′, AF = FA′ · irányításváltó (körüljárás megfordul)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Középpontos tükrözés (O felezőpont, 180°-os forgatás, irányítástartó)
// ─────────────────────────────────────────────────────────────

export function CentralReflectionFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const O = { x: 230, y: 126 };
  const A = { x: 88, y: 66 };
  const B = { x: 162, y: 88 };
  const C = { x: 112, y: 152 };
  const Ap = { x: 2 * O.x - A.x, y: 2 * O.y - A.y };
  const Bp = { x: 2 * O.x - B.x, y: 2 * O.y - B.y };
  const Cp = { x: 2 * O.x - C.x, y: 2 * O.y - C.y };

  return (
    <svg
      viewBox="0 0 460 250"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Középpontos tükrözés az O pontra: OA = OA′, OB = OB′, OC = OC′, megegyezik a 180 fokos elforgatással és irányítástartó."
    >
      {/* Összekötő egyenes szakaszok O-n át */}
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />

      {/* Egyenlő távolságok jelölése */}
      <TickMark x1={A.x} y1={A.y} x2={O.x} y2={O.y} count={1} color={MUTED} />
      <TickMark x1={O.x} y1={O.y} x2={Ap.x} y2={Ap.y} count={1} color={MUTED} />
      <TickMark x1={C.x} y1={C.y} x2={O.x} y2={O.y} count={2} color={MUTED} />
      <TickMark x1={O.x} y1={O.y} x2={Cp.x} y2={Cp.y} count={2} color={MUTED} />

      {/* 180°-os forgatás szögív O körül */}
      <path d="M 205 115 A 27 27 0 0 1 255 137" fill="none" stroke={AMBER} strokeWidth={1.7} />
      <polygon points="255,137 248,131 251,141" fill={AMBER} />
      <text x={242} y={96} fontSize={11.5} fontWeight={700} fill={AMBER}>
        180°
      </text>

      {/* Eredeti és kép háromszög */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={LILAC}
        fillOpacity={0.75}
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <polygon
        points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`}
        fill={INDIGO_BG}
        fillOpacity={0.75}
        stroke={INDIGO}
        strokeWidth={2.2}
      />

      {/* O középpont */}
      <circle cx={O.x} cy={O.y} r={4.5} fill={ROSE} />
      <text x={O.x - 16} y={O.y + 18} fontSize={13.5} fontWeight={700} fill={ROSE}>
        O
      </text>

      {/* Csúcspontok */}
      {[
        { p: A, label: 'A', dx: -16, dy: -2, col: PURPLE },
        { p: B, label: 'B', dx: 6, dy: -6, col: PURPLE },
        { p: C, label: 'C', dx: -16, dy: 12, col: PURPLE },
        { p: Ap, label: 'A′', dx: 8, dy: 8, col: INDIGO },
        { p: Bp, label: 'B′', dx: -20, dy: 14, col: INDIGO },
        { p: Cp, label: 'C′', dx: 8, dy: -4, col: INDIGO },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={3.6} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={13} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}

      <text x={230} y={240} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        OA = OA′ · megegyezik a 180°-os forgatással · irányítástartó
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Eltolás vektorral
// ─────────────────────────────────────────────────────────────

export function TranslationFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const vx = 165;
  const vy = -34;
  const A = { x: 75, y: 112 };
  const B = { x: 175, y: 138 };
  const C = { x: 102, y: 198 };
  const Ap = { x: A.x + vx, y: A.y + vy };
  const Bp = { x: B.x + vx, y: B.y + vy };
  const Cp = { x: C.x + vx, y: C.y + vy };

  // Külön eltolásvektor felül balra
  const vStart = { x: 58, y: 54 };
  const vEnd = { x: vStart.x + vx * 0.65, y: vStart.y + vy * 0.65 };

  const arrowHead = (x1: number, y1: number, x2: number, y2: number, col: string) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const p1x = x2 - 9 * ux + 4 * nx;
    const p1y = y2 - 9 * uy + 4 * ny;
    const p2x = x2 - 9 * ux - 4 * nx;
    const p2y = y2 - 9 * uy - 4 * ny;
    return <polygon points={`${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}`} fill={col} />;
  };

  return (
    <svg
      viewBox="0 0 460 245"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Eltolás a v vektorral: minden csúcs ugyanazzal a párhuzamos és egyenlő hosszú vektorral mozdul el."
    >
      {/* Kiemelt v vektor */}
      <line x1={vStart.x} y1={vStart.y} x2={vEnd.x} y2={vEnd.y} stroke={ROSE} strokeWidth={2.5} />
      {arrowHead(vStart.x, vStart.y, vEnd.x, vEnd.y, ROSE)}
      <text x={(vStart.x + vEnd.x) / 2 - 4} y={(vStart.y + vEnd.y) / 2 - 10} fontSize={13.5} fontWeight={700} fill={ROSE}>
        v
      </text>

      {/* Eltolás-nyilak */}
      {[
        [A, Ap],
        [B, Bp],
        [C, Cp],
      ].map(([p1, p2], i) => (
        <g key={i}>
          <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4" />
          {arrowHead(p1.x, p1.y, p2.x, p2.y, AMBER)}
        </g>
      ))}

      {/* Háromszögek */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={LILAC}
        fillOpacity={0.75}
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <polygon
        points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`}
        fill={TEAL_BG}
        fillOpacity={0.75}
        stroke={TEAL}
        strokeWidth={2.2}
      />

      {/* Csúcspontok */}
      {[
        { p: A, label: 'A', dx: -16, dy: 4, col: PURPLE },
        { p: B, label: 'B', dx: 6, dy: 14, col: PURPLE },
        { p: C, label: 'C', dx: -16, dy: 12, col: PURPLE },
        { p: Ap, label: 'A′', dx: -4, dy: -10, col: TEAL },
        { p: Bp, label: 'B′', dx: 8, dy: 6, col: TEAL },
        { p: Cp, label: 'C′', dx: 8, dy: 12, col: TEAL },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={3.6} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={13} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}

      <text x={230} y={235} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        AA′ ∥ BB′ ∥ CC′ és AA′ = BB′ = CC′ · irányítástartó, nincs fixpontja (v ≠ 0)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Elforgatás O körül +90°-kal (magyar derékszöggel!)
// ─────────────────────────────────────────────────────────────

export function RotationFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // O lent középen; +90° (óramutatóval ellentétes) SVG-ben: (dx, dy) -> (dy, -dx)
  const O = { x: 225, y: 192 };
  const rot90CCW = (p: { x: number; y: number }) => ({
    x: O.x + (p.y - O.y),
    y: O.y - (p.x - O.x),
  });

  const A = { x: 328, y: 176 };
  const B = { x: 372, y: 132 };
  const C = { x: 304, y: 118 };
  const Ap = rot90CCW(A);
  const Bp = rot90CCW(B);
  const Cp = rot90CCW(C);

  const rA = Math.hypot(A.x - O.x, A.y - O.y);

  return (
    <svg
      viewBox="0 0 460 250"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Elforgatás az O pont körül pozitív 90 fokos szöggel: OA = OA′, az AOA′ szög derékszög magyar derékszög-jelöléssel."
    >
      {/* Forgatási sugarak */}
      <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={O.x} y1={O.y} x2={Ap.x} y2={Ap.y} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 4" />

      {/* Magyar derékszög OA és OA′ között */}
      <RightAngle vx={O.x} vy={O.y} ax={A.x} ay={A.y} bx={Ap.x} by={Ap.y} r={18} color={ROSE} />

      {/* Körív A-tól A′-ig */}
      <path
        d={`M ${A.x.toFixed(1)} ${A.y.toFixed(1)} A ${rA.toFixed(1)} ${rA.toFixed(1)} 0 0 0 ${Ap.x.toFixed(1)} ${Ap.y.toFixed(1)}`}
        fill="none"
        stroke={AMBER}
        strokeWidth={1.7}
        strokeDasharray="6 4"
      />
      <polygon points={`${Ap.x},${Ap.y} ${Ap.x + 8},${Ap.y - 3} ${Ap.x + 5},${Ap.y + 6}`} fill={AMBER} />
      <text x={246} y={96} fontSize={12.5} fontWeight={700} fill={AMBER}>
        α = +90°
      </text>

      {/* Háromszögek */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={LILAC}
        fillOpacity={0.78}
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <polygon
        points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`}
        fill={INDIGO_BG}
        fillOpacity={0.78}
        stroke={INDIGO}
        strokeWidth={2.2}
      />

      {/* O középpont */}
      <circle cx={O.x} cy={O.y} r={4.5} fill={ROSE} />
      <text x={O.x - 5} y={O.y + 18} fontSize={13.5} fontWeight={700} fill={ROSE}>
        O
      </text>

      {/* Csúcspontok */}
      {[
        { p: A, label: 'A', dx: 6, dy: 14, col: PURPLE },
        { p: B, label: 'B', dx: 8, dy: 2, col: PURPLE },
        { p: C, label: 'C', dx: -12, dy: -8, col: PURPLE },
        { p: Ap, label: 'A′', dx: -20, dy: -4, col: INDIGO },
        { p: Bp, label: 'B′', dx: -22, dy: -2, col: INDIGO },
        { p: Cp, label: 'C′', dx: -22, dy: 12, col: INDIGO },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={3.6} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={13} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}

      <text x={230} y={240} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        OA = OA′ és ∠AOA′ = +90° (óramutatóval ellentétes) · irányítástartó
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Tengelyes és középpontos szimmetria speciális négyszögeken
// ─────────────────────────────────────────────────────────────

export function SymmetryShapesFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 275"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Speciális négyszögek szimmetriatengelyei és szimmetriaközéppontjai: négyzet, téglalap, rombusz, paralelogramma, húrtrapéz és deltoid."
    >
      {/* 1. Négyzet: 4 tengely + O */}
      <g transform="translate(0,0)">
        <rect x={46} y={28} width={76} height={76} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
        <line x1={84} y1={16} x2={84} y2={116} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={34} y1={66} x2={134} y2={66} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={36} y1={18} x2={132} y2={114} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={132} y1={18} x2={36} y2={114} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <circle cx={84} cy={66} r={3.8} fill={TEAL} />
        <text x={84} y={132} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          Négyzet: 4 tengely + O
        </text>
      </g>

      {/* 2. Téglalap: 2 tengely + O */}
      <g transform="translate(180,0)">
        <rect x={34} y={40} width={104} height={54} fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
        <line x1={86} y1={24} x2={86} y2={110} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={22} y1={67} x2={150} y2={67} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <circle cx={86} cy={67} r={3.8} fill={TEAL} />
        <text x={86} y={132} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          Téglalap: 2 tengely + O
        </text>
      </g>

      {/* 3. Rombusz: 2 átló-tengely + O */}
      <g transform="translate(360,0)">
        <polygon points="88,26 144,67 88,108 32,67" fill={TEAL_BG} fillOpacity={0.65} stroke={TEAL} strokeWidth={2} />
        <line x1={88} y1={16} x2={88} y2={118} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={20} y1={67} x2={156} y2={67} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
        <circle cx={88} cy={67} r={3.8} fill={TEAL} />
        <text x={88} y={132} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          Rombusz: 2 tengely + O
        </text>
      </g>

      {/* 4. Paralelogramma: 0 tengely + O */}
      <g transform="translate(0,140)">
        <polygon points="48,36 138,36 118,92 28,92" fill={AMBER_BG} fillOpacity={0.7} stroke={AMBER} strokeWidth={2} />
        <line x1={48} y1={36} x2={118} y2={92} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
        <line x1={138} y1={36} x2={28} y2={92} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
        <circle cx={83} cy={64} r={4} fill={TEAL} />
        <text x={84} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          Paralelogramma: 0 tengely + O
        </text>
      </g>

      {/* 5. Húrtrapéz: 1 tengely, nincs O */}
      <g transform="translate(180,140)">
        <polygon points="56,34 116,34 140,92 32,92" fill={ROSE_BG} fillOpacity={0.65} stroke={ROSE} strokeWidth={2} />
        <line x1={86} y1={20} x2={86} y2={104} stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={86} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          Húrtrapéz: 1 tengely, nincs O
        </text>
      </g>

      {/* 6. Deltoid: 1 tengely, nincs O */}
      <g transform="translate(360,140)">
        <polygon points="88,24 128,56 88,104 48,56" fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
        <line x1={88} y1={14} x2={88} y2={112} stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={88} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          Deltoid: 1 tengely, nincs O
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Háromszögek egybevágóságának 4 alapesete
// ─────────────────────────────────────────────────────────────

export function TriangleCongruenceCasesFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const miniTri = (ox: number, oy: number, fill: string, stroke: string) => (
    <polygon
      points={`${ox},${oy + 56} ${ox + 78},${oy + 56} ${ox + 26},${oy}`}
      fill={fill}
      fillOpacity={0.72}
      stroke={stroke}
      strokeWidth={2}
    />
  );

  return (
    <svg
      viewBox="0 0 540 270"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="A háromszögek egybevágóságának 4 alapesete: három oldal, két oldal és közbezárt szög, egy oldal és két szög, valamint két oldal és a nagyobbikkal szemközti szög."
    >
      {/* 1. eset: Oldal–oldal–oldal (o–o–o) */}
      <rect x={8} y={8} width={254} height={122} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={135} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        1. Három oldal (o – o – o)
      </text>
      {miniTri(26, 44, LILAC, PURPLE)}
      {miniTri(148, 44, TEAL_BG, TEAL)}
      {/* 3 oldal jelölése */}
      <TickMark x1={26} y1={100} x2={104} y2={100} count={1} color={ROSE} />
      <TickMark x1={26} y1={100} x2={52} y2={44} count={2} color={ROSE} />
      <TickMark x1={52} y1={44} x2={104} y2={100} count={3} color={ROSE} />
      <TickMark x1={148} y1={100} x2={226} y2={100} count={1} color={ROSE} />
      <TickMark x1={148} y1={100} x2={174} y2={44} count={2} color={ROSE} />
      <TickMark x1={174} y1={44} x2={226} y2={100} count={3} color={ROSE} />
      <text x={126} y={78} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ≅
      </text>

      {/* 2. eset: Oldal–szög–oldal (o–sz–o) */}
      <rect x={278} y={8} width={254} height={122} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={405} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        2. Két oldal + közbezárt szög (o – sz – o)
      </text>
      {miniTri(296, 44, LILAC, PURPLE)}
      {miniTri(418, 44, INDIGO_BG, INDIGO)}
      <TickMark x1={296} y1={100} x2={374} y2={100} count={1} color={ROSE} />
      <TickMark x1={296} y1={100} x2={322} y2={44} count={2} color={ROSE} />
      <path d="M 314 100 A 18 18 0 0 0 304 84" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <TickMark x1={418} y1={100} x2={496} y2={100} count={1} color={ROSE} />
      <TickMark x1={418} y1={100} x2={444} y2={44} count={2} color={ROSE} />
      <path d="M 436 100 A 18 18 0 0 0 426 84" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <text x={396} y={78} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ≅
      </text>

      {/* 3. eset: Szög–oldal–szög (sz–o–sz) */}
      <rect x={8} y={140} width={254} height={122} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={135} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        3. Egy oldal + két szög (sz – o – sz)
      </text>
      {miniTri(26, 176, LILAC, PURPLE)}
      {miniTri(148, 176, TEAL_BG, TEAL)}
      <TickMark x1={26} y1={232} x2={104} y2={232} count={1} color={ROSE} />
      <path d="M 44 232 A 18 18 0 0 0 34 216" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <path d="M 88 232 A 16 16 0 0 1 93 220" fill="none" stroke={ROSE} strokeWidth={2.2} />
      <TickMark x1={148} y1={232} x2={226} y2={232} count={1} color={ROSE} />
      <path d="M 166 232 A 18 18 0 0 0 156 216" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <path d="M 210 232 A 16 16 0 0 1 215 220" fill="none" stroke={ROSE} strokeWidth={2.2} />
      <text x={126} y={210} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ≅
      </text>

      {/* 4. eset: Két oldal + nagyobbikkal szemközti szög (o–o–sz) */}
      <rect x={278} y={140} width={254} height={122} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={405} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        4. Két oldal + nagyobbikkal szemközti szög
      </text>
      {miniTri(296, 176, LILAC, PURPLE)}
      {miniTri(418, 176, INDIGO_BG, INDIGO)}
      {/* Alap (hosszabb: 78) és bal oldal (rövidebb: ~62), szög a csúcsnál (alappal szemben) */}
      <TickMark x1={296} y1={232} x2={374} y2={232} count={2} color={ROSE} />
      <TickMark x1={296} y1={232} x2={322} y2={176} count={1} color={ROSE} />
      <path d="M 315 191 A 16 16 0 0 0 333 188" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <TickMark x1={418} y1={232} x2={496} y2={232} count={2} color={ROSE} />
      <TickMark x1={418} y1={232} x2={444} y2={176} count={1} color={ROSE} />
      <path d="M 437 191 A 16 16 0 0 0 455 188" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <text x={396} y={210} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ≅
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Két tengelyes tükrözés egymás után (párhuzamos → 2d eltolás; metsző → 2φ forgatás)
// ─────────────────────────────────────────────────────────────

export function TwoReflectionsCompositionFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Bal oldal: t1 (x=88), t2 (x=154), d = 66 → eltolás 2d = 132
  const t1x = 88;
  const t2x = 154;
  const P = { x: 54, y: 112 };
  const P1 = { x: 2 * t1x - P.x, y: P.y }; // 122
  const P2 = { x: 2 * t2x - P1.x, y: P.y }; // 186

  // Jobb oldal: O=(378, 176), t1 vízszintes (0°), t2 -35°-os (felfelé jobbra)
  const O = { x: 356, y: 176 };
  const r = 92;
  // Q: +10° (enyhén lefelé jobbra), Q1 (t1-re tükrözve): -10°, Q2 (t2=-35°-ra tükrözve): -60°
  const pt = (deg: number) => ({
    x: O.x + r * Math.cos((deg * Math.PI) / 180),
    y: O.y + r * Math.sin((deg * Math.PI) / 180),
  });
  const Q = pt(12);
  const Q1 = pt(-12);
  const Q2 = pt(-58); // t2 = -35° -> 2*(-35) - (-12) = -58°, eltérés Q-tól = 70° = 2*35°

  return (
    <svg
      viewBox="0 0 540 245"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Két tengelyes tükrözés egymás után: párhuzamos tengelyeknél 2d vektorral való eltolás, metsző tengelyeknél 2φ szögű elforgatás adódik."
    >
      {/* Bal panel: párhuzamos tengelyek */}
      <rect x={8} y={8} width={250} height={228} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={133} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        t₁ ∥ t₂ → eltolás 2d-vel
      </text>

      <line x1={t1x} y1={44} x2={t1x} y2={204} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={t2x} y1={44} x2={t2x} y2={204} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <text x={t1x - 16} y={56} fontSize={12} fontWeight={700} fill={ROSE}>
        t₁
      </text>
      <text x={t2x + 6} y={56} fontSize={12} fontWeight={700} fill={ROSE}>
        t₂
      </text>

      {/* Távolság d */}
      <line x1={t1x} y1={66} x2={t2x} y2={66} stroke={SLATE} strokeWidth={1.4} />
      <RightAngle vx={t1x} vy={66} ax={t2x} ay={66} bx={t1x} by={110} r={10} color={SLATE} />
      <text x={(t1x + t2x) / 2} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        d
      </text>

      {/* P -> P1 -> P2 */}
      <line x1={P.x} y1={P.y} x2={P2.x} y2={P2.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />
      <RightAngle vx={t2x} vy={P.y} ax={P1.x} ay={P.y} bx={t2x} by={P.y + 35} r={10} color={ROSE} />

      {/* 2d nyíl alul */}
      <line x1={P.x} y1={164} x2={P2.x} y2={164} stroke={TEAL} strokeWidth={2.4} />
      <polygon points={`${P2.x},164 ${P2.x - 9},159 ${P2.x - 9},169`} fill={TEAL} />
      <text x={(P.x + P2.x) / 2} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        eltolás: 2d
      </text>

      {[
        { p: P, label: 'P', col: PURPLE },
        { p: P1, label: 'P₁', col: AMBER },
        { p: P2, label: 'P₂', col: TEAL },
      ].map(({ p, label, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={4.2} fill={col} />
          <text x={p.x - 4} y={p.y - 10} fontSize={12.5} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}

      {/* Jobb panel: metsző tengelyek */}
      <rect x={274} y={8} width={258} height={228} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <text x={403} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        t₁ ∩ t₂ = O → forgatás 2φ-vel
      </text>

      {/* t1 (vízszintes) és t2 (-35°) */}
      <line x1={305} y1={O.y} x2={512} y2={O.y} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <line
        x1={O.x - 36 * Math.cos((-35 * Math.PI) / 180)}
        y1={O.y - 36 * Math.sin((-35 * Math.PI) / 180)}
        x2={O.x + 152 * Math.cos((-35 * Math.PI) / 180)}
        y2={O.y + 152 * Math.sin((-35 * Math.PI) / 180)}
        stroke={ROSE}
        strokeWidth={2}
        strokeDasharray="6 4"
      />
      <text x={502} y={O.y + 16} fontSize={12} fontWeight={700} fill={ROSE}>
        t₁
      </text>
      <text x={486} y={96} fontSize={12} fontWeight={700} fill={ROSE}>
        t₂
      </text>

      {/* φ szög t1 és t2 között */}
      <path
        d={`M ${(O.x + 42).toFixed(1)} ${O.y} A 42 42 0 0 0 ${(O.x + 42 * Math.cos((-35 * Math.PI) / 180)).toFixed(1)} ${(O.y + 42 * Math.sin((-35 * Math.PI) / 180)).toFixed(1)}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={1.8}
      />
      <text x={O.x + 48} y={O.y - 10} fontSize={11.5} fontWeight={700} fill={ROSE}>
        φ
      </text>

      {/* Sugarak és 2φ forgatási ív */}
      <line x1={O.x} y1={O.y} x2={Q.x} y2={Q.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={O.x} y1={O.y} x2={Q2.x} y2={Q2.y} stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <path
        d={`M ${Q.x.toFixed(1)} ${Q.y.toFixed(1)} A ${r} ${r} 0 0 0 ${Q2.x.toFixed(1)} ${Q2.y.toFixed(1)}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.2}
      />
      <polygon points={`${Q2.x},${Q2.y} ${Q2.x + 9},${Q2.y + 1} ${Q2.x + 3},${Q2.y + 8}`} fill={INDIGO} />
      <text x={464} y={136} fontSize={12} fontWeight={700} fill={INDIGO}>
        2φ
      </text>

      <circle cx={O.x} cy={O.y} r={4} fill={SLATE} />
      <text x={O.x - 16} y={O.y + 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
        O
      </text>

      {[
        { p: Q, label: 'Q', dx: 6, dy: 12, col: PURPLE },
        { p: Q1, label: 'Q₁', dx: 7, dy: 4, col: AMBER },
        { p: Q2, label: 'Q₂', dx: -4, dy: -10, col: INDIGO },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={4.2} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={12.5} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Egybevágóság alkalmazása bizonyításban (paralelogramma átlói felezik egymást)
// ─────────────────────────────────────────────────────────────

export function CongruenceProofFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const A = { x: 74, y: 186 };
  const B = { x: 310, y: 186 };
  const C = { x: 386, y: 58 };
  const D = { x: 150, y: 58 };
  const O = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // (230, 122)

  return (
    <svg
      viewBox="0 0 460 240"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Paralelogramma ABCD az AC és BD átlókkal és O metszésponttal: az AOB és COD háromszögek szög-oldal-szög alapján egybevágók."
    >
      {/* Kiemelt két egybevágó háromszög */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${O.x},${O.y}`} fill={LILAC} fillOpacity={0.78} />
      <polygon points={`${C.x},${C.y} ${D.x},${D.y} ${O.x},${O.y}`} fill={TEAL_BG} fillOpacity={0.78} />

      {/* Paralelogramma oldalai */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="none"
        stroke={SLATE}
        strokeWidth={2.2}
      />

      {/* Átlók */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={1.8} />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={INDIGO} strokeWidth={1.8} />

      {/* Egyenlő szemközti oldalak: AB = CD */}
      <TickMark x1={A.x} y1={A.y} x2={B.x} y2={B.y} count={2} color={ROSE} />
      <TickMark x1={C.x} y1={C.y} x2={D.x} y2={D.y} count={2} color={ROSE} />

      {/* Váltószögek jelölése (α az A-nál és C-nél, β a B-nél és D-nél) */}
      <path d="M 104 186 A 30 30 0 0 0 100 175" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <text x={112} y={179} fontSize={12} fontWeight={700} fill={AMBER}>
        α
      </text>
      <path d="M 356 58 A 30 30 0 0 0 360 69" fill="none" stroke={AMBER} strokeWidth={2.2} />
      <text x={338} y={76} fontSize={12} fontWeight={700} fill={AMBER}>
        α
      </text>

      <path d="M 284 186 A 26 26 0 0 1 289 169" fill="none" stroke={ROSE} strokeWidth={2.2} />
      <text x={270} y={176} fontSize={12} fontWeight={700} fill={ROSE}>
        β
      </text>
      <path d="M 176 58 A 26 26 0 0 1 171 75" fill="none" stroke={ROSE} strokeWidth={2.2} />
      <text x={178} y={77} fontSize={12} fontWeight={700} fill={ROSE}>
        β
      </text>

      {/* Csúcspontok és O */}
      {[
        { p: A, label: 'A', dx: -16, dy: 12, col: SLATE },
        { p: B, label: 'B', dx: 8, dy: 12, col: SLATE },
        { p: C, label: 'C', dx: 8, dy: -4, col: SLATE },
        { p: D, label: 'D', dx: -16, dy: -4, col: SLATE },
        { p: O, label: 'O', dx: -6, dy: -12, col: ROSE },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={3.8} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={13.5} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}

      <text x={230} y={226} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        △AOB ≅ △COD (sz–o–sz) ⇒ AO = CO és BO = DO
      </text>
    </svg>
  );
}
