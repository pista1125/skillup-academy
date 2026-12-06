import { useId } from 'react';

/** 10.2 Idő: időpont, időtartam – egyedi SVG-ábrák. */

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

/**
 * 1. Időmértékegységek 60-as és naptári váltószám-létrája.
 */
export function TimeConversionLadderFigure({
  showWeek = true,
  hideFactorIndex,
  title = 'Az idő mértékegységei és váltószámai',
  footer,
  ariaLabel = 'Időmértékegységek váltószám-létrája: hét, nap, óra, perc, másodperc',
  maxWidth = 520,
}: {
  showWeek?: boolean;
  hideFactorIndex?: number;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowRightId = `tclf-r-${uid}`;
  const arrowLeftId = `tclf-l-${uid}`;

  const steps = showWeek
    ? [
        { unit: 'hét', right: '× 7', left: ': 7' },
        { unit: 'nap', right: '× 24', left: ': 24' },
        { unit: 'óra', right: '× 60', left: ': 60' },
        { unit: 'perc', right: '× 60', left: ': 60' },
        { unit: 'mp', right: '', left: '' },
      ]
    : [
        { unit: 'nap', right: '× 24', left: ': 24' },
        { unit: 'óra', right: '× 60', left: ': 60' },
        { unit: 'perc', right: '× 60', left: ': 60' },
        { unit: 'mp', right: '', left: '' },
      ];

  const W = 520;
  const H = 238;
  const count = steps.length;
  const boxW = count >= 5 ? 64 : 78;
  const boxH = 38;
  const gap = count >= 5 ? 34 : 46;
  const totalW = count * boxW + (count - 1) * gap;
  const startX = (W - totalW) / 2;
  const boxY = 112;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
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
        {title}
      </text>
      <text x={18} y={42} fontSize={11} fontWeight={600} fill={ROSE}>
        Kisebb egység felé: szorzunk (jobbra)
      </text>
      <text x={18} y={58} fontSize={11} fontWeight={600} fill={EMERALD}>
        Nagyobb egység felé: osztunk (balra)
      </text>

      {steps.map((step, i) => {
        const bx = startX + i * (boxW + gap);
        const cx = bx + boxW / 2;
        const nextBx = startX + (i + 1) * (boxW + gap);
        const nextCx = nextBx + boxW / 2;
        const midX = (cx + nextCx) / 2;
        const topLabel = hideFactorIndex === i ? '?' : step.right;
        const botLabel = hideFactorIndex === i ? '?' : step.left;

        return (
          <g key={step.unit}>
            <rect x={bx} y={boxY} width={boxW} height={boxH} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.8} />
            <text x={cx} y={boxY + 24} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={SLATE}>
              {step.unit}
            </text>

            {i < count - 1 && (
              <>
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
        {footer ?? 'Figyelem: az időmértékegységeknél NEM 10-es, hanem 60-as, 24-es és 7-es a váltószám!'}
      </text>
    </svg>
  );
}

/**
 * 2. Analóg óra nyílmentes mutatókkal (óra- és percmutató), választható digitális kijelzéssel.
 */
export function AnalogClockFigure({
  hour = 9,
  minute = 25,
  digitalLabel,
  secondClock,
  title = 'Idő leolvasása a mutatós óráról',
  footer,
  ariaLabel = 'Analóg óra óra- és percmutatóval',
  maxWidth = 380,
}: {
  hour?: number;
  minute?: number;
  digitalLabel?: string;
  secondClock?: { hour: number; minute: number; label: string };
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const hasTwo = Boolean(secondClock);
  const footerText = footer ?? 'Rövidebb (kék) mutató: óra · Hosszabb (piros) mutató: perc.';
  const footerLines = wrapSvgText(footerText, hasTwo ? 70 : 56);
  const extraH = (footerLines.length - 1) * 14;
  const W = hasTwo ? 460 : 380;
  const H = 252 + extraH;

  const renderClock = (cx: number, cy: number, r: number, h: number, m: number, bottomLabel?: string) => {
    const minAngle = ((m / 60) * 360 - 90) * (Math.PI / 180);
    const hourAngle = ((((h % 12) + m / 60) / 12) * 360 - 90) * (Math.PI / 180);
    const minX = cx + r * 0.76 * Math.cos(minAngle);
    const minY = cy + r * 0.76 * Math.sin(minAngle);
    const hourX = cx + r * 0.52 * Math.cos(hourAngle);
    const hourY = cy + r * 0.52 * Math.sin(hourAngle);

    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill={SOFT_SLATE} stroke={SLATE} strokeWidth={2.4} />
        <circle cx={cx} cy={cy} r={r - 4} fill="#ffffff" stroke={BORDER} strokeWidth={1} />

        {/* 60 perc- és 12 órabeosztás */}
        {Array.from({ length: 60 }, (_, i) => {
          const ang = ((i * 6 - 90) * Math.PI) / 180;
          const isHour = i % 5 === 0;
          const r1 = r - (isHour ? 12 : 7);
          const r2 = r - 4;
          return (
            <line
              key={i}
              x1={cx + r1 * Math.cos(ang)}
              y1={cy + r1 * Math.sin(ang)}
              x2={cx + r2 * Math.cos(ang)}
              y2={cy + r2 * Math.sin(ang)}
              stroke={isHour ? SLATE : MUTED}
              strokeWidth={isHour ? 2 : 0.9}
            />
          );
        })}

        {/* Számok 1..12 */}
        {Array.from({ length: 12 }, (_, idx) => {
          const num = idx + 1;
          const ang = ((num * 30 - 90) * Math.PI) / 180;
          const nr = r - 23;
          return (
            <text
              key={num}
              x={cx + nr * Math.cos(ang)}
              y={cy + nr * Math.sin(ang) + 4}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={700}
              fill={SLATE}
            >
              {num}
            </text>
          );
        })}

        {/* Mutatók – SZIGORÚAN nyíl nélkül! */}
        <line x1={cx} y1={cy} x2={hourX} y2={hourY} stroke={INDIGO} strokeWidth={4.2} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={minX} y2={minY} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={4.5} fill={SLATE} />

        {bottomLabel && (
          <g>
            <rect
              x={cx - 46}
              y={cy + r + 8}
              width={92}
              height={26}
              rx={6}
              fill={bottomLabel.includes('?') ? SOFT_ROSE : SOFT_INDIGO}
              stroke={bottomLabel.includes('?') ? ROSE : INDIGO}
              strokeWidth={1.4}
            />
            <text
              x={cx}
              y={cy + r + 25}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={800}
              fill={bottomLabel.includes('?') ? ROSE : INDIGO}
            >
              {bottomLabel}
            </text>
          </g>
        )}
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {hasTwo && secondClock ? (
        <>
          {renderClock(118, 114, 72, hour, minute, digitalLabel ?? 'Indulás')}
          {renderClock(342, 114, 72, secondClock.hour, secondClock.minute, secondClock.label)}
          <text x={230} y={118} textAnchor="middle" fontSize={18} fontWeight={800} fill={EMERALD}>
            →
          </text>
        </>
      ) : (
        renderClock(W / 2, 118, 76, hour, minute, digitalLabel)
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
 * 3. Vízszintes időegyenes ugróívekkel (időtartam és éjfél átlépése).
 */
export function TimelineJumpFigure({
  points = ['21:45', '22:00', '00:00', '06:00', '06:20'],
  jumps = ['+15 p', '+2 óra', '+6 óra', '+20 p'],
  highlightMidnightIndex = 2,
  totalLabel = '8 óra 35 perc',
  title = 'Időtartam kiszámítása időegyenesen (ugrásokkal)',
  footer,
  ariaLabel = 'Vízszintes időegyenes az időpontok közötti ugróívekkel',
  maxWidth = 500,
}: {
  points?: string[];
  jumps?: string[];
  highlightMidnightIndex?: number;
  totalLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const lineArrowId = `tjf-line-${uid}`;
  const arcArrowId = `tjf-arc-${uid}`;

  const W = 500;
  const H = 232;
  const lineY = 146;
  const startX = 46;
  const endX = 454;
  const n = Math.max(2, points.length);
  const stepX = (endX - 24 - startX) / (n - 1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id={lineArrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={SLATE} />
        </marker>
        <marker id={arcArrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={PURPLE} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={22} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Összesen jelvény külön sorban a cím alatt */}
      <rect
        x={18}
        y={34}
        width={186}
        height={24}
        rx={7}
        fill={totalLabel.includes('?') ? SOFT_ROSE : SOFT_EMERALD}
        stroke={totalLabel.includes('?') ? ROSE : EMERALD}
        strokeWidth={1.4}
      />
      <text
        x={111}
        y={50}
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={totalLabel.includes('?') ? ROSE : EMERALD}
      >
        Időtartam: {totalLabel}
      </text>

      {/* Vízszintes időegyenes (x2 > x1) */}
      <line
        data-arrow-kind="timeline"
        x1={startX - 18}
        y1={lineY}
        x2={endX}
        y2={lineY}
        stroke={SLATE}
        strokeWidth={2.2}
        markerEnd={`url(#${lineArrowId})`}
      />

      {points.map((pt, i) => {
        const px = startX + i * stepX;
        const isMidnight = highlightMidnightIndex === i;
        const isUnknown = pt.trim() === '?';

        return (
          <g key={`${pt}-${i}`}>
            <line
              x1={px}
              y1={lineY - 8}
              x2={px}
              y2={lineY + 8}
              stroke={isMidnight ? ROSE : SLATE}
              strokeWidth={isMidnight ? 2.4 : 1.8}
            />
            <circle cx={px} cy={lineY} r={4.2} fill={isMidnight ? ROSE : INDIGO} stroke="#ffffff" strokeWidth={1} />
            <text
              x={px}
              y={lineY + 25}
              textAnchor="middle"
              fontSize={12}
              fontWeight={isMidnight || isUnknown ? 800 : 700}
              fill={isMidnight || isUnknown ? ROSE : SLATE}
            >
              {pt}
            </text>
            {isMidnight && (
              <text x={px} y={lineY + 41} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
                éjfél
              </text>
            )}

            {i < n - 1 && jumps[i] && (
              <>
                <path
                  data-arrow-kind="timeline"
                  d={`M ${px + 4} ${lineY - 10} Q ${px + stepX / 2} ${lineY - 56} ${px + stepX - 4} ${lineY - 10}`}
                  fill="none"
                  stroke={PURPLE}
                  strokeWidth={1.8}
                  markerEnd={`url(#${arcArrowId})`}
                />
                <text
                  x={px + stepX / 2}
                  y={lineY - 42}
                  textAnchor="middle"
                  fontSize={11.5}
                  fontWeight={700}
                  fill={jumps[i].includes('?') ? ROSE : PURPLE}
                >
                  {jumps[i]}
                </text>
              </>
            )}
          </g>
        );
      })}

      <text x={18} y={218} fontSize={11} fill={MUTED}>
        {footer ?? 'Ugorj előbb kerek órára, majd haladj egész órákban és végül a maradék percekben!'}
      </text>
    </svg>
  );
}

/**
 * 4. Törtrész és tizedes óra ábrázolása 60 perces sávon (miért NEM 50 perc a 0,5 óra!).
 */
export function FractionDecimalHourBarFigure({
  mode = 'both',
  showSummaryRow = true,
  title = 'Törtrész és tizedes tört az órán (1 óra = 60 perc)',
  footer,
  ariaLabel = '60 perces sáv az óra törtrészeinek és tizedes alakjainak összehasonlításához',
  maxWidth = 480,
}: {
  mode?: 'fraction' | 'decimal' | 'both';
  showSummaryRow?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const H = showSummaryRow ? 224 : 192;
  const barX = 40;
  const barW = 400;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Negyedórás sáv: 4 x 100px (= 15 perc) */}
      <text x={barX} y={50} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Negyedek: 60 : 4 = 15 perc
      </text>
      {[0, 1, 2, 3].map((idx) => (
        <g key={`q-${idx}`}>
          <rect
            x={barX + idx * 100}
            y={58}
            width={100}
            height={36}
            fill={idx < 3 ? SOFT_INDIGO : SOFT_SLATE}
            stroke={INDIGO}
            strokeWidth={1.4}
          />
          <text x={barX + idx * 100 + 50} y={74} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
            {mode === 'fraction' ? '1/4 óra' : mode === 'decimal' ? '0,25 óra' : '1/4 = 0,25 óra'}
          </text>
          <text x={barX + idx * 100 + 50} y={88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
            15 perc
          </text>
        </g>
      ))}

      {/* Ötödórás sáv: 5 x 80px (= 12 perc) */}
      <text x={barX} y={120} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Ötödök: 60 : 5 = 12 perc
      </text>
      {[0, 1, 2, 3, 4].map((idx) => (
        <g key={`f-${idx}`}>
          <rect
            x={barX + idx * 80}
            y={128}
            width={80}
            height={36}
            fill={idx < 2 ? SOFT_EMERALD : SOFT_SLATE}
            stroke={EMERALD}
            strokeWidth={1.4}
          />
          <text x={barX + idx * 80 + 40} y={144} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={EMERALD}>
            {mode === 'fraction' ? '1/5 óra' : mode === 'decimal' ? '0,2 óra' : '1/5 = 0,2 óra'}
          </text>
          <text x={barX + idx * 80 + 40} y={158} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
            12 perc
          </text>
        </g>
      ))}

      {/* Figyelmeztető sor */}
      {showSummaryRow && (
        <>
          <rect x={40} y={174} width={400} height={28} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
          <text x={240} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            {mode === 'fraction'
              ? '3/4 óra = 3 × 15 = 45 perc  ·  2/5 óra = 2 × 12 = 24 perc'
              : 'Csapda: 1,5 óra = 1 óra 30 perc (NEM 1 óra 50 perc!), 1,25 óra = 1 óra 15 perc'}
          </text>
        </>
      )}

      <text x={18} y={H - 8} fontSize={11} fill={MUTED}>
        {footer ?? 'Szorozd meg 60-nal a törtrészt vagy a tizedes részt, hogy megkapd a perceket!'}
      </text>
    </svg>
  );
}
