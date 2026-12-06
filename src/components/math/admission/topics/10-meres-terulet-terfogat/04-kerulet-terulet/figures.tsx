/** 10.4 Kerület és terület: téglalap, négyzet, összetett alakzatok – egyedi SVG-ábrák (szigorúan nyílmentes). */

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
 * 1. Négyzetrácsos kerület- és területszámítás ábrája.
 * Minden rácsnégyzet >= 26 px, a rácsvonalak <line> elemekkel rajzolva.
 */
export function GridAreaPerimeterFigure({
  variant = 'rect-compare',
  showSolution = true,
  title,
  footer,
  ariaLabel = 'Négyzetrácsos alakzat kerületének és területének szemléltetése',
  maxWidth = 460,
}: {
  variant?: 'rect-compare' | 'l-shape-grid' | 'quiz-grid-l' | 'quiz-grid-u' | 'quiz-grid-step';
  showSolution?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 248;

  if (variant === 'rect-compare') {
    const cell = 28;
    const ox = 46;
    const oy = 54;
    const cols = 5;
    const rows = 3;
    const titleText = title ?? 'Kerület (körbejárás) és terület (egységnégyzetek) a négyzetrácson';
    const footerLines = wrapFooterLines(
      footer ?? 'A kerület a határszakaszok hossza, a terület pedig a belső négyzetek száma.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Terület: kitöltött egységnégyzetek */}
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const x = ox + c * cell;
            const y = oy + r * cell;
            return (
              <polygon
                key={`${r}-${c}`}
                points={`${x},${y} ${x + cell},${y} ${x + cell},${y + cell} ${x},${y + cell}`}
                fill="rgba(79, 70, 229, 0.14)"
                stroke="#cbd5e1"
                strokeWidth={1}
              />
            );
          }),
        )}

        {/* Kerület: vastag piros határvonal */}
        <polygon
          points={`${ox},${oy} ${ox + cols * cell},${oy} ${ox + cols * cell},${oy + rows * cell} ${ox},${oy + rows * cell}`}
          fill="none"
          stroke={ROSE}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <RightAngleMark vx={ox} vy={oy + rows * cell} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        {/* Egységszakasz és egységnégyzet magyarázat jobbra */}
        {showSolution ? (
          <>
            <text x={220} y={76} fontSize={12} fontWeight={700} fill={ROSE}>
              Kerület (piros szegély):
            </text>
            <text x={220} y={96} fontSize={11.5} fill={SLATE}>
              5 + 3 + 5 + 3 = 16 egységszakasz
            </text>

            <text x={220} y={132} fontSize={12} fontWeight={700} fill={INDIGO}>
              Terület (kék négyzetek):
            </text>
            <text x={220} y={152} fontSize={11.5} fill={SLATE}>
              3 sor × 5 négyzet = 15 egységnégyzet
            </text>
          </>
        ) : (
          <>
            <text x={220} y={88} fontSize={12} fontWeight={700} fill={SLATE}>
              1 kis négyzet oldala = 1 cm
            </text>
            <text x={220} y={110} fontSize={11.5} fill={MUTED}>
              Számold meg a belső négyzeteket!
            </text>
          </>
        )}

        {/* Kis jelmagyarázat 28×28-as egységnégyzettel */}
        <polygon
          points="46,164 74,164 74,192 46,192"
          fill="rgba(79, 70, 229, 0.16)"
          stroke={INDIGO}
          strokeWidth={1.6}
        />
        <text x={84} y={182} fontSize={11.5} fill={SLATE}>
          = 1 egységnégyzet (terület)
        </text>
        <line x1={264} y1={178} x2={292} y2={178} stroke={ROSE} strokeWidth={3.2} strokeLinecap="round" />
        <text x={300} y={182} fontSize={11.5} fill={SLATE}>
          = 1 egység (kerület)
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={228 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // Rácsos L, U vagy lépcsős alakzatok (cell = 28 px)
  const cell = 28;
  const cols = 7;
  const rows = 5;
  const ox = 132;
  const oy = 48;

  const filledCells: [number, number][] =
    variant === 'l-shape-grid'
      ? [
          [0, 0], [1, 0],
          [0, 1], [1, 1],
          [0, 2], [1, 2],
          [0, 3], [1, 3], [2, 3], [3, 3], [4, 3],
        ]
      : variant === 'quiz-grid-l'
        ? [
            [0, 0], [1, 0],
            [0, 1], [1, 1],
            [0, 2], [1, 2], [2, 2], [3, 2],
            [0, 3], [1, 3], [2, 3], [3, 3],
          ]
        : variant === 'quiz-grid-u'
          ? [
              [0, 0], [4, 0],
              [0, 1], [4, 1],
              [0, 2], [1, 2], [2, 2], [3, 2], [4, 2],
              [0, 3], [1, 3], [2, 3], [3, 3], [4, 3],
            ]
          : [
              // quiz-grid-step
              [0, 0],
              [0, 1], [1, 1],
              [0, 2], [1, 2], [2, 2],
              [0, 3], [1, 3], [2, 3], [3, 3],
            ];

  const outlinePoints =
    variant === 'l-shape-grid'
      ? [
          [0, 0], [2, 0], [2, 3], [5, 3], [5, 4], [0, 4],
        ]
      : variant === 'quiz-grid-l'
        ? [
            [0, 0], [2, 0], [2, 2], [4, 2], [4, 4], [0, 4],
          ]
        : variant === 'quiz-grid-u'
          ? [
              [0, 0], [1, 0], [1, 2], [4, 2], [4, 0], [5, 0], [5, 4], [0, 4],
            ]
          : [
              [0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [4, 4], [0, 4],
            ];

  const polyStr = outlinePoints.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
  const titleText = title ?? 'Összetett alakzat a négyzetrácson (1 rácsnégyzet = 1 cm oldalú)';
  const footerLines = wrapFooterLines(
    footer ?? 'Számold meg a négyzeteket a területhez, illetve a határszakaszokat a kerülethez!',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Háttér négyzetrács (<line>-okkal) */}
      {Array.from({ length: cols + 1 }).map((_, c) => (
        <line
          key={`v-${c}`}
          x1={ox + c * cell}
          y1={oy}
          x2={ox + c * cell}
          y2={oy + rows * cell}
          stroke="#e2e8f0"
          strokeWidth={1}
        />
      ))}
      {Array.from({ length: rows + 1 }).map((_, r) => (
        <line
          key={`h-${r}`}
          x1={ox}
          y1={oy + r * cell}
          x2={ox + cols * cell}
          y2={oy + r * cell}
          stroke="#e2e8f0"
          strokeWidth={1}
        />
      ))}

      {/* Kitöltött négyzetek */}
      {filledCells.map(([c, r]) => {
        const x = ox + c * cell;
        const y = oy + r * cell;
        return (
          <polygon
            key={`f-${c}-${r}`}
            points={`${x},${y} ${x + cell},${y} ${x + cell},${y + cell} ${x},${y + cell}`}
            fill="rgba(79, 70, 229, 0.2)"
            stroke="rgba(79, 70, 229, 0.45)"
            strokeWidth={1}
          />
        );
      })}

      {/* Alakzat kontúrja */}
      <polygon points={polyStr} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinejoin="round" />
      <RightAngleMark vx={ox} vy={oy + 4 * cell} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      {/* 1 egység jelölés a rácson */}
      <line x1={ox} y1={oy + 4 * cell + 14} x2={ox + cell} y2={oy + 4 * cell + 14} stroke={ROSE} strokeWidth={2.4} />
      <text x={ox + cell / 2} y={oy + 4 * cell + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        1 cm
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={232 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 2. Téglalap és négyzet kerülete, területe, vagy hiányzó oldal jelölése ('?').
 */
export function RectangleSquareBasicFigure({
  mode = 'both',
  widthLabel = 'a = 7 cm',
  heightLabel = 'b = 4 cm',
  squareLabel = 'a = 5 cm',
  areaLabel,
  title,
  footer,
  ariaLabel = 'Téglalap és négyzet oldalai derékszögű sarkokkal',
  maxWidth = 460,
}: {
  mode?: 'both' | 'rect-only' | 'square-only';
  widthLabel?: string;
  heightLabel?: string;
  squareLabel?: string;
  areaLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 228;

  if (mode === 'rect-only') {
    const rx = 120;
    const ry = 54;
    const rw = 220;
    const rh = 114;
    const titleText = title ?? 'Téglalap adatai';
    const footerLines = wrapFooterLines(
      footer ?? 'A téglalap szemközti oldalai egyenlők, minden szöge derékszög.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <rect x={rx} y={ry} width={rw} height={rh} fill="rgba(79,70,229,0.1)" stroke={INDIGO} strokeWidth={2.4} />
        <RightAngleMark vx={rx} vy={ry + rh} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
        <RightAngleMark vx={rx + rw} vy={ry + rh} ux={-1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />

        <text x={rx + rw / 2} y={ry + rh + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {widthLabel}
        </text>
        <text x={rx + rw + 12} y={ry + rh / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>
          {heightLabel}
        </text>
        {areaLabel && (
          <text x={rx + rw / 2} y={ry + rh / 2 + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
            {areaLabel}
          </text>
        )}

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={212 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'square-only') {
    const sx = 165;
    const sy = 50;
    const s = 122;
    const titleText = title ?? 'Négyzet adatai';
    const footerLines = wrapFooterLines(
      footer ?? 'A négyzet mind a négy oldala egyenlő hosszú, minden szöge 90°.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <rect x={sx} y={sy} width={s} height={s} fill="rgba(124,58,237,0.1)" stroke={PURPLE} strokeWidth={2.4} />
        <RightAngleMark vx={sx} vy={sy + s} ux={1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />
        <RightAngleMark vx={sx + s} vy={sy + s} ux={-1} uy={0} wx={0} wy={-1} r={12} color={EMERALD} />

        <text x={sx + s / 2} y={sy + s + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
          {squareLabel}
        </text>
        <text x={sx + s + 12} y={sy + s / 2 + 4} fontSize={13} fontWeight={700} fill={PURPLE}>
          {squareLabel}
        </text>
        {areaLabel && (
          <text x={sx + s / 2} y={sy + s / 2 + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
            {areaLabel}
          </text>
        )}

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={212 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'both'
  const rx = 38;
  const ry = 58;
  const rw = 168;
  const rh = 96;

  const sx = 282;
  const sy = 50;
  const s = 112;
  const titleText = title ?? 'A téglalap és a négyzet kerülete és területe';
  const footerLines = wrapFooterLines(
    footer ?? 'Mindkét síkidom minden csúcsánál derékszög (90°) van.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Téglalap */}
      <rect x={rx} y={ry} width={rw} height={rh} fill="rgba(79,70,229,0.1)" stroke={INDIGO} strokeWidth={2.3} />
      <RightAngleMark vx={rx} vy={ry + rh} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <text x={rx + rw / 2} y={ry + rh + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {widthLabel}
      </text>
      <text x={rx + rw + 8} y={ry + rh / 2 + 4} fontSize={12} fontWeight={700} fill={ROSE}>
        {heightLabel}
      </text>
      <text x={rx + rw / 2} y={ry + rh / 2 - 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        K = 2 · (a + b)
      </text>
      <text x={rx + rw / 2} y={ry + rh / 2 + 14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        T = a · b
      </text>

      {/* Elválasztó */}
      <line x1={254} y1={38} x2={254} y2={192} stroke={BORDER} strokeWidth={1.2} />

      {/* Négyzet */}
      <rect x={sx} y={sy} width={s} height={s} fill="rgba(124,58,237,0.1)" stroke={PURPLE} strokeWidth={2.3} />
      <RightAngleMark vx={sx} vy={sy + s} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <text x={sx + s / 2} y={sy + s + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {squareLabel}
      </text>
      <text x={sx + s + 8} y={sy + s / 2 + 4} fontSize={12} fontWeight={700} fill={PURPLE}>
        a
      </text>
      <text x={sx + s / 2} y={sy + s / 2 - 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        K = 4 · a
      </text>
      <text x={sx + s / 2} y={sy + s / 2 + 14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        T = a · a
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={212 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. L-alakú / összetett síkidom: darabolás vs. kiegészítés, vagy kvízábra méretekkel.
 */
export function CompositeLShapeFigure({
  mode = 'methods',
  topW = '4 cm',
  leftH = '8 cm',
  bottomW = '10 cm',
  rightH = '3 cm',
  title,
  footer,
  ariaLabel = 'L alakú összetett síkidom felbontása darabolással és kiegészítéssel',
  maxWidth = 480,
}: {
  mode?: 'methods' | 'l-quiz' | 'garden-path';
  topW?: string;
  leftH?: string;
  bottomW?: string;
  rightH?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 240;

  if (mode === 'garden-path') {
    const titleText = title ?? 'Téglalap alakú virágágyás körülötte sétánnyal';
    const footerLines = wrapFooterLines(
      footer ?? 'Az ösvény területe = külső téglalap területe − belső téglalap területe.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Külső téglalap (kert + ösvény) */}
        <rect x={115} y={48} width={250} height={138} fill="rgba(217, 119, 6, 0.16)" stroke={AMBER} strokeWidth={2.2} />
        {/* Belső téglalap (füves terület) */}
        <rect x={147} y={76} width={186} height={82} fill="rgba(5, 150, 105, 0.16)" stroke={EMERALD} strokeWidth={2.1} />

        <RightAngleMark vx={115} vy={186} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
        <RightAngleMark vx={147} vy={158} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

        <text x={240} y={121} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
          {topW} × {rightH}
        </text>
        <text x={240} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={AMBER}>
          {bottomW}
        </text>
        <text x={106} y={120} textAnchor="end" fontSize={11.5} fontWeight={700} fill={SLATE}>
          {leftH}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={222 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'l-quiz') {
    // L-alak egyedi méretekkel
    const pts = '135,52 215,52 215,124 345,124 345,180 135,180';
    const titleText = title ?? 'L alakú síkidom méretekkel (minden szög derékszög)';
    const footerLines = wrapFooterLines(
      footer ?? 'Számold ki a hiányzó oldalszakaszokat is a vízszintes és függőleges méretekből!',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        <polygon points={pts} fill="rgba(79,70,229,0.12)" stroke={INDIGO} strokeWidth={2.4} strokeLinejoin="round" />
        <RightAngleMark vx={135} vy={180} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
        <RightAngleMark vx={345} vy={180} ux={-1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={175} y={44} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {topW}
        </text>
        <text x={125} y={120} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {leftH}
        </text>
        <text x={240} y={200} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
          {bottomW}
        </text>
        <text x={355} y={156} fontSize={12.5} fontWeight={700} fill={ROSE}>
          {rightH}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={224 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'methods': Bal oldalon Darabolás, Jobb oldalon Kiegészítés
  const titleText = title ?? 'Összetett alakzat két fő módszere: darabolás és kiegészítés';
  const footerLines = wrapFooterLines(
    footer ?? 'Mindkét módszer pontosan ugyanazt a területet adja — válaszd a kevesebb számolást igénylőt!',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Elválasztó */}
      <line x1={240} y1={36} x2={240} y2={204} stroke={BORDER} strokeWidth={1.2} />

      {/* 1. Darabolás */}
      <text x={124} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        1. Darabolás (T = T₁ + T₂)
      </text>
      <polygon
        points="42,64 102,64 102,126 198,126 198,176 42,176"
        fill="rgba(79,70,229,0.1)"
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <line x1={102} y1={126} x2={102} y2={176} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <RightAngleMark vx={42} vy={176} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={72} y={122} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        T<tspan dy={3} fontSize={9.5}>1</tspan>
      </text>
      <text x={150} y={156} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={9.5}>2</tspan>
      </text>
      <text x={124} y={196} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Két téglalapra vágjuk
      </text>

      {/* 2. Kiegészítés */}
      <text x={358} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        2. Kiegészítés (T = Tnagy − Tkivágott)
      </text>
      {/* Befoglaló nagy téglalap */}
      <rect
        x={276}
        y={64}
        width={156}
        height={112}
        fill="rgba(225,29,72,0.08)"
        stroke={MUTED}
        strokeWidth={1.6}
        strokeDasharray="5 3"
      />
      <polygon
        points="276,64 336,64 336,126 432,126 432,176 276,176"
        fill="rgba(124,58,237,0.12)"
        stroke={PURPLE}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <RightAngleMark vx={276} vy={176} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={384} y={98} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        − kivágott rész
      </text>
      <text x={358} y={196} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Kiegészítjük nagy téglalappá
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
 * 4. Lépcsős alakzat kerülete (kivetítés) vs. U-alakú bemélyedés többletkerülete.
 */
export function StaircasePerimeterFigure({
  mode = 'staircase',
  widthLabel = '12 cm',
  heightLabel = '8 cm',
  indentLabel = '3 cm',
  title,
  footer,
  ariaLabel = 'Lépcsős és U alakú bemélyedésű alakzatok kerületének szemléltetése',
  maxWidth = 480,
}: {
  mode?: 'staircase' | 'u-indent';
  widthLabel?: string;
  heightLabel?: string;
  indentLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 232;

  if (mode === 'u-indent') {
    // Téglalap felül egy U-bemélyedéssel
    const titleText = title ?? 'U alakú bemélyedés: a két függőleges fal növeli a kerületet';
    const footerLines = wrapFooterLines(
      footer ?? 'Az U-alakú bemélyedés alsó éle pótolja a felsőt, de a két piros oldalfal pluszba adódik.',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Befoglaló szaggatott felső szakasz */}
        <line x1={186} y1={56} x2={294} y2={56} stroke={EMERALD} strokeWidth={2} strokeDasharray="5 3" />

        <polygon
          points="106,56 186,56 186,106 294,106 294,56 374,56 374,178 106,178"
          fill="rgba(79,70,229,0.1)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        {/* Extra bemélyedés 2 oldalfala pirossal kiemelve */}
        <line x1={186} y1={56} x2={186} y2={106} stroke={ROSE} strokeWidth={3} />
        <line x1={294} y1={56} x2={294} y2={106} stroke={ROSE} strokeWidth={3} />
        <RightAngleMark vx={106} vy={178} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={240} y={198} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {widthLabel}
        </text>
        <text x={96} y={120} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {heightLabel}
        </text>
        <text x={176} y={86} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
          {indentLabel}
        </text>
        <text x={304} y={86} fontSize={12} fontWeight={700} fill={ROSE}>
          {indentLabel}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={220 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'staircase': Lépcsős alakzat kivetítése a befoglaló téglalapra
  const titleText = title ?? 'Lépcsős alakzat kerülete = a befoglaló téglalap kerülete';
  const footerLines = wrapFooterLines(
    footer ?? 'A piros vízszintes és narancs függőleges lépcsőfokok együtt kiadják a téglalap oldalait.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Külső befoglaló szaggatott jobb és felső élek */}
      <line x1={182} y1={56} x2={362} y2={56} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={362} y1={56} x2={362} y2={146} stroke={AMBER} strokeWidth={2} strokeDasharray="5 3" />

      <polygon
        points="110,56 182,56 182,86 242,86 242,116 302,116 302,146 362,146 362,178 110,178"
        fill="rgba(79,70,229,0.1)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Lépcső vízszintes szakaszai pirossal, függőlegesei narancs színnel */}
      <line x1={182} y1={86} x2={242} y2={86} stroke={ROSE} strokeWidth={2.8} />
      <line x1={242} y1={116} x2={302} y2={116} stroke={ROSE} strokeWidth={2.8} />
      <line x1={302} y1={146} x2={362} y2={146} stroke={ROSE} strokeWidth={2.8} />

      <line x1={182} y1={56} x2={182} y2={86} stroke={AMBER} strokeWidth={2.8} />
      <line x1={242} y1={86} x2={242} y2={116} stroke={AMBER} strokeWidth={2.8} />
      <line x1={302} y1={116} x2={302} y2={146} stroke={AMBER} strokeWidth={2.8} />

      <RightAngleMark vx={110} vy={178} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={236} y={198} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {widthLabel}
      </text>
      <text x={100} y={120} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {heightLabel}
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
 * 5. Egybevágó téglalapokból kirakott alakzat + oldalváltozás (skála) ábrája.
 */
export function PackedRectanglesFigure({
  mode = 'packed-square',
  showSolution = true,
  labelA = '?',
  labelB = '3 cm',
  outerLabel = '12 cm',
  title,
  footer,
  ariaLabel = 'Egybevágó téglalapokból kirakott nagy alakzat vagy oldalváltozás szemléltetése',
  maxWidth = 460,
}: {
  mode?: 'packed-square' | 'packed-4-rect' | 'scaling-double';
  showSolution?: boolean;
  labelA?: string;
  labelB?: string;
  outerLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;

  if (mode === 'scaling-double') {
    // Balra: 1 téglalap (a×b), jobbra: 2a × 2b = 4 egybevágó másolat
    const titleText = title ?? 'Ha mindkét oldalt megduplázzuk, a terület négyszeresére nő';
    const footerLines = wrapFooterLines(
      footer ?? (showSolution ? '2a · 2b = 4 · (a · b), míg a kerület kétszeresére nő (K′ = 2 · K).' : 'Mindkét oldalt kétszeresére növeljük: a → 2a és b → 2b.'),
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Eredeti téglalap */}
        <rect x={56} y={92} width={76} height={46} fill="rgba(79,70,229,0.16)" stroke={INDIGO} strokeWidth={2.2} />
        <RightAngleMark vx={56} vy={138} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
        <text x={94} y={119} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          T
        </text>
        <text x={94} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          a
        </text>
        <text x={46} y={119} textAnchor="end" fontSize={11.5} fontWeight={700} fill={SLATE}>
          b
        </text>

        {/* Duplázott téglalap */}
        <rect x={228} y={66} width={152} height={92} fill="rgba(225,29,72,0.1)" stroke={ROSE} strokeWidth={2.3} />
        {showSolution && (
          <>
            <line x1={304} y1={66} x2={304} y2={158} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
            <line x1={228} y1={112} x2={380} y2={112} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
            <text x={266} y={93} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>T</text>
            <text x={342} y={93} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>T</text>
            <text x={266} y={139} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>T</text>
            <text x={342} y={139} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>T</text>
          </>
        )}
        {!showSolution && (
          <text x={304} y={117} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
            ?
          </text>
        )}
        <RightAngleMark vx={228} vy={158} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={304} y={176} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          2a
        </text>
        <text x={392} y={116} fontSize={12} fontWeight={700} fill={ROSE}>
          2b
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={216 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'packed-4-rect') {
    // 4 egybevágó téglalapból összeállított nagyobb téglalap (1 fekvő felül, 3 álló alul: a = 3b)
    const ox = 158;
    const oy = 54;
    const colW = 48; // rövidebb oldal (b)
    const totalW = colW * 3; // hosszabb oldal (a = 3b = 144)
    const topH = colW; // 48
    const botH = totalW; // 144 (állítva: szélesség = 48, magasság = 144 -> pontosan 3:1 arány)
    const titleText = title ?? '4 egybevágó téglalapból kirakott nagy téglalap';
    const footerLines = wrapFooterLines(
      footer ?? 'Mivel a 4 téglalap egybevágó, a hosszabbik oldaluk éppen 3 rövidebb oldal hosszú.',
      W,
    );
    const H4 = 304 + Math.max(0, footerLines.length - 1) * 14;
    return (
      <svg viewBox={`0 0 ${W} ${H4}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H4} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Felső fekvő (a × b) */}
        <rect x={ox} y={oy} width={totalW} height={topH} fill="rgba(79,70,229,0.12)" stroke={INDIGO} strokeWidth={2.2} />
        {/* Alsó 3 álló (b × a) */}
        <rect x={ox} y={oy + topH} width={colW} height={botH} fill="rgba(124,58,237,0.1)" stroke={INDIGO} strokeWidth={2.2} />
        <rect x={ox + colW} y={oy + topH} width={colW} height={botH} fill="rgba(79,70,229,0.12)" stroke={INDIGO} strokeWidth={2.2} />
        <rect x={ox + 2 * colW} y={oy + topH} width={colW} height={botH} fill="rgba(124,58,237,0.1)" stroke={INDIGO} strokeWidth={2.2} />

        <RightAngleMark vx={ox} vy={oy + topH + botH} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={ox + totalW / 2} y={oy - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          {outerLabel}
        </text>
        <text x={ox - 10} y={oy + topH / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={INDIGO}>
          {labelB}
        </text>
        <text x={ox + colW / 2} y={oy + topH + botH + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
          {labelA}
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={290 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'packed-square': 4 egybevágó téglalapból kirakott négyzet + középső kis négyzet (klasszikus OH)
  const ox = 152;
  const oy = 46;
  const s = 144;
  const t = 44; // rövidebb oldal
  const titleText = title ?? 'Négy egybevágó téglalapból kirakott nagy négyzet';
  const footerLines = wrapFooterLines(
    footer ?? 'A nagy négyzet oldala a téglalap két oldalának összege (a + b).',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* 4 téglalap körbe */}
      <rect x={ox} y={oy} width={s - t} height={t} fill="rgba(79,70,229,0.13)" stroke={INDIGO} strokeWidth={2} />
      <rect x={ox + s - t} y={oy} width={t} height={s - t} fill="rgba(124,58,237,0.12)" stroke={INDIGO} strokeWidth={2} />
      <rect x={ox + t} y={oy + s - t} width={s - t} height={t} fill="rgba(79,70,229,0.13)" stroke={INDIGO} strokeWidth={2} />
      <rect x={ox} y={oy + t} width={t} height={s - t} fill="rgba(124,58,237,0.12)" stroke={INDIGO} strokeWidth={2} />

      {/* Belső üres négyzet */}
      <rect
        x={ox + t}
        y={oy + t}
        width={s - 2 * t}
        height={s - 2 * t}
        fill="rgba(217,119,6,0.14)"
        stroke={AMBER}
        strokeWidth={2}
      />

      <RightAngleMark vx={ox} vy={oy + s} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      <text x={ox + s / 2} y={oy + s + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {outerLabel}
      </text>
      <text x={ox + s / 2} y={oy + s / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={AMBER}>
        {labelA}
      </text>
      <text x={ox - 10} y={oy + t / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {labelB}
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
 * 6. Egyenlő kerületű téglalapok összehasonlítása (K = 24 cm): a négyzet adja a legnagyobb területet.
 */
export function EqualPerimeterRectanglesFigure({
  title,
  footer,
  ariaLabel = 'Három egyenlő kerületű téglalap területének összehasonlítása',
  maxWidth = 480,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const baseH = 228;
  const titleText = title ?? 'Azonos kerület (K = 24 cm) — a négyzet területe a legnagyobb!';
  const footerLines = wrapFooterLines(
    footer ?? 'Minél közelebb vannak egymáshoz a téglalap oldalai, annál nagyobb a területe.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* 1. 10 × 2 téglalap */}
      <rect x={24} y={114} width={120} height={26} fill="rgba(100,116,139,0.14)" stroke={MUTED} strokeWidth={2.1} />
      <RightAngleMark vx={24} vy={140} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
      <text x={84} y={131} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        T = 20 cm²
      </text>
      <text x={84} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        10 cm × 2 cm
      </text>
      <text x={84} y={174} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        K = 24 cm
      </text>

      {/* 2. 8 × 4 téglalap */}
      <rect x={176} y={88} width={104} height={52} fill="rgba(79,70,229,0.14)" stroke={INDIGO} strokeWidth={2.2} />
      <RightAngleMark vx={176} vy={140} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <text x={228} y={118} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        T = 32 cm²
      </text>
      <text x={228} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        8 cm × 4 cm
      </text>
      <text x={228} y={174} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        K = 24 cm
      </text>

      {/* 3. 6 × 6 négyzet (maximum) */}
      <rect x={324} y={62} width={78} height={78} fill="rgba(5,150,105,0.18)" stroke={EMERALD} strokeWidth={2.5} />
      <RightAngleMark vx={324} vy={140} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      <text x={363} y={105} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        T = 36 cm²
      </text>
      <text x={363} y={54} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        Legnagyobb!
      </text>
      <text x={363} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        6 cm × 6 cm
      </text>
      <text x={363} y={174} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        K = 24 cm
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={208 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 7. Arányos oldalú téglalap (pl. a = 3b): 3 egybevágó négyzetre bontva.
 */
export function ProportionalSidesRectFigure({
  ratio = 3,
  unitLabel = 'x',
  title,
  footer,
  ariaLabel = 'Arányos oldalú téglalap felbontása egybevágó négyzetekre',
  maxWidth = 460,
}: {
  ratio?: 2 | 3;
  unitLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 224;
  const s = 84;
  const totalW = ratio * s;
  const ox = (W - totalW) / 2;
  const oy = 62;
  const titleText =
    title ?? (ratio === 3 ? 'Arányos oldalak (a = 3b): 3 egyforma négyzet egymás mellett' : 'Arányos oldalak (a = 2b): 2 egyforma négyzet');
  const footerLines = wrapFooterLines(
    footer ??
      (ratio === 3
        ? 'A kerület 8 egység (K = 8x), a terület pedig 3 egybevágó négyzet területe (T = 3x²).'
        : 'A kerület 6 egység (K = 6x), a terület pedig 2 egybevágó négyzet területe (T = 2x²).'),
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <rect x={ox} y={oy} width={totalW} height={s} fill="rgba(79,70,229,0.1)" stroke={INDIGO} strokeWidth={2.4} />
      {Array.from({ length: ratio - 1 }).map((_, idx) => (
        <line
          key={idx}
          x1={ox + (idx + 1) * s}
          y1={oy}
          x2={ox + (idx + 1) * s}
          y2={oy + s}
          stroke={PURPLE}
          strokeWidth={1.9}
          strokeDasharray="5 3"
        />
      ))}
      <RightAngleMark vx={ox} vy={oy + s} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

      {Array.from({ length: ratio }).map((_, idx) => (
        <g key={`lbl-${idx}`}>
          <text x={ox + idx * s + s / 2} y={oy + s / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
            {unitLabel}²
          </text>
          <text x={ox + idx * s + s / 2} y={oy - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
            {unitLabel}
          </text>
        </g>
      ))}
      <text x={ox - 12} y={oy + s / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {unitLabel}
      </text>
      <text x={ox + totalW / 2} y={oy + s + 19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {ratio}{unitLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={206 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 8. Összetett T- és U-alakzat darabolása vagy kiegészítése.
 */
export function CompositeTUShapeFigure({
  mode = 't-shape',
  title,
  footer,
  ariaLabel = 'T vagy U alakú összetett derékszögű sokszög felbontása',
  maxWidth = 460,
}: {
  mode?: 't-shape' | 'u-shape';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;

  if (mode === 'u-shape') {
    const titleText = title ?? 'U alakú síkidom területe kiegészítéssel (nagy téglalap − belső öböl)';
    const footerLines = wrapFooterLines(
      footer ?? 'A 12 × 8-as befoglaló téglalapból kivonjuk a középső 6 × 5-ös kivágást: T = 96 − 30 = 66 cm².',
      W,
    );
    const H = baseH + Math.max(0, footerLines.length - 1) * 14;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
          {titleText}
        </text>

        {/* Kivágott belső öböl */}
        <rect
          x={182}
          y={54}
          width={96}
          height={74}
          fill="rgba(225,29,72,0.08)"
          stroke={ROSE}
          strokeWidth={1.8}
          strokeDasharray="5 3"
        />
        {/* U-alak */}
        <polygon
          points="126,54 182,54 182,128 278,128 278,54 334,54 334,174 126,174"
          fill="rgba(79,70,229,0.13)"
          stroke={INDIGO}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <RightAngleMark vx={126} vy={174} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />

        <text x={230} y={194} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          12 cm
        </text>
        <text x={116} y={118} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          8 cm
        </text>
        <text x={230} y={96} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
          6 cm × 5 cm
        </text>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={218 + i * 14} fontSize={10.8} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 't-shape'
  const titleText = title ?? 'T alakú sokszög darabolása két téglalapra (T = T₁ + T₂)';
  const footerLines = wrapFooterLines(
    footer ?? 'Vízszintes vágással két téglalapra osztjuk: T₁ = 12 · 3 = 36 cm², T₂ = 4 · 6 = 24 cm² → T = 60 cm².',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      <polygon
        points="116,56 344,56 344,98 264,98 264,176 196,176 196,98 116,98"
        fill="rgba(79,70,229,0.12)"
        stroke={INDIGO}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <line x1={196} y1={98} x2={264} y2={98} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5 3" />
      <RightAngleMark vx={116} vy={98} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      <RightAngleMark vx={196} vy={176} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={230} y={48} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        12 cm
      </text>
      <text x={354} y={81} fontSize={12} fontWeight={700} fill={INDIGO}>
        3 cm
      </text>
      <text x={230} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        T<tspan dy={3} fontSize={9.5}>1</tspan>
      </text>
      <text x={230} y={142} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={9.5}>2</tspan>
      </text>
      <text x={274} y={142} fontSize={12} fontWeight={700} fill={ROSE}>
        6 cm
      </text>
      <text x={230} y={194} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        4 cm
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={218 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 9. Burkolólapozás szemléltetése: mértékegység-egyeztetés és darabszám soronként.
 */
export function TilingAndFencingFigure({
  title,
  footer,
  ariaLabel = 'Padló burkolása négyzet alakú járólapokkal',
  maxWidth = 460,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const baseH = 236;
  const ox = 86;
  const oy = 56;
  const cell = 34;
  const cols = 8; // 400 cm / 50 cm = 8 lap
  const rows = 3; // 150 cm / 50 cm = 3 lap
  const titleText = title ?? 'Burkolás: válts azonos egységbe, majd oszd el az oldalakat!';
  const footerLines = wrapFooterLines(
    footer ?? '4 m × 1,5 m = 400 cm × 150 cm. 50 cm-es lapokból 8 × 3 = 24 darab fér el maradék nélkül.',
    W,
  );
  const H = baseH + Math.max(0, footerLines.length - 1) * 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={getTitleFontSize(titleText, W)} fontWeight={700} fill={SLATE}>
        {titleText}
      </text>

      {/* Rácsozott padló */}
      <rect x={ox} y={oy} width={cols * cell} height={rows * cell} fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={2.3} />
      {Array.from({ length: cols - 1 }).map((_, c) => (
        <line
          key={`vc-${c}`}
          x1={ox + (c + 1) * cell}
          y1={oy}
          x2={ox + (c + 1) * cell}
          y2={oy + rows * cell}
          stroke="#cbd5e1"
          strokeWidth={1.2}
        />
      ))}
      {Array.from({ length: rows - 1 }).map((_, r) => (
        <line
          key={`hr-${r}`}
          x1={ox}
          y1={oy + (r + 1) * cell}
          x2={ox + cols * cell}
          y2={oy + (r + 1) * cell}
          stroke="#cbd5e1"
          strokeWidth={1.2}
        />
      ))}

      {/* Egy kiemelt 50 × 50 cm-es járólap */}
      <polygon
        points={`${ox},${oy} ${ox + cell},${oy} ${ox + cell},${oy + cell} ${ox},${oy + cell}`}
        fill="rgba(217,119,6,0.28)"
        stroke={AMBER}
        strokeWidth={2.1}
      />
      <RightAngleMark vx={ox} vy={oy + rows * cell} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={ox + (cols * cell) / 2} y={oy - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        4 m = 400 cm (8 lap)
      </text>
      <text x={ox - 10} y={oy + (rows * cell) / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        150 cm
      </text>
      <text x={ox + (cols * cell) / 2} y={oy + rows * cell + 20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={AMBER}>
        1 lap = 50 cm × 50 cm (összesen 8 · 3 = 24 lap)
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={218 + i * 14} fontSize={10.8} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}
