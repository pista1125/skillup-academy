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
