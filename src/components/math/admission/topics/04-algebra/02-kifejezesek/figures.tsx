import { useId, type ReactElement } from 'react';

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
  bottomLabel,
  centerLabel,
  caption,
  maxWidth = 420,
}: {
  mode?: 'rectangle' | 'l-shape';
  topLabel?: string;
  sideLabel?: string;
  notchTopLabel?: string;
  notchSideLabel?: string;
  /** Az L-alak alsó élének felirata; alapból a felső él és a kivágás szélességének összege. */
  bottomLabel?: string;
  /** A téglalap közepére írt szöveg (pl. képlet); alapból nincs. */
  centerLabel?: string;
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
        {centerLabel && (
          <text x={194} y={100} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={MUTED}>
            {centerLabel}
          </text>
        )}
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
        {bottomLabel ?? `${topLabel} + ${notchTopLabel}`}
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

// ─────────────────────────────────────────────────────────────
// 5. A változó: „szabálygép” (bármilyen szám beírható)
// ─────────────────────────────────────────────────────────────

export interface MachineRow {
  input: string;
  work: string;
  output: string;
}

export function VariableMachine({
  title = 'A betű helyére bármilyen szám kerülhet',
  rule = 'Szabály: 3n + 1',
  rows = [
    { input: 'n = 1', work: '3 · 1 + 1', output: '4' },
    { input: 'n = 2', work: '3 · 2 + 1', output: '7' },
    { input: 'n = 10', work: '3 · 10 + 1', output: '31' },
    { input: 'n = 0', work: '3 · 0 + 1', output: '1' },
  ],
  note = 'Egy kifejezés, sok érték: a betű egy „üres hely” a szám számára.',
  maxWidth = 460,
}: {
  title?: string;
  rule?: string;
  rows?: MachineRow[];
  note?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `vm-arr-${uid}`;
  const w = 456;
  const top = 64;
  const rowH = 40;
  const h = top + rows.length * rowH + (note ? 34 : 8);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${title}. ${rule}`} style={{ maxWidth }}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill={INDIGO} />
        </marker>
      </defs>
      <text x={w / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      <rect x={150} y={28} width={156} height={28} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={228} y={47} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#312e81">
        {rule}
      </text>
      <text x={71} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        beírt szám
      </text>
      <text x={385} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        érték
      </text>
      {rows.map((r, i) => {
        const y = top + i * rowH;
        return (
          <g key={`${r.input}-${i}`}>
            <rect x={16} y={y} width={110} height={30} rx={15} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
            <text x={71} y={y + 20} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#4c1d95">
              {r.input}
            </text>
            <line x1={130} y1={y + 15} x2={146} y2={y + 15} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrowId})`} />
            <rect x={150} y={y} width={156} height={30} rx={6} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
            <text x={228} y={y + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
              {r.work}
            </text>
            <line x1={310} y1={y + 15} x2={326} y2={y + 15} stroke={INDIGO} strokeWidth={2} markerEnd={`url(#${arrowId})`} />
            <rect
              x={330}
              y={y}
              width={110}
              height={30}
              rx={15}
              fill={r.output === '?' ? SOFT_AMBER : SOFT_EMERALD}
              stroke={r.output === '?' ? AMBER : EMERALD}
              strokeWidth={1.4}
            />
            <text x={385} y={y + 20} textAnchor="middle" fontSize={14} fontWeight={800} fill={r.output === '?' ? '#92400e' : '#065f46'}>
              {r.output}
            </text>
          </g>
        );
      })}
      {note && (
        <text x={w / 2} y={h - 12} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Egy kifejezés részei: tag, együttható, betűrész, konstans
// ─────────────────────────────────────────────────────────────

export interface TermPart {
  term: string;
  /** Pl. '−4'; konstansnál hagyd üresen. */
  coef?: string;
  /** Pl. 'x²'; konstansnál hagyd üresen. */
  part?: string;
}

export function TermAnatomy({
  title = 'Egy kifejezés tagjai és részei',
  terms = [
    { term: '−4x²', coef: '−4', part: 'x²' },
    { term: '+x', coef: '+1', part: 'x' },
    { term: '−7' },
  ],
  note = 'Minden tag az előtte álló előjellel együtt egy egység.',
  maxWidth = 460,
}: {
  title?: string;
  terms?: TermPart[];
  note?: string;
  maxWidth?: number;
}) {
  const w = 456;
  const padX = 16;
  const gap = 10;
  const colW = (w - padX * 2 - gap * (terms.length - 1)) / terms.length;
  const h = note ? 168 : 146;
  const tones = [
    { fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
    { fill: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
  ];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${title}: ${terms.map((t) => t.term).join(' ')}`} style={{ maxWidth }}>
      <text x={w / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      {terms.map((t, i) => {
        const x = padX + i * (colW + gap);
        const tone = tones[i % tones.length];
        const isConst = !t.part;
        return (
          <g key={`${t.term}-${i}`}>
            <text x={x + colW / 2} y={42} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
              {i + 1}. tag
            </text>
            <rect x={x} y={50} width={colW} height={42} rx={9} fill={tone.fill} stroke={tone.stroke} strokeWidth={1.6} />
            <text x={x + colW / 2} y={78} textAnchor="middle" fontSize={20} fontWeight={800} fill={tone.text}>
              {t.term}
            </text>
            {isConst ? (
              <text x={x + colW / 2} y={114} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
                konstans (állandó)
              </text>
            ) : (
              <>
                <text x={x + colW / 2} y={112} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
                  együttható: {t.coef}
                </text>
                <text x={x + colW / 2} y={130} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
                  betűrész: {t.part}
                </text>
              </>
            )}
          </g>
        );
      })}
      {note && (
        <text x={w / 2} y={h - 12} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={ROSE}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Mintázat: gyufaszálas sorozat (négyzetek vagy háromszögek sora)
// ─────────────────────────────────────────────────────────────

type Pt = [number, number];

export function MatchstickRow({
  shape = 'square',
  figures = 3,
  showCounts = true,
  colorGroups = true,
  title = shape === 'square' ? 'Négyzetek sora gyufaszálakból' : 'Háromszögek sora gyufaszálakból',
  note,
  maxWidth = 460,
}: {
  shape?: 'square' | 'triangle';
  figures?: number;
  showCounts?: boolean;
  /** Az első szál piros, utána az egy-egy új alakzathoz kellő szálak felváltva lila/kék. */
  colorGroups?: boolean;
  title?: string;
  note?: string;
  maxWidth?: number;
}) {
  const w = 456;
  const L = shape === 'square' ? 40 : 44;
  const yt = 40;
  const yb = shape === 'square' ? yt + L : yt + L * 0.866;
  const ks = Array.from({ length: figures }, (_, i) => i + 1);
  const widthOf = (k: number) => (shape === 'square' ? k * L : ((k + 1) / 2) * L);
  const gap = 56;
  const total = ks.reduce((s, k) => s + widthOf(k), 0) + gap * (figures - 1);
  let cursor = (w - total) / 2;
  const h = yb + (showCounts ? 56 : 36) + (note ? 26 : 0);

  const sticksOf = (k: number, x0: number): Pt[][] => {
    const groups: Pt[][] = [];
    if (shape === 'square') {
      groups.push([[x0, yb], [x0, yt]]);
      for (let j = 0; j < k; j++) {
        const a = x0 + j * L;
        const b = a + L;
        groups.push([[a, yt], [b, yt]], [[a, yb], [b, yb]], [[b, yt], [b, yb]]);
      }
    } else {
      const B = (j: number): Pt => [x0 + j * L, yb];
      const T = (j: number): Pt => [x0 + L / 2 + j * L, yt];
      groups.push([B(0), T(0)]);
      for (let i = 1; i <= k; i++) {
        if (i % 2 === 1) {
          const m = (i - 1) / 2;
          groups.push([B(m), B(m + 1)], [B(m + 1), T(m)]);
        } else {
          const m = (i - 2) / 2;
          groups.push([T(m), T(m + 1)], [T(m + 1), B(m + 1)]);
        }
      }
    }
    return groups;
  };
  const per = shape === 'square' ? 3 : 2;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={w / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      {ks.map((k) => {
        const x0 = cursor;
        const fw = widthOf(k);
        cursor += fw + gap;
        const sticks = sticksOf(k, x0);
        return (
          <g key={k}>
            {sticks.map(([p, q], si) => {
              const dx = q[0] - p[0];
              const dy = q[1] - p[1];
              const len = Math.hypot(dx, dy);
              const ux = (dx / len) * 3;
              const uy = (dy / len) * 3;
              const color = !colorGroups ? AMBER : si === 0 ? ROSE : Math.floor((si - 1) / per) % 2 === 0 ? PURPLE : INDIGO;
              return (
                <g key={si}>
                  <line x1={p[0] + ux} y1={p[1] + uy} x2={q[0] - ux} y2={q[1] - uy} stroke={color} strokeWidth={4} strokeLinecap="round" />
                  <circle cx={q[0] - ux} cy={q[1] - uy} r={3.2} fill={ROSE} />
                </g>
              );
            })}
            <text x={x0 + fw / 2} y={yb + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
              {k}. ábra
            </text>
            {showCounts && (
              <text x={x0 + fw / 2} y={yb + 44} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
                {sticks.length} szál
              </text>
            )}
          </g>
        );
      })}
      {note && (
        <text x={w / 2} y={h - 12} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Mintázat: pöttyös téglalapok (n sor, n + 1 oszlop)
// ─────────────────────────────────────────────────────────────

export function DotRectangles({
  figures = 3,
  showCounts = false,
  title = 'Pöttyös ábrák sorozata',
  maxWidth = 440,
}: {
  figures?: number;
  showCounts?: boolean;
  title?: string;
  maxWidth?: number;
}) {
  const w = 440;
  const s = 18;
  const ks = Array.from({ length: figures }, (_, i) => i + 1);
  const gap = 60;
  const widthOf = (k: number) => k * s;
  const total = ks.reduce((acc, k) => acc + widthOf(k), 0) + gap * (figures - 1);
  let cursor = (w - total) / 2;
  const base = 40 + figures * s;
  const h = base + (showCounts ? 50 : 32);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={w / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      {ks.map((k) => {
        const x0 = cursor;
        cursor += widthOf(k) + gap;
        const dots = [];
        for (let r = 0; r < k; r++) {
          for (let c = 0; c <= k; c++) {
            dots.push(<circle key={`${r}-${c}`} cx={x0 + c * s} cy={base - (k - 1 - r) * s - 6} r={6} fill={r % 2 === 0 ? PURPLE : INDIGO} />);
          }
        }
        return (
          <g key={k}>
            {dots}
            <text x={x0 + widthOf(k) / 2} y={base + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
              {k}. ábra
            </text>
            {showCounts && (
              <text x={x0 + widthOf(k) / 2} y={base + 38} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
                {k * (k + 1)} pötty
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Behelyettesítési csapdák: hibás és helyes írásmód egymás mellett
// ─────────────────────────────────────────────────────────────

export interface PitfallRow {
  task: string;
  wrong: string;
  right: string;
}

export function SubstitutionPitfalls({
  title = 'Miért kell zárójel és szorzásjel?',
  rows = [
    { task: 'x², ha x = −3', wrong: '−3² = −9', right: '(−3)² = 9' },
    { task: '5 − x, ha x = −2', wrong: '5 − 2 = 3', right: '5 − (−2) = 7' },
    { task: '2x, ha x = −4', wrong: '2 − 4 = −2', right: '2 · (−4) = −8' },
  ],
  wrongLabel = '✗ Zárójel nélkül',
  maxWidth = 460,
}: {
  title?: string;
  rows?: PitfallRow[];
  wrongLabel?: string;
  maxWidth?: number;
}) {
  const w = 456;
  const top = 58;
  const rowH = 38;
  const h = top + rows.length * rowH + 6;
  const cols = [
    { x: 12, label: 'Feladat', fill: '#f8fafc', stroke: '#cbd5e1', text: SLATE },
    { x: 160, label: wrongLabel, fill: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
    { x: 308, label: '✓ Helyesen', fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  ];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={w / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      {cols.map((c) => (
        <text key={c.label} x={c.x + 68} y={46} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={c.text}>
          {c.label}
        </text>
      ))}
      {rows.map((r, i) => {
        const y = top + i * rowH;
        const vals = [r.task, r.wrong, r.right];
        return (
          <g key={`${r.task}-${i}`}>
            {cols.map((c, ci) => (
              <g key={ci}>
                <rect x={c.x} y={y} width={136} height={30} rx={7} fill={c.fill} stroke={c.stroke} strokeWidth={1.3} />
                <text x={c.x + 68} y={y + 20} textAnchor="middle" fontSize={13} fontWeight={ci === 0 ? 700 : 800} fill={c.text}>
                  {vals[ci]}
                </text>
                {ci === 1 && <line x1={c.x + 14} y1={y + 15} x2={c.x + 122} y2={y + 15} stroke={ROSE} strokeWidth={1.2} opacity={0.55} />}
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 10. Alma és körte: miért csak az egynemű tagok vonhatók össze?
// ─────────────────────────────────────────────────────────────

export interface FruitGroup {
  caption: string;
  apples: number;
  pears: number;
  /** Ha igaz, a gyümölcsök helyett egy nagy „?” áll a dobozban. */
  unknown?: boolean;
}

function Apple({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={8.5} fill="#ef4444" stroke="#b91c1c" strokeWidth={1} />
      <line x1={cx} y1={cy - 8} x2={cx + 1.5} y2={cy - 12} stroke="#78350f" strokeWidth={1.6} strokeLinecap="round" />
      <ellipse cx={cx + 4.5} cy={cy - 10.5} rx={3.2} ry={1.7} fill={EMERALD} />
    </g>
  );
}

function Pear({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 2.5} r={7.5} fill="#a3e635" stroke="#4d7c0f" strokeWidth={1} />
      <circle cx={cx} cy={cy - 5} r={5} fill="#a3e635" stroke="#4d7c0f" strokeWidth={1} />
      <circle cx={cx} cy={cy - 1} r={4.6} fill="#a3e635" />
      <line x1={cx} y1={cy - 9.5} x2={cx + 1} y2={cy - 13} stroke="#78350f" strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

export function FruitBaskets({
  title = 'Almát az almával, körtét a körtével',
  groups = [
    { caption: '3a + 2b', apples: 3, pears: 2 },
    { caption: '2a + b', apples: 2, pears: 1 },
  ],
  result = { caption: '5a + 3b', apples: 5, pears: 3 },
  showLegend = true,
  maxWidth = 460,
}: {
  title?: string;
  groups?: FruitGroup[];
  result?: FruitGroup;
  showLegend?: boolean;
  maxWidth?: number;
}) {
  const w = 456;
  const boxes = result ? [...groups, result] : groups;
  const signW = 26;
  const boxW = (w - 24 - signW * (boxes.length - 1)) / boxes.length;
  const boxTop = 34;
  const perRow = Math.max(1, Math.floor((boxW - 12) / 22));
  const rowsOf = (g: FruitGroup) => Math.ceil(g.apples / perRow) + Math.ceil(g.pears / perRow);
  const maxRows = Math.max(2, ...boxes.map(rowsOf));
  const boxH = 16 + maxRows * 26;
  const h = boxTop + boxH + 30 + (showLegend ? 28 : 0);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${title}: ${boxes.map((b) => b.caption).join(', ')}`} style={{ maxWidth }}>
      <text x={w / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      {boxes.map((g, i) => {
        const x = 12 + i * (boxW + signW);
        const isResult = result !== undefined && i === boxes.length - 1;
        const fruits: ReactElement[] = [];
        if (!g.unknown) {
          let row = 0;
          const place = (count: number, kind: 'a' | 'p') => {
            for (let k = 0; k < count; k++) {
              const col = k % perRow;
              const r = row + Math.floor(k / perRow);
              const used = Math.min(count - Math.floor(k / perRow) * perRow, perRow);
              const startX = x + boxW / 2 - ((used - 1) * 22) / 2;
              const cx = startX + col * 22;
              const cy = boxTop + 22 + r * 26;
              fruits.push(kind === 'a' ? <Apple key={`a${k}`} cx={cx} cy={cy} /> : <Pear key={`p${k}`} cx={cx} cy={cy} />);
            }
            row += Math.ceil(count / perRow);
          };
          place(g.apples, 'a');
          place(g.pears, 'p');
        }
        return (
          <g key={`${g.caption}-${i}`}>
            {i > 0 && (
              <text x={x - signW / 2} y={boxTop + boxH / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
                {isResult ? '=' : '+'}
              </text>
            )}
            <rect
              x={x}
              y={boxTop}
              width={boxW}
              height={boxH}
              rx={10}
              fill={isResult ? SOFT_EMERALD : '#fffbeb'}
              stroke={isResult ? EMERALD : AMBER}
              strokeWidth={1.5}
            />
            {g.unknown ? (
              <text x={x + boxW / 2} y={boxTop + boxH / 2 + 10} textAnchor="middle" fontSize={28} fontWeight={800} fill="#92400e">
                ?
              </text>
            ) : (
              fruits
            )}
            <text x={x + boxW / 2} y={boxTop + boxH + 20} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={isResult ? '#065f46' : SLATE}>
              {g.caption}
            </text>
          </g>
        );
      })}
      {showLegend && (
        <g>
          <Apple cx={w / 2 - 92} cy={h - 13} />
          <text x={w / 2 - 78} y={h - 8} fontSize={12} fontWeight={700} fill={SLATE}>
            = a (alma)
          </text>
          <Pear cx={w / 2 + 24} cy={h - 13} />
          <text x={w / 2 + 38} y={h - 8} fontSize={12} fontWeight={700} fill={SLATE}>
            = b (körte)
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 11. Területmodell (algebrai lapok): x², x és 1 különböző darabok
// ─────────────────────────────────────────────────────────────

export function AlgebraTiles({
  title = 'Miért nem vonható össze a 3x és a 2x²?',
  maxWidth = 460,
}: {
  title?: string;
  maxWidth?: number;
}) {
  const w = 456;
  const X = 48;
  const t = 12;
  const h = 292;
  const strip = (x: number, y: number, key: string) => (
    <rect key={key} x={x} y={y} width={t} height={X} rx={2} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.4} />
  );
  const square = (x: number, y: number, key: string) => (
    <rect key={key} x={x} y={y} width={X} height={X} rx={2} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
  );
  const strips = (x0: number, y: number, n: number, k: string) => Array.from({ length: n }, (_, i) => strip(x0 + i * (t + 4), y, `${k}${i}`));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${title} Az x² négyzet, az x csík, az 1 kis négyzet: különböző fajta darabok.`} style={{ maxWidth }}>
      <text x={w / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      {/* Jelmagyarázat: a három fajta darab */}
      {square(70, 44, 'leg-sq')}
      <text x={94} y={39} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>x</text>
      <text x={62} y={72} textAnchor="end" fontSize={11} fontWeight={700} fill={MUTED}>x</text>
      <text x={94} y={110} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">x² (négyzet)</text>
      {strip(222, 44, 'leg-st')}
      <text x={228} y={39} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>1</text>
      <text x={216} y={72} textAnchor="end" fontSize={11} fontWeight={700} fill={MUTED}>x</text>
      <text x={228} y={110} textAnchor="middle" fontSize={12} fontWeight={800} fill="#312e81">x (csík)</text>
      <rect x={350} y={80} width={t} height={t} rx={2} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.4} />
      <text x={356} y={110} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">1 (egység)</text>

      {/* Egynemű: 3x + 2x = 5x */}
      <text x={14} y={160} fontSize={13} fontWeight={800} fill={SLATE}>3x + 2x</text>
      {strips(96, 130, 3, 'r1a')}
      <text x={152} y={160} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>+</text>
      {strips(164, 130, 2, 'r1b')}
      <text x={206} y={160} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>=</text>
      {strips(220, 130, 5, 'r1c')}
      <text x={310} y={160} fontSize={13.5} fontWeight={800} fill={EMERALD}>5x ✓ egyforma csíkok</text>

      {/* Különnemű: 3x + 2x² */}
      <text x={14} y={226} fontSize={13} fontWeight={800} fill={SLATE}>3x + 2x²</text>
      {strips(96, 196, 3, 'r2a')}
      <text x={152} y={226} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>+</text>
      {square(164, 196, 'r2b0')}
      {square(218, 196, 'r2b1')}
      <text x={280} y={218} fontSize={13} fontWeight={800} fill={ROSE}>nem 5 egyforma darab,</text>
      <text x={280} y={236} fontSize={13} fontWeight={800} fill={ROSE}>nem vonható össze</text>
      <text x={w / 2} y={278} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        Összevonni csak azonos alakú darabokat lehet: ezek darabszámát adjuk össze.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 12. Értéktáblázat: két kifejezés egyenlő-e?
// ─────────────────────────────────────────────────────────────

export interface ValueRow {
  label: string;
  vals: string[];
  tone?: 'base' | 'ok' | 'bad';
}

export function ValueTable({
  title = 'Ugyanazt az értéket adják-e minden számra?',
  varName = 'a',
  values = ['1', '2', '3'],
  rows = [
    { label: '3a + 2a', vals: ['5', '10', '15'], tone: 'base' },
    { label: '5a', vals: ['5', '10', '15'], tone: 'ok' },
    { label: '5a²', vals: ['5', '20', '45'], tone: 'bad' },
  ],
  note = 'Az 1 még nem dönt: ott 5a és 5a² is 5. A 2 már leleplezi a hibát.',
  maxWidth = 460,
}: {
  title?: string;
  varName?: string;
  values?: string[];
  rows?: ValueRow[];
  note?: string;
  maxWidth?: number;
}) {
  const w = 456;
  const labelW = 170;
  const x0 = 12;
  const colW = (w - 24 - labelW) / values.length;
  const top = 32;
  const rowH = 32;
  const h = top + (rows.length + 1) * rowH + (note ? 34 : 10);
  const toneMap = {
    base: { fill: '#f8fafc', stroke: '#cbd5e1', text: SLATE },
    ok: { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
    bad: { fill: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
  };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ maxWidth }}>
      <text x={w / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {title}
      </text>
      <rect x={x0} y={top} width={w - 24} height={rowH} rx={6} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
      <text x={x0 + labelW / 2} y={top + 21} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#312e81">
        kifejezés
      </text>
      {values.map((v, i) => (
        <text key={`h${i}`} x={x0 + labelW + colW * i + colW / 2} y={top + 21} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#312e81">
          {varName} = {v}
        </text>
      ))}
      {rows.map((r, ri) => {
        const y = top + (ri + 1) * rowH;
        const tone = toneMap[r.tone ?? 'base'];
        return (
          <g key={`${r.label}-${ri}`}>
            <rect x={x0} y={y + 2} width={w - 24} height={rowH - 4} rx={6} fill={tone.fill} stroke={tone.stroke} strokeWidth={1.1} />
            <text x={x0 + labelW / 2} y={y + 21} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={tone.text}>
              {r.label}
            </text>
            {r.vals.map((v, i) => (
              <text key={i} x={x0 + labelW + colW * i + colW / 2} y={y + 21} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={tone.text}>
                {v}
              </text>
            ))}
          </g>
        );
      })}
      {note && (
        <text x={w / 2} y={h - 12} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 13. Kétjegyű szám helyiértékes alakja: 10a + b
// ─────────────────────────────────────────────────────────────

export function DigitPlaceValue({ maxWidth = 460 }: { maxWidth?: number }) {
  const w = 456;
  const h = 214;
  const digit = (x: number, y: number, label: string, fill: string, stroke: string, color: string) => (
    <g>
      <rect x={x} y={y} width={44} height={46} rx={8} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text x={x + 22} y={y + 31} textAnchor="middle" fontSize={22} fontWeight={800} fill={color}>
        {label}
      </text>
    </g>
  );
  const row = (y: number, first: string, second: string, formula: string, example: string) => (
    <g>
      <text x={42} y={y - 6} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>tízes</text>
      <text x={90} y={y - 6} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>egyes</text>
      {digit(20, y, first, first === 'a' ? LILAC : SOFT_INDIGO, first === 'a' ? PURPLE : INDIGO, first === 'a' ? '#4c1d95' : '#312e81')}
      {digit(68, y, second, second === 'a' ? LILAC : SOFT_INDIGO, second === 'a' ? PURPLE : INDIGO, second === 'a' ? '#4c1d95' : '#312e81')}
      <text x={130} y={y + 30} fontSize={17} fontWeight={800} fill={SLATE}>
        {formula}
      </text>
      <text x={290} y={y + 30} fontSize={13} fontWeight={700} fill={MUTED}>
        {example}
      </text>
    </g>
  );
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Kétjegyű szám: tízesek a, egyesek b, értéke 10a + b; felcserélve 10b + a" style={{ maxWidth }}>
      <text x={w / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        Kétjegyű szám betűkkel: a helyiérték szorzó!
      </text>
      {row(50, 'a', 'b', '= 10 · a + b', 'pl. 47 = 10 · 4 + 7')}
      {row(130, 'b', 'a', '= 10 · b + a', 'pl. 74 = 10 · 7 + 4')}
      <rect x={40} y={184} width={376} height={24} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.1} />
      <text x={w / 2} y={200} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
        Az „ab” betűs írás szorzatot jelent: 4 · 7 = 28, nem 47!
      </text>
    </svg>
  );
}
