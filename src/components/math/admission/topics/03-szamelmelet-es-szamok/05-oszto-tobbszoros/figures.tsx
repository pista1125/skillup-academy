/** 3.5 Osztó és többszörös – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const SOFT_EMERALD = '#d1fae5';

// ─────────────────────────────────────────────────────────────
// 1. Osztópárok ívekkel (növekvő sorban, párba kötve)
// ─────────────────────────────────────────────────────────────

/**
 * Egy szám osztóit növekvő sorrendben jeleníti meg, a külső–belső osztópárokat ívekkel összekötve.
 * Négyzetszám (páratlan darabszámú osztó) esetén a középső elem önmagával párosul.
 * Kvízhez: a `divisors` tömbben `'?'` használható hiányzó elemként, `hideProduct` elrejti a szorzatot.
 */
export function DivisorPairsArc({
  numberLabel,
  divisors,
  hideProduct = false,
  footer,
  maxWidth = 440,
}: {
  numberLabel: string;
  divisors: (number | string)[];
  hideProduct?: boolean;
  footer?: string;
  maxWidth?: number;
}) {
  const n = divisors.length;
  const bw = n > 7 ? 38 : 44;
  const gap = n > 7 ? 7 : 10;
  const padX = 18;
  const W = padX * 2 + n * bw + Math.max(0, n - 1) * gap;
  const pairs = Math.floor(n / 2);
  const isSquare = n % 2 === 1;
  const midIdx = isSquare ? Math.floor(n / 2) : -1;

  const topPad = 24;
  const arcStep = 14;
  const arcBaseY = topPad + Math.max(1, pairs) * arcStep + 8;
  const boxY = arcBaseY + 6;
  const boxH = 34;
  const footText =
    footer ??
    (hideProduct
      ? 'Szimmetrikus osztópárok növekvő sorrendben'
      : `Minden összekötött pár szorzata: ${numberLabel}`);
  const H = boxY + boxH + 34;

  const pairColors = [INDIGO, PURPLE, EMERALD, ROSE, '#0284c7'];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Osztópárok: ${numberLabel}`} style={{ maxWidth }}>
      <text x={W / 2} y={16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {hideProduct ? 'Osztópárok növekvő sorrendben' : `A(z) ${numberLabel} osztói párba állítva`}
      </text>

      {Array.from({ length: pairs }, (_, i) => {
        const j = n - 1 - i;
        const x1 = padX + i * (bw + gap) + bw / 2;
        const x2 = padX + j * (bw + gap) + bw / 2;
        const level = pairs - i;
        const ctrlY = arcBaseY - level * (arcStep * 1.75);
        const color = pairColors[i % pairColors.length];
        return (
          <path
            key={`arc-${i}`}
            d={`M ${x1} ${arcBaseY} Q ${(x1 + x2) / 2} ${ctrlY} ${x2} ${arcBaseY}`}
            fill="none"
            stroke={color}
            strokeWidth={1.8}
          />
        );
      })}

      {divisors.map((d, i) => {
        const x = padX + i * (bw + gap);
        const pairIdx = i < pairs ? i : n - 1 - i;
        const isMid = i === midIdx;
        const isMasked = d === '?';
        const color = isMasked ? ROSE : isMid ? EMERALD : pairColors[pairIdx % pairColors.length];
        const bg = isMasked ? SOFT_ROSE : isMid ? SOFT_EMERALD : pairIdx % 2 === 0 ? SOFT_INDIGO : LILAC;
        return (
          <g key={`div-${i}`}>
            <rect x={x} y={boxY} width={bw} height={boxH} rx={7} fill={bg} stroke={color} strokeWidth={1.8} />
            <text x={x + bw / 2} y={boxY + 23} textAnchor="middle" fontSize={16} fontWeight={700} fill={isMasked ? '#9f1239' : SLATE}>
              {String(d)}
            </text>
            {isMid && (
              <text x={x + bw / 2} y={arcBaseY - 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={EMERALD}>
                {isMasked ? '?' : `${d}·${d}`}
              </text>
            )}
          </g>
        );
      })}

      <text x={W / 2} y={boxY + boxH + 22} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        {footText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Téglalap-modellek (osztópárok kirakása négyzetekből)
// ─────────────────────────────────────────────────────────────

/**
 * Megmutatja, hányféleképpen rakható ki `total` darab egységnégyzetből téglalap.
 * `hideLabels`: kvízben a pontos méretfeliratok helyett `? × ?` vagy csak a rács jelenik meg.
 */
export function RectangleFactorModels({
  total,
  rects,
  hideLabels = false,
  maxWidth = 440,
}: {
  total: number | string;
  rects: { rows: number; cols: number; label?: string }[];
  hideLabels?: boolean;
  maxWidth?: number;
}) {
  const W = 430;
  const gap = 22;
  const totalCols = rects.reduce((s, r) => s + r.cols, 0);
  const maxRows = Math.max(...rects.map((r) => r.rows));
  const u = Math.max(10, Math.min(20, Math.floor((W - 36 - (rects.length - 1) * gap) / totalCols), Math.floor(84 / maxRows)));

  const groupW = rects.reduce((s, r) => s + r.cols * u, 0) + (rects.length - 1) * gap;
  let curX = (W - groupW) / 2;
  const baseY = 114;
  const H = 148;

  const tones = [
    { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
    { fill: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Téglalap-modellek ${total} négyzetből`} style={{ maxWidth }}>
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {hideLabels ? 'Négyzetekből kirakott téglalapok' : `${total} négyzetből kirakható téglalapok`}
      </text>

      {rects.map((r, idx) => {
        const rw = r.cols * u;
        const rh = r.rows * u;
        const x = curX;
        const y = baseY - rh;
        curX += rw + gap;
        const t = tones[idx % tones.length];
        const label = r.label ?? (hideLabels ? '? × ?' : `${r.rows} × ${r.cols}`);

        return (
          <g key={`rect-${idx}`}>
            <rect x={x} y={y} width={rw} height={rh} rx={3} fill={t.fill} stroke={t.stroke} strokeWidth={1.8} />
            {Array.from({ length: r.cols - 1 }, (_, c) => (
              <line
                key={`vc-${c}`}
                x1={x + (c + 1) * u}
                x2={x + (c + 1) * u}
                y1={y}
                y2={y + rh}
                stroke={t.stroke}
                strokeWidth={0.8}
                strokeOpacity={0.55}
              />
            ))}
            {Array.from({ length: r.rows - 1 }, (_, row) => (
              <line
                key={`hr-${row}`}
                x1={x}
                x2={x + rw}
                y1={y + (row + 1) * u}
                y2={y + (row + 1) * u}
                stroke={t.stroke}
                strokeWidth={0.8}
                strokeOpacity={0.55}
              />
            ))}
            <text x={x + rw / 2} y={baseY + 20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={t.text}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Többszörösök ugrásai számegyenesen (közös többszörösök)
// ─────────────────────────────────────────────────────────────

/**
 * Számegyenesen szemlélteti `stepA` (és opcionálisan `stepB`) többszöröseit ugrásívekkel.
 * A közös többszörösök zölddel kiemelhetők; `hideCommon` és `hiddenValue` kvízhez elrejti a megoldást.
 */
export function MultipleJumpLine({
  max,
  stepA,
  stepB,
  labelA,
  labelB,
  hideCommon = false,
  hiddenValue,
  maxWidth = 440,
}: {
  max: number;
  stepA: number;
  stepB?: number;
  labelA?: string;
  labelB?: string;
  hideCommon?: boolean;
  hiddenValue?: number;
  maxWidth?: number;
}) {
  const W = 440;
  const pad = 28;
  const lineW = W - 2 * pad;
  const y = stepB ? 86 : 74;
  const H = stepB ? 162 : 114;
  const x = (v: number) => pad + (v / max) * lineW;

  const jumpsA: number[] = [];
  for (let v = 0; v + stepA <= max; v += stepA) jumpsA.push(v);

  const jumpsB: number[] = [];
  if (stepB) {
    for (let v = 0; v + stepB <= max; v += stepB) jumpsB.push(v);
  }

  const labelTicks = new Set<number>([0, max]);
  for (let v = stepA; v <= max; v += stepA) labelTicks.add(v);
  if (stepB) {
    for (let v = stepB; v <= max; v += stepB) labelTicks.add(v);
  }

  // Ritkítsuk a túl sűrű feliratokat (ha két szomszédos felirat < 20 px)
  const sortedTicks = Array.from(labelTicks).sort((a, b) => a - b);
  const visibleTicks: number[] = [];
  let lastX = -999;
  for (const v of sortedTicks) {
    const isCommon = Boolean(stepB && v > 0 && v % stepA === 0 && v % stepB === 0);
    const px = x(v);
    if (v === 0 || v === max || v === hiddenValue || isCommon || px - lastX >= 20) {
      visibleTicks.push(v);
      lastX = px;
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Többszörösök a számegyenesen" style={{ maxWidth }}>
      <text x={pad} y={18} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {labelA ?? `${stepA} többszörösei (+${stepA})`}
      </text>
      {stepB && (
        <text x={W - pad} y={18} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          {labelB ?? `${stepB} többszörösei (+${stepB})`}
        </text>
      )}

      {/* Felső ívek: stepA */}
      {jumpsA.map((v) => {
        const x1 = x(v);
        const x2 = x(v + stepA);
        return (
          <path
            key={`ja-${v}`}
            d={`M ${x1} ${y - 4} Q ${(x1 + x2) / 2} ${y - 36} ${x2} ${y - 4}`}
            fill="none"
            stroke={INDIGO}
            strokeWidth={1.8}
          />
        );
      })}

      {/* Alsó ívek: stepB */}
      {jumpsB.map((v) => {
        const x1 = x(v);
        const x2 = x(v + stepB!);
        return (
          <path
            key={`jb-${v}`}
            d={`M ${x1} ${y + 4} Q ${(x1 + x2) / 2} ${y + 38} ${x2} ${y + 4}`}
            fill="none"
            stroke={PURPLE}
            strokeWidth={1.8}
          />
        );
      })}

      {/* Fő tengely */}
      <line x1={pad - 10} x2={W - pad + 12} y1={y} y2={y} stroke={SLATE} strokeWidth={2} />
      <path d={`M ${W - pad + 18} ${y} l -8 -4.5 l 0 9 z`} fill={SLATE} />

      {/* Beosztások */}
      {Array.from({ length: max + 1 }, (_, v) => {
        const tx = x(v);
        const onA = v % stepA === 0;
        const onB = Boolean(stepB && v % stepB === 0);
        const isCommon = Boolean(stepB && v > 0 && onA && onB);
        return (
          <g key={`tk-${v}`}>
            <line
              x1={tx}
              x2={tx}
              y1={y - (onA || onB ? 6 : 3)}
              y2={y + (onA || onB ? 6 : 3)}
              stroke={SLATE}
              strokeWidth={onA || onB ? 1.6 : 0.9}
            />
            {isCommon && !hideCommon && <circle cx={tx} cy={y} r={5.5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />}
          </g>
        );
      })}

      {/* Számfeliratok */}
      {visibleTicks.map((v) => {
        const tx = x(v);
        const isCommon = Boolean(stepB && v > 0 && v % stepA === 0 && v % stepB === 0);
        const isHidden = v === hiddenValue;
        const labelY = stepB ? y + 38 : y + 22;
        return (
          <g key={`lbl-${v}`}>
            {isCommon && !hideCommon && (
              <rect x={tx - 13} y={labelY - 12} width={26} height={17} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.2} />
            )}
            <text
              x={tx}
              y={labelY}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={isHidden || (isCommon && !hideCommon) ? 700 : 500}
              fill={isHidden ? ROSE : isCommon && !hideCommon ? '#065f46' : SLATE}
            >
              {isHidden ? '?' : v}
            </text>
          </g>
        );
      })}

      {stepB && !hideCommon && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
          Zölddel jelölve a közös többszörösök
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Maradékos osztás szalagábra: D = q · d + r
// ─────────────────────────────────────────────────────────────

/**
 * Szalagdiagram a maradékos osztáshoz (`D = q · d + r`, ahol `0 <= r < d`).
 * Kvízben bármelyik érték lehet `'?'`.
 */
export function DivisionWithRemainderBar({
  dividend,
  divisor,
  quotient,
  remainder,
  caption,
  maxWidth = 420,
}: {
  dividend: number | string;
  divisor: number | string;
  quotient: number;
  remainder: number | string;
  caption?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const pad = 20;
  const barW = W - 2 * pad;
  const hasRem = remainder !== 0;

  // Ha quotient > 6, rövidített blokkokat rajzolunk: [d] [d] [...] [d] + [r]
  const compacted = quotient > 5;
  const fullBlocks = compacted ? 3 : quotient;
  const remWeight = hasRem ? 0.6 : 0;
  const ellipsisWeight = compacted ? 0.75 : 0;
  const totalWeight = fullBlocks + ellipsisWeight + remWeight;
  const unitW = barW / totalWeight;

  const topY = 38;
  const barH = 38;
  const H = caption ? 118 : 96;

  const blocks: { kind: 'full' | 'dots' | 'rem'; x: number; w: number }[] = [];
  let cx = pad;
  if (compacted) {
    blocks.push({ kind: 'full', x: cx, w: unitW });
    cx += unitW;
    blocks.push({ kind: 'full', x: cx, w: unitW });
    cx += unitW;
    blocks.push({ kind: 'dots', x: cx, w: unitW * ellipsisWeight });
    cx += unitW * ellipsisWeight;
    blocks.push({ kind: 'full', x: cx, w: unitW });
    cx += unitW;
  } else {
    for (let i = 0; i < fullBlocks; i++) {
      blocks.push({ kind: 'full', x: cx, w: unitW });
      cx += unitW;
    }
  }
  if (hasRem) {
    blocks.push({ kind: 'rem', x: cx, w: unitW * remWeight });
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Maradékos osztás szalagábra" style={{ maxWidth }}>
      {/* Felső összefogó sáv: Osztandó */}
      <path d={`M ${pad} ${topY - 6} L ${pad} ${topY - 12} L ${W - pad} ${topY - 12} L ${W - pad} ${topY - 6}`} fill="none" stroke={PURPLE} strokeWidth={1.6} />
      <text x={W / 2} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        {`Osztandó: ${dividend}`}
      </text>

      {blocks.map((b, i) => {
        if (b.kind === 'dots') {
          return (
            <g key={`blk-${i}`}>
              <rect x={b.x + 2} y={topY} width={b.w - 4} height={barH} rx={6} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={b.x + b.w / 2} y={topY + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={MUTED}>
                {`… (${quotient}×)`}
              </text>
            </g>
          );
        }
        if (b.kind === 'rem') {
          return (
            <g key={`blk-${i}`}>
              <rect x={b.x + 2} y={topY} width={b.w - 4} height={barH} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.8} />
              <text x={b.x + b.w / 2} y={topY + 16} textAnchor="middle" fontSize={10} fontWeight={700} fill="#9f1239">
                maradék
              </text>
              <text x={b.x + b.w / 2} y={topY + 31} textAnchor="middle" fontSize={14} fontWeight={700} fill="#9f1239">
                {String(remainder)}
              </text>
            </g>
          );
        }
        return (
          <g key={`blk-${i}`}>
            <rect x={b.x + 2} y={topY} width={b.w - 4} height={barH} rx={6} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
            <text x={b.x + b.w / 2} y={topY + 24} textAnchor="middle" fontSize={15} fontWeight={700} fill="#312e81">
              {String(divisor)}
            </text>
          </g>
        );
      })}

      {caption && (
        <text x={W / 2} y={topY + barH + 24} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Periodikus maradék-kerék (hét napjai / ismétlődő ciklusok)
// ─────────────────────────────────────────────────────────────

/**
 * Kördiagram periodikus ciklusokhoz (pl. 7 napos hét, ismétlődő sorozat).
 * `targetIndex` csak akkor adandó meg, ha az ábra megmutathatja a célállapotot (kvízben hagyd el!).
 */
export function RemainderCycleWheel({
  labels,
  startIndex = 0,
  targetIndex,
  centerTitle,
  centerSub,
  maxWidth = 340,
}: {
  labels: string[];
  startIndex?: number;
  targetIndex?: number;
  centerTitle: string;
  centerSub?: string;
  maxWidth?: number;
}) {
  const W = Math.max(320, centerSub ? Math.ceil(centerSub.length * 6.5 + 28) : 0);
  const R = 74;
  const cy = 105;
  const cx = W / 2;
  const H = centerSub ? 236 : 210;
  const n = labels.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={centerTitle} style={{ maxWidth }}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 4" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {centerTitle}
      </text>

      {labels.map((lbl, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const nx = cx + R * Math.cos(angle);
        const ny = cy + R * Math.sin(angle);
        const isStart = i === startIndex;
        const isTarget = i === targetIndex;
        const fill = isTarget ? SOFT_EMERALD : isStart ? SOFT_INDIGO : '#fff';
        const stroke = isTarget ? EMERALD : isStart ? INDIGO : '#94a3b8';
        const textFill = isTarget ? '#065f46' : isStart ? '#312e81' : SLATE;
        return (
          <g key={`node-${i}`}>
            <circle cx={nx} cy={ny} r={17} fill={fill} stroke={stroke} strokeWidth={isStart || isTarget ? 2.2 : 1.4} />
            <text x={nx} y={ny + 4.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={textFill}>
              {lbl}
            </text>
          </g>
        );
      })}

      {centerSub && (
        <text x={cx} y={222} textAnchor="middle" fontSize={12} fontWeight={600} fill={PURPLE}>
          {centerSub}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Négyzetszámok és osztók száma táblázat
// ─────────────────────────────────────────────────────────────

export interface SquareDivisorRow {
  n: number;
  divisors: string;
  count: number;
  note?: string;
}

const DEFAULT_SQUARE_ROWS: SquareDivisorRow[] = [
  { n: 1, divisors: '1', count: 1, note: '1 = 1·1 (csak 1 osztó)' },
  { n: 4, divisors: '1, 2, 4', count: 3, note: '2² (prím négyzete)' },
  { n: 6, divisors: '1, 2, 3, 6', count: 4, note: 'nem négyzetszám' },
  { n: 9, divisors: '1, 3, 9', count: 3, note: '3² (prím négyzete)' },
  { n: 12, divisors: '1, 2, 3, 4, 6, 12', count: 6, note: 'nem négyzetszám' },
  { n: 16, divisors: '1, 2, 4, 8, 16', count: 5, note: '4² (négyzetszám)' },
  { n: 25, divisors: '1, 5, 25', count: 3, note: '5² (prím négyzete)' },
];

/**
 * Összehasonlító táblázat kis számok osztóiról és az osztók darabszámáról.
 * Kiemeli, hogy a négyzetszámoknak (1, 4, 9, 16, 25) páratlan számú osztójuk van.
 */
export function SquareDivisorTable({
  rows = DEFAULT_SQUARE_ROWS,
  title = 'Osztók száma: négyzetszámok vs. nem négyzetszámok',
  hideCounts = false,
  maxWidth = 450,
}: {
  rows?: SquareDivisorRow[];
  title?: string;
  hideCounts?: boolean;
  maxWidth?: number;
}) {
  const W = 450;
  const padX = 12;
  const topY = 28;
  const hdrH = 26;
  const rowH = 28;
  const H = topY + hdrH + rows.length * rowH + 28;

  const col1 = padX;
  const w1 = 44;
  const col2 = col1 + w1;
  const w2 = 166;
  const col3 = col2 + w2;
  const w3 = 72;
  const col4 = col3 + w3;
  const w4 = W - padX - col4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Fejléc */}
      <rect x={padX} y={topY} width={W - 2 * padX} height={hdrH} rx={5} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={col1 + w1 / 2} y={topY + 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Szám
      </text>
      <text x={col2 + 8} y={topY + 17} fontSize={11} fontWeight={700} fill={SLATE}>
        Pozitív osztók
      </text>
      <text x={col3 + w3 / 2} y={topY + 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Osztószám
      </text>
      <text x={col4 + 8} y={topY + 17} fontSize={11} fontWeight={700} fill={SLATE}>
        Megjegyzés
      </text>

      {rows.map((r, i) => {
        const y = topY + hdrH + i * rowH;
        const isOdd = r.count % 2 === 1;
        const rowBg = isOdd ? SOFT_EMERALD : i % 2 === 0 ? '#ffffff' : '#f8fafc';
        const stroke = isOdd ? EMERALD : '#e2e8f0';
        const badgeBg = isOdd ? '#a7f3d0' : SOFT_INDIGO;
        const badgeText = isOdd ? '#065f46' : '#312e81';
        return (
          <g key={`sq-${r.n}-${i}`}>
            <rect x={padX} y={y + 2} width={W - 2 * padX} height={rowH - 3} rx={5} fill={rowBg} stroke={stroke} strokeWidth={isOdd ? 1.4 : 1} />
            <text x={col1 + w1 / 2} y={y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={isOdd ? '#065f46' : SLATE}>
              {r.n}
            </text>
            <text x={col2 + 8} y={y + 19} fontSize={11.5} fontWeight={500} fill={SLATE}>
              {r.divisors}
            </text>
            <rect x={col3 + 11} y={y + 5} width={w3 - 22} height={rowH - 9} rx={5} fill={badgeBg} />
            <text x={col3 + w3 / 2} y={y + 19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={badgeText}>
              {hideCounts ? '?' : `${r.count} db`}
            </text>
            <text x={col4 + 8} y={y + 18.5} fontSize={10.5} fontWeight={isOdd ? 600 : 400} fill={isOdd ? '#065f46' : MUTED}>
              {r.note ?? (isOdd ? 'páratlan → négyzetszám' : 'páros')}
            </text>
          </g>
        );
      })}

      <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={EMERALD}>
        Zölddel jelölve a négyzetszámok — ezeknek van páratlan számú osztójuk
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Közös maradék vs. közös hiány (számegyeneses összehasonlítás)
// ─────────────────────────────────────────────────────────────

/**
 * Nyílmentes számegyenesen hasonlítja össze a közös maradék (`k·L + r`) és a közös hiány (`k·L - h`) esetét.
 */
export function CommonRemainderDiagram({
  lcm = 24,
  sameRemainder = 3,
  sameDeficit = 2,
  maxWidth = 450,
}: {
  lcm?: number;
  sameRemainder?: number;
  sameDeficit?: number;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 186;
  const x0 = 34;
  const segW = 174;
  const jumpDx = 42;
  const xs = [x0, x0 + segW, x0 + 2 * segW];
  const lineStart = x0 - 16;
  const lineEnd = x0 + 2 * segW + jumpDx + 22;

  const y1 = 64;
  const y2 = 144;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Azonos maradék és azonos hiány összehasonlítása" style={{ maxWidth }}>
      {/* 1. sor: Azonos maradék (L + r) */}
      <text x={lineStart} y={20} fontSize={12} fontWeight={700} fill={INDIGO}>
        {`1. Azonos maradék (+${sameRemainder}): N = k · ${lcm} + ${sameRemainder}`}
      </text>
      <line x1={lineStart} x2={lineEnd} y1={y1} y2={y1} stroke={SLATE} strokeWidth={1.8} />
      {xs.map((xm, idx) => {
        const m = idx * lcm;
        const xr = xm + jumpDx;
        return (
          <g key={`rem-${idx}`}>
            <line x1={xm} x2={xm} y1={y1 - 7} y2={y1 + 7} stroke={SLATE} strokeWidth={1.8} />
            <text x={xm} y={y1 + 23} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {m}
            </text>
            {idx > 0 && (
              <g>
                <path
                  d={`M ${xm} ${y1 - 6} Q ${(xm + xr) / 2} ${y1 - 30} ${xr} ${y1 - 6}`}
                  fill="none"
                  stroke={INDIGO}
                  strokeWidth={1.8}
                />
                <text x={(xm + xr) / 2} y={y1 - 24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
                  {`+${sameRemainder}`}
                </text>
                <circle cx={xr} cy={y1} r={5} fill={INDIGO} stroke="#fff" strokeWidth={1.5} />
                <rect x={xr - 14} y={y1 + 11} width={28} height={17} rx={5} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.1} />
                <text x={xr} y={y1 + 23} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#312e81">
                  {m + sameRemainder}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* 2. sor: Azonos hiány (L - h) */}
      <text x={lineStart} y={102} fontSize={12} fontWeight={700} fill={ROSE}>
        {`2. Azonos hiány (−${sameDeficit}): N = k · ${lcm} − ${sameDeficit}`}
      </text>
      <line x1={lineStart} x2={lineEnd} y1={y2} y2={y2} stroke={SLATE} strokeWidth={1.8} />
      {xs.map((xm, idx) => {
        const m = idx * lcm;
        const xh = xm - jumpDx;
        return (
          <g key={`def-${idx}`}>
            <line x1={xm} x2={xm} y1={y2 - 7} y2={y2 + 7} stroke={SLATE} strokeWidth={1.8} />
            <text x={xm} y={y2 + 23} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {m}
            </text>
            {idx > 0 && (
              <g>
                <path
                  d={`M ${xm} ${y2 - 6} Q ${(xm + xh) / 2} ${y2 - 30} ${xh} ${y2 - 6}`}
                  fill="none"
                  stroke={ROSE}
                  strokeWidth={1.8}
                />
                <text x={(xm + xh) / 2} y={y2 - 24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
                  {`−${sameDeficit}`}
                </text>
                <circle cx={xh} cy={y2} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
                <rect x={xh - 14} y={y2 + 11} width={28} height={17} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.1} />
                <text x={xh} y={y2 + 23} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
                  {m - sameDeficit}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
