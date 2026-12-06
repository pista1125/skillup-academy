import { useId } from 'react';

/** 5.3 Méretarány, térkép – altéma-specifikus egyedi SVG-ábrák. */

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

/** Hosszabb SVG-feliratok tördelése, hogy biztosan beleférjenek a viewBox szélességébe. */
function wrapSvgCaption(caption: string | undefined, maxCharsPerLine: number): string[] {
  if (!caption) return [];
  const trimmed = caption.trim();
  if (!trimmed) return [];
  if (trimmed.length <= maxCharsPerLine) return [trimmed];

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// ─────────────────────────────────────────────────────────────
// 1. Térképlépték + vonalzó két város közötti útszakasszal
// ─────────────────────────────────────────────────────────────

/**
 * Térképen mért távolság, méretarány és valós távolság összefüggését mutató vonalzós ábra.
 * A `hideUnknown` paraméterrel kvízfeladatban elrejthető a keresett érték ('?').
 */
export function MapScaleRuler({
  pointA = 'A',
  pointB = 'B',
  scaleLabel = '1 : 50 000',
  mapDistanceLabel = '4 cm',
  realDistanceLabel = '2 km',
  rulerTicks = ['0', '1', '2', '3', '4 cm'],
  scaleBarMid = '1 km',
  scaleBarEnd = '2 km',
  hideUnknown = 'none',
  caption,
  maxWidth = 460,
}: {
  pointA?: string;
  pointB?: string;
  scaleLabel?: string;
  mapDistanceLabel?: string;
  realDistanceLabel?: string;
  rulerTicks?: string[];
  scaleBarMid?: string;
  scaleBarEnd?: string;
  hideUnknown?: 'none' | 'map' | 'real' | 'scale';
  caption?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `msr-arr-${uid}`;
  const gridId = `msr-grid-${uid}`;
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const height = 224 + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  const shownScale = hideUnknown === 'scale' ? '?' : scaleLabel;
  const shownMap = hideUnknown === 'map' ? '?' : mapDistanceLabel;
  const shownReal = hideUnknown === 'real' ? '?' : realDistanceLabel;

  const isUnknown = (txt: string) => txt.trim() === '?';

  const startX = 76;
  const endX = 384;
  const routeY = 86;
  const rulerY = 122;
  const tickCount = Math.max(2, rulerTicks.length);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Térképlépték és vonalzó: ${pointA} és ${pointB} között, méretarány ${shownScale}`}
      style={{ maxWidth }}
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
        </pattern>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      {/* Térképkártya háttér */}
      <rect x="12" y="8" width="436" height="154" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <rect x="20" y="16" width="420" height="94" rx={8} fill={`url(#${gridId})`} stroke="#e2e8f0" strokeWidth={1} />

      {/* Méretarány jelvény felül */}
      <rect
        x="148"
        y="22"
        width="164"
        height="24"
        rx={7}
        fill={isUnknown(shownScale) ? SOFT_ROSE : LILAC}
        stroke={isUnknown(shownScale) ? ROSE : PURPLE}
        strokeWidth={1.5}
      />
      <text
        x="230"
        y="38"
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={800}
        fill={isUnknown(shownScale) ? ROSE : '#4c1d95'}
      >
        Méretarány: {shownScale}
      </text>

      {/* Útszakasz A és B között */}
      <line x1={startX} y1={routeY} x2={endX} y2={routeY} stroke={PURPLE} strokeWidth={3.5} strokeLinecap="round" />

      {/* A pont */}
      <circle cx={startX} cy={routeY} r={11} fill={PURPLE} stroke="#ffffff" strokeWidth={2} />
      <text x={startX} y={routeY + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill="#ffffff">
        {pointA}
      </text>

      {/* B pont */}
      <circle cx={endX} cy={routeY} r={11} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={endX} y={routeY + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill="#ffffff">
        {pointB}
      </text>

      {/* Térképtávolság címke a vonal felett */}
      <rect
        x="176"
        y="54"
        width="108"
        height="22"
        rx={6}
        fill={isUnknown(shownMap) ? SOFT_ROSE : '#ffffff'}
        stroke={isUnknown(shownMap) ? ROSE : PURPLE}
        strokeWidth={1.4}
      />
      <text
        x="230"
        y="69"
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={isUnknown(shownMap) ? ROSE : PURPLE}
      >
        Térkép: {shownMap}
      </text>

      {/* Vonalzó sáv */}
      <rect x={startX - 14} y={rulerY} width={endX - startX + 28} height="30" rx={5} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.4} />
      {rulerTicks.map((lbl, idx) => {
        const tx = startX + (idx / (tickCount - 1)) * (endX - startX);
        return (
          <g key={`tick-${idx}`}>
            <line x1={tx} y1={rulerY} x2={tx} y2={rulerY + 11} stroke="#92400e" strokeWidth={1.6} />
            <text x={tx} y={rulerY + 23} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#78350f">
              {lbl}
            </text>
          </g>
        );
      })}

      {/* Alsó sáv: grafikus lépték + valós távolság */}
      <rect x="12" y="170" width="436" height="46" rx={10} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.3} />

      {/* Grafikus léptékvonal bal oldalon */}
      <text x="26" y="187" fontSize={10.5} fontWeight={800} fill={MUTED}>
        Léptékvonal:
      </text>
      <rect x="26" y="193" width="60" height="8" fill={SLATE} stroke={SLATE} strokeWidth={1} />
      <rect x="86" y="193" width="60" height="8" fill="#ffffff" stroke={SLATE} strokeWidth={1} />
      <text x="26" y="211" fontSize={9.5} fontWeight={700} fill={SLATE}>
        0
      </text>
      <text x="86" y="211" textAnchor="middle" fontSize={9.5} fontWeight={700} fill={SLATE}>
        {hideUnknown === 'real' ? '?' : scaleBarMid}
      </text>
      <text x="146" y="211" textAnchor="middle" fontSize={9.5} fontWeight={700} fill={SLATE}>
        {hideUnknown === 'real' ? '?' : scaleBarEnd}
      </text>

      {/* Nyíl és valós távolság doboz jobb oldalon */}
      <line x1="176" y1="193" x2="232" y2="193" stroke={EMERALD} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
      <rect
        x="244"
        y="179"
        width="190"
        height="28"
        rx={8}
        fill={isUnknown(shownReal) ? SOFT_ROSE : SOFT_EMERALD}
        stroke={isUnknown(shownReal) ? ROSE : EMERALD}
        strokeWidth={1.6}
      />
      <text
        x="339"
        y="197"
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={800}
        fill={isUnknown(shownReal) ? ROSE : '#065f46'}
      >
        Valóság: {shownReal}
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={234 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Hosszúság-átváltó lépcső méretarányhoz (cm ↔ km = 100 000)
// ─────────────────────────────────────────────────────────────

/**
 * A méretarány-számításoknál használt hosszúság-átváltási lépcső (mm ↔ cm ↔ m ↔ km),
 * külön kiemelve a 100 000 cm = 1 km (5 nulla!) közvetlen ugrást.
 */
export function UnitScaleLadder({
  highlightJump = 'cm-km',
  hideUnknown = false,
  caption,
  maxWidth = 460,
}: {
  highlightJump?: 'cm-km' | 'cm-m' | 'mm-cm' | 'all';
  hideUnknown?: boolean;
  caption?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrPurple = `usl-p-${uid}`;
  const arrEmerald = `usl-e-${uid}`;
  const arrRose = `usl-r-${uid}`;
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const height = 224 + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  const units = [
    { name: 'mm', x: 24, fill: '#f8fafc', stroke: SLATE, text: SLATE },
    { name: 'cm', x: 134, fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { name: 'm', x: 244, fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { name: 'km', x: 354, fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  ];

  const steps = [
    { from: 0, to: 1, factor: '10', key: 'mm-cm' },
    { from: 1, to: 2, factor: '100', key: 'cm-m' },
    { from: 2, to: 3, factor: '1000', key: 'm-km' },
  ];

  const jumpText = hideUnknown ? '?' : '100 000 (5 nulla!)';

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Hosszúság-átváltó lépcső méretarányhoz: milliméter, centiméter, méter és kilométer között"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrPurple} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
        </marker>
        <marker id={arrEmerald} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
        <marker id={arrRose} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={ROSE} />
        </marker>
      </defs>

      <rect x="8" y="8" width="444" height="208" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="28" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        Hosszúság-átváltás: nagyobbra osztunk, kisebbre szorzunk
      </text>

      {/* Lépcső nyilak (felül : , alul · ) */}
      {steps.map((st) => {
        const x1 = units[st.from].x + 82;
        const x2 = units[st.to].x;
        const midX = (x1 + x2) / 2;
        const isHi = highlightJump === 'all' || highlightJump === st.key;
        const shownFactor = hideUnknown ? '?' : st.factor;
        return (
          <g key={st.key}>
            <line
              x1={x1 + 2}
              y1="72"
              x2={x2 - 4}
              y2="72"
              stroke={PURPLE}
              strokeWidth={isHi ? 2.4 : 1.8}
              markerEnd={`url(#${arrPurple})`}
            />
            <rect
              x={midX - 18}
              y="46"
              width="36"
              height="19"
              rx={5}
              fill={hideUnknown ? SOFT_ROSE : '#ffffff'}
              stroke={hideUnknown ? ROSE : PURPLE}
              strokeWidth={1.2}
            />
            <text x={midX} y="59" textAnchor="middle" fontSize={11} fontWeight={800} fill={hideUnknown ? ROSE : PURPLE}>
              :{shownFactor}
            </text>

            <line
              x1={x2 - 2}
              y1="100"
              x2={x1 + 4}
              y2="100"
              stroke={EMERALD}
              strokeWidth={isHi ? 2.4 : 1.8}
              markerEnd={`url(#${arrEmerald})`}
            />
            <rect
              x={midX - 18}
              y="106"
              width="36"
              height="19"
              rx={5}
              fill={hideUnknown ? SOFT_ROSE : '#ffffff'}
              stroke={hideUnknown ? ROSE : EMERALD}
              strokeWidth={1.2}
            />
            <text x={midX} y="119" textAnchor="middle" fontSize={11} fontWeight={800} fill={hideUnknown ? ROSE : EMERALD}>
              ·{shownFactor}
            </text>
          </g>
        );
      })}

      {/* Mértékegység dobozok */}
      {units.map((u) => (
        <g key={u.name}>
          <rect x={u.x} y="62" width="82" height="48" rx={10} fill={u.fill} stroke={u.stroke} strokeWidth={2} />
          <text x={u.x + 41} y="92" textAnchor="middle" fontSize={17} fontWeight={800} fill={u.text}>
            {u.name}
          </text>
        </g>
      ))}

      {/* Kiemelt közvetlen cm ↔ km ugrás alul */}
      <path
        d="M 175 112 Q 175 158 285 158 Q 395 158 395 114"
        fill="none"
        stroke={ROSE}
        strokeWidth={highlightJump === 'cm-km' || highlightJump === 'all' ? 2.5 : 1.6}
        strokeDasharray="5 3"
        markerEnd={`url(#${arrRose})`}
      />
      <rect
        x="182"
        y="142"
        width="206"
        height="26"
        rx={8}
        fill={hideUnknown ? SOFT_ROSE : '#ffffff'}
        stroke={ROSE}
        strokeWidth={1.6}
      />
      <text x="285" y="159" textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        cm → km : {jumpText}
      </text>

      {/* Alsó emlékeztető csík */}
      <rect
        x="22"
        y="178"
        width="416"
        height="28"
        rx={8}
        fill={hideUnknown ? SOFT_ROSE : SOFT_AMBER}
        stroke={hideUnknown ? ROSE : AMBER}
        strokeWidth={1.2}
      />
      <text x="230" y="196" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={hideUnknown ? ROSE : '#92400e'}>
        {hideUnknown ? 'Térkép-szupertrükk: 1 km = ? cm' : 'Térkép-szupertrükk: 1 km = 1000 m = 100 000 cm (5 nulla!)'}
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={234 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Kicsinyített szoba/telek alaprajz (hossz és k² területarány)
// ─────────────────────────────────────────────────────────────

/**
 * Alaprajz és valós szoba/telek összehasonlító ábrája.
 * `showAreaRatio=true` esetén kiemeli a 8. osztályos területarány-szabályt (1 : k²).
 */
export function FloorPlanCompare({
  title = 'Szoba alaprajza',
  scaleLabel = '1 : 100',
  planWidthLabel = '5 cm',
  planHeightLabel = '4 cm',
  realWidthLabel = '5 m',
  realHeightLabel = '4 m',
  planAreaLabel = '20 cm²',
  realAreaLabel = '20 m²',
  showAreaRatio = false,
  areaRatioLabel = 'Területarány: 1 : 100² = 1 : 10 000',
  hideUnknown = 'none',
  caption,
  maxWidth = 460,
}: {
  title?: string;
  scaleLabel?: string;
  planWidthLabel?: string;
  planHeightLabel?: string;
  realWidthLabel?: string;
  realHeightLabel?: string;
  planAreaLabel?: string;
  realAreaLabel?: string;
  showAreaRatio?: boolean;
  areaRatioLabel?: string;
  hideUnknown?: 'none' | 'plan' | 'real' | 'area';
  caption?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const gridId = `fpc-g-${uid}`;
  const arrowId = `fpc-a-${uid}`;
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const baseH = showAreaRatio ? 242 : 196;
  const height = baseH + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  const pW = hideUnknown === 'plan' ? '?' : planWidthLabel;
  const pH = hideUnknown === 'plan' ? '?' : planHeightLabel;
  const rW = hideUnknown === 'real' || hideUnknown === 'area' ? '?' : realWidthLabel;
  const rH = hideUnknown === 'real' || hideUnknown === 'area' ? '?' : realHeightLabel;
  const rArea = hideUnknown === 'area' ? '?' : realAreaLabel;
  const isQ = (t: string) => t.trim() === '?';

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${title} méretarányos összehasonlítása (${scaleLabel})`}
      style={{ maxWidth }}
    >
      <defs>
        <pattern id={gridId} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M 14 0 L 0 0 0 14" fill="none" stroke="#c7d2fe" strokeWidth="0.9" />
        </pattern>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
        </marker>
      </defs>

      <rect x="8" y="8" width="444" height={baseH - 16} rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="28" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title} ({scaleLabel})
      </text>

      {/* Bal oldal: Alaprajz */}
      <text x="104" y="49" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={PURPLE}>
        Alaprajz (rajz)
      </text>
      <rect x="50" y="60" width="108" height="76" rx={4} fill={`url(#${gridId})`} stroke={PURPLE} strokeWidth={2.2} />
      <text
        x="104"
        y="102"
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={isQ(planAreaLabel) ? ROSE : '#4c1d95'}
      >
        {showAreaRatio ? planAreaLabel : 'Alaprajz'}
      </text>
      <text
        x="104"
        y="153"
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={isQ(pW) ? ROSE : PURPLE}
      >
        {pW}
      </text>
      <text
        x="38"
        y="102"
        textAnchor="end"
        fontSize={12}
        fontWeight={800}
        fill={isQ(pH) ? ROSE : PURPLE}
      >
        {pH}
      </text>

      {/* Középső nyíl */}
      <line x1="176" y1="98" x2="256" y2="98" stroke={PURPLE} strokeWidth={2.4} markerEnd={`url(#${arrowId})`} />
      <rect x="180" y="72" width="74" height="20" rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x="217" y="86" textAnchor="middle" fontSize={11} fontWeight={800} fill="#4c1d95">
        {scaleLabel}
      </text>

      {/* Jobb oldal: Valóság */}
      <text x="352" y="49" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={EMERALD}>
        Valóság
      </text>
      <rect x="282" y="56" width="140" height="96" rx={6} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={2.2} />
      <text
        x="352"
        y="108"
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={800}
        fill={isQ(rArea) ? ROSE : '#065f46'}
      >
        {showAreaRatio ? rArea : 'Valós méret'}
      </text>
      <text
        x="352"
        y="170"
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={isQ(rW) ? ROSE : EMERALD}
      >
        {rW}
      </text>
      <text
        x="274"
        y="108"
        textAnchor="end"
        fontSize={12}
        fontWeight={800}
        fill={isQ(rH) ? ROSE : EMERALD}
      >
        {rH}
      </text>

      {/* 8. osztályos k² területarány sáv */}
      {showAreaRatio && (
        <g>
          <rect
            x="22"
            y="188"
            width="416"
            height="34"
            rx={8}
            fill={hideUnknown === 'area' ? SOFT_ROSE : SOFT_AMBER}
            stroke={hideUnknown === 'area' ? ROSE : AMBER}
            strokeWidth={1.5}
          />
          <text
            x="230"
            y="209"
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill={hideUnknown === 'area' ? ROSE : '#92400e'}
          >
            {hideUnknown === 'area' ? 'Területarány = ?' : areaRatioLabel}
          </text>
        </g>
      )}

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={baseH + 10 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Kicsinyítés (1 : M) vs. Nagyítás (M : 1) összehasonlító kártya
// ─────────────────────────────────────────────────────────────

/**
 * Kicsinyítés (1 : M) és nagyítás (M : 1) szembeállítása – a 8. osztályos anyag egyik kulcsfogalma.
 * Támogatja az egyedi módot ('shrink' | 'enlarge' | 'both') és a kvízes `hideUnknown` opciót.
 */
export function ZoomScaleCard({
  mode = 'both',
  shrinkScale = '1 : 50',
  shrinkRealLabel = 'Valóság: 10 m',
  shrinkDrawingLabel = 'Rajz: 20 cm',
  enlargeScale = '10 : 1',
  enlargeRealLabel = 'Valóság: 6 mm',
  enlargeDrawingLabel = 'Rajz: 60 mm (6 cm)',
  hideUnknown = 'none',
  caption,
  maxWidth = 460,
}: {
  mode?: 'both' | 'shrink' | 'enlarge';
  shrinkScale?: string;
  shrinkRealLabel?: string;
  shrinkDrawingLabel?: string;
  enlargeScale?: string;
  enlargeRealLabel?: string;
  enlargeDrawingLabel?: string;
  hideUnknown?: 'none' | 'drawing' | 'real' | 'scale';
  caption?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrIndigo = `zsc-i-${uid}`;
  const arrAmber = `zsc-a-${uid}`;
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const baseH = mode === 'both' ? 204 : 144;
  const height = baseH + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  const maskVal = (role: 'drawing' | 'real' | 'scale', val: string) =>
    hideUnknown === role ? '?' : val;

  const isQ = (v: string) => v.trim() === '?';

  if (mode !== 'both') {
    const isEnlarge = mode === 'enlarge';
    const accent = isEnlarge ? AMBER : INDIGO;
    const soft = isEnlarge ? SOFT_AMBER : SOFT_INDIGO;
    const title = isEnlarge ? 'Nagyítás (Rajz > Valóság)' : 'Kicsinyítés (Rajz < Valóság)';
    const scaleTxt = maskVal('scale', isEnlarge ? enlargeScale : shrinkScale);
    const realTxt = maskVal('real', isEnlarge ? enlargeRealLabel : shrinkRealLabel);
    const drawTxt = maskVal('drawing', isEnlarge ? enlargeDrawingLabel : shrinkDrawingLabel);

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${title}: ${scaleTxt}`}
        style={{ maxWidth }}
      >
        <defs>
          <marker id={arrIndigo} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={accent} />
          </marker>
        </defs>

        <rect x="10" y="8" width="440" height="128" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
        <text x="230" y="29" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>

        <rect
          x="170"
          y="38"
          width="120"
          height="24"
          rx={7}
          fill={isQ(scaleTxt) ? SOFT_ROSE : soft}
          stroke={isQ(scaleTxt) ? ROSE : accent}
          strokeWidth={1.6}
        />
        <text
          x="230"
          y="54"
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={800}
          fill={isQ(scaleTxt) ? ROSE : SLATE}
        >
          {scaleTxt}
        </text>

        <rect
          x="26"
          y="78"
          width="160"
          height="40"
          rx={9}
          fill={isQ(drawTxt) ? SOFT_ROSE : LILAC}
          stroke={isQ(drawTxt) ? ROSE : PURPLE}
          strokeWidth={1.6}
        />
        <text
          x="106"
          y="102"
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={800}
          fill={isQ(drawTxt) ? ROSE : '#4c1d95'}
        >
          {drawTxt}
        </text>

        <line x1="196" y1="98" x2="262" y2="98" stroke={accent} strokeWidth={2.4} markerEnd={`url(#${arrIndigo})`} />

        <rect
          x="274"
          y="78"
          width="160"
          height="40"
          rx={9}
          fill={isQ(realTxt) ? SOFT_ROSE : SOFT_EMERALD}
          stroke={isQ(realTxt) ? ROSE : EMERALD}
          strokeWidth={1.6}
        />
        <text
          x="354"
          y="102"
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={800}
          fill={isQ(realTxt) ? ROSE : '#065f46'}
        >
          {realTxt}
        </text>

        {captionLines.map((line, li) => (
          <text
            key={`cap-${li}`}
            x={width / 2}
            y={baseH + 10 + li * 16}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill={INDIGO}
          >
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'both'
  const sScale = maskVal('scale', shrinkScale);
  const eScale = maskVal('scale', enlargeScale);
  const sReal = maskVal('real', shrinkRealLabel);
  const sDraw = maskVal('drawing', shrinkDrawingLabel);
  const eReal = maskVal('real', enlargeRealLabel);
  const eDraw = maskVal('drawing', enlargeDrawingLabel);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Kicsinyítés (1 : M) és nagyítás (M : 1) összehasonlítása"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrIndigo} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={INDIGO} />
        </marker>
        <marker id={arrAmber} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={AMBER} />
        </marker>
      </defs>

      {/* Bal kártya: Kicsinyítés */}
      <rect x="8" y="8" width="216" height="186" rx={12} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.6} />
      <rect x="18" y="16" width="196" height="24" rx={7} fill={SOFT_INDIGO} />
      <text x="116" y="32" textAnchor="middle" fontSize={12} fontWeight={800} fill="#312e81">
        Kicsinyítés ({sScale})
      </text>

      {/* Kicsinyítés vizuális blokkok */}
      <rect x="34" y="54" width="38" height="30" rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x="53" y="73" textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#4c1d95">
        Rajz
      </text>
      <line x1="80" y1="69" x2="112" y2="69" stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrIndigo})`} />
      <rect x="122" y="46" width="84" height="52" rx={6} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.6} />
      <text x="164" y="76" textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#065f46">
        Valóság
      </text>

      <text x="116" y="124" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={isQ(sDraw) ? ROSE : PURPLE}>
        {sDraw}
      </text>
      <text x="116" y="142" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={isQ(sReal) ? ROSE : EMERALD}>
        {sReal}
      </text>
      <rect x="22" y="156" width="188" height="26" rx={6} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1} />
      <text x="116" y="173" textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Az 1 áll elöl → rajz kisebb
      </text>

      {/* Jobb kártya: Nagyítás */}
      <rect x="236" y="8" width="216" height="186" rx={12} fill="#f8fafc" stroke={AMBER} strokeWidth={1.6} />
      <rect x="246" y="16" width="196" height="24" rx={7} fill={SOFT_AMBER} />
      <text x="344" y="32" textAnchor="middle" fontSize={12} fontWeight={800} fill="#92400e">
        Nagyítás ({eScale})
      </text>

      {/* Nagyítás vizuális blokkok */}
      <rect x="256" y="46" width="84" height="52" rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x="298" y="76" textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#4c1d95">
        Rajz
      </text>
      <line x1="348" y1="69" x2="380" y2="69" stroke={AMBER} strokeWidth={2} markerEnd={`url(#${arrAmber})`} />
      <rect x="390" y="57" width="36" height="24" rx={4} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.6} />
      <text x="408" y="73" textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#065f46">
        Való
      </text>

      <text x="344" y="124" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={isQ(eDraw) ? ROSE : PURPLE}>
        {eDraw}
      </text>
      <text x="344" y="142" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={isQ(eReal) ? ROSE : EMERALD}>
        {eReal}
      </text>
      <rect x="250" y="156" width="188" height="26" rx={6} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1} />
      <text x="344" y="173" textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Az 1 áll hátul → rajz nagyobb
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={baseH + 10 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Kétirányú térképszámítás és méretarány-meghatározás folyamatábra
// ─────────────────────────────────────────────────────────────

export function ScaleDirectionFlow({
  mode = 'map-to-real',
  caption,
  maxWidth = 460,
}: {
  mode?: 'map-to-real' | 'real-to-map-and-find';
  caption?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrPurple = `sdf-p-${uid}`;
  const arrEmerald = `sdf-e-${uid}`;
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const baseH = mode === 'map-to-real' ? 168 : 210;
  const height = baseH + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  if (mode === 'map-to-real') {
    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Térképről a valóságra számítás lépései: szorzás M-mel és átváltás"
        style={{ maxWidth }}
      >
        <defs>
          <marker id={arrPurple} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
          </marker>
          <marker id={arrEmerald} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
          </marker>
        </defs>

        <rect x="8" y="8" width="444" height="152" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
        <text x="230" y="29" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          Térképről a valóságra (kicsiből a nagyba → szorzás!)
        </text>

        {/* 1. lépés */}
        <rect x="20" y="44" width="114" height="58" rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
        <text x="77" y="67" textAnchor="middle" fontSize={11} fontWeight={800} fill="#4c1d95">
          Térképen mért
        </text>
        <text x="77" y="86" textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
          6 cm
        </text>

        <line x1="138" y1="73" x2="170" y2="73" stroke={PURPLE} strokeWidth={2.2} markerEnd={`url(#${arrPurple})`} />
        <text x="154" y="63" textAnchor="middle" fontSize={10.5} fontWeight={800} fill={PURPLE}>
          · 25 000
        </text>

        {/* 2. lépés */}
        <rect x="174" y="44" width="114" height="58" rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
        <text x="231" y="67" textAnchor="middle" fontSize={11} fontWeight={800} fill="#312e81">
          Valóság cm-ben
        </text>
        <text x="231" y="86" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
          150 000 cm
        </text>

        <line x1="292" y1="73" x2="324" y2="73" stroke={EMERALD} strokeWidth={2.2} markerEnd={`url(#${arrEmerald})`} />
        <text x="308" y="63" textAnchor="middle" fontSize={10} fontWeight={800} fill={EMERALD}>
          : 100 000
        </text>

        {/* 3. lépés */}
        <rect x="328" y="44" width="112" height="58" rx={9} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.6} />
        <text x="384" y="67" textAnchor="middle" fontSize={11} fontWeight={800} fill="#065f46">
          Valóság km-ben
        </text>
        <text x="384" y="86" textAnchor="middle" fontSize={13.5} fontWeight={800} fill={EMERALD}>
          1,5 km
        </text>

        {/* Gyors út alul */}
        <rect x="20" y="116" width="420" height="32" rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
        <text x="230" y="136" textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
          Gyors út: 1 cm → 250 m = 0,25 km, ezért 6 cm → 6 · 0,25 = 1,5 km!
        </text>

        {captionLines.map((line, li) => (
          <text
            key={`cap-${li}`}
            x={width / 2}
            y={baseH + 10 + li * 16}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill={INDIGO}
          >
            {line}
          </text>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Valóságból térképre számítás és a méretarány meghatározása"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrPurple} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
        </marker>
        <marker id={arrEmerald} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      <rect x="8" y="8" width="444" height="194" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />

      {/* Felső sáv: Valóság → Térkép */}
      <text x="230" y="28" textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        1. Valóságból térképre (1 : 200 000, táv = 15 km)
      </text>
      <rect x="20" y="38" width="108" height="44" rx={8} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.5} />
      <text x="74" y="64" textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
        15 km
      </text>
      <line x1="132" y1="60" x2="168" y2="60" stroke={EMERALD} strokeWidth={2} markerEnd={`url(#${arrEmerald})`} />
      <text x="150" y="51" textAnchor="middle" fontSize={9.5} fontWeight={800} fill={EMERALD}>
        · 100 000
      </text>

      <rect x="172" y="38" width="118" height="44" rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.5} />
      <text x="231" y="64" textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#312e81">
        1 500 000 cm
      </text>
      <line x1="294" y1="60" x2="332" y2="60" stroke={PURPLE} strokeWidth={2} markerEnd={`url(#${arrPurple})`} />
      <text x="313" y="51" textAnchor="middle" fontSize={9.5} fontWeight={800} fill={PURPLE}>
        : 200 000
      </text>

      <rect x="336" y="38" width="104" height="44" rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x="388" y="64" textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
        7,5 cm
      </text>

      {/* Elválasztó vonal */}
      <line x1="24" y1="98" x2="436" y2="98" stroke="#e2e8f0" strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Alsó sáv: Méretarány keresése */}
      <text x="230" y="118" textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        2. Méretarány kiszámítása (rajz: 4 cm, valóság: 10 km)
      </text>
      <rect x="20" y="128" width="144" height="58" rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x="92" y="147" textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        Azonos egység (cm)
      </text>
      <text x="92" y="169" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={INDIGO}>
        4 cm : 1 000 000 cm
      </text>

      <line x1="168" y1="157" x2="204" y2="157" stroke={PURPLE} strokeWidth={2} markerEnd={`url(#${arrPurple})`} />
      <text x="186" y="148" textAnchor="middle" fontSize={10} fontWeight={800} fill={PURPLE}>
        : 4
      </text>

      <rect x="208" y="128" width="232" height="58" rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <text x="324" y="148" textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
        Egyszerűsített méretarány
      </text>
      <text x="324" y="172" textAnchor="middle" fontSize={16} fontWeight={800} fill="#78350f">
        1 : 250 000
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={baseH + 10 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Grafikus léptékvonal részletes leolvasása
// ─────────────────────────────────────────────────────────────

export function GraphicScaleBarDiagram({
  caption,
  maxWidth = 460,
}: {
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const baseH = 166;
  const height = baseH + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  const barX = 56;
  const segW = 86;
  const barY = 58;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Grafikus léptékvonal leolvasása: 2 cm felel meg 1 km-nek, azaz 1 : 50 000"
      style={{ maxWidth }}
    >
      <rect x="8" y="8" width="444" height="150" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="29" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        Grafikus léptékvonal leolvasása (térkép alján)
      </text>

      {/* Felső valós távolság feliratok */}
      {['0 km', '1 km', '2 km', '3 km', '4 km'].map((lbl, idx) => (
        <text
          key={`km-${idx}`}
          x={barX + idx * segW}
          y={barY - 8}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={800}
          fill={EMERALD}
        >
          {lbl}
        </text>
      ))}

      {/* Fekete-fehér léptékszakaszok */}
      {[0, 1, 2, 3].map((idx) => (
        <rect
          key={`seg-${idx}`}
          x={barX + idx * segW}
          y={barY}
          width={segW}
          height={16}
          fill={idx % 2 === 0 ? SLATE : '#ffffff'}
          stroke={SLATE}
          strokeWidth={1.6}
        />
      ))}

      {/* Alsó centiméter beosztás */}
      {['0 cm', '2 cm', '4 cm', '6 cm', '8 cm'].map((lbl, idx) => (
        <g key={`cm-${idx}`}>
          <line
            x1={barX + idx * segW}
            y1={barY + 16}
            x2={barX + idx * segW}
            y2={barY + 24}
            stroke={PURPLE}
            strokeWidth={1.5}
          />
          <text
            x={barX + idx * segW}
            y={barY + 37}
            textAnchor="middle"
            fontSize={11}
            fontWeight={800}
            fill={PURPLE}
          >
            {lbl}
          </text>
        </g>
      ))}

      {/* Összefoglaló átváltási sáv */}
      <rect x="24" y="112" width="412" height="32" rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x="230" y="132" textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#4c1d95">
        2 cm ↔ 1 km = 100 000 cm  ⇒  1 cm ↔ 50 000 cm  ⇒  1 : 50 000
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={baseH + 10 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Két különböző méretarányú térkép összehasonlítása
// ─────────────────────────────────────────────────────────────

export function TwoMapsCompare({
  realDistance = '6 km',
  scale1 = '1 : 50 000',
  length1 = '12 cm',
  scale2 = '1 : 150 000',
  length2 = '4 cm',
  caption,
  maxWidth = 460,
}: {
  realDistance?: string;
  scale1?: string;
  length1?: string;
  scale2?: string;
  length2?: string;
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const baseH = 192;
  const height = baseH + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Ugyanaz a ${realDistance} valós út két térképen: ${scale1} esetén ${length1}, ${scale2} esetén ${length2}`}
      style={{ maxWidth }}
    >
      <rect x="8" y="8" width="444" height="176" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="29" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        Ugyanaz a {realDistance} valós út két különböző térképen
      </text>

      {/* 1. térkép */}
      <rect x="22" y="42" width="416" height="44" rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
      <text x="34" y="61" fontSize={11} fontWeight={800} fill={PURPLE}>
        1. térkép ({scale1})
      </text>
      <text x="34" y="77" fontSize={10} fontWeight={700} fill={MUTED}>
        kisebb M → részletesebb rajz
      </text>
      <line x1="196" y1="64" x2="364" y2="64" stroke={PURPLE} strokeWidth={5} strokeLinecap="round" />
      <circle cx="196" cy="64" r={4.5} fill={PURPLE} />
      <circle cx="364" cy="64" r={4.5} fill={PURPLE} />
      <text x="402" y="68" textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
        {length1}
      </text>

      {/* 2. térkép */}
      <rect x="22" y="96" width="416" height="44" rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x="34" y="115" fontSize={11} fontWeight={800} fill={INDIGO}>
        2. térkép ({scale2})
      </text>
      <text x="34" y="131" fontSize={10} fontWeight={700} fill={MUTED}>
        3-szor nagyobb M → 3-szor rövidebb!
      </text>
      <line x1="196" y1="118" x2="252" y2="118" stroke={INDIGO} strokeWidth={5} strokeLinecap="round" />
      <circle cx="196" cy="118" r={4.5} fill={INDIGO} />
      <circle cx="252" cy="118" r={4.5} fill={INDIGO} />
      <text x="402" y="122" textAnchor="middle" fontSize={13} fontWeight={800} fill={INDIGO}>
        {length2}
      </text>

      {/* Fordított arányosság sáv */}
      <rect x="22" y="148" width="416" height="26" rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.2} />
      <text x="230" y="165" textAnchor="middle" fontSize={11} fontWeight={800} fill="#065f46">
        Fordított arányosság: d₁ · M₁ = d₂ · M₂  (12 · 50 000 = 4 · 150 000 = 600 000 cm)
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={baseH + 10 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Nagyságrendi ellenőrzés és felvételi buktató-pajzs
// ─────────────────────────────────────────────────────────────

export function ScaleSanityCheckCard({
  caption,
  maxWidth = 460,
}: {
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 460;
  const baseH = 152;
  const height = baseH + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  const cards = [
    {
      title: '1. Iránypróba',
      line1: '1 : M → Rajz < Való',
      line2: 'M : 1 → Rajz > Való',
      bg: LILAC,
      stroke: PURPLE,
      fg: '#4c1d95',
    },
    {
      title: '2. Nullaszámlálás',
      line1: '1 m = 100 cm (2 nulla)',
      line2: '1 km = 100 000 cm (5!)',
      bg: SOFT_AMBER,
      stroke: AMBER,
      fg: '#92400e',
    },
    {
      title: '3. Terület-csapda',
      line1: 'Hossz: 1 : M',
      line2: 'Terület: 1 : M²',
      bg: SOFT_ROSE,
      stroke: ROSE,
      fg: '#9f1239',
    },
  ];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Három nagyságrendi ellenőrző szabály méretarányos felvételi feladatokhoz"
      style={{ maxWidth }}
    >
      <rect x="8" y="8" width="444" height="136" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="29" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        3 másodperces nagyságrendi ellenőrzés beadás előtt
      </text>

      {cards.map((c, idx) => {
        const x = 18 + idx * 144;
        return (
          <g key={c.title}>
            <rect x={x} y="42" width="136" height="88" rx={9} fill={c.bg} stroke={c.stroke} strokeWidth={1.5} />
            <text x={x + 68} y="62" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={c.fg}>
              {c.title}
            </text>
            <line x1={x + 12} y1="71" x2={x + 124} y2="71" stroke={c.stroke} strokeOpacity={0.35} strokeWidth={1.2} />
            <text x={x + 68} y="92" textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
              {c.line1}
            </text>
            <text x={x + 68} y="112" textAnchor="middle" fontSize={10.5} fontWeight={800} fill={c.fg}>
              {c.line2}
            </text>
          </g>
        );
      })}

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={baseH + 10 + li * 16}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={INDIGO}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}
