import { useId } from 'react';

/** 5.1 Egyenes és fordított arányosság – altéma-specifikus ábrák. */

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
// 1. Nyilas következtetés (egyenes arányosság: adott → 1 egység → keresett)
// ─────────────────────────────────────────────────────────────

export function DirectProportionArrows({
  topLeft,
  topRight,
  midLeft,
  midRight,
  botLeft,
  botRight,
  op1Left,
  op1Right,
  op2Left,
  op2Right,
  hideUnknown = false,
  footer,
  maxWidth = 450,
}: {
  topLeft: string;
  topRight: string;
  midLeft: string;
  midRight: string;
  botLeft: string;
  botRight: string;
  op1Left: string;
  op1Right: string;
  op2Left: string;
  op2Right: string;
  hideUnknown?: boolean;
  footer?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrIndigo = `dp-ind-${uid}`;
  const arrEmerald = `dp-em-${uid}`;
  const baseW = 450;
  const W = Math.max(baseW, footer ? Math.ceil(footer.length * 6.4 + 36) : 0);
  const xOff = (W - baseW) / 2;
  const H = footer ? 222 : 198;

  const shownBotRight = hideUnknown ? '?' : botRight;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Nyilas következtetés egyenes arányosságnál"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrIndigo} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={INDIGO} />
        </marker>
        <marker id={arrEmerald} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={EMERALD} />
        </marker>
      </defs>

      <g transform={`translate(${xOff}, 0)`}>
        {/* 1. sor: adott mennyiség */}
        <rect x={48} y={14} width={140} height={36} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
        <text x={118} y={37} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
          {topLeft}
        </text>
        <line x1={194} y1={32} x2={256} y2={32} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
        <rect x={262} y={14} width={140} height={36} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
        <text x={332} y={37} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
          {topRight}
        </text>

        {/* Nyilak 1 → 2 */}
        <line x1={118} y1={54} x2={118} y2={78} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrIndigo})`} />
        <rect x={44} y={55} width={58} height={20} rx={5} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
        <text x={73} y={69} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={INDIGO}>
          {op1Left}
        </text>

        <line x1={332} y1={54} x2={332} y2={78} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrIndigo})`} />
        <rect x={348} y={55} width={58} height={20} rx={5} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
        <text x={377} y={69} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={INDIGO}>
          {op1Right}
        </text>

        {/* 2. sor: egység */}
        <rect x={48} y={84} width={140} height={36} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
        <text x={118} y={107} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
          {midLeft}
        </text>
        <line x1={194} y1={102} x2={256} y2={102} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
        <rect x={262} y={84} width={140} height={36} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
        <text x={332} y={107} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
          {midRight}
        </text>

        {/* Nyilak 2 → 3 */}
        <line x1={118} y1={124} x2={118} y2={148} stroke={EMERALD} strokeWidth={2} markerEnd={`url(#${arrEmerald})`} />
        <rect x={44} y={125} width={58} height={20} rx={5} fill="#ffffff" stroke={EMERALD} strokeWidth={1.2} />
        <text x={73} y={139} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>
          {op2Left}
        </text>

        <line x1={332} y1={124} x2={332} y2={148} stroke={EMERALD} strokeWidth={2} markerEnd={`url(#${arrEmerald})`} />
        <rect x={348} y={125} width={58} height={20} rx={5} fill="#ffffff" stroke={EMERALD} strokeWidth={1.2} />
        <text x={377} y={139} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>
          {op2Right}
        </text>

        {/* 3. sor: keresett mennyiség */}
        <rect x={48} y={154} width={140} height={36} rx={9} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
        <text x={118} y={177} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
          {botLeft}
        </text>
        <line x1={194} y1={172} x2={256} y2={172} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
        <rect
          x={262}
          y={154}
          width={140}
          height={36}
          rx={9}
          fill={hideUnknown ? SOFT_AMBER : SOFT_EMERALD}
          stroke={hideUnknown ? AMBER : EMERALD}
          strokeWidth={1.8}
        />
        <text
          x={332}
          y={177}
          textAnchor="middle"
          fontSize={hideUnknown ? 15 : 13}
          fontWeight={800}
          fill={hideUnknown ? '#92400e' : '#065f46'}
        >
          {shownBotRight}
        </text>
      </g>

      {footer && (
        <text x={W / 2} y={212} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Fordított arányosság: állandó munkamennyiség / téglalaprács
// ─────────────────────────────────────────────────────────────

export function InverseProportionBlocks({
  title,
  case1Label,
  rows1,
  cols1,
  case2Label,
  rows2,
  cols2,
  totalLabel,
  hideUnknown = false,
  maxWidth = 450,
}: {
  title: string;
  case1Label: string;
  rows1: number;
  cols1: number;
  case2Label: string;
  rows2: number;
  cols2: number;
  totalLabel: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrRose = `inv-arr-${uid}`;
  const W = 450;
  const H = 204;

  const drawGrid = (
    ox: number,
    oy: number,
    rows: number,
    cols: number,
    fill: string,
    stroke: string,
    isUnknown: boolean,
  ) => {
    const maxW = 166;
    const maxH = 88;
    const cellW = Math.min(26, maxW / Math.max(1, cols));
    const cellH = Math.min(24, maxH / Math.max(1, rows));
    const totalW = cols * cellW;
    const totalH = rows * cellH;
    const startX = ox + (maxW - totalW) / 2;
    const startY = oy + (maxH - totalH) / 2;

    if (isUnknown) {
      return (
        <g>
          <rect
            x={ox + 16}
            y={oy + 10}
            width={maxW - 32}
            height={maxH - 20}
            rx={10}
            fill={SOFT_AMBER}
            stroke={AMBER}
            strokeWidth={1.8}
            strokeDasharray="6 4"
          />
          <text
            x={ox + maxW / 2}
            y={oy + maxH / 2 + 6}
            textAnchor="middle"
            fontSize={22}
            fontWeight={800}
            fill="#92400e"
          >
            ?
          </text>
        </g>
      );
    }

    const cells: { r: number; c: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        cells.push({ r, c });
      }
    }

    return (
      <g>
        {cells.map(({ r, c }) => (
          <rect
            key={`${r}-${c}`}
            x={startX + c * cellW + 1}
            y={startY + r * cellH + 1}
            width={Math.max(4, cellW - 2)}
            height={Math.max(4, cellH - 2)}
            rx={3}
            fill={fill}
            stroke={stroke}
            strokeWidth={1.3}
          />
        ))}
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Fordított arányosság szemléltetése állandó munkamennyiséggel"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrRose} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={ROSE} />
        </marker>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {/* Bal eset */}
      <rect x={16} y={32} width={186} height={126} rx={10} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.5} />
      <text x={109} y={50} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
        {case1Label}
      </text>
      {drawGrid(26, 60, rows1, cols1, SOFT_INDIGO, INDIGO, false)}

      {/* Középső egyenlőségjel / nyíl */}
      <line x1={208} y1={95} x2={240} y2={95} stroke={ROSE} strokeWidth={2.2} markerEnd={`url(#${arrRose})`} />
      <text x={225} y={84} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
        ugyanaz
      </text>

      {/* Jobb eset */}
      <rect x={248} y={32} width={186} height={126} rx={10} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <text x={341} y={50} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        {case2Label}
      </text>
      {drawGrid(258, 60, rows2, cols2, LILAC, PURPLE, hideUnknown)}

      {/* Alsó állandó szorzat sáv */}
      <rect x={36} y={168} width={378} height={28} rx={8} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.4} />
      <text x={225} y={186} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">
        {totalLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Arányossági grafikonok összehasonlítása (8. osztály)
// ─────────────────────────────────────────────────────────────

export function ProportionGraphCompare({
  mode = 'all-three',
  maxWidth = 460,
}: {
  mode?: 'all-three' | 'mystery';
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const axId = `gr-ax-${uid}`;
  const W = 460;
  const H = 178;

  const panelW = 136;
  const panels = [
    {
      ox: 14,
      title: mode === 'mystery' ? 'A grafikon' : 'Egyenes arányosság',
      subtitle: mode === 'mystery' ? 'origóból induló egyenes' : 'origón átmenő egyenes',
      color: EMERALD,
      bg: '#f0fdf4',
      kind: 'direct' as const,
    },
    {
      ox: 162,
      title: mode === 'mystery' ? 'B grafikon' : 'Fordított arányosság',
      subtitle: mode === 'mystery' ? 'csökkenő görbe ív' : 'hiperbola-ív (x·y = k)',
      color: PURPLE,
      bg: '#faf5ff',
      kind: 'inverse' as const,
    },
    {
      ox: 310,
      title: mode === 'mystery' ? 'C grafikon' : 'NEM arányos!',
      subtitle: mode === 'mystery' ? 'nem az origóból indul' : 'fix díj + óradíj',
      color: ROSE,
      bg: '#fff1f2',
      kind: 'shifted' as const,
    },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Egyenes, fordított arányosság és nem arányos kapcsolat grafikonjai"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={axId} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 z" fill={MUTED} />
        </marker>
      </defs>

      {panels.map((p) => {
        const axX = p.ox + 22;
        const axY = 128;
        return (
          <g key={p.title}>
            <rect x={p.ox} y={8} width={panelW} height={160} rx={10} fill={p.bg} stroke={p.color} strokeWidth={1.5} />
            <text x={p.ox + panelW / 2} y={26} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={p.color}>
              {p.title}
            </text>

            {/* Tengelyek */}
            <line x1={axX} y1={axY} x2={p.ox + panelW - 12} y2={axY} stroke={MUTED} strokeWidth={1.4} markerEnd={`url(#${axId})`} />
            <line x1={axX} y1={axY} x2={axX} y2={40} stroke={MUTED} strokeWidth={1.4} markerEnd={`url(#${axId})`} />
            <text x={axX - 6} y={136} textAnchor="end" fontSize={10} fontWeight={700} fill={MUTED}>
              0
            </text>
            <text x={p.ox + panelW - 14} y={139} textAnchor="end" fontSize={10} fontWeight={700} fill={MUTED}>
              x
            </text>
            <text x={axX - 6} y={48} textAnchor="end" fontSize={10} fontWeight={700} fill={MUTED}>
              y
            </text>

            {p.kind === 'direct' && (
              <g>
                <line x1={axX} y1={axY} x2={p.ox + panelW - 22} y2={48} stroke={EMERALD} strokeWidth={2.8} />
                <circle cx={axX} cy={axY} r={3.5} fill={EMERALD} />
              </g>
            )}

            {p.kind === 'inverse' && (
              <path
                d={`M ${axX + 12} 46 Q ${axX + 26} 102, ${p.ox + panelW - 18} 118`}
                fill="none"
                stroke={PURPLE}
                strokeWidth={2.8}
              />
            )}

            {p.kind === 'shifted' && (
              <g>
                <line x1={axX} y1={102} x2={p.ox + panelW - 20} y2={48} stroke={ROSE} strokeWidth={2.8} />
                <circle cx={axX} cy={102} r={3.5} fill={ROSE} />
              </g>
            )}

            <text x={p.ox + panelW / 2} y={156} textAnchor="middle" fontSize={9.8} fontWeight={700} fill={SLATE}>
              {p.subtitle}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Arányossági táblázat SVG-ben (kérdőjeles cellákkal)
// ─────────────────────────────────────────────────────────────

export function ProportionTableCard({
  title,
  row1Header,
  row2Header,
  cols,
  badgeText,
  badgeTone = 'indigo',
  footer,
  maxWidth = 450,
}: {
  title: string;
  row1Header: string;
  row2Header: string;
  cols: { top: string; bottom: string; highlight?: boolean }[];
  badgeText?: string;
  badgeTone?: 'indigo' | 'purple' | 'emerald' | 'amber' | 'rose';
  footer?: string;
  maxWidth?: number;
}) {
  const baseW = 450;
  const pad = 16;
  const badgeW = badgeText ? Math.max(108, Math.ceil(badgeText.length * 6.8 + 24)) : 0;
  const headerMinW = Math.ceil(title.length * 6.8 + pad * 2 + (badgeW ? badgeW + 16 : 0));
  const W = Math.max(baseW, headerMinW, footer ? Math.ceil(footer.length * 6.4 + 36) : 0);
  const H = footer ? 168 : 144;
  const headerW = 128;
  const tableW = W - pad * 2;
  const colW = (tableW - headerW) / Math.max(1, cols.length);

  const toneMap = {
    indigo: { bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    purple: { bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    emerald: { bg: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
    amber: { bg: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
    rose: { bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
  };
  const badge = toneMap[badgeTone];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Arányossági táblázat"
      style={{ maxWidth }}
    >
      {/* Fejléc sáv */}
      <text x={pad} y={24} fontSize={12} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      {badgeText && (
        <g>
          <rect x={W - pad - badgeW} y={8} width={badgeW} height={24} rx={12} fill={badge.bg} stroke={badge.stroke} strokeWidth={1.3} />
          <text x={W - pad - badgeW / 2} y={24} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={badge.text}>
            {badgeText}
          </text>
        </g>
      )}

      {/* Táblázat keret */}
      <rect x={pad} y={42} width={tableW} height={88} rx={9} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <line x1={pad} y1={86} x2={pad + tableW} y2={86} stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Bal oldali sorcímek */}
      <rect x={pad + 1} y={43} width={headerW - 1} height={42} rx={8} fill="#f8fafc" />
      <rect x={pad + 1} y={87} width={headerW - 1} height={42} rx={8} fill="#f8fafc" />
      <line x1={pad + headerW} y1={42} x2={pad + headerW} y2={130} stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={pad + 12} y={68} fontSize={12} fontWeight={800} fill={INDIGO}>
        {row1Header}
      </text>
      <text x={pad + 12} y={112} fontSize={12} fontWeight={800} fill={PURPLE}>
        {row2Header}
      </text>

      {/* Adatoszlopok */}
      {cols.map((col, idx) => {
        const cx = pad + headerW + idx * colW;
        const isUnknown = col.bottom === '?' || col.top === '?' || col.highlight;
        return (
          <g key={`${col.top}-${col.bottom}-${idx}`}>
            {idx > 0 && <line x1={cx} y1={42} x2={cx} y2={130} stroke="#e2e8f0" strokeWidth={1.2} />}
            {isUnknown && (
              <rect
                x={cx + 3}
                y={col.top === '?' ? 45 : 89}
                width={colW - 6}
                height={38}
                rx={6}
                fill={SOFT_AMBER}
                stroke={AMBER}
                strokeWidth={1.4}
              />
            )}
            <text
              x={cx + colW / 2}
              y={68}
              textAnchor="middle"
              fontSize={13}
              fontWeight={800}
              fill={col.top === '?' ? '#92400e' : SLATE}
            >
              {col.top}
            </text>
            <text
              x={cx + colW / 2}
              y={112}
              textAnchor="middle"
              fontSize={13}
              fontWeight={800}
              fill={col.bottom === '?' ? '#92400e' : SLATE}
            >
              {col.bottom}
            </text>
          </g>
        );
      })}

      {footer && (
        <text x={W / 2} y={154} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Ellentétes nyilas következtetés (fordított arányosság)
// ─────────────────────────────────────────────────────────────

export function InverseProportionArrows({
  topLeft,
  topRight,
  midLeft,
  midRight,
  botLeft,
  botRight,
  op1Left,
  op1Right,
  op2Left,
  op2Right,
  hideUnknown = false,
  footer,
  maxWidth = 450,
}: {
  topLeft: string;
  topRight: string;
  midLeft: string;
  midRight: string;
  botLeft: string;
  botRight: string;
  op1Left: string;
  op1Right: string;
  op2Left: string;
  op2Right: string;
  hideUnknown?: boolean;
  footer?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrPurple = `ip-pur-${uid}`;
  const arrRose = `ip-ros-${uid}`;
  const arrIndigo = `ip-ind-${uid}`;
  const arrEmerald = `ip-em-${uid}`;
  const baseW = 450;
  const W = Math.max(baseW, footer ? Math.ceil(footer.length * 6.4 + 36) : 0);
  const xOff = (W - baseW) / 2;
  const H = footer ? 222 : 198;

  const shownBotRight = hideUnknown ? '?' : botRight;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Ellentétes nyilas következtetés fordított arányosságnál"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrPurple} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={PURPLE} />
        </marker>
        <marker id={arrRose} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={ROSE} />
        </marker>
        <marker id={arrIndigo} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={INDIGO} />
        </marker>
        <marker id={arrEmerald} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" fill={EMERALD} />
        </marker>
      </defs>

      <g transform={`translate(${xOff}, 0)`}>
        {/* 1. sor: adott */}
        <rect x={48} y={14} width={140} height={36} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
        <text x={118} y={37} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
          {topLeft}
        </text>
        <line x1={194} y1={32} x2={256} y2={32} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
        <rect x={262} y={14} width={140} height={36} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
        <text x={332} y={37} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
          {topRight}
        </text>

        {/* Nyilak 1 → 2 (ellentétes műveletek!) */}
        <line x1={118} y1={54} x2={118} y2={78} stroke={PURPLE} strokeWidth={2} markerEnd={`url(#${arrPurple})`} />
        <rect x={44} y={55} width={58} height={20} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
        <text x={73} y={69} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#4c1d95">
          {op1Left}
        </text>

        <text x={225} y={69} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={ROSE}>
          ellentétes!
        </text>

        <line x1={332} y1={54} x2={332} y2={78} stroke={ROSE} strokeWidth={2} markerEnd={`url(#${arrRose})`} />
        <rect x={348} y={55} width={58} height={20} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.2} />
        <text x={377} y={69} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#9f1239">
          {op1Right}
        </text>

        {/* 2. sor: egység (1 gép / 1 munkás) */}
        <rect x={48} y={84} width={140} height={36} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
        <text x={118} y={107} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
          {midLeft}
        </text>
        <line x1={194} y1={102} x2={256} y2={102} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
        <rect x={262} y={84} width={140} height={36} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
        <text x={332} y={107} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
          {midRight}
        </text>

        {/* Nyilak 2 → 3 (ellentétes műveletek!) */}
        <line x1={118} y1={124} x2={118} y2={148} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrIndigo})`} />
        <rect x={44} y={125} width={58} height={20} rx={5} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
        <text x={73} y={139} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#312e81">
          {op2Left}
        </text>

        <text x={225} y={139} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={ROSE}>
          ellentétes!
        </text>

        <line x1={332} y1={124} x2={332} y2={148} stroke={EMERALD} strokeWidth={2} markerEnd={`url(#${arrEmerald})`} />
        <rect x={348} y={125} width={58} height={20} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.2} />
        <text x={377} y={139} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#065f46">
          {op2Right}
        </text>

        {/* 3. sor: keresett */}
        <rect x={48} y={154} width={140} height={36} rx={9} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
        <text x={118} y={177} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
          {botLeft}
        </text>
        <line x1={194} y1={172} x2={256} y2={172} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
        <rect
          x={262}
          y={154}
          width={140}
          height={36}
          rx={9}
          fill={hideUnknown ? SOFT_AMBER : SOFT_EMERALD}
          stroke={hideUnknown ? AMBER : EMERALD}
          strokeWidth={1.8}
        />
        <text
          x={332}
          y={177}
          textAnchor="middle"
          fontSize={hideUnknown ? 15 : 13}
          fontWeight={800}
          fill={hideUnknown ? '#92400e' : '#065f46'}
        >
          {shownBotRight}
        </text>
      </g>

      {footer && (
        <text x={W / 2} y={212} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Összetett (többlépcsős) munkavégzés idővonala (8. osztály)
// ─────────────────────────────────────────────────────────────

export function WorkStageTimeline({
  title,
  totalWorkLabel,
  stage1Title,
  stage1Detail,
  stage1Share,
  stage2Title,
  stage2Detail,
  footer,
  maxWidth = 460,
}: {
  title: string;
  totalWorkLabel: string;
  stage1Title: string;
  stage1Detail: string;
  stage1Share: number;
  stage2Title: string;
  stage2Detail: string;
  footer?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = footer ? 190 : 168;
  const pad = 20;
  const barW = W - pad * 2;
  const clampedShare = Math.min(0.68, Math.max(0.24, stage1Share));
  const w1 = Math.round(barW * clampedShare);
  const w2 = barW - w1;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Többlépcsős munkavégzés szakaszokra bontva"
      style={{ maxWidth }}
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {/* Teljes munka felső kapocs */}
      <path
        d={`M ${pad + 2} 54 L ${pad + 2} 44 L ${W - pad - 2} 44 L ${W - pad - 2} 54`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.6}
      />
      <rect x={W / 2 - 122} y={30} width={244} height={22} rx={11} fill="#f8fafc" stroke={SLATE} strokeWidth={1.3} />
      <text x={W / 2} y={45} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        {totalWorkLabel}
      </text>

      {/* 1. szakasz: már elvégzett munka */}
      <rect x={pad} y={62} width={w1 - 3} height={58} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={pad + (w1 - 3) / 2} y={84} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#312e81">
        {stage1Title}
      </text>
      <text x={pad + (w1 - 3) / 2} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        {stage1Detail}
      </text>

      {/* 2. szakasz: maradék munka új létszámmal */}
      <rect x={pad + w1 + 3} y={62} width={w2 - 3} height={58} rx={9} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.7} />
      <text x={pad + w1 + 3 + (w2 - 3) / 2} y={84} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#065f46">
        {stage2Title}
      </text>
      <text x={pad + w1 + 3 + (w2 - 3) / 2} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        {stage2Detail}
      </text>

      {/* Váltópont jelző */}
      <line x1={pad + w1} y1={58} x2={pad + w1} y2={136} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      <rect x={Math.max(pad, Math.min(W - pad - 124, pad + w1 - 62))} y={134} width={124} height={22} rx={8} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.2} />
      <text
        x={Math.max(pad + 62, Math.min(W - pad - 62, pad + w1))}
        y={149}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={800}
        fill="#9f1239"
      >
        Létszámváltás!
      </text>

      {footer && (
        <text x={W / 2} y={178} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}
