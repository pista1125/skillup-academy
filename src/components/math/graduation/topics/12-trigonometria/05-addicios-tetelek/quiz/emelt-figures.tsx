/** 12.5 Addíciós tételek – emelt szintű kvíz ábrák (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';

function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 6.5;
  const hy = y2 - uy * 6.5;
  const px = -uy * 3.4;
  const py = ux * 3.4;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/** Magyar derékszög-jelölés (negyedkörív + benne pont). */
function hungarianRightAngle(
  vx: number,
  vy: number,
  ux1: number,
  uy1: number,
  ux2: number,
  uy2: number,
  r = 12,
  color = SLATE,
) {
  const ax = vx + ux1 * r;
  const ay = vy + uy1 * r;
  const bx = vx + ux2 * r;
  const by = vy + uy2 * r;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross > 0 ? 1 : 0;
  const mx = ux1 + ux2;
  const my = uy1 + uy2;
  const mlen = Math.hypot(mx, my) || 1;
  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={vx + (mx / mlen) * (r * 0.56)} cy={vy + (my / mlen) * (r * 0.56)} r={2.2} fill={color} />
    </g>
  );
}

function mathAngleArc(cx: number, cy: number, r: number, startDeg: number, endDeg: number, color: string, fill?: string) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const sx = cx + r * Math.cos(rad(startDeg));
  const sy = cy - r * Math.sin(rad(startDeg));
  const ex = cx + r * Math.cos(rad(endDeg));
  const ey = cy - r * Math.sin(rad(endDeg));
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg > startDeg ? 0 : 1;
  return (
    <g>
      {fill && (
        <path
          d={`M ${cx} ${cy} L ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${largeArc} ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)} Z`}
          fill={fill}
          opacity={0.45}
        />
      )}
      <path
        d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${largeArc} ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
    </g>
  );
}

// 1. Két derékszögű háromszög α (3-4-5) és β (5-12-13) hegyesszögekkel
export function QuizRightTriangleAlphaBetaFigure() {
  return (
    <svg
      viewBox="0 0 360 175"
      role="img"
      aria-label="Két derékszögű háromszög: az elsőben α szemközti befogója 3, szomszédos befogója 4; a másodikban β szemközti befogója 12, szomszédos befogója 5"
      style={{ maxWidth: 360 }}
    >
      <rect x={6} y={6} width={348} height={163} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* 1. háromszög: 3-4-5 */}
      <polygon points="28,140 148,140 148,50" fill={INDIGO_BG} opacity={0.6} stroke={INDIGO} strokeWidth={2} />
      {hungarianRightAngle(148, 140, -1, 0, 0, -1, 12, SLATE)}
      {mathAngleArc(28, 140, 28, 0, 36.9, INDIGO, INDIGO_BG)}
      <text x={61} y={131} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        α
      </text>
      <text x={88} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        4
      </text>
      <text x={158} y={99} fontSize={11.5} fontWeight={700} fill={SLATE}>
        3
      </text>
      <text x={80} y={88} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        5
      </text>

      {/* 2. háromszög: 5-12-13 */}
      <polygon points="215,140 285,140 285,34" fill={EMERALD_BG} opacity={0.6} stroke={EMERALD} strokeWidth={2} />
      {hungarianRightAngle(285, 140, -1, 0, 0, -1, 12, SLATE)}
      {mathAngleArc(215, 140, 24, 0, 56.6, EMERALD, EMERALD_BG)}
      <text x={242} y={125} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        β
      </text>
      <text x={250} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        5
      </text>
      <text x={295} y={91} fontSize={11.5} fontWeight={700} fill={SLATE}>
        12
      </text>
      <text x={236} y={78} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        13
      </text>
    </svg>
  );
}

// 2. Kétszeres szög az egységkörön (α az I. negyedben, cos α = 3/5)
export function QuizDoubleAngleSectorFigure() {
  const cx = 138;
  const cy = 152;
  const r = 104;
  const aDeg = 53.13; // arccos(3/5)
  const twoADeg = 106.26;
  const pt = (deg: number) => ({
    x: cx + r * Math.cos((deg * Math.PI) / 180),
    y: cy - r * Math.sin((deg * Math.PI) / 180),
  });
  const p1 = pt(aDeg);
  const p2 = pt(twoADeg);

  return (
    <svg
      viewBox="0 0 320 190"
      role="img"
      aria-label="Egységkörön megjelölt α hegyesszög (cos α = 3/5) és a 2α kétszeres szög a második negyedben"
      style={{ maxWidth: 320 }}
    >
      <rect x={6} y={6} width={308} height={178} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {arrowLine(24, cy, 290, cy, SLATE)}
      {arrowLine(cx, 174, cx, 20, SLATE)}
      <text x={286} y={cy + 14} fontSize={10.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={cx + 8} y={28} fontSize={10.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Felső félkör */}
      <path d={`M ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx - r} ${cy}`} fill="none" stroke={SLATE} strokeWidth={1.5} />

      {/* Sugarak */}
      <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke={INDIGO} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={p2.x} y2={p2.y} stroke={PURPLE} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={p1.x} y1={p1.y} x2={p1.x} y2={cy} stroke={INDIGO} strokeWidth={1.3} strokeDasharray="3 3" />
      {hungarianRightAngle(p1.x, cy, -1, 0, 0, -1, 10, INDIGO)}

      {mathAngleArc(cx, cy, 32, 0, aDeg, INDIGO, INDIGO_BG)}
      {mathAngleArc(cx, cy, 48, 0, twoADeg, PURPLE, LILAC)}
      <text x={cx + 35} y={cy - 14} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        α
      </text>
      <text x={cx - 10} y={cy - 52} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        2α
      </text>

      <circle cx={p1.x} cy={p1.y} r={4} fill={INDIGO} />
      <circle cx={p2.x} cy={p2.y} r={4} fill={PURPLE} />
      <text x={p1.x + 8} y={p1.y - 2} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        cos α = 3/5
      </text>
      <text x={p2.x - 10} y={p2.y - 8} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Q(2α)
      </text>
    </svg>
  );
}

// 3. y = sin(2x) és y = 2·sin(x) felirat nélkül („A” és „B” jelöléssel)
export function QuizSin2xGraphFigure() {
  const ox = 40;
  const oy = 104;
  const xSpan = 274;
  const yUnit = 32;
  const px = (t: number) => ox + (t / (2 * Math.PI)) * xSpan;
  const py = (y: number) => oy - y * yUnit;

  const ptsA: string[] = [];
  const ptsB: string[] = [];
  for (let i = 0; i <= 90; i++) {
    const t = (i / 90) * 2 * Math.PI;
    ptsA.push(`${px(t).toFixed(1)},${py(Math.sin(2 * t)).toFixed(1)}`);
    ptsB.push(`${px(t).toFixed(1)},${py(2 * Math.sin(t)).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 340 196"
      role="img"
      aria-label="Két trigonometrikus görbe A és B jelöléssel a [0; 2π] intervallumon"
      style={{ maxWidth: 340 }}
    >
      <rect x={6} y={6} width={328} height={184} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {[-2, -1, 1, 2].map((v) => (
        <g key={`qv-${v}`}>
          <line x1={ox} y1={py(v)} x2={ox + xSpan} y2={py(v)} stroke={GRID} strokeWidth={0.9} />
          <text x={ox - 7} y={py(v) + 4} textAnchor="end" fontSize={10} fill={MUTED}>
            {v < 0 ? `−${Math.abs(v)}` : v}
          </text>
        </g>
      ))}

      {[
        { t: Math.PI, l: 'π' },
        { t: 2 * Math.PI, l: '2π' },
      ].map((tk) => (
        <g key={tk.l}>
          <line x1={px(tk.t)} y1={24} x2={px(tk.t)} y2={178} stroke={GRID} strokeWidth={0.9} />
          <text x={px(tk.t)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
            {tk.l}
          </text>
        </g>
      ))}

      {arrowLine(ox - 10, oy, ox + xSpan + 16, oy, SLATE)}
      {arrowLine(ox, 182, ox, 18, SLATE)}

      <polyline points={ptsB.join(' ')} fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <polyline points={ptsA.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.3} />

      <text x={px(Math.PI / 4)} y={py(1) - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <text x={px(Math.PI / 2) + 12} y={py(2) + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        B
      </text>
    </svg>
  );
}

// 4. Segédszög háromszög 3 és 4 befogóval, R = ?
export function QuizAuxiliaryTriangleFigure() {
  return (
    <svg
      viewBox="0 0 320 170"
      role="img"
      aria-label="Derékszögű háromszög 3 és 4 hosszúságú befogókkal, ismeretlen R átfogóval és φ hegyesszöggel"
      style={{ maxWidth: 320 }}
    >
      <rect x={6} y={6} width={308} height={158} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <polygon points="56,136 244,136 244,36" fill={EMERALD_BG} opacity={0.55} stroke={EMERALD} strokeWidth={2} />
      {hungarianRightAngle(244, 136, -1, 0, 0, -1, 13, SLATE)}
      {mathAngleArc(56, 136, 36, 0, 28, PURPLE, LILAC)}

      <text x={98} y={127} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        φ
      </text>
      <text x={150} y={154} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        a = 3
      </text>
      <text x={256} y={90} fontSize={12} fontWeight={700} fill={SLATE}>
        b = 4
      </text>
      <text x={136} y={76} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        R = ?
      </text>
    </svg>
  );
}

// 5. Egységkör 4 megjelölt gyökkel (π/6, π/2, 5π/6, 3π/2) – nem árulja el az egyenletet
export function QuizUnitCircleRootsFigure() {
  const cx = 160;
  const cy = 98;
  const r = 68;
  const pt = (deg: number) => ({
    x: cx + r * Math.cos((deg * Math.PI) / 180),
    y: cy - r * Math.sin((deg * Math.PI) / 180),
  });
  const pts = [
    { deg: 30, label: 'π/6', dx: 18, dy: -4, c: INDIGO },
    { deg: 150, label: '5π/6', dx: -22, dy: -4, c: INDIGO },
    { deg: 90, label: 'π/2', dx: 16, dy: -6, c: ROSE },
    { deg: 270, label: '3π/2', dx: 18, dy: 12, c: ROSE },
  ];

  return (
    <svg
      viewBox="0 0 320 196"
      role="img"
      aria-label="Egységkör négy megjelölt szöggel: π/6, π/2, 5π/6 és 3π/2"
      style={{ maxWidth: 320 }}
    >
      <rect x={6} y={6} width={308} height={184} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {arrowLine(cx - r - 28, cy, cx + r + 32, cy, SLATE)}
      {arrowLine(cx, cy + r + 22, cx, cy - r - 22, SLATE)}
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={SLATE} strokeWidth={1.5} />

      {pts.map((item) => {
        const p = pt(item.deg);
        return (
          <g key={item.label}>
            <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={item.c} strokeWidth={1.7} />
            <circle cx={p.x} cy={p.y} r={4.5} fill={item.c} stroke="#ffffff" strokeWidth={1.2} />
            <text x={p.x + item.dx} y={p.y + item.dy} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={item.c}>
              {item.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
