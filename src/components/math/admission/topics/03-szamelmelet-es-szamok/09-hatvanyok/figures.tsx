/** 3.9 Pozitív egész kitevőjű hatványok – altéma-specifikus ábrák. */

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
// 1. A hatvány felépítése: alap, kitevő, szorzatalak, hatványérték
// ─────────────────────────────────────────────────────────────

export function PowerAnatomy({
  base = '2',
  exponent = '4',
  productLabel = '2 · 2 · 2 · 2',
  factorCountText = '4 tényező',
  value = '16',
  hideValue = false,
  hideExponent = false,
  hideBase = false,
  maxWidth = 440,
}: {
  base?: string;
  exponent?: string;
  productLabel?: string;
  factorCountText?: string;
  value?: string;
  hideValue?: boolean;
  hideExponent?: boolean;
  hideBase?: boolean;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 164;

  const shownBase = hideBase ? '?' : base;
  const shownExp = hideExponent ? '?' : exponent;
  const shownVal = hideValue ? '?' : value;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A hatvány részei: alap, kitevő, szorzatalak és hatványérték" style={{ maxWidth }}>
      {/* Alap és kitevő bal oldalon */}
      <rect x={16} y={42} width={88} height={68} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={52} y={89} textAnchor="middle" fontSize={32} fontWeight={800} fill={hideBase ? ROSE : '#4c1d95'}>
        {shownBase}
      </text>
      <rect x={68} y={48} width={28} height={24} rx={5} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.5} />
      <text x={82} y={65} textAnchor="middle" fontSize={16} fontWeight={800} fill="#9f1239">
        {shownExp}
      </text>

      {/* Felirat: kitevő (fent) */}
      <line x1={82} y1={48} x2={82} y2={26} stroke={ROSE} strokeWidth={1.5} />
      <text x={82} y={19} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        kitevő (hányszor)
      </text>

      {/* Felirat: alap (lent) */}
      <line x1={52} y1={110} x2={52} y2={132} stroke={PURPLE} strokeWidth={1.5} />
      <text x={52} y={148} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        alap (melyik szám)
      </text>

      {/* Egyenlőségjel 1 */}
      <text x={122} y={84} textAnchor="middle" fontSize={22} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* Szorzatalak középen */}
      <rect x={140} y={48} width={154} height={56} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={217} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill="#312e81">
        {productLabel}
      </text>
      {/* Alsó zárójel / megjegyzés */}
      <path d="M 152 110 Q 152 120 162 120 L 210 120 L 217 126 L 224 120 L 272 120 Q 282 120 282 110" fill="none" stroke={INDIGO} strokeWidth={1.4} />
      <text x={217} y={144} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {factorCountText}
      </text>

      {/* Egyenlőségjel 2 */}
      <text x={312} y={84} textAnchor="middle" fontSize={22} fontWeight={700} fill={SLATE}>
        =
      </text>

      {/* Hatványérték jobb oldalon */}
      <rect x={330} y={48} width={94} height={56} rx={9} fill={hideValue ? '#f8fafc' : SOFT_EMERALD} stroke={hideValue ? SLATE : EMERALD} strokeWidth={1.8} />
      <text x={377} y={83} textAnchor="middle" fontSize={23} fontWeight={800} fill={hideValue ? SLATE : '#065f46'}>
        {shownVal}
      </text>
      <text x={377} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={hideValue ? MUTED : EMERALD}>
        hatványérték
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Négyzet (a^2) és köb (a^3) vizuális modell
// ─────────────────────────────────────────────────────────────

export function SquareAndCubeVisual({
  n = 3,
  hideValues = false,
  maxWidth = 440,
}: {
  n?: 2 | 3 | 4;
  hideValues?: boolean;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 190;
  const sqVal = hideValues ? '?' : String(n * n);
  const cubeVal = hideValues ? '?' : String(n * n * n);

  // Bal oldali n x n rács
  const gridSize = 84;
  const cell = gridSize / n;
  const gx0 = 60;
  const gy0 = 36;

  // Jobb oldali izometrikus n x n x n kocka
  const cx0 = 315;
  const cy0 = 40;
  const unit = 76 / n;
  const dx = unit * 0.56;
  const dy = unit * 0.34;

  // Kis kocka rajzolása (x, y, z) koordinátán: x jobbra, y előre-balra, z felfelé
  const cubes: { x: number; y: number; z: number }[] = [];
  for (let z = 0; z < n; z++) {
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        // Csak a látható külső rétegek kellenek a tiszta rajzhoz, vagy mindegyik hátulról előre
        if (x === n - 1 || y === n - 1 || z === n - 1) {
          cubes.push({ x, y, z });
        }
      }
    }
  }
  // Festőalgoritmus: hátulról előre (növekvő x + y, majd z)
  cubes.sort((a, b) => a.z - b.z || a.x + a.y - (b.x + b.y));

  // Egyszerűsített ortogonális-izometrikus kivetítés, hogy stabil és tiszta maradjon
  const iso = (x: number, y: number, z: number) => ({
    px: cx0 + (x - y) * dx * 1.15,
    py: cy0 + (n - z) * unit * 0.72 + (x + y) * dy * 0.92,
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${n} négyzete és köbe vizuálisan`} style={{ maxWidth }}>
      {/* Bal kártya: négyzet */}
      <rect x={14} y={10} width={192} height={170} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={110} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
        {n}² = {n} · {n} (négyzet)
      </text>

      {Array.from({ length: n }).map((_, r) =>
        Array.from({ length: n }).map((__, c) => (
          <rect
            key={`sq-${r}-${c}`}
            x={gx0 + c * cell}
            y={gy0 + r * cell}
            width={cell - 2}
            height={cell - 2}
            rx={3}
            fill={SOFT_INDIGO}
            stroke={INDIGO}
            strokeWidth={1.4}
          />
        )),
      )}

      <text x={gx0 - 12} y={gy0 + gridSize / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {n}
      </text>
      <text x={gx0 + gridSize / 2} y={gy0 + gridSize + 15} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {n}
      </text>
      <text x={110} y={166} textAnchor="middle" fontSize={14} fontWeight={800} fill={hideValues ? ROSE : '#312e81'}>
        = {sqVal} kis négyzet
      </text>

      {/* Jobb kártya: köb */}
      <rect x={222} y={10} width={204} height={170} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={324} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        {n}³ = {n} · {n} · {n} (köb)
      </text>

      <g>
        {cubes.map(({ x, y, z }) => {
          // Felső lap
          const t0 = iso(x, y, z + 1);
          const t1 = iso(x + 1, y, z + 1);
          const t2 = iso(x + 1, y + 1, z + 1);
          const t3 = iso(x, y + 1, z + 1);
          // Bal első lap (y = const + 1)
          const l0 = iso(x, y + 1, z + 1);
          const l1 = iso(x + 1, y + 1, z + 1);
          const l2 = iso(x + 1, y + 1, z);
          const l3 = iso(x, y + 1, z);
          // Jobb első lap (x = const + 1)
          const r0 = iso(x + 1, y, z + 1);
          const r1 = iso(x + 1, y + 1, z + 1);
          const r2 = iso(x + 1, y + 1, z);
          const r3 = iso(x + 1, y, z);

          const topPts = `${t0.px},${t0.py} ${t1.px},${t1.py} ${t2.px},${t2.py} ${t3.px},${t3.py}`;
          const leftPts = `${l0.px},${l0.py} ${l1.px},${l1.py} ${l2.px},${l2.py} ${l3.px},${l3.py}`;
          const rightPts = `${r0.px},${r0.py} ${r1.px},${r1.py} ${r2.px},${r2.py} ${r3.px},${r3.py}`;

          return (
            <g key={`c-${x}-${y}-${z}`}>
              <polygon points={topPts} fill="#f3e8ff" stroke={PURPLE} strokeWidth={1} />
              <polygon points={leftPts} fill={LILAC} stroke={PURPLE} strokeWidth={1} />
              <polygon points={rightPts} fill="#ddd6fe" stroke={PURPLE} strokeWidth={1} />
            </g>
          );
        })}
      </g>

      <text x={324} y={166} textAnchor="middle" fontSize={14} fontWeight={800} fill={hideValues ? ROSE : '#4c1d95'}>
        = {cubeVal} kis kocka
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Negatív alap és a zárójel szerepe: (−a)^n vs −a^n
// ─────────────────────────────────────────────────────────────

export function SignBracketCompare({
  base = 3,
  exp = 2,
  hideResults = false,
  maxWidth = 440,
}: {
  base?: number;
  exp?: number;
  hideResults?: boolean;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 160;
  const absVal = Math.pow(base, exp);
  const withBracketPositive = exp % 2 === 0;
  const leftRes = hideResults ? '?' : withBracketPositive ? `+${absVal}` : `−${absVal}`;
  const rightRes = hideResults ? '?' : `−${absVal}`;

  const leftFactors = Array.from({ length: exp }, () => `(−${base})`).join(' · ');
  const rightFactors = `−(${Array.from({ length: exp }, () => String(base)).join(' · ')})`;

  const supMap: Record<number, string> = { 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };
  const sup = supMap[exp] ?? `^${exp}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Negatív alap zárójellel és zárójel nélkül" style={{ maxWidth }}>
      {/* Bal kártya: zárójellel */}
      <rect
        x={12}
        y={12}
        width={200}
        height={136}
        rx={10}
        fill={hideResults ? SOFT_INDIGO : withBracketPositive ? SOFT_EMERALD : SOFT_ROSE}
        stroke={hideResults ? INDIGO : withBracketPositive ? EMERALD : ROSE}
        strokeWidth={1.7}
      />
      <text x={112} y={34} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Zárójellel: a mínusz is alap!
      </text>
      <text x={112} y={66} textAnchor="middle" fontSize={23} fontWeight={800} fill="#1e293b">
        (−{base}){sup} = {leftRes}
      </text>
      <rect x={24} y={82} width={176} height={30} rx={6} fill="#fff" stroke="#cbd5e1" strokeWidth={1.1} />
      <text x={112} y={102} textAnchor="middle" fontSize={leftFactors.length > 18 ? 10 : 12.5} fontWeight={700} fill={SLATE}>
        {leftFactors}
      </text>
      <text x={112} y={133} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        {exp} db mínusz → {withBracketPositive ? 'páros: pozitív' : 'páratlan: negatív'}
      </text>

      {/* Jobb kártya: zárójel nélkül */}
      <rect x={228} y={12} width={200} height={136} rx={10} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.7} />
      <text x={328} y={34} textAnchor="middle" fontSize={12} fontWeight={700} fill="#9f1239">
        Zárójel nélkül: csak a {base} hatványoz!
      </text>
      <text x={328} y={66} textAnchor="middle" fontSize={23} fontWeight={800} fill="#9f1239">
        −{base}{sup} = {rightRes}
      </text>
      <rect x={240} y={82} width={176} height={30} rx={6} fill="#fff" stroke="#fda4af" strokeWidth={1.1} />
      <text x={328} y={102} textAnchor="middle" fontSize={rightFactors.length > 18 ? 11 : 12.5} fontWeight={700} fill="#9f1239">
        {rightFactors}
      </text>
      <text x={328} y={133} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        1 db mínusz a hatvány előtt → mindig negatív
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Hatványozás azonosságainak áttekintő kártyái
// ─────────────────────────────────────────────────────────────

export function PowerIdentitiesCards({ maxWidth = 450 }: { maxWidth?: number }) {
  const W = 450;
  const H = 196;
  const cards = [
    {
      title: 'Azonos alap szorzása',
      formula: 'aᵐ · aⁿ = aᵐ⁺ⁿ',
      example: '2³ · 2⁴ = 2⁷',
      bg: LILAC,
      stroke: PURPLE,
      text: '#4c1d95',
    },
    {
      title: 'Azonos alap osztása',
      formula: 'aᵐ : aⁿ = aᵐ⁻ⁿ',
      example: '5⁶ : 5² = 5⁴',
      bg: SOFT_INDIGO,
      stroke: INDIGO,
      text: '#312e81',
    },
    {
      title: 'Hatvány hatványa',
      formula: '(aᵐ)ⁿ = aᵐ·ⁿ',
      example: '(3²)⁴ = 3⁸',
      bg: SOFT_EMERALD,
      stroke: EMERALD,
      text: '#065f46',
    },
    {
      title: 'Szorzat / tört hatványa',
      formula: '(a·b)ⁿ = aⁿ·bⁿ',
      example: '(2/3)² = 2²/3²',
      bg: SOFT_ROSE,
      stroke: ROSE,
      text: '#9f1239',
    },
  ];

  const cw = 206;
  const ch = 82;
  const gapX = 14;
  const gapY = 12;
  const x0 = 12;
  const y0 = 10;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A hatványozás azonosságai" style={{ maxWidth }}>
      {cards.map((c, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = x0 + col * (cw + gapX);
        const y = y0 + row * (ch + gapY);
        return (
          <g key={c.title}>
            <rect x={x} y={y} width={cw} height={ch} rx={9} fill={c.bg} stroke={c.stroke} strokeWidth={1.6} />
            <text x={x + cw / 2} y={y + 19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
              {c.title}
            </text>
            <text x={x + cw / 2} y={y + 46} textAnchor="middle" fontSize={17.5} fontWeight={800} fill={c.text}>
              {c.formula}
            </text>
            <text x={x + cw / 2} y={y + 68} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
              pl. {c.example}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Normálalak (a · 10^k, ahol 1 ≤ a < 10)
// ─────────────────────────────────────────────────────────────

export function ScientificNotationCard({
  original = '450 000',
  mantissa = '4,5',
  exponent = '5',
  shiftNote = 'A tizedesvessző 5 hellyel balra lép',
  hideExponent = false,
  maxWidth = 440,
}: {
  original?: string;
  mantissa?: string;
  exponent?: string;
  shiftNote?: string;
  hideExponent?: boolean;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 132;
  const supMap: Record<string, string> = { '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const expText = hideExponent ? '^?' : (supMap[exponent] ?? `^${exponent}`);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Normálalak: a szor 10 a k-adikon" style={{ maxWidth }}>
      <rect x={14} y={16} width={156} height={54} rx={9} fill="#f8fafc" stroke={SLATE} strokeWidth={1.5} />
      <text x={92} y={34} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        Hagyományos alak
      </text>
      <text x={92} y={58} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        {original}
      </text>

      <line x1={178} x2={244} y1={43} y2={43} stroke={PURPLE} strokeWidth={2.2} />
      <path d="M 252 43 l -9 -5 l 0 10 z" fill={PURPLE} />
      <text x={215} y={32} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        normálalak
      </text>

      <rect x={258} y={16} width={168} height={54} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={342} y={34} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        1 ≤ a &lt; 10 és 10 hatványa
      </text>
      <text x={342} y={58} textAnchor="middle" fontSize={19} fontWeight={800} fill="#4c1d95">
        {mantissa} · 10{expText}
      </text>

      <rect x={44} y={84} width={352} height={34} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.3} />
      <text x={220} y={105} textAnchor="middle" fontSize={12} fontWeight={700} fill="#312e81">
        {shiftNote}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Hatványok utolsó számjegyének ciklikussága
// ─────────────────────────────────────────────────────────────

export function LastDigitCycle({
  base = 3,
  digits = ['3', '9', '7', '1'],
  remainderNote = 'A kitevő 4-es maradéka dönt (1, 2, 3 vagy 0 → 4.)',
  hideDigits = false,
  maxWidth = 440,
}: {
  base?: number;
  digits?: [string, string, string, string];
  remainderNote?: string;
  hideDigits?: boolean;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 148;
  const cw = 82;
  const gap = 16;
  const x0 = (W - (4 * cw + 3 * gap)) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${base} hatványainak utolsó számjegyei`} style={{ maxWidth }}>
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A {base}ⁿ hatványok utolsó számjegyének 4-es ciklusa
      </text>

      {digits.map((d, i) => {
        const x = x0 + i * (cw + gap);
        const rem = i === 3 ? 'maradék: 0' : `maradék: ${i + 1}`;
        const expLabel = `${base}${['¹', '²', '³', '⁴'][i]}`;
        const show = hideDigits ? '?' : d;
        return (
          <g key={i}>
            <rect x={x} y={32} width={cw} height={68} rx={9} fill={i === 3 ? SOFT_EMERALD : LILAC} stroke={i === 3 ? EMERALD : PURPLE} strokeWidth={1.6} />
            <text x={x + cw / 2} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
              {expLabel} vége
            </text>
            <text x={x + cw / 2} y={78} textAnchor="middle" fontSize={24} fontWeight={800} fill={show === '?' ? ROSE : '#4c1d95'}>
              {show}
            </text>
            <text x={x + cw / 2} y={95} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
              {rem}
            </text>
            {i < 3 && (
              <path d={`M ${x + cw + 2} 66 L ${x + cw + gap - 4} 66`} stroke={INDIGO} strokeWidth={2} />
            )}
          </g>
        );
      })}

      {/* Visszaforduló nyíl a 4.-ből az 1.-be */}
      <path
        d={`M ${x0 + 3 * (cw + gap) + cw / 2} 102 L ${x0 + 3 * (cw + gap) + cw / 2} 116 L ${x0 + cw / 2} 116 L ${x0 + cw / 2} 105`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
      <text x={W / 2} y={136} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {remainderNote}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Hatványok összehasonlítása közös kitevővel / közös alappal
// ─────────────────────────────────────────────────────────────

export function PowerCompareDiagram({
  leftOrig = '2³⁰',
  leftRewrite = '(2³)¹⁰ = 8¹⁰',
  rightOrig = '3²⁰',
  rightRewrite = '(3²)¹⁰ = 9¹⁰',
  relation = '<',
  commonNote = 'Közös kitevő (10): elég az alapokat összehasonlítani (8 < 9)',
  maxWidth = 450,
}: {
  leftOrig?: string;
  leftRewrite?: string;
  rightOrig?: string;
  rightRewrite?: string;
  relation?: '<' | '>' | '=';
  commonNote?: string;
  maxWidth?: number;
}) {
  const W = 450;
  const H = 176;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Hatványok összehasonlítása: ${leftOrig} és ${rightOrig}`} style={{ maxWidth }}>
      {/* Bal oszlop */}
      <rect x={16} y={12} width={174} height={42} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={103} y={39} textAnchor="middle" fontSize={21} fontWeight={800} fill="#4c1d95">
        {leftOrig}
      </text>
      <line x1={103} y1={54} x2={103} y2={76} stroke={PURPLE} strokeWidth={1.8} />
      <rect x={16} y={76} width={174} height={44} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={103} y={104} textAnchor="middle" fontSize={16.5} fontWeight={800} fill="#312e81">
        {leftRewrite}
      </text>

      {/* Középső relációs jel */}
      <circle cx={225} cy={33} r={16} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={225} y={39} textAnchor="middle" fontSize={18} fontWeight={800} fill={MUTED}>
        ?
      </text>
      <circle cx={225} cy={98} r={17} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.8} />
      <text x={225} y={105} textAnchor="middle" fontSize={20} fontWeight={800} fill="#065f46">
        {relation}
      </text>

      {/* Jobb oszlop */}
      <rect x={260} y={12} width={174} height={42} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={347} y={39} textAnchor="middle" fontSize={21} fontWeight={800} fill="#4c1d95">
        {rightOrig}
      </text>
      <line x1={347} y1={54} x2={347} y2={76} stroke={PURPLE} strokeWidth={1.8} />
      <rect x={260} y={76} width={174} height={44} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.7} />
      <text x={347} y={104} textAnchor="middle" fontSize={16.5} fontWeight={800} fill="#312e81">
        {rightRewrite}
      </text>

      {/* Alsó összefoglaló sáv */}
      <rect x={16} y={134} width={418} height={30} rx={7} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.3} />
      <text x={225} y={153} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#065f46">
        {commonNote}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Hatványok összeadása és kivonása kiemeléssel
// ─────────────────────────────────────────────────────────────

export function PowerFactorOutCard({ maxWidth = 450 }: { maxWidth?: number }) {
  const W = 450;
  const H = 192;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Hatványok összeadása és kivonása a kisebb hatvány kiemelésével" style={{ maxWidth }}>
      {/* 1. sor: összeadás kiemeléssel */}
      <rect x={12} y={10} width={426} height={58} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={24} y={29} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        Azonos hatványok összeadása (kiemelés):
      </text>
      <text x={225} y={54} textAnchor="middle" fontSize={16} fontWeight={800} fill="#4c1d95">
        2¹⁰ + 2¹⁰ = 2¹⁰ · (1 + 1) = 2¹⁰ · 2¹ = 2¹¹
      </text>

      {/* 2. sor: különböző kitevők kivonása kiemeléssel */}
      <rect x={12} y={78} width={426} height={58} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={24} y={97} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Különböző kitevők kivonása (a kisebb hatványt emeljük ki!):
      </text>
      <text x={225} y={122} textAnchor="middle" fontSize={16} fontWeight={800} fill="#312e81">
        3¹¹ − 3¹⁰ = 3¹⁰ · (3 − 1) = 2 · 3¹⁰
      </text>

      {/* 3. sor: figyelmeztetés */}
      <rect x={12} y={146} width={426} height={36} rx={8} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.5} />
      <text x={225} y={168} textAnchor="middle" fontSize={12} fontWeight={700} fill="#9f1239">
        Tilos: 2¹⁰ + 2¹⁰ ≠ 2²⁰ és ≠ 4¹⁰ (összeadásra nincs kitevős szabály!)
      </text>
    </svg>
  );
}
