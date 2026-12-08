/** 11.2 Háromszögek – középszintű kvízábrák (megoldást nem eláruló, magyar derékszöggel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';

/** Magyar derékszög-jelölés: negyedkörív + benne egy pont. */
function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 13,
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
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={vx + 0.38 * r * (uAx + uBx)} cy={vy + 0.38 * r * (uAy + uBy)} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív segédfüggvény. */
function angleArc(vx: number, vy: number, ax: number, ay: number, bx: number, by: number, r: number, color: string, fill = 'none') {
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
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
  return (
    <g>
      {fill !== 'none' && (
        <path
          d={`M ${vx.toFixed(1)} ${vy.toFixed(1)} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.45}
        />
      )}
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
    </g>
  );
}

/** 1. Külső szög kiszámítása */
export function QuizKozepExtAngleFigure() {
  return (
    <svg viewBox="0 0 320 175" role="img" aria-label="Háromszög két belső szöggel és ismeretlen külső szöggel" style={{ maxWidth: 320 }}>
      <rect x={4} y={4} width={312} height={167} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="38,144 212,144 108,34" fill={INDIGO_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      <line x1={212} y1={144} x2={292} y2={144} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />

      {angleArc(38, 144, 212, 144, 108, 34, 24, INDIGO, INDIGO_BG)}
      {angleArc(108, 34, 38, 144, 212, 144, 24, EMERALD, EMERALD_BG)}
      {angleArc(212, 144, 292, 144, 108, 34, 28, ROSE, ROSE_BG)}

      <text x={66} y={136} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>54°</text>
      <text x={108} y={70} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>68°</text>
      <text x={244} y={122} fontSize={14} fontWeight={700} fill={DARK_ROSE}>?</text>

      <text x={28} y={156} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={208} y={160} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={108} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
    </svg>
  );
}

/** 2. Pitagorasz-tétel: hiányzó befogó */
export function QuizKozepPythagorasFigure() {
  return (
    <svg viewBox="0 0 300 175" role="img" aria-label="Derékszögű háromszög 13 cm-es átfogóval és 5 cm-es befogóval" style={{ maxWidth: 300 }}>
      <rect x={4} y={4} width={292} height={167} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="54,142 246,142 54,40" fill={LILAC} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      {rightAngleMark(54, 142, 246, 142, 54, 40, 14, PURPLE)}

      <text x={32} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>5 cm</text>
      <text x={150} y={160} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>?</text>
      <text x={165} y={84} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>13 cm</text>
    </svg>
  );
}

/** 3. Súlypont 2:1 arány */
export function QuizKozepCentroidFigure() {
  return (
    <svg viewBox="0 0 300 175" role="img" aria-label="Háromszög súlyvonallal és súlyponttal" style={{ maxWidth: 300 }}>
      <rect x={4} y={4} width={292} height={167} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="44,148 256,148 134,28" fill={EMERALD_BG} fillOpacity={0.28} stroke={SLATE} strokeWidth={2} />
      {/* Súlyvonalak: Fc(150,148), S(144.7, 108) */}
      <line x1={44} y1={148} x2={195} y2={88} stroke="#94a3b8" strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={256} y1={148} x2={89} y2={88} stroke="#94a3b8" strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={134} y1={28} x2={150} y2={148} stroke={PURPLE} strokeWidth={2.2} />

      <circle cx={144.7} cy={108} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={150} cy={148} r={3} fill={SLATE} />

      <text x={156} y={109} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>S</text>
      <text x={122} y={76} textAnchor="end" fontSize={13.5} fontWeight={700} fill={ROSE}>CS = ?</text>
      <text x={242} y={42} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        CF<tspan dy={3} fontSize={8.5}>c</tspan>
        <tspan dy={-3}> = 15 cm</tspan>
      </text>

      <text x={33} y={158} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={260} y={158} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={134} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={150} y={163} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        F<tspan dy={3} fontSize={8.5}>c</tspan>
      </text>
    </svg>
  );
}

/** 4. 30°-60°-90° háromszög */
export function QuizKozepSpecialTriangleFigure() {
  return (
    <svg viewBox="0 0 300 175" role="img" aria-label="30-60-90 fokos derékszögű háromszög 16 cm-es átfogóval" style={{ maxWidth: 300 }}>
      <rect x={4} y={4} width={292} height={167} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="56,142 240,142 56,42" fill={INDIGO_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      {rightAngleMark(56, 142, 240, 142, 56, 42, 14, INDIGO)}
      {angleArc(240, 142, 56, 42, 56, 142, 28, EMERALD, EMERALD_BG)}

      <text x={198} y={135} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>30°</text>
      <text x={166} y={84} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>16 cm</text>
      <text x={148} y={160} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>?</text>
    </svg>
  );
}

/** 5. Derékszögű háromszög beírt köre */
export function QuizKozepIncircleRightFigure() {
  // Derékszögű 6-8-10: C(62,148), A(222,148), B(62,28) -> befogók 160 és 120, r = 40
  // I(102, 108), Ec(102, 148), Ea(62, 108)
  return (
    <svg viewBox="0 0 300 175" role="img" aria-label="Derékszögű háromszög 6 cm és 8 cm befogókkal és beírt körrel" style={{ maxWidth: 300 }}>
      <rect x={4} y={4} width={292} height={167} rx={10} fill="#f8fafc" stroke="#e2e8f0" />
      <polygon points="62,148 222,148 62,28" fill={EMERALD_BG} fillOpacity={0.25} stroke={SLATE} strokeWidth={2} />
      <circle cx={102} cy={108} r={40} fill="#ffffff" fillOpacity={0.7} stroke={EMERALD} strokeWidth={2} />
      {rightAngleMark(62, 148, 222, 148, 62, 28, 13, SLATE)}
      <line x1={102} y1={108} x2={102} y2={148} stroke={ROSE} strokeWidth={1.8} />
      {rightAngleMark(102, 148, 222, 148, 102, 108, 10, ROSE)}
      <circle cx={102} cy={108} r={3.5} fill={EMERALD} />

      <text x={112} y={132} fontSize={13} fontWeight={700} fill={DARK_ROSE}>r = ?</text>
      <text x={38} y={92} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>6 cm</text>
      <text x={142} y={164} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>8 cm</text>
    </svg>
  );
}
