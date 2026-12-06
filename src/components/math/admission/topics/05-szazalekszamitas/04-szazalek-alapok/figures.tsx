import { useId } from 'react';

/** 5.4 A százalék: százalékérték, alap, százalékláb – altéma-specifikus SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const SOFT_ROSE = '#ffe4e6';

function formatHu(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n).replace('.', ',');
}

// ─────────────────────────────────────────────────────────────
// 1. 10×10-es százas négyzetrács (1% = 1/100 szemléltetése)
// ─────────────────────────────────────────────────────────────

export function PercentHundredGrid({
  filledCount = 37,
  title = '100 egyenlő négyzetből álló rács',
  hideSummary = false,
  maxWidth = 380,
}: {
  filledCount?: number;
  title?: string;
  hideSummary?: boolean;
  maxWidth?: number;
}) {
  const safeCount = Math.max(0, Math.min(100, Math.round(filledCount)));
  const W = 380;
  const H = 224;
  const cell = 17;
  const gap = 1.5;
  const gridX = 16;
  const gridY = 28;

  const cells: { row: number; col: number; filled: boolean }[] = [];
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const idx = r * 10 + c;
      cells.push({ row: r, col: c, filled: idx < safeCount });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Százas négyzetrács: 100 négyzetből ${safeCount} van kiszínezve`}
      style={{ maxWidth }}
    >
      <text x={W / 2} y={17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* 10×10 rács */}
      {cells.map(({ row, col, filled }) => (
        <rect
          key={`${row}-${col}`}
          x={gridX + col * (cell + gap)}
          y={gridY + row * (cell + gap)}
          width={cell}
          height={cell}
          rx={2.5}
          fill={filled ? PURPLE : '#f1f5f9'}
          stroke={filled ? '#5b21b6' : '#cbd5e1'}
          strokeWidth={0.9}
        />
      ))}

      {/* Jobb oldali magyarázó kártya */}
      <rect x={214} y={32} width={150} height={176} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />

      <text x={289} y={54} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        Kiszínezett rész
      </text>

      <rect x={228} y={64} width={122} height={36} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={289} y={88} textAnchor="middle" fontSize={18} fontWeight={800} fill={hideSummary ? ROSE : '#4c1d95'}>
        {hideSummary ? '? %' : `${safeCount}%`}
      </text>

      <rect x={228} y={110} width={122} height={38} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
      <text x={289} y={125} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={MUTED}>
        Törtként
      </text>
      <text x={289} y={141} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={hideSummary ? ROSE : '#312e81'}>
        {hideSummary ? '? / 100' : `${safeCount} / 100`}
      </text>

      <rect x={228} y={158} width={122} height={38} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.2} />
      <text x={289} y={173} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#065f46">
        Tizedes törtként
      </text>
      <text x={289} y={189} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={hideSummary ? ROSE : '#065f46'}>
        {hideSummary ? '?' : formatHu(safeCount / 100)}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Százalékos arányszalag / dupla számegyenes (0% ... 100%)
// ─────────────────────────────────────────────────────────────

export function PercentBarModel({
  baseValue = 240,
  partValue = 60,
  percent = 25,
  unit = '',
  title = 'Százalékalap, százalékérték és százalékláb a szalagon',
  unknown = 'none',
  maxWidth = 460,
}: {
  baseValue?: number;
  partValue?: number;
  percent?: number;
  unit?: string;
  title?: string;
  unknown?: 'base' | 'part' | 'percent' | 'none';
  maxWidth?: number;
}) {
  const W = 460;
  const H = 166;
  const barX = 28;
  const barW = 404;
  const barY = 58;
  const barH = 38;

  const suffix = unit ? ` ${unit}` : '';
  const ratio = Math.max(0.08, Math.min(1, percent / 100));
  const fillW = Math.round(barW * ratio);
  const clampedLabelX = Math.max(barX + 34, Math.min(barX + barW - 34, barX + fillW / 2));

  const baseText = unknown === 'base' ? '?' : `${formatHu(baseValue)}${suffix}`;
  const partText = unknown === 'part' ? '?' : `${formatHu(partValue)}${suffix}`;
  const pctText = unknown === 'percent' ? '? %' : `${formatHu(percent)}%`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Százalékos arányszalag 0 és 100 százalék között a százalékalap, százalékérték és százalékláb kapcsolatával"
      style={{ maxWidth }}
    >
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Felső címke: 100% = Alap (A) */}
      <text x={W / 2} y={37} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={unknown === 'base' ? ROSE : INDIGO}>
        Teljes egész (100%, alap): {baseText}
      </text>
      <path
        d={`M ${barX} 52 Q ${barX} 44 ${barX + 8} 44 L ${W / 2 - 5} 44 L ${W / 2} 39 L ${W / 2 + 5} 44 L ${barX + barW - 8} 44 Q ${barX + barW} 44 ${barX + barW} 52`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={1.5}
      />

      {/* Teljes sáv háttér */}
      <rect x={barX} y={barY} width={barW} height={barH} rx={8} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.6} />

      {/* Kiemelt p% rész */}
      <rect
        x={barX}
        y={barY}
        width={fillW}
        height={barH}
        rx={8}
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth={2}
      />
      {fillW >= 68 && (
        <text
          x={barX + fillW / 2}
          y={barY + 24}
          textAnchor="middle"
          fontSize={13.5}
          fontWeight={800}
          fill={unknown === 'part' ? ROSE : '#4c1d95'}
        >
          {partText}
        </text>
      )}

      {/* Dupla számegyenes jelölések alul */}
      <line x1={barX} y1={barY + barH + 14} x2={barX + barW} y2={barY + barH + 14} stroke={SLATE} strokeWidth={1.5} />
      <line x1={barX} y1={barY + barH + 9} x2={barX} y2={barY + barH + 19} stroke={SLATE} strokeWidth={1.5} />
      <line x1={barX + fillW} y1={barY + barH + 9} x2={barX + fillW} y2={barY + barH + 19} stroke={PURPLE} strokeWidth={2} />
      <line x1={barX + barW} y1={barY + barH + 9} x2={barX + barW} y2={barY + barH + 19} stroke={INDIGO} strokeWidth={1.5} />

      <text x={barX} y={128} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        0%
      </text>
      <text
        x={Math.max(barX + 26, Math.min(barX + barW - 32, barX + fillW))}
        y={128}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill={unknown === 'percent' ? ROSE : PURPLE}
      >
        {pctText}
      </text>
      <text x={barX + barW} y={128} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        100%
      </text>

      {/* Alsó összefoglaló doboz */}
      <rect x={85} y={136} width={290} height={24} rx={6} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.2} />
      <text x={230} y={152} textAnchor="middle" fontSize={11} fontWeight={700} fill="#065f46">
        {clampedLabelX > 0 ? `Százalékérték (${pctText}) = ${partText}` : ''}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Százalékháromszög (P, A és p/100 kapcsolata)
// ─────────────────────────────────────────────────────────────

export function PercentTriangleDiagram({
  highlight = 'all',
  hideFormula = false,
  maxWidth = 380,
}: {
  highlight?: 'P' | 'A' | 'p' | 'all';
  hideFormula?: boolean;
  maxWidth?: number;
}) {
  const W = 380;
  const H = 205;

  const topFill = highlight === 'P' ? SOFT_AMBER : LILAC;
  const leftFill = highlight === 'A' ? SOFT_AMBER : SOFT_INDIGO;
  const rightFill = highlight === 'p' ? SOFT_AMBER : SOFT_EMERALD;

  const formulaText = hideFormula
    ? highlight === 'P'
      ? 'Százalékérték: P = ?'
      : highlight === 'A'
        ? 'Százalékalap: A = ?'
        : highlight === 'p'
          ? 'Százalékláb: p / 100 = ?'
          : 'Takard le a keresett betűt!'
    : highlight === 'P'
      ? 'Százalékérték: P = A · (p / 100)'
      : highlight === 'A'
        ? 'Százalékalap: A = P : (p / 100)'
        : highlight === 'p'
          ? 'Százalékláb: p / 100 = P : A'
          : 'Takard le a keresett betűt: egymás mellett · , felülről lefelé :';

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Százalékháromszög a százalékérték (P), százalékalap (A) és a p per 100 közötti összefüggéssel"
      style={{ maxWidth }}
    >
      <text x={W / 2} y={17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        A százalékháromszög (P, A és p/100)
      </text>

      {/* Felső csúcs: P */}
      <polygon points="190,26 128,96 252,96" fill={topFill} stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
      <text x={190} y={68} textAnchor="middle" fontSize={20} fontWeight={800} fill="#4c1d95">
        P
      </text>
      <text x={190} y={86} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={SLATE}>
        százalékérték
      </text>

      {/* Bal alsó trapéz: A */}
      <polygon points="128,96 190,96 190,158 72,158" fill={leftFill} stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <text x={142} y={131} textAnchor="middle" fontSize={20} fontWeight={800} fill="#312e81">
        A
      </text>
      <text x={142} y={148} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={SLATE}>
        százalékalap
      </text>

      {/* Jobb alsó trapéz: p/100 */}
      <polygon points="190,96 252,96 308,158 190,158" fill={rightFill} stroke={EMERALD} strokeWidth={2} strokeLinejoin="round" />
      <text x={238} y={131} textAnchor="middle" fontSize={17} fontWeight={800} fill="#065f46">
        p / 100
      </text>
      <text x={238} y={148} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={SLATE}>
        százalékláb
      </text>

      {/* Osztás- és szorzásjel segédcímkék */}
      <circle cx={190} cy={127} r={10} fill="#ffffff" stroke={SLATE} strokeWidth={1.3} />
      <text x={190} y={132} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        ·
      </text>

      <rect x={22} y={168} width={336} height={28} rx={7} fill="#f8fafc" stroke={AMBER} strokeWidth={1.4} />
      <text x={W / 2} y={186} textAnchor="middle" fontSize={11} fontWeight={700} fill="#92400e">
        {formulaText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Nevezetes százalék–tört–tizedes tört kártyák
// ─────────────────────────────────────────────────────────────

export function BenchmarkPercentCards({
  showEighth = false,
  hideField = 'none',
  maxWidth = 470,
}: {
  showEighth?: boolean;
  hideField?: 'percent' | 'fraction' | 'decimal' | 'none';
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `bpc-bg-${uid}`;

  const cards = showEighth
    ? [
        { pct: '50%', frac: '1/2', dec: '0,5', color: PURPLE, bg: LILAC },
        { pct: '25%', frac: '1/4', dec: '0,25', color: INDIGO, bg: SOFT_INDIGO },
        { pct: '20%', frac: '1/5', dec: '0,2', color: EMERALD, bg: SOFT_EMERALD },
        { pct: '12,5%', frac: '1/8', dec: '0,125', color: AMBER, bg: SOFT_AMBER },
        { pct: '10%', frac: '1/10', dec: '0,1', color: ROSE, bg: SOFT_ROSE },
      ]
    : [
        { pct: '50%', frac: '1/2', dec: '0,5', color: PURPLE, bg: LILAC },
        { pct: '25%', frac: '1/4', dec: '0,25', color: INDIGO, bg: SOFT_INDIGO },
        { pct: '20%', frac: '1/5', dec: '0,2', color: EMERALD, bg: SOFT_EMERALD },
        { pct: '10%', frac: '1/10', dec: '0,1', color: AMBER, bg: SOFT_AMBER },
      ];

  const W = 470;
  const H = 148;
  const gap = 10;
  const sidePad = 14;
  const cardW = Math.floor((W - 2 * sidePad - (cards.length - 1) * gap) / cards.length);
  const startX = Math.round((W - (cards.length * cardW + (cards.length - 1) * gap)) / 2);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Nevezetes százalékok, törtek és tizedes törtek összefoglaló kártyái"
      style={{ maxWidth }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>

      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Nevezetes százalékok: százalék ↔ tört ↔ tizedes tört
      </text>

      {cards.map((c, idx) => {
        const x = startX + idx * (cardW + gap);
        const cx = x + cardW / 2;
        return (
          <g key={c.pct}>
            <rect x={x} y={28} width={cardW} height={106} rx={10} fill={`url(#${gradId})`} stroke={c.color} strokeWidth={1.7} />
            <rect x={x} y={28} width={cardW} height={32} rx={10} fill={c.bg} />
            <rect x={x} y={48} width={cardW} height={12} fill={c.bg} />
            <text x={cx} y={49} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={c.color}>
              {hideField === 'percent' ? '?' : c.pct}
            </text>

            <text x={cx} y={76} textAnchor="middle" fontSize={9} fontWeight={700} fill={MUTED}>
              tört
            </text>
            <text x={cx} y={93} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
              {hideField === 'fraction' ? '?' : c.frac}
            </text>

            <line x1={x + 12} y1={101} x2={x + cardW - 12} y2={101} stroke="#e2e8f0" strokeWidth={1.2} />

            <text x={cx} y={113} textAnchor="middle" fontSize={9} fontWeight={700} fill={MUTED}>
              tizedes tört
            </text>
            <text x={cx} y={128} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
              {hideField === 'decimal' ? '?' : c.dec}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Átváltási körkép: százalék ↔ tizedes tört ↔ közönséges tört
// ─────────────────────────────────────────────────────────────

export function PercentConversionWheel({
  maxWidth = 460,
}: {
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrPurple = `pcw-p-${uid}`;
  const arrEmerald = `pcw-e-${uid}`;
  const W = 460;
  const H = 204;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Átváltási sémák százalék, tizedes tört és közönséges tört között"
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

      <rect x="8" y="8" width="444" height="188" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="29" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        Átváltás oda-vissza: a 100-zal való szorzás és osztás szabálya
      </text>

      {/* Bal doboz: Százalék */}
      <rect x="22" y="46" width="128" height="58" rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x="86" y="69" textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#4c1d95">
        Százalék
      </text>
      <text x="86" y="89" textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        25% | 150% | 0,4%
      </text>

      {/* Középső nyilak */}
      <line x1="154" y1="64" x2="294" y2="64" stroke={PURPLE} strokeWidth={2.2} markerEnd={`url(#${arrPurple})`} />
      <rect x="182" y="44" width="84" height="17" rx={5} fill="#ffffff" stroke={PURPLE} strokeWidth={1} />
      <text x="224" y="56" textAnchor="middle" fontSize={10} fontWeight={800} fill={PURPLE}>
        : 100 (2 balra)
      </text>

      <line x1="296" y1="88" x2="156" y2="88" stroke={EMERALD} strokeWidth={2.2} markerEnd={`url(#${arrEmerald})`} />
      <rect x="180" y="92" width="88" height="17" rx={5} fill="#ffffff" stroke={EMERALD} strokeWidth={1} />
      <text x="224" y="104" textAnchor="middle" fontSize={10} fontWeight={800} fill={EMERALD}>
        · 100 (2 jobbra)
      </text>

      {/* Jobb doboz: Tizedes tört */}
      <rect x="300" y="46" width="138" height="58" rx={10} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
      <text x="369" y="69" textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
        Tizedes tört
      </text>
      <text x="369" y="89" textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        0,25 | 1,5 | 0,004
      </text>

      {/* Alsó kártyasor: 3 speciális példa */}
      <rect x="22" y="122" width="132" height="60" rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.3} />
      <text x="88" y="141" textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        Közönséges tört
      </text>
      <text x="88" y="159" textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
        3/8 = 0,375
      </text>
      <text x="88" y="175" textAnchor="middle" fontSize={11} fontWeight={800} fill={PURPLE}>
        = 37,5%
      </text>

      <rect x="164" y="122" width="132" height="60" rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
      <text x="230" y="141" textAnchor="middle" fontSize={10} fontWeight={700} fill="#92400e">
        100%-nál nagyobb
      </text>
      <text x="230" y="159" textAnchor="middle" fontSize={12} fontWeight={800} fill="#78350f">
        150% = 1,5
      </text>
      <text x="230" y="175" textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        = 3/2 (másfélszeres)
      </text>

      <rect x="306" y="122" width="132" height="60" rx={8} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.3} />
      <text x="372" y="141" textAnchor="middle" fontSize={10} fontWeight={700} fill="#9f1239">
        1%-nál kisebb
      </text>
      <text x="372" y="159" textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        0,4% = 0,004
      </text>
      <text x="372" y="175" textAnchor="middle" fontSize={11} fontWeight={800} fill="#9f1239">
        = 1/250 (vigyázz!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. A 3 alaptípus lépésről lépésre (1%-ra következtetés + szorzó)
// ─────────────────────────────────────────────────────────────

export function PercentStepMethodCard({
  mode = 'part',
  maxWidth = 460,
}: {
  mode?: 'part' | 'percent' | 'base';
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrPurple = `psm-p-${uid}`;
  const W = 460;
  const H = 166;

  const config =
    mode === 'part'
      ? {
          title: '1. alaptípus: Százalékérték (P) — Mennyi 400-nak a 12%-a?',
          box1Top: '100%',
          box1Val: '400',
          op1: ': 100',
          box2Top: '1%',
          box2Val: '4',
          op2: '· 12',
          box3Top: '12% (P)',
          box3Val: '48',
          shortcut: 'Szorzóval egy lépésben: P = 400 · 0,12 = 48',
          accent: PURPLE,
          soft: LILAC,
        }
      : mode === 'percent'
        ? {
            title: '2. alaptípus: Százalékláb (p%) — A 25-ből 10 hány százalék?',
            box1Top: 'Rész / Egész',
            box1Val: '10 / 25',
            op1: 'egyszerűsítés',
            box2Top: 'Tört / Tizedes',
            box2Val: '2/5 = 0,4',
            op2: '· 100%',
            box3Top: 'Százalékláb',
            box3Val: '40%',
            shortcut: 'Bővítéssel is: 10/25 = (10 · 4)/(25 · 4) = 40/100 = 40%',
            accent: EMERALD,
            soft: SOFT_EMERALD,
          }
        : {
            title: '3. alaptípus: Százalékalap (A) — Melyik szám 30%-a a 21?',
            box1Top: '30% (P)',
            box1Val: '21',
            op1: ': 30',
            box2Top: '1%',
            box2Val: '0,7',
            op2: '· 100',
            box3Top: '100% (A)',
            box3Val: '70',
            shortcut: 'Osztással egy lépésben: A = 21 : 0,30 = 210 : 3 = 70',
            accent: INDIGO,
            soft: SOFT_INDIGO,
          };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={config.title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrPurple} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={config.accent} />
        </marker>
      </defs>

      <rect x="8" y="8" width="444" height="150" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="29" textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        {config.title}
      </text>

      {/* 1. doboz */}
      <rect x="22" y="44" width="112" height="58" rx={9} fill="#ffffff" stroke={config.accent} strokeWidth={1.5} />
      <text x="78" y="65" textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        {config.box1Top}
      </text>
      <text x="78" y="87" textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {config.box1Val}
      </text>

      <line x1="138" y1="73" x2="170" y2="73" stroke={config.accent} strokeWidth={2.2} markerEnd={`url(#${arrPurple})`} />
      <text x="154" y="62" textAnchor="middle" fontSize={9.5} fontWeight={800} fill={config.accent}>
        {config.op1}
      </text>

      {/* 2. doboz */}
      <rect x="174" y="44" width="112" height="58" rx={9} fill="#ffffff" stroke={config.accent} strokeWidth={1.5} />
      <text x="230" y="65" textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        {config.box2Top}
      </text>
      <text x="230" y="87" textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {config.box2Val}
      </text>

      <line x1="290" y1="73" x2="322" y2="73" stroke={config.accent} strokeWidth={2.2} markerEnd={`url(#${arrPurple})`} />
      <text x="306" y="62" textAnchor="middle" fontSize={9.5} fontWeight={800} fill={config.accent}>
        {config.op2}
      </text>

      {/* 3. doboz */}
      <rect x="326" y="44" width="112" height="58" rx={9} fill={config.soft} stroke={config.accent} strokeWidth={1.8} />
      <text x="382" y="65" textAnchor="middle" fontSize={10.5} fontWeight={800} fill={config.accent}>
        {config.box3Top}
      </text>
      <text x="382" y="87" textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
        {config.box3Val}
      </text>

      {/* Alsó gyorsképlet */}
      <rect x="22" y="114" width="416" height="30" rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x="230" y="133" textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
        {config.shortcut}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Kiegészítés 100%-ra és több részes szalagmodell
// ─────────────────────────────────────────────────────────────

export function PercentComplementBar({
  title = 'Rész–egész kiegészítés 100%-ra (túra 3 napja)',
  segments = [
    { label: '1. nap: 25%', pct: 25, fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { label: '2. nap: 40%', pct: 40, fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { label: 'Maradék: 35% (14 km)', pct: 35, fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  ],
  footer = '100% − (25% + 40%) = 35%  ⇒  35% = 14 km  ⇒  5% = 2 km  ⇒  100% = 40 km',
  maxWidth = 460,
}: {
  title?: string;
  segments?: { label: string; pct: number; fill: string; stroke: string; text: string }[];
  footer?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 148;
  const barX = 24;
  const barW = 412;
  const barY = 50;
  const barH = 42;

  let curX = barX;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth }}
    >
      <rect x="8" y="8" width="444" height="132" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="29" textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {segments.map((seg, idx) => {
        const w = Math.round((seg.pct / 100) * barW);
        const x = curX;
        curX += w;
        const actualW = idx === segments.length - 1 ? barX + barW - x : w;
        return (
          <g key={`${seg.label}-${idx}`}>
            <rect
              x={x}
              y={barY}
              width={actualW}
              height={barH}
              fill={seg.fill}
              stroke={seg.stroke}
              strokeWidth={1.8}
            />
            <text
              x={x + actualW / 2}
              y={barY + 25}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={800}
              fill={seg.text}
            >
              {seg.label}
            </text>
          </g>
        );
      })}

      <rect x="24" y="102" width="412" height="26" rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x="230" y="119" textAnchor="middle" fontSize={10.8} fontWeight={800} fill="#92400e">
        {footer}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Gyors fejszámolási trükk: p% az a-ból = a% a p-ből
// ─────────────────────────────────────────────────────────────

export function PercentSwapTrickCard({
  maxWidth = 460,
}: {
  maxWidth?: number;
}) {
  const W = 460;
  const H = 164;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Százalék csere-trükk: p százalék az a-ból egyenlő a százalék a p-ből"
      style={{ maxWidth }}
    >
      <rect x="8" y="8" width="444" height="148" rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x="230" y="29" textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        A „csere-trükk”: p% az a-ból = a% a p-ből!
      </text>

      {/* Bal példa */}
      <rect x="20" y="42" width="194" height="62" rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x="117" y="64" textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#4c1d95">
        16% az 50-ből = ?
      </text>
      <text x="117" y="83" textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Cseréld meg: 50% a 16-ból
      </text>
      <text x="117" y="98" textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        = 16 fele = 8!
      </text>

      {/* Jobb példa */}
      <rect x="246" y="42" width="194" height="62" rx={9} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.5} />
      <text x="343" y="64" textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
        28% a 25-ből = ?
      </text>
      <text x="343" y="83" textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Cseréld meg: 25% a 28-ból
      </text>
      <text x="343" y="98" textAnchor="middle" fontSize={12} fontWeight={800} fill={EMERALD}>
        = 28 negyede = 7!
      </text>

      {/* Egyenlőségjel középen */}
      <circle cx="230" cy="73" r={12} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.4} />
      <text x="230" y="77" textAnchor="middle" fontSize={12} fontWeight={800} fill="#92400e">
        ↔
      </text>

      {/* Miért igaz? */}
      <rect x="20" y="114" width="420" height="30" rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.2} />
      <text x="230" y="133" textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#312e81">
        Miért igaz? Mert (p / 100) · a = (p · a) / 100 = (a / 100) · p!
      </text>
    </svg>
  );
}
