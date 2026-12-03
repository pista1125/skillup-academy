/** 2.4 Törtek összeadása és kivonása – altéma-specifikus SVG-ábrák (a közösek: '../figures'). */
import type { Lbl } from '../figures';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ON = '#ddd6fe';
const ON2 = '#c7d2fe';
const REST = '#ffe4e6';

function SvgLabel({
  lbl,
  x,
  y,
  size = 13,
  color = SLATE,
  anchor = 'middle',
}: {
  lbl: Lbl;
  x: number;
  y: number;
  size?: number;
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  if (typeof lbl === 'string') {
    return (
      <text x={x} y={y + size * 0.36} textAnchor={anchor} fontSize={size} fontWeight={700} fill={color}>
        {lbl}
      </text>
    );
  }
  const fw = Math.max(String(lbl.n).length, String(lbl.d).length) * size * 0.62 + 6;
  const pre = `${lbl.neg ? '−' : ''}${lbl.whole ?? ''}`;
  const preW = pre ? pre.length * size * 0.62 + 2 : 0;
  const total = preW + fw;
  const left = anchor === 'start' ? x : anchor === 'end' ? x - total : x - total / 2;
  const fx = left + preW + fw / 2;
  return (
    <g>
      {pre && (
        <text x={left + preW - 1} y={y + size * 0.36} textAnchor="end" fontSize={size} fontWeight={700} fill={color}>
          {pre}
        </text>
      )}
      <text x={fx} y={y - 3} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.n}
      </text>
      <line x1={fx - fw / 2 + 1} x2={fx + fw / 2 - 1} y1={y} y2={y} stroke={color} strokeWidth={1.5} />
      <text x={fx} y={y + size + 1} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.d}
      </text>
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. AddSubBar – egyenlő nevezőjű összeadás vagy kivonás egy szalagon
// ─────────────────────────────────────────────────────────────

/**
 * Egyenlő nevezőjű összeadás (mode='add': `a` lila + `b` indigó)
 * vagy kivonás (mode='sub': `a - b` marad lila, `b` rózsaszínnel áthúzva).
 */
export function AddSubBar({
  parts,
  a,
  b,
  mode = 'add',
  label,
  width = 350,
}: {
  parts: number;
  a: number;
  b: number;
  mode?: 'add' | 'sub';
  label?: string;
  width?: number;
}) {
  const padX = 14;
  const y = 14;
  const H = 34;
  const totalW = width + padX * 2;
  const height = label ? 82 : 60;
  const cellW = width / parts;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${height}`}
      role="img"
      aria-label={mode === 'add' ? 'Törtek összeadása szalagon' : 'Törtek kivonása szalagon'}
      style={{ maxWidth: Math.min(440, totalW * 1.12) }}
    >
      {Array.from({ length: parts }, (_, k) => {
        const x = padX + k * cellW;
        let fill = '#ffffff';
        let stroke = PURPLE;
        let crossed = false;

        if (mode === 'add') {
          if (k < a) {
            fill = ON;
            stroke = PURPLE;
          } else if (k < a + b) {
            fill = ON2;
            stroke = INDIGO;
          }
        } else {
          if (k < a - b) {
            fill = ON;
            stroke = PURPLE;
          } else if (k < a) {
            fill = REST;
            stroke = ROSE;
            crossed = true;
          }
        }

        return (
          <g key={k}>
            <rect x={x} y={y} width={cellW} height={H} fill={fill} stroke={stroke} strokeWidth={1.7} />
            {crossed && (
              <g>
                <line x1={x + 4} y1={y + 4} x2={x + cellW - 4} y2={y + H - 4} stroke={ROSE} strokeWidth={1.8} />
                <line x1={x + cellW - 4} y1={y + 4} x2={x + 4} y2={y + H - 4} stroke={ROSE} strokeWidth={1.8} />
              </g>
            )}
          </g>
        );
      })}
      {label && (
        <text x={totalW / 2} y={y + H + 24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
          {label}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. CommonDenomAdd – közös nevezőre hozás vizuálisan (pl. 1/2 + 1/3 = 3/6 + 2/6)
// ─────────────────────────────────────────────────────────────

export function CommonDenomAdd({
  a,
  b,
  c,
  d,
  common,
  showResult = true,
}: {
  a: number;
  b: number;
  c: number;
  d: number;
  common: number;
  showResult?: boolean;
}) {
  const L = 54;
  const W = 310;
  const H = 28;
  const gap = 14;
  const totalW = L + W + 16;
  const rows = showResult ? 3 : 2;
  const height = 10 + rows * H + (rows - 1) * gap + 14;

  const aScaled = (a * common) / b;
  const cScaled = (c * common) / d;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${height}`}
      role="img"
      aria-label="Közös nevezőre hozás szalagokkal"
      style={{ maxWidth: Math.min(440, totalW * 1.12) }}
    >
      {/* 1. sor: a/b szaggatottan common-ra osztva */}
      <g>
        <SvgLabel lbl={{ n: a, d: b }} x={L - 12} y={10 + H / 2} anchor="end" size={13} />
        {Array.from({ length: b }, (_, k) => {
          const x1 = L + (k * W) / b;
          const w = W / b;
          const sub = common / b;
          return (
            <g key={k}>
              <rect x={x1} y={10} width={w} height={H} fill={k < a ? ON : '#ffffff'} stroke={PURPLE} strokeWidth={1.7} />
              {sub > 1 &&
                Array.from({ length: sub - 1 }, (_, s) => {
                  const sx = x1 + ((s + 1) * w) / sub;
                  return <line key={s} x1={sx} x2={sx} y1={13} y2={10 + H - 3} stroke={PURPLE} strokeWidth={1} strokeDasharray="3 3" />;
                })}
            </g>
          );
        })}
      </g>

      {/* 2. sor: c/d szaggatottan common-ra osztva */}
      <g>
        <SvgLabel lbl={{ n: c, d: d }} x={L - 12} y={10 + H + gap + H / 2} anchor="end" size={13} />
        {Array.from({ length: d }, (_, k) => {
          const y = 10 + H + gap;
          const x1 = L + (k * W) / d;
          const w = W / d;
          const sub = common / d;
          return (
            <g key={k}>
              <rect x={x1} y={y} width={w} height={H} fill={k < c ? ON2 : '#ffffff'} stroke={INDIGO} strokeWidth={1.7} />
              {sub > 1 &&
                Array.from({ length: sub - 1 }, (_, s) => {
                  const sx = x1 + ((s + 1) * w) / sub;
                  return <line key={s} x1={sx} x2={sx} y1={y + 3} y2={y + H - 3} stroke={INDIGO} strokeWidth={1} strokeDasharray="3 3" />;
                })}
            </g>
          );
        })}
      </g>

      {/* 3. sor: összeg közös nevezővel */}
      {showResult && (
        <g>
          <SvgLabel lbl={{ n: aScaled + cScaled, d: common }} x={L - 12} y={10 + 2 * (H + gap) + H / 2} anchor="end" size={13} color={ROSE} />
          {Array.from({ length: common }, (_, k) => {
            const y = 10 + 2 * (H + gap);
            const x1 = L + (k * W) / common;
            const w = W / common;
            const fill = k < aScaled ? ON : k < aScaled + cScaled ? ON2 : '#ffffff';
            const stroke = k < aScaled ? PURPLE : k < aScaled + cScaled ? INDIGO : MUTED;
            return <rect key={k} x={x1} y={y} width={w} height={H} fill={fill} stroke={stroke} strokeWidth={1.6} />;
          })}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. BorrowOneBar – egész felbontása kivonáshoz (pl. 3 - 2/5 = 2 3/5)
// ─────────────────────────────────────────────────────────────

export function BorrowOneBar({
  wholes,
  parts,
  take,
}: {
  wholes: number;
  parts: number;
  take: number;
}) {
  const barW = 100;
  const gap = 14;
  const H = 32;
  const padX = 12;
  const totalW = padX * 2 + wholes * barW + (wholes - 1) * gap;
  const height = 74;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${height}`}
      role="img"
      aria-label="Egész felbontása kivonáshoz"
      style={{ maxWidth: Math.min(440, totalW * 1.15) }}
    >
      {Array.from({ length: wholes }, (_, i) => {
        const x0 = padX + i * (barW + gap);
        const isLast = i === wholes - 1;
        if (!isLast) {
          return (
            <g key={i}>
              <rect x={x0} y={12} width={barW} height={H} fill={ON} stroke={PURPLE} strokeWidth={1.8} />
              <text x={x0 + barW / 2} y={12 + H / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
                1 egész
              </text>
            </g>
          );
        }
        const cw = barW / parts;
        return (
          <g key={i}>
            {Array.from({ length: parts }, (_, k) => {
              const x = x0 + k * cw;
              const isTaken = k >= parts - take;
              return (
                <g key={k}>
                  <rect x={x} y={12} width={cw} height={H} fill={isTaken ? REST : ON} stroke={isTaken ? ROSE : PURPLE} strokeWidth={1.6} />
                  {isTaken && (
                    <g>
                      <line x1={x + 3} y1={15} x2={x + cw - 3} y2={12 + H - 3} stroke={ROSE} strokeWidth={1.6} />
                      <line x1={x + cw - 3} y1={15} x2={x + 3} y2={12 + H - 3} stroke={ROSE} strokeWidth={1.6} />
                    </g>
                  )}
                </g>
              );
            })}
            <text x={x0 + barW / 2} y={12 + H + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
              {parts}/{parts} − {take}/{parts} = {parts - take}/{parts}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
