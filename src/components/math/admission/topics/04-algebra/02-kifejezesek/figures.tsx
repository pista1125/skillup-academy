import { useId } from 'react';

/** 4.2 Betűs kifejezések, helyettesítési érték, összevonás – altéma-specifikus ábrák. */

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
// 1. Szövegből betűs kifejezés: fordítókártyák
// ─────────────────────────────────────────────────────────────

export interface TranslationRow {
  phrase: string;
  expr: string;
  tone?: 'purple' | 'indigo' | 'emerald' | 'amber' | 'rose';
}

export function ExpressionTranslationCards({
  title = 'Szöveges kifejezés → betűs alak',
  rows = [
    { phrase: 'Az a-nál 5-tel nagyobb szám', expr: 'a + 5', tone: 'purple' },
    { phrase: 'Az x szám háromszorosa', expr: '3 · x = 3x', tone: 'indigo' },
    { phrase: 'Az n szám fele', expr: 'n / 2', tone: 'emerald' },
    { phrase: 'A b-ből kivonunk 4-et', expr: 'b − 4', tone: 'amber' },
  ],
  maxWidth = 460,
}: {
  title?: string;
  rows?: TranslationRow[];
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `expr-arr-${uid}`;

  const w = 456;
  const rowH = 38;
  const gap = 8;
  const topY = 34;
  const h = topY + rows.length * rowH + (rows.length - 1) * gap + 12;

  const toneMap = {
    purple: { fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    indigo: { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    emerald: { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
    amber: { fill: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
    rose: { fill: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
  };

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={PURPLE} />
        </marker>
      </defs>

      <text x={w / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {rows.map((r, i) => {
        const y = topY + i * (rowH + gap);
        const palette = toneMap[r.tone ?? 'purple'];
        return (
          <g key={`${r.phrase}-${i}`}>
            <rect x={12} y={y} width={250} height={rowH} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
            <text x={24} y={y + 23} fontSize={12} fontWeight={600} fill={SLATE}>
              {r.phrase}
            </text>

            <line
              x1={268}
              y1={y + rowH / 2}
              x2={300}
              y2={y + rowH / 2}
              stroke={PURPLE}
              strokeWidth={2}
              markerEnd={`url(#${arrowId})`}
            />

            <rect
              x={308}
              y={y}
              width={136}
              height={rowH}
              rx={8}
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth={1.6}
            />
            <text x={376} y={y + 24} textAnchor="middle" fontSize={14} fontWeight={800} fill={palette.text}>
              {r.expr}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Helyettesítési folyamatdoboz: zárójeles behelyettesítés
// ─────────────────────────────────────────────────────────────

export function SubstitutionFlowBox({
  title = 'Helyettesítés: zárójel védi a negatív számot!',
  inputLabel = 'x = −2',
  templateLabel = '3 · (   )² − 4 · (   ) + 1',
  substitutedLabel = '3 · (−2)² − 4 · (−2) + 1',
  breakdownLabel = '3 · 4 + 8 + 1',
  resultLabel = '21',
  warningNote = 'Figyelem: (−2)² = +4, de −2² = −4!',
  maxWidth = 460,
}: {
  title?: string;
  inputLabel?: string;
  templateLabel?: string;
  substitutedLabel?: string;
  breakdownLabel?: string;
  resultLabel?: string;
  warningNote?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `sub-arr-${uid}`;
  const w = 456;
  const h = warningNote ? 210 : 184;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={INDIGO} />
        </marker>
      </defs>

      <text x={w / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {/* Bemenet */}
      <rect x={16} y={36} width={104} height={46} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={68} y={53} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        Bemenet
      </text>
      <text x={68} y={71} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#4c1d95">
        {inputLabel}
      </text>

      <line x1={124} y1={59} x2={148} y2={59} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrowId})`} />

      {/* Sablon doboz */}
      <rect x={156} y={32} width={284} height={54} rx={10} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={298} y={49} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#312e81">
        1. Készíts üres zárójelet minden betű helyére!
      </text>
      <text x={298} y={72} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e1b4b">
        {templateLabel}
      </text>

      {/* Lefelé nyíl */}
      <line x1={298} y1={88} x2={298} y2={108} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrowId})`} />

      {/* Behelyettesítés és kiszámolás */}
      <rect x={16} y={114} width={296} height={56} rx={10} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={164} y={134} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        2. {substitutedLabel}
      </text>
      <text x={164} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        = {breakdownLabel}
      </text>

      <line x1={316} y1={142} x2={342} y2={142} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrowId})`} />

      {/* Eredmény */}
      <rect
        x={350}
        y={114}
        width={90}
        height={56}
        rx={10}
        fill={resultLabel === '?' ? SOFT_AMBER : SOFT_EMERALD}
        stroke={resultLabel === '?' ? AMBER : EMERALD}
        strokeWidth={1.8}
      />
      <text x={395} y={133} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={resultLabel === '?' ? '#92400e' : '#065f46'}>
        Érték
      </text>
      <text x={395} y={156} textAnchor="middle" fontSize={18} fontWeight={800} fill={resultLabel === '?' ? '#92400e' : '#065f46'}>
        {resultLabel}
      </text>

      {warningNote && (
        <g>
          <rect x={44} y={180} width={368} height={24} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.1} />
          <text x={228} y={196} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
            {warningNote}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Egynemű kifejezések csoportosítása (csempék)
// ─────────────────────────────────────────────────────────────

export interface TermGroupColumn {
  groupTitle: string;
  terms: string[];
  sumLabel: string;
  tone: 'purple' | 'indigo' | 'emerald' | 'amber';
}

export function LikeTermsGrouping({
  title = 'Összevonás: csak az egynemű csempék vonhatók össze!',
  sourceExpr = '3x² + 5x − 2 + x² − 2x + 7',
  groups = [
    { groupTitle: 'x²-es tagok', terms: ['+3x²', '+x²'], sumLabel: '4x²', tone: 'purple' },
    { groupTitle: 'x-es tagok', terms: ['+5x', '−2x'], sumLabel: '+3x', tone: 'indigo' },
    { groupTitle: 'Számok (konstans)', terms: ['−2', '+7'], sumLabel: '+5', tone: 'emerald' },
  ],
  resultExpr = '4x² + 3x + 5',
  maxWidth = 468,
}: {
  title?: string;
  sourceExpr?: string;
  groups?: TermGroupColumn[];
  resultExpr?: string;
  maxWidth?: number;
}) {
  const w = 464;
  const maxTerms = Math.max(...groups.map((g) => g.terms.length), 2);
  const colH = 58 + maxTerms * 24;
  const sumY = 70 + colH - 10;
  const resultY = 70 + colH + 10;
  const h = 70 + colH + 48;
  const padX = 14;
  const gap = 10;
  const colW = (w - padX * 2 - gap * (groups.length - 1)) / groups.length;

  const toneMap = {
    purple: { fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    indigo: { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    emerald: { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
    amber: { fill: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
  };

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={w / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {/* Kiinduló kifejezés */}
      <rect x={24} y={28} width={w - 48} height={32} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={w / 2} y={49} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {sourceExpr}
      </text>

      {/* Oszlopok */}
      {groups.map((g, idx) => {
        const x = padX + idx * (colW + gap);
        const palette = toneMap[g.tone];
        return (
          <g key={`${g.groupTitle}-${idx}`}>
            <rect x={x} y={70} width={colW} height={colH} rx={9} fill="#ffffff" stroke={palette.stroke} strokeWidth={1.5} />
            <rect x={x} y={70} width={colW} height={24} rx={9} fill={palette.fill} />
            <rect x={x} y={84} width={colW} height={10} fill={palette.fill} />
            <text x={x + colW / 2} y={86} textAnchor="middle" fontSize={11} fontWeight={800} fill={palette.text}>
              {g.groupTitle}
            </text>

            {g.terms.map((t, ti) => (
              <g key={`${t}-${ti}`}>
                <rect
                  x={x + 12}
                  y={100 + ti * 24}
                  width={colW - 24}
                  height={20}
                  rx={5}
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth={1}
                />
                <text x={x + colW / 2} y={114 + ti * 24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={palette.text}>
                  {t}
                </text>
              </g>
            ))}

            <text x={x + colW / 2} y={sumY} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={palette.text}>
              = {g.sumLabel}
            </text>
          </g>
        );
      })}

      {/* Végeredmény */}
      <rect
        x={54}
        y={resultY}
        width={w - 108}
        height={30}
        rx={8}
        fill={resultExpr === '?' ? SOFT_AMBER : SOFT_EMERALD}
        stroke={resultExpr === '?' ? AMBER : EMERALD}
        strokeWidth={1.6}
      />
      <text
        x={w / 2}
        y={resultY + 20}
        textAnchor="middle"
        fontSize={14}
        fontWeight={800}
        fill={resultExpr === '?' ? '#92400e' : '#065f46'}
      >
        Összevont alak: {resultExpr}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Geometriai kifejezések: téglalap és összetett alakzat
// ─────────────────────────────────────────────────────────────

export function ShapePerimeterModel({
  mode = 'rectangle',
  topLabel = '2x + 3',
  sideLabel = 'x + 1',
  notchTopLabel = 'x',
  notchSideLabel = '2',
  caption,
  maxWidth = 420,
}: {
  mode?: 'rectangle' | 'l-shape';
  topLabel?: string;
  sideLabel?: string;
  notchTopLabel?: string;
  notchSideLabel?: string;
  caption?: string;
  maxWidth?: number;
}) {
  const w = 400;
  const h = caption ? 206 : 182;

  if (mode === 'rectangle') {
    return (
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Téglalap betűs oldalakkal" style={{ maxWidth }}>
        <rect x={84} y={42} width={220} height={106} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
        <text x={194} y={32} textAnchor="middle" fontSize={14} fontWeight={800} fill="#4c1d95">
          {topLabel}
        </text>
        <text x={194} y={166} textAnchor="middle" fontSize={14} fontWeight={800} fill="#4c1d95">
          {topLabel}
        </text>
        <text x={72} y={99} textAnchor="end" fontSize={14} fontWeight={800} fill={INDIGO}>
          {sideLabel}
        </text>
        <text x={316} y={99} textAnchor="start" fontSize={14} fontWeight={800} fill={INDIGO}>
          {sideLabel}
        </text>
        <text x={194} y={100} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={MUTED}>
          K = 2·a + 2·b
        </text>
        {caption && (
          <text x={w / 2} y={194} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
            {caption}
          </text>
        )}
      </svg>
    );
  }

  // L-alakú síkidom (nagy téglalapból kivágott sarok)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="L-alakú síkidom betűs oldalakkal" style={{ maxWidth }}>
      {/* L-alakzat pontjai: bal felső (90,34), közép felső (220,34), belső sarok (220,78), jobb közép (310,78), jobb alsó (310,148), bal alsó (90,148) */}
      <polygon
        points="90,34 220,34 220,78 310,78 310,148 90,148"
        fill={SOFT_INDIGO}
        stroke={INDIGO}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {/* Kivágott sarok szaggatott jelölése */}
      <polyline
        points="220,34 310,34 310,78"
        fill="none"
        stroke={ROSE}
        strokeWidth={1.4}
        strokeDasharray="4 4"
      />

      {/* Oldalfeliratok */}
      <text x={155} y={24} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
        {topLabel}
      </text>
      <text x={78} y={95} textAnchor="end" fontSize={13} fontWeight={800} fill="#312e81">
        {sideLabel}
      </text>
      <text x={200} y={166} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
        {`${topLabel} + ${notchTopLabel}`}
      </text>
      <text x={320} y={117} textAnchor="start" fontSize={13} fontWeight={800} fill="#312e81">
        {notchSideLabel}
      </text>
      <text x={265} y={71} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        {notchTopLabel}
      </text>
      <text x={212} y={60} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        ?
      </text>

      {caption && (
        <text x={w / 2} y={194} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
          {caption}
        </text>
      )}
    </svg>
  );
}
