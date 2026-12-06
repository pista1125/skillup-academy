/** 10.6 A kör kerülete és területe – egyedi SVG-ábrák (szigorúan nyílmentes). */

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

function getTitleFontSize(text: string, boxW: number): number {
  return text.length * 6.5 > boxW - 36 ? 11.0 : 12.5;
}

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 12,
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

/**
 * 1. A kör alapfogalmai: középpont (O), sugár (r), átmérő (d = 2r), kerület és terület.
 */
export function CircleRadiusDiameterFigure({
  rLabel = 'r',
  dLabel = 'd = 2r',
  mode = 'full',
  title,
  footer,
  ariaLabel = 'Kör középpontja, sugara, átmérője, kerülete és területe',
  maxWidth = 460,
}: {
  rLabel?: string;
  dLabel?: string;
  mode?: 'full' | 'quiz-radius' | 'quiz-diameter';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;
  const cx = mode === 'full' ? 138 : 230;
  const cy = 118;
  const R = 68;
  const titleText = title ?? 'A kör sugara (r), átmérője (d), kerülete és területe';
  const footerLines = wrapFooterLines(
    footer ?? 'Az átmérő a sugár kétszerese (d = 2r). A π ≈ 3,14.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Körlap (terület) + körvonal (kerület) */}
      <circle cx={cx} cy={cy} r={R} fill="rgba(79, 70, 229, 0.12)" stroke={INDIGO} strokeWidth={2.8} />

      {/* Átmérő */}
      {(mode === 'full' || mode === 'quiz-diameter') && (
        <>
          <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke={PURPLE} strokeWidth={2.2} strokeDasharray={mode === 'full' ? '5 3' : undefined} />
          <text x={cx} y={cy + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
            {dLabel}
          </text>
        </>
      )}

      {/* Sugár */}
      {(mode === 'full' || mode === 'quiz-radius') && (
        <>
          <line x1={cx} y1={cy} x2={cx + R * 0.707} y2={cy - R * 0.707} stroke={ROSE} strokeWidth={2.5} />
          <text x={cx + 28} y={cy - 28} fontSize={13} fontWeight={700} fill={ROSE}>
            {rLabel}
          </text>
        </>
      )}

      {/* Középpont */}
      <circle cx={cx} cy={cy} r={4} fill={SLATE} stroke="#ffffff" strokeWidth={1} />
      <text x={cx - 12} y={cy - 6} fontSize={12} fontWeight={700} fill={SLATE}>
        O
      </text>

      {mode === 'full' && (
        <g>
          <text x={246} y={78} fontSize={12.5} fontWeight={700} fill={INDIGO}>
            Körvonal hossza (Kerület):
          </text>
          <text x={246} y={98} fontSize={12.5} fontWeight={700} fill={SLATE}>
            K = 2 · r · π = d · π
          </text>

          <text x={246} y={136} fontSize={12.5} fontWeight={700} fill={PURPLE}>
            Körlap nagysága (Terület):
          </text>
          <text x={246} y={156} fontSize={12.5} fontWeight={700} fill={SLATE}>
            T = r² · π
          </text>
        </g>
      )}

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 2. Félkör, negyedkör (derékszöggel!) és körcikk: ívhossz vs. teljes kerület!
 */
export function SemicircleQuarterFigure({
  mode = 'both',
  rLabel = 'r',
  angleLabel = '60°',
  title,
  footer,
  ariaLabel = 'Félkör, negyedkör és körcikk kerülete és területe',
  maxWidth = 480,
}: {
  mode?: 'both' | 'quarter-only' | 'semi-only' | 'sector';
  rLabel?: string;
  angleLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 236;

  if (mode === 'quarter-only') {
    const ox = 185;
    const oy = 176;
    const R = 112;
    const titleText = title ?? 'Negyedkör: 90°-os középponti szög két egyenes sugárral';
    const footerLines = wrapFooterLines(
      footer ?? 'A negyedkör kerülete = (2rπ / 4) + 2r! A terület: T = r²π / 4.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <path
          d={`M ${ox} ${oy} L ${ox + R} ${oy} A ${R} ${R} 0 0 0 ${ox} ${oy - R} Z`}
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.4}
        />
        <line x1={ox} y1={oy} x2={ox + R} y2={oy} stroke={ROSE} strokeWidth={2.4} />
        <line x1={ox} y1={oy} x2={ox} y2={oy - R} stroke={ROSE} strokeWidth={2.4} />
        <RightAngleMark vx={ox} vy={oy} ux={1} uy={0} wx={0} wy={-1} r={14} color={EMERALD} />

        <text x={ox + R / 2} y={oy + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
          {rLabel}
        </text>
        <text x={ox - 12} y={oy - R / 2} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
          {rLabel}
        </text>
        <text x={ox + 92} y={oy - 76} fontSize={12} fontWeight={700} fill={INDIGO}>
          negyed körív
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'semi-only') {
    const cx = 240;
    const cy = 166;
    const R = 104;
    const titleText = title ?? 'Félkörlap: fél körív + az átmérő';
    const footerLines = wrapFooterLines(
      footer ?? 'Félkörlap kerülete = rπ + 2r (a görbe ívhez hozzáadjuk az egyenes átmérőt is!).',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <path
          d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`}
          fill="rgba(79, 70, 229, 0.12)"
          stroke={INDIGO}
          strokeWidth={2.5}
        />
        <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke={ROSE} strokeWidth={2.5} />
        <circle cx={cx} cy={cy} r={3.8} fill={SLATE} />

        <text x={cx} y={cy + 20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
          {rLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'sector') {
    const cx = 210;
    const cy = 168;
    const R = 106;
    const rad = Math.PI / 3; // 60°
    const x2 = cx + R * Math.cos(rad);
    const y2 = cy - R * Math.sin(rad);
    const titleText = title ?? 'Körcikk: a középponti szög arányos része';
    const footerLines = wrapFooterLines(
      footer ?? 'A körcikk területe és ívhossza a teljes kör (α / 360°)-ad része.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <path
          d={`M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
          fill="rgba(124, 58, 237, 0.14)"
          stroke={PURPLE}
          strokeWidth={2.4}
        />
        {/* Szögív */}
        <path
          d={`M ${cx + 28} ${cy} A 28 28 0 0 0 ${(cx + 28 * Math.cos(rad)).toFixed(1)} ${(cy - 28 * Math.sin(rad)).toFixed(1)}`}
          fill="none"
          stroke={AMBER}
          strokeWidth={2}
        />
        <text x={cx + 38} y={cy - 12} fontSize={12} fontWeight={700} fill={AMBER}>
          {angleLabel}
        </text>
        <text x={cx + R / 2} y={cy + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
          {rLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'both': Félkör + Negyedkör egymás mellett
  const sx = 126;
  const sy = 152;
  const sr = 76;

  const qx = 296;
  const qy = 162;
  const qr = 94;
  const titleText = title ?? 'Félkör és negyedkör: vigyázz a kerületnél az egyenes szakaszokra!';
  const footerLines = wrapFooterLines(
    footer ?? 'A zárt idom kerületéhez a görbe íven felül mindig add hozzá a két sugár (2r) hosszát!',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <line x1={236} y1={38} x2={236} y2={198} stroke={BORDER} strokeWidth={1.2} />

      {/* 1. Félkör */}
      <text x={126} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        Félkör
      </text>
      <path
        d={`M ${sx - sr} ${sy} A ${sr} ${sr} 0 0 1 ${sx + sr} ${sy} Z`}
        fill="rgba(79, 70, 229, 0.12)"
        stroke={INDIGO}
        strokeWidth={2.4}
      />
      <line x1={sx - sr} y1={sy} x2={sx + sr} y2={sy} stroke={ROSE} strokeWidth={2.4} />
      <circle cx={sx} cy={sy} r={3.5} fill={SLATE} />
      <text x={sx + sr / 2} y={sy + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        r
      </text>
      <text x={sx - sr / 2} y={sy + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        r
      </text>
      <text x={126} y={192} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        K = rπ + 2r
      </text>

      {/* 2. Negyedkör */}
      <text x={356} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        Negyedkör
      </text>
      <path
        d={`M ${qx} ${qy} L ${qx + qr} ${qy} A ${qr} ${qr} 0 0 0 ${qx} ${qy - qr} Z`}
        fill="rgba(124, 58, 237, 0.12)"
        stroke={PURPLE}
        strokeWidth={2.4}
      />
      <line x1={qx} y1={qy} x2={qx + qr} y2={qy} stroke={ROSE} strokeWidth={2.4} />
      <line x1={qx} y1={qy} x2={qx} y2={qy - qr} stroke={ROSE} strokeWidth={2.4} />
      <RightAngleMark vx={qx} vy={qy} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
      <text x={qx + qr / 2} y={qy + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        r
      </text>
      <text x={qx - 11} y={qy - qr / 2} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        r
      </text>
      <text x={356} y={192} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        K = (rπ / 2) + 2r
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={220 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. Négyzetbe írt kör („hulladék” sarkok) és négyzet sarkaiban lévő 4 negyedkör.
 */
export function CircleInSquareFigure({
  mode = 'both',
  sideLabel = 'a',
  title,
  footer,
  ariaLabel = 'Négyzetbe írt kör és négyzet sarkaiban lévő negyedkörök',
  maxWidth = 480,
}: {
  mode?: 'both' | 'inscribed-quiz' | 'four-quarters-quiz';
  sideLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 236;

  if (mode === 'inscribed-quiz') {
    const sx = 174;
    const sy = 50;
    const s = 132;
    const titleText = title ?? 'Négyzetből kivágott legnagyobb kör';
    const footerLines = wrapFooterLines(
      footer ?? 'A beírt kör átmérője megegyezik a négyzet oldalával (d = a, r = a / 2).',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <rect x={sx} y={sy} width={s} height={s} fill="rgba(217, 119, 6, 0.22)" stroke={INDIGO} strokeWidth={2.3} />
        <circle cx={sx + s / 2} cy={sy + s / 2} r={s / 2} fill="#ffffff" stroke={ROSE} strokeWidth={2.3} />
        <RightAngleMark vx={sx} vy={sy + s} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={sx + s / 2} y={sy + s + 19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {sideLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={220 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'four-quarters-quiz') {
    const sx = 174;
    const sy = 50;
    const s = 132;
    const R = s / 2;
    const titleText = title ?? 'Négyzet négy sarkából kivágott negyedkörök';
    const footerLines = wrapFooterLines(
      footer ?? 'A 4 negyedkör pontosan 1 teljes körré áll össze (r = a / 2)!',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <rect x={sx} y={sy} width={s} height={s} fill="rgba(79, 70, 229, 0.14)" stroke={INDIGO} strokeWidth={2.3} />
        {/* 4 fehér negyedkör a 4 sarokban */}
        <path d={`M ${sx} ${sy} L ${sx + R} ${sy} A ${R} ${R} 0 0 1 ${sx} ${sy + R} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
        <path d={`M ${sx + s} ${sy} L ${sx + s} ${sy + R} A ${R} ${R} 0 0 1 ${sx + s - R} ${sy} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
        <path d={`M ${sx + s} ${sy + s} L ${sx + s - R} ${sy + s} A ${R} ${R} 0 0 1 ${sx + s} ${sy + s - R} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
        <path d={`M ${sx} ${sy + s} L ${sx} ${sy + s - R} A ${R} ${R} 0 0 1 ${sx + R} ${sy + s} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
        <RightAngleMark vx={sx} vy={sy + s} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={sx + s / 2} y={sy + s + 19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {sideLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={220 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'both'
  const s = 114;
  const R = s / 2;
  const x1 = 58;
  const y1 = 56;
  const x2 = 296;
  const y2 = 56;
  const titleText = title ?? 'Kör és négyzet kombinációi: mindkét esetben T = a² − r²π';
  const footerLines = wrapFooterLines(
    footer ?? 'Mindkét színezett rész területe pontosan ugyanannyi: négyzet mínusz 1 kör!',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <line x1={240} y1={38} x2={240} y2={198} stroke={BORDER} strokeWidth={1.2} />

      {/* 1. Beírt kör */}
      <text x={x1 + R} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Beírt kör (hulladék: sárga)
      </text>
      <rect x={x1} y={y1} width={s} height={s} fill="rgba(217, 119, 6, 0.22)" stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={x1 + R} cy={y1 + R} r={R} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />
      <RightAngleMark vx={x1} vy={y1 + s} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={x1 + R} y={y1 + s + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {sideLabel}
      </text>

      {/* 2. 4 saroknegyedkör */}
      <text x={x2 + R} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        4 saroknegyedkör = 1 teljes kör
      </text>
      <rect x={x2} y={y2} width={s} height={s} fill="rgba(79, 70, 229, 0.16)" stroke={PURPLE} strokeWidth={2.2} />
      <path d={`M ${x2} ${y2} L ${x2 + R} ${y2} A ${R} ${R} 0 0 1 ${x2} ${y2 + R} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
      <path d={`M ${x2 + s} ${y2} L ${x2 + s} ${y2 + R} A ${R} ${R} 0 0 1 ${x2 + R} ${y2} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
      <path d={`M ${x2 + s} ${y2 + s} L ${x2 + R} ${y2 + s} A ${R} ${R} 0 0 1 ${x2 + s} ${y2 + R} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
      <path d={`M ${x2} ${y2 + s} L ${x2} ${y2 + R} A ${R} ${R} 0 0 1 ${x2 + R} ${y2 + s} Z`} fill="#ffffff" stroke={ROSE} strokeWidth={1.8} />
      <RightAngleMark vx={x2} vy={y2 + s} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={x2 + R} y={y2 + s + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {sideLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 4. Körgyűrű (R, r) és futópálya / stadion (téglalap + két félkör).
 */
export function AnnulusAndTrackFigure({
  mode = 'both',
  outerRLabel = 'R',
  innerRLabel = 'r',
  trackLenLabel = 'a',
  trackWLabel = 'd',
  title,
  footer,
  ariaLabel = 'Körgyűrű és futópálya alakú összetett síkidom',
  maxWidth = 480,
}: {
  mode?: 'both' | 'annulus-only' | 'track-only';
  outerRLabel?: string;
  innerRLabel?: string;
  trackLenLabel?: string;
  trackWLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 236;

  if (mode === 'annulus-only') {
    const cx = 240;
    const cy = 118;
    const R = 74;
    const r = 42;
    const titleText = title ?? 'Körgyűrű két koncentrikus kör között';
    const footerLines = wrapFooterLines(footer ?? 'Körgyűrű területe: T = (R² − r²) · π.', W);
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <circle cx={cx} cy={cy} r={R} fill="rgba(79, 70, 229, 0.16)" stroke={INDIGO} strokeWidth={2.4} />
        <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />
        <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={INDIGO} strokeWidth={2.2} />
        <line x1={cx} y1={cy} x2={cx - r * 0.7} y2={cy - r * 0.7} stroke={ROSE} strokeWidth={2.2} />
        <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />

        <text x={cx + 52} y={cy - 7} fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {outerRLabel}
        </text>
        <text x={cx - 32} y={cy - 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
          {innerRLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'track-only') {
    const rx = 148;
    const ry = 70;
    const rw = 184;
    const rh = 96;
    const R = rh / 2;
    const titleText = title ?? 'Futópálya (stadion): téglalap és két félkör';
    const footerLines = wrapFooterLines(
      footer ?? 'Kerület: 2 egyenes (2a) + 1 teljes kör (dπ). Terület: téglalap + 1 teljes kör!',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Bal és jobb félkör */}
        <path
          d={`M ${rx} ${ry} A ${R} ${R} 0 0 0 ${rx} ${ry + rh} Z`}
          fill="rgba(124, 58, 237, 0.14)"
          stroke={PURPLE}
          strokeWidth={2.3}
        />
        <path
          d={`M ${rx + rw} ${ry} A ${R} ${R} 0 0 1 ${rx + rw} ${ry + rh} Z`}
          fill="rgba(124, 58, 237, 0.14)"
          stroke={PURPLE}
          strokeWidth={2.3}
        />
        {/* Középső téglalap */}
        <rect x={rx} y={ry} width={rw} height={rh} fill="rgba(79, 70, 229, 0.1)" stroke="none" />
        <line x1={rx} y1={ry} x2={rx + rw} y2={ry} stroke={INDIGO} strokeWidth={2.4} />
        <line x1={rx} y1={ry + rh} x2={rx + rw} y2={ry + rh} stroke={INDIGO} strokeWidth={2.4} />
        <line x1={rx} y1={ry} x2={rx} y2={ry + rh} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <line x1={rx + rw} y1={ry} x2={rx + rw} y2={ry + rh} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
        <RightAngleMark vx={rx} vy={ry + rh} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={rx + rw / 2} y={ry + rh + 20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {trackLenLabel}
        </text>
        <text x={rx + 10} y={ry + rh / 2 + 4} fontSize={12.5} fontWeight={700} fill={ROSE}>
          {trackWLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'both'
  const cx = 112;
  const cy = 122;
  const R = 58;
  const r = 32;

  const rx = 286;
  const ry = 80;
  const rw = 116;
  const rh = 78;
  const tr = rh / 2;
  const titleText = title ?? 'Körgyűrű és futópálya összetett területe';
  const footerLines = wrapFooterLines(
    footer ?? 'Körgyűrűnél a két kör területe kivonódik; futópályánál két félkör 1 teljes körré áll össze.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <line x1={216} y1={38} x2={216} y2={198} stroke={BORDER} strokeWidth={1.2} />

      {/* 1. Körgyűrű */}
      <text x={112} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Körgyűrű: T = (R² − r²)π
      </text>
      <circle cx={cx} cy={cy} r={R} fill="rgba(79, 70, 229, 0.16)" stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={ROSE} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={INDIGO} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={cx - r * 0.7} y2={cy - r * 0.7} stroke={ROSE} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={3.2} fill={SLATE} />
      <text x={cx + 42} y={cy - 6} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {outerRLabel}
      </text>
      <text x={cx - 24} y={cy - 12} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        {innerRLabel}
      </text>

      {/* 2. Futópálya */}
      <text x={346} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        Futópálya: téglalap + 1 kör
      </text>
      <path
        d={`M ${rx} ${ry} A ${tr} ${tr} 0 0 0 ${rx} ${ry + rh} Z`}
        fill="rgba(124, 58, 237, 0.14)"
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <path
        d={`M ${rx + rw} ${ry} A ${tr} ${tr} 0 0 1 ${rx + rw} ${ry + rh} Z`}
        fill="rgba(124, 58, 237, 0.14)"
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <rect x={rx} y={ry} width={rw} height={rh} fill="rgba(79, 70, 229, 0.1)" stroke="none" />
      <line x1={rx} y1={ry} x2={rx + rw} y2={ry} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={rx} y1={ry + rh} x2={rx + rw} y2={ry + rh} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={rx} y1={ry} x2={rx} y2={ry + rh} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={rx + rw} y1={ry} x2={rx + rw} y2={ry + rh} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngleMark vx={rx} vy={ry + rh} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={rx + rw / 2} y={ry + rh + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {trackLenLabel}
      </text>
      <text x={rx + 8} y={ry + rh / 2 + 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        {trackWLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 5. Ablakív / boltív (négyzet + tetején félkör) összetett feladatokhoz és kvízhez.
 */
export function CompositeRoundedFigure({
  sideLabel = '8 cm',
  title,
  footer,
  ariaLabel = 'Négyzetből és a tetején ülő félkörből álló ablakív',
  maxWidth = 440,
}: {
  sideLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const baseH = 236;
  const sx = 172;
  const sy = 92;
  const s = 96;
  const R = s / 2;
  const titleText = title ?? 'Ablakív: négyzet és a tetejére illesztett félkör';
  const footerLines = wrapFooterLines(
    footer ?? 'A külső kerület: 3 négyzetoldal + 1 félkörív (a szaggatott közös él belül van!).',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Félkör */}
      <path
        d={`M ${sx} ${sy} A ${R} ${R} 0 0 1 ${sx + s} ${sy} Z`}
        fill="rgba(124, 58, 237, 0.14)"
        stroke={PURPLE}
        strokeWidth={2.3}
      />
      {/* Alsó négyzet */}
      <rect x={sx} y={sy} width={s} height={s} fill="rgba(79, 70, 229, 0.1)" stroke={INDIGO} strokeWidth={2.3} />
      <line x1={sx} y1={sy} x2={sx + s} y2={sy} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <RightAngleMark vx={sx} vy={sy + s} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={sx + s / 2} y={sy + s + 16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {sideLabel}
      </text>
      <text x={sx - 10} y={sy + s / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {sideLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={224 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 6. A π szemléltetése: a körvonal kigörgetve 3 teljes átmérő + kb. 0,14 átmérő hosszú.
 */
export function CircleUnrolledPiFigure({
  title,
  footer,
  ariaLabel = 'A kör kerülete kigörgetve körülbelül 3,14-szerese az átmérőnek',
  maxWidth = 480,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 228;
  const cx = 74;
  const cy = 96;
  const R = 38;
  const dPx = 2 * R; // 76 px
  const lineX = 48;
  const lineY = 166;
  const seg = 112; // 1 átmérő egység a kigörgetett szakaszon
  const piEnd = lineX + seg * 3.14;
  const titleText = title ?? 'Honnan jön a π ≈ 3,14? A körvonal hossza mindig d · π';
  const footerLines = wrapFooterLines(
    footer ?? 'Bármely kör kerületét elosztva az átmérőjével mindig ugyanazt a π ≈ 3,14 számot kapjuk.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Kör bal oldalon */}
      <circle cx={cx} cy={cy} r={R} fill="rgba(79, 70, 229, 0.12)" stroke={INDIGO} strokeWidth={2.5} />
      <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke={ROSE} strokeWidth={2.3} />
      <circle cx={cx} cy={cy} r={3.2} fill={SLATE} />
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        d
      </text>

      {/* Magyarázó szöveg jobbra a körtől */}
      <text x={144} y={84} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Ha a körvonalat egyenesbe kigörgetjük:
      </text>
      <text x={144} y={106} fontSize={12} fontWeight={700} fill={INDIGO}>
        K = 3 · d + 0,14 · d ≈ 3,14 · d = d · π
      </text>
      <text x={144} y={126} fontSize={11} fill={MUTED}>
        Pontos alak: K = dπ = 2rπ (π = 3,14159...)
      </text>

      {/* Kigörgetett körvonal szakasz */}
      <line x1={lineX} y1={lineY} x2={lineX + seg} y2={lineY} stroke={INDIGO} strokeWidth={3.2} />
      <line x1={lineX + seg} y1={lineY} x2={lineX + 2 * seg} y2={lineY} stroke={PURPLE} strokeWidth={3.2} />
      <line x1={lineX + 2 * seg} y1={lineY} x2={lineX + 3 * seg} y2={lineY} stroke={INDIGO} strokeWidth={3.2} />
      <line x1={lineX + 3 * seg} y1={lineY} x2={piEnd} y2={lineY} stroke={ROSE} strokeWidth={3.6} />

      {/* Osztásvonalkák */}
      {[0, 1, 2, 3].map((k) => (
        <line
          key={k}
          x1={lineX + k * seg}
          y1={lineY - 8}
          x2={lineX + k * seg}
          y2={lineY + 8}
          stroke={SLATE}
          strokeWidth={1.8}
        />
      ))}
      <line x1={piEnd} y1={lineY - 8} x2={piEnd} y2={lineY + 8} stroke={ROSE} strokeWidth={2.2} />

      <text x={lineX + seg * 0.5} y={lineY + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        1 · d
      </text>
      <text x={lineX + seg * 1.5} y={lineY + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        2 · d
      </text>
      <text x={lineX + seg * 2.5} y={lineY + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        3 · d
      </text>
      <text x={piEnd + 18} y={lineY + 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        +0,14d
      </text>
      <text x={cx + dPx * 0} y={146} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        K
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={210 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 7. Nevezetes körcikkek összehasonlítása: 90° (1/4), 120° (1/3), 60° (1/6).
 */
export function SectorAnglesTableFigure({
  title,
  footer,
  ariaLabel = 'Nevezetes középponti szögű körcikkek: 90 fok, 120 fok és 60 fok',
  maxWidth = 480,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 228;
  const R = 48;
  const cy = 114;
  const centers = [88, 240, 392];
  const titleText = title ?? 'Nevezetes körcikkek: a teljes kör (α / 360°)-ad részei';
  const footerLines = wrapFooterLines(
    footer ?? 'Az ívhossz és a körcikk területe is pontosan ugyanakkora törtrésze a teljes körnek!',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  // 120 fok végpontja
  const rad120 = (120 * Math.PI) / 180;
  const x120 = centers[1] + R * Math.cos(rad120);
  const y120 = cy - R * Math.sin(rad120);

  // 60 fok végpontja
  const rad60 = (60 * Math.PI) / 180;
  const x60 = centers[2] + R * Math.cos(rad60);
  const y60 = cy - R * Math.sin(rad60);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* 1. 90 fok = 1/4 */}
      <circle cx={centers[0]} cy={cy} r={R} fill="rgba(100,116,139,0.06)" stroke={BORDER} strokeWidth={1.6} />
      <path
        d={`M ${centers[0]} ${cy} L ${centers[0] + R} ${cy} A ${R} ${R} 0 0 0 ${centers[0]} ${cy - R} Z`}
        fill="rgba(79,70,229,0.2)"
        stroke={INDIGO}
        strokeWidth={2.2}
      />
      <RightAngleMark vx={centers[0]} vy={cy} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <text x={centers[0]} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        90° = 1/4 kör
      </text>
      <text x={centers[0]} y={182} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        T = r²π / 4
      </text>

      {/* 2. 120 fok = 1/3 */}
      <circle cx={centers[1]} cy={cy} r={R} fill="rgba(100,116,139,0.06)" stroke={BORDER} strokeWidth={1.6} />
      <path
        d={`M ${centers[1]} ${cy} L ${centers[1] + R} ${cy} A ${R} ${R} 0 0 0 ${x120.toFixed(1)} ${y120.toFixed(1)} Z`}
        fill="rgba(124,58,237,0.2)"
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      <text x={centers[1]} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        120° = 1/3 kör
      </text>
      <text x={centers[1]} y={182} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        T = r²π / 3
      </text>

      {/* 3. 60 fok = 1/6 */}
      <circle cx={centers[2]} cy={cy} r={R} fill="rgba(100,116,139,0.06)" stroke={BORDER} strokeWidth={1.6} />
      <path
        d={`M ${centers[2]} ${cy} L ${centers[2] + R} ${cy} A ${R} ${R} 0 0 0 ${x60.toFixed(1)} ${y60.toFixed(1)} Z`}
        fill="rgba(217,119,6,0.22)"
        stroke={AMBER}
        strokeWidth={2.2}
      />
      <text x={centers[2]} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={AMBER}>
        60° = 1/6 kör
      </text>
      <text x={centers[2]} y={182} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        T = r²π / 6
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={210 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 8. Sugár megváltoztatása (r → 2r) vagy gördülő kerék egy fordulata.
 */
export function CircleScalingAndWheelFigure({
  mode = 'scaling',
  title,
  footer,
  ariaLabel = 'A kör sugarának kétszerezése vagy egy gördülő kerék megtett útja',
  maxWidth = 480,
}: {
  mode?: 'scaling' | 'wheel';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 232;

  if (mode === 'wheel') {
    const wx1 = 104;
    const wx2 = 376;
    const wy = 114;
    const R = 42;
    const roadY = wy + R;
    const titleText = title ?? 'Gördülő kerék: 1 teljes fordulat = 1 kerület (s = d · π)';
    const footerLines = wrapFooterLines(
      footer ?? 'Ha a kerék n-szer fordul meg, a megtett út s = n · d · π; fordítva: n = s / (d · π).',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Út */}
        <line x1={38} y1={roadY} x2={442} y2={roadY} stroke={SLATE} strokeWidth={2.2} />
        {/* Kiinduló kerék */}
        <circle cx={wx1} cy={wy} r={R} fill="rgba(79,70,229,0.12)" stroke={INDIGO} strokeWidth={2.5} />
        <line x1={wx1} y1={wy - R} x2={wx1} y2={wy + R} stroke={ROSE} strokeWidth={2} />
        <circle cx={wx1} cy={roadY} r={4.2} fill={ROSE} />
        <text x={wx1 + 10} y={wy + 4} fontSize={12} fontWeight={700} fill={ROSE}>
          d
        </text>

        {/* Végső kerék (1 fordulat után) */}
        <circle cx={wx2} cy={wy} r={R} fill="rgba(124,58,237,0.1)" stroke={PURPLE} strokeWidth={2.2} strokeDasharray="5 3" />
        <circle cx={wx2} cy={roadY} r={4.2} fill={ROSE} />

        {/* Megtett út jelölése nyíl nélkül */}
        <line x1={wx1} y1={roadY + 18} x2={wx2} y2={roadY + 18} stroke={EMERALD} strokeWidth={2.4} />
        <line x1={wx1} y1={roadY + 12} x2={wx1} y2={roadY + 24} stroke={EMERALD} strokeWidth={2.2} />
        <line x1={wx2} y1={roadY + 12} x2={wx2} y2={roadY + 24} stroke={EMERALD} strokeWidth={2.2} />
        <text x={(wx1 + wx2) / 2} y={roadY + 34} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
          1 fordulat = K = d · π
        </text>
        <text x={(wx1 + wx2) / 2} y={wy + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
          n fordulat: s = n · K
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={214 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'scaling'
  const c1x = 122;
  const c2x = 326;
  const cy = 114;
  const r1 = 30;
  const r2 = 60;
  const titleText = title ?? 'Ha a sugár 2-szeresére nő: K′ = 2·K, de T′ = 4·T!';
  const footerLines = wrapFooterLines(
    footer ?? 'Általánosan: k-szoros sugárnál a kerület k-szorosára, a terület k²-szeresére változik.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Kis kör (r) */}
      <circle cx={c1x} cy={cy} r={r1} fill="rgba(79,70,229,0.16)" stroke={INDIGO} strokeWidth={2.4} />
      <line x1={c1x} y1={cy} x2={c1x + r1} y2={cy} stroke={ROSE} strokeWidth={2.2} />
      <circle cx={c1x} cy={cy} r={3} fill={SLATE} />
      <text x={c1x + r1 / 2} y={cy - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        r
      </text>
      <text x={c1x} y={182} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        K és T
      </text>

      {/* Nagy kör (2r) */}
      <circle cx={c2x} cy={cy} r={r2} fill="rgba(225,29,72,0.12)" stroke={ROSE} strokeWidth={2.5} />
      <line x1={c2x} y1={cy} x2={c2x + r2} y2={cy} stroke={ROSE} strokeWidth={2.3} />
      <circle cx={c2x} cy={cy} r={3.5} fill={SLATE} />
      <text x={c2x + r2 / 2} y={cy - 7} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        2r
      </text>
      <text x={c2x} y={194} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        K′ = 2·K, T′ = 4·T
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={214 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 9. Négyzet csúcsain átmenő kör: a négyzet átlója = a kör átmérője (d = 2r).
 */
export function SquareInsideCircleFigure({
  rLabel = 'r = 5 cm',
  title,
  footer,
  ariaLabel = 'Négyzet négy csúcsán átmenő kör, amelynek átmérője a négyzet átlója',
  maxWidth = 460,
}: {
  rLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;
  const cx = 230;
  const cy = 116;
  const R = 68;
  const half = R / Math.SQRT2;
  const titleText = title ?? 'Négyzet csúcsain átmenő kör: a négyzet átlója = 2r';
  const footerLines = wrapFooterLines(
    footer ?? 'A négyzet területe az átlójából azonnal kijön: T = d² / 2 = (2r)² / 2 = 2r²!',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <circle cx={cx} cy={cy} r={R} fill="rgba(79,70,229,0.12)" stroke={INDIGO} strokeWidth={2.4} />
      <rect
        x={cx - half}
        y={cy - half}
        width={2 * half}
        height={2 * half}
        fill="#ffffff"
        stroke={PURPLE}
        strokeWidth={2.3}
      />
      {/* Átló = átmérő */}
      <line x1={cx - half} y1={cy + half} x2={cx + half} y2={cy - half} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5 3" />
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <RightAngleMark vx={cx - half} vy={cy + half} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={cx + 22} y={cy - 18} fontSize={12} fontWeight={700} fill={ROSE}>
        {rLabel}
      </text>
      <text x={cx + R + 16} y={cy + 4} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        d = 2r
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}
