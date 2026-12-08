/** 11.5 Egybevágósági transzformációk, szimmetria – emelt szintű kvíz ábrák (megoldást nem eláruló, magyar derékszöggel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const TEAL_BG = '#ccfbf1';

function RightAngle({
  vx,
  vy,
  ax,
  ay,
  bx,
  by,
  r = 12,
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

/** 1. Két párhuzamos tükrözési tengely d = 3,5 cm távolságra (magyar derékszöggel) */
export function EmeltParallelMirrorsFigure() {
  const t1x = 135;
  const t2x = 235;
  return (
    <svg
      viewBox="0 0 360 148"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="Két párhuzamos tengely, t₁ és t₂, amelyek távolsága d = 3,5 cm, a merőleges távolságnál magyar derékszög-jelöléssel."
    >
      <line x1={t1x} y1={18} x2={t1x} y2={132} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <line x1={t2x} y1={18} x2={t2x} y2={132} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <text x={t1x - 18} y={32} fontSize={12.5} fontWeight={700} fill={ROSE}>
        t₁
      </text>
      <text x={t2x + 8} y={32} fontSize={12.5} fontWeight={700} fill={ROSE}>
        t₂
      </text>

      <line x1={t1x} y1={76} x2={t2x} y2={76} stroke={SLATE} strokeWidth={1.7} />
      <RightAngle vx={t1x} vy={76} ax={t2x} ay={76} bx={t1x} by={115} r={11} color={SLATE} />
      <RightAngle vx={t2x} vy={76} ax={t1x} ay={76} bx={t2x} by={115} r={11} color={SLATE} />
      <text x={(t1x + t2x) / 2} y={67} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        d = 3,5 cm
      </text>

      <circle cx={72} cy={76} r={4.5} fill={PURPLE} />
      <text x={66} y={64} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        P
      </text>
    </svg>
  );
}

/** 2. Két metsző tengely φ = 28° szöggel */
export function EmeltIntersectingMirrorsFigure() {
  const O = { x: 88, y: 112 };
  const ang = (-28 * Math.PI) / 180;
  return (
    <svg
      viewBox="0 0 360 148"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="Két metsző tengely, t₁ és t₂ az O metszéspontban, 28 fokos hegyesszöggel."
    >
      <line x1={38} y1={O.y} x2={322} y2={O.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <line
        x1={O.x - 40 * Math.cos(ang)}
        y1={O.y - 40 * Math.sin(ang)}
        x2={O.x + 230 * Math.cos(ang)}
        y2={O.y + 230 * Math.sin(ang)}
        stroke={ROSE}
        strokeWidth={2.2}
        strokeDasharray="6 4"
      />
      <path
        d={`M ${(O.x + 62).toFixed(1)} ${O.y} A 62 62 0 0 0 ${(O.x + 62 * Math.cos(ang)).toFixed(1)} ${(O.y + 62 * Math.sin(ang)).toFixed(1)}`}
        fill="none"
        stroke={AMBER}
        strokeWidth={2}
      />
      <text x={O.x + 70} y={O.y - 12} fontSize={12.5} fontWeight={700} fill={AMBER}>
        φ = 28°
      </text>
      <text x={306} y={O.y + 18} fontSize={12.5} fontWeight={700} fill={ROSE}>
        t₁
      </text>
      <text x={294} y={24} fontSize={12.5} fontWeight={700} fill={ROSE}>
        t₂
      </text>
      <circle cx={O.x} cy={O.y} r={4} fill={SLATE} />
      <text x={O.x - 16} y={O.y + 18} fontSize={12.5} fontWeight={700} fill={SLATE}>
        O
      </text>
    </svg>
  );
}

/** 3. ABCD négyzetben BE = CF, AE és BF metszéspontja M (M-nél a szög NEM elárulva!) */
export function EmeltSquareRotFigure() {
  const A = { x: 112, y: 136 };
  const B = { x: 232, y: 136 };
  const C = { x: 232, y: 16 };
  const D = { x: 112, y: 16 };
  const E = { x: 232, y: 88 }; // BE = 48
  const F = { x: 184, y: 16 }; // CF = 48
  return (
    <svg
      viewBox="0 0 360 162"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="ABCD négyzet, amelyben BE = CF, az AE és BF szakaszok az M pontban metszik egymást."
    >
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={LILAC}
        fillOpacity={0.45}
        stroke={SLATE}
        strokeWidth={2}
      />
      <RightAngle vx={B.x} vy={B.y} ax={A.x} ay={A.y} bx={C.x} by={C.y} r={11} color={SLATE} />
      <RightAngle vx={C.x} vy={C.y} ax={B.x} ay={B.y} bx={D.x} by={D.y} r={11} color={SLATE} />

      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={B.x} y1={B.y} x2={F.x} y2={F.y} stroke={TEAL} strokeWidth={2.2} />

      {[
        { p: A, label: 'A', dx: -16, dy: 12, col: SLATE },
        { p: B, label: 'B', dx: 8, dy: 12, col: SLATE },
        { p: C, label: 'C', dx: 8, dy: 2, col: SLATE },
        { p: D, label: 'D', dx: -16, dy: 2, col: SLATE },
        { p: E, label: 'E', dx: 8, dy: 4, col: PURPLE },
        { p: F, label: 'F', dx: -4, dy: -6, col: TEAL },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={3.5} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={12} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}
      <text x={194} y={96} fontSize={12} fontWeight={700} fill={ROSE}>
        M
      </text>
    </svg>
  );
}

/** 4. Két középpontos tükrözés: O₁(1; 2) és O₂(5; 4) */
export function EmeltTwoCentersFigure() {
  const O1 = { x: 112, y: 102 };
  const O2 = { x: 248, y: 54 };
  return (
    <svg
      viewBox="0 0 360 144"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="Két középpontos tükrözés középpontjai: O₁(1; 2) és O₂(5; 4), a köztük lévő vektorral."
    >
      <line x1={O1.x} y1={O1.y} x2={O2.x - 6} y2={O2.y + 2} stroke={INDIGO} strokeWidth={2.2} />
      <polygon points={`${O2.x},${O2.y} ${O2.x - 11},${O2.y - 1} ${O2.x - 8},${O2.y + 8}`} fill={INDIGO} />

      <circle cx={O1.x} cy={O1.y} r={4.5} fill={ROSE} />
      <text x={O1.x - 32} y={O1.y + 20} fontSize={12.5} fontWeight={700} fill={ROSE}>
        O₁(1; 2)
      </text>

      <circle cx={O2.x} cy={O2.y} r={4.5} fill={TEAL} />
      <text x={O2.x - 14} y={O2.y - 12} fontSize={12.5} fontWeight={700} fill={TEAL}>
        O₂(5; 4)
      </text>
    </svg>
  );
}

/** 5. Két szabályos háromszög egy ABC háromszög két oldalára kifelé (60°-os elforgatás) */
export function EmeltEquilateralRotFigure() {
  // C = (180, 76), A = (115, 134), B = (262, 134)
  // ACD szabályos (kifelé balra-fel), BCE szabályos (kifelé jobbra-fel)
  const C = { x: 180, y: 84 };
  const A = { x: 118, y: 140 };
  const B = { x: 262, y: 140 };
  // D = C + rot(+60°)(A - C) (SVG-ben +60° óramutatóval egyező = kifelé balra-fel)
  const rotSVG = (cx: number, cy: number, px: number, py: number, deg: number) => {
    const rad = (deg * Math.PI) / 180;
    const dx = px - cx;
    const dy = py - cy;
    return {
      x: cx + dx * Math.cos(rad) - dy * Math.sin(rad),
      y: cy + dx * Math.sin(rad) + dy * Math.cos(rad),
    };
  };
  const D = rotSVG(C.x, C.y, A.x, A.y, 60);
  const E = rotSVG(C.x, C.y, B.x, B.y, -60);

  return (
    <svg
      viewBox="0 0 360 165"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="Az ABC háromszög AC és BC oldalára kifelé rajzolt ACD és BCE szabályos háromszögek, az AE és BD szakaszokkal."
    >
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points={`${B.x},${B.y} ${C.x},${C.y} ${E.x},${E.y}`} fill={TEAL_BG} fillOpacity={0.65} stroke={TEAL} strokeWidth={1.8} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />

      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="5 3" />

      {[
        { p: A, label: 'A', dx: -15, dy: 12, col: SLATE },
        { p: B, label: 'B', dx: 7, dy: 12, col: SLATE },
        { p: C, label: 'C', dx: -5, dy: -10, col: SLATE },
        { p: D, label: 'D', dx: -15, dy: 2, col: PURPLE },
        { p: E, label: 'E', dx: 8, dy: 2, col: TEAL },
      ].map(({ p, label, dx, dy, col }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={3.4} fill={col} />
          <text x={p.x + dx} y={p.y + dy} fontSize={12} fontWeight={700} fill={col}>
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
