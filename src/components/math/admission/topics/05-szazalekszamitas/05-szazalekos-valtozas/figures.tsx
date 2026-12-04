import { useId } from 'react';

/** 5.5 Százalékos változás: növekedés, csökkenés, akció – altéma-specifikus SVG-ábrák. */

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
// 1. PriceChangeBar: Eredeti ár (100%) vs. megváltozott ár (100% ± p%)
// ─────────────────────────────────────────────────────────────

export function PriceChangeBar({
  direction = 'decrease',
  percent = 20,
  originalLabel = '10 000 Ft',
  newLabel = '8 000 Ft',
  diffLabel = '−2 000 Ft',
  title = 'Százalékos csökkenés: az eredeti ár mindig 100%',
  hideUnknown,
  maxWidth = 460,
}: {
  direction?: 'increase' | 'decrease';
  percent?: number;
  originalLabel?: string;
  newLabel?: string;
  diffLabel?: string;
  title?: string;
  hideUnknown?: 'original' | 'new' | 'percent' | 'diff' | boolean;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 172;
  const x0 = 24;
  const baseW = 280; // 100% sávszélesség
  const isInc = direction === 'increase';
  const clampedP = Math.max(5, Math.min(80, percent));
  const deltaW = Math.round((baseW * clampedP) / 100);
  const newW = isInc ? baseW + Math.min(deltaW, 130) : baseW - deltaW;
  const displayPercent = hideUnknown === 'percent' || hideUnknown === true ? '?' : `${percent}`;
  const displayOrig = hideUnknown === 'original' || hideUnknown === true ? '?' : originalLabel;
  const displayNew = hideUnknown === 'new' || hideUnknown === true ? '?' : newLabel;
  const displayDiff = hideUnknown === 'diff' || hideUnknown === true ? '?' : diffLabel;

  const newPercentText = hideUnknown === 'percent' || hideUnknown === true
    ? (isInc ? '100% + ?%' : '100% − ?%')
    : `${isInc ? 100 + percent : 100 - percent}%`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Árváltozás sávdiagramja: eredeti ár 100% és új ár ${newPercentText}`}
      style={{ maxWidth }}
    >
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Felső sáv: Eredeti ár (100%) */}
      <text x={x0} y={40} fontSize={11} fontWeight={700} fill={PURPLE}>
        Eredeti ár (100%)
      </text>
      <rect x={x0} y={46} width={baseW} height={32} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={x0 + baseW / 2} y={67} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4c1d95">
        {displayOrig}
      </text>
      <rect x={x0 + baseW + 10} y={48} width={120} height={28} rx={6} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.1} />
      <text x={x0 + baseW + 70} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#4c1d95">
        Alap = 100%
      </text>

      {/* Alsó sáv: Megváltozott ár */}
      <text x={x0} y={100} fontSize={11} fontWeight={700} fill={isInc ? EMERALD : INDIGO}>
        Új ár ({newPercentText})
      </text>

      {isInc ? (
        <>
          <rect x={x0} y={106} width={baseW} height={32} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
          <text x={x0 + baseW / 2} y={127} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#312e81">
            100% ({displayOrig})
          </text>
          <rect
            x={x0 + baseW + 2}
            y={106}
            width={newW - baseW}
            height={32}
            rx={7}
            fill={SOFT_EMERALD}
            stroke={EMERALD}
            strokeWidth={1.8}
          />
          <text
            x={x0 + baseW + 2 + (newW - baseW) / 2}
            y={126}
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill="#065f46"
          >
            +{displayPercent}%
          </text>
        </>
      ) : (
        <>
          <rect x={x0} y={106} width={newW} height={32} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.8} />
          <text x={x0 + newW / 2} y={127} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#312e81">
            {displayNew}
          </text>
          <rect
            x={x0 + newW + 3}
            y={106}
            width={deltaW - 3}
            height={32}
            rx={7}
            fill={SOFT_ROSE}
            stroke={ROSE}
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />
          <text
            x={x0 + newW + 3 + (deltaW - 3) / 2}
            y={126}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={800}
            fill="#9f1239"
          >
            −{displayPercent}%
          </text>
        </>
      )}

      {/* Összegző alsó sáv */}
      <rect x={x0} y={146} width={412} height={20} rx={5} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1} />
      <text x={W / 2} y={160} textAnchor="middle" fontSize={11} fontWeight={700} fill="#92400e">
        {isInc
          ? `Változás: ${displayDiff} (+${displayPercent}%)   |   Új ár: ${displayNew}`
          : `Kedvezmény: ${displayDiff} (−${displayPercent}%)   |   Akciós ár: ${displayNew}`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. MultiplierMachine: Szorzó-gép előre (· k) és visszafelé (: k)
// ─────────────────────────────────────────────────────────────

export function MultiplierMachine({
  mode = 'increase',
  percentLabel = '+20%',
  multiplierLabel = '· 1,20',
  inverseLabel = ': 1,20',
  originalValue = '10 000 Ft',
  newValue = '12 000 Ft',
  warningText = 'Visszafelé osztunk a szorzóval — NEM az ellentett százalékot vonjuk le!',
  hideUnknown,
  maxWidth = 470,
}: {
  mode?: 'increase' | 'decrease';
  percentLabel?: string;
  multiplierLabel?: string;
  inverseLabel?: string;
  originalValue?: string;
  newValue?: string;
  warningText?: string;
  hideUnknown?: 'original' | 'new' | 'multiplier' | 'inverse' | boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const fwdArrowId = `mm-fwd-${uid}`;
  const backArrowId = `mm-back-${uid}`;
  const W = 470;
  const H = 176;

  const isInc = mode === 'increase';
  const fwdStroke = isInc ? EMERALD : INDIGO;
  const origText = hideUnknown === 'original' || hideUnknown === true ? '?' : originalValue;
  const newText = hideUnknown === 'new' || hideUnknown === true ? '?' : newValue;
  const multText = hideUnknown === 'multiplier' || hideUnknown === true ? '· ?' : multiplierLabel;
  const invText = hideUnknown === 'inverse' || hideUnknown === true ? ': ?' : inverseLabel;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Szorzó-gép: eredeti értékből szorzással új érték (${multiplierLabel}), visszafelé osztással (${inverseLabel})`}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={fwdArrowId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={fwdStroke} />
        </marker>
        <marker id={backArrowId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={ROSE} />
        </marker>
      </defs>

      <text x={W / 2} y={17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Szorzó-gép ({percentLabel} változás)
      </text>

      {/* Bal doboz: Eredeti */}
      <rect x={18} y={36} width={132} height={82} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={84} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill="#4c1d95">
        Eredeti érték (100%)
      </text>
      <rect x={30} y={66} width={108} height={36} rx={7} fill="#ffffff" stroke={PURPLE} strokeWidth={1.1} />
      <text x={84} y={89} textAnchor="middle" fontSize={14} fontWeight={800} fill={origText === '?' ? ROSE : '#4c1d95'}>
        {origText}
      </text>

      {/* Jobb doboz: Új érték */}
      <rect x={320} y={36} width={132} height={82} rx={10} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.8} />
      <text x={386} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill="#312e81">
        Új érték ({percentLabel})
      </text>
      <rect x={332} y={66} width={108} height={36} rx={7} fill="#ffffff" stroke={INDIGO} strokeWidth={1.1} />
      <text x={386} y={89} textAnchor="middle" fontSize={14} fontWeight={800} fill={newText === '?' ? ROSE : '#312e81'}>
        {newText}
      </text>

      {/* Felső nyíl: balról jobbra (szorzás) */}
      <path d="M 156 58 L 310 58" fill="none" stroke={fwdStroke} strokeWidth={2.4} markerEnd={`url(#${fwdArrowId})`} />
      <rect x={186} y={32} width={98} height={22} rx={6} fill={isInc ? SOFT_EMERALD : SOFT_INDIGO} stroke={fwdStroke} strokeWidth={1.3} />
      <text x={235} y={47} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={isInc ? '#065f46' : '#312e81'}>
        {multText}
      </text>

      {/* Alsó nyíl: jobbról balra (osztás) */}
      <path d="M 314 100 L 160 100" fill="none" stroke={ROSE} strokeWidth={2.4} markerEnd={`url(#${backArrowId})`} />
      <rect x={186} y={104} width={98} height={22} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.3} />
      <text x={235} y={119} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#9f1239">
        {invText}
      </text>

      {/* Alsó figyelmeztető sáv */}
      <rect x={18} y={138} width={434} height={28} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x={W / 2} y={156} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
        {warningText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. AsymmetryCompareBars: A 25%-kal több B-nél <=> B 20%-kal kevesebb A-nál
// ─────────────────────────────────────────────────────────────

export function AsymmetryCompareBars({
  labelA = 'A (fiúk)',
  labelB = 'B (lányok)',
  blocksA = 5,
  blocksB = 4,
  topCaption = 'A és B összehasonlítása: miért nem ugyanaz a százalék két irányban?',
  note = 'A = +1/4 · B (+25%)   ⇔   B = −1/5 · A (−20%)',
  hideUnknown = false,
  maxWidth = 460,
}: {
  labelA?: string;
  labelB?: string;
  blocksA?: number;
  blocksB?: number;
  topCaption?: string;
  note?: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 176;
  const x0 = 98;
  const maxBlocks = Math.max(blocksA, blocksB);
  const unitW = Math.min(54, Math.floor((330 - (maxBlocks - 1) * 5) / maxBlocks));
  const gap = 5;
  const barH = 32;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Relatív összehasonlítás aszimmetriája blokkdiagramon: az alap megváltozik az irány megfordításakor"
      style={{ maxWidth }}
    >
      <text x={W / 2} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {topCaption}
      </text>

      {/* B sor (alap) */}
      <text x={16} y={56} fontSize={12} fontWeight={700} fill={PURPLE}>
        {labelB}
      </text>
      {Array.from({ length: blocksB }).map((_, i) => {
        const x = x0 + i * (unitW + gap);
        return (
          <g key={`b-${i}`}>
            <rect x={x} y={34} width={unitW} height={barH} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
            <text x={x + unitW / 2} y={55} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#4c1d95">
              1 rész
            </text>
          </g>
        );
      })}
      <text x={x0 + blocksB * (unitW + gap) + 8} y={55} fontSize={11} fontWeight={700} fill={PURPLE}>
        ({blocksB} rész)
      </text>

      {/* A sor */}
      <text x={16} y={104} fontSize={12} fontWeight={700} fill={INDIGO}>
        {labelA}
      </text>
      {Array.from({ length: blocksA }).map((_, i) => {
        const x = x0 + i * (unitW + gap);
        const isExtra = i >= blocksB;
        return (
          <g key={`a-${i}`}>
            <rect
              x={x}
              y={82}
              width={unitW}
              height={barH}
              rx={6}
              fill={isExtra ? SOFT_EMERALD : SOFT_INDIGO}
              stroke={isExtra ? EMERALD : INDIGO}
              strokeWidth={1.7}
            />
            <text
              x={x + unitW / 2}
              y={103}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={700}
              fill={isExtra ? '#065f46' : '#312e81'}
            >
              {isExtra ? '+1 rész' : '1 rész'}
            </text>
          </g>
        );
      })}
      <text x={x0 + blocksA * (unitW + gap) + 8} y={103} fontSize={11} fontWeight={700} fill={INDIGO}>
        ({blocksA} rész)
      </text>

      {/* Alsó magyarázó sáv */}
      <rect x={24} y={128} width={412} height={34} rx={8} fill={hideUnknown ? '#f8fafc' : SOFT_AMBER} stroke={hideUnknown ? MUTED : AMBER} strokeWidth={1.3} />
      <text x={W / 2} y={149} textAnchor="middle" fontSize={12} fontWeight={800} fill={hideUnknown ? ROSE : '#92400e'}>
        {hideUnknown ? 'Mennyivel kevesebb B, mint A? (?%)' : note}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. DiscountTagCard: Árcédula / akciókártya ('?' támogatással)
// ─────────────────────────────────────────────────────────────

export function DiscountTagCard({
  itemName = 'Téli kabát',
  originalPrice = '15 000 Ft',
  changeLabel = '−20%',
  finalPrice = '12 000 Ft',
  mode = 'discount',
  hideUnknown,
  maxWidth = 380,
}: {
  itemName?: string;
  originalPrice?: string;
  changeLabel?: string;
  finalPrice?: string;
  mode?: 'discount' | 'markup';
  hideUnknown?: 'original' | 'percent' | 'final';
  maxWidth?: number;
}) {
  const W = 380;
  const H = 160;
  const isDiscount = mode === 'discount';
  const badgeBg = isDiscount ? SOFT_ROSE : SOFT_EMERALD;
  const badgeStroke = isDiscount ? ROSE : EMERALD;
  const badgeText = isDiscount ? '#9f1239' : '#065f46';

  const origText = hideUnknown === 'original' ? '?' : originalPrice;
  const pctText = hideUnknown === 'percent' ? '?%' : changeLabel;
  const finText = hideUnknown === 'final' ? '?' : finalPrice;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Árcédula: ${itemName}, eredeti ár ${origText}, változás ${pctText}, új ár ${finText}`}
      style={{ maxWidth }}
    >
      {/* Kártya alap */}
      <rect x={16} y={12} width={348} height={136} rx={14} fill="#ffffff" stroke={SLATE} strokeWidth={1.8} />
      {/* Felső címke */}
      <rect x={16} y={12} width={348} height={34} rx={14} fill={LILAC} />
      <rect x={16} y={32} width={348} height={14} fill={LILAC} />
      <line x1={16} y1={46} x2={364} y2={46} stroke={PURPLE} strokeWidth={1.3} />
      <circle cx={34} cy={29} r={5} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={196} y={34} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
        {itemName}
      </text>

      {/* Bal mező: Eredeti ár */}
      <rect x={28} y={58} width={118} height={74} rx={9} fill="#f8fafc" stroke={MUTED} strokeWidth={1.2} />
      <text x={87} y={78} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        Eredeti ár (100%)
      </text>
      <text x={87} y={108} textAnchor="middle" fontSize={16} fontWeight={800} fill={origText === '?' ? ROSE : SLATE}>
        {origText}
      </text>

      {/* Középső jelvény: % változás */}
      <rect x={156} y={68} width={72} height={52} rx={10} fill={badgeBg} stroke={badgeStroke} strokeWidth={1.7} />
      <text x={192} y={88} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={badgeText}>
        {isDiscount ? 'AKCIÓ' : 'EMELÉS'}
      </text>
      <text x={192} y={108} textAnchor="middle" fontSize={15} fontWeight={800} fill={badgeText}>
        {pctText}
      </text>

      {/* Jobb mező: Új / Akciós ár */}
      <rect x={238} y={58} width={114} height={74} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={295} y={78} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#312e81">
        {isDiscount ? 'Akciós ár' : 'Új ár'}
      </text>
      <text x={295} y={108} textAnchor="middle" fontSize={16} fontWeight={800} fill={finText === '?' ? ROSE : '#312e81'}>
        {finText}
      </text>
    </svg>
  );
}
