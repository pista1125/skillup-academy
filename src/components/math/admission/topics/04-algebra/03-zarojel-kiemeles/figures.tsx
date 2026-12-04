import { useId } from 'react';

/** 4.3 Zárójelfelbontás és kiemelés – altéma-specifikus SVG ábrák. */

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
// 1. Területmodell a disztributivitáshoz: c · (a + b) = ca + cb
// ─────────────────────────────────────────────────────────────

/**
 * Téglalap területmodellje a szorzás összeadásra vonatkozó disztributivitásához:
 * egy c magasságú téglalap két részre (a és b szélességre) bontva.
 * `hideRightArea` / `hideFormula`: kvízben '?' jelenik meg a válasz elrejtésére.
 */
export function AreaModelDistributive({
  heightLabel = 'c',
  leftWidthLabel = 'a',
  rightWidthLabel = 'b',
  leftAreaLabel = 'c·a',
  rightAreaLabel = 'c·b',
  formulaLabel = 'c·(a + b) = c·a + c·b',
  hideFormula = false,
  maxWidth = 430,
}: {
  heightLabel?: string;
  leftWidthLabel?: string;
  rightWidthLabel?: string;
  leftAreaLabel?: string;
  rightAreaLabel?: string;
  formulaLabel?: string;
  hideFormula?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `hatch-${uid}`;

  const W = 430;
  const H = 190;
  const rx = 74;
  const ry = 44;
  const leftW = 176;
  const rightW = 128;
  const rectH = 82;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Téglalap területmodellje a zárójelfelbontáshoz"
      style={{ maxWidth }}
    >
      <defs>
        <pattern id={hatchId} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#a7f3d0" strokeWidth="1.5" />
        </pattern>
      </defs>

      {/* Felső összegző kapocs: a + b */}
      <path
        d={`M ${rx} 32 L ${rx} 24 L ${rx + leftW + rightW} 24 L ${rx + leftW + rightW} 32`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.5}
      />
      <text
        x={rx + (leftW + rightW) / 2}
        y={17}
        textAnchor="middle"
        fontSize={13}
        fontWeight={800}
        fill={SLATE}
      >
        {leftWidthLabel} + {rightWidthLabel}
      </text>

      {/* Bal oldali téglalap (c · a) */}
      <rect
        x={rx}
        y={ry}
        width={leftW}
        height={rectH}
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth={1.8}
      />
      {/* Jobb oldali téglalap (c · b) */}
      <rect
        x={rx + leftW}
        y={ry}
        width={rightW}
        height={rectH}
        fill={SOFT_EMERALD}
        stroke={EMERALD}
        strokeWidth={1.8}
      />
      <rect x={rx + leftW} y={ry} width={rightW} height={rectH} fill={`url(#${hatchId})`} opacity={0.55} />

      {/* Magasság jelölése balra */}
      <line x1={rx - 14} y1={ry} x2={rx - 14} y2={ry + rectH} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={rx - 19} y1={ry} x2={rx - 9} y2={ry} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={rx - 19} y1={ry + rectH} x2={rx - 9} y2={ry + rectH} stroke={INDIGO} strokeWidth={1.6} />
      <text x={rx - 26} y={ry + rectH / 2 + 5} textAnchor="end" fontSize={15} fontWeight={800} fill={INDIGO}>
        {heightLabel}
      </text>

      {/* Felső szélességcímkék közvetlenül a két rész fölött */}
      <text x={rx + leftW / 2} y={ry - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        {leftWidthLabel}
      </text>
      <text x={rx + leftW + rightW / 2} y={ry - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill={EMERALD}>
        {rightWidthLabel}
      </text>

      {/* Belső területek */}
      <text
        x={rx + leftW / 2}
        y={ry + rectH / 2 + 6}
        textAnchor="middle"
        fontSize={16}
        fontWeight={800}
        fill={leftAreaLabel.includes('?') ? ROSE : '#4c1d95'}
      >
        {leftAreaLabel}
      </text>
      <text
        x={rx + leftW + rightW / 2}
        y={ry + rectH / 2 + 6}
        textAnchor="middle"
        fontSize={16}
        fontWeight={800}
        fill={rightAreaLabel.includes('?') ? ROSE : '#065f46'}
      >
        {rightAreaLabel}
      </text>

      {/* Alsó összefoglaló sáv */}
      <rect
        x={38}
        y={144}
        width={W - 76}
        height={32}
        rx={8}
        fill={hideFormula ? SOFT_ROSE : SOFT_INDIGO}
        stroke={hideFormula ? ROSE : INDIGO}
        strokeWidth={1.4}
      />
      <text
        x={W / 2}
        y={165}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={800}
        fill={hideFormula ? '#9f1239' : '#312e81'}
      >
        {hideFormula ? `${heightLabel}·(${leftWidthLabel} + ${rightWidthLabel}) = ?` : formulaLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Szorzó-nyilak (előjelváltás és tagonkénti szorzás)
// ─────────────────────────────────────────────────────────────

/**
 * Íves nyilak a zárójel előtti szorzótól (pl. −3 vagy −) a zárójel két tagjához,
 * alul kiemelve a létrejövő szorzatokat és az előjelváltást.
 */
export function DistributiveArrows({
  multiplier = '−3',
  term1 = '2x',
  term2 = '− 5',
  result1 = '−6x',
  result2 = '+ 15',
  signNote1 = '− · + = −',
  signNote2 = '− · − = +',
  hideResult = false,
  maxWidth = 430,
}: {
  multiplier?: string;
  term1?: string;
  term2?: string;
  result1?: string;
  result2?: string;
  signNote1?: string;
  signNote2?: string;
  hideResult?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowPurpleId = `arr-p-${uid}`;
  const arrowRoseId = `arr-r-${uid}`;

  const W = 430;
  const H = 196;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Szorzás nyilai a zárójel minden tagjára"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowPurpleId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill={PURPLE} />
        </marker>
        <marker id={arrowRoseId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill={ROSE} />
        </marker>
      </defs>

      {/* Felső íves nyilak */}
      <path
        d="M 106 60 Q 152 16 206 56"
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.2}
        markerEnd={`url(#${arrowPurpleId})`}
      />
      <path
        d="M 106 60 Q 214 4 316 56"
        fill="none"
        stroke={ROSE}
        strokeWidth={2.2}
        markerEnd={`url(#${arrowRoseId})`}
      />

      {/* Nyíl-címkék az ívek fölött */}
      <rect x={128} y={24} width={54} height={18} rx={5} fill={LILAC} />
      <text x={155} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#4c1d95">
        {signNote1}
      </text>

      <rect x={232} y={10} width={58} height={18} rx={5} fill={SOFT_ROSE} />
      <text x={261} y={23} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#9f1239">
        {signNote2}
      </text>

      {/* Szorzó doboz */}
      <rect x={68} y={62} width={68} height={42} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.8} />
      <text x={102} y={89} textAnchor="middle" fontSize={19} fontWeight={800} fill="#312e81">
        {multiplier}
      </text>

      {/* Szorzópont */}
      <text x={148} y={89} textAnchor="middle" fontSize={20} fontWeight={800} fill={MUTED}>
        ·
      </text>

      {/* Zárójeles kifejezés dobozai */}
      <text x={166} y={91} textAnchor="middle" fontSize={28} fontWeight={700} fill={SLATE}>
        (
      </text>

      <rect x={178} y={62} width={76} height={42} rx={9} fill="#ffffff" stroke={PURPLE} strokeWidth={1.7} />
      <text x={216} y={89} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {term1}
      </text>

      <rect x={274} y={62} width={82} height={42} rx={9} fill="#ffffff" stroke={ROSE} strokeWidth={1.7} />
      <text x={315} y={89} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {term2}
      </text>

      <text x={368} y={91} textAnchor="middle" fontSize={28} fontWeight={700} fill={SLATE}>
        )
      </text>

      {/* Levezető nyilak az eredményhez */}
      <line x1={216} y1={106} x2={216} y2={132} stroke={PURPLE} strokeWidth={1.7} strokeDasharray="3 2" />
      <line x1={315} y1={106} x2={315} y2={132} stroke={ROSE} strokeWidth={1.7} strokeDasharray="3 2" />

      {/* Eredmény sáv */}
      <rect
        x={68}
        y={136}
        width={306}
        height={42}
        rx={9}
        fill={hideResult ? SOFT_ROSE : SOFT_EMERALD}
        stroke={hideResult ? ROSE : EMERALD}
        strokeWidth={1.5}
      />
      <text x={118} y={162} textAnchor="middle" fontSize={14} fontWeight={800} fill={hideResult ? '#9f1239' : '#065f46'}>
        Eredmény:
      </text>
      <text x={216} y={163} textAnchor="middle" fontSize={18} fontWeight={800} fill={hideResult ? ROSE : '#065f46'}>
        {hideResult ? '?' : result1}
      </text>
      <text x={315} y={163} textAnchor="middle" fontSize={18} fontWeight={800} fill={hideResult ? ROSE : '#065f46'}>
        {hideResult ? '?' : result2}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Kiemelés ↔ Zárójelfelbontás oda-vissza híd
// ─────────────────────────────────────────────────────────────

/**
 * Kétirányú műveleti híd a szorzattá alakítás (kiemelés) és a zárójelfelbontás (összeg alak) között.
 * `hideFactored`: kvízben elrejti a kiemelt alakot ('?').
 */
export function FactoringBridge({
  expandedExpr = '6x² − 9x',
  factoredExpr = '3x · (2x − 3)',
  gcfLabel = 'Közös tényező (LNKO): 3x',
  breakdownLeft = '3x · 2x',
  breakdownRight = '3x · 3',
  hideFactored = false,
  maxWidth = 450,
}: {
  expandedExpr?: string;
  factoredExpr?: string;
  gcfLabel?: string;
  breakdownLeft?: string;
  breakdownRight?: string;
  hideFactored?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const fwdId = `fwd-${uid}`;
  const bwdId = `bwd-${uid}`;

  const W = 450;
  const H = 196;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Kiemelés és zárójelfelbontás kapcsolata"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={fwdId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill={PURPLE} />
        </marker>
        <marker id={bwdId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill={EMERALD} />
        </marker>
      </defs>

      {/* Bal kártya: Összeg / különbség alak */}
      <rect x={16} y={32} width={164} height={92} rx={10} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <text x={98} y={53} textAnchor="middle" fontSize={11} fontWeight={700} fill="#92400e">
        ÖSSZEG / KÜLÖNBSÉG ALAK
      </text>
      <text x={98} y={82} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {expandedExpr}
      </text>
      <text x={98} y={108} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#78350f">
        {breakdownLeft}  −  {breakdownRight}
      </text>

      {/* Jobb kártya: Szorzat alak */}
      <rect
        x={270}
        y={32}
        width={164}
        height={92}
        rx={10}
        fill={hideFactored ? SOFT_ROSE : LILAC}
        stroke={hideFactored ? ROSE : PURPLE}
        strokeWidth={1.6}
      />
      <text
        x={352}
        y={53}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill={hideFactored ? '#9f1239' : '#4c1d95'}
      >
        SZORZATTÁ ALAKÍTOTT ALAK
      </text>
      <text
        x={352}
        y={84}
        textAnchor="middle"
        fontSize={18}
        fontWeight={800}
        fill={hideFactored ? ROSE : '#3b0764'}
      >
        {hideFactored ? '?' : factoredExpr}
      </text>
      <text x={352} y={108} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={hideFactored ? '#9f1239' : INDIGO}>
        {hideFactored ? 'Emeld ki a közös tényezőt!' : 'Ellenőrzés: szorozd vissza!'}
      </text>

      {/* Felső nyíl: Kiemelés (balról jobbra) */}
      <path d="M 186 58 L 260 58" fill="none" stroke={PURPLE} strokeWidth={2.3} markerEnd={`url(#${fwdId})`} />
      <text x={225} y={48} textAnchor="middle" fontSize={11} fontWeight={800} fill={PURPLE}>
        Kiemelés
      </text>

      {/* Alsó nyíl: Zárójelfelbontás (jobbról balra) */}
      <path d="M 264 98 L 190 98" fill="none" stroke={EMERALD} strokeWidth={2.3} markerEnd={`url(#${bwdId})`} />
      <text x={225} y={115} textAnchor="middle" fontSize={11} fontWeight={800} fill={EMERALD}>
        Felbontás
      </text>

      {/* Közös tényező kiemelő sáv */}
      <rect x={68} y={142} width={314} height={34} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.3} />
      <text x={W / 2} y={164} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
        {gcfLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Egymásba ágyazott zárójelek: belülről kifelé
// ─────────────────────────────────────────────────────────────

/**
 * Egymásba ágyazott zárójelek réteges ábrája: először a belső (...) bomlik fel,
 * utána a külső [...] zárójel.
 */
export function NestedBracketLayers({
  outerPrefix = '2 · [ 5x − ',
  innerContent = '(2x − 3)',
  outerSuffix = ' ]',
  step1Text = '1. lépés (belső): −(2x − 3) = −2x + 3',
  step2Text = '2. lépés (összevonás belül): 5x − 2x + 3 = 3x + 3',
  step3Text = '3. lépés (külső): 2 · (3x + 3) = 6x + 6',
  hideFinal = false,
  maxWidth = 450,
}: {
  outerPrefix?: string;
  innerContent?: string;
  outerSuffix?: string;
  step1Text?: string;
  step2Text?: string;
  step3Text?: string;
  hideFinal?: boolean;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 198;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Egymásba ágyazott zárójelek felbontása belülről kifelé"
      style={{ maxWidth }}
    >
      {/* Külső zárójel doboz */}
      <rect x={22} y={14} width={406} height={64} rx={10} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={34} y={31} fontSize={10.5} fontWeight={700} fill={INDIGO}>
        2. KÜLSŐ ZÁRÓJEL [ ... ]
      </text>

      {/* Belső zárójel kiemelő doboz */}
      <rect x={224} y={24} width={132} height={42} rx={8} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.8} />
      <text x={290} y={37} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#9f1239">
        1. BELSŐ ( ... )
      </text>

      {/* Kifejezés */}
      <text x={218} y={59} textAnchor="end" fontSize={18} fontWeight={800} fill={SLATE}>
        {outerPrefix}
      </text>
      <text x={290} y={59} textAnchor="middle" fontSize={18} fontWeight={800} fill="#9f1239">
        {innerContent}
      </text>
      <text x={364} y={59} textAnchor="start" fontSize={18} fontWeight={800} fill={SLATE}>
        {outerSuffix}
      </text>

      {/* Lépéskártyák */}
      <rect x={22} y={92} width={406} height={28} rx={7} fill={SOFT_ROSE} stroke="#fda4af" strokeWidth={1.2} />
      <text x={36} y={110} fontSize={12.5} fontWeight={700} fill="#9f1239">
        {step1Text}
      </text>

      <rect x={22} y={126} width={406} height={28} rx={7} fill={LILAC} stroke="#c4b5fd" strokeWidth={1.2} />
      <text x={36} y={144} fontSize={12.5} fontWeight={700} fill="#4c1d95">
        {step2Text}
      </text>

      <rect
        x={22}
        y={160}
        width={406}
        height={28}
        rx={7}
        fill={hideFinal ? SOFT_AMBER : SOFT_EMERALD}
        stroke={hideFinal ? AMBER : EMERALD}
        strokeWidth={1.3}
      />
      <text x={36} y={178} fontSize={12.5} fontWeight={800} fill={hideFinal ? '#92400e' : '#065f46'}>
        {hideFinal ? '3. lépés (külső): ?' : step3Text}
      </text>
    </svg>
  );
}
