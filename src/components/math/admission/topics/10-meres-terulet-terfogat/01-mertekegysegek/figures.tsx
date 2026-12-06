import { useId } from 'react';

/** 10.1 Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás – egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const SOFT_ROSE = '#ffe4e6';
const SOFT_SLATE = '#f8fafc';
const BORDER = '#e2e8f0';

function wrapSvgText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

export type UnitKind = 'length' | 'mass' | 'capacity';

interface LadderStep {
  unit: string;
  factorToRight: string;
  factorToLeft: string;
}

function getLadderData(kind: UnitKind, gradeLevel: '4' | '6-8'): {
  heading: string;
  steps: LadderStep[];
  accent: string;
  softFill: string;
} {
  if (kind === 'length') {
    return {
      heading: 'Hosszúság mértékegységei',
      accent: INDIGO,
      softFill: SOFT_INDIGO,
      steps: [
        { unit: 'km', factorToRight: '× 1000', factorToLeft: ': 1000' },
        { unit: 'm', factorToRight: '× 10', factorToLeft: ': 10' },
        { unit: 'dm', factorToRight: '× 10', factorToLeft: ': 10' },
        { unit: 'cm', factorToRight: '× 10', factorToLeft: ': 10' },
        { unit: 'mm', factorToRight: '', factorToLeft: '' },
      ],
    };
  }
  if (kind === 'mass') {
    if (gradeLevel === '4') {
      return {
        heading: 'Tömeg mértékegységei (4. osztály)',
        accent: EMERALD,
        softFill: SOFT_EMERALD,
        steps: [
          { unit: 'kg', factorToRight: '× 100', factorToLeft: ': 100' },
          { unit: 'dkg', factorToRight: '× 10', factorToLeft: ': 10' },
          { unit: 'g', factorToRight: '', factorToLeft: '' },
        ],
      };
    }
    return {
      heading: 'Tömeg mértékegységei (t – g)',
      accent: EMERALD,
      softFill: SOFT_EMERALD,
      steps: [
        { unit: 't', factorToRight: '× 1000', factorToLeft: ': 1000' },
        { unit: 'kg', factorToRight: '× 100', factorToLeft: ': 100' },
        { unit: 'dkg', factorToRight: '× 10', factorToLeft: ': 10' },
        { unit: 'g', factorToRight: '', factorToLeft: '' },
      ],
    };
  }
  if (gradeLevel === '4') {
    return {
      heading: 'Űrtartalom mértékegységei (4. osztály)',
      accent: PURPLE,
      softFill: '#ede9fe',
      steps: [
        { unit: 'l', factorToRight: '× 10', factorToLeft: ': 10' },
        { unit: 'dl', factorToRight: '× 100', factorToLeft: ': 100' },
        { unit: 'ml', factorToRight: '', factorToLeft: '' },
      ],
    };
  }
  return {
    heading: 'Űrtartalom mértékegységei (hl – ml)',
    accent: PURPLE,
    softFill: '#ede9fe',
    steps: [
      { unit: 'hl', factorToRight: '× 100', factorToLeft: ': 100' },
      { unit: 'l', factorToRight: '× 10', factorToLeft: ': 10' },
      { unit: 'dl', factorToRight: '× 10', factorToLeft: ': 10' },
      { unit: 'cl', factorToRight: '× 10', factorToLeft: ': 10' },
      { unit: 'ml', factorToRight: '', factorToLeft: '' },
    ],
  };
}

/**
 * 1. Mértékegység-váltószám létra hosszúságra, tömegre és űrtartalomra.
 */
export function UnitLadderFigure({
  kind = 'length',
  gradeLevel = '6-8',
  hideFactorIndex,
  title,
  footer,
  ariaLabel,
  maxWidth = 520,
}: {
  kind?: UnitKind;
  gradeLevel?: '4' | '6-8';
  hideFactorIndex?: number;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowRightId = `ulf-r-${uid}`;
  const arrowLeftId = `ulf-l-${uid}`;
  const data = getLadderData(kind, gradeLevel);
  const steps = data.steps;

  const W = 520;
  const H = 238;
  const count = steps.length;
  const boxW = count >= 5 ? 64 : count === 4 ? 76 : 92;
  const boxH = 38;
  const gap = count >= 5 ? 34 : count === 4 ? 46 : 70;
  const totalW = count * boxW + (count - 1) * gap;
  const startX = (W - totalW) / 2;
  const boxY = 112;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={ariaLabel ?? `${data.heading} váltószám-létrája`}
    >
      <defs>
        <marker id={arrowRightId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={ROSE} />
        </marker>
        <marker id={arrowLeftId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title ?? data.heading}
      </text>
      <text x={18} y={42} fontSize={11} fontWeight={600} fill={ROSE}>
        Kisebb egység felé: szorozzuk a mérőszámot (jobbra)
      </text>
      <text x={18} y={58} fontSize={11} fontWeight={600} fill={EMERALD}>
        Nagyobb egység felé: osztjuk a mérőszámot (balra)
      </text>

      {steps.map((step, i) => {
        const bx = startX + i * (boxW + gap);
        const cx = bx + boxW / 2;
        const nextBx = startX + (i + 1) * (boxW + gap);
        const nextCx = nextBx + boxW / 2;
        const midX = (cx + nextCx) / 2;
        const topLabel = hideFactorIndex === i ? '?' : step.factorToRight;
        const botLabel = hideFactorIndex === i ? '?' : step.factorToLeft;

        return (
          <g key={step.unit}>
            <rect
              x={bx}
              y={boxY}
              width={boxW}
              height={boxH}
              rx={8}
              fill={data.softFill}
              stroke={data.accent}
              strokeWidth={1.8}
            />
            <text x={cx} y={boxY + 24} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
              {step.unit}
            </text>

            {i < count - 1 && (
              <>
                {/* Felső ív jobbra (szorzás) */}
                <path
                  data-arrow-kind="conversion"
                  d={`M ${cx + 6} ${boxY - 6} Q ${midX} ${boxY - 34} ${nextCx - 6} ${boxY - 6}`}
                  fill="none"
                  stroke={ROSE}
                  strokeWidth={1.8}
                  markerEnd={`url(#${arrowRightId})`}
                />
                <text x={midX} y={boxY - 26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
                  {topLabel}
                </text>

                {/* Alsó ív balra (osztás) */}
                <path
                  data-arrow-kind="conversion"
                  d={`M ${nextCx - 6} ${boxY + boxH + 6} Q ${midX} ${boxY + boxH + 34} ${cx + 6} ${boxY + boxH + 6}`}
                  fill="none"
                  stroke={EMERALD}
                  strokeWidth={1.8}
                  markerEnd={`url(#${arrowLeftId})`}
                />
                <text x={midX} y={boxY + boxH + 36} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
                  {botLabel}
                </text>
              </>
            )}
          </g>
        );
      })}

      <text x={18} y={H - 14} fontSize={11} fill={MUTED}>
        {footer ?? 'Lépésenként haladj: minden nyíl fölött/alatt az adott lépés váltószáma látható.'}
      </text>
    </svg>
  );
}

/**
 * 2. Vegyes mértékegységek és tizedes alak felbontása / helyiérték-sávja.
 */
export function MixedUnitSplitFigure({
  leftLabel = '3 m 25 cm',
  partALabel = '3 m = 300 cm',
  partBLabel = '25 cm',
  totalLabel = '325 cm',
  note = '1 m = 100 cm, így a 3 m pontosan 300 cm-t ér.',
  title = 'Vegyes mértékegység átszámítása közös egységre',
  ariaLabel = 'Vegyes mértékegység szétbontása két részre és összeadása',
  maxWidth = 460,
}: {
  leftLabel?: string;
  partALabel?: string;
  partBLabel?: string;
  totalLabel?: string;
  note?: string;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const noteLines = wrapSvgText(note, 70);
  const extraH = (noteLines.length - 1) * 14;
  const W = 460;
  const H = 205 + extraH;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Felső teljes sáv (vegyes alak) */}
      <rect x={36} y={42} width={388} height={36} rx={8} fill={SOFT_SLATE} stroke={SLATE} strokeWidth={1.6} />
      <text x={230} y={65} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
        {leftLabel}
      </text>

      {/* Összekötő segédvonalak */}
      <line x1={155} y1={78} x2={155} y2={98} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={355} y1={78} x2={355} y2={98} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />

      {/* Két rész-sáv */}
      <rect x={36} y={98} width={250} height={38} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={161} y={122} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        {partALabel}
      </text>

      <rect x={296} y={98} width={128} height={38} rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.6} />
      <text x={360} y={122} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={AMBER}>
        {partBLabel}
      </text>

      {/* Összegzett sáv */}
      <rect
        x={120}
        y={148}
        width={220}
        height={32}
        rx={8}
        fill={totalLabel.trim() === '?' ? SOFT_ROSE : SOFT_EMERALD}
        stroke={totalLabel.trim() === '?' ? ROSE : EMERALD}
        strokeWidth={1.8}
      />
      <text
        x={230}
        y={169}
        textAnchor="middle"
        fontSize={14.5}
        fontWeight={800}
        fill={totalLabel.trim() === '?' ? ROSE : EMERALD}
      >
        Összesen: {totalLabel}
      </text>

      <text x={18} y={196} fontSize={11} fill={MUTED}>
        {noteLines.map((line, idx) => (
          <tspan key={idx} x={18} dy={idx === 0 ? 0 : 14}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

/**
 * 3. Vonalzó (cm + mm beosztással) és mérőpohár (dl / ml beosztással).
 */
export function RulerAndMeasuringCupFigure({
  mode = 'both',
  objectLengthCm = 4.6,
  objectLengthLabel = '4 cm 6 mm',
  liquidMl = 350,
  liquidLabel = '350 ml',
  title = 'Mérés leolvasása vonalzóval és mérőpohárral',
  footer,
  ariaLabel = 'Beosztásos vonalzó és mérőhenger leolvasása',
  maxWidth = 480,
}: {
  mode?: 'both' | 'ruler' | 'cup';
  objectLengthCm?: number;
  objectLengthLabel?: string;
  liquidMl?: number;
  liquidLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const footerText =
    footer ?? 'Mindig ellenőrizd két nagy beosztás között, hány egyenlő részre osztották a skálát!';
  const footerLines = wrapSvgText(footerText, 72);
  const extraH = (footerLines.length - 1) * 14;
  const W = 480;
  const H = (mode === 'both' ? 236 : 220) + extraH;

  // Vonalzó koordináták (0..7 cm)
  const rulerX = mode === 'ruler' ? 42 : 22;
  const rulerW = mode === 'ruler' ? 396 : 230;
  const cmStep = rulerW / 7;
  const rulerY = mode === 'ruler' ? 104 : 112;
  const barW = Math.max(0, Math.min(7, objectLengthCm)) * cmStep;

  // Mérőhenger koordináták (0..500 ml)
  const cupX = mode === 'cup' ? 185 : 316;
  const cupY = 56;
  const cupW = mode === 'cup' ? 90 : 74;
  const cupH = 132;
  const maxMl = 500;
  const fillRatio = Math.max(0, Math.min(1, liquidMl / maxMl));
  const liquidTopY = cupY + cupH - fillRatio * (cupH - 12);
  const labelY = Math.min(cupY + cupH - 8, Math.max(cupY + 14, liquidTopY));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {mode !== 'cup' && (
        <g>
          <text x={rulerX} y={54} fontSize={11.5} fontWeight={700} fill={INDIGO}>
            Pálca hossza: {objectLengthLabel}
          </text>
          {/* Mért pálca */}
          <rect
            x={rulerX}
            y={64}
            width={Math.max(26, barW)}
            height={28}
            rx={5}
            fill={SOFT_AMBER}
            stroke={AMBER}
            strokeWidth={1.8}
          />
          <line
            x1={rulerX + barW}
            y1={62}
            x2={rulerX + barW}
            y2={rulerY + 12}
            stroke={ROSE}
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />

          {/* Vonalzó test */}
          <rect
            x={rulerX - 10}
            y={rulerY}
            width={rulerW + 20}
            height={44}
            rx={6}
            fill={SOFT_SLATE}
            stroke={SLATE}
            strokeWidth={1.5}
          />
          {Array.from({ length: 71 }, (_, mm) => {
            const tx = rulerX + (mm / 10) * cmStep;
            const isCm = mm % 10 === 0;
            const isHalf = mm % 5 === 0 && !isCm;
            const tickLen = isCm ? 18 : isHalf ? 12 : 7;
            return (
              <g key={mm}>
                <line
                  x1={tx}
                  y1={rulerY}
                  x2={tx}
                  y2={rulerY + tickLen}
                  stroke={isCm ? SLATE : MUTED}
                  strokeWidth={isCm ? 1.5 : 0.9}
                />
                {isCm && (
                  <text x={tx} y={rulerY + 32} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
                    {mm / 10}
                  </text>
                )}
              </g>
            );
          })}
          <text x={rulerX + rulerW - 4} y={rulerY + 39} textAnchor="end" fontSize={9.5} fontWeight={700} fill={MUTED}>
            cm
          </text>
        </g>
      )}

      {mode !== 'ruler' && (
        <g>
          {/* Folyadék */}
          <path
            d={`M ${cupX + 2} ${liquidTopY} L ${cupX + cupW - 2} ${liquidTopY} L ${cupX + cupW - 2} ${cupY + cupH - 4} Q ${cupX + cupW - 2} ${cupY + cupH} ${cupX + cupW - 6} ${cupY + cupH} L ${cupX + 6} ${cupY + cupH} Q ${cupX + 2} ${cupY + cupH} ${cupX + 2} ${cupY + cupH - 4} Z`}
            fill="rgba(79, 70, 229, 0.22)"
            stroke={INDIGO}
            strokeWidth={1.4}
          />
          {/* Mérőpohár körvonal */}
          <rect
            x={cupX}
            y={cupY}
            width={cupW}
            height={Math.max(28, cupH)}
            rx={6}
            fill="none"
            stroke={SLATE}
            strokeWidth={1.8}
          />
          {[100, 200, 300, 400, 500].map((val) => {
            const ty = cupY + cupH - (val / maxMl) * (cupH - 12);
            return (
              <g key={val}>
                <line x1={cupX} y1={ty} x2={cupX + 14} y2={ty} stroke={SLATE} strokeWidth={1.3} />
                <text x={cupX - 6} y={ty + 3.5} textAnchor="end" fontSize={10} fontWeight={700} fill={SLATE}>
                  {val} ml
                </text>
              </g>
            );
          })}
          <line
            x1={cupX + cupW}
            y1={liquidTopY}
            x2={cupX + cupW + 10}
            y2={liquidTopY}
            stroke={liquidLabel.trim() === '?' ? ROSE : INDIGO}
            strokeWidth={1.6}
          />
          <text
            x={cupX + cupW + 14}
            y={labelY + 4}
            textAnchor="start"
            fontSize={12}
            fontWeight={800}
            fill={liquidLabel.trim() === '?' ? ROSE : INDIGO}
          >
            {liquidLabel}
          </text>
        </g>
      )}

      <text x={18} y={H - 12 - extraH} fontSize={11} fill={MUTED}>
        {footerLines.map((line, idx) => (
          <tspan key={idx} x={18} dy={idx === 0 ? 0 : 14}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

/**
 * 4. Kétkarú mérleg tömegek összehasonlításához.
 */
export function BalanceScaleMassFigure({
  leftLabel = '1 kg 20 dkg',
  rightLabel = '1200 g',
  tilt = 'equal',
  title = 'Kétkarú mérleg: tömegek összehasonlítása',
  footer,
  ariaLabel = 'Kétkarú mérleg bal és jobb serpenyővel tömegek összehasonlításához',
  maxWidth = 440,
}: {
  leftLabel?: string;
  rightLabel?: string;
  tilt?: 'equal' | 'left-heavy' | 'right-heavy';
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const footerText =
    footer ?? 'Összehasonlítás előtt mindig váltsd át mindkét oldalt ugyanabba a mértékegységbe!';
  const footerLines = wrapSvgText(footerText, 66);
  const extraH = (footerLines.length - 1) * 14;
  const W = 440;
  const H = 216 + extraH;
  const pivotX = 220;
  const pivotY = 98;
  const dy = tilt === 'equal' ? 0 : tilt === 'left-heavy' ? 14 : -14;

  const lx = 96;
  const ly = pivotY + dy;
  const rx = 344;
  const ry = pivotY - dy;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Állvány */}
      <line x1={pivotX} y1={pivotY} x2={pivotX} y2={176} stroke={SLATE} strokeWidth={4} strokeLinecap="round" />
      <polygon points="184,186 256,186 244,172 196,172" fill={SLATE} />

      {/* Mérlegkar */}
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={SLATE} strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={pivotX} cy={pivotY} r={6} fill={AMBER} stroke={SLATE} strokeWidth={1.5} />

      {/* Bal serpenyő és súly */}
      <line x1={lx} y1={ly} x2={lx - 32} y2={ly + 42} stroke={MUTED} strokeWidth={1.4} />
      <line x1={lx} y1={ly} x2={lx + 32} y2={ly + 42} stroke={MUTED} strokeWidth={1.4} />
      <path d={`M ${lx - 42} ${ly + 42} Q ${lx} ${ly + 56} ${lx + 42} ${ly + 42} Z`} fill={SOFT_SLATE} stroke={SLATE} strokeWidth={1.5} />
      <rect
        x={lx - 44}
        y={ly + 8}
        width={88}
        height={32}
        rx={7}
        fill={leftLabel.includes('?') ? SOFT_ROSE : SOFT_INDIGO}
        stroke={leftLabel.includes('?') ? ROSE : INDIGO}
        strokeWidth={1.6}
      />
      <text x={lx} y={ly + 29} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={leftLabel.includes('?') ? ROSE : INDIGO}>
        {leftLabel}
      </text>

      {/* Jobb serpenyő és súly */}
      <line x1={rx} y1={ry} x2={rx - 32} y2={ry + 42} stroke={MUTED} strokeWidth={1.4} />
      <line x1={rx} y1={ry} x2={rx + 32} y2={ry + 42} stroke={MUTED} strokeWidth={1.4} />
      <path d={`M ${rx - 42} ${ry + 42} Q ${rx} ${ry + 56} ${rx + 42} ${ry + 42} Z`} fill={SOFT_SLATE} stroke={SLATE} strokeWidth={1.5} />
      <rect
        x={rx - 44}
        y={ry + 8}
        width={88}
        height={32}
        rx={7}
        fill={rightLabel.includes('?') ? SOFT_ROSE : SOFT_EMERALD}
        stroke={rightLabel.includes('?') ? ROSE : EMERALD}
        strokeWidth={1.6}
      />
      <text x={rx} y={ry + 29} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={rightLabel.includes('?') ? ROSE : EMERALD}>
        {rightLabel}
      </text>

      <text x={18} y={204} fontSize={11} fill={MUTED}>
        {footerLines.map((line, idx) => (
          <tspan key={idx} x={18} dy={idx === 0 ? 0 : 14}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

/**
 * 5. Tizedesvessző eltolása helyiérték-táblán (szorzás jobbra, osztás balra).
 */
export function DecimalShiftPlaceValueFigure({
  direction = 'right',
  sourceLabel = '2,45 km',
  factorLabel = '× 1000 (3 helyiérték jobbra)',
  resultLabel = '2450 m',
  digits = ['2', '4', '5', '0'],
  fromCommaAfter = 0,
  toCommaAfter = 3,
  title = 'Tizedesvessző eltolása átváltáskor',
  footer = 'Annyi helyiértékkel lép a tizedesvessző, ahány nulla van a váltószámban.',
  ariaLabel = 'Helyiérték-dobozok a tizedesvessző eltolásának szemléltetésére átváltáskor',
  maxWidth = 500,
}: {
  direction?: 'right' | 'left';
  sourceLabel?: string;
  factorLabel?: string;
  resultLabel?: string;
  digits?: string[];
  fromCommaAfter?: number;
  toCommaAfter?: number;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `dspv-a-${uid}`;
  const W = 500;
  const H = 228;
  const accent = direction === 'right' ? ROSE : EMERALD;
  const softAccent = direction === 'right' ? SOFT_ROSE : SOFT_EMERALD;

  const boxW = 46;
  const boxH = 42;
  const gap = 14;
  const n = digits.length;
  const totalW = n * boxW + (n - 1) * gap;
  const startX = (W - totalW) / 2;
  const boxY = 98;

  const commaX = (afterIdx: number) => startX + afterIdx * (boxW + gap) + boxW + gap / 2;
  const xStart = commaX(fromCommaAfter);
  const xEnd = commaX(toCommaAfter);
  const xMid = (xStart + xEnd) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={accent} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Felső összefoglaló sáv */}
      <rect x={24} y={36} width={120} height={28} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.4} />
      <text x={84} y={55} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        {sourceLabel}
      </text>

      <text x={250} y={54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={accent}>
        {factorLabel}
      </text>

      <rect x={356} y={36} width={120} height={28} rx={7} fill={softAccent} stroke={accent} strokeWidth={1.4} />
      <text x={416} y={55} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={accent}>
        {resultLabel}
      </text>

      {/* Számjegy dobozok */}
      {digits.map((d, i) => {
        const bx = startX + i * (boxW + gap);
        return (
          <g key={`${d}-${i}`}>
            <rect x={bx} y={boxY} width={boxW} height={boxH} rx={8} fill={SOFT_SLATE} stroke={SLATE} strokeWidth={1.5} />
            <text x={bx + boxW / 2} y={boxY + 27} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
              {d}
            </text>
          </g>
        );
      })}

      {/* Kiinduló tizedesvessző */}
      <circle cx={xStart} cy={boxY + boxH - 5} r={4.5} fill={INDIGO} />
      <text x={xStart} y={boxY + boxH + 17} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        régi
      </text>

      {/* Új tizedesvessző */}
      <circle cx={xEnd} cy={boxY + boxH - 5} r={4.5} fill={accent} />
      <text x={xEnd} y={boxY + boxH + 17} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={accent}>
        új
      </text>

      {/* Eltolási ív */}
      <path
        data-arrow-kind="conversion"
        d={`M ${xStart} ${boxY - 6} Q ${xMid} ${boxY - 34} ${xEnd} ${boxY - 6}`}
        fill="none"
        stroke={accent}
        strokeWidth={2}
        markerEnd={`url(#${arrowId})`}
      />

      <text x={18} y={H - 14} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 6. Különböző mértékegységű mennyiségek összehasonlítása közös egységre hozva (sávdiagram).
 */
export function UnitComparisonBarFigure({
  items = [
    { original: '1 kg 8 dkg', converted: '1080 g', value: 1080, color: INDIGO, soft: SOFT_INDIGO },
    { original: '3/2 kg', converted: '1500 g', value: 1500, color: AMBER, soft: SOFT_AMBER },
    { original: '1800 g', converted: '1800 g', value: 1800, color: EMERALD, soft: SOFT_EMERALD },
  ],
  title = 'Összehasonlítás és sorbarendezés közös egységben',
  footer = 'Közös egységre (itt grammra) váltva egy pillantással látszik a pontos sorrend!',
  ariaLabel = 'Három különböző mértékegységű mennyiség összehasonlítása közös mértékegységben ábrázolt sávokkal',
  maxWidth = 500,
}: {
  items?: { original: string; converted: string; value: number; color: string; soft: string }[];
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 500;
  const rowH = 42;
  const topY = 48;
  const H = topY + items.length * rowH + 40;
  const maxVal = Math.max(...items.map((it) => it.value), 1);
  const barStartX = 136;
  const barMaxW = 248;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {items.map((it, i) => {
        const y = topY + i * rowH;
        const w = Math.max(36, Math.round((it.value / maxVal) * barMaxW));
        return (
          <g key={`${it.original}-${i}`}>
            <text x={barStartX - 12} y={y + 19} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>
              {it.original}
            </text>
            <rect x={barStartX} y={y} width={w} height={28} rx={6} fill={it.soft} stroke={it.color} strokeWidth={1.6} />
            <text x={barStartX + w + 10} y={y + 19} textAnchor="start" fontSize={12} fontWeight={800} fill={it.color}>
              = {it.converted}
            </text>
          </g>
        );
      })}

      <text x={18} y={H - 14} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}

/**
 * 7. „Tedd igazzá az egyenlőséget!” 3 lépéses megoldási séma.
 */
export function MissingUnitEquationFigure({
  equation = '4,2 l − 750 ml = ? dl',
  step1 = '1. Közös kis egység (ml): 4200 ml − 750 ml',
  step2 = '2. Számolás egészekkel: 4200 − 750 = 3450 ml',
  step3 = '3. Visszaváltás dl-be: 3450 ml = 34,5 dl',
  title = 'Tedd igazzá az egyenlőséget! – biztos 3 lépés',
  footer = 'Közös, kisebb egységben számolva elkerülöd a tizedesvessző-hibákat!',
  ariaLabel = 'Háromlépéses megoldási séma hiányzó mérőszámos mértékegység-egyenlőséghez',
  maxWidth = 500,
}: {
  equation?: string;
  step1?: string;
  step2?: string;
  step3?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 500;
  const H = 236;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      <rect x={28} y={38} width={444} height={32} rx={8} fill={SOFT_SLATE} stroke={SLATE} strokeWidth={1.6} />
      <text x={250} y={59} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {equation}
      </text>

      <rect x={28} y={82} width={444} height={34} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.4} />
      <text x={44} y={104} fontSize={12} fontWeight={700} fill={INDIGO}>
        {step1}
      </text>

      <rect x={28} y={124} width={444} height={34} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.4} />
      <text x={44} y={146} fontSize={12} fontWeight={700} fill={AMBER}>
        {step2}
      </text>

      <rect x={28} y={166} width={444} height={34} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.5} />
      <text x={44} y={188} fontSize={12.5} fontWeight={800} fill={EMERALD}>
        {step3}
      </text>

      <text x={18} y={H - 12} fontSize={11} fill={MUTED}>
        {footer}
      </text>
    </svg>
  );
}
