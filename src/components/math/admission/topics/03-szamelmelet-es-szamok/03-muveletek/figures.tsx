/** 3.3 Műveletek, műveleti sorrend, egész számok – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const EMERALD = '#059669';
const SOFT_EMERALD = '#d1fae5';

// ─────────────────────────────────────────────────────────────
// 1. Műveleti sorrend lépcsői
// ─────────────────────────────────────────────────────────────

/**
 * A műveleti sorrend lépcsői.
 * `level = '4'`: 3 lépés (Zárójel → Szorzás/osztás → Összeadás/kivonás).
 * `level = '68'`: 4 lépés (Zárójel → Hatványozás → Szorzás/osztás → Összeadás/kivonás).
 */
export function OrderStepsLadder({
  level = '68',
  maxWidth = 440,
}: {
  level?: '4' | '68';
  maxWidth?: number;
}) {
  const steps4 = [
    { num: '1.', title: 'Zárójelek', sub: 'belülről kifelé: ( )', bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
    { num: '2.', title: 'Szorzás és osztás', sub: 'balról jobbra haladva', bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { num: '3.', title: 'Összeadás és kivonás', sub: 'balról jobbra haladva', bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
  ];
  const steps68 = [
    { num: '1.', title: 'Zárójelek', sub: 'belülről kifelé: ( ) majd [ ]', bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
    { num: '2.', title: 'Hatványozás', sub: 'pl. 3² = 9, (−2)³ = −8', bg: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
    { num: '3.', title: 'Szorzás és osztás', sub: 'balról jobbra haladva', bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { num: '4.', title: 'Összeadás és kivonás', sub: 'balról jobbra haladva', bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
  ];
  const steps = level === '4' ? steps4 : steps68;
  const W = 430;
  const rowH = 42;
  const gap = 8;
  const top = 12;
  const H = top + steps.length * rowH + (steps.length - 1) * gap + 12;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Műveleti sorrend lépcsői" style={{ maxWidth }}>
      {steps.map((s, i) => {
        const y = top + i * (rowH + gap);
        const indent = i * 16;
        const w = W - 24 - indent;
        return (
          <g key={s.num}>
            <rect x={12 + indent} y={y} width={w} height={rowH} rx={9} fill={s.bg} stroke={s.stroke} strokeWidth={1.7} />
            <circle cx={34 + indent} cy={y + rowH / 2} r={13} fill={s.stroke} />
            <text x={34 + indent} y={y + rowH / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#fff">
              {s.num}
            </text>
            <text x={58 + indent} y={y + 18} fontSize={13.5} fontWeight={700} fill={s.text}>
              {s.title}
            </text>
            <text x={58 + indent} y={y + 34} fontSize={11} fontWeight={500} fill={SLATE}>
              {s.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Számpiramis (3 vagy 4 soros, '?' támogatással)
// ─────────────────────────────────────────────────────────────

/**
 * Számpiramis: felülről lefelé növekvő sorhosszúság (pl. [[csúcs], [bal, jobb], [a, b, c]]).
 * Minden cella fölött a két alatta lévő szám összege (vagy a `ruleLabel` szerinti művelet) áll.
 * A `'?'` értéket tartalmazó cellák rózsaszín kiemelést kapnak.
 */
export function NumberPyramid({
  rows,
  ruleLabel = 'Minden tégla az alatta lévő két szám összege',
  maxWidth = 420,
}: {
  rows: string[][];
  ruleLabel?: string;
  maxWidth?: number;
}) {
  const n = rows.length;
  const maxCols = rows[n - 1]?.length ?? n;
  const cw = 64;
  const ch = 34;
  const gapX = 8;
  const gapY = 8;
  const padX = 18;
  const top = 14;
  const W = Math.max(
    430,
    padX * 2 + maxCols * cw + (maxCols - 1) * gapX,
    ruleLabel ? Math.ceil(ruleLabel.length * 6.2) + 24 : 0,
  );
  const footH = ruleLabel ? 26 : 8;
  const H = top + n * ch + (n - 1) * gapY + footH + 6;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számpiramis" style={{ maxWidth }}>
      {rows.map((row, r) => {
        const rowW = row.length * cw + (row.length - 1) * gapX;
        const x0 = (W - rowW) / 2;
        const y = top + r * (ch + gapY);
        return (
          <g key={r}>
            {row.map((val, c) => {
              const x = x0 + c * (cw + gapX);
              const isUnknown = val === '?' || val === '';
              const isTop = r === 0 && !isUnknown;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width={cw}
                    height={ch}
                    rx={7}
                    fill={isUnknown ? SOFT_ROSE : isTop ? LILAC : '#ffffff'}
                    stroke={isUnknown ? ROSE : isTop ? PURPLE : '#94a3b8'}
                    strokeWidth={isUnknown ? 2 : 1.5}
                  />
                  <text
                    x={x + cw / 2}
                    y={y + 22}
                    textAnchor="middle"
                    fontSize={15}
                    fontWeight={700}
                    fill={isUnknown ? '#9f1239' : isTop ? '#4c1d95' : SLATE}
                  >
                    {val || '?'}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      {ruleLabel && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
          {ruleLabel}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Egész számok számegyenese ugrásívvel
// ─────────────────────────────────────────────────────────────

/**
 * Számegyenes egész számokkal `from`-tól `to`-ig.
 * Opcionális ugrásív `start`-ról `jump` lépéssel.
 * `hideResult = true` esetén a célpont helyén `?` látszik (kvízbiztos mód).
 */
export function IntegerNumberLine({
  from,
  to,
  start,
  jump,
  target,
  step = 1,
  hideResult = false,
  caption,
  maxWidth = 440,
}: {
  from: number;
  to: number;
  start?: number;
  jump?: number;
  target?: number;
  step?: number;
  hideResult?: boolean;
  caption?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const pad = 32;
  const span = W - 2 * pad;
  const y = 62;
  const x = (v: number) => pad + ((v - from) / (to - from)) * span;
  const ticks: number[] = [];
  for (let v = from; v <= to; v += step) {
    ticks.push(v);
  }
  const hasJump = start !== undefined && jump !== undefined;
  const endVal = target ?? (hasJump ? start! + jump! : undefined);
  const hasZero = from <= 0 && to >= 0;
  const H = caption ? 114 : 96;

  const fmt = (n: number) => (n < 0 ? `−${Math.abs(n)}` : `${n}`);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számegyenes egész számokkal" style={{ maxWidth }}>
      {/* Alapvonal és nyílhegy */}
      <line x1={pad - 16} x2={W - pad + 14} y1={y} y2={y} stroke={SLATE} strokeWidth={2} />
      <path d={`M ${W - pad + 22} ${y} l -9 -4.5 l 0 9 z`} fill={SLATE} />

      {/* Beosztások */}
      {ticks.map((v) => {
        const tx = x(v);
        const isZero = v === 0;
        return (
          <g key={v}>
            <line
              x1={tx}
              x2={tx}
              y1={y - (isZero ? 9 : 5)}
              y2={y + (isZero ? 9 : 5)}
              stroke={isZero ? PURPLE : SLATE}
              strokeWidth={isZero ? 2.2 : 1.3}
            />
            <text
              x={tx}
              y={y + 23}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={isZero ? 800 : 600}
              fill={isZero ? PURPLE : MUTED}
            >
              {fmt(v)}
            </text>
          </g>
        );
      })}

      {/* 0 kiemelés ha nincs a ticks-ben (nagyobb lépésköz) */}
      {hasZero && !ticks.includes(0) && (
        <g>
          <line x1={x(0)} x2={x(0)} y1={y - 9} y2={y + 9} stroke={PURPLE} strokeWidth={2.2} />
          <text x={x(0)} y={y + 23} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={PURPLE}>
            0
          </text>
        </g>
      )}

      {/* Ugrásív */}
      {hasJump && endVal !== undefined && (
        <g>
          {(() => {
            const x1 = x(start!);
            const x2 = x(endVal);
            const xm = (x1 + x2) / 2;
            const arcY = y - 42;
            const dir = x2 >= x1 ? 1 : -1;
            const jumpLabel = jump! >= 0 ? `+${jump}` : `−${Math.abs(jump!)}`;
            return (
              <>
                <path
                  d={`M ${x1} ${y - 6} Q ${xm} ${arcY} ${x2 - dir * 5} ${y - 8}`}
                  fill="none"
                  stroke={PURPLE}
                  strokeWidth={2.2}
                />
                <path
                  d={`M ${x2} ${y - 6} l ${-dir * 8} -7 l ${dir * 2} 7 z`}
                  fill={PURPLE}
                />
                <rect x={xm - 22} y={y - 46} width={44} height={20} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
                <text x={xm} y={y - 32} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
                  {jumpLabel}
                </text>
                <circle cx={x1} cy={y} r={5} fill={INDIGO} stroke="#fff" strokeWidth={1.5} />
                <circle cx={x2} cy={y} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
                {hideResult && (
                  <g>
                    <rect x={x2 - 12} y={y + 8} width={24} height={20} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.5} />
                    <text x={x2} y={y + 22} textAnchor="middle" fontSize={13} fontWeight={800} fill="#9f1239">
                      ?
                    </text>
                  </g>
                )}
              </>
            );
          })()}
        </g>
      )}

      {caption && (
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Előjelszabályok kártyák
// ─────────────────────────────────────────────────────────────

/**
 * Előjelszabályok vizuális áttekintése:
 * - `mode = 'paren'`: zárójel felbontása (`+(−)`, `−(+)`, `−(−)`).
 * - `mode = 'mul'`: szorzás és osztás előjelei (azonos → `+`, különböző → `−`).
 * - `mode = 'both'`: mindkét blokk egymás mellett.
 */
export function SignRulesBox({
  mode = 'both',
  maxWidth = 440,
}: {
  mode?: 'paren' | 'mul' | 'both';
  maxWidth?: number;
}) {
  if (mode === 'paren') {
    const W = 400;
    const H = 104;
    const cards = [
      { expr: '+(+a) = +a', sub: 'marad +', bg: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
      { expr: '−(−a) = +a', sub: 'két mínusz → +', bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
      { expr: '+(−a) = −a', sub: 'különböző → −', bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
      { expr: '−(+a) = −a', sub: 'különböző → −', bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
    ];
    const cw = 88;
    const gap = 8;
    const x0 = (W - (4 * cw + 3 * gap)) / 2;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Zárójel előjelszabályai" style={{ maxWidth }}>
        <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
          Zárójel előtti előjel: azonosakból +, különbözőkből − lesz
        </text>
        {cards.map((c, i) => {
          const x = x0 + i * (cw + gap);
          return (
            <g key={c.expr}>
              <rect x={x} y={28} width={cw} height={64} rx={8} fill={c.bg} stroke={c.stroke} strokeWidth={1.6} />
              <text x={x + cw / 2} y={55} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={c.text}>
                {c.expr}
              </text>
              <text x={x + cw / 2} y={78} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
                {c.sub}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (mode === 'mul') {
    const W = 400;
    const H = 114;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Szorzás és osztás előjelszabályai" style={{ maxWidth }}>
        <rect x={12} y={10} width={182} height={92} rx={10} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
        <text x={103} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
          Azonos előjelek → +
        </text>
        <text x={103} y={56} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
          (+) · (+) = (+)
        </text>
        <text x={103} y={80} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
          (−) · (−) = (+)
        </text>

        <rect x={206} y={10} width={182} height={92} rx={10} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.8} />
        <text x={297} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill="#9f1239">
          Különböző előjelek → −
        </text>
        <text x={297} y={56} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
          (+) · (−) = (−)
        </text>
        <text x={297} y={80} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
          (−) · (+) = (−)
        </text>
      </svg>
    );
  }

  // mode === 'both'
  const W = 430;
  const H = 148;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Előjelszabályok összefoglalása" style={{ maxWidth }}>
      <rect x={10} y={10} width={198} height={126} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={109} y={32} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#4c1d95">
        Azonos előjel → pozitív (+)
      </text>
      <text x={109} y={58} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (+3) · (+4) = +12
      </text>
      <text x={109} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (−3) · (−4) = +12
      </text>
      <text x={109} y={106} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (−12) : (−4) = +3
      </text>
      <text x={109} y={125} textAnchor="middle" fontSize={11} fontWeight={600} fill={PURPLE}>
        és −(−5) = +5
      </text>

      <rect x={222} y={10} width={198} height={126} rx={10} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.7} />
      <text x={321} y={32} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#9f1239">
        Különböző előjel → negatív (−)
      </text>
      <text x={321} y={58} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (+3) · (−4) = −12
      </text>
      <text x={321} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (−3) · (+4) = −12
      </text>
      <text x={321} y={106} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (−12) : (+4) = −3
      </text>
      <text x={321} y={125} textAnchor="middle" fontSize={11} fontWeight={600} fill={ROSE}>
        és +(−5) = −5
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Műveleti táblázat '?' cellákkal
// ─────────────────────────────────────────────────────────────

/**
 * Műveleti táblázat (pl. 3×3 vagy 4×4 belső rács fejlécekkel).
 * A bal felső sarokban `opSymbol` látható (`+`, `·`, `−`, `:`).
 * A `'?'` vagy üres cellák rózsaszín kiemelést kapnak.
 */
export function OperationTableGrid({
  opSymbol,
  headersTop,
  headersLeft,
  cells,
  highlightCell,
  maxWidth = 340,
}: {
  opSymbol: string;
  headersTop: string[];
  headersLeft: string[];
  cells: string[][];
  highlightCell?: [number, number];
  maxWidth?: number;
}) {
  const cols = headersTop.length + 1;
  const rows = headersLeft.length + 1;
  const cw = 54;
  const ch = 36;
  const pad = 12;
  const W = pad * 2 + cols * cw;
  const H = pad * 2 + rows * ch;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Műveleti táblázat" style={{ maxWidth }}>
      {/* Bal felső műveleti sarok */}
      <rect x={pad} y={pad} width={cw} height={ch} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={pad + cw / 2} y={pad + 24} textAnchor="middle" fontSize={17} fontWeight={800} fill="#4c1d95">
        {opSymbol}
      </text>

      {/* Felső fejléc */}
      {headersTop.map((h, c) => {
        const x = pad + (c + 1) * cw;
        const isUnknown = h === '?';
        return (
          <g key={`ht-${c}`}>
            <rect
              x={x}
              y={pad}
              width={cw}
              height={ch}
              rx={5}
              fill={isUnknown ? SOFT_ROSE : SOFT_INDIGO}
              stroke={isUnknown ? ROSE : INDIGO}
              strokeWidth={1.4}
            />
            <text x={x + cw / 2} y={pad + 23} textAnchor="middle" fontSize={14} fontWeight={700} fill={isUnknown ? '#9f1239' : '#312e81'}>
              {h}
            </text>
          </g>
        );
      })}

      {/* Sorok */}
      {headersLeft.map((hl, r) => {
        const y = pad + (r + 1) * ch;
        const isLeftUnknown = hl === '?';
        return (
          <g key={`row-${r}`}>
            <rect
              x={pad}
              y={y}
              width={cw}
              height={ch}
              rx={5}
              fill={isLeftUnknown ? SOFT_ROSE : SOFT_INDIGO}
              stroke={isLeftUnknown ? ROSE : INDIGO}
              strokeWidth={1.4}
            />
            <text x={pad + cw / 2} y={y + 23} textAnchor="middle" fontSize={14} fontWeight={700} fill={isLeftUnknown ? '#9f1239' : '#312e81'}>
              {hl}
            </text>

            {(cells[r] ?? []).map((val, c) => {
              const x = pad + (c + 1) * cw;
              const isHi = highlightCell && highlightCell[0] === r && highlightCell[1] === c;
              const isUnknown = val === '?' || val === '' || isHi;
              return (
                <g key={`cell-${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width={cw}
                    height={ch}
                    rx={5}
                    fill={isUnknown ? SOFT_ROSE : '#ffffff'}
                    stroke={isUnknown ? ROSE : '#cbd5e1'}
                    strokeWidth={isUnknown ? 1.8 : 1.2}
                  />
                  <text
                    x={x + cw / 2}
                    y={y + 23}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={isUnknown ? 800 : 600}
                    fill={isUnknown ? '#9f1239' : SLATE}
                  >
                    {val || '?'}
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

// ─────────────────────────────────────────────────────────────
// 6. Nulla és egy a műveletekben (csapdák)
// ─────────────────────────────────────────────────────────────

/**
 * Négy kártyán mutatja be a 0 és az 1 különleges szerepét a négy alapműveletben,
 * külön kiemelve a 0-val való osztás tilalmát.
 */
export function ZeroOneTrapsCard({
  maxWidth = 440,
}: {
  maxWidth?: number;
}) {
  const W = 430;
  const H = 186;
  const padX = 12;
  const gapX = 12;
  const cw = (W - 2 * padX - gapX) / 2;
  const ch = 70;
  const gapY = 10;
  const top = 28;

  const cards = [
    {
      x: padX,
      y: top,
      title: '0 az összeadásban és kivonásban',
      formula: 'a + 0 = a  és  a − 0 = a',
      sub: 'a 0 nem változtatja meg a számot',
      bg: SOFT_EMERALD,
      stroke: EMERALD,
      titleColor: '#065f46',
      formulaColor: '#065f46',
      strokeW: 1.6,
    },
    {
      x: padX + cw + gapX,
      y: top,
      title: '1 a szorzásban és osztásban',
      formula: 'a · 1 = a  és  a : 1 = a',
      sub: 'az 1-gyel való szorzás/osztás nem változtat',
      bg: LILAC,
      stroke: PURPLE,
      titleColor: '#4c1d95',
      formulaColor: '#4c1d95',
      strokeW: 1.6,
    },
    {
      x: padX,
      y: top + ch + gapY,
      title: '0 a szorzásban és osztandóként',
      formula: '0 · a = 0  és  0 : a = 0',
      sub: 'ha a ≠ 0, a szorzat és a hányados is 0',
      bg: SOFT_INDIGO,
      stroke: INDIGO,
      titleColor: '#312e81',
      formulaColor: '#312e81',
      strokeW: 1.6,
    },
    {
      x: padX + cw + gapX,
      y: top + ch + gapY,
      title: '0 az osztó helyén (csapda!)',
      formula: 'a : 0  →  TILOS!',
      sub: 'nullával osztani értelmetlen',
      bg: SOFT_ROSE,
      stroke: ROSE,
      titleColor: '#9f1239',
      formulaColor: ROSE,
      strokeW: 2.1,
    },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Műveletek a 0-val és 1-gyel" style={{ maxWidth }}>
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        A 0 és az 1 különleges szabályai a négy alapműveletben
      </text>
      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y={c.y} width={cw} height={ch} rx={9} fill={c.bg} stroke={c.stroke} strokeWidth={c.strokeW} />
          <text x={c.x + cw / 2} y={c.y + 18} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={c.titleColor}>
            {c.title}
          </text>
          <text x={c.x + cw / 2} y={c.y + 41} textAnchor="middle" fontSize={15} fontWeight={800} fill={c.formulaColor}>
            {c.formula}
          </text>
          <text x={c.x + cw / 2} y={c.y + 59} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
            {c.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Egymásba ágyazott zárójelek és törtvonal mint zárójel
// ─────────────────────────────────────────────────────────────

/**
 * Vizualizálja a { [ ( ) ] } zárójelek belülről kifelé történő kiértékelését,
 * valamint a törtvonalat mint láthatatlan zárójelpárt előjeles tört esetén is.
 */
export function NestedBracketsDiagram({
  maxWidth = 450,
}: {
  maxWidth?: number;
}) {
  const W = 440;
  const H = 226;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Egymásba ágyazott zárójelek és törtvonal" style={{ maxWidth }}>
      {/* Felső panel: { [ ( ) ] } */}
      <rect x={10} y={8} width={420} height={108} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={W / 2} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Egymásba ágyazott zárójelek: mindig belülről kifelé haladj!
      </text>

      {/* Külső kapcsos { } */}
      <rect x={24} y={35} width={392} height={54} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={38} y={69} textAnchor="middle" fontSize={22} fontWeight={800} fill="#312e81">
        {'{'}
      </text>
      <text x={67} y={67} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#312e81">
        12 −
      </text>
      <text x={402} y={69} textAnchor="middle" fontSize={22} fontWeight={800} fill="#312e81">
        {'}'}
      </text>

      {/* Középső szögletes [ ] */}
      <rect x={96} y={41} width={282} height={42} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={110} y={68} textAnchor="middle" fontSize={20} fontWeight={800} fill="#4c1d95">
        [
      </text>
      <text x={138} y={67} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#4c1d95">
        5 −
      </text>
      <text x={364} y={68} textAnchor="middle" fontSize={20} fontWeight={800} fill="#4c1d95">
        ]
      </text>

      {/* Belső kerek ( ) */}
      <rect x={164} y={47} width={176} height={30} rx={7} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={2} />
      <text x={252} y={67} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#9f1239">
        (8 − 13) = −5
      </text>

      {/* Sorrend jelölések */}
      <text x={95} y={107} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        1. kerek ( )
      </text>
      <text x={220} y={107} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        2. szögletes [ ]
      </text>
      <text x={345} y={107} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        3. kapcsos {'{ }'}
      </text>

      {/* Alsó panel: törtvonal mint zárójel */}
      <rect x={10} y={124} width={420} height={94} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={W / 2} y={142} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        A törtvonal láthatatlan zárójelként fogja össze a számlálót és a nevezőt
      </text>

      {/* Bal oldali tört */}
      <text x={42} y={184} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>
        −
      </text>
      <rect x={58} y={151} width={92} height={23} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={104} y={167} textAnchor="middle" fontSize={12} fontWeight={700} fill="#4c1d95">
        18 − (−3)²
      </text>
      <line x1={54} x2={154} y1={179} y2={179} stroke={SLATE} strokeWidth={2.4} />
      <rect x={58} y={184} width={92} height={23} rx={5} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.4} />
      <text x={104} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill="#312e81">
        1 − 4
      </text>

      {/* Egyenlőségjel */}
      <text x={174} y={184} textAnchor="middle" fontSize={16} fontWeight={800} fill={PURPLE}>
        =
      </text>

      {/* Jobb oldali kibontott zárójeles alak */}
      <rect x={192} y={154} width={226} height={50} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={305} y={175} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        −[ (18 − (−3)²) : (1 − 4) ]
      </text>
      <text x={305} y={194} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        = −[ 9 : (−3) ] = −(−3) = +3
      </text>
    </svg>
  );
}
