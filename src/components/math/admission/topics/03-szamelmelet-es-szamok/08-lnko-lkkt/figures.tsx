import { useId } from 'react';

/** 3.8 Legnagyobb közös osztó és legkisebb közös többszörös – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const SOFT_EMERALD = '#d1fae5';

// ─────────────────────────────────────────────────────────────
// 1. Prímtényezős Venn-diagram (közös rész = LNKO, unió = LKKT)
// ─────────────────────────────────────────────────────────────

export function PrimeVennDiagram({
  labelA,
  labelB,
  leftOnly,
  common,
  rightOnly,
  gcdLabel,
  lcmLabel,
  maxWidth = 420,
}: {
  labelA: string;
  labelB: string;
  leftOnly: string[];
  common: string[];
  rightOnly: string[];
  gcdLabel?: string;
  lcmLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `venn-left-${uid}`;
  const W = 420;
  const hasFooter = Boolean(gcdLabel || lcmLabel);
  const H = hasFooter ? 216 : 182;

  const cxL = 166;
  const cxR = 254;
  const cy = 102;
  const r = 74;

  const renderFactors = (items: string[], cx: number, startY: number, color: string, bg: string, stroke: string) => {
    if (items.length === 0) {
      return (
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize={13} fontWeight={600} fill={MUTED}>
          —
        </text>
      );
    }
    const cols = items.length > 3 ? 2 : 1;
    const rows = Math.ceil(items.length / cols);
    const cellW = 28;
    const cellH = 26;
    const y0 = startY - ((rows - 1) * cellH) / 2;

    return items.map((val, i) => {
      const col = cols === 1 ? 0 : i % 2;
      const row = cols === 1 ? i : Math.floor(i / 2);
      const x = cols === 1 ? cx : cx + (col === 0 ? -cellW / 2 - 2 : cellW / 2 + 2);
      const y = y0 + row * cellH;
      return (
        <g key={`${val}-${i}`}>
          <circle cx={x} cy={y} r={11.5} fill={bg} stroke={stroke} strokeWidth={1.5} />
          <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
            {val}
          </text>
        </g>
      );
    });
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Prímtényezős Venn-diagram" style={{ maxWidth }}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={cxL} cy={cy} r={r} />
        </clipPath>
      </defs>

      {/* Bal és jobb halmaz körök */}
      <circle cx={cxL} cy={cy} r={r} fill={SOFT_INDIGO} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      <circle cx={cxR} cy={cy} r={r} fill={SOFT_ROSE} fillOpacity={0.55} stroke={ROSE} strokeWidth={2} />

      {/* Metszet kiemelése */}
      <circle cx={cxR} cy={cy} r={r} clipPath={`url(#${clipId})`} fill={LILAC} fillOpacity={0.92} />
      <circle cx={cxL} cy={cy} r={r} fill="none" stroke={INDIGO} strokeWidth={2} />
      <circle cx={cxR} cy={cy} r={r} fill="none" stroke={ROSE} strokeWidth={2} />

      {/* Címkék */}
      <text x={122} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#312e81">
        {labelA}
      </text>
      <text x={298} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#9f1239">
        {labelB}
      </text>
      <text x={210} y={20} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        közös (LNKO)
      </text>

      {/* Prímtényezők */}
      {renderFactors(leftOnly, 128, cy, '#312e81', '#ffffff', INDIGO)}
      {renderFactors(common, 210, cy, '#4c1d95', '#ffffff', PURPLE)}
      {renderFactors(rightOnly, 292, cy, '#9f1239', '#ffffff', ROSE)}

      {/* Alsó összefoglaló sáv */}
      {hasFooter && (
        <g>
          {gcdLabel && (
            <g>
              <rect x={24} y={184} width={178} height={26} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
              <text x={113} y={201} textAnchor="middle" fontSize={12} fontWeight={700} fill="#4c1d95">
                {gcdLabel}
              </text>
            </g>
          )}
          {lcmLabel && (
            <g>
              <rect x={gcdLabel ? 218 : 110} y={184} width={178} height={26} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.4} />
              <text x={gcdLabel ? 307 : 199} y={201} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
                {lcmLabel}
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Prímhatvány-összehasonlító táblázat (LNKO = min, LKKT = max)
// ─────────────────────────────────────────────────────────────

export function GcdLcmExponentTable({
  primes,
  rows,
  gcdPowers,
  lcmPowers,
  gcdValue,
  lcmValue,
  maxWidth = 440,
}: {
  primes: string[];
  rows: { label: string; powers: string[] }[];
  gcdPowers: string[];
  lcmPowers: string[];
  gcdValue?: string;
  lcmValue?: string;
  maxWidth?: number;
}) {
  const hasValue = Boolean(gcdValue || lcmValue);
  const labelW = 94;
  const primeW = 58;
  const valW = hasValue ? 86 : 0;
  const pad = 12;
  const W = pad * 2 + labelW + primes.length * primeW + valW;

  const headH = 28;
  const rowH = 30;
  const totalRows = rows.length + 2;
  const H = 12 + headH + totalRows * rowH + 14;

  const xPrime = (j: number) => pad + labelW + j * primeW;
  const xVal = pad + labelW + primes.length * primeW;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Prímhatvány-táblázat az LNKO és LKKT meghatározásához" style={{ maxWidth }}>
      {/* Fejléc */}
      <rect x={pad} y={10} width={W - pad * 2} height={headH} rx={6} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={pad + labelW / 2} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Szám
      </text>
      {primes.map((p, j) => (
        <text key={p} x={xPrime(j) + primeW / 2} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {p}-alap
        </text>
      ))}
      {hasValue && (
        <text x={xVal + valW / 2} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
          Érték
        </text>
      )}

      {/* Bemeneti számok sorai */}
      {rows.map((r, i) => {
        const y = 10 + headH + i * rowH;
        return (
          <g key={`${r.label}-${i}`}>
            <rect x={pad} y={y} width={W - pad * 2} height={rowH} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
            <text x={pad + 10} y={y + 20} fontSize={12.5} fontWeight={700} fill={SLATE}>
              {r.label}
            </text>
            {r.powers.map((pw, j) => (
              <text key={j} x={xPrime(j) + primeW / 2} y={y + 20} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={SLATE}>
                {pw}
              </text>
            ))}
          </g>
        );
      })}

      {/* LNKO sor */}
      {(() => {
        const y = 10 + headH + rows.length * rowH + 4;
        return (
          <g>
            <rect x={pad} y={y} width={W - pad * 2} height={rowH} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
            <text x={pad + 10} y={y + 19} fontSize={11.5} fontWeight={700} fill="#4c1d95">
              LNKO (min)
            </text>
            {gcdPowers.map((pw, j) => (
              <text key={j} x={xPrime(j) + primeW / 2} y={y + 20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#4c1d95">
                {pw}
              </text>
            ))}
            {hasValue && (
              <text x={xVal + valW / 2} y={y + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill="#4c1d95">
                {gcdValue ?? ''}
              </text>
            )}
          </g>
        );
      })()}

      {/* LKKT sor */}
      {(() => {
        const y = 10 + headH + (rows.length + 1) * rowH + 8;
        return (
          <g>
            <rect x={pad} y={y} width={W - pad * 2} height={rowH} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.4} />
            <text x={pad + 10} y={y + 19} fontSize={11.5} fontWeight={700} fill="#065f46">
              LKKT (max)
            </text>
            {lcmPowers.map((pw, j) => (
              <text key={j} x={xPrime(j) + primeW / 2} y={y + 20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#065f46">
                {pw}
              </text>
            ))}
            {hasValue && (
              <text x={xVal + valW / 2} y={y + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46">
                {lcmValue ?? ''}
              </text>
            )}
          </g>
        );
      })()}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Téglalap lefedése legnagyobb egyforma négyzetekkel (LNKO)
// ─────────────────────────────────────────────────────────────

export function TilingGridFigure({
  cols,
  rows,
  tileSize,
  unit = 'cm',
  widthLabel,
  heightLabel,
  hideTileSize = false,
  maxWidth = 390,
}: {
  cols: number;
  rows: number;
  tileSize: number;
  unit?: string;
  widthLabel?: string;
  heightLabel?: string;
  hideTileSize?: boolean;
  maxWidth?: number;
}) {
  const W = 380;
  const H = 200;
  const maxGridW = 240;
  const maxGridH = 128;
  const cell = Math.min(maxGridW / cols, maxGridH / rows);
  const gridW = cols * cell;
  const gridH = rows * cell;
  const x0 = (W - gridW) / 2 + 16;
  const y0 = 32;

  const wText = widthLabel ?? `${cols * tileSize} ${unit}`;
  const hText = heightLabel ?? `${rows * tileSize} ${unit}`;
  const tileText = hideTileSize ? '? × ?' : `${tileSize} × ${tileSize}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Téglalap lefedése négyzetekkel" style={{ maxWidth }}>
      {/* Szélesség felirat felül */}
      <line x1={x0} x2={x0 + gridW} y1={y0 - 10} y2={y0 - 10} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={x0} x2={x0} y1={y0 - 14} y2={y0 - 6} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={x0 + gridW} x2={x0 + gridW} y1={y0 - 14} y2={y0 - 6} stroke={INDIGO} strokeWidth={1.6} />
      <text x={x0 + gridW / 2} y={y0 - 16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#312e81">
        {wText}
      </text>

      {/* Magasság felirat balra */}
      <line x1={x0 - 12} x2={x0 - 12} y1={y0} y2={y0 + gridH} stroke={ROSE} strokeWidth={1.6} />
      <line x1={x0 - 16} x2={x0 - 8} y1={y0} y2={y0} stroke={ROSE} strokeWidth={1.6} />
      <line x1={x0 - 16} x2={x0 - 8} y1={y0 + gridH} y2={y0 + gridH} stroke={ROSE} strokeWidth={1.6} />
      <text x={x0 - 20} y={y0 + gridH / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill="#9f1239">
        {hText}
      </text>

      {/* Rács */}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const isFirst = r === 0 && c === 0;
          return (
            <rect
              key={`${r}-${c}`}
              x={x0 + c * cell}
              y={y0 + r * cell}
              width={cell}
              height={cell}
              fill={isFirst ? LILAC : '#f8fafc'}
              stroke={isFirst ? PURPLE : '#94a3b8'}
              strokeWidth={isFirst ? 2 : 1.1}
            />
          );
        }),
      )}

      {/* Kiemelt négyzet felirata */}
      {cell >= 28 ? (
        <text x={x0 + cell / 2} y={y0 + cell / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#4c1d95">
          {tileText}
        </text>
      ) : null}

      {/* Alsó magyarázat */}
      <text x={W / 2} y={y0 + gridH + 26} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {hideTileSize
          ? 'Mekkora a legnagyobb egyforma négyzet oldalhossza?'
          : `Négyzet oldala: ${tileSize} ${unit}  ·  Összesen ${cols} · ${rows} = ${cols * rows} db négyzet`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Két időszakos esemény találkozása (LKKT)
// ─────────────────────────────────────────────────────────────

export function SimultaneousTimeline({
  stepA,
  stepB,
  meet,
  labelA,
  labelB,
  unit = 'perc',
  hideMeet = false,
  maxWidth = 430,
}: {
  stepA: number;
  stepB: number;
  meet: number;
  labelA: string;
  labelB: string;
  unit?: string;
  hideMeet?: boolean;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 164;
  const padL = 78;
  const padR = 34;
  const lineW = W - padL - padR;
  const y = 84;
  const xOf = (v: number) => padL + (v / meet) * lineW;

  const jumpsA = Math.round(meet / stepA);
  const jumpsB = Math.round(meet / stepB);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Időszakos események találkozása" style={{ maxWidth }}>
      {/* Bal oldali sorcímkék */}
      <text x={12} y={y - 24} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {labelA}
      </text>
      <text x={12} y={y + 34} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {labelB}
      </text>

      {/* Fő tengely */}
      <line x1={padL - 8} x2={padL + lineW + 14} y1={y} y2={y} stroke={SLATE} strokeWidth={2} />
      <path d={`M ${padL + lineW + 18} ${y} l -7 -4 l 0 8 z`} fill={SLATE} />

      {/* Felső ívek: A */}
      {Array.from({ length: jumpsA }, (_, i) => {
        const x1 = xOf(i * stepA);
        const x2 = xOf((i + 1) * stepA);
        const mid = (x1 + x2) / 2;
        return (
          <g key={`a-${i}`}>
            <path d={`M ${x1} ${y - 4} Q ${mid} ${y - 36} ${x2} ${y - 4}`} fill="none" stroke={INDIGO} strokeWidth={1.8} />
            <text x={mid} y={y - 26} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
              +{stepA}
            </text>
            <circle cx={x2} cy={y} r={3.5} fill={INDIGO} />
          </g>
        );
      })}

      {/* Alsó ívek: B */}
      {Array.from({ length: jumpsB }, (_, i) => {
        const x1 = xOf(i * stepB);
        const x2 = xOf((i + 1) * stepB);
        const mid = (x1 + x2) / 2;
        return (
          <g key={`b-${i}`}>
            <path d={`M ${x1} ${y + 4} Q ${mid} ${y + 36} ${x2} ${y + 4}`} fill="none" stroke={PURPLE} strokeWidth={1.8} />
            <text x={mid} y={y + 34} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
              +{stepB}
            </text>
            <circle cx={x2} cy={y} r={3.5} fill={PURPLE} />
          </g>
        );
      })}

      {/* Kezdőpont (0) */}
      <circle cx={xOf(0)} cy={y} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.5} />
      <text x={xOf(0)} y={y + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        0
      </text>

      {/* Találkozási pont */}
      <line x1={xOf(meet)} x2={xOf(meet)} y1={24} y2={H - 22} stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={xOf(meet)} cy={y} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <rect x={xOf(meet) - 34} y={6} width={68} height={22} rx={6} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.5} />
      <text x={xOf(meet)} y={21} textAnchor="middle" fontSize={12} fontWeight={700} fill="#9f1239">
        {hideMeet ? '?' : `${meet} ${unit}`}
      </text>

      <text x={W / 2 + 20} y={H - 6} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        {hideMeet ? `Mikor találkoznak újra (${unit})?` : `Újra együtt: ${meet} ${unit} múlva`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Három szám prímhatvány-táblázata és a szorzattétel csapdája
// ─────────────────────────────────────────────────────────────

export function ThreeNumberExponentChart({
  primes = ['2', '3', '5'],
  rows = [
    { label: 'A = 24', powers: ['2³', '3¹', '—'] },
    { label: 'B = 36', powers: ['2²', '3²', '—'] },
    { label: 'C = 60', powers: ['2²', '3¹', '5¹'] },
  ],
  gcdPowers = ['2²', '3¹', '—'],
  lcmPowers = ['2³', '3²', '5¹'],
  middleLostNote = 'Kimaradó „középső” tényezők: 2² · 3¹ = 12 (ezért LNKO · LKKT ≠ A · B · C)',
  gcdValue = '12',
  lcmValue = '360',
  productText = '12 · 360 = 4320 ≠ 24 · 36 · 60 = 51 840',
  maxWidth = 450,
}: {
  primes?: string[];
  rows?: { label: string; powers: string[] }[];
  gcdPowers?: string[];
  lcmPowers?: string[];
  middleLostNote?: string;
  gcdValue?: string;
  lcmValue?: string;
  productText?: string;
  maxWidth?: number;
}) {
  const labelW = 92;
  const primeW = 64;
  const valW = 86;
  const pad = 12;
  const W = Math.max(430, pad * 2 + labelW + primes.length * primeW + valW);
  const actualPrimeW = (W - pad * 2 - labelW - valW) / primes.length;

  const headH = 28;
  const rowH = 28;
  const startY = 10;
  const rowsEnd = startY + headH + rows.length * rowH;
  const gcdY = rowsEnd + 6;
  const lcmY = gcdY + rowH + 5;
  const warnY = lcmY + rowH + 10;
  const H = warnY + 46;

  const xPrime = (j: number) => pad + labelW + j * actualPrimeW;
  const xVal = pad + labelW + primes.length * actualPrimeW;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Három szám prímhatvány-táblázata és a szorzattétel csapdája" style={{ maxWidth }}>
      {/* Fejléc */}
      <rect x={pad} y={startY} width={W - pad * 2} height={headH} rx={6} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={pad + labelW / 2} y={startY + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Szám
      </text>
      {primes.map((p, j) => (
        <text key={p} x={xPrime(j) + actualPrimeW / 2} y={startY + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
          {p}-hatvány
        </text>
      ))}
      <text x={xVal + valW / 2} y={startY + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Érték
      </text>

      {/* Számok sorai */}
      {rows.map((r, i) => {
        const y = startY + headH + i * rowH;
        return (
          <g key={`${r.label}-${i}`}>
            <rect x={pad} y={y} width={W - pad * 2} height={rowH} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
            <text x={pad + 10} y={y + 19} fontSize={12} fontWeight={700} fill={SLATE}>
              {r.label}
            </text>
            {r.powers.map((pw, j) => {
              const missing = pw === '—' || pw.endsWith('⁰');
              return (
                <text
                  key={j}
                  x={xPrime(j) + actualPrimeW / 2}
                  y={y + 19}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={missing ? 600 : 700}
                  fill={missing ? ROSE : SLATE}
                >
                  {pw}
                </text>
              );
            })}
          </g>
        );
      })}

      {/* LNKO sor */}
      <g>
        <rect x={pad} y={gcdY} width={W - pad * 2} height={rowH} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
        <text x={pad + 10} y={gcdY + 18} fontSize={11.5} fontWeight={700} fill="#4c1d95">
          LNKO (min)
        </text>
        {gcdPowers.map((pw, j) => (
          <text key={j} x={xPrime(j) + actualPrimeW / 2} y={gcdY + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill="#4c1d95">
            {pw}
          </text>
        ))}
        <text x={xVal + valW / 2} y={gcdY + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill="#4c1d95">
          {gcdValue}
        </text>
      </g>

      {/* LKKT sor */}
      <g>
        <rect x={pad} y={lcmY} width={W - pad * 2} height={rowH} rx={5} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.4} />
        <text x={pad + 10} y={lcmY + 18} fontSize={11.5} fontWeight={700} fill="#065f46">
          LKKT (max)
        </text>
        {lcmPowers.map((pw, j) => (
          <text key={j} x={xPrime(j) + actualPrimeW / 2} y={lcmY + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46">
            {pw}
          </text>
        ))}
        <text x={xVal + valW / 2} y={lcmY + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46">
          {lcmValue}
        </text>
      </g>

      {/* Figyelmeztető kártya a 3 számos szorzattétel csapdájára */}
      <rect x={pad} y={warnY} width={W - pad * 2} height={38} rx={7} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
      <text x={W / 2} y={warnY + 15} textAnchor="middle" fontSize={11} fontWeight={700} fill="#9f1239">
        {middleLostNote}
      </text>
      <text x={W / 2} y={warnY + 30} textAnchor="middle" fontSize={11} fontWeight={700} fill="#881337">
        {productText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Különbség osztója / euklideszi gyorsítás (nyílmentes szakaszok)
// ─────────────────────────────────────────────────────────────

export function EuclideanDiffFigure({
  a = 56,
  b = 40,
  unitSize = 8,
  maxWidth = 440,
}: {
  a?: number;
  b?: number;
  unitSize?: number;
  maxWidth?: number;
}) {
  const W = 430;
  const H = 182;
  const padL = 78;
  const padR = 24;
  const barMaxW = W - padL - padR;

  const unitsA = Math.round(a / unitSize);
  const unitsB = Math.round(b / unitSize);
  const diff = a - b;
  const unitsDiff = Math.max(1, unitsA - unitsB);

  const manyUnits = unitsA > 16;
  const wA = barMaxW;
  // Ha sok egység van (pl. 2028 és 2022), a különbség aránytalanul keskeny lenne;
  // ilyenkor a különbség láthatósága érdekében szimbolikus (~72% vs ~28%) arányt használunk.
  const wB = manyUnits ? Math.round(barMaxW * 0.72) : (unitsB / unitsA) * barMaxW;
  const wDiff = wA - wB;
  const unitW = barMaxW / unitsA;

  const yA = 34;
  const yB = 78;
  const yDiff = 122;
  const barH = 24;

  const drawBlocks = (startX: number, y: number, count: number, fill: string, stroke: string) =>
    Array.from({ length: count }, (_, i) => (
      <rect
        key={i}
        x={startX + i * unitW}
        y={y}
        width={unitW}
        height={barH}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.3}
      />
    ));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A két szám különbségének osztója" style={{ maxWidth }}>
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Ha egy d egység mindkét számot osztja, a különbségüket is osztja!
      </text>

      {/* a szakasz (nyílmentes) */}
      <text x={padL - 10} y={yA + 16} textAnchor="end" fontSize={12.5} fontWeight={700} fill="#312e81">
        a = {a}
      </text>
      <line x1={padL} x2={padL + wA} y1={yA - 4} y2={yA - 4} stroke={INDIGO} strokeWidth={1.6} />
      {manyUnits ? (
        <g>
          <rect x={padL} y={yA} width={wA} height={barH} rx={3} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.5} />
          <text x={padL + wA / 2} y={yA + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#312e81">
            {`${unitsA} · ${unitSize} = ${a}`}
          </text>
        </g>
      ) : (
        drawBlocks(padL, yA, unitsA, SOFT_INDIGO, INDIGO)
      )}

      {/* b szakasz (nyílmentes) */}
      <text x={padL - 10} y={yB + 16} textAnchor="end" fontSize={12.5} fontWeight={700} fill="#4c1d95">
        b = {b}
      </text>
      <line x1={padL} x2={padL + wB} y1={yB - 4} y2={yB - 4} stroke={PURPLE} strokeWidth={1.6} />
      {manyUnits ? (
        <g>
          <rect x={padL} y={yB} width={wB} height={barH} rx={3} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
          <text x={padL + wB / 2} y={yB + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#4c1d95">
            {`${unitsB} · ${unitSize} = ${b}`}
          </text>
        </g>
      ) : (
        drawBlocks(padL, yB, unitsB, LILAC, PURPLE)
      )}

      {/* Határvonal b végénél */}
      <line x1={padL + wB} x2={padL + wB} y1={yA - 6} y2={yDiff + barH + 4} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* a - b különbség szakasz (nyílmentes) */}
      <text x={padL + wB - 10} y={yDiff + 16} textAnchor="end" fontSize={12} fontWeight={700} fill="#9f1239">
        a − b = {diff}
      </text>
      <line x1={padL + wB} x2={padL + wB + wDiff} y1={yDiff - 4} y2={yDiff - 4} stroke={ROSE} strokeWidth={1.6} />
      {manyUnits ? (
        <g>
          <rect x={padL + wB} y={yDiff} width={wDiff} height={barH} rx={3} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.5} />
          <text x={padL + wB + wDiff / 2} y={yDiff + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill="#9f1239">
            {`${unitsDiff} · ${unitSize} = ${diff}`}
          </text>
        </g>
      ) : (
        drawBlocks(padL + wB, yDiff, unitsDiff, SOFT_ROSE, ROSE)
      )}

      {/* Alsó összefoglaló */}
      <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        {`LNKO(${a}; ${b}) = LNKO(${b}; ${diff})  (itt d = ${unitSize} minden részt pontosan mér)`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Legkisebb négyzet kirakása téglalapokból (LKKT)
// ─────────────────────────────────────────────────────────────

export function LcmSquareBuildFigure({
  tileW = 12,
  tileH = 18,
  unit = 'cm',
  hideSide = false,
  maxWidth = 390,
}: {
  tileW?: number;
  tileH?: number;
  unit?: string;
  hideSide?: boolean;
  maxWidth?: number;
}) {
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  const lcm = (tileW * tileH) / gcd(tileW, tileH);
  const cols = Math.round(lcm / tileW);
  const rows = Math.round(lcm / tileH);

  const W = 380;
  const H = 208;
  const sidePx = 128;
  const cellW = sidePx / cols;
  const cellH = sidePx / rows;
  const x0 = (W - sidePx) / 2 + 18;
  const y0 = 32;

  const sideText = hideSide ? `? ${unit}` : `${lcm} ${unit}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Legkisebb négyzet összeállítása téglalapokból" style={{ maxWidth }}>
      {/* Felső oldalhossz */}
      <line x1={x0} x2={x0 + sidePx} y1={y0 - 10} y2={y0 - 10} stroke={EMERALD} strokeWidth={1.7} />
      <line x1={x0} x2={x0} y1={y0 - 14} y2={y0 - 6} stroke={EMERALD} strokeWidth={1.7} />
      <line x1={x0 + sidePx} x2={x0 + sidePx} y1={y0 - 14} y2={y0 - 6} stroke={EMERALD} strokeWidth={1.7} />
      <text x={x0 + sidePx / 2} y={y0 - 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">
        {`Oldal = ${sideText}`}
      </text>

      {/* Bal oldali oldalhossz */}
      <line x1={x0 - 12} x2={x0 - 12} y1={y0} y2={y0 + sidePx} stroke={EMERALD} strokeWidth={1.7} />
      <line x1={x0 - 16} x2={x0 - 8} y1={y0} y2={y0} stroke={EMERALD} strokeWidth={1.7} />
      <line x1={x0 - 16} x2={x0 - 8} y1={y0 + sidePx} y2={y0 + sidePx} stroke={EMERALD} strokeWidth={1.7} />
      <text x={x0 - 20} y={y0 + sidePx / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill="#065f46">
        {sideText}
      </text>

      {/* Téglalapokból kirakott négyzet */}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const isFirst = r === 0 && c === 0;
          return (
            <rect
              key={`${r}-${c}`}
              x={x0 + c * cellW}
              y={y0 + r * cellH}
              width={cellW}
              height={cellH}
              fill={isFirst ? SOFT_EMERALD : '#f8fafc'}
              stroke={isFirst ? EMERALD : '#94a3b8'}
              strokeWidth={isFirst ? 2 : 1.1}
            />
          );
        }),
      )}

      {/* Külső négyzet keret */}
      <rect x={x0} y={y0} width={sidePx} height={sidePx} fill="none" stroke={EMERALD} strokeWidth={2.2} />

      {/* Első téglalap mérete */}
      {cellW >= 26 && cellH >= 20 ? (
        <text x={x0 + cellW / 2} y={y0 + cellH / 2 + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#065f46">
          {`${tileW}×${tileH}`}
        </text>
      ) : null}

      {/* Alsó felirat */}
      <text x={W / 2} y={y0 + sidePx + 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#065f46">
        {hideSide
          ? `Téglalap: ${tileW} ${unit} × ${tileH} ${unit} — mekkora a legkisebb négyzet?`
          : `Négyzet oldala: LKKT(${tileW}; ${tileH}) = ${lcm} ${unit} · ${cols} · ${rows} = ${cols * rows} téglalap`}
      </text>
    </svg>
  );
}
