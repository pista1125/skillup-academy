import { useId } from 'react';

/** 5.6 Többlépéses százalékos feladatok – altéma-specifikus egyedi SVG ábrák. */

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
// 1. Egymást követő százalékos változások szorzólánca
// ─────────────────────────────────────────────────────────────

export interface ChainStep {
  percentLabel: string;
  multiplierLabel: string;
  positive?: boolean;
}

/**
 * Két- vagy háromlépéses százalékos változás vizuális szorzólánca.
 * `hideUnknown`: kvízben elrejti a végeredményt és az összváltozást ('?').
 */
export function SuccessiveChangeChain({
  startLabel = '100 Ft',
  middleLabel = '120 Ft',
  endLabel = '96 Ft',
  step1 = { percentLabel: '+20%', multiplierLabel: '· 1,20', positive: true },
  step2 = { percentLabel: '−20%', multiplierLabel: '· 0,80', positive: false },
  netLabel = 'Összesen: · 0,96 → −4% (NEM 0%!)',
  title = 'Egymást követő százalékos változások lánca',
  hideUnknown = false,
  hideStart = false,
  maxWidth = 460,
}: {
  startLabel?: string;
  middleLabel?: string;
  endLabel?: string;
  step1?: ChainStep;
  step2?: ChainStep;
  netLabel?: string;
  title?: string;
  hideUnknown?: boolean;
  hideStart?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrow1Id = `sc-arr1-${uid}`;
  const arrow2Id = `sc-arr2-${uid}`;

  const W = 460;
  const H = 194;

  const c1 = step1.positive !== false ? EMERALD : ROSE;
  const c2 = step2.positive !== false ? EMERALD : ROSE;
  const c1Bg = step1.positive !== false ? SOFT_EMERALD : SOFT_ROSE;
  const c2Bg = step2.positive !== false ? SOFT_EMERALD : SOFT_ROSE;
  const c1Text = step1.positive !== false ? '#065f46' : '#9f1239';
  const c2Text = step2.positive !== false ? '#065f46' : '#9f1239';

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrow1Id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={c1} />
        </marker>
        <marker id={arrow2Id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={c2} />
        </marker>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* 1. doboz: Kezdőérték */}
      <rect
        x={16}
        y={68}
        width={96}
        height={58}
        rx={10}
        fill={hideStart ? SOFT_ROSE : SOFT_INDIGO}
        stroke={hideStart ? ROSE : INDIGO}
        strokeWidth={1.7}
      />
      <text x={64} y={87} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={hideStart ? '#9f1239' : '#312e81'}>
        Kezdeti érték
      </text>
      <text x={64} y={110} textAnchor="middle" fontSize={15} fontWeight={800} fill={hideStart ? ROSE : SLATE}>
        {hideStart ? '?' : startLabel}
      </text>

      {/* 1. nyíl és címke */}
      <rect x={122} y={38} width={60} height={36} rx={7} fill={c1Bg} stroke={c1} strokeWidth={1.2} />
      <text x={152} y={53} textAnchor="middle" fontSize={12} fontWeight={800} fill={c1Text}>
        {step1.percentLabel}
      </text>
      <text x={152} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        {step1.multiplierLabel}
      </text>
      <line x1={114} y1={97} x2={176} y2={97} stroke={c1} strokeWidth={2.4} markerEnd={`url(#${arrow1Id})`} />

      {/* 2. doboz: Köztes érték */}
      <rect x={182} y={68} width={96} height={58} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={230} y={87} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#4c1d95">
        1. lépés után
      </text>
      <text x={230} y={110} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
        {hideUnknown && hideStart ? '?' : middleLabel}
      </text>

      {/* 2. nyíl és címke */}
      <rect x={288} y={38} width={60} height={36} rx={7} fill={c2Bg} stroke={c2} strokeWidth={1.2} />
      <text x={318} y={53} textAnchor="middle" fontSize={12} fontWeight={800} fill={c2Text}>
        {step2.percentLabel}
      </text>
      <text x={318} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        {step2.multiplierLabel}
      </text>
      <line x1={280} y1={97} x2={342} y2={97} stroke={c2} strokeWidth={2.4} markerEnd={`url(#${arrow2Id})`} />

      {/* 3. doboz: Végső érték */}
      <rect
        x={348}
        y={68}
        width={96}
        height={58}
        rx={10}
        fill={hideUnknown ? SOFT_ROSE : SOFT_AMBER}
        stroke={hideUnknown ? ROSE : AMBER}
        strokeWidth={1.7}
      />
      <text x={396} y={87} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={hideUnknown ? '#9f1239' : '#92400e'}>
        Végső érték
      </text>
      <text x={396} y={110} textAnchor="middle" fontSize={15} fontWeight={800} fill={hideUnknown ? ROSE : SLATE}>
        {hideUnknown ? '?' : endLabel}
      </text>

      {/* Alsó összegző sáv */}
      <rect
        x={16}
        y={144}
        width={W - 32}
        height={34}
        rx={8}
        fill={hideUnknown || hideStart ? SOFT_ROSE : SOFT_INDIGO}
        stroke={hideUnknown || hideStart ? ROSE : INDIGO}
        strokeWidth={1.3}
      />
      <text
        x={W / 2}
        y={166}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={800}
        fill={hideUnknown || hideStart ? '#9f1239' : '#312e81'}
      >
        {hideUnknown || hideStart ? 'Mennyi a keresett (?) érték?' : netLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Akciók és ajánlatok összehasonlító kártyája
// ─────────────────────────────────────────────────────────────

export interface OfferCardData {
  name: string;
  headline: string;
  detailLine1: string;
  detailLine2: string;
  discountBadge: string;
}

/**
 * Két bolti ajánlat összehasonlítása (pl. „Kettőt fizet, hármat vihet” vs. „30% kedvezmény”).
 * `hideUnknown`: kvízben a kedvezmény %-át és a győztes sávot '?' jelre cseréli.
 */
export function OfferComparisonCard({
  title = 'Melyik ajánlat éri meg jobban?',
  offerA = {
    name: 'A ajánlat',
    headline: '2-t fizet, 3-at vihet',
    detailLine1: '3 db ára: 2 · 1000 = 2000 Ft',
    detailLine2: '1 db ára: 2000 : 3 ≈ 667 Ft',
    discountBadge: '≈ 33,3% kedvezmény',
  },
  offerB = {
    name: 'B ajánlat',
    headline: 'Mindenből 30% engedmény',
    detailLine1: '3 db ára: 3 · 700 = 2100 Ft',
    detailLine2: '1 db ára: 700 Ft',
    discountBadge: '30% kedvezmény',
  },
  verdict = 'Az A ajánlat kedvezőbb (33,3% > 30%), db-onként 33 Ft-tal olcsóbb!',
  hideUnknown = false,
  maxWidth = 460,
}: {
  title?: string;
  offerA?: OfferCardData;
  offerB?: OfferCardData;
  verdict?: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 204;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth }}
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* A ajánlat kártya */}
      <rect x={16} y={34} width={206} height={114} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={119} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill="#4c1d95">
        {offerA.name}
      </text>
      <text x={119} y={73} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {offerA.headline}
      </text>
      <text x={119} y={93} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        {offerA.detailLine1}
      </text>
      <text x={119} y={110} textAnchor="middle" fontSize={11} fontWeight={offerA.detailLine2.includes('?') ? 700 : 600} fill={offerA.detailLine2.includes('?') ? ROSE : MUTED}>
        {offerA.detailLine2}
      </text>
      <rect x={34} y={120} width={170} height={22} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
      <text x={119} y={135} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={hideUnknown ? ROSE : PURPLE}>
        {hideUnknown ? 'Kedvezmény: ? %' : offerA.discountBadge}
      </text>

      {/* VS jelvény */}
      <circle cx={230} cy={91} r={14} fill="#ffffff" stroke={SLATE} strokeWidth={1.4} />
      <text x={230} y={95} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={SLATE}>
        VS
      </text>

      {/* B ajánlat kártya */}
      <rect x={238} y={34} width={206} height={114} rx={10} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={341} y={53} textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
        {offerB.name}
      </text>
      <text x={341} y={73} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {offerB.headline}
      </text>
      <text x={341} y={93} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        {offerB.detailLine1}
      </text>
      <text x={341} y={110} textAnchor="middle" fontSize={11} fontWeight={offerB.detailLine2.includes('?') ? 700 : 600} fill={offerB.detailLine2.includes('?') ? ROSE : MUTED}>
        {offerB.detailLine2}
      </text>
      <rect x={256} y={120} width={170} height={22} rx={6} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <text x={341} y={135} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={hideUnknown ? ROSE : INDIGO}>
        {hideUnknown ? 'Kedvezmény: ? %' : offerB.discountBadge}
      </text>

      {/* Alsó összehasonlító sáv */}
      <rect
        x={16}
        y={160}
        width={W - 32}
        height={32}
        rx={8}
        fill={hideUnknown ? SOFT_ROSE : SOFT_EMERALD}
        stroke={hideUnknown ? ROSE : EMERALD}
        strokeWidth={1.4}
      />
      <text
        x={W / 2}
        y={180}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill={hideUnknown ? '#9f1239' : '#065f46'}
      >
        {hideUnknown ? 'Melyik ajánlat kedvezőbb és hány %-kal? (?)' : verdict}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Oldatok keverése és hígítása (lombik / tartály ábra)
// ─────────────────────────────────────────────────────────────

export interface SolutionSpec {
  label: string;
  mass: string;
  percent: string;
  solute: string;
}

/**
 * Két oldat (vagy oldat + tiszta víz) összeöntésének ábrája az oldott anyag mérlegével.
 * `hideUnknown`: elrejti a keresett eredményt ('?') kvíz módban.
 */
export function SolutionMixingDiagram({
  title = 'Oldatok keverése: az oldott anyag megmarad!',
  left = { label: '1. oldat', mass: '200 g', percent: '20%-os', solute: '40 g oldott anyag' },
  right = { label: '2. oldat', mass: '100 g', percent: '50%-os', solute: '50 g oldott anyag' },
  result = { label: 'Keverék', mass: '300 g', percent: '30%-os', solute: '90 g oldott anyag' },
  equationText = '40 g + 50 g = 90 g oldott anyag  →  90 / 300 = 30%',
  hideUnknown = false,
  unknownTarget = 'result',
  maxWidth = 460,
}: {
  title?: string;
  left?: SolutionSpec;
  right?: SolutionSpec;
  result?: SolutionSpec;
  equationText?: string;
  hideUnknown?: boolean;
  unknownTarget?: 'result' | 'left' | 'right';
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const mixArrId = `mix-arr-${uid}`;

  const W = 460;
  const H = 216;

  const isUnknown = (slot: 'left' | 'right' | 'result') => hideUnknown && unknownTarget === slot;

  const renderBeaker = (
    x: number,
    y: number,
    w: number,
    h: number,
    spec: SolutionSpec,
    stroke: string,
    fillLiquid: string,
    slot: 'left' | 'right' | 'result',
  ) => {
    const unknown = isUnknown(slot);
    return (
      <g>
        {/* Pohár körvonala */}
        <rect x={x} y={y} width={w} height={h} rx={8} fill="#ffffff" stroke={unknown ? ROSE : stroke} strokeWidth={1.8} />
        {/* Folyadékszint */}
        <rect x={x + 2} y={y + 28} width={w - 4} height={h - 30} rx={6} fill={unknown ? SOFT_ROSE : fillLiquid} />
        <text x={x + w / 2} y={y + 18} textAnchor="middle" fontSize={11} fontWeight={800} fill={unknown ? '#9f1239' : SLATE}>
          {spec.label}
        </text>
        <text x={x + w / 2} y={y + 49} textAnchor="middle" fontSize={14} fontWeight={800} fill={unknown ? ROSE : SLATE}>
          {unknown ? '?' : spec.mass}
        </text>
        <text x={x + w / 2} y={y + 68} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={unknown ? ROSE : stroke}>
          {unknown ? '? %' : spec.percent}
        </text>
        <text x={x + w / 2} y={y + 88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={unknown ? '#9f1239' : MUTED}>
          {unknown ? 'Oldott anyag: ?' : spec.solute}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={mixArrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {renderBeaker(16, 40, 114, 102, left, INDIGO, SOFT_INDIGO, 'left')}

      <text x={144} y={98} textAnchor="middle" fontSize={22} fontWeight={800} fill={SLATE}>
        +
      </text>

      {renderBeaker(158, 40, 114, 102, right, PURPLE, LILAC, 'right')}

      {/* Nyíl a keverékhez */}
      <line x1={278} y1={91} x2={314} y2={91} stroke={EMERALD} strokeWidth={2.5} markerEnd={`url(#${mixArrId})`} />

      {renderBeaker(322, 40, 122, 102, result, EMERALD, SOFT_EMERALD, 'result')}

      {/* Alsó egyenlet / mérlegsáv */}
      <rect
        x={16}
        y={160}
        width={W - 32}
        height={38}
        rx={8}
        fill={hideUnknown ? SOFT_AMBER : SOFT_INDIGO}
        stroke={hideUnknown ? AMBER : INDIGO}
        strokeWidth={1.3}
      />
      <text
        x={W / 2}
        y={183}
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={hideUnknown ? '#92400e' : '#312e81'}
      >
        {hideUnknown ? 'Írd fel az oldott anyagok egyenletét a ? kiszámításához!' : equationText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Szárazanyag-megmaradás (friss vs. aszalt gyümölcs)
// ─────────────────────────────────────────────────────────────

/**
 * Két vízszintes összetételsáv (friss gyümölcs vs. aszalt gyümölcs):
 * a szárazanyag sávja pontosan ugyanolyan széles marad, csak a víz zsugorodik!
 */
export function DryMatterBalance({
  title = 'Szárazanyag-megmaradás aszalásnál',
  freshTotalLabel = '100 kg friss gyümölcs',
  freshDryShort = '20 kg',
  freshDryLabel = '20 kg szárazanyag (20%)',
  freshWaterLabel = '80 kg víz (80%)',
  driedTotalLabel = '25 kg aszalt gyümölcs',
  driedDryShort = '80%',
  driedWaterShort = '20%',
  driedBreakdownLabel = '20 kg szárazanyag + 5 kg víz',
  footer = 'A szárazanyag nem változik (20 kg) → 20 : 0,80 = 25 kg aszalt gyümölcs',
  hideUnknown = false,
  maxWidth = 460,
}: {
  title?: string;
  freshTotalLabel?: string;
  freshDryShort?: string;
  freshDryLabel?: string;
  freshWaterLabel?: string;
  driedTotalLabel?: string;
  driedDryShort?: string;
  driedWaterShort?: string;
  driedBreakdownLabel?: string;
  footer?: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 224;
  const barX = 24;
  const fullW = 412;
  const dryW = 92; // változatlan szárazanyag szélessége mindkét sorban!
  const freshWaterW = fullW - dryW;
  const driedWaterW = 38;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth }}
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Friss gyümölcs */}
      <text x={barX} y={42} fontSize={11.5} fontWeight={800} fill={SLATE}>
        {freshTotalLabel}
      </text>
      <rect x={barX} y={48} width={dryW} height={36} rx={6} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <rect x={barX + dryW} y={48} width={freshWaterW} height={36} rx={6} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={barX + dryW / 2} y={70} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
        {freshDryShort}
      </text>
      <text x={barX + dryW + freshWaterW / 2} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill="#312e81">
        {freshWaterLabel}
      </text>

      {/* Függőleges szaggatott vezetővonalak a változatlan szárazanyagra */}
      <line x1={barX} y1={84} x2={barX} y2={132} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3 2" />
      <line x1={barX + dryW} y1={84} x2={barX + dryW} y2={132} stroke={AMBER} strokeWidth={1.6} strokeDasharray="3 2" />
      <text x={barX + dryW + 10} y={104} fontSize={11} fontWeight={800} fill="#b45309">
        ← Szárazanyag VÁLTOZATLAN: {freshDryLabel}
      </text>

      {/* Aszalt gyümölcs */}
      <text x={barX} y={126} fontSize={11.5} fontWeight={800} fill={hideUnknown ? ROSE : EMERALD}>
        {hideUnknown ? '? kg aszalt gyümölcs' : driedTotalLabel}
      </text>
      <rect x={barX} y={132} width={dryW} height={36} rx={6} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <rect
        x={barX + dryW}
        y={132}
        width={driedWaterW}
        height={36}
        rx={6}
        fill={hideUnknown ? SOFT_ROSE : SOFT_EMERALD}
        stroke={hideUnknown ? ROSE : EMERALD}
        strokeWidth={1.6}
      />
      <text x={barX + dryW / 2} y={154} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
        {driedDryShort}
      </text>
      <text x={barX + dryW + driedWaterW / 2} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={hideUnknown ? ROSE : '#065f46'}>
        {driedWaterShort}
      </text>
      <text x={barX + dryW + driedWaterW + 10} y={154} fontSize={11} fontWeight={700} fill={hideUnknown ? ROSE : SLATE}>
        {hideUnknown ? 'Mennyi az összes aszalt tömeg?' : driedBreakdownLabel}
      </text>

      {/* Alsó összefoglaló sáv */}
      <rect
        x={barX}
        y={182}
        width={fullW}
        height={30}
        rx={8}
        fill={hideUnknown ? SOFT_ROSE : SOFT_EMERALD}
        stroke={hideUnknown ? ROSE : EMERALD}
        strokeWidth={1.3}
      />
      <text
        x={W / 2}
        y={201}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill={hideUnknown ? '#9f1239' : '#065f46'}
      >
        {hideUnknown ? 'Számítsd ki először a változatlan szárazanyagot!' : footer}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. CommutativeOrderDiagram: Felcserélhetőség (+20% majd −20% vs. −20% majd +20%)
// ─────────────────────────────────────────────────────────────

export function CommutativeOrderDiagram({
  title = 'A sorrend felcserélhető: (+20%, −20%) = (−20%, +20%)',
  startLabel = '100 Ft',
  topMidLabel = '120 Ft',
  bottomMidLabel = '80 Ft',
  endLabel = '96 Ft',
  topStep1 = '+20% (· 1,2)',
  topStep2 = '−20% (· 0,8)',
  bottomStep1 = '−20% (· 0,8)',
  bottomStep2 = '+20% (· 1,2)',
  footer = '1,2 · 0,8 = 0,8 · 1,2 = 0,96 → mindkét sorrendben −4%!',
  maxWidth = 460,
}: {
  title?: string;
  startLabel?: string;
  topMidLabel?: string;
  bottomMidLabel?: string;
  endLabel?: string;
  topStep1?: string;
  topStep2?: string;
  bottomStep1?: string;
  bottomStep2?: string;
  footer?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrE = `co-arr-e-${uid}`;
  const arrR = `co-arr-r-${uid}`;
  const W = 460;
  const H = 216;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ maxWidth }}>
      <defs>
        <marker id={arrE} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
        <marker id={arrR} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={ROSE} />
        </marker>
      </defs>

      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal doboz: Kezdő */}
      <rect x={16} y={76} width={78} height={54} rx={10} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.8} />
      <text x={55} y={96} textAnchor="middle" fontSize={10} fontWeight={700} fill="#312e81">
        Kezdeti ár
      </text>
      <text x={55} y={117} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {startLabel}
      </text>

      {/* Felső út */}
      <path d="M 96 92 L 178 56" fill="none" stroke={EMERALD} strokeWidth={2} markerEnd={`url(#${arrE})`} />
      <rect x={100} y={36} width={76} height={20} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.1} />
      <text x={138} y={50} textAnchor="middle" fontSize={10} fontWeight={800} fill="#065f46">
        {topStep1}
      </text>

      <rect x={184} y={34} width={92} height={44} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={230} y={51} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#4c1d95">
        1. lépés után
      </text>
      <text x={230} y={69} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {topMidLabel}
      </text>

      <path d="M 278 56 L 360 92" fill="none" stroke={ROSE} strokeWidth={2} markerEnd={`url(#${arrR})`} />
      <rect x={284} y={36} width={76} height={20} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.1} />
      <text x={322} y={50} textAnchor="middle" fontSize={10} fontWeight={800} fill="#9f1239">
        {topStep2}
      </text>

      {/* Alsó út */}
      <path d="M 96 114 L 178 148" fill="none" stroke={ROSE} strokeWidth={2} markerEnd={`url(#${arrR})`} />
      <rect x={100} y={146} width={76} height={20} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.1} />
      <text x={138} y={160} textAnchor="middle" fontSize={10} fontWeight={800} fill="#9f1239">
        {bottomStep1}
      </text>

      <rect x={184} y={126} width={92} height={44} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={230} y={143} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#4c1d95">
        1. lépés után
      </text>
      <text x={230} y={161} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {bottomMidLabel}
      </text>

      <path d="M 278 148 L 360 114" fill="none" stroke={EMERALD} strokeWidth={2} markerEnd={`url(#${arrE})`} />
      <rect x={284} y={146} width={76} height={20} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.1} />
      <text x={322} y={160} textAnchor="middle" fontSize={10} fontWeight={800} fill="#065f46">
        {bottomStep2}
      </text>

      {/* Jobb doboz: Végső */}
      <rect x={366} y={76} width={78} height={54} rx={10} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.8} />
      <text x={405} y={96} textAnchor="middle" fontSize={10} fontWeight={700} fill="#92400e">
        Végső ár
      </text>
      <text x={405} y={117} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {endLabel}
      </text>

      {/* Alsó sáv */}
      <rect x={16} y={178} width={428} height={28} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
      <text x={W / 2} y={196} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#312e81">
        {footer}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. ReverseChainDiagram: Visszaszámolás több lépésen át
// ─────────────────────────────────────────────────────────────

export function ReverseChainDiagram({
  title = 'Visszaszámolás több lépésen át (osztás az összetett szorzóval)',
  startLabel = '100 000 Ft',
  endLabel = '99 000 Ft',
  fwd1 = '· 1,10 (+10%)',
  fwd2 = '· 0,90 (−10%)',
  combinedDiv = ': 0,99  (mert 1,10 · 0,90 = 0,99)',
  maxWidth = 460,
}: {
  title?: string;
  startLabel?: string;
  endLabel?: string;
  fwd1?: string;
  fwd2?: string;
  combinedDiv?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const fwdArr = `rc-fwd-${uid}`;
  const backArr = `rc-back-${uid}`;
  const W = 460;
  const H = 186;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ maxWidth }}>
      <defs>
        <marker id={fwdArr} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={INDIGO} />
        </marker>
        <marker id={backArr} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={ROSE} />
        </marker>
      </defs>

      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal: Eredeti ár */}
      <rect x={16} y={48} width={104} height={60} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={68} y={68} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#4c1d95">
        Eredeti ár (x)
      </text>
      <text x={68} y={92} textAnchor="middle" fontSize={14} fontWeight={800} fill="#4c1d95">
        {startLabel}
      </text>

      {/* Előre két lépés */}
      <line x1={124} y1={66} x2={220} y2={66} stroke={INDIGO} strokeWidth={2.2} markerEnd={`url(#${fwdArr})`} />
      <rect x={128} y={36} width={92} height={22} rx={6} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.2} />
      <text x={174} y={51} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#065f46">
        {fwd1}
      </text>

      <circle cx={230} cy={66} r={5} fill={INDIGO} />

      <line x1={238} y1={66} x2={334} y2={66} stroke={INDIGO} strokeWidth={2.2} markerEnd={`url(#${fwdArr})`} />
      <rect x={240} y={36} width={92} height={22} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.2} />
      <text x={286} y={51} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#9f1239">
        {fwd2}
      </text>

      {/* Jobb: Végső ár */}
      <rect x={340} y={48} width={104} height={60} rx={10} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.8} />
      <text x={392} y={68} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
        Végső ár
      </text>
      <text x={392} y={92} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {endLabel}
      </text>

      {/* Alsó visszafelé ív: osztás az összetett szorzóval */}
      <path d="M 392 112 L 392 142 L 68 142 L 68 114" fill="none" stroke={ROSE} strokeWidth={2.3} markerEnd={`url(#${backArr})`} />
      <rect x={108} y={128} width={244} height={26} rx={7} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
      <text x={230} y={145} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#9f1239">
        Visszafelé: {combinedDiv}
      </text>

      <text x={W / 2} y={176} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        Vagy lépésenként visszafelé: 99 000 : 0,90 = 110 000, majd 110 000 : 1,10 = 100 000 Ft
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. GeometryScalingDiagram: Geometriai méretváltozások (téglalap & négyzet)
// ─────────────────────────────────────────────────────────────

export function GeometryScalingDiagram({
  title = 'Téglalap és négyzet területének változása oldalváltozásnál',
  maxWidth = 460,
}: {
  title?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 198;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal panel: Téglalap (+25% hossz, −20% szélesség → terület = 100%) */}
      <rect x={16} y={32} width={208} height={124} rx={10} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.4} />
      <text x={120} y={50} textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
        Téglalap: T = a · b
      </text>

      {/* Eredeti téglalap */}
      <rect x={44} y={66} width={96} height={60} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} opacity={0.85} />
      {/* Új téglalap (1,25a × 0,8b) */}
      <rect x={44} y={78} width={120} height={48} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="4 2" opacity={0.78} />

      <text x={92} y={62} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#4c1d95">
        a (100%)
      </text>
      <text x={174} y={104} fontSize={9.5} fontWeight={800} fill="#065f46">
        0,8b
      </text>
      <text x={104} y={140} textAnchor="middle" fontSize={10} fontWeight={800} fill="#065f46">
        1,25a · 0,8b = 1,00 · ab (0%!)
      </text>

      {/* Jobb panel: Négyzet (+10% oldal → +21% terület) */}
      <rect x={236} y={32} width={208} height={124} rx={10} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.4} />
      <text x={340} y={50} textAnchor="middle" fontSize={11} fontWeight={800} fill="#4c1d95">
        Négyzet: T = a² (+10% oldal)
      </text>

      {/* Új nagyobb négyzet */}
      <rect x={294} y={60} width={77} height={77} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.7} />
      {/* Eredeti négyzet benne */}
      <rect x={294} y={67} width={70} height={70} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={329} y={106} textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
        100%
      </text>
      <text x={386} y={98} fontSize={10} fontWeight={800} fill="#92400e">
        +21%
      </text>
      <text x={340} y={150} textAnchor="middle" fontSize={10} fontWeight={800} fill="#92400e">
        1,1² = 1,21 (kockánál 1,1³ = 1,331)
      </text>

      {/* Alsó összefoglaló */}
      <rect x={16} y={164} width={428} height={26} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
      <text x={W / 2} y={181} textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
        Hossz/kerület: · k   |   Terület/felszín: · k²   |   Térfogat: · k³
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. CompoundInterestChart: Egyszerű kamat vs. Kamatos kamat (1–3 év)
// ─────────────────────────────────────────────────────────────

export function CompoundInterestChart({
  title = '100 000 Ft évi 10%-kal: egyszerű kamat vs. kamatos kamat',
  maxWidth = 460,
}: {
  title?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 206;
  const baseY = 152;
  const years = [
    { label: '0. év', simple: 100, compound: 100, diff: '' },
    { label: '1. év', simple: 110, compound: 110, diff: '+0' },
    { label: '2. év', simple: 120, compound: 121, diff: '+1 000' },
    { label: '3. év', simple: 130, compound: 133.1, diff: '+3 100' },
  ];
  const scale = (val: number) => Math.round(((val - 80) / 60) * 95);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={W / 2} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Jelmagyarázat */}
      <rect x={86} y={26} width={12} height={12} rx={3} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.3} />
      <text x={104} y={36} fontSize={10.5} fontWeight={700} fill="#312e81">
        Egyszerű kamat (+10e/év)
      </text>
      <rect x={256} y={26} width={12} height={12} rx={3} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.3} />
      <text x={274} y={36} fontSize={10.5} fontWeight={700} fill="#065f46">
        Kamatos kamat (· 1,1ⁿ)
      </text>

      {/* Alapvonal */}
      <line x1={28} y1={baseY} x2={432} y2={baseY} stroke={SLATE} strokeWidth={1.4} />

      {years.map((yr, idx) => {
        const gx = 46 + idx * 98;
        const hSimple = scale(yr.simple);
        const hComp = scale(yr.compound);
        return (
          <g key={yr.label}>
            <rect x={gx} y={baseY - hSimple} width={30} height={hSimple} rx={4} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.4} />
            <text x={gx + 15} y={baseY - hSimple - 5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#312e81">
              {yr.simple}e
            </text>

            <rect x={gx + 34} y={baseY - hComp} width={30} height={hComp} rx={4} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.5} />
            <text x={gx + 49} y={baseY - hComp - 5} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#065f46">
              {yr.compound}e
            </text>

            <text x={gx + 32} y={baseY + 15} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={SLATE}>
              {yr.label}
            </text>
            {yr.diff && (
              <text x={gx + 32} y={baseY + 28} textAnchor="middle" fontSize={9} fontWeight={700} fill={AMBER}>
                {yr.diff} Ft
              </text>
            )}
          </g>
        );
      })}

      {/* Alsó sáv */}
      <rect x={16} y={184} width={428} height={20} rx={5} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1} />
      <text x={W / 2} y={198} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#92400e">
        3 év után a „kamat kamata” már +3 100 Ft többletet ad (+33,1% vs. +30%)!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. DilutionEvaporationDiagram: Hígítás (víz hozzáadása) vs. Töményítés (elpárolgás)
// ─────────────────────────────────────────────────────────────

export function DilutionEvaporationDiagram({
  title = 'Hígítás és töményítés: az oldott anyag tömege állandó!',
  maxWidth = 460,
}: {
  title?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrL = `de-l-${uid}`;
  const arrR = `de-r-${uid}`;
  const W = 460;
  const H = 196;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ maxWidth }}>
      <defs>
        <marker id={arrL} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={INDIGO} />
        </marker>
        <marker id={arrR} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={ROSE} />
        </marker>
      </defs>

      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal: Hígított oldat */}
      <rect x={16} y={44} width={116} height={102} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={74} y={63} textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
        Hígított oldat
      </text>
      <text x={74} y={84} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={SLATE}>
        300 g (10%)
      </text>
      <rect x={28} y={96} width={92} height={22} rx={5} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x={74} y={111} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        30 g só
      </text>
      <text x={74} y={136} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={MUTED}>
        270 g víz
      </text>

      {/* Közép: Kiindulási oldat */}
      <rect x={172} y={44} width={116} height={102} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={230} y={63} textAnchor="middle" fontSize={11} fontWeight={800} fill="#4c1d95">
        Kiindulási oldat
      </text>
      <text x={230} y={84} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={SLATE}>
        200 g (15%)
      </text>
      <rect x={184} y={96} width={92} height={22} rx={5} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x={230} y={111} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        30 g só
      </text>
      <text x={230} y={136} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={MUTED}>
        170 g víz
      </text>

      {/* Jobb: Töményített oldat */}
      <rect x={328} y={44} width={116} height={102} rx={9} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.7} />
      <text x={386} y={63} textAnchor="middle" fontSize={11} fontWeight={800} fill="#9f1239">
        Töményített oldat
      </text>
      <text x={386} y={84} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={SLATE}>
        150 g (20%)
      </text>
      <rect x={340} y={96} width={92} height={22} rx={5} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x={386} y={111} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        30 g só
      </text>
      <text x={386} y={136} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={MUTED}>
        120 g víz
      </text>

      {/* Nyíl balra: +100 g víz */}
      <line x1={170} y1={82} x2={136} y2={82} stroke={INDIGO} strokeWidth={2.2} markerEnd={`url(#${arrL})`} />
      <text x={152} y={73} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#312e81">
        +100g
      </text>
      <text x={152} y={96} textAnchor="middle" fontSize={9} fontWeight={700} fill="#312e81">
        víz
      </text>

      {/* Nyíl jobbra: −50 g víz */}
      <line x1={290} y1={82} x2={324} y2={82} stroke={ROSE} strokeWidth={2.2} markerEnd={`url(#${arrR})`} />
      <text x={308} y={73} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#9f1239">
        −50g
      </text>
      <text x={308} y={96} textAnchor="middle" fontSize={9} fontWeight={700} fill="#9f1239">
        víz
      </text>

      {/* Alsó sáv */}
      <rect x={16} y={158} width={428} height={28} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x={W / 2} y={176} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        Csak a víz mennyisége változik: a 30 g só mindhárom pohárban ugyanannyi!
      </text>
    </svg>
  );
}
