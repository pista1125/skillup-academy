import { useId } from 'react';

/** 4.7 Szöveges feladatok egyenlettel – altéma-specifikus SVG-ábrák. */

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
// 1. Az egyenletes modellezés 5 lépése (Szöveg → Jelölés → Egyenlet → Megoldás → Ellenőrzés)
// ─────────────────────────────────────────────────────────────

export function ModelingPipelineFlow({
  highlightStep,
  maxWidth = 470,
}: {
  highlightStep?: 1 | 2 | 3 | 4 | 5;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `mp-arrow-${uid}`;
  const W = 470;
  const H = 152;

  const steps = [
    { num: 1, title: 'Jelölés', sub: 'Legyen x a...', bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { num: 2, title: 'Kifejezések', sub: 'Többi adat x-szel', bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { num: 3, title: 'Egyenlet', sub: 'B. o. = J. o.', bg: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
    { num: 4, title: 'Megoldás', sub: 'x és a kért adat', bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
    { num: 5, title: 'Ellenőrzés', sub: 'A szöveg alapján!', bg: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  ] as const;

  const boxW = 78;
  const gap = 12;
  const x0 = 16;
  const y0 = 26;
  const boxH = 74;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Szöveges feladat megoldásának 5 lépése egyenlettel: jelölés, kifejezések, egyenlet, megoldás, szöveges ellenőrzés"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={SLATE} />
        </marker>
      </defs>

      <text x={W / 2} y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        A szöveges feladat egyenletes megoldásának 5 lépése
      </text>

      {steps.map((s, idx) => {
        const x = x0 + idx * (boxW + gap);
        const isHi = highlightStep === s.num;
        return (
          <g key={s.num}>
            <rect
              x={x}
              y={y0}
              width={boxW}
              height={boxH}
              rx={9}
              fill={s.bg}
              stroke={s.stroke}
              strokeWidth={isHi ? 2.6 : 1.5}
            />
            <circle cx={x + boxW / 2} cy={y0 + 18} r={10} fill={s.stroke} />
            <text x={x + boxW / 2} y={y0 + 22} textAnchor="middle" fontSize={11} fontWeight={800} fill="#ffffff">
              {s.num}
            </text>
            <text x={x + boxW / 2} y={y0 + 44} textAnchor="middle" fontSize={11} fontWeight={800} fill={s.text}>
              {s.title}
            </text>
            <text x={x + boxW / 2} y={y0 + 61} textAnchor="middle" fontSize={8.8} fontWeight={600} fill={SLATE}>
              {s.sub}
            </text>

            {idx < steps.length - 1 && (
              <line
                x1={x + boxW + 1}
                y1={y0 + boxH / 2}
                x2={x + boxW + gap - 2}
                y2={y0 + boxH / 2}
                stroke={SLATE}
                strokeWidth={1.6}
                markerEnd={`url(#${arrowId})`}
              />
            )}
          </g>
        );
      })}

      {/* Visszacsatolás az 5. lépéstől az 1.-ig */}
      <path
        d={`M ${x0 + 4 * (boxW + gap) + boxW / 2} ${y0 + boxH + 4} L ${x0 + 4 * (boxW + gap) + boxW / 2} 122 L ${x0 + boxW / 2} 122 L ${x0 + boxW / 2} ${y0 + boxH + 6}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
      <rect x={115} y={111} width={240} height={24} rx={6} fill="#ffffff" stroke={EMERALD} strokeWidth={1.2} />
      <text x={235} y={127} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#065f46">
        Mindig az eredeti szövegbe helyettesíts vissza!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Szakaszos ábra (1.6) átvezetése egyenletre
// ─────────────────────────────────────────────────────────────

export function TapeToEquationDiagram({
  firstName = 'Peti',
  firstExpr = 'x',
  secondName = 'Anna',
  secondParts = ['x', 'x', '+ 6'],
  totalLabel = '42',
  equationHint = 'x + (2x + 6) = 42',
  hideEquation = false,
  maxWidth = 450,
}: {
  firstName?: string;
  firstExpr?: string;
  secondName?: string;
  secondParts?: string[];
  totalLabel?: string;
  equationHint?: string;
  hideEquation?: boolean;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 166;
  const barX = 82;
  const unitW = 78;
  const barH = 30;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Szakaszos ábra átírása egyenletre"
      style={{ maxWidth }}
    >
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Szakaszos ábra → Egyenlet (híd az 1.6-os módszerből)
      </text>

      {/* Első sor */}
      <text x={14} y={53} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {firstName}:
      </text>
      <rect x={barX} y={32} width={unitW} height={barH} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={barX + unitW / 2} y={52} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4c1d95">
        {firstExpr}
      </text>

      {/* Második sor */}
      <text x={14} y={96} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {secondName}:
      </text>
      {secondParts.map((part, idx) => {
        const isExtra = part.startsWith('+') || part.startsWith('−') || !part.includes('x');
        const w = isExtra ? 64 : unitW;
        const prevW = secondParts
          .slice(0, idx)
          .reduce((acc, p) => acc + ((p.startsWith('+') || p.startsWith('−') || !p.includes('x')) ? 64 : unitW) + 4, 0);
        const x = barX + prevW;
        return (
          <g key={`${part}-${idx}`}>
            <rect
              x={x}
              y={75}
              width={w}
              height={barH}
              rx={6}
              fill={isExtra ? SOFT_AMBER : SOFT_INDIGO}
              stroke={isExtra ? AMBER : INDIGO}
              strokeWidth={1.7}
            />
            <text
              x={x + w / 2}
              y={95}
              textAnchor="middle"
              fontSize={13}
              fontWeight={800}
              fill={isExtra ? '#92400e' : '#312e81'}
            >
              {part}
            </text>
          </g>
        );
      })}

      {/* Jobb oldali kapcsos összegjelző */}
      <path d="M 332 34 Q 344 34 344 46 L 344 61 L 352 68 L 344 75 L 344 90 Q 344 102 332 102" fill="none" stroke={EMERALD} strokeWidth={2} />
      <rect x={358} y={50} width={78} height={36} rx={8} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.7} />
      <text x={397} y={64} textAnchor="middle" fontSize={10} fontWeight={700} fill="#065f46">
        Összesen
      </text>
      <text x={397} y={80} textAnchor="middle" fontSize={14} fontWeight={800} fill="#065f46">
        {totalLabel}
      </text>

      {/* Alsó egyenletsáv */}
      <rect x={28} y={120} width={394} height={34} rx={8} fill={hideEquation ? '#f8fafc' : '#f5f3ff'} stroke={hideEquation ? MUTED : PURPLE} strokeWidth={1.4} />
      <text x={225} y={142} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={hideEquation ? ROSE : '#4c1d95'}>
        {hideEquation ? 'Egyenlet: ?' : `Egyenlet: ${equationHint}`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Egymást követő számok blokkdiagramja
// ─────────────────────────────────────────────────────────────

export function ConsecutiveNumbersDiagram({
  labels = ['n', 'n + 1', 'n + 2'],
  subtitle = 'Egymást követő egész számok (különbség: +1)',
  totalText = 'Összeg = 57',
  hideValues = false,
  maxWidth = 440,
}: {
  labels?: string[];
  subtitle?: string;
  totalText?: string;
  hideValues?: boolean;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 148;
  const count = labels.length;
  const boxW = Math.min(108, Math.floor((W - 60 - (count - 1) * 14) / count));
  const gap = 14;
  const totalW = count * boxW + (count - 1) * gap;
  const x0 = (W - totalW) / 2;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Egymást követő számok jelölése egy ismeretlennel"
      style={{ maxWidth }}
    >
      <text x={W / 2} y={19} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {subtitle}
      </text>

      {labels.map((lbl, i) => {
        const x = x0 + i * (boxW + gap);
        const isFirst = i === 0;
        return (
          <g key={`${lbl}-${i}`}>
            <rect
              x={x}
              y={34}
              width={boxW}
              height={46}
              rx={9}
              fill={isFirst ? LILAC : SOFT_INDIGO}
              stroke={isFirst ? PURPLE : INDIGO}
              strokeWidth={1.7}
            />
            <text x={x + boxW / 2} y={49} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
              {i + 1}. szám
            </text>
            <text x={x + boxW / 2} y={70} textAnchor="middle" fontSize={16} fontWeight={800} fill={isFirst ? '#4c1d95' : '#312e81'}>
              {lbl}
            </text>
          </g>
        );
      })}

      {/* Alsó összegző kapocs */}
      <path
        d={`M ${x0 + 8} 86 Q ${x0 + 8} 96 ${x0 + 18} 96 L ${W / 2 - 7} 96 L ${W / 2} 103 L ${W / 2 + 7} 96 L ${x0 + totalW - 18} 96 Q ${x0 + totalW - 8} 96 ${x0 + totalW - 8} 86`}
        fill="none"
        stroke={EMERALD}
        strokeWidth={1.7}
      />

      <rect x={110} y={108} width={220} height={28} rx={7} fill={hideValues ? '#f8fafc' : SOFT_EMERALD} stroke={hideValues ? SLATE : EMERALD} strokeWidth={1.5} />
      <text x={220} y={127} textAnchor="middle" fontSize={13} fontWeight={800} fill={hideValues ? ROSE : '#065f46'}>
        {hideValues ? 'Számok értéke: ?' : totalText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Törtrészek és maradék egyenletben (szakaszos sáv)
// ─────────────────────────────────────────────────────────────

export function RemainderEquationBar({
  wholeLabel = 'x (teljes út)',
  firstPartLabel = '1/3 · x',
  restHeader = 'Maradék: 2/3 · x',
  secondPartLabel = 'maradék 3/4-e',
  finalKnownLabel = '6 km',
  hideWholeValue = true,
  maxWidth = 460,
}: {
  wholeLabel?: string;
  firstPartLabel?: string;
  restHeader?: string;
  secondPartLabel?: string;
  finalKnownLabel?: string;
  hideWholeValue?: boolean;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 160;
  const x0 = 20;
  const totalW = 420;
  const w1 = 140; // 1/3
  const wRest = totalW - w1; // 2/3
  const w2 = 210; // maradék 3/4-e (2/3 * 3/4 = 1/2)
  const w3 = wRest - w2; // maradék 1/4-e (1/6)

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Törtrészek és maradék ábrázolása egyenlet felírásához"
      style={{ maxWidth }}
    >
      {/* Felső teljes sáv jelölése */}
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
        {hideWholeValue ? wholeLabel : wholeLabel}
      </text>
      <path d={`M ${x0} 32 Q ${x0} 24 ${x0 + 10} 24 L ${W / 2 - 6} 24 L ${W / 2} 19 L ${W / 2 + 6} 24 L ${x0 + totalW - 10} 24 Q ${x0 + totalW} 24 ${x0 + totalW} 32`} fill="none" stroke={PURPLE} strokeWidth={1.5} />

      {/* 1. rész */}
      <rect x={x0} y={40} width={w1} height={48} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={x0 + w1 / 2} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        1. nap / 1. rész
      </text>
      <text x={x0 + w1 / 2} y={78} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4c1d95">
        {firstPartLabel}
      </text>

      {/* 2. rész (maradék törtrésze) */}
      <rect x={x0 + w1 + 3} y={40} width={w2 - 3} height={48} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={x0 + w1 + w2 / 2} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        2. nap / 2. rész
      </text>
      <text x={x0 + w1 + w2 / 2} y={78} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#312e81">
        {secondPartLabel}
      </text>

      {/* 3. rész (végső maradék) */}
      <rect x={x0 + w1 + w2 + 3} y={40} width={w3 - 3} height={48} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
      <text x={x0 + w1 + w2 + w3 / 2} y={60} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#065f46">
        Maradt
      </text>
      <text x={x0 + w1 + w2 + w3 / 2} y={78} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
        {finalKnownLabel}
      </text>

      {/* Alsó kapocs a maradék alá */}
      <path
        d={`M ${x0 + w1 + 4} 95 Q ${x0 + w1 + 4} 105 ${x0 + w1 + 14} 105 L ${x0 + w1 + wRest / 2 - 6} 105 L ${x0 + w1 + wRest / 2} 112 L ${x0 + w1 + wRest / 2 + 6} 105 L ${x0 + totalW - 10} 105 Q ${x0 + totalW} 105 ${x0 + totalW} 95`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={1.6}
      />
      <rect x={x0 + w1 + 28} y={117} width={wRest - 56} height={28} rx={7} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.3} />
      <text x={x0 + w1 + wRest / 2} y={136} textAnchor="middle" fontSize={12} fontWeight={700} fill="#312e81">
        {restHeader}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Életkoros eltolás idővonala (mindkét ember ugyanannyit öregszik!)
// ─────────────────────────────────────────────────────────────

export function AgeShiftTimeline({
  person1 = 'Fiú',
  person2 = 'Apa',
  now1 = 'x',
  now2 = '3x',
  shiftLabel = '+6 év múlva',
  future1 = 'x + 6',
  future2 = '3x + 6',
  relationNote = 'A korkülönbség állandó, és mindkét életkorhoz +6 év adódik!',
  maxWidth = 460,
}: {
  person1?: string;
  person2?: string;
  now1?: string;
  now2?: string;
  shiftLabel?: string;
  future1?: string;
  future2?: string;
  relationNote?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `age-arrow-${uid}`;
  const W = 460;
  const H = 162;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Életkorok eltolása az időben: mindkét személy ugyanannyi évet öregszik"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={AMBER} />
        </marker>
      </defs>

      {/* Bal kártya: Most */}
      <rect x={16} y={14} width={154} height={96} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={93} y={34} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
        Most (jelenleg)
      </text>
      <rect x={28} y={44} width={130} height={24} rx={5} fill="#ffffff" stroke={PURPLE} strokeWidth={1} />
      <text x={93} y={60} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {person1}: {now1}
      </text>
      <rect x={28} y={74} width={130} height={24} rx={5} fill="#ffffff" stroke={PURPLE} strokeWidth={1} />
      <text x={93} y={90} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {person2}: {now2}
      </text>

      {/* Középső nyilak */}
      <line x1={176} y1={56} x2={278} y2={56} stroke={AMBER} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
      <line x1={176} y1={86} x2={278} y2={86} stroke={AMBER} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
      <rect x={184} y={24} width={92} height={22} rx={6} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x={230} y={39} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        {shiftLabel}
      </text>

      {/* Jobb kártya: Később / Korábban */}
      <rect x={288} y={14} width={156} height={96} rx={10} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={366} y={34} textAnchor="middle" fontSize={12} fontWeight={800} fill="#312e81">
        {shiftLabel}
      </text>
      <rect x={300} y={44} width={132} height={24} rx={5} fill="#ffffff" stroke={INDIGO} strokeWidth={1} />
      <text x={366} y={60} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {person1}: {future1}
      </text>
      <rect x={300} y={74} width={132} height={24} rx={5} fill="#ffffff" stroke={INDIGO} strokeWidth={1} />
      <text x={366} y={90} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {person2}: {future2}
      </text>

      {/* Alsó figyelmeztető sáv */}
      <rect x={24} y={122} width={412} height={28} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.3} />
      <text x={230} y={140} textAnchor="middle" fontSize={11} fontWeight={700} fill="#065f46">
        {relationNote}
      </text>
    </svg>
  );
}
