/** 1.2 Állítások és a logika nyelve – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const SLATE = '#334155';
const TRUE_FILL = '#ecfdf5';
const TRUE_STROKE = '#10b981';
const TRUE_TEXT = '#065f46';
const FALSE_FILL = '#fff1f2';
const FALSE_STROKE = '#e11d48';
const FALSE_TEXT = '#be123c';

/** Igazságérték-címke: I (zöld), H (piros), „–” (nem állítás, szürke), „?” (ismeretlen). */
function TruthBadge({ x, y, value, r = 13 }: { x: number; y: number; value: 'I' | 'H' | '–' | '?'; r?: number }) {
  const fill = value === 'I' ? TRUE_FILL : value === 'H' ? FALSE_FILL : '#f1f5f9';
  const stroke = value === 'I' ? TRUE_STROKE : value === 'H' ? FALSE_STROKE : '#94a3b8';
  const color = value === 'I' ? TRUE_TEXT : value === 'H' ? FALSE_TEXT : '#64748b';
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.8} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill={color}>
        {value}
      </text>
    </g>
  );
}

/**
 * Mondatkártyák igazságérték-címkével.
 * `tag`: 'I' / 'H' = állítás és az igazságértéke; '–' = nem állítás (a `note` mondja meg, mi); '?' = döntsd el.
 */
export function StatementCards({
  items,
}: {
  items: { text: string; tag: 'I' | 'H' | '–' | '?'; note?: string }[];
}) {
  const W = 440;
  const H = 36;
  const G = 8;
  const height = items.length * (H + G) + 4;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label="Mondatok és igazságértékük" style={{ maxWidth: W }}>
      {items.map((it, i) => {
        const y = 4 + i * (H + G);
        const isStatement = it.tag !== '–';
        return (
          <g key={i}>
            <rect
              x={4}
              y={y}
              width={W - 8}
              height={H}
              rx={8}
              fill={isStatement ? '#faf5ff' : '#f8fafc'}
              stroke={isStatement ? '#c4b5fd' : '#cbd5e1'}
              strokeDasharray={isStatement ? undefined : '5 4'}
            />
            <text x={16} y={y + H / 2 + 4.5} fontSize={12.5} fill={SLATE}>
              {it.text}
            </text>
            {it.note && (
              <text x={W - 44} y={y + H / 2 + 4} textAnchor="end" fontSize={10.5} fontStyle="italic" fill="#64748b">
                {it.note}
              </text>
            )}
            <TruthBadge x={W - 24} y={y + H / 2} value={it.tag} />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * „És” és „vagy” mint kapcsolók: soros kapcsolás (és) – a lámpa csak akkor ég, ha mindkét kapcsoló be van kapcsolva;
 * párhuzamos kapcsolás (vagy) – elég, ha az egyik be van kapcsolva.
 */
export function AndOrSwitches() {
  const panel = (ox: number, mode: 'és' | 'vagy') => {
    const lampX = ox + 170;
    const switchA = mode === 'és' ? { x: ox + 50, y: 40 } : { x: ox + 75, y: 32 };
    const switchB = mode === 'és' ? { x: ox + 110, y: 40 } : { x: ox + 75, y: 78 };
    const sw = (x: number, y: number, label: string) => (
      <g>
        <circle cx={x - 14} cy={y} r={3} fill={SLATE} />
        <circle cx={x + 14} cy={y} r={3} fill={SLATE} />
        <line x1={x - 14} y1={y} x2={x + 11} y2={y - 13} stroke={PURPLE} strokeWidth={3} strokeLinecap="round" />
        <text x={x} y={y + 18} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
          {label}
        </text>
      </g>
    );
    return (
      <g>
        <text x={ox + 105} y={14} textAnchor="middle" fontSize={13} fontWeight={800} fill="#4c1d95">
          {mode === 'és' ? '„A és B”: soros' : '„A vagy B”: párhuzamos'}
        </text>
        {/* keret: alsó vezeték az elemmel */}
        <line x1={ox + 14} y1={40} x2={ox + 14} y2={124} stroke={SLATE} strokeWidth={2} />
        <line x1={ox + 14} y1={124} x2={ox + 92} y2={124} stroke={SLATE} strokeWidth={2} />
        <line x1={ox + 118} y1={124} x2={lampX + 26} y2={124} stroke={SLATE} strokeWidth={2} />
        <line x1={lampX + 26} y1={124} x2={lampX + 26} y2={40} stroke={SLATE} strokeWidth={2} />
        {/* elem */}
        <line x1={ox + 98} y1={112} x2={ox + 98} y2={136} stroke={SLATE} strokeWidth={3} />
        <line x1={ox + 112} y1={117} x2={ox + 112} y2={131} stroke={SLATE} strokeWidth={5} />
        <line x1={ox + 92} y1={124} x2={ox + 98} y2={124} stroke={SLATE} strokeWidth={2} />
        <line x1={ox + 112} y1={124} x2={ox + 118} y2={124} stroke={SLATE} strokeWidth={2} />
        {mode === 'és' ? (
          <>
            <line x1={ox + 14} y1={40} x2={switchA.x - 14} y2={40} stroke={SLATE} strokeWidth={2} />
            <line x1={switchA.x + 14} y1={40} x2={switchB.x - 14} y2={40} stroke={SLATE} strokeWidth={2} />
            <line x1={switchB.x + 14} y1={40} x2={lampX - 13} y2={40} stroke={SLATE} strokeWidth={2} />
            {sw(switchA.x, switchA.y, 'A')}
            {sw(switchB.x, switchB.y, 'B')}
          </>
        ) : (
          <>
            <line x1={ox + 14} y1={55} x2={ox + 14} y2={40} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 40} y1={32} x2={ox + 40} y2={78} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 14} y1={55} x2={ox + 40} y2={55} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 40} y1={32} x2={switchA.x - 14} y2={32} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 40} y1={78} x2={switchB.x - 14} y2={78} stroke={SLATE} strokeWidth={2} />
            <line x1={switchA.x + 14} y1={32} x2={ox + 120} y2={32} stroke={SLATE} strokeWidth={2} />
            <line x1={switchB.x + 14} y1={78} x2={ox + 120} y2={78} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 120} y1={32} x2={ox + 120} y2={78} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 120} y1={55} x2={ox + 140} y2={55} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 140} y1={55} x2={ox + 140} y2={40} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 140} y1={40} x2={lampX - 13} y2={40} stroke={SLATE} strokeWidth={2} />
            <line x1={ox + 14} y1={55} x2={ox + 14} y2={40} stroke={SLATE} strokeWidth={2} />
            {sw(switchA.x, switchA.y, 'A')}
            {sw(switchB.x, switchB.y, 'B')}
          </>
        )}
        {/* lámpa */}
        <line x1={lampX + 13} y1={40} x2={lampX + 26} y2={40} stroke={SLATE} strokeWidth={2} />
        <circle cx={lampX} cy={40} r={13} fill="#fef9c3" stroke="#ca8a04" strokeWidth={2} />
        <line x1={lampX - 8} y1={32} x2={lampX + 8} y2={48} stroke="#ca8a04" strokeWidth={1.6} />
        <line x1={lampX + 8} y1={32} x2={lampX - 8} y2={48} stroke="#ca8a04" strokeWidth={1.6} />
        <text x={ox + 105} y={156} textAnchor="middle" fontSize={11.5} fill={SLATE}>
          {mode === 'és' ? 'Ég, ha A is és B is be van kapcsolva.' : 'Ég, ha legalább az egyik be van kapcsolva.'}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 440 166" role="img" aria-label="Az és és a vagy kapcsolókkal" style={{ maxWidth: 440 }}>
      {panel(4, 'és')}
      <line x1={220} y1={6} x2={220} y2={160} stroke="#e2e8f0" strokeWidth={1.5} />
      {panel(228, 'vagy')}
    </svg>
  );
}

/** Igazságtáblázat: oszlopok fejléccel, a cellákban I / H (vagy „?”). */
export function TruthTable({ columns }: { columns: { head: string; values: ('I' | 'H' | '?')[] }[] }) {
  const CW = 96;
  const HH = 34;
  const RH = 32;
  const rows = columns[0]?.values.length ?? 0;
  const width = columns.length * CW + 8;
  const height = HH + rows * RH + 8;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Igazságtáblázat" style={{ maxWidth: Math.min(440, width * 1.1) }}>
      {columns.map((col, j) => {
        const x = 4 + j * CW;
        const derived = j >= 2;
        return (
          <g key={j}>
            <rect x={x} y={4} width={CW} height={HH} fill={derived ? '#ede9fe' : '#f1f5f9'} stroke="#94a3b8" />
            <text x={x + CW / 2} y={4 + HH / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill={derived ? '#4c1d95' : SLATE}>
              {col.head}
            </text>
            {col.values.map((v, i) => (
              <g key={i}>
                <rect x={x} y={4 + HH + i * RH} width={CW} height={RH} fill="#ffffff" stroke="#cbd5e1" />
                <TruthBadge x={x + CW / 2} y={4 + HH + i * RH + RH / 2} value={v} r={11} />
              </g>
            ))}
          </g>
        );
      })}
      {columns.length > 2 && (
        <line x1={4 + 2 * CW} y1={4} x2={4 + 2 * CW} y2={height - 4} stroke={PURPLE} strokeWidth={2.5} />
      )}
    </svg>
  );
}

/**
 * Halmazos szemléltetés egy panelen: A és B halmaz viszonya.
 *  - 'subset': minden A egyben B is (A a B-n belül);
 *  - 'overlap': van olyan A, amely B (közös rész, benne pötty);
 *  - 'disjoint': egyik A sem B (nincs közös rész);
 *  - 'notall': nem minden A B – van olyan A, amely nem B (pötty az A-nak a B-n kívüli részén).
 */
function SetPanel({
  ox,
  kind,
  a,
  b,
  title,
  w = 144,
}: {
  ox: number;
  kind: 'subset' | 'overlap' | 'disjoint' | 'notall';
  a: string;
  b: string;
  title: string;
  w?: number;
}) {
  const cy = 92;
  const cx = ox + w / 2;
  const lines = title.split(/(?<=,) /);
  const title1 = (
    <text x={cx} y={14} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
      {lines.map((l, i) => (
        <tspan key={i} x={cx} dy={i === 0 ? 0 : 14}>
          {l}
        </tspan>
      ))}
    </text>
  );
  if (kind === 'subset') {
    return (
      <g>
        {title1}
        <ellipse cx={cx} cy={cy + 4} rx={w / 2 - 6} ry={46} fill="#e0e7ff" stroke="#4f46e5" strokeWidth={2} />
        <ellipse cx={cx} cy={cy + 12} rx={w / 4} ry={26} fill="#ede9fe" stroke={PURPLE} strokeWidth={2} />
        <text x={cx} y={cy + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#5b21b6">
          {a}
        </text>
        <text x={cx} y={cy - 30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#3730a3">
          {b}
        </text>
      </g>
    );
  }
  const r = kind === 'disjoint' ? Math.min(36, (w - 10) / 4) : 38;
  const gap = kind === 'disjoint' ? r + 4 : 24;
  const ax = cx - gap;
  const bx = cx + gap;
  return (
    <g>
      {title1}
      <circle cx={ax} cy={cy} r={r} fill="#ede9fe" fillOpacity={0.85} stroke={PURPLE} strokeWidth={2} />
      <circle cx={bx} cy={cy} r={r} fill="#e0e7ff" fillOpacity={0.6} stroke="#4f46e5" strokeWidth={2} />
      <text x={ax - (kind === 'disjoint' ? 0 : 14)} y={cy - r - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#5b21b6">
        {a}
      </text>
      <text x={bx + (kind === 'disjoint' ? 0 : 14)} y={cy - r - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#3730a3">
        {b}
      </text>
      {kind === 'overlap' && <circle cx={cx} cy={cy} r={5} fill={FALSE_STROKE} />}
      {kind === 'notall' && <circle cx={ax - 18} cy={cy} r={5} fill={FALSE_STROKE} />}
    </g>
  );
}

/** Három panel: „minden”, „van olyan”, „egyik sem” – halmazokkal. */
export function QuantifierSets({ a = 'A', b = 'B' }: { a?: string; b?: string }) {
  return (
    <svg viewBox="0 0 448 156" role="img" aria-label="Minden, van olyan, egyik sem – halmazokkal" style={{ maxWidth: 448 }}>
      <SetPanel ox={2} kind="subset" a={a} b={b} title={`Minden ${a} ${b}`} />
      <SetPanel ox={152} kind="overlap" a={a} b={b} title={`Van olyan ${a}, ami ${b}`} />
      <SetPanel ox={302} kind="disjoint" a={a} b={b} title={`Egyik ${a} sem ${b}`} />
    </svg>
  );
}

/** Két panel: egy állítás és a tagadása halmazokkal (pl. „minden” ↔ „van olyan, amelyik nem”). */
export function NegationSets({
  left,
  right,
  a = 'A',
  b = 'B',
}: {
  left: { kind: 'subset' | 'overlap' | 'disjoint' | 'notall'; title: string };
  right: { kind: 'subset' | 'overlap' | 'disjoint' | 'notall'; title: string };
  a?: string;
  b?: string;
}) {
  return (
    <svg viewBox="0 0 440 156" role="img" aria-label="Egy állítás és a tagadása halmazokkal" style={{ maxWidth: 440 }}>
      <SetPanel ox={4} w={180} kind={left.kind} a={a} b={b} title={left.title} />
      <g>
        <line x1={196} y1={92} x2={244} y2={92} stroke={FALSE_STROKE} strokeWidth={2} />
        <polygon points="244,86 254,92 244,98" fill={FALSE_STROKE} />
        <line x1={206} y1={92} x2={196} y2={92} stroke={FALSE_STROKE} strokeWidth={2} />
        <polygon points="206,86 196,92 206,98" fill={FALSE_STROKE} />
        <text x={225} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={FALSE_TEXT}>
          tagadás
        </text>
      </g>
      <SetPanel ox={256} w={180} kind={right.kind} a={a} b={b} title={right.title} />
    </svg>
  );
}

/** Tagadás-párok kártyái: állítás ↔ tagadása. */
export function NegationPairs({ pairs }: { pairs: { statement: string; negation: string }[] }) {
  const W = 440;
  const CW = 186;
  const H = 34;
  const G = 8;
  const height = 22 + pairs.length * (H + G);
  return (
    <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label="Állítások és tagadásaik" style={{ maxWidth: W }}>
      <text x={4 + CW / 2} y={13} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#4c1d95">
        állítás
      </text>
      <text x={W - 4 - CW / 2} y={13} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={FALSE_TEXT}>
        tagadása
      </text>
      {pairs.map((p, i) => {
        const y = 20 + i * (H + G);
        return (
          <g key={i}>
            <rect x={4} y={y} width={CW} height={H} rx={8} fill="#faf5ff" stroke="#c4b5fd" />
            <text x={4 + CW / 2} y={y + H / 2 + 4.5} textAnchor="middle" fontSize={12} fill={SLATE}>
              {p.statement}
            </text>
            <line x1={4 + CW + 8} y1={y + H / 2} x2={W - 4 - CW - 8} y2={y + H / 2} stroke={FALSE_STROKE} strokeWidth={1.8} />
            <polygon
              points={`${W - 4 - CW - 8},${y + H / 2 - 5} ${W - 4 - CW},${y + H / 2} ${W - 4 - CW - 8},${y + H / 2 + 5}`}
              fill={FALSE_STROKE}
            />
            <polygon
              points={`${4 + CW + 8},${y + H / 2 - 5} ${4 + CW},${y + H / 2} ${4 + CW + 8},${y + H / 2 + 5}`}
              fill={FALSE_STROKE}
            />
            <rect x={W - 4 - CW} y={y} width={CW} height={H} rx={8} fill={FALSE_FILL} stroke="#fda4af" />
            <text x={W - 4 - CW / 2} y={y + H / 2 + 4.5} textAnchor="middle" fontSize={12} fill={SLATE}>
              {p.negation}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Számkorongok sora/rácsa. `fill`: ezek a számok kitöltve (pl. párosak), `ring`: ezek bekarikázva (pl. 3-mal oszthatók).
 * Jelmagyarázat opcionális.
 */
export function NumberChips({
  numbers,
  fill = [],
  ring = [],
  perRow = 10,
  fillLabel,
  ringLabel,
}: {
  numbers: number[];
  fill?: number[];
  ring?: number[];
  perRow?: number;
  fillLabel?: string;
  ringLabel?: string;
}) {
  const S = 40;
  const rows = Math.ceil(numbers.length / perRow);
  const width = Math.max(perRow * S + 8, 260);
  const legend = fillLabel || ringLabel ? 26 : 0;
  const height = rows * S + 8 + legend;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Számok" style={{ maxWidth: Math.min(440, width * 1.1) }}>
      {numbers.map((n, i) => {
        const x = 4 + (i % perRow) * S + S / 2;
        const y = 4 + Math.floor(i / perRow) * S + S / 2;
        const f = fill.includes(n);
        const r = ring.includes(n);
        return (
          <g key={n}>
            {r && <circle cx={x} cy={y} r={17} fill="none" stroke={FALSE_STROKE} strokeWidth={2.5} />}
            <circle cx={x} cy={y} r={13} fill={f ? '#ddd6fe' : '#ffffff'} stroke={f ? PURPLE : '#94a3b8'} strokeWidth={1.6} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={f ? 800 : 600} fill={f ? '#4c1d95' : SLATE}>
              {n}
            </text>
          </g>
        );
      })}
      {fillLabel && (
        <g>
          <circle cx={14} cy={rows * S + 22} r={7} fill="#ddd6fe" stroke={PURPLE} strokeWidth={1.5} />
          <text x={26} y={rows * S + 26} fontSize={11.5} fill={SLATE}>
            {fillLabel}
          </text>
        </g>
      )}
      {ringLabel && (
        <g>
          <circle cx={width / 2 + 10} cy={rows * S + 22} r={8} fill="none" stroke={FALSE_STROKE} strokeWidth={2} />
          <text x={width / 2 + 24} y={rows * S + 26} fontSize={11.5} fill={SLATE}>
            {ringLabel}
          </text>
        </g>
      )}
    </svg>
  );
}

type ShapeKind = 'kör' | 'háromszög' | 'négyzet';
type ShapeColor = 'piros' | 'kék' | 'zöld';
const SHAPE_COLORS: Record<ShapeColor, { fill: string; stroke: string }> = {
  piros: { fill: '#fca5a5', stroke: '#dc2626' },
  kék: { fill: '#93c5fd', stroke: '#2563eb' },
  zöld: { fill: '#86efac', stroke: '#16a34a' },
};

/** Színes alakzatok sora (körök, háromszögek, négyzetek) – a „minden / van olyan / egyik sem” gyakorlásához. */
export function ShapeSet({ shapes }: { shapes: { kind: ShapeKind; color: ShapeColor }[] }) {
  const S = 56;
  const width = shapes.length * S + 8;
  return (
    <svg viewBox={`0 0 ${width} ${S + 26}`} role="img" aria-label="Színes alakzatok" style={{ maxWidth: Math.min(440, width * 1.1) }}>
      {shapes.map((s, i) => {
        const cx = 4 + i * S + S / 2;
        const cy = 4 + S / 2;
        const c = SHAPE_COLORS[s.color];
        return (
          <g key={i}>
            {s.kind === 'kör' && <circle cx={cx} cy={cy} r={20} fill={c.fill} stroke={c.stroke} strokeWidth={2} />}
            {s.kind === 'négyzet' && <rect x={cx - 19} y={cy - 19} width={38} height={38} fill={c.fill} stroke={c.stroke} strokeWidth={2} />}
            {s.kind === 'háromszög' && (
              <polygon points={`${cx},${cy - 22} ${cx + 22},${cy + 18} ${cx - 22},${cy + 18}`} fill={c.fill} stroke={c.stroke} strokeWidth={2} />
            )}
            <text x={cx} y={S + 20} textAnchor="middle" fontSize={10.5} fill="#64748b">
              {s.color}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Számegyenes egész pontokkal; soronként egy kiemelt tartomány (pl. „legalább 3” és a tagadása, „legfeljebb 2”).
 */
export function RangeLines({
  max,
  rows,
}: {
  max: number;
  rows: { label: string; values: number[]; color?: 'purple' | 'red' }[];
}) {
  const L = 118;
  const step = Math.min(34, (440 - L - 20) / max);
  const RH = 40;
  const width = L + max * step + 20;
  const height = rows.length * RH + 10;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Számegyenesek" style={{ maxWidth: Math.min(440, width * 1.1) }}>
      {rows.map((row, i) => {
        const y = 22 + i * RH;
        const col = row.color === 'red' ? FALSE_STROKE : PURPLE;
        return (
          <g key={i}>
            <text x={L - 12} y={y + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={row.color === 'red' ? FALSE_TEXT : '#4c1d95'}>
              {row.label}
            </text>
            <line x1={L - 4} y1={y} x2={L + max * step + 12} y2={y} stroke="#94a3b8" strokeWidth={1.5} />
            <polygon points={`${L + max * step + 12},${y - 4} ${L + max * step + 18},${y} ${L + max * step + 12},${y + 4}`} fill="#94a3b8" />
            {Array.from({ length: max + 1 }, (_, n) => {
              const x = L + n * step;
              const on = row.values.includes(n);
              return (
                <g key={n}>
                  <circle cx={x} cy={y} r={on ? 6 : 3} fill={on ? col : '#cbd5e1'} />
                  <text x={x} y={y + 17} textAnchor="middle" fontSize={10.5} fill="#64748b">
                    {n}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * „Ha …, akkor …” nyíl: feltétel → következmény. `converse`: a megfordítás szaggatott, visszafelé mutató nyíllal,
 * mellette „?” (vagy a megadott jelölés).
 */
export function IfThenArrow({
  premise,
  conclusion,
  converse,
}: {
  premise: string;
  conclusion: string;
  converse?: 'I' | 'H' | '?';
}) {
  const BW = 170;
  const BH = 44;
  const W = 440;
  const height = converse ? 128 : 70;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label="Ha–akkor nyíl" style={{ maxWidth: W }}>
      <text x={4 + BW / 2} y={14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#64748b">
        ha …
      </text>
      <text x={W - 4 - BW / 2} y={14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#64748b">
        akkor …
      </text>
      <rect x={4} y={20} width={BW} height={BH} rx={10} fill="#ede9fe" stroke={PURPLE} strokeWidth={2} />
      <text x={4 + BW / 2} y={20 + BH / 2 + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#4c1d95">
        {premise}
      </text>
      <rect x={W - 4 - BW} y={20} width={BW} height={BH} rx={10} fill="#e0e7ff" stroke="#4f46e5" strokeWidth={2} />
      <text x={W - 4 - BW / 2} y={20 + BH / 2 + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#3730a3">
        {conclusion}
      </text>
      <line x1={4 + BW + 6} y1={20 + BH / 2} x2={W - 4 - BW - 12} y2={20 + BH / 2} stroke={PURPLE} strokeWidth={3} />
      <polygon
        points={`${W - 4 - BW - 14},${20 + BH / 2 - 7} ${W - 4 - BW - 2},${20 + BH / 2} ${W - 4 - BW - 14},${20 + BH / 2 + 7}`}
        fill={PURPLE}
      />
      {converse && (
        <g>
          <path
            d={`M ${W - 4 - BW / 2} ${20 + BH + 4} C ${W - 4 - BW / 2} ${height - 34}, ${4 + BW / 2} ${height - 34}, ${4 + BW / 2} ${20 + BH + 10}`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeDasharray="6 4"
          />
          <polygon
            points={`${4 + BW / 2 - 6},${20 + BH + 14} ${4 + BW / 2},${20 + BH + 3} ${4 + BW / 2 + 6},${20 + BH + 14}`}
            fill="#94a3b8"
          />
          <text x={W / 2 - 18} y={height - 4} textAnchor="end" fontSize={11} fontStyle="italic" fill="#64748b">
            megfordítás
          </text>
          <TruthBadge x={W / 2 + 4} y={height - 8} value={converse} r={10} />
        </g>
      )}
    </svg>
  );
}

/** Szereplők mondatai buborékban (pl. „ki mond igazat?” fejtörőkhöz). */
export function SpeechBubbles({ speakers }: { speakers: { name: string; text: string }[] }) {
  const W = 440;
  const H = 40;
  const G = 10;
  const height = speakers.length * (H + G) + 4;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label="Ki mit mond?" style={{ maxWidth: W }}>
      {speakers.map((s, i) => {
        const y = 4 + i * (H + G);
        return (
          <g key={i}>
            <circle cx={24} cy={y + H / 2} r={18} fill="#e0e7ff" stroke="#4f46e5" strokeWidth={1.8} />
            <text x={24} y={y + H / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#3730a3">
              {s.name[0]}
            </text>
            <text x={50} y={y + H / 2 + 4} fontSize={12} fontWeight={700} fill="#3730a3">
              {s.name}:
            </text>
            <rect x={110} y={y + 2} width={W - 116} height={H - 4} rx={12} fill="#faf5ff" stroke="#c4b5fd" />
            <polygon points={`${110},${y + H / 2 - 6} ${100},${y + H / 2} ${110},${y + H / 2 + 6}`} fill="#faf5ff" stroke="#c4b5fd" />
            <line x1={110.5} y1={y + H / 2 - 5} x2={110.5} y2={y + H / 2 + 5} stroke="#faf5ff" strokeWidth={2} />
            <text x={124} y={y + H / 2 + 4.5} fontSize={12.5} fill={SLATE}>
              {`„${s.text}”`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Részhalmaz-ábra ellenpéldával: a belső halmaz (pl. négyzetek) a külsőben (téglalapok); a külső halmaz belső részen kívüli pontja az ellenpélda a megfordításra. */
export function SubsetWithCounterexample({ inner, outer, counter }: { inner: string; outer: string; counter?: string }) {
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="Részhalmaz ellenpéldával" style={{ maxWidth: 320 }}>
      <ellipse cx={150} cy={76} rx={140} ry={68} fill="#e0e7ff" stroke="#4f46e5" strokeWidth={2} />
      <text x={150} y={26} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#3730a3">
        {outer}
      </text>
      <ellipse cx={118} cy={88} rx={64} ry={38} fill="#ede9fe" stroke={PURPLE} strokeWidth={2} />
      <text x={118} y={93} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#5b21b6">
        {inner}
      </text>
      {counter && (
        <g>
          <circle cx={228} cy={86} r={5.5} fill={FALSE_STROKE} />
          <text x={228} y={106} textAnchor="middle" fontSize={11} fontWeight={700} fill={FALSE_TEXT}>
            {counter}
          </text>
        </g>
      )}
    </svg>
  );
}
