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

// ─────────────────────────────────────────────────────────────
// 5. Egy téglalap, két olvasat: felbontás ↔ kiemelés
// ─────────────────────────────────────────────────────────────

/**
 * Ugyanaz a téglalap kétféle irányból olvasva: az oldalakból szorzat (zárójeles alak),
 * a részterületekből összeg. Felül a két alak a felbontás és a kiemelés nyilával.
 */
export function AreaModelTwoWays({
  heightLabel = '4',
  leftWidthLabel = 'x',
  rightWidthLabel = '3',
  leftAreaLabel = '4x',
  rightAreaLabel = '12',
  productExpr = '4 · (x + 3)',
  sumExpr = '4x + 12',
  maxWidth = 460,
}: {
  heightLabel?: string;
  leftWidthLabel?: string;
  rightWidthLabel?: string;
  leftAreaLabel?: string;
  rightAreaLabel?: string;
  productExpr?: string;
  sumExpr?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const fwdId = `tw-f-${uid}`;
  const bwdId = `tw-b-${uid}`;
  const W = 460;
  const H = 262;
  const rx = 150;
  const ry = 118;
  const leftW = 112;
  const rightW = 64;
  const rectH = 76;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Ugyanaz a téglalap szorzatként és összegként olvasva" style={{ maxWidth }}>
      <defs>
        <marker id={fwdId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill={INDIGO} />
        </marker>
        <marker id={bwdId} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill={EMERALD} />
        </marker>
      </defs>

      {/* Felső kártyák */}
      <rect x={16} y={14} width={150} height={62} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={91} y={33} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#4c1d95">
        SZORZAT (oldalakból)
      </text>
      <text x={91} y={61} textAnchor="middle" fontSize={18} fontWeight={800} fill="#3b0764">
        {productExpr}
      </text>

      <rect x={294} y={14} width={150} height={62} rx={10} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <text x={369} y={33} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
        ÖSSZEG (részekből)
      </text>
      <text x={369} y={61} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {sumExpr}
      </text>

      {/* Nyilak */}
      <path d="M 172 36 L 286 36" fill="none" stroke={INDIGO} strokeWidth={2.2} markerEnd={`url(#${fwdId})`} />
      <text x={229} y={29} textAnchor="middle" fontSize={11} fontWeight={800} fill={INDIGO}>
        felbontás
      </text>
      <path d="M 288 58 L 174 58" fill="none" stroke={EMERALD} strokeWidth={2.2} markerEnd={`url(#${bwdId})`} />
      <text x={229} y={74} textAnchor="middle" fontSize={11} fontWeight={800} fill={EMERALD}>
        kiemelés
      </text>

      {/* Téglalap */}
      <text x={rx + leftW / 2} y={ry - 7} textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        {leftWidthLabel}
      </text>
      <text x={rx + leftW + rightW / 2} y={ry - 7} textAnchor="middle" fontSize={14} fontWeight={800} fill={EMERALD}>
        {rightWidthLabel}
      </text>
      <rect x={rx} y={ry} width={leftW} height={rectH} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <rect x={rx + leftW} y={ry} width={rightW} height={rectH} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={rx - 12} y1={ry} x2={rx - 12} y2={ry + rectH} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={rx - 17} y1={ry} x2={rx - 7} y2={ry} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={rx - 17} y1={ry + rectH} x2={rx - 7} y2={ry + rectH} stroke={INDIGO} strokeWidth={1.6} />
      <text x={rx - 22} y={ry + rectH / 2 + 5} textAnchor="end" fontSize={15} fontWeight={800} fill={INDIGO}>
        {heightLabel}
      </text>
      <text x={rx + leftW / 2} y={ry + rectH / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#4c1d95">
        {leftAreaLabel}
      </text>
      <text x={rx + leftW + rightW / 2} y={ry + rectH / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#065f46">
        {rightAreaLabel}
      </text>

      {/* Két olvasat */}
      <text x={W / 2} y={222} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#4c1d95">
        Egész téglalap: magasság · szélesség = {productExpr}
      </text>
      <text x={W / 2} y={244} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#92400e">
        Két rész együtt: {leftAreaLabel} + {rightAreaLabel} = {sumExpr}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Egyforma csomagok (szorzás = ismételt összeadás)
// ─────────────────────────────────────────────────────────────

type GroupTone = 'purple' | 'emerald';

/**
 * Egyforma dobozok csoportjai egy sorban, alattuk közös kapocs a végösszeggel.
 * Pl. 3 doboz „x + 2” → 3 · (x + 2). Feladatszövegnél a totalLabel ne árulja el a megoldást.
 */
export function GroupBoxes({
  groups = [{ caption: '3 egyforma csomag', boxLabel: 'x + 2', count: 3, tone: 'purple' }],
  totalLabel = '3 · (x + 2) = 3x + 6',
  maxWidth = 460,
}: {
  groups?: { caption: string; boxLabel: string; count: number; tone: GroupTone }[];
  totalLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 142;
  const bw = 66;
  const gap = 8;
  const groupGap = 26;
  const boxY = 40;
  const boxH = 42;
  const totalBoxes = groups.reduce((s, g) => s + g.count, 0);
  const totalW = totalBoxes * bw + (totalBoxes - groups.length) * gap + (groups.length - 1) * groupGap;
  let cursor = (W - totalW) / 2;
  const startX = cursor;
  const tones = {
    purple: { fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    emerald: { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  } as const;

  const rendered = groups.map((g, gi) => {
    const gx = cursor;
    const gw = g.count * bw + (g.count - 1) * gap;
    cursor += gw + groupGap;
    const t = tones[g.tone];
    return (
      <g key={gi}>
        <text x={gx + gw / 2} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={t.text}>
          {g.caption}
        </text>
        {Array.from({ length: g.count }, (_, i) => (
          <g key={i}>
            <rect x={gx + i * (bw + gap)} y={boxY} width={bw} height={boxH} rx={8} fill={t.fill} stroke={t.stroke} strokeWidth={1.6} />
            <text x={gx + i * (bw + gap) + bw / 2} y={boxY + 27} textAnchor="middle" fontSize={15} fontWeight={800} fill={t.text}>
              {g.boxLabel}
            </text>
          </g>
        ))}
      </g>
    );
  });
  const endX = startX + totalW;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Egyforma dobozok csoportjai és a végösszeg" style={{ maxWidth }}>
      {rendered}
      <path
        d={`M ${startX} 92 Q ${startX} 102 ${startX + 10} 102 L ${(startX + endX) / 2 - 8} 102 L ${(startX + endX) / 2} 110 L ${(startX + endX) / 2 + 8} 102 L ${endX - 10} 102 Q ${endX} 102 ${endX} 92`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.5}
      />
      <text x={(startX + endX) / 2} y={130} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={totalLabel.includes('?') ? ROSE : '#312e81'}>
        {totalLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Melyik közös osztót emeljük ki? (lépcső a legnagyobbig)
// ─────────────────────────────────────────────────────────────

/** Ugyanannak az összegnek több kiemelt alakja; csak a legnagyobb közös osztóval lesz „kész”. */
export function GcfChoices({
  rows = [
    { expr: '12x + 18 = 2 · (6x + 9)', note: 'még közös: 3', done: false },
    { expr: '12x + 18 = 3 · (4x + 6)', note: 'még közös: 2', done: false },
    { expr: '12x + 18 = 6 · (2x + 3)', note: 'kész: LNKO = 6', done: true },
  ],
  maxWidth = 460,
}: {
  rows?: { expr: string; note: string; done: boolean }[];
  maxWidth?: number;
}) {
  const W = 460;
  const rowH = 44;
  const H = rows.length * rowH + 16;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Különböző közös osztók kiemelése, a legnagyobbal kész a szorzattá alakítás" style={{ maxWidth }}>
      {rows.map((r, i) => {
        const y = 8 + i * rowH;
        return (
          <g key={i}>
            <rect x={10} y={y} width={W - 20} height={rowH - 8} rx={8} fill={r.done ? SOFT_EMERALD : '#ffffff'} stroke={r.done ? EMERALD : '#cbd5e1'} strokeWidth={1.4} />
            <text x={26} y={y + 24} fontSize={16} fontWeight={800} fill={SLATE}>
              {r.expr}
            </text>
            <rect x={292} y={y + 7} width={150} height={22} rx={11} fill={r.done ? EMERALD : SOFT_ROSE} />
            <text x={367} y={y + 22} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={r.done ? '#ffffff' : '#9f1239'}>
              {r.done ? `✓ ${r.note}` : `✗ ${r.note}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Osztás egyenlő részekre: (6x + 4) : 2 → mindkét tag feleződik
// ─────────────────────────────────────────────────────────────

/** Szalagmodell: a számláló két tagja együtt oszlik el, ezért mindkét tag osztódik. */
export function EqualShareBar({
  wholeLeft = '6x',
  wholeRight = '4',
  divisor = '2',
  partLeft = '3x',
  partRight = '2',
  resultText = '(6x + 4) : 2 = 3x + 2',
  wrongText = 'Hibás: 3x + 4, mert a 4 nem feleződött',
  maxWidth = 460,
}: {
  wholeLeft?: string;
  wholeRight?: string;
  divisor?: string;
  partLeft?: string;
  partRight?: string;
  resultText?: string;
  wrongText?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 214;
  const x0 = 60;
  const leftW = 240;
  const rightW = 80;
  const halfL = leftW / 2;
  const halfR = rightW / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Egy összeg egyenlő részekre osztása: mindkét tag osztódik" style={{ maxWidth }}>
      <text x={20} y={45} fontSize={12} fontWeight={700} fill={MUTED}>
        egész
      </text>
      <rect x={x0} y={22} width={leftW} height={38} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <rect x={x0 + leftW} y={22} width={rightW} height={38} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <text x={x0 + leftW / 2} y={47} textAnchor="middle" fontSize={16} fontWeight={800} fill="#4c1d95">
        {wholeLeft}
      </text>
      <text x={x0 + leftW + rightW / 2} y={47} textAnchor="middle" fontSize={16} fontWeight={800} fill="#92400e">
        {wholeRight}
      </text>
      <text x={x0 + leftW + rightW + 16} y={47} fontSize={15} fontWeight={800} fill={INDIGO}>
        : {divisor}
      </text>

      <text x={20} y={103} fontSize={12} fontWeight={700} fill={MUTED}>
        részek
      </text>
      {[0, 1].map((k) => {
        const bx = x0 + k * (halfL + halfR);
        return (
          <g key={k} opacity={k === 0 ? 1 : 0.55}>
            <rect x={bx} y={80} width={halfL} height={38} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
            <rect x={bx + halfL} y={80} width={halfR} height={38} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
            <text x={bx + halfL / 2} y={105} textAnchor="middle" fontSize={15} fontWeight={800} fill="#4c1d95">
              {partLeft}
            </text>
            <text x={bx + halfL + halfR / 2} y={105} textAnchor="middle" fontSize={15} fontWeight={800} fill="#92400e">
              {partRight}
            </text>
          </g>
        );
      })}

      <rect x={40} y={136} width={380} height={30} rx={8} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.3} />
      <text x={W / 2} y={156} textAnchor="middle" fontSize={14} fontWeight={800} fill="#065f46">
        {resultText}
      </text>
      <text x={W / 2} y={192} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {wrongText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Ellenőrző táblázat behelyettesítéssel
// ─────────────────────────────────────────────────────────────

/** Behelyettesítési táblázat: az eredeti és az átalakított alak értéke ugyanarra az x-re. */
export function SubstitutionCheckTable({
  originalExpr = '3(2x − 5) − (x − 4)',
  candidateExpr = '3x − 9',
  rows = [
    { x: '1', original: '−6', candidate: '−6', ok: true },
    { x: '2', original: '−1', candidate: '−3', ok: false },
  ],
  maxWidth = 460,
}: {
  originalExpr?: string;
  candidateExpr?: string;
  rows?: { x: string; original: string; candidate: string; ok: boolean }[];
  maxWidth?: number;
}) {
  const W = 460;
  const headH = 40;
  const rowH = 36;
  const H = headH + rows.length * rowH + 20;
  const cols = [10, 58, 280, 396, 450];
  const headFs = originalExpr.length > 24 ? 11.5 : 13.5;
  const mid = (i: number) => (cols[i] + cols[i + 1]) / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Ellenőrzés behelyettesítéssel: az eredeti és az átalakított kifejezés értékei" style={{ maxWidth }}>
      <rect x={cols[0]} y={10} width={cols[4] - cols[0]} height={headH} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.3} />
      <text x={mid(0)} y={35} textAnchor="middle" fontSize={14} fontWeight={800} fill="#312e81">
        x
      </text>
      <text x={mid(1)} y={35} textAnchor="middle" fontSize={headFs} fontWeight={800} fill="#312e81">
        {originalExpr}
      </text>
      <text x={mid(2)} y={35} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#312e81">
        {candidateExpr}
      </text>
      <text x={mid(3)} y={35} textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
        egyezik?
      </text>
      {rows.map((r, i) => {
        const y = 10 + headH + i * rowH;
        return (
          <g key={i}>
            <rect x={cols[0]} y={y} width={cols[4] - cols[0]} height={rowH} fill={r.ok ? '#ffffff' : SOFT_ROSE} stroke="#cbd5e1" strokeWidth={1} />
            <text x={mid(0)} y={y + 23} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
              {r.x}
            </text>
            <text x={mid(1)} y={y + 23} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
              {r.original}
            </text>
            <text x={mid(2)} y={y + 23} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
              {r.candidate}
            </text>
            <text x={mid(3)} y={y + 24} textAnchor="middle" fontSize={17} fontWeight={800} fill={r.ok ? EMERALD : ROSE}>
              {r.ok ? '✓' : '✗'}
            </text>
          </g>
        );
      })}
      {cols.slice(1, 4).map((cx, i) => (
        <line key={i} x1={cx} y1={10} x2={cx} y2={10 + headH + rows.length * rowH} stroke="#cbd5e1" strokeWidth={1} />
      ))}
    </svg>
  );
}
