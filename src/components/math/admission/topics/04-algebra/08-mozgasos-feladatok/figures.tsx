import { useId } from 'react';

/** 4.8 Mozgásos feladatok – altéma-specifikus ábrák. */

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
// 1. s–v–t háromszög (út, sebesség, idő kapcsolata)
// ─────────────────────────────────────────────────────────────

/**
 * Az út (s), sebesség (v) és idő (t) összefüggését szemléltető háromszög.
 * A `highlight` mezővel megadható, melyik mennyiség van letakarva / kérdőjellel jelölve.
 */
export function SvtTriangleDiagram({
  sLabel = 's (út)',
  vLabel = 'v (sebesség)',
  tLabel = 't (idő)',
  highlight = 'none',
  caption,
  maxWidth = 380,
}: {
  sLabel?: string;
  vLabel?: string;
  tLabel?: string;
  highlight?: 'none' | 's' | 'v' | 't';
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 48);
  const width = 380;
  const height = 210 + (captionLines.length > 0 ? 14 + captionLines.length * 16 : 0);

  const boxStyle = (role: 's' | 'v' | 't', text: string) => {
    const isUnknown = highlight === role || text === '?';
    if (isUnknown) {
      return { fill: SOFT_ROSE, stroke: ROSE, color: ROSE };
    }
    if (role === 's') return { fill: LILAC, stroke: PURPLE, color: '#4c1d95' };
    if (role === 'v') return { fill: SOFT_INDIGO, stroke: INDIGO, color: '#312e81' };
    return { fill: SOFT_EMERALD, stroke: EMERALD, color: '#065f46' };
  };

  const sSt = boxStyle('s', sLabel);
  const vSt = boxStyle('v', vLabel);
  const tSt = boxStyle('t', tLabel);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Út, sebesség és idő háromszög"
      style={{ maxWidth }}
    >
      {/* Háromszög háttér */}
      <polygon
        points="190,18 46,192 334,192"
        fill="#f8fafc"
        stroke={PURPLE}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Vízszintes osztóvonal (s / ...) */}
      <line x1="112" y1="112" x2="268" y2="112" stroke={PURPLE} strokeWidth={2} />
      {/* Függőleges osztóvonal (v · t) */}
      <line x1="190" y1="112" x2="190" y2="192" stroke={PURPLE} strokeWidth={2} />

      {/* Felső mező: s */}
      <rect x="140" y="58" width="100" height="38" rx={10} fill={sSt.fill} stroke={sSt.stroke} strokeWidth={1.8} />
      <text x="190" y="82" textAnchor="middle" fontSize={14} fontWeight={800} fill={sSt.color}>
        {sLabel}
      </text>

      {/* Bal alsó mező: v */}
      <rect x="78" y="132" width="100" height="42" rx={10} fill={vSt.fill} stroke={vSt.stroke} strokeWidth={1.8} />
      <text x="128" y="158" textAnchor="middle" fontSize={13.5} fontWeight={800} fill={vSt.color}>
        {vLabel}
      </text>

      {/* Jobb alsó mező: t */}
      <rect x="202" y="132" width="100" height="42" rx={10} fill={tSt.fill} stroke={tSt.stroke} strokeWidth={1.8} />
      <text x="252" y="158" textAnchor="middle" fontSize={13.5} fontWeight={800} fill={tSt.color}>
        {tLabel}
      </text>

      {/* Szorzásjel a v és t között */}
      <circle cx="190" cy="153" r={10} fill="#ffffff" stroke={PURPLE} strokeWidth={1.5} />
      <text x="190" y="157" textAnchor="middle" fontSize={14} fontWeight={800} fill={PURPLE}>
        ·
      </text>

      {/* Osztásjel cimke a vízszintes vonalon */}
      <rect x="176" y="102" width="28" height="18" rx={6} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1} />
      <text x="190" y="115" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={MUTED}>
        :
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={216 + li * 16}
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
// 2. Mértékegység-átváltó kártya (km/h ↔ m/s és perc → óra)
// ─────────────────────────────────────────────────────────────

/**
 * A sebességváltás (km/h ↔ m/s a 3,6-os szabállyal) és a leggyakoribb perc → óra törtek ábrája.
 */
export function UnitConversionCard({ maxWidth = 450 }: { maxWidth?: number }) {
  const uid = useId().replace(/:/g, '');
  const arrowRightId = `uc-ar-${uid}`;
  const arrowLeftId = `uc-al-${uid}`;
  const width = 450;
  const height = 224;

  const timeChips = [
    { min: '15 perc', hr: '1/4 óra = 0,25 óra' },
    { min: '20 perc', hr: '1/3 óra' },
    { min: '30 perc', hr: '1/2 óra = 0,5 óra' },
    { min: '45 perc', hr: '3/4 óra = 0,75 óra' },
  ];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Sebesség- és időmértékegység-átváltások"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowRightId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
        </marker>
        <marker id={arrowLeftId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      {/* Felső panel: km/h ↔ m/s */}
      <rect x="10" y="8" width="430" height="92" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="225" y="27" textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        Sebesség átváltása (1 km/h = 1000 m / 3600 s)
      </text>

      <rect x="28" y="40" width="110" height="44" rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x="83" y="67" textAnchor="middle" fontSize={16} fontWeight={800} fill="#4c1d95">
        km/h
      </text>

      <rect x="312" y="40" width="110" height="44" rx={10} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
      <text x="367" y="67" textAnchor="middle" fontSize={16} fontWeight={800} fill="#065f46">
        m/s
      </text>

      {/* Felső nyíl: : 3,6 */}
      <line x1="146" y1="52" x2="302" y2="52" stroke={PURPLE} strokeWidth={2.2} markerEnd={`url(#${arrowRightId})`} />
      <rect x="192" y="37" width="66" height="20" rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
      <text x="225" y="51" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
        : 3,6
      </text>

      {/* Alsó nyíl: · 3,6 */}
      <line x1="304" y1="76" x2="148" y2="76" stroke={EMERALD} strokeWidth={2.2} markerEnd={`url(#${arrowLeftId})`} />
      <rect x="192" y="64" width="66" height="20" rx={6} fill="#ffffff" stroke={EMERALD} strokeWidth={1.2} />
      <text x="225" y="78" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={EMERALD}>
        · 3,6
      </text>

      {/* Alsó panel: perc → óra */}
      <rect x="10" y="110" width="430" height="106" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="225" y="129" textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        Perc átváltása órába (osztás 60-nal!): 1 óra 30 perc = 1,5 óra ≠ 1,3 óra
      </text>

      {timeChips.map((chip, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = 22 + col * 208;
        const cy = 140 + row * 34;
        return (
          <g key={chip.min}>
            <rect x={cx} y={cy} width={198} height={28} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
            <text x={cx + 10} y={cy + 18.5} fontSize={12} fontWeight={800} fill="#312e81">
              {chip.min}
            </text>
            <text x={cx + 188} y={cy + 18.5} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>
              {chip.hr}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Kétmozgós pályaábra (találkozás és utolérés)
// ─────────────────────────────────────────────────────────────

/**
 * Két mozgó test ábrája:
 * - `mode="meeting"`: egymással szemben haladás (`v₁ + v₂`), opcionális előny-szakasszal (`headStartLabel`).
 * - `mode="catchup"`: azonos irányú haladás / utolérés (`v_gyors − v_lassú`), kezdeti távolsággal (`gapLabel`).
 */
export function MeetingCatchUpDiagram({
  mode,
  leftName = 'A',
  rightName = 'B',
  leftSpeed,
  rightSpeed,
  totalDistanceLabel,
  headStartLabel,
  gapLabel,
  meetLabel,
  caption,
  maxWidth = 460,
}: {
  mode: 'meeting' | 'catchup';
  leftName?: string;
  rightName?: string;
  leftSpeed: string;
  rightSpeed: string;
  totalDistanceLabel?: string;
  headStartLabel?: string;
  gapLabel?: string;
  meetLabel?: string;
  caption?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const mPurple = `mc-p-${uid}`;
  const mEmerald = `mc-e-${uid}`;
  const mRose = `mc-r-${uid}`;
  const captionLines = wrapSvgCaption(caption, 58);
  const width = 460;
  const height = 150 + (captionLines.length > 0 ? 12 + captionLines.length * 16 : 0);

  const isQuestion = (txt?: string) => txt === '?';

  if (mode === 'meeting') {
    const meetX = headStartLabel ? 266 : 230;
    const startAX = headStartLabel ? 116 : 44;
    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Szembehaladás és találkozás ábrája"
        style={{ maxWidth }}
      >
        <defs>
          <marker id={mPurple} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
          </marker>
          <marker id={mEmerald} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
          </marker>
        </defs>

        {/* Pályavonal */}
        <line x1="44" y1="88" x2="416" y2="88" stroke="#94a3b8" strokeWidth={3} strokeLinecap="round" />

        {/* Teljes távolság ív/kapocs alul */}
        {totalDistanceLabel && (
          <g>
            <line x1="44" y1="112" x2="44" y2="126" stroke={SLATE} strokeWidth={1.6} />
            <line x1="416" y1="112" x2="416" y2="126" stroke={SLATE} strokeWidth={1.6} />
            <line x1="44" y1="119" x2="416" y2="119" stroke={SLATE} strokeWidth={1.6} />
            <rect
              x="170"
              y="108"
              width="120"
              height="22"
              rx={7}
              fill={isQuestion(totalDistanceLabel) ? SOFT_ROSE : '#ffffff'}
              stroke={isQuestion(totalDistanceLabel) ? ROSE : '#cbd5e1'}
              strokeWidth={1.4}
            />
            <text
              x="230"
              y="123"
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={800}
              fill={isQuestion(totalDistanceLabel) ? ROSE : SLATE}
            >
              {totalDistanceLabel}
            </text>
          </g>
        )}

        {/* Előny szakasz (ha késleltetett indulás van) */}
        {headStartLabel && (
          <g>
            <line x1="44" y1="88" x2={startAX} y2="88" stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
            <rect x="46" y="42" width="68" height="22" rx={6} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
            <text x="80" y="57" textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
              {headStartLabel}
            </text>
          </g>
        )}

        {/* Bal oldali test (A →) */}
        <circle cx="44" cy="88" r={10} fill={PURPLE} />
        <text x="44" y="92" textAnchor="middle" fontSize={11} fontWeight={800} fill="#ffffff">
          {leftName}
        </text>
        <line
          x1={startAX + 10}
          y1="72"
          x2={meetX - 18}
          y2="72"
          stroke={PURPLE}
          strokeWidth={2.5}
          markerEnd={`url(#${mPurple})`}
        />
        <rect
          x={(startAX + meetX) / 2 - 44}
          y="36"
          width="88"
          height="24"
          rx={7}
          fill={isQuestion(leftSpeed) ? SOFT_ROSE : LILAC}
          stroke={isQuestion(leftSpeed) ? ROSE : PURPLE}
          strokeWidth={1.5}
        />
        <text
          x={(startAX + meetX) / 2}
          y="52"
          textAnchor="middle"
          fontSize={12}
          fontWeight={800}
          fill={isQuestion(leftSpeed) ? ROSE : '#4c1d95'}
        >
          {leftSpeed}
        </text>

        {/* Jobb oldali test (← B) */}
        <circle cx="416" cy="88" r={10} fill={EMERALD} />
        <text x="416" y="92" textAnchor="middle" fontSize={11} fontWeight={800} fill="#ffffff">
          {rightName}
        </text>
        <line
          x1="402"
          y1="72"
          x2={meetX + 18}
          y2="72"
          stroke={EMERALD}
          strokeWidth={2.5}
          markerEnd={`url(#${mEmerald})`}
        />
        <rect
          x={(416 + meetX) / 2 - 44}
          y="36"
          width="88"
          height="24"
          rx={7}
          fill={isQuestion(rightSpeed) ? SOFT_ROSE : SOFT_EMERALD}
          stroke={isQuestion(rightSpeed) ? ROSE : EMERALD}
          strokeWidth={1.5}
        />
        <text
          x={(416 + meetX) / 2}
          y="52"
          textAnchor="middle"
          fontSize={12}
          fontWeight={800}
          fill={isQuestion(rightSpeed) ? ROSE : '#065f46'}
        >
          {rightSpeed}
        </text>

        {/* Találkozási pont */}
        <line x1={meetX} y1="68" x2={meetX} y2="104" stroke={ROSE} strokeWidth={2} strokeDasharray="3 3" />
        <circle cx={meetX} cy="88" r={6} fill={ROSE} stroke="#ffffff" strokeWidth={2} />
        <text x={meetX} y="24" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
          {meetLabel ?? 'Találkozás'}
        </text>

        {captionLines.map((line, li) => (
          <text
            key={`cap-${li}`}
            x={width / 2}
            y={156 + li * 16}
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

  // mode === 'catchup'
  const posA = 44;
  const posB = 186;
  const catchX = 396;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Azonos irányú haladás és utolérés ábrája"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={mPurple} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
        </marker>
        <marker id={mRose} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={AMBER} />
        </marker>
      </defs>

      {/* Pályavonal */}
      <line x1="32" y1="90" x2="424" y2="90" stroke="#94a3b8" strokeWidth={3} strokeLinecap="round" />

      {/* Kezdeti előny Δs₀ */}
      {gapLabel && (
        <g>
          <line x1={posA} y1="112" x2={posA} y2="126" stroke={SLATE} strokeWidth={1.6} />
          <line x1={posB} y1="112" x2={posB} y2="126" stroke={SLATE} strokeWidth={1.6} />
          <line x1={posA} y1="119" x2={posB} y2="119" stroke={SLATE} strokeWidth={1.6} />
          <rect
            x={(posA + posB) / 2 - 42}
            y="108"
            width="84"
            height="22"
            rx={7}
            fill={isQuestion(gapLabel) ? SOFT_ROSE : SOFT_INDIGO}
            stroke={isQuestion(gapLabel) ? ROSE : INDIGO}
            strokeWidth={1.3}
          />
          <text
            x={(posA + posB) / 2}
            y="123"
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill={isQuestion(gapLabel) ? ROSE : '#312e81'}
          >
            {gapLabel}
          </text>
        </g>
      )}

      {/* Gyorsabb test (A) felső pálya */}
      <circle cx={posA} cy="90" r={10} fill={PURPLE} />
      <text x={posA} y="94" textAnchor="middle" fontSize={11} fontWeight={800} fill="#ffffff">
        {leftName}
      </text>
      <line
        x1={posA + 12}
        y1="44"
        x2={catchX - 10}
        y2="44"
        stroke={PURPLE}
        strokeWidth={2.5}
        markerEnd={`url(#${mPurple})`}
      />
      <rect
        x="160"
        y="16"
        width="104"
        height="22"
        rx={7}
        fill={isQuestion(leftSpeed) ? SOFT_ROSE : LILAC}
        stroke={isQuestion(leftSpeed) ? ROSE : PURPLE}
        strokeWidth={1.5}
      />
      <text
        x="212"
        y="31"
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={isQuestion(leftSpeed) ? ROSE : '#4c1d95'}
      >
        {leftSpeed}
      </text>

      {/* Lassabb test (B) alsó nyíl */}
      <circle cx={posB} cy="90" r={10} fill={AMBER} />
      <text x={posB} y="94" textAnchor="middle" fontSize={11} fontWeight={800} fill="#ffffff">
        {rightName}
      </text>
      <line
        x1={posB + 12}
        y1="72"
        x2={catchX - 10}
        y2="72"
        stroke={AMBER}
        strokeWidth={2.5}
        markerEnd={`url(#${mRose})`}
      />
      <rect
        x="244"
        y="46"
        width="96"
        height="22"
        rx={7}
        fill={isQuestion(rightSpeed) ? SOFT_ROSE : SOFT_AMBER}
        stroke={isQuestion(rightSpeed) ? ROSE : AMBER}
        strokeWidth={1.5}
      />
      <text
        x="292"
        y="61"
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={isQuestion(rightSpeed) ? ROSE : '#92400e'}
      >
        {rightSpeed}
      </text>

      {/* Utolérési pont */}
      <line x1={catchX} y1="36" x2={catchX} y2="104" stroke={ROSE} strokeWidth={2} strokeDasharray="3 3" />
      <circle cx={catchX} cy="90" r={6} fill={ROSE} stroke="#ffffff" strokeWidth={2} />
      <text x={catchX} y="24" textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
        {meetLabel ?? 'Utolérés'}
      </text>

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={156 + li * 16}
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
// 4. Idő–út grafikon (OH 8. osztályos felvételi stílus)
// ─────────────────────────────────────────────────────────────

export interface GraphPoint {
  t: number;
  s: number;
}

export interface GraphSeries {
  label: string;
  color?: string;
  points: GraphPoint[];
}

export interface GraphAnnotation {
  t: number;
  s: number;
  text: string;
  dx?: number;
  dy?: number;
}

/**
 * Koordináta-rendszeres idő–út grafikon több szakasszal (haladás, pihenés, visszafordulás vagy két jármű metszéspontja).
 */
export function DistanceTimeGraph({
  series,
  tMax,
  sMax,
  tStep = 1,
  sStep = 20,
  xLabel = 'Idő (óra)',
  yLabel = 'Távolság (km)',
  tTickLabels,
  annotations,
  caption,
  maxWidth = 460,
}: {
  series: GraphSeries[];
  tMax: number;
  sMax: number;
  tStep?: number;
  sStep?: number;
  xLabel?: string;
  yLabel?: string;
  tTickLabels?: Record<number, string>;
  annotations?: GraphAnnotation[];
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 58);
  const width = 460;
  const padL = 56;
  const padR = 24;
  const padT = series.length > 1 ? 38 : 26;
  const padB = 44 + (captionLines.length > 0 ? 8 + captionLines.length * 16 : 0);
  const plotW = width - padL - padR;
  const plotH = 190;
  const height = padT + plotH + padB;

  const toX = (t: number) => padL + (t / tMax) * plotW;
  const toY = (s: number) => padT + plotH - (s / sMax) * plotH;

  const tTicks: number[] = [];
  for (let t = 0; t <= tMax + 1e-9; t += tStep) {
    tTicks.push(Math.round(t * 100) / 100);
  }
  const sTicks: number[] = [];
  for (let s = 0; s <= sMax + 1e-9; s += sStep) {
    sTicks.push(Math.round(s * 100) / 100);
  }

  const defaultColors = [PURPLE, EMERALD, INDIGO, ROSE];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Idő–út grafikon"
      style={{ maxWidth }}
    >
      {/* Háttér és rácsháló */}
      <rect x={padL} y={padT} width={plotW} height={plotH} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.2} />

      {sTicks.map((sVal) => {
        const y = toY(sVal);
        return (
          <g key={`sy-${sVal}`}>
            <line x1={padL} y1={y} x2={padL + plotW} y2={y} stroke="#e2e8f0" strokeWidth={1} />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={11} fontWeight={600} fill={MUTED}>
              {sVal}
            </text>
          </g>
        );
      })}

      {tTicks.map((tVal) => {
        const x = toX(tVal);
        const label = tTickLabels?.[tVal] ?? String(tVal).replace('.', ',');
        return (
          <g key={`tx-${tVal}`}>
            <line x1={x} y1={padT} x2={x} y2={padT + plotH} stroke="#e2e8f0" strokeWidth={1} />
            <text x={x} y={padT + plotH + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
              {label}
            </text>
          </g>
        );
      })}

      {/* Tengelyek */}
      <line x1={padL} y1={padT + plotH} x2={padL + plotW + 8} y2={padT + plotH} stroke={SLATE} strokeWidth={2} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 8} stroke={SLATE} strokeWidth={2} />

      {/* Tengelyfeliratok */}
      <text x={padL} y={padT - 12} fontSize={11.5} fontWeight={800} fill={SLATE}>
        {yLabel}
      </text>
      <text x={padL + plotW} y={padT + plotH + 34} textAnchor="end" fontSize={11.5} fontWeight={800} fill={SLATE}>
        {xLabel}
      </text>

      {/* Görbék / szakaszok */}
      {series.map((ser, si) => {
        const col = ser.color ?? defaultColors[si % defaultColors.length];
        const ptsAttr = ser.points.map((p) => `${toX(p.t)},${toY(p.s)}`).join(' ');
        return (
          <g key={ser.label}>
            <polyline
              points={ptsAttr}
              fill="none"
              stroke={col}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {ser.points.map((p, pi) => (
              <circle
                key={`${ser.label}-${pi}`}
                cx={toX(p.t)}
                cy={toY(p.s)}
                r={4.5}
                fill="#ffffff"
                stroke={col}
                strokeWidth={2.4}
              />
            ))}
          </g>
        );
      })}

      {/* Jelmagyarázat több sorozatnál – a grafikon feletti fejlécben, átfedés nélkül */}
      {series.length > 1 && (() => {
        const pillGap = 10;
        const pillWidths = series.map((ser) => Math.max(78, ser.label.length * 7 + 42));
        const totalLegW = pillWidths.reduce((a, b) => a + b, 0) + (series.length - 1) * pillGap;
        let cursorX = padL + plotW - totalLegW;
        const ly = 16;
        return (
          <g>
            {series.map((ser, si) => {
              const col = ser.color ?? defaultColors[si % defaultColors.length];
              const pw = pillWidths[si];
              const lx = cursorX;
              cursorX += pw + pillGap;
              return (
                <g key={`leg-${ser.label}`}>
                  <rect x={lx} y={ly - 10} width={pw} height={20} rx={6} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
                  <line x1={lx + 8} y1={ly} x2={lx + 24} y2={ly} stroke={col} strokeWidth={3} strokeLinecap="round" />
                  <text x={lx + 30} y={ly + 4} fontSize={11} fontWeight={700} fill={SLATE}>
                    {ser.label}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })()}

      {/* Megjegyzések / szakasz-címkék */}
      {annotations?.map((ann, ai) => {
        const ax = toX(ann.t) + (ann.dx ?? 0);
        const ay = toY(ann.s) + (ann.dy ?? -12);
        return (
          <text key={`ann-${ai}`} x={ax} y={ay} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
            {ann.text}
          </text>
        );
      })}

      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={padT + plotH + 54 + li * 16}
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

/** Szám magyar formátumban (tizedesvessző, legfeljebb 2 tizedes). */
function fmtNum(x: number): string {
  const r = Math.round(x * 100) / 100;
  return String(r).replace('.', ',');
}

// ─────────────────────────────────────────────────────────────
// 5. s–v–t táblázat (a mozgásos feladat „adatlapja”)
// ─────────────────────────────────────────────────────────────

export interface MotionPlanRow {
  label: string;
  s: string;
  v: string;
  t: string;
}

/**
 * Táblázat a mozgásos feladat adataihoz: soronként egy mozgó (vagy szakasz), oszlopok: út, sebesség, idő.
 * A „?” tartalmú cella rózsaszín (ez a keresett adat).
 */
export function MotionPlanTable({
  rows,
  caption,
  maxWidth = 440,
}: {
  rows: MotionPlanRow[];
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 56);
  const width = 440;
  const headH = 30;
  const rowH = 32;
  const top = 8;
  const tableBottom = top + headH + rows.length * rowH;
  const height = tableBottom + 10 + (captionLines.length > 0 ? captionLines.length * 16 + 6 : 0);
  const cols = [
    { x: 10, w: 140 },
    { x: 150, w: 92 },
    { x: 242, w: 92 },
    { x: 334, w: 96 },
  ];
  const heads = [
    { text: '', fill: '#f8fafc', color: SLATE },
    { text: 'út (s)', fill: LILAC, color: '#4c1d95' },
    { text: 'sebesség (v)', fill: SOFT_INDIGO, color: '#312e81' },
    { text: 'idő (t)', fill: SOFT_EMERALD, color: '#065f46' },
  ];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Út, sebesség és idő táblázata" style={{ maxWidth }}>
      {heads.map((h, ci) => (
        <g key={`h-${ci}`}>
          <rect x={cols[ci].x} y={top} width={cols[ci].w} height={headH} fill={h.fill} stroke="#cbd5e1" strokeWidth={1.2} />
          <text x={cols[ci].x + cols[ci].w / 2} y={top + 20} textAnchor="middle" fontSize={12} fontWeight={800} fill={h.color}>
            {h.text}
          </text>
        </g>
      ))}
      {rows.map((r, ri) => {
        const y = top + headH + ri * rowH;
        const cells = [r.label, r.s, r.v, r.t];
        return (
          <g key={`r-${ri}`}>
            {cells.map((c, ci) => {
              const unknown = ci > 0 && c.includes('?');
              return (
                <g key={`c-${ri}-${ci}`}>
                  <rect
                    x={cols[ci].x}
                    y={y}
                    width={cols[ci].w}
                    height={rowH}
                    fill={unknown ? SOFT_ROSE : '#ffffff'}
                    stroke="#cbd5e1"
                    strokeWidth={1.2}
                  />
                  <text
                    x={ci === 0 ? cols[ci].x + 10 : cols[ci].x + cols[ci].w / 2}
                    y={y + 21}
                    textAnchor={ci === 0 ? 'start' : 'middle'}
                    fontSize={12.5}
                    fontWeight={ci === 0 ? 700 : 800}
                    fill={unknown ? ROSE : SLATE}
                  >
                    {c}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      {captionLines.map((line, li) => (
        <text key={`cap-${li}`} x={width / 2} y={tableBottom + 20 + li * 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Óránkénti szakaszok: miért s = v · t
// ─────────────────────────────────────────────────────────────

/**
 * Az út egyenlő, egyórás darabokra bontva: minden órában `speed` km-t tesz meg a jármű,
 * így `hours` óra alatt `hours · speed` km-t.
 */
export function HourlyStepsBar({
  speed,
  hours,
  totalLabel,
  caption,
  maxWidth = 460,
}: {
  speed: number;
  hours: number;
  totalLabel?: string;
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 58);
  const width = 460;
  const x0 = 30;
  const x1 = 430;
  const chunk = (x1 - x0) / hours;
  const height = 150 + (captionLines.length > 0 ? captionLines.length * 16 + 4 : 0);
  const total = totalLabel ?? `${hours} · ${fmtNum(speed)} = ${fmtNum(hours * speed)} km`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Az út egyórás szakaszokra bontva" style={{ maxWidth }}>
      {Array.from({ length: hours }, (_, i) => (
        <g key={`ch-${i}`}>
          <rect
            x={x0 + i * chunk}
            y={34}
            width={chunk}
            height={30}
            fill={i % 2 === 0 ? LILAC : SOFT_INDIGO}
            stroke={i % 2 === 0 ? PURPLE : INDIGO}
            strokeWidth={1.4}
          />
          <text x={x0 + (i + 0.5) * chunk} y={54} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
            {fmtNum(speed)} km
          </text>
          <text x={x0 + (i + 0.5) * chunk} y={24} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
            {i + 1}. óra
          </text>
        </g>
      ))}
      {Array.from({ length: hours + 1 }, (_, i) => (
        <g key={`tk-${i}`}>
          <line x1={x0 + i * chunk} y1={64} x2={x0 + i * chunk} y2={74} stroke={SLATE} strokeWidth={1.5} />
          <text x={x0 + i * chunk} y={88} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
            {i === 0 ? '0' : `${i} óra`}
          </text>
        </g>
      ))}
      <line x1={x0} y1={104} x2={x0} y2={116} stroke={SLATE} strokeWidth={1.6} />
      <line x1={x1} y1={104} x2={x1} y2={116} stroke={SLATE} strokeWidth={1.6} />
      <line x1={x0} y1={110} x2={x1} y2={110} stroke={SLATE} strokeWidth={1.6} />
      <rect x={width / 2 - 90} y={98} width={180} height={24} rx={7} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
      <text x={width / 2} y={114} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
        {total}
      </text>
      {captionLines.map((line, li) => (
        <text key={`cap-${li}`} x={width / 2} y={142 + li * 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Pillanatképek: hogyan változik a két jármű távolsága óráról órára
// ─────────────────────────────────────────────────────────────

/**
 * Két mozgó helyzete több időpontban, soronként egy pillanatkép.
 * - `meeting`: szemből, a kezdeti távolság `d`, a távolság óránként `v1 + v2`-vel csökken.
 * - `catchup`: azonos irány, a lassabb (2.) `d`-vel előrébb van, a távolság óránként `v1 − v2`-vel csökken.
 * - `apart`: egy pontból ellentétes irányba, a távolság óránként `v1 + v2`-vel nő.
 */
export function GapSnapshots({
  mode,
  v1,
  v2,
  d = 0,
  times,
  names = ['A', 'B'],
  timeLabels,
  caption,
  maxWidth = 460,
}: {
  mode: 'meeting' | 'catchup' | 'apart';
  v1: number;
  v2: number;
  d?: number;
  times: number[];
  names?: [string, string];
  /** Soronkénti időfelirat (alapból „indulás”, „1 óra”, …). */
  timeLabels?: string[];
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 58);
  const width = 460;
  const trackL = 96;
  const trackR = 440;
  const rowH = 46;
  const top = 34;
  const tMax = Math.max(...times);
  const pos = (t: number): [number, number] => {
    if (mode === 'meeting') return [v1 * t, d - v2 * t];
    if (mode === 'catchup') return [v1 * t, d + v2 * t];
    return [-v1 * t, v2 * t];
  };
  const [lo, hi] =
    mode === 'meeting'
      ? [0, d]
      : mode === 'catchup'
        ? [0, Math.max(v1 * tMax, d + v2 * tMax)]
        : [-v1 * tMax, v2 * tMax];
  const toX = (p: number) => trackL + ((p - lo) / (hi - lo || 1)) * (trackR - trackL);
  const height = top + times.length * rowH + 6 + (captionLines.length > 0 ? captionLines.length * 16 + 4 : 0);
  const col2 = mode === 'catchup' ? AMBER : EMERALD;
  const rateText =
    mode === 'catchup'
      ? `óránként ${fmtNum(v1)} − ${fmtNum(v2)} = ${fmtNum(v1 - v2)} km-rel közelebb`
      : mode === 'meeting'
        ? `óránként ${fmtNum(v1)} + ${fmtNum(v2)} = ${fmtNum(v1 + v2)} km-rel közelebb`
        : `óránként ${fmtNum(v1)} + ${fmtNum(v2)} = ${fmtNum(v1 + v2)} km-rel távolabb`;
  const aria =
    mode === 'meeting'
      ? 'Szembehaladás pillanatképei óráról órára'
      : mode === 'catchup'
        ? 'Utolérés pillanatképei óráról órára'
        : 'Ellentétes irányú távolodás pillanatképei';
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={aria} style={{ maxWidth }}>
      <text x={width / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        {rateText}
      </text>
      {times.map((t, ri) => {
        const y = top + ri * rowH + 24;
        const [p1, p2] = pos(t);
        const [s1, s2] = pos(0);
        const x1 = toX(p1);
        const x2 = toX(p2);
        const gap = Math.abs(p2 - p1);
        const met = gap < 1e-9;
        return (
          <g key={`row-${ri}`}>
            <text x={10} y={y + 4} fontSize={11.5} fontWeight={800} fill={SLATE}>
              {timeLabels?.[ri] ?? (t === 0 ? 'indulás' : `${fmtNum(t)} óra`)}
            </text>
            <line x1={trackL} y1={y} x2={trackR} y2={y} stroke="#cbd5e1" strokeWidth={2} strokeLinecap="round" />
            <line x1={toX(s1)} y1={y} x2={x1} y2={y} stroke={PURPLE} strokeWidth={4} strokeOpacity={0.35} />
            <line x1={toX(s2)} y1={y} x2={x2} y2={y} stroke={col2} strokeWidth={4} strokeOpacity={0.35} />
            {!met && (
              <g>
                <line x1={x1} y1={y - 12} x2={x2} y2={y - 12} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
                <text x={(x1 + x2) / 2} y={y - 16} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
                  {fmtNum(gap)} km
                </text>
              </g>
            )}
            <circle cx={x1} cy={y} r={9} fill={PURPLE} />
            <text x={x1} y={y + 4} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#ffffff">
              {names[0]}
            </text>
            {!met && (
              <g>
                <circle cx={x2} cy={y} r={9} fill={col2} />
                <text x={x2} y={y + 4} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#ffffff">
                  {names[1]}
                </text>
              </g>
            )}
            {met && (
              <g>
                <circle cx={x1} cy={y} r={13} fill="none" stroke={ROSE} strokeWidth={2} />
                <text x={x1 < width / 2 ? x1 + 18 : x1 - 18} y={y - 12} textAnchor={x1 < width / 2 ? 'start' : 'end'} fontSize={11} fontWeight={800} fill={ROSE}>
                  {mode === 'catchup' ? 'utoléri' : mode === 'apart' ? 'közös indulás' : 'találkoznak'}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {captionLines.map((line, li) => (
        <text
          key={`cap-${li}`}
          x={width / 2}
          y={top + times.length * rowH + 14 + li * 16}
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
// 8. Idősáv: menetszakaszok és pihenők egymás után (órával)
// ─────────────────────────────────────────────────────────────

export interface TimelineSegment {
  label: string;
  /** A szakasz hossza percben (a sáv arányos szélességéhez). */
  minutes: number;
  kind: 'move' | 'rest';
  /** A sáv fölé írt időtartam (alapból „N perc”); „?” esetén rózsaszín. */
  durationLabel?: string;
  /** A sáv alá írt rövid adat, pl. „75 km, 90 km/h”. */
  detail?: string;
}

function addClock(clock: string, minutes: number): string {
  const [h, m] = clock.split(':').map(Number);
  const tot = h * 60 + m + Math.round(minutes);
  const hh = Math.floor(tot / 60) % 24;
  const mm = tot % 60;
  return `${hh}:${String(mm).padStart(2, '0')}`;
}

/**
 * Egymás utáni menet- és pihenőszakaszok idősávja. `startClock` megadásakor a határokra kiírja az órát;
 * `hideEnd` esetén a végpont órája „?” (ha a feladat éppen ezt kérdezi).
 */
export function SegmentTimeline({
  segments,
  startClock,
  hideEnd = false,
  caption,
  maxWidth = 460,
}: {
  segments: TimelineSegment[];
  startClock?: string;
  hideEnd?: boolean;
  caption?: string;
  maxWidth?: number;
}) {
  const captionLines = wrapSvgCaption(caption, 58);
  const width = 460;
  const x0 = 24;
  const barW = 412;
  const minW = 70;
  const total = segments.reduce((a, s) => a + s.minutes, 0) || 1;
  let widths = segments.map((s) => (s.minutes / total) * barW);
  const small = widths.filter((w) => w < minW).length;
  if (small > 0 && small < segments.length) {
    const bigSum = widths.filter((w) => w >= minW).reduce((a, b) => a + b, 0);
    const rest = barW - small * minW;
    widths = widths.map((w) => (w < minW ? minW : (w / bigSum) * rest));
  }
  const xs: number[] = [x0];
  widths.forEach((w) => xs.push(xs[xs.length - 1] + w));
  const barY = 34;
  const barH = 32;
  const hasDetail = segments.some((s) => s.detail);
  const clockY = barY + barH + (hasDetail ? 36 : 18);
  const baseH = startClock ? clockY + 14 : barY + barH + (hasDetail ? 26 : 8);
  const height = baseH + (captionLines.length > 0 ? captionLines.length * 16 + 8 : 4);
  let cum = 0;
  const clocks = startClock
    ? [startClock, ...segments.map((s) => {
        cum += s.minutes;
        return addClock(startClock, cum);
      })]
    : [];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Menetszakaszok és pihenők idősávja" style={{ maxWidth }}>
      {segments.map((s, i) => {
        const move = s.kind === 'move';
        const dl = s.durationLabel ?? `${fmtNum(s.minutes)} perc`;
        const q = dl.includes('?');
        return (
          <g key={`sg-${i}`}>
            <rect
              x={xs[i]}
              y={barY}
              width={widths[i]}
              height={barH}
              fill={move ? SOFT_INDIGO : SOFT_AMBER}
              stroke={move ? INDIGO : AMBER}
              strokeWidth={1.4}
              strokeDasharray={move ? undefined : '5 3'}
            />
            <text x={xs[i] + widths[i] / 2} y={barY + 20} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={move ? '#312e81' : '#92400e'}>
              {s.label}
            </text>
            <text x={xs[i] + widths[i] / 2} y={barY - 8} textAnchor="middle" fontSize={11} fontWeight={800} fill={q ? ROSE : SLATE}>
              {dl}
            </text>
            {s.detail && (
              <text x={xs[i] + widths[i] / 2} y={barY + barH + 16} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
                {s.detail}
              </text>
            )}
          </g>
        );
      })}
      {clocks.map((c, i) => {
        const last = i === clocks.length - 1;
        const q = last && hideEnd;
        return (
          <g key={`ck-${i}`}>
            <line x1={xs[i]} y1={barY + barH} x2={xs[i]} y2={clockY - 12} stroke={MUTED} strokeWidth={1} strokeDasharray="2 2" />
            <text
              x={i === 0 ? Math.max(xs[i], 18) : last ? Math.min(xs[i], width - 18) : xs[i]}
              y={clockY}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={800}
              fill={q ? ROSE : PURPLE}
            >
              {q ? '?' : c}
            </text>
          </g>
        );
      })}
      {captionLines.map((line, li) => (
        <text key={`cap-${li}`} x={width / 2} y={baseH + 14 + li * 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          {line}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Oda-vissza út vázlata
// ─────────────────────────────────────────────────────────────

/**
 * Oda-vissza út: felül az odaút nyila, alul a visszaúté, középen a távolság, a célnál opcionális pihenő.
 * Bármelyik felirat „?”-t tartalmazhat (rózsaszín keret).
 */
export function RoundTripSketch({
  from = 'A',
  to = 'B',
  distanceLabel,
  goLabel,
  backLabel,
  restLabel,
  caption,
  maxWidth = 460,
}: {
  from?: string;
  to?: string;
  distanceLabel: string;
  goLabel: string;
  backLabel: string;
  restLabel?: string;
  caption?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const mGo = `rt-g-${uid}`;
  const mBack = `rt-b-${uid}`;
  const captionLines = wrapSvgCaption(caption, 58);
  const width = 460;
  const height = 168 + (captionLines.length > 0 ? captionLines.length * 16 + 4 : 0);
  const pill = (x: number, y: number, w: number, text: string, fill: string, stroke: string, color: string) => {
    const q = text.includes('?');
    return (
      <g>
        <rect x={x - w / 2} y={y} width={w} height={22} rx={7} fill={q ? SOFT_ROSE : fill} stroke={q ? ROSE : stroke} strokeWidth={1.4} />
        <text x={x} y={y + 15} textAnchor="middle" fontSize={12} fontWeight={800} fill={q ? ROSE : color}>
          {text}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Oda-vissza út vázlata" style={{ maxWidth }}>
      <defs>
        <marker id={mGo} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={PURPLE} />
        </marker>
        <marker id={mBack} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EMERALD} />
        </marker>
      </defs>
      {pill(230, 8, 190, goLabel, LILAC, PURPLE, '#4c1d95')}
      <line x1={70} y1={42} x2={390} y2={42} stroke={PURPLE} strokeWidth={2.5} markerEnd={`url(#${mGo})`} />
      <line x1={50} y1={80} x2={410} y2={80} stroke="#94a3b8" strokeWidth={3} strokeLinecap="round" />
      {pill(230, 69, 120, distanceLabel, '#ffffff', '#cbd5e1', SLATE)}
      <circle cx={50} cy={80} r={13} fill={PURPLE} />
      <text x={50} y={85} textAnchor="middle" fontSize={12} fontWeight={800} fill="#ffffff">
        {from}
      </text>
      <circle cx={410} cy={80} r={13} fill={EMERALD} />
      <text x={410} y={85} textAnchor="middle" fontSize={12} fontWeight={800} fill="#ffffff">
        {to}
      </text>
      <line x1={390} y1={118} x2={70} y2={118} stroke={EMERALD} strokeWidth={2.5} markerEnd={`url(#${mBack})`} />
      {pill(230, 128, 190, backLabel, SOFT_EMERALD, EMERALD, '#065f46')}
      {restLabel && pill(400, 128, 104, restLabel, SOFT_AMBER, AMBER, '#92400e')}
      {captionLines.map((line, li) => (
        <text key={`cap-${li}`} x={width / 2} y={168 + li * 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          {line}
        </text>
      ))}
    </svg>
  );
}
