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
  /** 'rewrite': átírás (zárójelbontás, összevonás), nem mérlegelv-lépés: nincs „/” előtte, borostyán színű */
  opKind?: 'balance' | 'rewrite';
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
                <rect
                  x={302}
                  y={y + 3}
                  width={122}
                  height={26}
                  rx={6}
                  fill={st.opKind === 'rewrite' ? SOFT_AMBER : SOFT_INDIGO}
                  stroke={st.opKind === 'rewrite' ? AMBER : INDIGO}
                  strokeWidth={1.3}
                />
                <text x={363} y={y + 20} textAnchor="middle" fontSize={st.opKind === 'rewrite' ? 11.5 : 12} fontWeight={700} fill={st.opKind === 'rewrite' ? '#92400e' : '#312e81'}>
                  {st.opKind === 'rewrite' ? st.op : `/ ${st.op}`}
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
      badge: '0 · x = −5',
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

// ─────────────────────────────────────────────────────────────
// 5. Csomagolás: az ismeretlen a műveletek „rétegei” alatt
// ─────────────────────────────────────────────────────────────

const LAYER_TONES = [
  { fill: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
  { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
  { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
];

/**
 * Az ismeretlen „becsomagolva”: `layers` a műveletek a végrehajtás sorrendjében
 * (a belső réteg az első művelet). Az `unwrap` a kicsomagolás lépései a külső rétegtől befelé.
 */
export function WrappingLayers({
  layers,
  result,
  unwrap,
  unknownLabel = 'x',
  maxWidth = 440,
}: {
  layers: string[];
  result: string;
  unwrap?: { op: string; value: string }[];
  unknownLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `wrap-arrow-${uid}`;
  const W = 440;
  const n = layers.length;
  const boxX = 10;
  const boxY = 30;
  const boxW = 236;
  const coreH = 32;
  const band = 22;
  const bottom = 10;
  const inset = 16;
  const outerH = coreH + n * (band + bottom);
  const H = boxY + outerH + 30;
  const tone = (d: number) => LAYER_TONES[d % LAYER_TONES.length];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Az ismeretlen becsomagolva a műveletek rétegeibe, és a kicsomagolás visszafelé" style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill={ROSE} />
        </marker>
      </defs>
      <text x={boxX} y={19} fontSize={11.5} fontWeight={700} fill={MUTED}>
        Becsomagolva (a műveletek sorrendjében)
      </text>
      {layers.map((_, d) => {
        const op = layers[n - 1 - d];
        const t = tone(d);
        const x = boxX + d * inset;
        const y = boxY + d * band;
        const w = boxW - 2 * d * inset;
        const h = outerH - d * (band + bottom);
        return (
          <g key={`layer-${d}`}>
            <rect x={x} y={y} width={w} height={h} rx={9} fill={t.fill} stroke={t.stroke} strokeWidth={1.7} />
            <text x={x + 10} y={y + 15} fontSize={11.5} fontWeight={800} fill={t.text}>
              {`${n - d}. művelet: ${op}`}
            </text>
          </g>
        );
      })}
      <rect
        x={boxX + n * inset}
        y={boxY + n * band}
        width={boxW - 2 * n * inset}
        height={coreH}
        rx={7}
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth={1.8}
      />
      <text x={boxX + boxW / 2} y={boxY + n * band + 21} textAnchor="middle" fontSize={15} fontWeight={800} fill="#4c1d95">
        {unknownLabel}
      </text>
      <text x={boxX + boxW + 12} y={boxY + outerH / 2 + 7} fontSize={19} fontWeight={800} fill={SLATE}>
        {`= ${result}`}
      </text>

      {unwrap && (
        <g>
          <text x={371} y={19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
            Kicsomagolás
          </text>
          {unwrap.map((u, i) => {
            const t = tone(i);
            const y = boxY + i * 40;
            return (
              <g key={`un-${i}`}>
                <rect x={318} y={y} width={106} height={28} rx={7} fill={t.fill} stroke={t.stroke} strokeWidth={1.5} />
                <text x={371} y={y + 19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={t.text}>
                  {`${u.op}  →  ${u.value}`}
                </text>
                {i < unwrap.length - 1 && (
                  <line x1={371} y1={y + 29} x2={371} y2={y + 38} stroke={ROSE} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
                )}
              </g>
            );
          })}
        </g>
      )}
      <text x={W / 2} y={H - 9} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Kicsomagolni a legkülső réteggel kezdjük, az ellentétes művelettel.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Mérlegsor: a mérlegelv lépései kis mérlegeken
// ─────────────────────────────────────────────────────────────

export interface BalanceSeqStep {
  /** [ismeretlenek száma, állandó] a bal serpenyőben */
  left: [number, number];
  /** [ismeretlenek száma, állandó] a jobb serpenyőben */
  right: [number, number];
  equation: string;
  /** a következő sorhoz vezető művelet (az utolsó sornál nincs) */
  op?: string;
}

function MiniPan({ cx, panY, unknowns, constant, unknownLabel }: { cx: number; panY: number; unknowns: number; constant: number; unknownLabel: string }) {
  const items: { isX: boolean; label: string }[] = [];
  for (let i = 0; i < unknowns; i += 1) items.push({ isX: true, label: unknownLabel });
  if (constant !== 0) items.push({ isX: false, label: `${constant}` });
  const bw = 19;
  const bh = 18;
  const gap = 3;
  const rows: (typeof items)[] = [];
  for (let i = 0; i < items.length; i += 3) rows.push(items.slice(i, i + 3));
  return (
    <g>
      {rows.map((row, r) => {
        const total = row.length * bw + (row.length - 1) * gap;
        return row.map((it, c) => {
          const x = cx - total / 2 + c * (bw + gap);
          const y = panY - 2 - bh - r * (bh + gap);
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={y} width={bw} height={bh} rx={4} fill={it.isX ? LILAC : SOFT_INDIGO} stroke={it.isX ? PURPLE : INDIGO} strokeWidth={1.3} />
              <text x={x + bw / 2} y={y + 13} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={it.isX ? '#4c1d95' : '#312e81'}>
                {it.label}
              </text>
            </g>
          );
        });
      })}
    </g>
  );
}

export function BalanceSequence({
  steps,
  unknownLabel = 'x',
  maxWidth = 440,
}: {
  steps: BalanceSeqStep[];
  unknownLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `bseq-arrow-${uid}`;
  const W = 440;
  const rowH = 88;
  const H = steps.length * rowH + 6;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A mérlegelv lépései egymás alatti kis mérlegeken" style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill={INDIGO} />
        </marker>
      </defs>
      {steps.map((st, i) => {
        const oy = 6 + i * rowH;
        const ox = 8;
        const lx = ox + 42;
        const rx = ox + 128;
        const beamY = oy + 12;
        const panY = oy + 62;
        const isLast = i === steps.length - 1;
        return (
          <g key={`bs-${i}`}>
            <rect x={ox - 4} y={oy - 2} width={W - 8} height={rowH - 8} rx={9} fill={isLast ? SOFT_EMERALD : '#f8fafc'} stroke={isLast ? EMERALD : '#e2e8f0'} strokeWidth={1.2} />
            <polygon points={`${ox + 79},${oy + 74} ${ox + 91},${oy + 74} ${ox + 87},${beamY + 2} ${ox + 83},${beamY + 2}`} fill={MUTED} />
            <rect x={ox + 65} y={oy + 72} width={40} height={5} rx={2.5} fill={SLATE} />
            <line x1={lx} y1={beamY} x2={rx} y2={beamY} stroke={SLATE} strokeWidth={3} strokeLinecap="round" />
            <circle cx={ox + 85} cy={beamY} r={3.5} fill={PURPLE} />
            {[lx, rx].map((cx) => (
              <g key={cx}>
                <line x1={cx} y1={beamY} x2={cx - 36} y2={panY} stroke={MUTED} strokeWidth={1} />
                <line x1={cx} y1={beamY} x2={cx + 36} y2={panY} stroke={MUTED} strokeWidth={1} />
                <path d={`M ${cx - 38} ${panY} Q ${cx} ${panY + 9} ${cx + 38} ${panY} Z`} fill="#e2e8f0" stroke={SLATE} strokeWidth={1.3} />
              </g>
            ))}
            <MiniPan cx={lx} panY={panY} unknowns={st.left[0]} constant={st.left[1]} unknownLabel={unknownLabel} />
            <MiniPan cx={rx} panY={panY} unknowns={st.right[0]} constant={st.right[1]} unknownLabel={unknownLabel} />
            <text x={268} y={oy + 44} textAnchor="middle" fontSize={14} fontWeight={800} fill={isLast ? '#065f46' : SLATE}>
              {st.equation}
            </text>
            {st.op && (
              <g>
                <rect x={348} y={oy + 28} width={80} height={26} rx={6} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
                <text x={388} y={oy + 45} textAnchor="middle" fontSize={12} fontWeight={800} fill="#92400e">
                  {`/ ${st.op}`}
                </text>
                <line x1={388} y1={oy + 56} x2={388} y2={oy + rowH - 2} stroke={INDIGO} strokeWidth={1.5} markerEnd={`url(#${arrowId})`} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Miért nem szabad 0-val szorozni vagy osztani?
// ─────────────────────────────────────────────────────────────

export function ZeroOperationTrap({ maxWidth = 440 }: { maxWidth?: number }) {
  const W = 440;
  const H = 212;
  const cards = [
    {
      x: 8,
      title: 'Szorzás 0-val: / · 0',
      bg: SOFT_ROSE,
      stroke: ROSE,
      text: '#9f1239',
      rows: [
        { from: '3 = 5', fromNote: 'hamis', to: '0 = 0', toNote: 'igaz?!' },
        { from: 'x = 4', fromNote: '1 megoldás', to: '0 = 0', toNote: 'minden szám?!' },
      ],
      footer: 'Minden különbség eltűnik.',
    },
    {
      x: 228,
      title: 'Osztás 0-val: / : 0',
      bg: SOFT_AMBER,
      stroke: AMBER,
      text: '#92400e',
      rows: [
        { from: '12 : 0 = ?', fromNote: '', to: '? · 0 = 12', toNote: 'nincs ilyen' },
        { from: '0 : 0 = ?', fromNote: '', to: '? · 0 = 0', toNote: 'bármi lehet' },
      ],
      footer: 'Nincs értelmezve.',
    },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Mi történik, ha egy egyenletet 0-val szorzunk vagy osztunk" style={{ maxWidth }}>
      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y={8} width={204} height={196} rx={10} fill="#ffffff" stroke={c.stroke} strokeWidth={1.7} />
          <rect x={c.x} y={8} width={204} height={32} rx={10} fill={c.bg} />
          <rect x={c.x} y={30} width={204} height={10} fill={c.bg} />
          <text x={c.x + 102} y={29} textAnchor="middle" fontSize={13} fontWeight={800} fill={c.text}>
            {c.title}
          </text>
          {c.rows.map((r, i) => {
            const y = 52 + i * 60;
            return (
              <g key={`${c.title}-${i}`}>
                <text x={c.x + 102} y={y + 14} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
                  {r.fromNote ? `${r.from}   (${r.fromNote})` : r.from}
                </text>
                <text x={c.x + 102} y={y + 31} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
                  ↓
                </text>
                <text x={c.x + 102} y={y + 48} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={c.text}>
                  {`${r.to}   (${r.toNote})`}
                </text>
              </g>
            );
          })}
          <rect x={c.x + 12} y={170} width={180} height={24} rx={6} fill={c.bg} />
          <text x={c.x + 102} y={186} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={c.text}>
            {c.footer}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Két oszlop összevetése (két megoldási út, illetve B.o. és J.o. ellenőrzése)
// ─────────────────────────────────────────────────────────────

export function TwoColumnCompare({
  title,
  left,
  right,
  result,
  resultTone = 'ok',
  ariaLabel = 'Két oszlop összevetése',
  maxWidth = 440,
}: {
  title?: string;
  left: { title: string; lines: string[] };
  right: { title: string; lines: string[] };
  result?: string;
  resultTone?: 'ok' | 'bad' | 'neutral';
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const top = title ? 30 : 6;
  const lineH = 25;
  const n = Math.max(left.lines.length, right.lines.length);
  const colH = 34 + n * lineH + 8;
  const H = top + colH + (result ? 46 : 8);
  const rt =
    resultTone === 'ok'
      ? { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' }
      : resultTone === 'bad'
        ? { fill: SOFT_ROSE, stroke: ROSE, text: '#9f1239' }
        : { fill: SOFT_AMBER, stroke: AMBER, text: '#92400e' };
  const cols = [
    { x: 8, data: left, bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { x: 228, data: right, bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      {cols.map((c) => (
        <g key={c.x}>
          <rect x={c.x} y={top} width={204} height={colH} rx={9} fill="#ffffff" stroke={c.stroke} strokeWidth={1.5} />
          <rect x={c.x} y={top} width={204} height={28} rx={9} fill={c.bg} />
          <rect x={c.x} y={top + 18} width={204} height={10} fill={c.bg} />
          <text x={c.x + 102} y={top + 19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={c.text}>
            {c.data.title}
          </text>
          {c.data.lines.map((ln, i) => (
            <text key={`${c.x}-${i}`} x={c.x + 102} y={top + 50 + i * lineH} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>
              {ln}
            </text>
          ))}
        </g>
      ))}
      {result && (
        <g>
          <rect x={110} y={top + colH + 10} width={220} height={30} rx={8} fill={rt.fill} stroke={rt.stroke} strokeWidth={1.6} />
          <text x={220} y={top + colH + 30} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={rt.text}>
            {result}
          </text>
        </g>
      )}
    </svg>
  );
}
