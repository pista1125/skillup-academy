import { useId } from 'react';

/** 4.6 Szöveges feladatok következtetéssel – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';

// ─────────────────────────────────────────────────────────────
// 1. Életkoros idővonal: állandó korkülönbség most és +k év múlva
// ─────────────────────────────────────────────────────────────

export function AgeTimelineShift({
  olderName,
  youngerName,
  nowOlder,
  nowYounger,
  shiftLabel,
  thenOlder,
  thenYounger,
  diffLabel,
  footer,
  maxWidth = 450,
}: {
  olderName: string;
  youngerName: string;
  nowOlder: string;
  nowYounger: string;
  shiftLabel: string;
  thenOlder: string;
  thenYounger: string;
  diffLabel: string;
  footer?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `age-arr-${uid}`;
  const baseW = 450;
  const W = Math.max(baseW, footer ? Math.ceil(footer.length * 6.4 + 36) : 0);
  const xOff = (W - baseW) / 2;
  const H = footer ? 198 : 176;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Életkorok és állandó korkülönbség időbeli eltolódása"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={PURPLE} />
        </marker>
      </defs>

      <g transform={`translate(${xOff}, 0)`}>
      {/* Fejléc oszlopok */}
      <text x={115} y={18} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
        Most
      </text>
      <text x={225} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {shiftLabel}
      </text>
      <text x={335} y={18} textAnchor="middle" fontSize={12} fontWeight={800} fill={EMERALD}>
        Később / máskor
      </text>

      {/* Idősebb szereplő sávja */}
      <rect x={16} y={32} width={198} height={36} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={26} y={54} fontSize={12} fontWeight={700} fill="#312e81">
        {olderName}: {nowOlder}
      </text>

      <line
        x1={218}
        y1={50}
        x2={244}
        y2={50}
        stroke={PURPLE}
        strokeWidth={2}
        markerEnd={`url(#${arrowId})`}
      />

      <rect x={250} y={32} width={184} height={36} rx={8} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.6} />
      <text x={260} y={54} fontSize={12} fontWeight={700} fill="#065f46">
        {olderName}: {thenOlder}
      </text>

      {/* Fiatalabb szereplő sávja */}
      <rect x={16} y={96} width={142} height={36} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={26} y={118} fontSize={12} fontWeight={700} fill="#4c1d95">
        {youngerName}: {nowYounger}
      </text>

      <line
        x1={164}
        y1={114}
        x2={244}
        y2={114}
        stroke={PURPLE}
        strokeWidth={2}
        markerEnd={`url(#${arrowId})`}
      />

      <rect x={250} y={96} width={128} height={36} rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <text x={260} y={118} fontSize={12} fontWeight={700} fill="#92400e">
        {youngerName}: {thenYounger}
      </text>

      {/* Állandó különbség kiemelése (Most) */}
      <line x1={158} y1={72} x2={158} y2={92} stroke={ROSE} strokeWidth={1.5} strokeDasharray="3 2" />
      <line x1={214} y1={72} x2={214} y2={92} stroke={ROSE} strokeWidth={1.5} strokeDasharray="3 2" />
      <line x1={158} y1={82} x2={214} y2={82} stroke={ROSE} strokeWidth={2} />
      <rect x={162} y={72} width={48} height={20} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.2} />
      <text x={186} y={86} textAnchor="middle" fontSize={11} fontWeight={800} fill="#9f1239">
        {diffLabel}
      </text>

      {/* Állandó különbség kiemelése (Később) */}
      <line x1={378} y1={72} x2={378} y2={92} stroke={ROSE} strokeWidth={1.5} strokeDasharray="3 2" />
      <line x1={434} y1={72} x2={434} y2={92} stroke={ROSE} strokeWidth={1.5} strokeDasharray="3 2" />
      <line x1={378} y1={82} x2={434} y2={82} stroke={ROSE} strokeWidth={2} />
      <rect x={382} y={72} width={48} height={20} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.2} />
      <text x={406} y={86} textAnchor="middle" fontSize={11} fontWeight={800} fill="#9f1239">
        {diffLabel}
      </text>

      {/* Alsó magyarázat */}
      <text x={baseW / 2} y={154} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Mindketten ugyanannyit öregednek → a korkülönbség állandó marad!
      </text>
      </g>

      {footer && (
        <text x={W / 2} y={182} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Két vásárlás összehasonlítása (táblázatos kiküszöbölés)
// ─────────────────────────────────────────────────────────────

export function ShoppingComparisonCard({
  row1Label,
  row1Items,
  row1Total,
  row2Label,
  row2Items,
  row2Total,
  diffSummary,
  maxWidth = 450,
}: {
  row1Label: string;
  row1Items: { label: string; highlight?: boolean }[];
  row1Total: string;
  row2Label: string;
  row2Items: { label: string; highlight?: boolean }[];
  row2Total: string;
  diffSummary: string;
  maxWidth?: number;
}) {
  const baseW = 450;
  const diffBoxW = Math.max(394, Math.ceil(diffSummary.length * 6.9 + 36));
  const W = Math.max(baseW, diffBoxW + 32);
  const xOff = (W - baseW) / 2;
  const H = 178;

  const renderRow = (
    y: number,
    label: string,
    items: { label: string; highlight?: boolean }[],
    total: string,
    bg: string,
    stroke: string,
    titleColor: string,
  ) => {
    let curX = 96;
    return (
      <g>
        <rect x={14} y={y} width={422} height={50} rx={10} fill={bg} stroke={stroke} strokeWidth={1.6} />
        <text x={24} y={y + 30} fontSize={12} fontWeight={800} fill={titleColor}>
          {label}
        </text>
        {items.map((it, idx) => {
          const w = Math.max(66, it.label.length * 7.2 + 16);
          const x = curX;
          curX += w + 8;
          return (
            <g key={`${it.label}-${idx}`}>
              <rect
                x={x}
                y={y + 10}
                width={w}
                height={30}
                rx={7}
                fill={it.highlight ? SOFT_ROSE : '#ffffff'}
                stroke={it.highlight ? ROSE : '#cbd5e1'}
                strokeWidth={it.highlight ? 1.8 : 1.2}
              />
              <text
                x={x + w / 2}
                y={y + 29}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill={it.highlight ? '#9f1239' : SLATE}
              >
                {it.label}
              </text>
            </g>
          );
        })}
        <text x={424} y={y + 30} textAnchor="end" fontSize={13.5} fontWeight={800} fill={titleColor}>
          = {total}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Két vásárlás összehasonlítása"
      style={{ maxWidth }}
    >
      <g transform={`translate(${xOff}, 0)`}>
        {renderRow(12, row1Label, row1Items, row1Total, SOFT_INDIGO, INDIGO, '#312e81')}
        {renderRow(72, row2Label, row2Items, row2Total, LILAC, PURPLE, '#4c1d95')}
      </g>

      {/* Különbség sáv */}
      <rect x={(W - diffBoxW) / 2} y={134} width={diffBoxW} height={34} rx={8} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.6} />
      <text x={W / 2} y={155} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
        {diffSummary}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Pénzváltás és érmecsere (tallér–peták / két címlet)
// ─────────────────────────────────────────────────────────────

export function CoinExchangeDiagram({
  rateLabel,
  leftTitle,
  leftValue,
  rightTitle,
  rightValue,
  stepNote,
  maxWidth = 440,
}: {
  rateLabel: string;
  leftTitle: string;
  leftValue: string;
  rightTitle: string;
  rightValue: string;
  stepNote: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `coin-arr-${uid}`;
  const baseW = 440;
  const rateW = Math.max(352, Math.ceil(rateLabel.length * 6.9 + 36));
  const noteW = Math.max(392, Math.ceil(stepNote.length * 6.4 + 36));
  const W = Math.max(baseW, rateW + 32, noteW + 32);
  const xOff = (W - baseW) / 2;
  const H = 152;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Pénzváltási és csere-diagram"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={AMBER} />
        </marker>
      </defs>

      {/* Felső átváltási szalag */}
      <rect x={(W - rateW) / 2} y={10} width={rateW} height={28} rx={14} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.5} />
      <text x={W / 2} y={28} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#92400e">
        {rateLabel}
      </text>

      <g transform={`translate(${xOff}, 0)`}>
        {/* Bal kártya */}
        <rect x={18} y={50} width={168} height={56} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
        <text x={102} y={71} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          {leftTitle}
        </text>
        <text x={102} y={93} textAnchor="middle" fontSize={14} fontWeight={800} fill="#4c1d95">
          {leftValue}
        </text>

        {/* Csere nyíl */}
        <line
          x1={192}
          y1={78}
          x2={242}
          y2={78}
          stroke={AMBER}
          strokeWidth={2.5}
          markerEnd={`url(#${arrowId})`}
        />
        <text x={220} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
          csere
        </text>

        {/* Jobb kártya */}
        <rect x={254} y={50} width={168} height={56} rx={10} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
        <text x={338} y={71} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {rightTitle}
        </text>
        <text x={338} y={93} textAnchor="middle" fontSize={14} fontWeight={800} fill="#312e81">
          {rightValue}
        </text>
      </g>

      {/* Alsó magyarázó sor */}
      <rect x={(W - noteW) / 2} y={116} width={noteW} height={26} rx={7} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={W / 2} y={133} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {stepNote}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Vásárlási keret, darabszám és visszajáró sávdiagram
// ─────────────────────────────────────────────────────────────

export function ShoppingBudgetBar({
  totalBudgetLabel,
  segments,
  remainderLabel,
  footer,
  maxWidth = 440,
}: {
  totalBudgetLabel: string;
  segments: { label: string; accent?: 'indigo' | 'purple' | 'emerald' }[];
  remainderLabel: string;
  footer?: string;
  maxWidth?: number;
}) {
  const baseW = 440;
  const W = Math.max(
    baseW,
    Math.ceil(totalBudgetLabel.length * 6.9 + 36),
    footer ? Math.ceil(footer.length * 6.4 + 36) : 0,
  );
  const H = footer ? 142 : 120;
  const pad = 18;
  const remW = 92;
  const gap = 4;
  const availW = W - pad * 2 - remW - gap;
  const count = segments.length;
  const segW = Math.max(40, (availW - Math.max(0, count - 1) * gap) / Math.max(1, count));

  const styles = {
    indigo: { bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    purple: { bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    emerald: { bg: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Vásárlási keret és visszajáró sávdiagram"
      style={{ maxWidth }}
    >
      {/* Teljes összeg felirat + kapocs */}
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {totalBudgetLabel}
      </text>
      <path d={`M ${pad} 34 L ${pad} 26 L ${W - pad} 26 L ${W - pad} 34`} fill="none" stroke={MUTED} strokeWidth={1.6} />

      {/* Megvásárolt tételek */}
      {segments.map((seg, i) => {
        const x = pad + i * (segW + gap);
        const st = styles[seg.accent ?? 'indigo'];
        return (
          <g key={`${seg.label}-${i}`}>
            <rect x={x} y={42} width={segW} height={44} rx={7} fill={st.bg} stroke={st.stroke} strokeWidth={1.7} />
            <text x={x + segW / 2} y={68} textAnchor="middle" fontSize={12} fontWeight={700} fill={st.text}>
              {seg.label}
            </text>
          </g>
        );
      })}

      {/* Maradék / visszajáró */}
      <rect
        x={W - pad - remW}
        y={42}
        width={remW}
        height={44}
        rx={7}
        fill={SOFT_AMBER}
        stroke={AMBER}
        strokeWidth={1.7}
        strokeDasharray="5 3"
      />
      <text x={W - pad - remW / 2} y={68} textAnchor="middle" fontSize={12} fontWeight={800} fill="#92400e">
        {remainderLabel}
      </text>

      <text x={pad + availW / 2} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        elköltött összeg
      </text>
      <text x={W - pad - remW / 2} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        maradék / visszajáró
      </text>

      {footer && (
        <text x={W / 2} y={130} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Időtartam „kerek órára ugrással” (számegyenes ívekkel)
// ─────────────────────────────────────────────────────────────

/**
 * Időugrás-ábra: a kezdő időponttól ívekkel ugrunk a következő időpontokra.
 * Az ívek felett az ugrás hossza, a végén az összesített időtartam.
 */
export function TimeJumpLine({
  points,
  hops,
  total,
  maxWidth = 460,
}: {
  /** Időpontok sorban, pl. ['8:40', '9:00', '11:00', '11:15']. */
  points: string[];
  /** Az ugrások feliratai (points.length − 1 darab), pl. ['20 perc', '2 óra', '15 perc']. */
  hops: string[];
  /** Összesítő felirat alul. */
  total?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const pad = 40;
  const lineY = 92;
  const H = total ? 150 : 124;
  const step = (W - pad * 2) / Math.max(1, points.length - 1);
  const xs = points.map((_, i) => pad + i * step);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Időtartam számolása ugrásokkal" style={{ maxWidth }}>
      <line x1={pad - 22} y1={lineY} x2={W - pad + 22} y2={lineY} stroke={SLATE} strokeWidth={2} />
      <path d={`M ${W - pad + 22} ${lineY} l -8 -5 l 0 10 z`} fill={SLATE} />
      {hops.map((h, i) => {
        const x1 = xs[i];
        const x2 = xs[i + 1];
        const m = (x1 + x2) / 2;
        return (
          <g key={`h${i}`}>
            <path d={`M ${x1} ${lineY - 6} Q ${m} ${lineY - 62} ${x2 - 4} ${lineY - 8}`} fill="none" stroke={PURPLE} strokeWidth={2} />
            <path d={`M ${x2 - 2} ${lineY - 6} l -9 -3 l 4 -7 z`} fill={PURPLE} />
            <rect x={m - 34} y={lineY - 58} width={68} height={20} rx={6} fill={LILAC} />
            <text x={m} y={lineY - 44} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
              {h}
            </text>
          </g>
        );
      })}
      {points.map((p, i) => (
        <g key={`p${i}`}>
          <circle cx={xs[i]} cy={lineY} r={4.5} fill={i === 0 || i === points.length - 1 ? ROSE : INDIGO} />
          <text x={xs[i]} y={lineY + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {p}
          </text>
        </g>
      ))}
      {total && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
          {total}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Következtetés egységre: sok → 1 → sok
// ─────────────────────────────────────────────────────────────

/** Három doboz nyilakkal: ismert mennyiség → 1 egység → keresett mennyiség. */
export function UnitRateFlow({
  known,
  unit,
  target,
  divLabel,
  mulLabel,
  maxWidth = 460,
}: {
  known: { top: string; bottom: string };
  unit: { top: string; bottom: string };
  target: { top: string; bottom: string };
  divLabel: string;
  mulLabel: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 118;
  const bw = 112;
  const bh = 62;
  const y = 40;
  const xs = [14, (W - bw) / 2, W - 14 - bw];
  const boxes = [
    { ...known, fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { ...unit, fill: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
    { ...target, fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  ];
  const arrows = [divLabel, mulLabel];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Következtetés egy egységre" style={{ maxWidth }}>
      {boxes.map((b, i) => (
        <g key={i}>
          <rect x={xs[i]} y={y} width={bw} height={bh} rx={9} fill={b.fill} stroke={b.stroke} strokeWidth={1.8} />
          <text x={xs[i] + bw / 2} y={y + 25} textAnchor="middle" fontSize={13} fontWeight={800} fill={b.text}>
            {b.top}
          </text>
          <text x={xs[i] + bw / 2} y={y + 46} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {b.bottom}
          </text>
        </g>
      ))}
      {arrows.map((a, i) => {
        const x1 = xs[i] + bw + 4;
        const x2 = xs[i + 1] - 6;
        const m = (x1 + x2) / 2;
        return (
          <g key={`a${i}`}>
            <line x1={x1} y1={y + bh / 2} x2={x2} y2={y + bh / 2} stroke={PURPLE} strokeWidth={2} />
            <path d={`M ${x2 + 4} ${y + bh / 2} l -9 -5 l 0 10 z`} fill={PURPLE} />
            <text x={m} y={y + bh / 2 - 9} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
              {a}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Pénzváltási létra (nagyobb címlet → kisebb címlet)
// ─────────────────────────────────────────────────────────────

/** Címletek egymás után; a nyíl felett, hány darab kisebbet ér 1 nagyobb. */
export function CurrencyLadder({
  coins,
  rates,
  note,
  maxWidth = 460,
}: {
  coins: string[];
  /** rates[i]: 1 coins[i] = rates[i] coins[i+1]. */
  rates: number[];
  note?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = note ? 132 : 104;
  const n = coins.length;
  const r = 30;
  const cy = 58;
  const step = (W - 2 * (r + 24)) / Math.max(1, n - 1);
  const xs = coins.map((_, i) => r + 24 + i * step);
  const fills = [SOFT_AMBER, '#f1f5f9', '#ffedd5'];
  const strokes = [AMBER, '#64748b', '#c2410c'];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pénzváltási arányok" style={{ maxWidth }}>
      {rates.map((rt, i) => {
        const x1 = xs[i] + r + 6;
        const x2 = xs[i + 1] - r - 8;
        return (
          <g key={`r${i}`}>
            <line x1={x1} y1={cy} x2={x2} y2={cy} stroke={PURPLE} strokeWidth={2} />
            <path d={`M ${x2 + 5} ${cy} l -9 -5 l 0 10 z`} fill={PURPLE} />
            <text x={(x1 + x2) / 2} y={cy - 12} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
              {`1 = ${rt}`}
            </text>
            <text x={(x1 + x2) / 2} y={cy + 20} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
              {`· ${rt}`}
            </text>
          </g>
        );
      })}
      {coins.map((c, i) => (
        <g key={c}>
          <circle cx={xs[i]} cy={cy} r={r} fill={fills[i % 3]} stroke={strokes[i % 3]} strokeWidth={2} />
          <circle cx={xs[i]} cy={cy} r={r - 6} fill="none" stroke={strokes[i % 3]} strokeWidth={1} strokeDasharray="3 3" />
          <text x={xs[i]} y={cy + 4.5} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
            {c}
          </text>
        </g>
      ))}
      {note && (
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Átadás: előtte–utána oszlopok
// ─────────────────────────────────────────────────────────────

/**
 * Két szereplő mennyisége átadás előtt és után, oszlopokkal.
 * `values`: [A előtte, B előtte]; `moved`: A → B átadott mennyiség (negatív: B → A).
 * Ha `hideAfter`, az utána-oszlopokon „?” áll.
 */
export function TransferBars({
  names,
  values,
  moved,
  unitLabel = '',
  hideAfter = false,
  footer,
  maxWidth = 440,
}: {
  names: [string, string];
  values: [number, number];
  moved: number;
  unitLabel?: string;
  hideAfter?: boolean;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = footer ? 220 : 196;
  const base = 160;
  const after: [number, number] = [values[0] - moved, values[1] + moved];
  const maxV = Math.max(...values, ...after, 1);
  const sc = 110 / maxV;
  const bw = 46;
  const groups = [
    { title: 'Előtte', vals: values, x0: 40 },
    { title: 'Utána', vals: after, x0: 250 },
  ];
  const colors = [
    { fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
  ];
  const u = unitLabel ? ` ${unitLabel}` : '';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Átadás előtte és utána" style={{ maxWidth }}>
      {groups.map((g, gi) => (
        <g key={g.title}>
          <text x={g.x0 + bw + 6} y={16} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
            {g.title}
          </text>
          {g.vals.map((v, i) => {
            const h = Math.max(6, v * sc);
            const x = g.x0 + i * (bw + 12);
            const label = gi === 1 && hideAfter ? '?' : `${v}${u}`;
            return (
              <g key={i}>
                <rect x={x} y={base - h} width={bw} height={h} rx={5} fill={colors[i].fill} stroke={colors[i].stroke} strokeWidth={1.8} />
                <text x={x + bw / 2} y={base - h - 6} textAnchor="middle" fontSize={12} fontWeight={800} fill={colors[i].text}>
                  {label}
                </text>
                <text x={x + bw / 2} y={base + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
                  {names[i]}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <line x1={152} y1={92} x2={232} y2={92} stroke={ROSE} strokeWidth={2} />
      <path d="M 238 92 l -9 -5 l 0 10 z" fill={ROSE} />
      <text x={192} y={84} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
        {moved >= 0 ? `${names[0]} → ${names[1]}` : `${names[1]} → ${names[0]}`}
      </text>
      <text x={192} y={110} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        {hideAfter ? '?' : `${Math.abs(moved)}${u}`}
      </text>
      <line x1={20} y1={base} x2={W - 20} y2={base} stroke={MUTED} strokeWidth={1.4} />
      {footer && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
          {footer}
        </text>
      )}
    </svg>
  );
}
