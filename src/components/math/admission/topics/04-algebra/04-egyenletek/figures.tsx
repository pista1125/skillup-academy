import { useId } from 'react';

/** 4.4 Elsőfokú egyenletek – altéma-specifikus SVG-ábrák. */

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
// 1. Kétkarú mérleg (mérlegelv szemléltetése)
// ─────────────────────────────────────────────────────────────

export function BalanceScaleEquation({
  leftUnknownCount = 2,
  leftConstant = 3,
  rightUnknownCount = 1,
  rightConstant = 7,
  unknownLabel = 'x',
  operationHint,
  footerText,
  maxWidth = 440,
}: {
  leftUnknownCount?: number;
  leftConstant?: number;
  rightUnknownCount?: number;
  rightConstant?: number;
  unknownLabel?: string;
  operationHint?: string;
  footerText?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `scale-base-${uid}`;
  const W = 440;
  const H = footerText ? 232 : 204;

  const renderPanItems = (
    unknowns: number,
    constant: number,
    panCenterX: number,
    panTopY: number,
  ) => {
    const items: { kind: 'x' | 'num'; label: string }[] = [];
    for (let i = 0; i < unknowns; i += 1) {
      items.push({ kind: 'x', label: unknownLabel });
    }
    if (constant !== 0) {
      items.push({ kind: 'num', label: `${constant}` });
    }
    if (items.length === 0) {
      items.push({ kind: 'num', label: '0' });
    }

    const isTwoRows = items.length > 3;
    const boxW = isTwoRows ? 30 : 34;
    const boxH = isTwoRows ? 26 : 30;
    const colGap = isTwoRows ? 5 : 6;
    const rowGap = 4;

    const rows: { kind: 'x' | 'num'; label: string }[][] = isTwoRows
      ? [items.slice(0, 3), items.slice(3, 6), ...(items.length > 6 ? [items.slice(6)] : [])]
      : [items];

    return rows.flatMap((row, rowIdx) => {
      const totalW = row.length * boxW + (row.length - 1) * colGap;
      const startX = panCenterX - totalW / 2;
      const y = panTopY - boxH - 4 - rowIdx * (boxH + rowGap);

      return row.map((item, colIdx) => {
        const x = startX + colIdx * (boxW + colGap);
        const isX = item.kind === 'x';
        return (
          <g key={`${item.kind}-${rowIdx}-${colIdx}`}>
            <rect
              x={x}
              y={y}
              width={boxW}
              height={boxH}
              rx={6}
              fill={isX ? LILAC : SOFT_INDIGO}
              stroke={isX ? PURPLE : INDIGO}
              strokeWidth={1.8}
            />
            <text
              x={x + boxW / 2}
              y={y + (isTwoRows ? 17.5 : 20)}
              textAnchor="middle"
              fontSize={isTwoRows ? 12.5 : 13.5}
              fontWeight={700}
              fill={isX ? '#4c1d95' : '#312e81'}
            >
              {item.label}
            </text>
          </g>
        );
      });
    });
  };

  const leftPanX = 112;
  const rightPanX = 328;
  const beamY = 74;
  const panY = 152;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kétkarú mérleg az egyenlet mérlegelvéhez" style={{ maxWidth }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Felső műveleti sáv (opcionális) */}
      {operationHint && (
        <g>
          <rect x={120} y={6} width={200} height={22} rx={11} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.4} />
          <text x={220} y={21} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#92400e">
            {operationHint}
          </text>
        </g>
      )}

      {/* Központi állvány és alátámasztás */}
      <polygon points="200,190 240,190 226,78 214,78" fill={`url(#${gradId})`} />
      <rect x={166} y={188} width={108} height={10} rx={5} fill={SLATE} />
      <circle cx={220} cy={beamY} r={7} fill={PURPLE} stroke="#ffffff" strokeWidth={2} />

      {/* Egyenlőségjel a középponton */}
      <rect x={205} y={36} width={30} height={22} rx={6} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.5} />
      <text x={220} y={52} textAnchor="middle" fontSize={15} fontWeight={800} fill="#065f46">
        =
      </text>

      {/* Vízszintes gerenda */}
      <line x1={leftPanX} y1={beamY} x2={rightPanX} y2={beamY} stroke={SLATE} strokeWidth={4} strokeLinecap="round" />

      {/* Bal tálca és felfüggesztés */}
      <line x1={leftPanX} y1={beamY} x2={leftPanX - 38} y2={panY} stroke={MUTED} strokeWidth={1.6} />
      <line x1={leftPanX} y1={beamY} x2={leftPanX + 38} y2={panY} stroke={MUTED} strokeWidth={1.6} />
      <path
        d={`M ${leftPanX - 58} ${panY} Q ${leftPanX} ${panY + 14} ${leftPanX + 58} ${panY} Z`}
        fill="#e2e8f0"
        stroke={SLATE}
        strokeWidth={1.8}
      />

      {/* Jobb tálca és felfüggesztés */}
      <line x1={rightPanX} y1={beamY} x2={rightPanX - 38} y2={panY} stroke={MUTED} strokeWidth={1.6} />
      <line x1={rightPanX} y1={beamY} x2={rightPanX + 38} y2={panY} stroke={MUTED} strokeWidth={1.6} />
      <path
        d={`M ${rightPanX - 58} ${panY} Q ${rightPanX} ${panY + 14} ${rightPanX + 58} ${panY} Z`}
        fill="#e2e8f0"
        stroke={SLATE}
        strokeWidth={1.8}
      />

      {/* Elemek a tálcákon */}
      {renderPanItems(leftUnknownCount, leftConstant, leftPanX, panY)}
      {renderPanItems(rightUnknownCount, rightConstant, rightPanX, panY)}

      {/* Bal oldal / Jobb oldal felirat */}
      <text x={leftPanX} y={178} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        Bal oldal (B.o.)
      </text>
      <text x={rightPanX} y={178} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        Jobb oldal (J.o.)
      </text>

      {footerText && (
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
          {footerText}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Mérlegelv lépésről lépésre (jobboldali műveleti jelöléssel)
// ─────────────────────────────────────────────────────────────

export interface EquationFlowStep {
  equation: string;
  op?: string;
  note?: string;
  highlight?: 'result' | 'normal';
}

export function EquationStepsFlow({
  title,
  steps,
  maxWidth = 440,
}: {
  title?: string;
  steps: EquationFlowStep[];
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `eq-arrow-${uid}`;
  const W = 440;
  const topPad = title ? 36 : 12;
  const rowH = 42;
  const H = topPad + steps.length * rowH + 10;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Egyenlet megoldásának lépései mérlegelvvel" style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill={INDIGO} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {steps.map((st, idx) => {
        const y = topPad + idx * rowH;
        const isResult = st.highlight === 'result';
        return (
          <g key={`${st.equation}-${idx}`}>
            {/* Egyenlet doboz */}
            <rect
              x={16}
              y={y}
              width={256}
              height={32}
              rx={7}
              fill={isResult ? SOFT_EMERALD : '#f8fafc'}
              stroke={isResult ? EMERALD : '#cbd5e1'}
              strokeWidth={isResult ? 1.8 : 1.3}
            />
            <text
              x={144}
              y={y + 21}
              textAnchor="middle"
              fontSize={13.5}
              fontWeight={700}
              fill={isResult ? '#065f46' : SLATE}
            >
              {st.equation}
            </text>

            {/* Jobb oldali mérlegelv-művelet */}
            {st.op && (
              <g>
                <line x1={280} y1={y + 16} x2={296} y2={y + 16} stroke={INDIGO} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
                <rect x={302} y={y + 3} width={122} height={26} rx={6} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.3} />
                <text x={363} y={y + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill="#312e81">
                  / {st.op}
                </text>
              </g>
            )}

            {/* Megjegyzés eredményhez */}
            {!st.op && st.note && (
              <text x={286} y={y + 20} fontSize={11.5} fontWeight={700} fill={isResult ? EMERALD : MUTED}>
                {st.note}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Különleges esetek összehasonlító kártya (8. osztály)
// ─────────────────────────────────────────────────────────────

export function SpecialCasesComparison({ maxWidth = 460 }: { maxWidth?: number }) {
  const W = 460;
  const H = 204;
  const cardW = 138;
  const gap = 11;
  const startX = 12;

  const cards = [
    {
      title: '1 megoldás',
      badge: 'Normál eset',
      eq1: '2x + 3 = 11',
      eq2: '2x = 8',
      eq3: 'x = 4',
      footer: 'Egyetlen gyök',
      bg: SOFT_EMERALD,
      stroke: EMERALD,
      text: '#065f46',
    },
    {
      title: 'Azonosság',
      badge: '0 · x = 0',
      eq1: '2(x + 3) = 2x + 6',
      eq2: '2x + 6 = 2x + 6',
      eq3: '0 = 0',
      footer: 'Minden valós szám',
      bg: SOFT_INDIGO,
      stroke: INDIGO,
      text: '#312e81',
    },
    {
      title: 'Ellentmondás',
      badge: '0 · x = 5',
      eq1: '2(x + 3) = 2x + 1',
      eq2: '2x + 6 = 2x + 1',
      eq3: '0 = −5',
      footer: 'Nincs megoldás (∅)',
      bg: SOFT_ROSE,
      stroke: ROSE,
      text: '#9f1239',
    },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Elsőfokú egyenlet három lehetséges kimenetele" style={{ maxWidth }}>
      {cards.map((c, idx) => {
        const x = startX + idx * (cardW + gap);
        return (
          <g key={c.title}>
            <rect x={x} y={10} width={cardW} height={184} rx={10} fill="#ffffff" stroke={c.stroke} strokeWidth={1.8} />
            <rect x={x} y={10} width={cardW} height={34} rx={10} fill={c.bg} />
            <rect x={x} y={32} width={cardW} height={12} fill={c.bg} />
            <text x={x + cardW / 2} y={31} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={c.text}>
              {c.title}
            </text>

            <rect x={x + 16} y={52} width={cardW - 32} height={22} rx={11} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
            <text x={x + cardW / 2} y={67} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
              {c.badge}
            </text>

            <text x={x + cardW / 2} y={96} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
              {c.eq1}
            </text>
            <text x={x + cardW / 2} y={118} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
              {c.eq2}
            </text>
            <text x={x + cardW / 2} y={144} textAnchor="middle" fontSize={14} fontWeight={800} fill={c.text}>
              {c.eq3}
            </text>

            <rect x={x + 10} y={158} width={cardW - 20} height={26} rx={6} fill={c.bg} />
            <text x={x + cardW / 2} y={175} textAnchor="middle" fontSize={11} fontWeight={700} fill={c.text}>
              {c.footer}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Törtes egyenlet szorzása LKKT-val + mínusz előjel a tört előtt
// ─────────────────────────────────────────────────────────────

export function FractionLcmCancelDiagram({
  lcm = 6,
  hideExpanded = false,
  maxWidth = 450,
}: {
  lcm?: number;
  hideExpanded?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `frac-arrow-${uid}`;
  const W = 450;
  const H = 186;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Törtes egyenlet nevezőinek eltüntetése LKKT-val" style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill={PURPLE} />
        </marker>
      </defs>

      {/* Felső sáv: eredeti egyenlet */}
      <rect x={14} y={12} width={346} height={44} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={72} y={39} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        (x + 2) / 3
      </text>
      <rect x={132} y={20} width={22} height={26} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
      <text x={143} y={38} textAnchor="middle" fontSize={15} fontWeight={800} fill="#9f1239">
        −
      </text>
      <text x={208} y={39} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ROSE}>
        (x − 1) / 2
      </text>
      <text x={274} y={39} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        =
      </text>
      <rect x={294} y={20} width={52} height={26} rx={5} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
      <text x={320} y={38} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#92400e">
        1
      </text>

      {/* Szorzás jobb oldalt */}
      <rect x={370} y={16} width={66} height={34} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={403} y={38} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4c1d95">
        / · {lcm}
      </text>

      {/* Nyilak lefelé minden taghoz */}
      <line x1={72} y1={58} x2={72} y2={88} stroke={PURPLE} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={208} y1={58} x2={208} y2={88} stroke={PURPLE} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={320} y1={58} x2={320} y2={88} stroke={PURPLE} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />

      {/* Középső sor: zárójeles szorzás */}
      <rect x={14} y={94} width={422} height={40} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.5} />
      <text x={78} y={119} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        2 · (x + 2)
      </text>
      <text x={202} y={119} textAnchor="middle" fontSize={13} fontWeight={700} fill="#9f1239">
        − 3 · (x − 1)
      </text>
      <text x={282} y={119} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        =
      </text>
      <text x={338} y={119} textAnchor="middle" fontSize={13} fontWeight={700} fill="#92400e">
        6 · 1
      </text>
      <text x={398} y={118} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        (minden tag!)
      </text>

      {/* Alsó figyelmeztetés / felbontott sor */}
      <rect x={14} y={144} width={422} height={32} rx={7} fill={hideExpanded ? SOFT_AMBER : SOFT_ROSE} stroke={hideExpanded ? AMBER : ROSE} strokeWidth={1.4} />
      <text x={225} y={165} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={hideExpanded ? '#92400e' : '#9f1239'}>
        {hideExpanded
          ? 'Figyelem: a mínusz jel a törtvonal előtt az egész számlálóra hat!'
          : 'Vigyázat: −3 · (x − 1) = −3x + 3  (mindkét tag előjele megfordul!)'}
      </text>
    </svg>
  );
}
