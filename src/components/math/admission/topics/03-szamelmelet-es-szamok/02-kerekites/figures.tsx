/** 3.2 Kerekítés és becslés – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';

/** Vízszintes kapcsos zárójel x1-től x2-ig; dir = 1: lefelé nyílik, dir = -1: felfelé. */
function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = 10 * dir;
  const m = (x1 + x2) / 2;
  const r = Math.min(6, (x2 - x1) / 4);
  return `M ${x1} ${y} q 0 ${h / 2} ${r} ${h / 2} L ${m - r} ${y + h / 2} q ${r} 0 ${r} ${h / 2} q 0 ${-h / 2} ${r} ${-h / 2} L ${x2 - r} ${y + h / 2} q ${r} 0 ${r} ${-h / 2}`;
}

/** Nyílhegy (x, y) csúcsponttal, dir = 1: jobbra, -1: balra. */
function arrowHead(x: number, y: number, dir: 1 | -1, color: string) {
  return <path d={`M ${x} ${y} l ${-8 * dir} -5 l 0 10 z`} fill={color} />;
}

// ─────────────────────────────────────────────────────────────
// Számegyenes-szakasz két kerek számmal: melyikhez van közelebb?
// ─────────────────────────────────────────────────────────────

/**
 * Számegyenes-szakasz `from`-tól `to`-ig (a két kerek szomszéd), `steps` egyenlő osztással, a felezőponttal
 * és a jelölt számmal. A nyíl a közelebbi végpont felé mutat (pontosan középen: jobbra, felfelé kerekítés).
 * `hideResult`: nincs nyíl, a végpontok nincsenek kiemelve (feladat-ábrának).
 */
export function RoundingLine({
  from,
  to,
  value,
  labels,
  steps = 10,
  hideResult = false,
  showMid = true,
  width = 400,
  maxWidth = 440,
}: {
  from: number;
  to: number;
  value?: number;
  labels: { left: string; right: string; mid?: string; value?: string };
  steps?: number;
  hideResult?: boolean;
  showMid?: boolean;
  width?: number;
  maxWidth?: number;
}) {
  const pad = 46;
  const W = width - 2 * pad;
  const y = 62;
  const x = (v: number) => pad + ((v - from) / (to - from)) * W;
  const xm = pad + W / 2;
  const hasValue = value !== undefined;
  const goRight = hasValue && value - from >= to - value - 1e-9;
  const resultSide: 'left' | 'right' | null = hasValue && !hideResult ? (goRight ? 'right' : 'left') : null;
  const xv = hasValue ? x(value) : 0;
  const height = 104;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Kerekítés számegyenesen" style={{ maxWidth }}>
      <line x1={pad - 16} x2={pad + W + 16} y1={y} y2={y} stroke={SLATE} strokeWidth={2} />
      {Array.from({ length: steps + 1 }, (_, i) => {
        const tx = pad + (i * W) / steps;
        const end = i === 0 || i === steps;
        return <line key={i} x1={tx} x2={tx} y1={y - (end ? 11 : 5)} y2={y + (end ? 11 : 5)} stroke={SLATE} strokeWidth={end ? 2.4 : 1.3} />;
      })}
      {showMid && (
        <g>
          <line x1={xm} x2={xm} y1={y - 20} y2={y + 14} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
          {labels.mid && (
            <text x={xm} y={y + 32} textAnchor="middle" fontSize={11.5} fill={MUTED}>
              {labels.mid}
            </text>
          )}
        </g>
      )}
      {(['left', 'right'] as const).map((side) => {
        const isRes = resultSide === side;
        const lx = side === 'left' ? pad : pad + W;
        const txt = side === 'left' ? labels.left : labels.right;
        const w = txt.length * 8.6 + 12;
        return (
          <g key={side}>
            {isRes && <rect x={lx - w / 2} y={y + 17} width={w} height={22} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />}
            <text x={lx} y={y + 33} textAnchor="middle" fontSize={14} fontWeight={700} fill={isRes ? '#4c1d95' : SLATE}>
              {txt}
            </text>
          </g>
        );
      })}
      {hasValue && (
        <g>
          {resultSide && Math.abs((goRight ? pad + W : pad) - xv) > 12 && (
            <g>
              <line x1={xv} x2={goRight ? pad + W - 7 : pad + 7} y1={y - 12} y2={y - 12} stroke={PURPLE} strokeWidth={2} />
              {arrowHead(goRight ? pad + W - 1 : pad + 1, y - 12, goRight ? 1 : -1, PURPLE)}
            </g>
          )}
          <circle cx={xv} cy={y} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
          {labels.value && (
            <text x={xv} y={y - 26} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
              {labels.value}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// A döntő jegy szabálya: 0–4 lefelé, 5–9 felfelé
// ─────────────────────────────────────────────────────────────

export function DigitRule({ note = "utána a jobbra lévő jegyek helyére 0 kerül", maxWidth = 430 }: { note?: string; maxWidth?: number }) {
  const bw = 34;
  const gap = 5;
  const x0 = 14;
  const by = 26;
  const total = x0 * 2 + 10 * bw + 9 * gap;
  const xOf = (d: number) => x0 + d * (bw + gap);
  return (
    <svg viewBox={`0 0 ${total} 112`} role="img" aria-label="A döntő jegy szabálya" style={{ maxWidth }}>
      <text x={total / 2} y={16} textAnchor="middle" fontSize={12} fill={MUTED}>
        a kerekítendő helyiérték utáni (döntő) jegy:
      </text>
      {Array.from({ length: 10 }, (_, d) => {
        const up = d >= 5;
        return (
          <g key={d}>
            <rect x={xOf(d)} y={by} width={bw} height={34} rx={5} fill={up ? LILAC : '#e0e7ff'} stroke={up ? PURPLE : INDIGO} strokeWidth={1.6} />
            <text x={xOf(d) + bw / 2} y={by + 23} textAnchor="middle" fontSize={17} fontWeight={700} fill={up ? '#4c1d95' : '#312e81'}>
              {d}
            </text>
          </g>
        );
      })}
      <path d={hBrace(xOf(0), xOf(4) + bw, by + 40, 1)} fill="none" stroke={INDIGO} strokeWidth={1.6} />
      <path d={hBrace(xOf(5), xOf(9) + bw, by + 40, 1)} fill="none" stroke={PURPLE} strokeWidth={1.6} />
      <text x={(xOf(0) + xOf(4) + bw) / 2} y={by + 68} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#312e81">
        lefelé: a jegy marad
      </text>
      <text x={(xOf(5) + xOf(9) + bw) / 2} y={by + 68} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#4c1d95">
        felfelé: a jegy +1
      </text>
      <text x={total / 2} y={by + 84} textAnchor="middle" fontSize={11} fill={MUTED}>
        {note}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Helyiérték-táblázat: a kerekítendő helyiérték és a döntő jegy
// ─────────────────────────────────────────────────────────────

/**
 * Helyiérték-táblázat egy számmal. A `digits` elemei számjegyek; a ',' tizedesvessző-oszlopot jelent.
 * `target`: a kerekítendő helyiérték oszlopa, `decide`: a döntő jegy oszlopa (indexek a digits tömbben).
 * `result`: a kerekített érték a táblázat jobb oldalán (lehet '?').
 */
export function PlaceValueRound({
  headers,
  digits,
  target,
  decide,
  result,
  maxWidth = 440,
}: {
  headers: string[];
  digits: string[];
  target: number;
  decide: number;
  result?: string;
  maxWidth?: number;
}) {
  const cw = 40;
  const commaW = 16;
  const x0 = 44;
  const xs: number[] = [];
  let x = x0;
  digits.forEach((d) => {
    xs.push(x);
    x += d === ',' ? commaW : cw;
  });
  const tableEnd = x;
  const resW = result ? result.length * 10 + 40 : 0;
  const total = Math.max(tableEnd + resW + 16, xs[target] + cw / 2 + 60);
  const hy = 26;
  const dy = 52;
  return (
    <svg viewBox={`0 0 ${total} 122`} role="img" aria-label="Helyiérték-táblázat" style={{ maxWidth }}>
      <text x={xs[target] + cw / 2} y={17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        ide kerekítünk
      </text>
      {digits.map((d, i) => {
        const isT = i === target;
        const isD = i === decide;
        if (d === ',') {
          return (
            <text key={i} x={xs[i] + commaW / 2} y={dy + 30} textAnchor="middle" fontSize={22} fontWeight={700} fill={SLATE}>
              ,
            </text>
          );
        }
        return (
          <g key={i}>
            <rect x={xs[i]} y={hy} width={cw} height={26} fill={isT ? '#ddd6fe' : '#f1f5f9'} stroke="#94a3b8" strokeWidth={1} />
            <text x={xs[i] + cw / 2} y={hy + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isT ? '#4c1d95' : MUTED}>
              {headers[i]}
            </text>
            <rect x={xs[i]} y={dy} width={cw} height={40} fill={isT ? LILAC : '#fff'} stroke="#94a3b8" strokeWidth={1} />
            <text x={xs[i] + cw / 2} y={dy + 28} textAnchor="middle" fontSize={20} fontWeight={700} fill={isD ? ROSE : isT ? '#4c1d95' : SLATE}>
              {d}
            </text>
          </g>
        );
      })}
      <rect x={xs[target]} y={hy} width={cw} height={66} fill="none" stroke={PURPLE} strokeWidth={2.4} />
      <rect x={xs[decide] + 1.5} y={dy + 1.5} width={cw - 3} height={37} fill="none" stroke={ROSE} strokeWidth={2.2} rx={3} />
      <path d={`M ${xs[decide] + cw / 2} ${dy + 44} l -5 8 l 10 0 z`} fill={ROSE} />
      <text x={xs[decide] + cw / 2} y={dy + 64} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        döntő jegy
      </text>
      {result && (
        <text x={tableEnd + 14} y={dy + 27} fontSize={17} fontWeight={700} fill={PURPLE}>
          {`→ ${result}`}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Intervallum: mely számok kerekített értéke ugyanaz?
// ─────────────────────────────────────────────────────────────

/**
 * Számegyenes `from`-tól `to`-ig `step` beosztással. A [lo; hi) szakasz kiemelve: a bal vég zárt (teli pont),
 * a jobb vég nyitott (üres karika). `dots`: ha megadjuk, ilyen lépésközzel pontok jelzik a szakasz egész (vagy
 * adott jegyű) számait. `labels`: feliratok a beosztásokon (strong: kiemelt).
 */
export function RoundingInterval({
  from,
  to,
  step,
  lo,
  hi,
  labels,
  centerLabel,
  dots,
  width = 420,
  maxWidth = 450,
}: {
  from: number;
  to: number;
  step: number;
  lo: number;
  hi: number;
  labels: { value: number; label: string; strong?: boolean }[];
  centerLabel?: string;
  dots?: number;
  width?: number;
  maxWidth?: number;
}) {
  const pad = 30;
  const W = width - 2 * pad;
  const y = 74;
  const x = (v: number) => pad + ((v - from) / (to - from)) * W;
  const n = Math.round((to - from) / step);
  const labeled = (v: number) => labels.some((l) => Math.abs(l.value - v) < step / 100);
  const dotVals: number[] = [];
  if (dots) {
    const k = Math.round((hi - lo) / dots);
    for (let i = 0; i < k; i++) dotVals.push(lo + i * dots);
  }
  return (
    <svg viewBox={`0 0 ${width} 112`} role="img" aria-label="Kerekítési intervallum" style={{ maxWidth }}>
      <line x1={pad - 14} x2={pad + W + 14} y1={y} y2={y} stroke={SLATE} strokeWidth={1.8} />
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = from + i * step;
        const big = labeled(v);
        return <line key={i} x1={x(v)} x2={x(v)} y1={y - (big ? 8 : 4)} y2={y + (big ? 8 : 4)} stroke={SLATE} strokeWidth={big ? 1.8 : 1} />;
      })}
      <rect x={x(lo)} y={y - 4} width={x(hi) - x(lo)} height={8} fill="#c4b5fd" opacity={0.85} />
      {dotVals.map((v, i) => (
        <circle key={i} cx={x(v)} cy={y - 15} r={3.2} fill={PURPLE} />
      ))}
      <circle cx={x(lo)} cy={y} r={5.5} fill={PURPLE} stroke={PURPLE} strokeWidth={2} />
      <circle cx={x(hi)} cy={y} r={5.5} fill="#fff" stroke={PURPLE} strokeWidth={2.2} />
      {centerLabel && (
        <g>
          <path d={hBrace(x(lo), x(hi), y - 24, -1)} fill="none" stroke={ROSE} strokeWidth={1.6} />
          <text x={(x(lo) + x(hi)) / 2} y={y - 42} textAnchor="middle" fontSize={13} fontWeight={700} fill="#9f1239">
            {centerLabel}
          </text>
        </g>
      )}
      {labels.map((l, i) => (
        <text key={i} x={x(l.value)} y={y + 26} textAnchor="middle" fontSize={l.strong ? 13 : 12} fontWeight={l.strong ? 700 : 400} fill={l.strong ? '#4c1d95' : MUTED}>
          {l.label}
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Becslés: pontos és kerekített számolás egymás alatt
// ─────────────────────────────────────────────────────────────

export interface EstimateRow {
  tag: string;
  expr: string;
  result: string;
  /** exact: pontos számolás (slate), est: becslés (lila) */
  tone?: 'exact' | 'est';
}

export function EstimateCompare({ rows, width = 420, maxWidth = 440 }: { rows: EstimateRow[]; width?: number; maxWidth?: number }) {
  const rh = 40;
  const gap = 22;
  const height = 10 + rows.length * rh + (rows.length - 1) * gap + 8;
  const resX = width - 110;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Becslés" style={{ maxWidth }}>
      {rows.map((r, i) => {
        const y = 10 + i * (rh + gap);
        const est = r.tone === 'est';
        const stroke = est ? PURPLE : '#94a3b8';
        return (
          <g key={i}>
            <rect x={8} y={y} width={84} height={rh} rx={8} fill={est ? LILAC : '#f1f5f9'} stroke={stroke} strokeWidth={1.4} />
            <text x={50} y={y + 25} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={est ? '#4c1d95' : SLATE}>
              {r.tag}
            </text>
            <text x={104} y={y + 26} fontSize={16} fontWeight={600} fill={SLATE}>
              {r.expr}
            </text>
            <text x={resX - 10} y={y + 26} textAnchor="end" fontSize={16} fontWeight={700} fill={MUTED}>
              =
            </text>
            <rect x={resX} y={y} width={100} height={rh} rx={8} fill="#fff" stroke={stroke} strokeWidth={1.8} />
            <text x={resX + 50} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={700} fill={est ? '#4c1d95' : SLATE}>
              {r.result}
            </text>
            {i < rows.length - 1 && (
              <text x={resX + 50} y={y + rh + gap / 2 + 7} textAnchor="middle" fontSize={19} fontWeight={700} fill={ROSE}>
                ≈
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Kapacitás: hány busz / doboz kell (az utolsó csak részben telik meg)
// ─────────────────────────────────────────────────────────────

export function CapacityBars({
  count,
  capacity,
  total,
  unit = '',
  itemLabel,
  width = 420,
  maxWidth = 440,
}: {
  count: number;
  capacity: number;
  total: number;
  unit?: string;
  itemLabel: string;
  width?: number;
  maxWidth?: number;
}) {
  const gap = 10;
  const x0 = 10;
  const bw = (width - 2 * x0 - (count - 1) * gap) / count;
  const top = 12;
  const bh = 62;
  return (
    <svg viewBox={`0 0 ${width} 106`} role="img" aria-label="Kapacitás" style={{ maxWidth }}>
      {Array.from({ length: count }, (_, i) => {
        const amount = Math.max(0, Math.min(capacity, total - i * capacity));
        const full = amount === capacity;
        const fh = (amount / capacity) * bh;
        const bx = x0 + i * (bw + gap);
        return (
          <g key={i}>
            <rect x={bx} y={top} width={bw} height={bh} rx={6} fill="#fff" stroke={full ? PURPLE : ROSE} strokeWidth={1.8} strokeDasharray={full ? undefined : '5 3'} />
            {fh > 4 && <rect x={bx + 2} y={top + bh - fh + 2} width={bw - 4} height={fh - 4} rx={4} fill={full ? '#ddd6fe' : '#ffe4e6'} />}
            <text x={bx + bw / 2} y={top + bh / 2 + 6} textAnchor="middle" fontSize={15} fontWeight={700} fill={full ? '#4c1d95' : '#9f1239'}>
              {`${amount}${unit ? ' ' + unit : ''}`}
            </text>
            <text x={bx + bw / 2} y={top + bh + 20} textAnchor="middle" fontSize={12} fill={full ? SLATE : '#9f1239'} fontWeight={full ? 400 : 700}>
              {`${i + 1}. ${itemLabel}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Számkártyák
// ─────────────────────────────────────────────────────────────

export function DigitCards({ digits, maxWidth = 300 }: { digits: string[]; maxWidth?: number }) {
  const cw = 44;
  const gap = 14;
  const total = 12 + digits.length * cw + (digits.length - 1) * gap + 12;
  return (
    <svg viewBox={`0 0 ${total} 76`} role="img" aria-label="Számkártyák" style={{ maxWidth }}>
      {digits.map((d, i) => {
        const x = 12 + i * (cw + gap);
        return (
          <g key={i}>
            <rect x={x + 2} y={12} width={cw} height={56} rx={7} fill="#e2e8f0" />
            <rect x={x} y={9} width={cw} height={56} rx={7} fill="#fff" stroke={PURPLE} strokeWidth={2} />
            <text x={x + cw / 2} y={47} textAnchor="middle" fontSize={27} fontWeight={700} fill="#4c1d95">
              {d}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
