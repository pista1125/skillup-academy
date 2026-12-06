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

// ─────────────────────────────────────────────────────────────
// 6. Szöveg → matematika fordítókártya (mondatonként)
// ─────────────────────────────────────────────────────────────

export function SentenceToEquation({
  title = 'A szöveg mondatai és a matematikai alakjuk',
  rows = [
    { text: 'Gondoltam egy számra.', math: 'x' },
    { text: 'Megszoroztam 3-mal,', math: '3x' },
    { text: 'majd kivontam belőle 5-öt.', math: '3x − 5' },
    { text: 'Így 31-et kaptam.', math: '3x − 5 = 31' },
  ],
  maxWidth = 460,
}: {
  title?: string;
  rows?: { text: string; math: string }[];
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `ste-arrow-${uid}`;
  const W = 460;
  const rowH = 34;
  const y0 = 30;
  const H = y0 + rows.length * rowH + 8;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Szöveges mondatok átírása matematikai kifejezésekké, soronként" style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={AMBER} />
        </marker>
      </defs>
      <text x={W / 2} y={17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>
      {rows.map((r, i) => {
        const y = y0 + i * rowH;
        const last = i === rows.length - 1;
        return (
          <g key={i}>
            <rect x={12} y={y} width={262} height={rowH - 8} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
            <text x={22} y={y + 17} fontSize={11.5} fontWeight={600} fill="#4c1d95">
              {r.text}
            </text>
            <line x1={280} y1={y + 13} x2={312} y2={y + 13} stroke={AMBER} strokeWidth={2} markerEnd={`url(#${arrowId})`} />
            <rect x={318} y={y} width={130} height={rowH - 8} rx={6} fill={last ? SOFT_EMERALD : SOFT_INDIGO} stroke={last ? EMERALD : INDIGO} strokeWidth={1.3} />
            <text x={383} y={y + 18} textAnchor="middle" fontSize={13} fontWeight={800} fill={last ? '#065f46' : '#312e81'}>
              {r.math}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Mi legyen az x? Két választás összevetése
// ─────────────────────────────────────────────────────────────

export function ChooseXCompare({ maxWidth = 460 }: { maxWidth?: number }) {
  const W = 460;
  const H = 196;
  const cards = [
    {
      x: 10,
      head: 'x = Peti pénze (a legkisebb)',
      rows: [
        ['Peti', 'x'],
        ['Anna (3-szor annyi)', '3x'],
        ['Bori (Annánál 4-gyel több)', '3x + 4'],
      ],
      foot: 'Csupa egész együttható',
      stroke: EMERALD,
      bg: SOFT_EMERALD,
      text: '#065f46',
    },
    {
      x: 236,
      head: 'x = Anna pénze',
      rows: [
        ['Peti (Anna harmada)', 'x : 3'],
        ['Anna', 'x'],
        ['Bori (Annánál 4-gyel több)', 'x + 4'],
      ],
      foot: 'Tört jelenik meg: x : 3',
      stroke: AMBER,
      bg: SOFT_AMBER,
      text: '#92400e',
    },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Két lehetséges választás az ismeretlenre: a legkisebb mennyiség választása egész kifejezéseket ad, a nagyobbé törtet" style={{ maxWidth }}>
      {cards.map((c) => (
        <g key={c.head}>
          <rect x={c.x} y={8} width={214} height={180} rx={10} fill="#ffffff" stroke={c.stroke} strokeWidth={1.6} />
          <rect x={c.x} y={8} width={214} height={30} rx={10} fill={c.bg} stroke={c.stroke} strokeWidth={1.6} />
          <text x={c.x + 107} y={28} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={c.text}>
            {c.head}
          </text>
          {c.rows.map(([who, expr], i) => (
            <g key={who}>
              <text x={c.x + 10} y={64 + i * 34} fontSize={10.5} fontWeight={600} fill={SLATE}>
                {who}
              </text>
              <rect x={c.x + 150} y={48 + i * 34} width={56} height={24} rx={5} fill={i === 1 && c.x > 100 ? LILAC : i === 0 && c.x < 100 ? LILAC : SOFT_INDIGO} stroke={INDIGO} strokeWidth={1} />
              <text x={c.x + 178} y={65 + i * 34} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#312e81">
                {expr}
              </text>
            </g>
          ))}
          <rect x={c.x + 12} y={152} width={190} height={26} rx={6} fill={c.bg} stroke={c.stroke} strokeWidth={1.2} />
          <text x={c.x + 107} y={169} textAnchor="middle" fontSize={11} fontWeight={700} fill={c.text}>
            {c.foot}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Adattáblázat a modellezéshez (ki/mi, most, később, kifejezés)
// ─────────────────────────────────────────────────────────────

export function ModelTable({
  title,
  headers,
  rows,
  colWidths,
  note,
  ariaLabel = 'Adattáblázat: a szöveg adatai x-szel kifejezve',
  maxWidth = 460,
}: {
  title?: string;
  headers: string[];
  rows: string[][];
  colWidths?: number[];
  note?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const x0 = 10;
  const tw = W - 2 * x0;
  const n = headers.length;
  const widths = colWidths ?? [tw * 0.3, ...Array(n - 1).fill((tw * 0.7) / (n - 1))];
  const xs = widths.reduce<number[]>((acc, w, i) => [...acc, acc[i] + w], [x0]);
  const top = title ? 28 : 8;
  const rowH = 30;
  const tableH = rowH * (rows.length + 1);
  const H = top + tableH + (note ? 44 : 10);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {title && (
        <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      <rect x={x0} y={top} width={tw} height={tableH} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <rect x={x0} y={top} width={tw} height={rowH} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.4} />
      {headers.map((h, j) => (
        <text key={`h${j}`} x={xs[j] + widths[j] / 2} y={top + 19} textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
          {h}
        </text>
      ))}
      {rows.map((r, i) => {
        const y = top + rowH * (i + 1);
        return (
          <g key={`r${i}`}>
            <line x1={x0} y1={y} x2={x0 + tw} y2={y} stroke="#c7d2fe" strokeWidth={1} />
            {r.map((cell, j) => {
              const unknown = cell.includes('?');
              const isX = /x|n/.test(cell) && j > 0;
              return (
                <text
                  key={`c${j}`}
                  x={xs[j] + widths[j] / 2}
                  y={y + 20}
                  textAnchor="middle"
                  fontSize={j === 0 ? 11.5 : 12.5}
                  fontWeight={j === 0 ? 700 : 800}
                  fill={unknown ? ROSE : j === 0 ? SLATE : isX ? '#4c1d95' : SLATE}
                >
                  {cell}
                </text>
              );
            })}
          </g>
        );
      })}
      {xs.slice(1, -1).map((x, j) => (
        <line key={`v${j}`} x1={x} y1={top} x2={x} y2={top + tableH} stroke="#c7d2fe" strokeWidth={1} />
      ))}
      {note && (
        <g>
          <rect x={x0 + 10} y={top + tableH + 8} width={tw - 20} height={28} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.3} />
          <text x={W / 2} y={top + tableH + 26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#065f46">
            {note}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Átpakolás: ugyanannyi kerül át, az egyik csökken, a másik nő
// ─────────────────────────────────────────────────────────────

export function TransferBalance({
  nameA = 'A polc',
  nameB = 'B polc',
  beforeA = 'a',
  beforeB = 'b',
  amount = '6',
  afterA = 'a − 6',
  afterB = 'b + 6',
  note = 'A különbség egyszerre 2 · 6 = 12-vel változik!',
  maxWidth = 460,
}: {
  nameA?: string;
  nameB?: string;
  beforeA?: string;
  beforeB?: string;
  amount?: string;
  afterA?: string;
  afterB?: string;
  note?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `tb-arrow-${uid}`;
  const W = 460;
  const H = 168;
  const card = (x: number, head: string, a: string, b: string, bg: string, stroke: string, text: string) => (
    <g>
      <rect x={x} y={10} width={150} height={104} rx={10} fill={bg} stroke={stroke} strokeWidth={1.7} />
      <text x={x + 75} y={30} textAnchor="middle" fontSize={12} fontWeight={800} fill={text}>
        {head}
      </text>
      <rect x={x + 10} y={42} width={130} height={26} rx={5} fill="#ffffff" stroke={stroke} strokeWidth={1} />
      <text x={x + 75} y={60} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {nameA}: {a}
      </text>
      <rect x={x + 10} y={78} width={130} height={26} rx={5} fill="#ffffff" stroke={stroke} strokeWidth={1} />
      <text x={x + 75} y={96} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {nameB}: {b}
      </text>
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Átpakolás: az egyik helyről elvett mennyiség a másikhoz adódik" style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={AMBER} />
        </marker>
      </defs>
      {card(14, 'Előtte', beforeA, beforeB, LILAC, PURPLE, '#4c1d95')}
      {card(296, 'Utána', afterA, afterB, SOFT_INDIGO, INDIGO, '#312e81')}
      <line x1={170} y1={55} x2={290} y2={55} stroke={AMBER} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
      <line x1={170} y1={91} x2={290} y2={91} stroke={AMBER} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
      <rect x={196} y={33} width={68} height={18} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1} />
      <text x={230} y={46} textAnchor="middle" fontSize={11} fontWeight={800} fill="#9f1239">
        − {amount}
      </text>
      <rect x={196} y={96} width={68} height={18} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1} />
      <text x={230} y={109} textAnchor="middle" fontSize={11} fontWeight={800} fill="#065f46">
        + {amount}
      </text>
      <rect x={24} y={128} width={412} height={28} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
      <text x={230} y={146} textAnchor="middle" fontSize={11} fontWeight={700} fill="#92400e">
        {note}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 10. Ellenőrzés: egyenletbe vagy a szövegbe?
// ─────────────────────────────────────────────────────────────

export function CheckTextVsEquation({ maxWidth = 460 }: { maxWidth?: number }) {
  const W = 460;
  const H = 236;
  const lines = (x: number, ys: number[], items: string[], fill: string) =>
    items.map((t, i) => (
      <text key={t} x={x} y={ys[i]} fontSize={11} fontWeight={i === items.length - 1 ? 800 : 600} fill={i === items.length - 1 ? fill : SLATE}>
        {t}
      </text>
    ));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Hibás egyenlet: a saját egyenletébe visszahelyettesítve igaznak tűnik, a szövegbe visszaolvasva kiderül a hiba" style={{ maxWidth }}>
      <rect x={10} y={6} width={440} height={44} rx={8} fill="#f8fafc" stroke={MUTED} strokeWidth={1.2} />
      <text x={230} y={24} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Dóri 6-tal kevesebb matricát gyűjtött, mint Bence kétszerese.
      </text>
      <text x={230} y={41} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Együtt 36 matricájuk van. Hibás felírás: Dóri = 2x + 6
      </text>

      <rect x={10} y={60} width={214} height={168} rx={10} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.5} />
      <text x={117} y={80} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#9f1239">
        Ellenőrzés az egyenletbe
      </text>
      {lines(22, [104, 126, 148, 170, 210], ['x + (2x + 6) = 36', '3x = 30, x = 10', 'Bence 10, Dóri 2 · 10 + 6 = 26', '10 + 26 = 36 ✓', 'Igaznak látszik, mégis rossz!'], ROSE)}

      <rect x={236} y={60} width={214} height={168} rx={10} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.5} />
      <text x={343} y={80} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#065f46">
        Ellenőrzés a szövegben
      </text>
      {lines(248, [104, 126, 148, 170, 210], ['Bence 10 matricát gyűjtött.', 'Kétszerese 20, ennél 6-tal', 'kevesebb: 20 − 6 = 14.', 'Dóri viszont 26-ot kapott ✗', 'A szöveg leleplezi a hibát.'], EMERALD)}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 11. Kétjegyű szám helyiértékei egy ismeretlennel
// ─────────────────────────────────────────────────────────────

export function PlaceValueDigits({
  tens = 'x',
  ones = '9 − x',
  value = '10x + (9 − x)',
  example = 'Például: 47 = 10 · 4 + 7, nem 4 + 7',
  maxWidth = 440,
}: {
  tens?: string;
  ones?: string;
  value?: string;
  example?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 168;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kétjegyű szám értéke: a tízes jegy tízszer annyit ér, mint az egyes jegy" style={{ maxWidth }}>
      <text x={W / 2} y={17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        A számjegy értéke a helyétől függ
      </text>
      <rect x={110} y={28} width={100} height={52} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={160} y={44} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        tízesek helye
      </text>
      <text x={160} y={68} textAnchor="middle" fontSize={17} fontWeight={800} fill="#4c1d95">
        {tens}
      </text>
      <rect x={230} y={28} width={100} height={52} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={280} y={44} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        egyesek helye
      </text>
      <text x={280} y={68} textAnchor="middle" fontSize={17} fontWeight={800} fill="#312e81">
        {ones}
      </text>
      <text x={160} y={100} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={PURPLE}>
        × 10
      </text>
      <text x={280} y={100} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={INDIGO}>
        × 1
      </text>
      <rect x={70} y={108} width={300} height={28} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.4} />
      <text x={220} y={127} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
        A szám értéke: {value}
      </text>
      <text x={220} y={156} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        {example}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 12. Téglalap kerülete: a két szomszédos oldal a félkerület
// ─────────────────────────────────────────────────────────────

export function RectangleHalfPerimeter({
  shortLabel = 'x',
  longLabel = '3x − 5',
  halfLabel = 'x + (3x − 5) = K : 2',
  maxWidth = 420,
}: {
  shortLabel?: string;
  longLabel?: string;
  halfLabel?: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 196;
  const rx = 70;
  const ry = 40;
  const rw = 240;
  const rh = 96;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Téglalap: a hosszabb és a rövidebb oldal összege a kerület fele" style={{ maxWidth }}>
      <rect x={rx} y={ry} width={rw} height={rh} fill="#f8fafc" stroke={SLATE} strokeWidth={1.6} />
      {/* felső és jobb oldal kiemelve: ez a félkerület */}
      <path d={`M ${rx} ${ry} L ${rx + rw} ${ry} L ${rx + rw} ${ry + rh}`} fill="none" stroke={ROSE} strokeWidth={4} />
      <text x={rx + rw / 2} y={ry - 10} textAnchor="middle" fontSize={13} fontWeight={800} fill="#9f1239">
        {longLabel}
      </text>
      <text x={rx + rw + 10} y={ry + rh / 2 + 5} fontSize={13} fontWeight={800} fill="#9f1239">
        {shortLabel}
      </text>
      <text x={rx + rw / 2} y={ry + rh + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
        {longLabel}
      </text>
      <text x={rx - 10} y={ry + rh / 2 + 5} textAnchor="end" fontSize={12} fontWeight={700} fill={MUTED}>
        {shortLabel}
      </text>
      <rect x={40} y={160} width={340} height={28} rx={7} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.3} />
      <text x={210} y={179} textAnchor="middle" fontSize={12} fontWeight={800} fill="#9f1239">
        Piros út = félkerület: {halfLabel}
      </text>
    </svg>
  );
}
