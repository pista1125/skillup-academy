/** 10.9 Hasáb és henger – egyedi SVG-ábrák (szigorúan nyílmentes). */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const BORDER = '#e2e8f0';

function wrapFooterLines(text: string | undefined, boxW: number): string[] {
  if (!text) return [];
  const maxChars = Math.max(24, Math.floor((boxW - 36) / 6.0));
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const candidate = cur ? `${cur} ${w}` : w;
    if (candidate.length <= maxChars) {
      cur = candidate;
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 11,
  color = EMERALD,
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

  const dx = vx + 0.36 * r * (nux + nwx);
  const dy = vy + 0.36 * r * (nuy + nwy);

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

/**
 * 1. Egyenes háromszög alapú hasáb (derékszögű vagy általános háromszög alappal, függőleges m testmagassággal).
 */
export function TriangularPrismFigure({
  variant = 'right-triangle',
  aLabel = 'a = 6 cm',
  bLabel = 'b = 8 cm',
  cLabel = 'c = 10 cm',
  mLabel = 'm = 12 cm',
  title = 'Háromszög alapú egyenes hasáb',
  footer = 'V = T(alap) · m, a palást pedig K(alap) · m területű.',
  ariaLabel = 'Háromszög alapú egyenes hasáb az alaplap méreteivel és a test magasságával',
  maxWidth = 420,
}: {
  variant?: 'right-triangle' | 'isosceles';
  aLabel?: string;
  bLabel?: string;
  cLabel?: string;
  mLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 240 + footerExtra;

  // Alsó háromszög: A (bal elöl), B (jobb elöl), C (hátul)
  const A = { x: 118, y: 176 };
  const B = { x: 268, y: 176 };
  const C = variant === 'right-triangle' ? { x: 146, y: 136 } : { x: 193, y: 132 };
  const h = 84;
  const A2 = { x: A.x, y: A.y - h };
  const B2 = { x: B.x, y: B.y - h };
  const C2 = { x: C.x, y: C.y - h };

  const altFoot = { x: C.x, y: A.y };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Alsó alaplap */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="rgba(5,150,105,0.12)"
        stroke={INDIGO}
        strokeWidth={1.4}
        strokeDasharray="4 3"
      />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={2.2} />

      {/* Rejtett hátsó él C-C2 */}
      <line x1={C.x} y1={C.y} x2={C2.x} y2={C2.y} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Elülső oldallap */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${B2.x},${B2.y} ${A2.x},${A2.y}`}
        fill="rgba(79,70,229,0.10)"
        stroke={INDIGO}
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Felső alaplap */}
      <polygon
        points={`${A2.x},${A2.y} ${B2.x},${B2.y} ${C2.x},${C2.y}`}
        fill="rgba(5,150,105,0.22)"
        stroke={EMERALD}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Derékszög a testmagasságnál (A és B sarkon 90° az AB és AA2 között) */}
      <RightAngleMark vx={A.x} vy={A.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      {/* Ha egyenlő szárú / általános, rajzoljunk felső alapmagasságot is */}
      {variant === 'isosceles' && (
        <>
          <line x1={C2.x} y1={C2.y} x2={altFoot.x} y2={A2.y} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
          <RightAngleMark vx={altFoot.x} vy={A2.y} ux={1} uy={0} wx={0} wy={-1} r={9} color={ROSE} />
        </>
      )}

      {/* Feliratok */}
      <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {aLabel}
      </text>
      <text x={A.x - 10} y={(A.y + C.y) / 2 + 12} textAnchor="end" fontSize={12} fontWeight={700} fill={EMERALD}>
        {bLabel}
      </text>
      <text x={(B2.x + C2.x) / 2 + 10} y={(B2.y + C2.y) / 2 - 8} fontSize={12} fontWeight={700} fill={PURPLE}>
        {cLabel}
      </text>
      <text x={B.x + 12} y={(B.y + B2.y) / 2 + 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
        {mLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={224 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 2. Az egyenes hasáb kiterített hálója (palást mint K_alap × m téglalap + 2 egybevágó alaplap).
 */
export function PrismLateralNetFigure({
  baseType = 'triangle',
  s1Label = 'a = 5',
  s2Label = 'b = 5',
  s3Label = 'c = 6',
  mLabel = 'm = 10 cm',
  title = 'A hasáb kiterített hálója és a palást téglalapja',
  footer = 'A palást kiterítve egyetlen téglalap, amelynek szélessége K(alap), magassága m.',
  ariaLabel = 'Egyenes hasáb kiterített hálója a téglalap alakú palásttal és a két alaplappal',
  maxWidth = 480,
}: {
  baseType?: 'triangle' | 'trapezoid';
  s1Label?: string;
  s2Label?: string;
  s3Label?: string;
  mLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 250 + footerExtra;

  if (baseType === 'trapezoid') {
    const x0 = 66;
    const y0 = 96;
    const w1 = 96; // a
    const w2 = 54; // szár1
    const w3 = 56; // c
    const w4 = 54; // szár2
    const palW = w1 + w2 + w3 + w4;
    const mH = 74;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        {/* Palást nagy téglalap */}
        <polygon
          points={`${x0},${y0} ${x0 + palW},${y0} ${x0 + palW},${y0 + mH} ${x0},${y0 + mH}`}
          fill="rgba(79,70,229,0.10)"
          stroke={INDIGO}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <line x1={x0 + w1} y1={y0} x2={x0 + w1} y2={y0 + mH} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={x0 + w1 + w2} y1={y0} x2={x0 + w1 + w2} y2={y0 + mH} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={x0 + w1 + w2 + w3} y1={y0} x2={x0 + w1 + w2 + w3} y2={y0 + mH} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />

        {/* Felső és alsó trapéz alaplap */}
        <polygon
          points={`${x0},${y0} ${x0 + w1},${y0} ${x0 + w1 - 20},${y0 - 44} ${x0 + 20},${y0 - 44}`}
          fill="rgba(5,150,105,0.18)"
          stroke={EMERALD}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${x0},${y0 + mH} ${x0 + w1},${y0 + mH} ${x0 + w1 - 20},${y0 + mH + 44} ${x0 + 20},${y0 + mH + 44}`}
          fill="rgba(5,150,105,0.18)"
          stroke={EMERALD}
          strokeWidth={2}
          strokeLinejoin="round"
        />

        <RightAngleMark vx={x0} vy={y0 + mH} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={x0 + palW / 2} y={y0 + mH / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          Palást: P = K<tspan dy={3} fontSize={9.5}>alap</tspan><tspan dy={-3}> · m</tspan>
        </text>
        <text x={x0 + palW + 10} y={y0 + mH / 2 + 4} fontSize={12} fontWeight={700} fill={ROSE}>
          {mLabel}
        </text>
        <text x={x0 + w1 / 2} y={y0 - 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
          T<tspan dy={3} fontSize={9}>alap</tspan>
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={236 + i * 14} fontSize={10.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // Háromszög alapú hasáb hálója
  const x0 = 96;
  const y0 = 96;
  const w1 = 84;
  const w2 = 84;
  const w3 = 96;
  const palW = w1 + w2 + w3;
  const mH = 74;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Palást téglalap */}
      <polygon
        points={`${x0},${y0} ${x0 + palW},${y0} ${x0 + palW},${y0 + mH} ${x0},${y0 + mH}`}
        fill="rgba(79,70,229,0.10)"
        stroke={INDIGO}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <line x1={x0 + w1} y1={y0} x2={x0 + w1} y2={y0 + mH} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={x0 + w1 + w2} y1={y0} x2={x0 + w1 + w2} y2={y0 + mH} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Felső és alsó háromszög alap */}
      <polygon
        points={`${x0 + w1 + w2},${y0} ${x0 + palW},${y0} ${x0 + w1 + w2 + w3 / 2},${y0 - 44}`}
        fill="rgba(5,150,105,0.18)"
        stroke={EMERALD}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <polygon
        points={`${x0 + w1 + w2},${y0 + mH} ${x0 + palW},${y0 + mH} ${x0 + w1 + w2 + w3 / 2},${y0 + mH + 44}`}
        fill="rgba(5,150,105,0.18)"
        stroke={EMERALD}
        strokeWidth={2}
        strokeLinejoin="round"
      />

      <RightAngleMark vx={x0} vy={y0 + mH} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={x0 + w1 / 2} y={y0 + mH + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {s1Label}
      </text>
      <text x={x0 + w1 + w2 / 2} y={y0 + mH + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {s2Label}
      </text>
      <text x={x0 + w1 + w2 + w3 / 2} y={y0 + mH / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {s3Label}
      </text>
      <text x={x0 + palW / 2 - 44} y={y0 + mH / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        P = K<tspan dy={3} fontSize={9.5}>alap</tspan><tspan dy={-3}> · m</tspan>
      </text>
      <text x={x0 - 10} y={y0 + mH / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        {mLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={236 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. Egyenes körhenger és kiterített hálója (2 körlap + 2rπ × m palásttéglalap).
 */
export function CylinderAndNetFigure({
  rLabel = 'r = 5 cm',
  mLabel = 'm = 10 cm',
  circumferenceLabel = '2rπ',
  showNet = true,
  title = 'Az egyenes körhenger és kiterített hálója',
  footer = 'A henger palástja kiterítve egy 2rπ szélességű és m magasságú téglalap!',
  ariaLabel = 'Egyenes körhenger r sugárral, m magassággal és a kiterített hálójával',
  maxWidth = 500,
}: {
  rLabel?: string;
  mLabel?: string;
  circumferenceLabel?: string;
  showNet?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = showNet ? 540 : 460;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const baseH = showNet ? 268 : 236;
  const H = baseH + footerExtra;

  const cx = showNet ? 156 : 230;
  const topY = 66;
  const botY = 162;
  const rx = 40;
  const ry = 13;

  const netX = 258;
  const netW = 164;
  const netY = 90;
  const netH = 62;
  const netCx = netX + netW / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Balra: 3D Henger */}
      <path
        d={`M ${cx - rx} ${topY} L ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY} L ${cx + rx} ${topY}`}
        fill="rgba(79,70,229,0.11)"
        stroke={INDIGO}
        strokeWidth={2}
      />
      <ellipse cx={cx} cy={topY} rx={rx} ry={ry} fill="rgba(5,150,105,0.20)" stroke={EMERALD} strokeWidth={2} />
      <path d={`M ${cx - rx} ${botY} A ${rx} ${ry} 0 0 1 ${cx + rx} ${botY}`} fill="none" stroke={INDIGO} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Tengely + sugár derékszöggel */}
      <line x1={cx} y1={topY} x2={cx} y2={botY} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <line x1={cx} y1={botY} x2={cx + rx} y2={botY} stroke={EMERALD} strokeWidth={2} />
      <RightAngleMark vx={cx} vy={botY} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={cx + rx / 2} y={botY + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {rLabel}
      </text>
      <text x={cx - rx - 10} y={(topY + botY) / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        {mLabel}
      </text>

      {showNet && (
        <g>
          {/* Jobbra: Kiterített háló */}
          <polygon
            points={`${netX},${netY} ${netX + netW},${netY} ${netX + netW},${netY + netH} ${netX},${netY + netH}`}
            fill="rgba(79,70,229,0.11)"
            stroke={INDIGO}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <circle cx={netCx} cy={66} r={24} fill="rgba(5,150,105,0.18)" stroke={EMERALD} strokeWidth={2} />
          <circle cx={netCx} cy={208} r={24} fill="rgba(5,150,105,0.18)" stroke={EMERALD} strokeWidth={2} />
          <RightAngleMark vx={netX} vy={netY + netH} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

          <text x={netCx} y={netY + netH / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
            P = {circumferenceLabel} · m
          </text>
          <text x={netCx} y={170} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
            szélesség = {circumferenceLabel}
          </text>
          <text x={netX + netW + 10} y={netY + netH / 2 + 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
            {mLabel}
          </text>
        </g>
      )}

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={(showNet ? 252 : 220) + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 4. Gyakorlati alkalmazások: hengeres tartály vízszinttel, festőhenger vagy trapéz alapú vályú/csatorna.
 */
export function PracticalCylinderTankFigure({
  variant = 'water-tank',
  rLabel = 'r = 4 dm',
  hLabel = 'h = 5 dm',
  mLabel = 'm = 8 dm',
  extraLabel = 'a = 10 cm, c = 6 cm',
  title = 'Hengeres tartály vízszinttel',
  footer = 'A víz térfogata V(víz) = r² · π · h.',
  ariaLabel = 'Gyakorlati példa: hengeres víztartály vagy trapéz alapú csatorna',
  maxWidth = 420,
}: {
  variant?: 'water-tank' | 'roller' | 'trapezoid-prism';
  rLabel?: string;
  hLabel?: string;
  mLabel?: string;
  extraLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 236 + footerExtra;

  if (variant === 'trapezoid-prism') {
    // Trapéz alapú hasáb fektetve vagy állítva
    const A = { x: 86, y: 174 };
    const B = { x: 246, y: 174 };
    const C = { x: 222, y: 132 };
    const D = { x: 110, y: 132 };
    const h = 76;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
          fill="rgba(5,150,105,0.12)"
          stroke={INDIGO}
          strokeWidth={1.4}
          strokeDasharray="4 3"
        />
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INDIGO} strokeWidth={2.2} />
        <line x1={A.x} y1={A.y} x2={A.x} y2={A.y - h} stroke={INDIGO} strokeWidth={2} />
        <line x1={B.x} y1={B.y} x2={B.x} y2={B.y - h} stroke={INDIGO} strokeWidth={2} />
        <line x1={D.x} y1={D.y} x2={D.x} y2={D.y - h} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={C.x} y1={C.y} x2={C.x} y2={C.y - h} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />

        <polygon
          points={`${A.x},${A.y - h} ${B.x},${B.y - h} ${C.x},${C.y - h} ${D.x},${D.y - h}`}
          fill="rgba(5,150,105,0.22)"
          stroke={EMERALD}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        <RightAngleMark vx={B.x} vy={B.y} ux={-1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={(A.x + B.x) / 2} y={A.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          {extraLabel}
        </text>
        <text x={B.x + 12} y={B.y - h / 2 + 4} fontSize={12} fontWeight={700} fill={ROSE}>
          {mLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={220 + i * 14} fontSize={10.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (variant === 'roller') {
    // Vízszintes festőhenger
    const xL = 138;
    const xR = 336;
    const cy = 114;
    const rx = 14;
    const ry = 42;
    const parenIdx = rLabel.indexOf(' (');
    const rLine1 = parenIdx >= 0 ? rLabel.slice(0, parenIdx) : rLabel;
    const rLine2 = parenIdx >= 0 ? rLabel.slice(parenIdx + 1) : null;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        <path
          d={`M ${xL} ${cy - ry} L ${xR} ${cy - ry} A ${rx} ${ry} 0 0 1 ${xR} ${cy + ry} L ${xL} ${cy + ry}`}
          fill="rgba(217,119,6,0.16)"
          stroke={AMBER}
          strokeWidth={2}
        />
        <ellipse cx={xL} cy={cy} rx={rx} ry={ry} fill="rgba(217,119,6,0.28)" stroke={AMBER} strokeWidth={2} />
        <line x1={xL} y1={cy} x2={xL} y2={cy - ry} stroke={ROSE} strokeWidth={2} />
        <line x1={xL} y1={cy} x2={xR} y2={cy} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="4 3" />
        <RightAngleMark vx={xL} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={xL - 18} y={rLine2 ? cy - ry / 2 - 2 : cy - ry / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
          {rLine1}
        </text>
        {rLine2 && (
          <text x={xL - 18} y={cy - ry / 2 + 13} textAnchor="end" fontSize={11} fontWeight={600} fill={ROSE}>
            {rLine2}
          </text>
        )}
        <text x={(xL + xR) / 2} y={cy + ry + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          szélesség ({mLabel})
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={220 + i * 14} fontSize={10.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // variant === 'water-tank'
  const cx = 190;
  const topY = 58;
  const botY = 180;
  const waterY = 110;
  const rx = 56;
  const ry = 16;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Víztest */}
      <path
        d={`M ${cx - rx} ${waterY} L ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY} L ${cx + rx} ${waterY}`}
        fill="rgba(56,189,248,0.24)"
        stroke="none"
      />
      <ellipse cx={cx} cy={waterY} rx={rx} ry={ry} fill="rgba(56,189,248,0.34)" stroke="#0284c7" strokeWidth={1.8} />

      {/* Tartály körvonala */}
      <path
        d={`M ${cx - rx} ${topY} L ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY} L ${cx + rx} ${topY}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2}
      />
      <ellipse cx={cx} cy={topY} rx={rx} ry={ry} fill="none" stroke={INDIGO} strokeWidth={2} />

      {/* Tengely + sugár */}
      <line x1={cx} y1={botY} x2={cx + rx} y2={botY} stroke={EMERALD} strokeWidth={2} />
      <line x1={cx} y1={waterY} x2={cx} y2={botY} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <RightAngleMark vx={cx} vy={botY} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={cx + rx / 2} y={botY + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        {rLabel}
      </text>
      <text x={cx - rx - 10} y={(topY + botY) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
        {mLabel}
      </text>
      <text x={cx - 8} y={(waterY + botY) / 2 + 6} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        {hLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={222 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}
