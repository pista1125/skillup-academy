/** 2.1 Összeszámlálás, szorzási szabály – altéma-specifikus ábrák. */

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

// ─────────────────────────────────────────────────────────────
// 1. Fadiagram (2 lépcsős döntés: pl. 2 leves × 3 főétel)
// ─────────────────────────────────────────────────────────────

export function TreeDiagram({
  rootLabel = 'Start',
  level1 = ['Gulyás', 'Paradicsom'],
  level2 = ['Rántott hús', 'Tészta', 'Saláta'],
  summaryText = '2 × 3 = 6 menü',
  maxWidth = 480,
}: {
  rootLabel?: string;
  level1?: string[];
  level2?: string[];
  summaryText?: string;
  maxWidth?: number;
}) {
  const n1 = level1.length;
  const n2 = level2.length;
  const totalLeaves = n1 * n2;
  const leafGap = 32;
  const topPad = 24;
  const height = topPad * 2 + (totalLeaves - 1) * leafGap + 26;
  const xRoot = 46;
  const xL1 = 180;
  const xL2 = 340;
  const xRes = 436;

  const leafY = (i: number, j: number) => topPad + (i * n2 + j) * leafGap;
  const l1Y = (i: number) => (leafY(i, 0) + leafY(i, n2 - 1)) / 2;
  const rootY = (l1Y(0) + l1Y(n1 - 1)) / 2;

  return (
    <svg
      viewBox={`0 0 470 ${height}`}
      role="img"
      aria-label={`Fadiagram: ${summaryText}`}
      style={{ maxWidth }}
    >
      {/* Szintfeliratok */}
      <text x={xL1} y={13} textAnchor="middle" fontSize={10.5} fill={MUTED} fontWeight={600}>
        1. választás ({n1} féle)
      </text>
      <text x={xL2} y={13} textAnchor="middle" fontSize={10.5} fill={MUTED} fontWeight={600}>
        2. választás ({n2} féle)
      </text>

      {/* Ágak */}
      {level1.map((_, i) => {
        const y1 = l1Y(i);
        return (
          <g key={`b1-${i}`}>
            <line x1={xRoot + 26} y1={rootY} x2={xL1 - 44} y2={y1} stroke={PURPLE} strokeWidth={2} />
            {level2.map((__, j) => {
              const y2 = leafY(i, j);
              return (
                <line
                  key={`b2-${i}-${j}`}
                  x1={xL1 + 44}
                  y1={y1}
                  x2={xL2 - 46}
                  y2={y2}
                  stroke={INDIGO}
                  strokeWidth={1.6}
                />
              );
            })}
          </g>
        );
      })}

      {/* Gyökér csomópont */}
      <rect x={xRoot - 28} y={rootY - 13} width={56} height={26} rx={13} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={xRoot} y={rootY + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {rootLabel}
      </text>

      {/* 1. szint dobozok */}
      {level1.map((label, i) => {
        const y1 = l1Y(i);
        return (
          <g key={`n1-${i}`}>
            <rect x={xL1 - 44} y={y1 - 12} width={88} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
            <text x={xL1} y={y1 + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
              {label}
            </text>
          </g>
        );
      })}

      {/* 2. szint dobozok + sorszám */}
      {level1.map((_, i) =>
        level2.map((label, j) => {
          const y2 = leafY(i, j);
          const idx = i * n2 + j + 1;
          return (
            <g key={`n2-${i}-${j}`}>
              <rect x={xL2 - 46} y={y2 - 11} width={92} height={22} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
              <text x={xL2} y={y2 + 3.5} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DARK_INDIGO}>
                {label}
              </text>
              <circle cx={xRes} cy={y2} r={9.5} fill="#fff" stroke={GRID} strokeWidth={1.3} />
              <text x={xRes} y={y2 + 3.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
                {idx}
              </text>
            </g>
          );
        }),
      )}

      {/* Összegző felirat */}
      <text x={235} y={height - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Összesen: {summaryText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Táblázatos felsorolás (két dobókocka 6×6-os rács)
// ─────────────────────────────────────────────────────────────

export function DiceGrid({
  highlightCondition = (a: number, b: number) => a + b >= 10,
  captionLeft = 'Kiemelve: összeg ≥ 10',
  captionRight = '6 eset a 36-ból',
  maxWidth = 380,
}: {
  highlightCondition?: (a: number, b: number) => boolean;
  captionLeft?: string;
  captionRight?: string;
  maxWidth?: number;
}) {
  const cell = 38;
  const ox = 52;
  const oy = 42;
  const vals = [1, 2, 3, 4, 5, 6];
  const width = ox + 6 * cell + 20;
  const height = oy + 6 * cell + 36;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Két dobókocka 6×6 táblázata: ${captionLeft}, ${captionRight}`}
      style={{ maxWidth }}
    >
      {/* Tengelycímkék */}
      <text x={ox + 3 * cell} y={16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        2. kocka dobása
      </text>
      <text
        x={15}
        y={oy + 3 * cell}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={700}
        fill={DARK_PURPLE}
        transform={`rotate(-90 15 ${oy + 3 * cell})`}
      >
        1. kocka dobása
      </text>

      {/* Oszlop- és sorfejlécek */}
      {vals.map((v, i) => (
        <g key={`hdr-${v}`}>
          <text x={ox + i * cell + cell / 2} y={oy - 9} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
            {v}
          </text>
          <text x={ox - 12} y={oy + i * cell + cell / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
            {v}
          </text>
        </g>
      ))}

      {/* Cellák */}
      {vals.map((r, ri) =>
        vals.map((c, ci) => {
          const hit = highlightCondition(r, c);
          const x = ox + ci * cell;
          const y = oy + ri * cell;
          return (
            <g key={`c-${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width={cell}
                height={cell}
                fill={hit ? LILAC : '#ffffff'}
                stroke={hit ? PURPLE : GRID}
                strokeWidth={hit ? 1.8 : 1}
              />
              <text
                x={x + cell / 2}
                y={y + cell / 2 + 4}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={hit ? 700 : 500}
                fill={hit ? DARK_PURPLE : MUTED}
              >
                ({r};{c})
              </text>
            </g>
          );
        }),
      )}

      {/* Aláírás */}
      <text x={ox} y={height - 10} fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
        {captionLeft}
      </text>
      <text x={ox + 6 * cell} y={height - 10} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>
        {captionRight}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Szorzási szabály rekesz-diagram (számképzés)
// ─────────────────────────────────────────────────────────────

export interface SlotSpec {
  label: string;
  count: string;
  note?: string;
  restricted?: boolean;
}

export function SlotDiagram({
  slots = [
    { label: 'Százasok', count: '9', note: '0 nem lehet', restricted: true },
    { label: 'Tízesek', count: '9', note: '1 jegy foglalt' },
    { label: 'Egyesek', count: '8', note: '2 jegy foglalt' },
  ],
  resultText = '9 · 9 · 8 = 648 db',
  title = 'Háromjegyű számok különböző számjegyekkel',
  maxWidth = 460,
}: {
  slots?: SlotSpec[];
  resultText?: string;
  title?: string;
  maxWidth?: number;
}) {
  const n = slots.length;
  const bw = 96;
  const gap = 28;
  const padX = 20;
  const width = padX * 2 + n * bw + (n - 1) * gap;
  const boxY = 44;
  const boxH = 44;

  return (
    <svg
      viewBox={`0 0 ${width} 148`}
      role="img"
      aria-label={`${title}: ${resultText}`}
      style={{ maxWidth }}
    >
      <text x={width / 2} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {slots.map((s, i) => {
        const x = padX + i * (bw + gap);
        const cx = x + bw / 2;
        const fill = s.restricted ? '#fff1f2' : LILAC;
        const stroke = s.restricted ? ROSE : PURPLE;
        const textFill = s.restricted ? ROSE : DARK_PURPLE;
        return (
          <g key={`slot-${i}`}>
            <text x={cx} y={boxY - 7} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
              {s.label}
            </text>
            <rect x={x} y={boxY} width={bw} height={boxH} rx={8} fill={fill} stroke={stroke} strokeWidth={2} />
            <text x={cx} y={boxY + 28} textAnchor="middle" fontSize={18} fontWeight={800} fill={textFill}>
              {s.count}
            </text>
            {s.note && (
              <text x={cx} y={boxY + boxH + 16} textAnchor="middle" fontSize={10} fontWeight={600} fill={s.restricted ? ROSE : MUTED}>
                {s.note}
              </text>
            )}
            {i < n - 1 && (
              <text x={x + bw + gap / 2} y={boxY + 28} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
                ·
              </text>
            )}
          </g>
        );
      })}

      {/* Eredmény sáv */}
      <rect x={width / 2 - 115} y={118} width={230} height={24} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={width / 2} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Összesen: {resultText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Összeadási szabály (diszjunkt esetek vs. szorzás)
// ─────────────────────────────────────────────────────────────

export function AdditionSplit({
  leftTitle = 'A eset: busz',
  leftCount = '4 járat',
  rightTitle = 'B eset: vonat',
  rightCount = '3 járat',
  totalLabel = '4 + 3 = 7 lehetőség (VAGY)',
  maxWidth = 460,
}: {
  leftTitle?: string;
  leftCount?: string;
  rightTitle?: string;
  rightCount?: string;
  totalLabel?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 460 150"
      role="img"
      aria-label={`Összeadási szabály diszjunkt esetekre: ${totalLabel}`}
      style={{ maxWidth }}
    >
      <text x={230} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Két egymást kizáró (diszjunkt) eset: nincs közös elem!
      </text>

      {/* Bal doboz */}
      <rect x={24} y={34} width={174} height={68} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={111} y={60} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {leftTitle}
      </text>
      <text x={111} y={84} textAnchor="middle" fontSize={15} fontWeight={800} fill={PURPLE}>
        {leftCount}
      </text>

      {/* Plusz jel középen */}
      <circle cx={230} cy={68} r={16} fill="#ffffff" stroke={SLATE} strokeWidth={1.8} />
      <text x={230} y={74} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        +
      </text>

      {/* Jobb doboz */}
      <rect x={262} y={34} width={174} height={68} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={349} y={60} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        {rightTitle}
      </text>
      <text x={349} y={84} textAnchor="middle" fontSize={15} fontWeight={800} fill={INDIGO}>
        {rightCount}
      </text>

      {/* Összegzés */}
      <rect x={80} y={116} width={300} height={26} rx={13} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={230} y={133} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {totalLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Komplementer elv: „összes − rossz” sávdiagram
// ─────────────────────────────────────────────────────────────

export function ComplementBar({
  total = 216,
  bad = 125,
  totalLabel = 'Összes eset: 6³ = 216',
  goodLabel = 'Jó (legalább egy 6-os)',
  badLabel = 'Rossz (egyik sem 6-os): 5³ = 125',
  maxWidth = 470,
}: {
  total?: number;
  bad?: number;
  totalLabel?: string;
  goodLabel?: string;
  badLabel?: string;
  maxWidth?: number;
}) {
  const good = total - bad;
  const barX = 24;
  const barW = 422;
  const barY = 48;
  const barH = 44;
  const goodW = Math.max(70, Math.min(barW - 70, (good / total) * barW));
  const badW = barW - goodW;

  return (
    <svg
      viewBox="0 0 470 144"
      role="img"
      aria-label={`Komplementer összeszámlálás: ${total} − ${bad} = ${good}`}
      style={{ maxWidth }}
    >
      {/* Teljes sáv felirata */}
      <line x1={barX} y1={32} x2={barX + barW} y2={32} stroke={SLATE} strokeWidth={1.4} />
      <line x1={barX} y1={27} x2={barX} y2={37} stroke={SLATE} strokeWidth={1.4} />
      <line x1={barX + barW} y1={27} x2={barX + barW} y2={37} stroke={SLATE} strokeWidth={1.4} />
      <rect x={barX + barW / 2 - 96} y={14} width={192} height={22} rx={6} fill="#ffffff" />
      <text x={barX + barW / 2} y={29} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {totalLabel}
      </text>

      {/* Jó rész */}
      <rect x={barX} y={barY} width={goodW} height={barH} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={barX + goodW / 2} y={barY + 20} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        {goodLabel}
      </text>
      <text x={barX + goodW / 2} y={barY + 36} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
        {good} db
      </text>

      {/* Rossz rész */}
      <rect x={barX + goodW} y={barY} width={badW} height={barH} rx={6} fill="#ffe4e6" stroke={ROSE} strokeWidth={2} />
      <text x={barX + goodW + badW / 2} y={barY + 20} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        {badLabel}
      </text>
      <text x={barX + goodW + badW / 2} y={barY + 36} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {bad} db
      </text>

      {/* Képlet alul */}
      <rect x={95} y={108} width={280} height={26} rx={13} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={235} y={125} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Jó = Összes − Rossz = {total} − {bad} = {good}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Esetszétválasztás (páros számok 0-val vs 0 nélkül)
// ─────────────────────────────────────────────────────────────

export function CaseSplitParity({
  case1Title = '1. eset: 0-ra végződik',
  case1Slots = ['9', '8', '1'],
  case1Notes = ['1..9', 'maradék 8', 'csak 0'],
  case1Result = '72',
  case2Title = '2. eset: 2, 4, 6 vagy 8 a vége',
  case2Slots = ['8', '8', '4'],
  case2Notes = ['0 és utolsó tiltva', 'maradék 8', '2,4,6,8'],
  case2Result = '256',
  totalResult = '72 + 256 = 328 db',
  maxWidth = 480,
}: {
  case1Title?: string;
  case1Slots?: string[];
  case1Notes?: string[];
  case1Result?: string;
  case2Title?: string;
  case2Slots?: string[];
  case2Notes?: string[];
  case2Result?: string;
  totalResult?: string;
  maxWidth?: number;
}) {
  const renderRow = (
    y: number,
    title: string,
    slots: string[],
    notes: string[],
    res: string,
    accent: string,
    bg: string,
    dark: string,
  ) => {
    const bw = 64;
    const gap = 22;
    const x0 = 24;
    return (
      <g>
        <text x={x0} y={y - 8} fontSize={11.5} fontWeight={700} fill={dark}>
          {title}
        </text>
        {slots.map((val, i) => {
          const x = x0 + i * (bw + gap);
          const isLast = i === slots.length - 1;
          return (
            <g key={`r-${y}-${i}`}>
              <rect
                x={x}
                y={y}
                width={bw}
                height={34}
                rx={7}
                fill={isLast ? '#fff1f2' : bg}
                stroke={isLast ? ROSE : accent}
                strokeWidth={1.8}
              />
              <text x={x + bw / 2} y={y + 22} textAnchor="middle" fontSize={15} fontWeight={800} fill={isLast ? ROSE : dark}>
                {val}
              </text>
              <text x={x + bw / 2} y={y + 47} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={MUTED}>
                {notes[i] ?? ''}
              </text>
              {i < slots.length - 1 && (
                <text x={x + bw + gap / 2} y={y + 22} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
                  ·
                </text>
              )}
            </g>
          );
        })}
        <text x={x0 + slots.length * (bw + gap) - 6} y={y + 22} fontSize={14} fontWeight={800} fill={dark}>
          = {res}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 470 210"
      role="img"
      aria-label={`Esetszétválasztás páros számokra: ${totalResult}`}
      style={{ maxWidth }}
    >
      {renderRow(26, case1Title, case1Slots, case1Notes, case1Result, PURPLE, LILAC, DARK_PURPLE)}
      <line x1={24} y1={94} x2={446} y2={94} stroke={GRID} strokeWidth={1.2} strokeDasharray="4 4" />
      {renderRow(118, case2Title, case2Slots, case2Notes, case2Result, INDIGO, INDIGO_BG, DARK_INDIGO)}
      <rect x={110} y={178} width={250} height={26} rx={13} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={235} y={195} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Összesen: {totalResult}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Logikai szita 2 feltételre (Venn-diagram)
// ─────────────────────────────────────────────────────────────

export function VennSieveTwo({
  labelA = 'A (2-vel osztható)',
  labelB = 'B (3-mal osztható)',
  onlyA = '10',
  both = '5',
  onlyB = '5',
  formulaText = '|A ∪ B| = 15 + 10 − 5 = 20',
  maxWidth = 440,
}: {
  labelA?: string;
  labelB?: string;
  onlyA?: string;
  both?: string;
  onlyB?: string;
  formulaText?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 440 200"
      role="img"
      aria-label={`Logikai szita két halmazra: ${formulaText}`}
      style={{ maxWidth }}
    >
      {/* Körök */}
      <circle cx={165} cy={96} r={66} fill={LILAC} fillOpacity={0.72} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={275} cy={96} r={66} fill={INDIGO_BG} fillOpacity={0.72} stroke={INDIGO} strokeWidth={2.2} />

      {/* Címkék */}
      <text x={115} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {labelA}
      </text>
      <text x={325} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        {labelB}
      </text>

      {/* Számok a tartományokban */}
      <text x={132} y={102} textAnchor="middle" fontSize={18} fontWeight={800} fill={DARK_PURPLE}>
        {onlyA}
      </text>
      <text x={220} y={97} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>
        {both}
      </text>
      <text x={220} y={114} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        duplán számolt!
      </text>
      <text x={308} y={102} textAnchor="middle" fontSize={18} fontWeight={800} fill={DARK_INDIGO}>
        {onlyB}
      </text>

      {/* Képlet */}
      <rect x={75} y={170} width={290} height={24} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={220} y={186} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {formulaText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Logikai szita 3 feltételre (három kör, + − + váltakozás)
// ─────────────────────────────────────────────────────────────

export function VennSieveThree({
  labelA = 'A',
  labelB = 'B',
  labelC = 'C',
  footer = '|A ∪ B ∪ C| = (|A|+|B|+|C|) − (|A∩B|+|A∩C|+|B∩C|) + |A∩B∩C|',
  maxWidth = 460,
}: {
  labelA?: string;
  labelB?: string;
  labelC?: string;
  footer?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 460 232"
      role="img"
      aria-label={`Logikai szita három halmazra: ${footer}`}
      style={{ maxWidth }}
    >
      <circle cx={190} cy={88} r={58} fill={LILAC} fillOpacity={0.62} stroke={PURPLE} strokeWidth={2} />
      <circle cx={270} cy={88} r={58} fill={INDIGO_BG} fillOpacity={0.62} stroke={INDIGO} strokeWidth={2} />
      <circle cx={230} cy={142} r={58} fill="#fce7f3" fillOpacity={0.58} stroke={ROSE} strokeWidth={2} />

      {/* Halmaznevek */}
      <text x={144} y={40} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_PURPLE}>
        {labelA}
      </text>
      <text x={316} y={40} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_INDIGO}>
        {labelB}
      </text>
      <text x={230} y={190} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
        {labelC}
      </text>

      {/* Előjel-jelölések a tartományokban */}
      <text x={165} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        +
      </text>
      <text x={295} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        +
      </text>
      <text x={230} y={166} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        +
      </text>

      {/* Páros metszetek */}
      <text x={230} y={76} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        −
      </text>
      <text x={196} y={128} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        −
      </text>
      <text x={264} y={128} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        −
      </text>

      {/* Hármas metszet */}
      <circle cx={230} cy={108} r={12} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <text x={230} y={112} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        +
      </text>

      {/* Aláírás */}
      <rect x={16} y={204} width={428} height={24} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={230} y={220} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        {footer}
      </text>
    </svg>
  );
}
