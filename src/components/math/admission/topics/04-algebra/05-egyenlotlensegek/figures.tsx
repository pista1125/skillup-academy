import { useId } from 'react';

/** 4.5 Egyenlőtlenségek – altéma-specifikus ábrák. */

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

export interface NumberLineInterval {
  /** Alsó végpont (ha undefined, mínusz végtelenig tartó félegyenes). */
  from?: number;
  /** Felső végpont (ha undefined, plusz végtelenig tartó félegyenes). */
  to?: number;
  /** Zárt-e az alsó végpont (true → teli pötty ●, false → üres karika ○). */
  fromInclusive?: boolean;
  /** Zárt-e a felső végpont (true → teli pötty ●, false → üres karika ○). */
  toInclusive?: boolean;
  /** Színkiemelés ('purple' | 'indigo' | 'emerald' | 'rose'). */
  color?: 'purple' | 'indigo' | 'emerald' | 'rose';
}

const COLOR_MAP = {
  purple: { stroke: PURPLE, soft: LILAC, text: '#4c1d95' },
  indigo: { stroke: INDIGO, soft: SOFT_INDIGO, text: '#312e81' },
  emerald: { stroke: EMERALD, soft: SOFT_EMERALD, text: '#065f46' },
  rose: { stroke: ROSE, soft: SOFT_ROSE, text: '#9f1239' },
} as const;

// ─────────────────────────────────────────────────────────────
// 1. Számegyenes egyenlőtlenségekhez (üres/teli végpont, félegyenes, korlátos intervallum)
// ─────────────────────────────────────────────────────────────

/**
 * Számegyenes egyetlen vagy korlátos (kettős) egyenlőtlenség megoldáshalmazának ábrázolásához.
 * Támogatja az üres (○) és teli (●) végpontokat, a végtelenbe mutató félegyeneseket,
 * az egész megoldások pöttyözését és kvízhez a `hideLabel` módot (`?` felirat).
 */
export function InequalityNumberLine({
  min = -5,
  max = 7,
  step = 1,
  interval,
  integerDots,
  title,
  footer,
  hideLabel = false,
  maxWidth = 460,
}: {
  min?: number;
  max?: number;
  step?: number;
  interval: NumberLineInterval;
  integerDots?: number[];
  title?: string;
  footer?: string;
  hideLabel?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const W = 460;
  const padX = 34;
  const axisStart = padX;
  const axisEnd = W - padX;
  const span = max - min || 1;
  const toX = (val: number) => axisStart + ((val - min) / span) * (axisEnd - axisStart);

  const hasTitle = Boolean(title);
  const hasFooter = Boolean(footer) || hideLabel;
  const axisY = hasTitle ? 66 : 44;
  const H = axisY + (hasFooter ? 66 : 40);

  const palette = COLOR_MAP[interval.color ?? 'purple'];

  const ticks: number[] = [];
  for (let v = min; v <= max + 1e-9; v += step) {
    ticks.push(Math.round(v * 1000) / 1000);
  }

  const fromX = interval.from !== undefined ? toX(interval.from) : axisStart - 10;
  const toXVal = interval.to !== undefined ? toX(interval.to) : axisEnd + 10;
  const rayY = axisY - 16;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Egyenlőtlenség megoldáshalmaza a számegyenesen'}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={`axis-arrow-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={SLATE} />
        </marker>
        <marker id={`ray-arrow-r-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={palette.stroke} />
        </marker>
        <marker id={`ray-arrow-l-${uid}`} viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 10 1.5 L 1 5 L 10 8.5 z" fill={palette.stroke} />
        </marker>
      </defs>

      {title && (
        <text x={W / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Kiemelt tartomány sávja a számegyenes fölött */}
      <rect
        x={Math.min(fromX, toXVal)}
        y={rayY - 4}
        width={Math.max(4, Math.abs(toXVal - fromX))}
        height={axisY - rayY + 4}
        fill={palette.soft}
        opacity={0.75}
      />

      {/* Megoldási szakasz / félegyenes */}
      <line
        x1={fromX}
        y1={rayY}
        x2={toXVal}
        y2={rayY}
        stroke={palette.stroke}
        strokeWidth={3.2}
        strokeLinecap="round"
        markerStart={interval.from === undefined ? `url(#ray-arrow-l-${uid})` : undefined}
        markerEnd={interval.to === undefined ? `url(#ray-arrow-r-${uid})` : undefined}
      />

      {/* Fő számegyenes */}
      <line
        x1={axisStart - 16}
        y1={axisY}
        x2={axisEnd + 16}
        y2={axisY}
        stroke={SLATE}
        strokeWidth={1.8}
        markerEnd={`url(#axis-arrow-${uid})`}
      />

      {/* Beosztások és számok */}
      {ticks.map((v) => {
        const x = toX(v);
        const isZero = v === 0;
        const isEndpoint = v === interval.from || v === interval.to;
        return (
          <g key={v}>
            <line
              x1={x}
              y1={axisY - (isZero ? 6 : 4)}
              x2={x}
              y2={axisY + (isZero ? 6 : 4)}
              stroke={isZero ? INDIGO : SLATE}
              strokeWidth={isZero ? 2 : 1.3}
            />
            <text
              x={x}
              y={axisY + 21}
              textAnchor="middle"
              fontSize={isEndpoint || isZero ? 12 : 11}
              fontWeight={isEndpoint || isZero ? 700 : 500}
              fill={isEndpoint ? palette.stroke : isZero ? INDIGO : MUTED}
            >
              {v < 0 ? `−${Math.abs(v)}` : String(v)}
            </text>
          </g>
        );
      })}

      {/* Függőleges szaggatott segédvonalak és végpont-karikák */}
      {interval.from !== undefined && (
        <g>
          <line
            x1={fromX}
            y1={rayY}
            x2={fromX}
            y2={axisY}
            stroke={palette.stroke}
            strokeWidth={1.3}
            strokeDasharray="3 2"
          />
          <circle
            cx={fromX}
            cy={rayY}
            r={5.5}
            fill={interval.fromInclusive ? palette.stroke : '#ffffff'}
            stroke={palette.stroke}
            strokeWidth={2.4}
          />
        </g>
      )}

      {interval.to !== undefined && (
        <g>
          <line
            x1={toXVal}
            y1={rayY}
            x2={toXVal}
            y2={axisY}
            stroke={palette.stroke}
            strokeWidth={1.3}
            strokeDasharray="3 2"
          />
          <circle
            cx={toXVal}
            cy={rayY}
            r={5.5}
            fill={interval.toInclusive ? palette.stroke : '#ffffff'}
            stroke={palette.stroke}
            strokeWidth={2.4}
          />
        </g>
      )}

      {/* Egész megoldások kiemelése a tengelyen */}
      {integerDots?.map((dot) => (
        <circle key={`dot-${dot}`} cx={toX(dot)} cy={axisY} r={4.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1.3} />
      ))}

      {/* Alsó összegző doboz */}
      {hasFooter && (
        <g>
          <rect
            x={padX}
            y={axisY + 32}
            width={W - padX * 2}
            height={26}
            rx={7}
            fill={hideLabel ? SOFT_ROSE : palette.soft}
            stroke={hideLabel ? ROSE : palette.stroke}
            strokeWidth={1.2}
          />
          <text
            x={W / 2}
            y={axisY + 49}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={700}
            fill={hideLabel ? '#9f1239' : palette.text}
          >
            {hideLabel ? 'Melyik egyenlőtlenség látható az ábrán? (?)' : footer}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. A negatív számmal való szorzás megfordító hatása a számegyenesen
// ─────────────────────────────────────────────────────────────

/**
 * Két számegyenest állít párhuzamba: felül 2 < 5, középen · (−1) művelet,
 * alul pedig −5 < −2 (vagyis −2 > −5), szemléletesen mutatva a relációjel megfordulását.
 */
export function NegativeFlipDiagram({ maxWidth = 460 }: { maxWidth?: number }) {
  const uid = useId().replace(/:/g, '');
  const W = 460;
  const H = 220;
  const padX = 36;
  const min = -6;
  const max = 6;
  const toX = (v: number) => padX + ((v - min) / (max - min)) * (W - padX * 2);

  const topY = 54;
  const botY = 166;
  const ticks = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Negatív számmal való szorzás hatása a számegyenesen: 2 kisebb mint 5, de −2 nagyobb mint −5"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={`nf-axis-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={SLATE} />
        </marker>
        <marker id={`nf-flip-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={ROSE} />
        </marker>
      </defs>

      {/* Felső cím */}
      <rect x={padX} y={10} width={W - padX * 2} height={24} rx={6} fill={SOFT_INDIGO} />
      <text x={W / 2} y={26} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#312e81">
        Eredeti helyzet: 2 &lt; 5 (a 2 balra van az 5-től)
      </text>

      {/* Felső számegyenes */}
      <line x1={padX - 10} y1={topY} x2={W - padX + 12} y2={topY} stroke={SLATE} strokeWidth={1.6} markerEnd={`url(#nf-axis-${uid})`} />
      {ticks.map((v) => {
        const x = toX(v);
        const hi = v === 2 || v === 5;
        return (
          <g key={`t-${v}`}>
            <line x1={x} y1={topY - 4} x2={x} y2={topY + 4} stroke={v === 0 ? INDIGO : SLATE} strokeWidth={v === 0 ? 1.8 : 1.1} />
            <text x={x} y={topY + 18} textAnchor="middle" fontSize={10.5} fontWeight={hi || v === 0 ? 700 : 500} fill={hi ? INDIGO : MUTED}>
              {v < 0 ? `−${Math.abs(v)}` : String(v)}
            </text>
          </g>
        );
      })}
      <circle cx={toX(2)} cy={topY} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.5} />
      <circle cx={toX(5)} cy={topY} r={5.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />

      {/* Tükrözés nyilai (0-n átbillenés) */}
      <path
        d={`M ${toX(2)} ${topY + 22} Q ${toX(0)} 110 ${toX(-2)} ${botY - 12}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={1.8}
        strokeDasharray="4 3"
        markerEnd={`url(#nf-flip-${uid})`}
      />
      <path
        d={`M ${toX(5)} ${topY + 22} Q ${toX(0.5)} 115 ${toX(-5)} ${botY - 12}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={1.8}
        strokeDasharray="4 3"
        markerEnd={`url(#nf-flip-${uid})`}
      />

      {/* Középső · (−1) jelvény */}
      <rect x={W / 2 - 74} y={96} width={148} height={26} rx={13} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
      <text x={W / 2} y={113} textAnchor="middle" fontSize={12} fontWeight={800} fill="#9f1239">
        · (−1) → tükrözés 0-ra!
      </text>

      {/* Alsó számegyenes */}
      <line x1={padX - 10} y1={botY} x2={W - padX + 12} y2={botY} stroke={SLATE} strokeWidth={1.6} markerEnd={`url(#nf-axis-${uid})`} />
      {ticks.map((v) => {
        const x = toX(v);
        const hi = v === -2 || v === -5;
        return (
          <g key={`b-${v}`}>
            <line x1={x} y1={botY - 4} x2={x} y2={botY + 4} stroke={v === 0 ? INDIGO : SLATE} strokeWidth={v === 0 ? 1.8 : 1.1} />
            <text x={x} y={botY + 18} textAnchor="middle" fontSize={10.5} fontWeight={hi || v === 0 ? 700 : 500} fill={hi ? ROSE : MUTED}>
              {v < 0 ? `−${Math.abs(v)}` : String(v)}
            </text>
          </g>
        );
      })}
      <circle cx={toX(-5)} cy={botY} r={5.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
      <circle cx={toX(-2)} cy={botY} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.5} />

      {/* Alsó magyarázó sáv */}
      <rect x={padX} y={190} width={W - padX * 2} height={24} rx={6} fill={SOFT_EMERALD} />
      <text x={W / 2} y={206} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">
        Tükrözés után: −2 &gt; −5 (a relációjel MEGFORDULT!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Magyar kulcsszavak kártyái (legalább, legfeljebb, több mint, kevesebb mint)
// ─────────────────────────────────────────────────────────────

/**
 * Négy kártyából álló vizuális áttekintő a magyar szöveges kulcsszavak és a
 * szigorú (<, >) vs. nem szigorú (≤, ≥) egyenlőtlenségi jelek kapcsolatáról.
 */
export function AtLeastAtMostCards({ maxWidth = 460 }: { maxWidth?: number }) {
  const W = 460;
  const H = 204;
  const pad = 12;
  const gap = 12;
  const cw = (W - pad * 2 - gap) / 2;
  const ch = 84;

  const cards = [
    {
      title: '„legalább 4” / „minimum 4”',
      symbol: 'x ≥ 4',
      sub: '4 még jó! → 4, 5, 6, …',
      bg: SOFT_EMERALD,
      stroke: EMERALD,
      accent: '#065f46',
      dotFilled: true,
    },
    {
      title: '„több mint 4” / „4-nél nagyobb”',
      symbol: 'x > 4',
      sub: '4 már NEM jó! → 5, 6, 7, …',
      bg: SOFT_INDIGO,
      stroke: INDIGO,
      accent: '#312e81',
      dotFilled: false,
    },
    {
      title: '„legfeljebb 4” / „maximum 4”',
      symbol: 'x ≤ 4',
      sub: '4 még jó! → …, 2, 3, 4',
      bg: LILAC,
      stroke: PURPLE,
      accent: '#4c1d95',
      dotFilled: true,
    },
    {
      title: '„kevesebb mint 4” / „4-nél kisebb”',
      symbol: 'x < 4',
      sub: '4 már NEM jó! → …, 1, 2, 3',
      bg: SOFT_AMBER,
      stroke: AMBER,
      accent: '#92400e',
      dotFilled: false,
    },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Magyar kulcsszavak és egyenlőtlenségi jelek: legalább, több mint, legfeljebb, kevesebb mint"
      style={{ maxWidth }}
    >
      {cards.map((c, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = pad + col * (cw + gap);
        const y = pad + row * (ch + gap);

        return (
          <g key={c.symbol}>
            <rect x={x} y={y} width={cw} height={ch} rx={10} fill={c.bg} stroke={c.stroke} strokeWidth={1.5} />
            <text x={x + 12} y={y + 21} fontSize={11.5} fontWeight={700} fill={c.accent}>
              {c.title}
            </text>

            {/* Jelvény a relációval és teli/üres végpont jelzéssel */}
            <circle
              cx={x + 22}
              cy={y + 44}
              r={5.5}
              fill={c.dotFilled ? c.stroke : '#ffffff'}
              stroke={c.stroke}
              strokeWidth={2.2}
            />
            <text x={x + 36} y={y + 49} fontSize={17} fontWeight={800} fill={SLATE}>
              {c.symbol}
            </text>

            <text x={x + 12} y={y + 71} fontSize={11.5} fontWeight={600} fill={SLATE}>
              {c.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
