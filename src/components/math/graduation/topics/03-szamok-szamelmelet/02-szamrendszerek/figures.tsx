/** 3.2 Számrendszerek – altéma-specifikus SVG ábrák. */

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

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
function toSup(n: number): string {
  return String(n)
    .split('')
    .map((ch) => (ch === '-' ? '⁻' : SUP_DIGITS[Number(ch)] ?? ch))
    .join('');
}

// ─────────────────────────────────────────────────────────────
// 1. Helyiérték-táblázat 10-es és 2-es rendszerben
// ─────────────────────────────────────────────────────────────

export function PlaceValueTable({ maxWidth = 520 }: { maxWidth?: number }) {
  const dec = [
    { pow: '10³', val: '1000', digit: '2' },
    { pow: '10²', val: '100', digit: '0' },
    { pow: '10¹', val: '10', digit: '2' },
    { pow: '10⁰', val: '1', digit: '5' },
  ];
  const bin = [
    { pow: '2⁴', val: '16', digit: '1' },
    { pow: '2³', val: '8', digit: '1' },
    { pow: '2²', val: '4', digit: '0' },
    { pow: '2¹', val: '2', digit: '1' },
    { pow: '2⁰', val: '1', digit: '0' },
  ];

  return (
    <svg
      viewBox="0 0 520 228"
      role="img"
      aria-label="Helyiérték-táblázat 10-es és 2-es számrendszerben: 2025 és 11010 kettesben"
      style={{ maxWidth }}
    >
      {/* 10-es rendszer */}
      <text x={14} y={22} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        10-es számrendszer: 2025₁₀
      </text>
      <text x={506} y={22} textAnchor="end" fontSize={12} fill={MUTED}>
        balra lépve ×10
      </text>
      {dec.map((c, i) => {
        const x = 14 + i * 123;
        return (
          <g key={`d-${i}`}>
            <rect x={x} y={32} width={115} height={24} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
            <text x={x + 57.5} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
              {c.pow} = {c.val}
            </text>
            <rect x={x} y={60} width={115} height={34} rx={5} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
            <text x={x + 57.5} y={83} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
              {c.digit}
            </text>
          </g>
        );
      })}

      {/* Elválasztó vonal */}
      <line x1={14} y1={108} x2={506} y2={108} stroke={GRID} strokeWidth={1.2} strokeDasharray="4 4" />

      {/* 2-es rendszer */}
      <text x={14} y={132} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        2-es számrendszer: 11010₂ = 26₁₀
      </text>
      <text x={506} y={132} textAnchor="end" fontSize={12} fill={MUTED}>
        balra lépve ×2
      </text>
      {bin.map((c, i) => {
        const x = 14 + i * 98;
        const active = c.digit === '1';
        return (
          <g key={`b-${i}`}>
            <rect x={x} y={142} width={92} height={24} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
            <text x={x + 46} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
              {c.pow} = {c.val}
            </text>
            <rect
              x={x}
              y={170}
              width={92}
              height={34}
              rx={5}
              fill={active ? LILAC : '#ffffff'}
              stroke={active ? PURPLE : GRID}
              strokeWidth={1.5}
            />
            <text x={x + 46} y={193} textAnchor="middle" fontSize={20} fontWeight={800} fill={active ? DARK_PURPLE : MUTED}>
              {c.digit}
            </text>
          </g>
        );
      })}
      <text x={260} y={222} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        1·16 + 1·8 + 0·4 + 1·2 + 0·1 = 26
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Átváltás más alapból 10-esbe (helyiértékek szorzása és összeadása)
// ─────────────────────────────────────────────────────────────

export function ToDecimalExpansion({
  digits = ['2', '3', '1', '4'],
  base = 5,
  maxWidth = 500,
}: {
  digits?: string[];
  base?: number;
  maxWidth?: number;
}) {
  const n = digits.length;
  const digitVal = (ch: string) => {
    const code = ch.toUpperCase().charCodeAt(0);
    return code >= 65 ? code - 55 : Number(ch);
  };
  const terms = digits.map((d, idx) => {
    const exp = n - 1 - idx;
    const place = Math.pow(base, exp);
    const val = digitVal(d);
    return { d, val, exp, place, prod: val * place };
  });
  const total = terms.reduce((acc, t) => acc + t.prod, 0);
  const bw = 98;
  const gap = 16;
  const x0 = 18;
  const width = x0 * 2 + n * bw + (n - 1) * gap;

  return (
    <svg
      viewBox={`0 0 ${width} 196`}
      role="img"
      aria-label={`Átváltás ${base}-as számrendszerből 10-esbe: ${digits.join('')} alap ${base} egyenlő ${total}`}
      style={{ maxWidth }}
    >
      <text x={width / 2} y={20} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        {digits.join('')} (alap: {base}) átváltása 10-es számrendszerbe
      </text>
      {terms.map((t, i) => {
        const x = x0 + i * (bw + gap);
        const cx = x + bw / 2;
        return (
          <g key={i}>
            {/* Számjegy doboz */}
            <rect x={x} y={34} width={bw} height={36} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
            <text x={cx} y={58} textAnchor="middle" fontSize={20} fontWeight={800} fill={DARK_PURPLE}>
              {t.d}
            </text>
            {/* Nyíl lefelé */}
            <line x1={cx} y1={70} x2={cx} y2={92} stroke={INDIGO} strokeWidth={1.5} />
            <polygon points={`${cx},95 ${cx - 4},88 ${cx + 4},88`} fill={INDIGO} />
            {/* Helyiérték szorzat */}
            <rect x={x} y={96} width={bw} height={44} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
            <text x={cx} y={114} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_INDIGO}>
              {t.val} · {base}{toSup(t.exp)}
            </text>
            <text x={cx} y={132} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
              = {t.prod}
            </text>
            {i < n - 1 && (
              <text x={x + bw + gap / 2} y={122} textAnchor="middle" fontSize={16} fontWeight={800} fill={PURPLE}>
                +
              </text>
            )}
          </g>
        );
      })}
      {/* Összeg sáv */}
      <rect x={x0} y={154} width={width - 2 * x0} height={30} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={width / 2} y={174} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_PURPLE}>
        Összeg: {terms.map((t) => t.prod).join(' + ')} = {total}₁₀
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Ismételt maradékos osztás létrája (maradékok alulról felfelé!)
// ─────────────────────────────────────────────────────────────

export function DivisionLadder({
  value = 53,
  base = 2,
  maxWidth = 440,
}: {
  value?: number;
  base?: number;
  maxWidth?: number;
}) {
  const digitChar = (r: number) => (r < 10 ? String(r) : String.fromCharCode(55 + r));
  const rows: { n: number; q: number; r: number; ch: string }[] = [];
  let cur = value;
  while (cur > 0) {
    const q = Math.floor(cur / base);
    const r = cur % base;
    rows.push({ n: cur, q, r, ch: digitChar(r) });
    cur = q;
  }
  const result = rows
    .slice()
    .reverse()
    .map((r) => r.ch)
    .join('');

  const rowH = 30;
  const topY = 38;
  const height = topY + rows.length * rowH + 46;

  return (
    <svg
      viewBox={`0 0 440 ${height}`}
      role="img"
      aria-label={`Ismételt maradékos osztás: ${value} átváltása ${base}-es számrendszerbe, eredmény ${result}`}
      style={{ maxWidth }}
    >
      <text x={220} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        {value}₁₀ átváltása {base}-es rendszerbe (maradékos osztás)
      </text>

      {rows.map((row, i) => {
        const y = topY + i * rowH;
        return (
          <g key={i}>
            <rect x={24} y={y} width={226} height={24} rx={5} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
            <text x={36} y={y + 16} fontSize={13} fontWeight={600} fill={SLATE}>
              {row.n} : {base} = {row.q}
            </text>
            <text x={238} y={y + 16} textAnchor="end" fontSize={12} fill={MUTED}>
              maradék:
            </text>
            <rect x={260} y={y} width={44} height={24} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
            <text x={282} y={y + 17} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_PURPLE}>
              {row.ch}
            </text>
          </g>
        );
      })}

      {/* Felfelé mutató olvasási nyíl */}
      <line
        x1={328}
        y1={topY + rows.length * rowH - 8}
        x2={328}
        y2={topY + 6}
        stroke={ROSE}
        strokeWidth={2.4}
      />
      <polygon points={`328,${topY} 322,${topY + 11} 334,${topY + 11}`} fill={ROSE} />
      <text x={342} y={topY + (rows.length * rowH) / 2 - 4} fontSize={12} fontWeight={700} fill={ROSE}>
        ALULRÓL
      </text>
      <text x={342} y={topY + (rows.length * rowH) / 2 + 12} fontSize={12} fontWeight={700} fill={ROSE}>
        FELFELÉ!
      </text>

      {/* Végeredmény */}
      <rect x={24} y={height - 36} width={392} height={28} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={220} y={height - 17} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_INDIGO}>
        Eredmény: {value}₁₀ = {result} (alap: {base})
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. 2-es ↔ 8-as / 16-os csoportosítás (3-as és 4-es bitcsoportok)
// ─────────────────────────────────────────────────────────────

export function BitGrouping({ maxWidth = 500 }: { maxWidth?: number }) {
  const octGroups = [
    { bits: '011', val: '3' },
    { bits: '010', val: '2' },
    { bits: '110', val: '6' },
  ];
  const hexGroups = [
    { bits: '1101', val: 'D (13)' },
    { bits: '0110', val: '6' },
  ];

  return (
    <svg
      viewBox="0 0 500 228"
      role="img"
      aria-label="Kettes szám csoportosítása nyolcasba hármasával és tizenhatosba négyesével: 11010110 kettesben = 326 nyolcasban = D6 tizenhatosban"
      style={{ maxWidth }}
    >
      <text x={250} y={20} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        Közvetlen átváltás bitcsoportokkal: 11010110₂ (= 214₁₀)
      </text>

      {/* Bal oldali blokk: 8-as (3-as csoportok) */}
      <rect x={14} y={34} width={228} height={180} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={128} y={55} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        2-es → 8-as (8 = 2³ → 3-asával)
      </text>
      <text x={128} y={71} textAnchor="middle" fontSize={11} fill={MUTED}>
        jobbról csoportosítunk, balra 0-val pótoljuk
      </text>
      {octGroups.map((g, i) => {
        const x = 28 + i * 70;
        return (
          <g key={`o-${i}`}>
            <rect x={x} y={84} width={60} height={32} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
            <text x={x + 30} y={105} textAnchor="middle" fontSize={15} fontWeight={800} fill={DARK_PURPLE}>
              {g.bits}
            </text>
            <line x1={x + 30} y1={116} x2={x + 30} y2={136} stroke={PURPLE} strokeWidth={1.5} />
            <polygon points={`${x + 30},140 ${x + 26},133 ${x + 34},133`} fill={PURPLE} />
            <rect x={x + 10} y={142} width={40} height={30} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
            <text x={x + 30} y={162} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
              {g.val}
            </text>
          </g>
        );
      })}
      <text x={128} y={198} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_PURPLE}>
        11010110₂ = 326₈
      </text>

      {/* Jobb oldali blokk: 16-os (4-es csoportok) */}
      <rect x={258} y={34} width={228} height={180} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={372} y={55} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        2-es → 16-os (16 = 2⁴ → 4-esével)
      </text>
      <text x={372} y={71} textAnchor="middle" fontSize={11} fill={MUTED}>
        10=A, 11=B, 12=C, 13=D, 14=E, 15=F
      </text>
      {hexGroups.map((g, i) => {
        const x = 282 + i * 96;
        return (
          <g key={`h-${i}`}>
            <rect x={x} y={84} width={84} height={32} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
            <text x={x + 42} y={105} textAnchor="middle" fontSize={15} fontWeight={800} fill={DARK_INDIGO}>
              {g.bits}
            </text>
            <line x1={x + 42} y1={116} x2={x + 42} y2={136} stroke={INDIGO} strokeWidth={1.5} />
            <polygon points={`${x + 42},140 ${x + 38},133 ${x + 46},133`} fill={INDIGO} />
            <rect x={x + 6} y={142} width={72} height={30} rx={6} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
            <text x={x + 42} y={162} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
              {g.val}
            </text>
          </g>
        );
      })}
      <text x={372} y={198} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_INDIGO}>
        11010110₂ = D6₁₆
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Írásbeli összeadás más alapú rendszerben (átvitel a-nál)
// ─────────────────────────────────────────────────────────────

export function BaseAddition({ maxWidth = 460 }: { maxWidth?: number }) {
  // 342₅ + 234₅ = 1131₅
  const cols = [
    { x: 96, carry: '1', a: '', b: '', sum: '1', note: '' },
    { x: 146, carry: '1', a: '3', b: '2', sum: '1', note: '3+2+1 = 6 = 1·5+1' },
    { x: 196, carry: '1', a: '4', b: '3', sum: '3', note: '4+3+1 = 8 = 1·5+3' },
    { x: 246, carry: '', a: '2', b: '4', sum: '1', note: '2+4 = 6 = 1·5+1' },
  ];

  return (
    <svg
      viewBox="0 0 460 198"
      role="img"
      aria-label="Írásbeli összeadás 5-ös számrendszerben: 342 + 234 = 1131, átvitel 5-nél"
      style={{ maxWidth }}
    >
      <text x={230} y={20} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        Írásbeli összeadás 5-ös számrendszerben (átvitel 5-nél!)
      </text>

      {/* Átvitel sor */}
      <text x={20} y={50} fontSize={11} fontWeight={700} fill={ROSE}>
        átvitel:
      </text>
      {cols.map(
        (c, i) =>
          c.carry && (
            <g key={`c-${i}`}>
              <circle cx={c.x} cy={46} r={11} fill="#ffe4e6" stroke={ROSE} strokeWidth={1.3} />
              <text x={c.x} y={50} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
                +{c.carry}
              </text>
            </g>
          ),
      )}

      {/* Első összeadandó */}
      {cols.map((c, i) => (
        <text key={`a-${i}`} x={c.x} y={84} textAnchor="middle" fontSize={22} fontWeight={700} fill={SLATE}>
          {c.a}
        </text>
      ))}
      <text x={274} y={88} fontSize={12} fontWeight={700} fill={MUTED}>
        ₅
      </text>

      {/* Második összeadandó */}
      <text x={60} y={114} textAnchor="middle" fontSize={20} fontWeight={800} fill={PURPLE}>
        +
      </text>
      {cols.map((c, i) => (
        <text key={`b-${i}`} x={c.x} y={116} textAnchor="middle" fontSize={22} fontWeight={700} fill={SLATE}>
          {c.b}
        </text>
      ))}
      <text x={274} y={120} fontSize={12} fontWeight={700} fill={MUTED}>
        ₅
      </text>

      {/* Vonal */}
      <line x1={46} y1={128} x2={284} y2={128} stroke={DARK_PURPLE} strokeWidth={2} />

      {/* Összeg */}
      {cols.map((c, i) => (
        <text key={`s-${i}`} x={c.x} y={156} textAnchor="middle" fontSize={22} fontWeight={800} fill={DARK_PURPLE}>
          {c.sum}
        </text>
      ))}
      <text x={274} y={160} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        ₅
      </text>

      {/* Magyarázó oszlop jobb oldalon */}
      <rect x={300} y={40} width={148} height={138} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={374} y={58} textAnchor="middle" fontSize={11} fontWeight={800} fill={DARK_INDIGO}>
        Oszloponként (jobbról)
      </text>
      <text x={312} y={82} fontSize={11.5} fontWeight={600} fill={SLATE}>
        1.: 2+4 = 6 = 1·5 + 1
      </text>
      <text x={312} y={104} fontSize={11.5} fontWeight={600} fill={SLATE}>
        2.: 4+3+1 = 8 = 1·5 + 3
      </text>
      <text x={312} y={126} fontSize={11.5} fontWeight={600} fill={SLATE}>
        3.: 3+2+1 = 6 = 1·5 + 1
      </text>
      <text x={312} y={148} fontSize={11.5} fontWeight={600} fill={DARK_PURPLE}>
        4.: átvitel = 1
      </text>
      <text x={374} y={169} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Ell.: 97 + 69 = 166
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Írásbeli kivonás és szorzás más alapú rendszerben
// ─────────────────────────────────────────────────────────────

export function BaseSubMul({ maxWidth = 510 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 510 210"
      role="img"
      aria-label="Írásbeli kivonás és szorzás 5-ös számrendszerben: 412 mínusz 134 egyenlő 223, és 23 szorozva 4 egyenlő 202"
      style={{ maxWidth }}
    >
      {/* Bal panel: Kivonás 412₅ − 134₅ = 223₅ */}
      <rect x={10} y={12} width={240} height={186} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={130} y={34} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Kivonás 5-ösben (kölcsön = 5!)
      </text>
      {/* Kölcsönzés jelölése */}
      <text x={96} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        3
      </text>
      <text x={132} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        0+5
      </text>
      <text x={168} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        2+5
      </text>
      {/* Számok */}
      <text x={96} y={82} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        4
      </text>
      <text x={132} y={82} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        1
      </text>
      <text x={168} y={82} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        2
      </text>
      <text x={188} y={86} fontSize={11} fill={MUTED}>
        ₅
      </text>

      <text x={66} y={108} textAnchor="middle" fontSize={20} fontWeight={800} fill={PURPLE}>
        −
      </text>
      <text x={96} y={110} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        1
      </text>
      <text x={132} y={110} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        3
      </text>
      <text x={168} y={110} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        4
      </text>
      <text x={188} y={114} fontSize={11} fill={MUTED}>
        ₅
      </text>

      <line x1={54} y1={120} x2={198} y2={120} stroke={DARK_PURPLE} strokeWidth={1.8} />
      <text x={96} y={145} textAnchor="middle" fontSize={20} fontWeight={800} fill={DARK_PURPLE}>
        2
      </text>
      <text x={132} y={145} textAnchor="middle" fontSize={20} fontWeight={800} fill={DARK_PURPLE}>
        2
      </text>
      <text x={168} y={145} textAnchor="middle" fontSize={20} fontWeight={800} fill={DARK_PURPLE}>
        3
      </text>
      <text x={188} y={149} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        ₅
      </text>
      <text x={130} y={172} textAnchor="middle" fontSize={11} fill={MUTED}>
        7−4=3, 5−3=2, 3−1=2
      </text>
      <text x={130} y={187} textAnchor="middle" fontSize={11} fill={MUTED}>
        (10-esben: 107 − 44 = 63)
      </text>

      {/* Jobb panel: Szorzás 23₅ · 4₅ = 202₅ */}
      <rect x={260} y={12} width={240} height={186} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={380} y={34} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Szorzás 5-ösben (átvitel 5-nél!)
      </text>

      <rect x={294} y={48} width={172} height={32} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={380} y={69} textAnchor="middle" fontSize={16} fontWeight={800} fill={DARK_INDIGO}>
        23₅ · 4₅ = ?
      </text>

      <text x={278} y={104} fontSize={12} fontWeight={600} fill={SLATE}>
        1. lépés: 3 · 4 = 12 = 2·5 + 2
      </text>
      <text x={294} y={120} fontSize={11} fill={ROSE} fontWeight={700}>
        leírjuk: 2, átvitel: 2
      </text>
      <text x={278} y={142} fontSize={12} fontWeight={600} fill={SLATE}>
        2. lépés: 2 · 4 + 2 = 10 = 2·5 + 0
      </text>
      <text x={294} y={158} fontSize={11} fill={DARK_INDIGO} fontWeight={700}>
        leírjuk: 20 → eredmény: 202₅
      </text>
      <text x={380} y={184} textAnchor="middle" fontSize={11} fill={MUTED}>
        (10-esben: 13 · 4 = 52 = 2·25 + 2)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Oszthatósági szabályok a-as számrendszerben
// ─────────────────────────────────────────────────────────────

export function DivisibilityMap({ maxWidth = 520 }: { maxWidth?: number }) {
  const cards = [
    {
      x: 10,
      title: 'Osztó: a és a osztói',
      rule: 'Utolsó számjegy',
      detail: 'a-val osztható ⇔ 0-ra végződik',
      ex: 'Pl. 6-osban: 2-vel, 3-mal, 6-tal',
      bg: LILAC,
      stroke: PURPLE,
      fg: DARK_PURPLE,
    },
    {
      x: 180,
      title: 'Osztó: (a − 1) és osztói',
      rule: 'Számjegyek összege',
      detail: '(a − 1) | N ⇔ (a − 1) | S(N)',
      ex: 'Pl. 10-esben 9 és 3; 8-asban 7',
      bg: INDIGO_BG,
      stroke: INDIGO,
      fg: DARK_INDIGO,
    },
    {
      x: 350,
      title: 'Osztó: (a + 1) és osztói',
      rule: 'Váltakozó összeg',
      detail: 'd₀ − d₁ + d₂ − d₃ + …',
      ex: 'Pl. 10-esben 11; 7-esben 8, 4, 2',
      bg: '#fff1f2',
      stroke: ROSE,
      fg: '#9f1239',
    },
  ];

  return (
    <svg
      viewBox="0 0 520 162"
      role="img"
      aria-label="Oszthatósági szabályok a-as számrendszerben: a osztói az utolsó számjegyből, a mínusz 1 osztói a számjegyösszegből, a plusz 1 osztói a váltakozó előjelű összegből"
      style={{ maxWidth }}
    >
      <text x={260} y={20} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        A három nagy oszthatósági szabály a-as számrendszerben
      </text>
      {cards.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={34} width={160} height={116} rx={9} fill={c.bg} stroke={c.stroke} strokeWidth={1.6} />
          <text x={c.x + 80} y={56} textAnchor="middle" fontSize={12} fontWeight={800} fill={c.fg}>
            {c.title}
          </text>
          <rect x={c.x + 14} y={66} width={132} height={24} rx={5} fill="#ffffff" stroke={c.stroke} strokeWidth={1} />
          <text x={c.x + 80} y={82} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            {c.rule}
          </text>
          <text x={c.x + 80} y={110} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
            {c.detail}
          </text>
          <text x={c.x + 80} y={134} textAnchor="middle" fontSize={10} fill={MUTED}>
            {c.ex}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Alapszám-kereső egyenlet sémája
// ─────────────────────────────────────────────────────────────

export function UnknownBaseSchema({ maxWidth = 500 }: { maxWidth?: number }) {
  const steps = [
    { x: 10, w: 108, title: '1. Kikötés', line1: 'a ∈ ℕ', line2: 'a > max jegy', sub: 'a ≥ 4', bg: '#fff1f2', stroke: ROSE, fg: '#9f1239' },
    { x: 134, w: 114, title: '2. Helyiérték', line1: '132ₐ = 42', line2: 'a² + 3a + 2 = 42', sub: '10-esbe írjuk', bg: LILAC, stroke: PURPLE, fg: DARK_PURPLE },
    { x: 264, w: 110, title: '3. Egyenlet', line1: 'a² + 3a − 40 = 0', line2: 'a₁ = 5, a₂ = −8', sub: 'megoldás', bg: INDIGO_BG, stroke: INDIGO, fg: DARK_INDIGO },
    { x: 390, w: 100, title: '4. Szűrés', line1: '−8 kiesik', line2: 'a = 5 ✓', sub: '5 ≥ 4 teljesül', bg: '#ecfdf5', stroke: '#059669', fg: '#065f46' },
  ];

  return (
    <svg
      viewBox="0 0 500 132"
      role="img"
      aria-label="Alapszám-kereső egyenlet 4 lépése: kikötés, helyiértékes felírás, egyenlet megoldása, szűrés"
      style={{ maxWidth }}
    >
      <text x={250} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Ismeretlen alapú egyenlet megoldásának menete (pl. 132ₐ = 42₁₀)
      </text>
      {steps.map((s, i) => (
        <g key={i}>
          <rect x={s.x} y={34} width={s.w} height={86} rx={8} fill={s.bg} stroke={s.stroke} strokeWidth={1.5} />
          <text x={s.x + s.w / 2} y={53} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={s.fg}>
            {s.title}
          </text>
          <text x={s.x + s.w / 2} y={74} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            {s.line1}
          </text>
          <text x={s.x + s.w / 2} y={92} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
            {s.line2}
          </text>
          <text x={s.x + s.w / 2} y={110} textAnchor="middle" fontSize={10} fill={MUTED}>
            {s.sub}
          </text>
          {i < steps.length - 1 && (
            <g>
              <line x1={s.x + s.w + 2} y1={77} x2={s.x + s.w + 12} y2={77} stroke={SLATE} strokeWidth={1.6} />
              <polygon points={`${s.x + s.w + 15},77 ${s.x + s.w + 9},73 ${s.x + s.w + 9},81`} fill={SLATE} />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
