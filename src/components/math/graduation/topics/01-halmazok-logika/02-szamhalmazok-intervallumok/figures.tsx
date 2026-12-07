/** 1.2 Számhalmazok, intervallumok, számosság – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** Számformázás magyarul: tizedesvessző, a mínusz jel valódi mínusz. */
function fmt(v: number) {
  const r = Math.round(v * 100) / 100;
  return String(r).replace('.', ',').replace('-', '−');
}

// ─────────────────────────────────────────────────────────────
// 1. Egymásba ágyazott számhalmazok (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ + ℚ*)
// ─────────────────────────────────────────────────────────────

export function NumberSetsNested({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 250"
      role="img"
      aria-label="Egymásba ágyazott számhalmazok: természetes, egész, racionális, irracionális és valós számok"
      style={{ maxWidth }}
    >
      {/* ℝ keret */}
      <rect x={12} y={12} width={496} height={226} rx={16} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <text x={30} y={38} fontSize={17} fontWeight={800} fill={SLATE}>
        ℝ (valós számok)
      </text>

      {/* ℚ tartomány (bal oldal) */}
      <rect x={26} y={48} width={332} height={176} rx={14} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={42} y={71} fontSize={15} fontWeight={800} fill={DARK_INDIGO}>
        ℚ (racionális)
      </text>
      <text x={245} y={71} fontSize={12.5} fontWeight={600} fill={DARK_INDIGO}>
        −2/3, 0,5, 1/3, 2,75
      </text>

      {/* ℤ tartomány */}
      <rect x={42} y={84} width={250} height={126} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={56} y={107} fontSize={15} fontWeight={800} fill={DARK_PURPLE}>
        ℤ (egész)
      </text>
      <text x={182} y={107} fontSize={12.5} fontWeight={600} fill={DARK_PURPLE}>
        −5, −2, −1
      </text>

      {/* ℕ tartomány */}
      <rect x={58} y={120} width={168} height={76} rx={10} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
      <text x={72} y={145} fontSize={15} fontWeight={800} fill={PURPLE}>
        ℕ (természetes)
      </text>
      <text x={72} y={173} fontSize={14} fontWeight={700} fill={SLATE}>
        0, 1, 2, 3, 17, …
      </text>

      {/* ℚ* = ℝ \ ℚ (jobb oldali sáv) */}
      <rect x={372} y={48} width={122} height={176} rx={12} fill="#fff1f2" stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 3" />
      <text x={433} y={72} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
        ℚ* = ℝ \ ℚ
      </text>
      <text x={433} y={91} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={ROSE}>
        (irracionális)
      </text>
      <text x={433} y={124} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        √2, −√5
      </text>
      <text x={433} y={152} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        π, e
      </text>
      <text x={433} y={180} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={MUTED}>
        0,1010010001…
      </text>
      <text x={433} y={206} textAnchor="middle" fontSize={11} fill={MUTED}>
        nem szakaszos
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Intervallumtípusok számegyenesen (zárt, nyílt, félig nyílt, végtelen)
// ─────────────────────────────────────────────────────────────

export function IntervalTypesLine({ maxWidth = 520 }: { maxWidth?: number }) {
  const rows: {
    notation: string;
    ineq: string;
    leftType: 'closed' | 'open' | 'inf';
    rightType: 'closed' | 'open' | 'inf';
    color: string;
  }[] = [
    { notation: '[a; b]', ineq: 'a ≤ x ≤ b', leftType: 'closed', rightType: 'closed', color: PURPLE },
    { notation: ']a; b[', ineq: 'a < x < b', leftType: 'open', rightType: 'open', color: INDIGO },
    { notation: '[a; b[', ineq: 'a ≤ x < b', leftType: 'closed', rightType: 'open', color: PURPLE },
    { notation: ']a; b]', ineq: 'a < x ≤ b', leftType: 'open', rightType: 'closed', color: INDIGO },
    { notation: '[a; ∞[', ineq: 'x ≥ a', leftType: 'closed', rightType: 'inf', color: ROSE },
    { notation: ']−∞; b[', ineq: 'x < b', leftType: 'inf', rightType: 'open', color: ROSE },
  ];

  const rowH = 38;
  const top = 26;
  const lx1 = 195;
  const lx2 = 495;
  const ax = 280;
  const bx = 410;
  const h = top + rows.length * rowH + 14;

  return (
    <svg
      viewBox={`0 0 520 ${h}`}
      role="img"
      aria-label="Intervallumtípusok ábrázolása számegyenesen: zárt, nyílt, félig nyílt és végtelen intervallumok"
      style={{ maxWidth }}
    >
      <text x={18} y={16} fontSize={12} fontWeight={700} fill={MUTED}>
        Jelölés
      </text>
      <text x={98} y={16} fontSize={12} fontWeight={700} fill={MUTED}>
        Egyenlőtlenség
      </text>
      <text x={345} y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
        Számegyenesen (teli = benne van, üres = nincs benne)
      </text>

      {rows.map((r, i) => {
        const y = top + i * rowH + 18;
        const segX1 = r.leftType === 'inf' ? lx1 + 8 : ax;
        const segX2 = r.rightType === 'inf' ? lx2 - 10 : bx;
        return (
          <g key={i}>
            <line x1={12} y1={y + 18} x2={508} y2={y + 18} stroke={GRID} strokeWidth={1} />
            <text x={18} y={y + 4} fontSize={14} fontWeight={800} fill={r.color}>
              {r.notation}
            </text>
            <text x={98} y={y + 4} fontSize={13} fontWeight={600} fill={SLATE}>
              {r.ineq}
            </text>

            {/* Alap számegyenes */}
            <line x1={lx1} y1={y} x2={lx2} y2={y} stroke={MUTED} strokeWidth={1.3} />
            <path d={`M ${lx2} ${y} l -7 -3.5 l 0 7 z`} fill={MUTED} />

            {/* Kiemelt intervallum */}
            <line x1={segX1} y1={y} x2={segX2} y2={y} stroke={r.color} strokeWidth={4.5} strokeLinecap="round" />
            {r.leftType === 'inf' && <path d={`M ${lx1 + 2} ${y} l 10 -5 l 0 10 z`} fill={r.color} />}
            {r.rightType === 'inf' && <path d={`M ${lx2 - 2} ${y} l -10 -5 l 0 10 z`} fill={r.color} />}

            {/* Végpont karikák és feliratok */}
            {r.leftType !== 'inf' && (
              <>
                <circle
                  cx={ax}
                  cy={y}
                  r={5}
                  fill={r.leftType === 'closed' ? r.color : '#ffffff'}
                  stroke={r.color}
                  strokeWidth={2.2}
                />
                <text x={ax} y={y + 15} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
                  a
                </text>
              </>
            )}
            {r.rightType !== 'inf' && (
              <>
                <circle
                  cx={bx}
                  cy={y}
                  r={5}
                  fill={r.rightType === 'closed' ? r.color : '#ffffff'}
                  stroke={r.color}
                  strokeWidth={2.2}
                />
                <text x={bx} y={y + 15} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
                  b
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Általános számegyenes több intervallummal (metszet, unió, különbség)
// ─────────────────────────────────────────────────────────────

export interface IntervalSegment {
  from: number | '-inf';
  to: number | '+inf';
  leftClosed?: boolean;
  rightClosed?: boolean;
}

export interface IntervalTrack {
  label: string;
  segments: IntervalSegment[];
  tone?: 'purple' | 'indigo' | 'rose';
}

export function NumberLineIntervals({
  min = -4,
  max = 7,
  tracks,
  highlightTicks,
  ariaLabel = 'Intervallumok és műveleteik ábrázolása számegyenesen',
  maxWidth = 520,
}: {
  min?: number;
  max?: number;
  tracks: IntervalTrack[];
  highlightTicks?: number[];
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const xStart = 96;
  const xEnd = 496;
  const trackH = 34;
  const topPad = 20;
  const axisY = topPad + tracks.length * trackH + 14;
  const height = axisY + 32;

  const xOf = (v: number) => xStart + ((v - min) / (max - min)) * (xEnd - xStart);
  const colorOf = (tone?: 'purple' | 'indigo' | 'rose') =>
    tone === 'rose' ? ROSE : tone === 'indigo' ? INDIGO : PURPLE;

  const ticks: number[] = [];
  for (let t = Math.ceil(min); t <= Math.floor(max); t++) ticks.push(t);

  const guideValues =
    highlightTicks ??
    Array.from(
      new Set(
        tracks.flatMap((tr) =>
          tr.segments.flatMap((s) => [
            ...(typeof s.from === 'number' ? [s.from] : []),
            ...(typeof s.to === 'number' ? [s.to] : []),
          ]),
        ),
      ),
    );

  return (
    <svg viewBox={`0 0 520 ${height}`} role="img" aria-label={ariaLabel} style={{ maxWidth }}>
      {/* Függőleges szaggatott segédvonalak a végpontoknál */}
      {guideValues.map((v) => {
        const x = xOf(v);
        return (
          <line
            key={v}
            x1={x}
            y1={topPad - 6}
            x2={x}
            y2={axisY}
            stroke={GRID}
            strokeWidth={1.4}
            strokeDasharray="4 3"
          />
        );
      })}

      {/* Sávok */}
      {tracks.map((tr, idx) => {
        const y = topPad + idx * trackH + 14;
        const col = colorOf(tr.tone);
        return (
          <g key={idx}>
            <text x={12} y={y + 5} fontSize={13.5} fontWeight={800} fill={col}>
              {tr.label}
            </text>
            {tr.segments.map((seg, sIdx) => {
              const x1 = seg.from === '-inf' ? xStart - 8 : xOf(seg.from);
              const x2 = seg.to === '+inf' ? xEnd + 4 : xOf(seg.to);
              return (
                <g key={sIdx}>
                  <line x1={x1} y1={y} x2={x2} y2={y} stroke={col} strokeWidth={4.5} strokeLinecap="round" />
                  {seg.from === '-inf' && <path d={`M ${x1 - 4} ${y} l 10 -5 l 0 10 z`} fill={col} />}
                  {seg.to === '+inf' && <path d={`M ${x2 + 4} ${y} l -10 -5 l 0 10 z`} fill={col} />}
                  {typeof seg.from === 'number' && (
                    <circle
                      cx={x1}
                      cy={y}
                      r={5}
                      fill={seg.leftClosed ? col : '#ffffff'}
                      stroke={col}
                      strokeWidth={2.2}
                    />
                  )}
                  {typeof seg.to === 'number' && (
                    <circle
                      cx={x2}
                      cy={y}
                      r={5}
                      fill={seg.rightClosed ? col : '#ffffff'}
                      stroke={col}
                      strokeWidth={2.2}
                    />
                  )}
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Számegyenes tengely */}
      <line x1={xStart - 16} y1={axisY} x2={xEnd + 14} y2={axisY} stroke={SLATE} strokeWidth={1.8} />
      <path d={`M ${xEnd + 16} ${axisY} l -8 -4 l 0 8 z`} fill={SLATE} />
      {ticks.map((t) => {
        const x = xOf(t);
        const isGuide = guideValues.includes(t);
        return (
          <g key={t}>
            <line x1={x} y1={axisY - 4} x2={x} y2={axisY + 4} stroke={isGuide ? DARK_PURPLE : SLATE} strokeWidth={isGuide ? 2 : 1.3} />
            <text x={x} y={axisY + 19} textAnchor="middle" fontSize={12} fontWeight={isGuide ? 800 : 500} fill={isGuide ? DARK_PURPLE : MUTED}>
              {fmt(t)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Intervallum és komplementere (végpont-váltás szemléltetése)
// ─────────────────────────────────────────────────────────────

export function IntervalComplementLine({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <NumberLineIntervals
      min={-4}
      max={6}
      tracks={[
        {
          label: 'A = [−1; 3[',
          tone: 'purple',
          segments: [{ from: -1, to: 3, leftClosed: true, rightClosed: false }],
        },
        {
          label: 'Ā = ℝ \\ A',
          tone: 'rose',
          segments: [
            { from: '-inf', to: -1, rightClosed: false },
            { from: 3, to: '+inf', leftClosed: true },
          ],
        },
      ]}
      ariaLabel="Az A = [−1; 3[ intervallum és komplementere, ]−∞; −1[ ∪ [3; ∞[ számegyenesen"
      maxWidth={maxWidth}
    />
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Bináris döntési fa: 2³ = 8 részhalmaz
// ─────────────────────────────────────────────────────────────

export function SubsetDecisionTree({ maxWidth = 520 }: { maxWidth?: number }) {
  const leaves = ['{a,b,c}', '{a,b}', '{a,c}', '{a}', '{b,c}', '{b}', '{c}', '∅'];
  const colX = [56, 165, 285, 415];
  const leafY = [26, 56, 86, 116, 146, 176, 206, 236];

  const l2Y = [41, 101, 161, 221];
  const l1Y = [71, 191];
  const rootY = 131;

  return (
    <svg
      viewBox="0 0 520 262"
      role="img"
      aria-label="Bináris döntési fa a három elemű halmaz 8 részhalmazának előállításához"
      style={{ maxWidth }}
    >
      {/* Oszlopfejlécek */}
      <text x={colX[0]} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Kezdet
      </text>
      <text x={(colX[0] + colX[1]) / 2} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        a ∈ R?
      </text>
      <text x={(colX[1] + colX[2]) / 2} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        b ∈ R?
      </text>
      <text x={(colX[2] + colX[3]) / 2} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        c ∈ R?
      </text>
      <text x={464} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Részhalmaz (8 db)
      </text>

      {/* Gyökér -> 1. szint */}
      {l1Y.map((y, i) => (
        <g key={`e0-${i}`}>
          <line x1={colX[0]} y1={rootY} x2={colX[1]} y2={y} stroke={i === 0 ? PURPLE : MUTED} strokeWidth={1.8} />
          <text x={(colX[0] + colX[1]) / 2 - 4} y={(rootY + y) / 2 + (i === 0 ? -6 : 13)} textAnchor="middle" fontSize={11} fontWeight={700} fill={i === 0 ? PURPLE : MUTED}>
            {i === 0 ? 'igen' : 'nem'}
          </text>
        </g>
      ))}

      {/* 1. szint -> 2. szint */}
      {l2Y.map((y, i) => {
        const py = l1Y[Math.floor(i / 2)];
        const yes = i % 2 === 0;
        return (
          <g key={`e1-${i}`}>
            <line x1={colX[1]} y1={py} x2={colX[2]} y2={y} stroke={yes ? INDIGO : MUTED} strokeWidth={1.6} />
            <text x={(colX[1] + colX[2]) / 2} y={(py + y) / 2 + (yes ? -4 : 11)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={yes ? INDIGO : MUTED}>
              {yes ? 'igen' : 'nem'}
            </text>
          </g>
        );
      })}

      {/* 2. szint -> levelek */}
      {leafY.map((y, i) => {
        const py = l2Y[Math.floor(i / 2)];
        const yes = i % 2 === 0;
        return (
          <g key={`e2-${i}`}>
            <line x1={colX[2]} y1={py} x2={colX[3]} y2={y} stroke={yes ? ROSE : MUTED} strokeWidth={1.4} />
            <text x={(colX[2] + colX[3]) / 2} y={(py + y) / 2 + (yes ? -3 : 10)} textAnchor="middle" fontSize={10} fontWeight={700} fill={yes ? ROSE : MUTED}>
              {yes ? 'igen' : 'nem'}
            </text>
            <circle cx={colX[3]} cy={y} r={3.5} fill={yes ? ROSE : MUTED} />
            <rect x={426} y={y - 11} width={78} height={22} rx={6} fill={i === 7 ? '#fff1f2' : LILAC} stroke={i === 7 ? ROSE : PURPLE} strokeWidth={1.2} />
            <text x={465} y={y + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={i === 7 ? ROSE : DARK_PURPLE}>
              {leaves[i]}
            </text>
          </g>
        );
      })}

      {/* Csomópontok */}
      <circle cx={colX[0]} cy={rootY} r={6} fill={PURPLE} />
      {l1Y.map((y, i) => (
        <circle key={`n1-${i}`} cx={colX[1]} cy={y} r={5} fill={INDIGO} />
      ))}
      {l2Y.map((y, i) => (
        <circle key={`n2-${i}`} cx={colX[2]} cy={y} r={4.5} fill={ROSE} />
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Bijekció (kölcsönösen egyértelmű megfeleltetés: ℕ ↔ ℤ vagy ℕ ↔ 2ℕ)
// ─────────────────────────────────────────────────────────────

export function BijectionDiagram({
  mode = 'N-to-Z',
  maxWidth = 520,
}: {
  mode?: 'N-to-Z' | 'N-to-even';
  maxWidth?: number;
}) {
  const topVals = ['0', '1', '2', '3', '4', '5', '6', '…'];
  const botVals = mode === 'N-to-Z' ? ['0', '1', '−1', '2', '−2', '3', '−3', '…'] : ['0', '2', '4', '6', '8', '10', '12', '…'];
  const topLabel = 'ℕ:';
  const botLabel = mode === 'N-to-Z' ? 'ℤ:' : '2ℕ:';
  const subtitle =
    mode === 'N-to-Z'
      ? '0 ↦ 0,  páratlan (2k−1) ↦ k,  páros (2k) ↦ −k'
      : 'f(n) = 2n  (minden természetes számhoz pontosan egy páros tartozik)';

  const x0 = 66;
  const step = 58;

  return (
    <svg
      viewBox="0 0 520 156"
      role="img"
      aria-label={mode === 'N-to-Z' ? 'Bijekció a természetes és az egész számok között' : 'Bijekció a természetes és a páros természetes számok között'}
      style={{ maxWidth }}
    >
      <text x={260} y={20} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={MUTED}>
        {subtitle}
      </text>

      <text x={18} y={61} fontSize={16} fontWeight={800} fill={PURPLE}>
        {topLabel}
      </text>
      <text x={18} y={131} fontSize={16} fontWeight={800} fill={INDIGO}>
        {botLabel}
      </text>

      {topVals.map((val, i) => {
        const cx = x0 + i * step;
        const isDots = val === '…';
        return (
          <g key={i}>
            {!isDots ? (
              <>
                <rect x={cx - 20} y={40} width={40} height={30} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
                <text x={cx} y={60} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_PURPLE}>
                  {val}
                </text>

                {/* Kétirányú nyíl */}
                <line x1={cx} y1={74} x2={cx} y2={106} stroke={ROSE} strokeWidth={1.8} />
                <path d={`M ${cx} 72 l -4 7 l 8 0 z`} fill={ROSE} />
                <path d={`M ${cx} 108 l -4 -7 l 8 0 z`} fill={ROSE} />

                <rect x={cx - 20} y={110} width={40} height={30} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
                <text x={cx} y={130} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_INDIGO}>
                  {botVals[i]}
                </text>
              </>
            ) : (
              <>
                <text x={cx} y={60} textAnchor="middle" fontSize={20} fontWeight={700} fill={MUTED}>
                  …
                </text>
                <text x={cx} y={130} textAnchor="middle" fontSize={20} fontWeight={700} fill={MUTED}>
                  …
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Cantor-féle átlós bejárási rács ℚ⁺ megszámlálhatóságához
// ─────────────────────────────────────────────────────────────

export function CantorDiagonalGrid({ maxWidth = 500 }: { maxWidth?: number }) {
  const size = 4;
  const cellW = 74;
  const cellH = 48;
  const x0 = 86;
  const y0 = 42;

  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

  // Bejárási sorrend (1-től indexelve) csak az egyszerűsíthetetlenekre
  const orderMap = new Map<string, number>();
  let cnt = 0;
  for (let s = 2; s <= 2 * size; s++) {
    for (let r = 1; r <= size; r++) {
      const c = s - r;
      if (c >= 1 && c <= size) {
        // Cikkcakk: páros összegnél felfelé, páratlannál lefelé
        const rr = s % 2 === 0 ? s - r : r;
        const cc = s - rr;
        if (gcd(rr, cc) === 1) {
          cnt++;
          orderMap.set(`${rr}-${cc}`, cnt);
        }
      }
    }
  }

  // Cikkcakk pontok a 4x4 rács első néhány átlóján (s = 2, 3, 4, 5)
  const pathCells: [number, number][] = [
    [1, 1],
    [1, 2],
    [2, 1],
    [3, 1],
    [2, 2],
    [1, 3],
    [1, 4],
    [2, 3],
    [3, 2],
    [4, 1],
  ];

  const centerOf = (r: number, c: number) => ({
    x: x0 + (c - 0.5) * cellW,
    y: y0 + (r - 0.5) * cellH,
  });

  const polyPoints = pathCells.map(([r, c]) => {
    const p = centerOf(r, c);
    return `${p.x},${p.y}`;
  });

  return (
    <svg
      viewBox="0 0 460 278"
      role="img"
      aria-label="Cantor-féle átlós bejárás a pozitív racionális számok megszámlálhatóságához"
      style={{ maxWidth }}
    >
      <text x={234} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={MUTED}>
        Nevező (q) →   |   Számláló (p) ↓   |   Áthúzott = már szerepelt
      </text>

      {/* Oszlop- és sorfejlécek */}
      {[1, 2, 3, 4].map((k) => (
        <g key={`h-${k}`}>
          <text x={x0 + (k - 0.5) * cellW} y={36} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
            q = {k}
          </text>
          <text x={x0 - 24} y={y0 + (k - 0.5) * cellH + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
            p = {k}
          </text>
        </g>
      ))}

      {/* Cikkcakk útvonal a háttérben */}
      <polyline points={polyPoints.join(' ')} fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" opacity={0.75} />

      {/* Cellák */}
      {[1, 2, 3, 4].map((r) =>
        [1, 2, 3, 4].map((c) => {
          const dup = gcd(r, c) > 1;
          const x = x0 + (c - 1) * cellW + 8;
          const y = y0 + (r - 1) * cellH + 6;
          const ord = orderMap.get(`${r}-${c}`);
          return (
            <g key={`c-${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width={cellW - 16}
                height={cellH - 12}
                rx={8}
                fill={dup ? '#f1f5f9' : '#ffffff'}
                stroke={dup ? GRID : PURPLE}
                strokeWidth={dup ? 1.2 : 1.7}
              />
              <text
                x={x + (cellW - 16) / 2}
                y={y + 23}
                textAnchor="middle"
                fontSize={14}
                fontWeight={700}
                fill={dup ? MUTED : DARK_PURPLE}
                textDecoration={dup ? 'line-through' : undefined}
              >
                {r}/{c}
              </text>
              {ord !== undefined && (
                <g>
                  <circle cx={x + cellW - 20} cy={y + 6} r={9} fill={INDIGO} />
                  <text x={x + cellW - 20} y={y + 9.5} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#ffffff">
                    {ord}
                  </text>
                </g>
              )}
            </g>
          );
        }),
      )}

      <text x={230} y={252} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        Sorrend: 1/1, 1/2, 2/1, 3/1, 1/3, 1/4, 2/3, 3/2, 4/1, …
      </text>
      <text x={230} y={268} textAnchor="middle" fontSize={11} fill={MUTED}>
        (minden p/q sorra kerül!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Számosságok hierarchiája (véges → megszámlálható → kontinuum)
// ─────────────────────────────────────────────────────────────

export function CardinalityHierarchy({ maxWidth = 520 }: { maxWidth?: number }) {
  const tiers = [
    {
      title: 'Véges halmazok',
      badge: '|A| = n ∈ ℕ',
      desc: 'Az elemek megszámlálása véget ér.',
      examples: '∅,  {1, 2, 3},  [0; 10] ∩ ℤ',
      bg: '#f8fafc',
      border: SLATE,
      accent: SLATE,
    },
    {
      title: 'Megszámlálhatóan végtelen',
      badge: '|A| = |ℕ|',
      desc: 'Sorszámozható (bijekcióba hozható ℕ-nel).',
      examples: 'ℕ,  ℤ,  2ℕ,  ℚ  (és minden végtelen részhalmazuk)',
      bg: INDIGO_BG,
      border: INDIGO,
      accent: DARK_INDIGO,
    },
    {
      title: 'Nem megszámlálható (kontinuum)',
      badge: '|A| = |ℝ| > |ℕ|',
      desc: 'Bármely listából kimaradnak elemek (Cantor-átló).',
      examples: 'ℝ,  ]0; 1[,  [a; b] (a < b),  ℚ* = ℝ \\ ℚ',
      bg: '#fff1f2',
      border: ROSE,
      accent: ROSE,
    },
  ];

  return (
    <svg
      viewBox="0 0 520 228"
      role="img"
      aria-label="Halmazok számosságának szintjei: véges, megszámlálhatóan végtelen és nem megszámlálható halmazok"
      style={{ maxWidth }}
    >
      {tiers.map((t, i) => {
        const y = 10 + i * 72;
        return (
          <g key={i}>
            <rect x={14} y={y} width={492} height={60} rx={12} fill={t.bg} stroke={t.border} strokeWidth={1.8} />
            <text x={30} y={y + 23} fontSize={14.5} fontWeight={800} fill={t.accent}>
              {t.title}
            </text>
            <rect x={358} y={y + 8} width={136} height={22} rx={6} fill="#ffffff" stroke={t.border} strokeWidth={1.2} />
            <text x={426} y={y + 23} textAnchor="middle" fontSize={12} fontWeight={800} fill={t.accent}>
              {t.badge}
            </text>
            <text x={30} y={y + 42} fontSize={12} fill={SLATE}>
              {t.desc}
            </text>
            <text x={30} y={y + 55} fontSize={11.5} fontWeight={700} fill={MUTED}>
              Példák: {t.examples}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
