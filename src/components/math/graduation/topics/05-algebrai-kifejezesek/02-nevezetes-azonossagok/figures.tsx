/** 5.2 Nevezetes azonosságok, szorzattá alakítás – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';
const AMBER_BG = '#fef3c7';
const ROSE_BG = '#ffe4e6';
const LIGHT_BG = '#f8fafc';
const BORDER = '#cbd5e1';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_TEAL = '#115e59';
const DARK_AMBER = '#92400e';
const DARK_ROSE = '#9f1239';

// ─────────────────────────────────────────────────────────────
// 1. (a + b)² geometriai területmodellje
// ─────────────────────────────────────────────────────────────

export function SquareSumArea({
  aLabel = 'a',
  bLabel = 'b',
  a2Label = 'a²',
  abLabel = 'ab',
  b2Label = 'b²',
  formulaLabel = '(a + b)² = a² + 2ab + b²',
  maxWidth = 380,
}: {
  aLabel?: string;
  bLabel?: string;
  a2Label?: string;
  abLabel?: string;
  b2Label?: string;
  formulaLabel?: string;
  maxWidth?: number;
}) {
  const x0 = 56;
  const y0 = 36;
  const aLen = 132;
  const bLen = 68;
  const total = aLen + bLen;

  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label="Két tag összegének négyzete: a négyzet négy részre bontása a², ab, ab és b² területekre"
      style={{ maxWidth }}
    >
      {/* Négy részterület */}
      <rect x={x0} y={y0} width={aLen} height={aLen} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <rect x={x0 + aLen} y={y0} width={bLen} height={aLen} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <rect x={x0} y={y0 + aLen} width={aLen} height={bLen} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.8} />
      <rect x={x0 + aLen} y={y0 + aLen} width={bLen} height={bLen} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.8} />

      {/* Külső vastag keret */}
      <rect x={x0} y={y0} width={total} height={total} fill="none" stroke={SLATE} strokeWidth={2.2} />

      {/* Területfeliratok */}
      <text x={x0 + aLen / 2} y={y0 + aLen / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_PURPLE}>
        {a2Label}
      </text>
      <text x={x0 + aLen + bLen / 2} y={y0 + aLen / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_TEAL}>
        {abLabel}
      </text>
      <text x={x0 + aLen / 2} y={y0 + aLen + bLen / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_TEAL}>
        {abLabel}
      </text>
      <text x={x0 + aLen + bLen / 2} y={y0 + aLen + bLen / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_AMBER}>
        {b2Label}
      </text>

      {/* Felső oldalhosszak */}
      <text x={x0 + aLen / 2} y={y0 - 11} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        {aLabel}
      </text>
      <text x={x0 + aLen + bLen / 2} y={y0 - 11} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_AMBER}>
        {bLabel}
      </text>

      {/* Bal oldali oldalhosszak */}
      <text x={x0 - 16} y={y0 + aLen / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        {aLabel}
      </text>
      <text x={x0 - 16} y={y0 + aLen + bLen / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_AMBER}>
        {bLabel}
      </text>

      {/* Képlet alul */}
      <rect x={24} y={y0 + total + 14} width={272} height={26} rx={6} fill={LIGHT_BG} stroke={BORDER} strokeWidth={1.2} />
      <text x={160} y={y0 + total + 32} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {formulaLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. a² − b² = (a − b)(a + b) átdarabolásos területmodellje
// ─────────────────────────────────────────────────────────────

export function DiffSquaresArea({
  aLabel = 'a',
  bLabel = 'b',
  diffLabel = 'a − b',
  sumLabel = 'a + b',
  maxWidth = 520,
}: {
  aLabel?: string;
  bLabel?: string;
  diffLabel?: string;
  sumLabel?: string;
  maxWidth?: number;
}) {
  const aLen = 114;
  const bLen = 40;
  const diffLen = aLen - bLen; // 74
  const lx = 40;
  const ly = 44;

  const rx = 258;
  const ry = 64;

  return (
    <svg
      viewBox="0 0 470 226"
      role="img"
      aria-label="Két négyzet különbségének átdarabolása: az a² − b² L-alakú terület áthelyezéssel (a + b) szor (a − b) téglalappá válik"
      style={{ maxWidth }}
    >
      {/* Bal oldal: a² négyzetből kivágott b² sarok */}
      <text x={lx + aLen / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        1. Kivágjuk a b² sarkot
      </text>

      {/* Felső (a − b) × a téglalap helyett bal oldali (a − b) × a és alsó (a − b) × b */}
      <rect x={lx} y={ly} width={diffLen} height={aLen} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <rect x={lx + diffLen} y={ly + bLen} width={bLen} height={diffLen} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.7} />
      {/* Kivágott b² */}
      <rect
        x={lx + diffLen}
        y={ly}
        width={bLen}
        height={bLen}
        fill={ROSE_BG}
        stroke={ROSE}
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
      <text x={lx + diffLen + bLen / 2} y={ly + bLen / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        −{bLabel}²
      </text>

      {/* Jelölések a bal ábrán */}
      <text x={lx + diffLen / 2} y={ly + aLen / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        I.
      </text>
      <text x={lx + diffLen + bLen / 2} y={ly + bLen + diffLen / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>
        II.
      </text>

      <text x={lx - 14} y={ly + aLen / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {aLabel}
      </text>
      <text x={lx + diffLen / 2} y={ly + aLen + 16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {diffLabel}
      </text>
      <text x={lx + diffLen + bLen / 2} y={ly + aLen + 16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>
        {bLabel}
      </text>

      {/* Átvezető nyíl */}
      <path d="M 176 102 L 228 102" stroke={INDIGO} strokeWidth={2.4} fill="none" />
      <path d="M 228 102 L 219 96 L 219 108 Z" fill={INDIGO} />
      <text x={202} y={92} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        II. elforgatva
      </text>

      {/* Jobb oldal: (a + b) × (a − b) téglalap */}
      <text x={rx + (aLen + bLen) / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        2. Egyetlen téglalap lesz
      </text>

      <rect x={rx} y={ry} width={aLen} height={diffLen} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <rect x={rx + aLen} y={ry} width={bLen} height={diffLen} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.7} />
      <rect x={rx} y={ry} width={aLen + bLen} height={diffLen} fill="none" stroke={SLATE} strokeWidth={2} />

      <text x={rx + aLen / 2} y={ry + diffLen / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        I. ({aLabel} · ({diffLabel}))
      </text>
      <text x={rx + aLen + bLen / 2} y={ry + diffLen / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>
        II.
      </text>

      {/* Jobb ábra oldalhosszak */}
      <text x={rx + aLen / 2} y={ry - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        {aLabel}
      </text>
      <text x={rx + aLen + bLen / 2} y={ry - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>
        {bLabel}
      </text>
      <text x={rx + (aLen + bLen) / 2} y={ry + diffLen + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {sumLabel}
      </text>
      <text x={rx + aLen + bLen + 26} y={ry + diffLen / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {diffLabel}
      </text>

      {/* Alsó képlet */}
      <rect x={85} y={190} width={300} height={26} rx={6} fill={LIGHT_BG} stroke={BORDER} strokeWidth={1.2} />
      <text x={235} y={208} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {aLabel}² − {bLabel}² = ({diffLabel})({sumLabel})
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Szorzattá alakítás döntési fája
// ─────────────────────────────────────────────────────────────

export function FactorDecisionTree({ maxWidth = 540 }: { maxWidth?: number }) {
  const steps = [
    {
      num: '1',
      title: 'Közös tényező kiemelése',
      desc: 'MINDIG ezzel kezdj! Szám és változó legkisebb hatványa.',
      ex: 'pl. 6x³ − 24x = 6x(x² − 4)',
      bg: LILAC,
      stroke: PURPLE,
      text: DARK_PURPLE,
    },
    {
      num: '2',
      title: 'Nevezetes azonosság felismerése',
      desc: '2 tag: a² − b², a³ ± b³   |   3 tag: a² ± 2ab + b²',
      ex: 'pl. 6x(x² − 4) = 6x(x − 2)(x + 2)',
      bg: INDIGO_BG,
      stroke: INDIGO,
      text: DARK_INDIGO,
    },
    {
      num: '3',
      title: 'Csoportosítás (4 vagy több tagnál)',
      desc: '2×2 párba vagy 3+1 blokkba rendezés → közös zárójel kiemelése.',
      ex: 'pl. ax + ay + bx + by = (a + b)(x + y)',
      bg: TEAL_BG,
      stroke: TEAL,
      text: DARK_TEAL,
    },
    {
      num: '4',
      title: 'Gyöktényezős alak / kiegészítés',
      desc: 'Másodfokú kifejezésnél ax² + bx + c = a(x − x₁)(x − x₂).',
      ex: 'pl. x² − 5x + 6 = (x − 2)(x − 3)',
      bg: AMBER_BG,
      stroke: AMBER,
      text: DARK_AMBER,
    },
  ];

  return (
    <svg
      viewBox="0 0 520 318"
      role="img"
      aria-label="Szorzattá alakítás 4 lépéses döntési fája: kiemelés, nevezetes azonosság, csoportosítás, gyöktényezős alak"
      style={{ maxWidth }}
    >
      {steps.map((s, i) => {
        const y = 10 + i * 76;
        return (
          <g key={s.num}>
            <rect x={16} y={y} width={488} height={62} rx={10} fill={s.bg} stroke={s.stroke} strokeWidth={1.7} />
            <circle cx={44} cy={y + 31} r={15} fill={s.stroke} />
            <text x={44} y={y + 36} textAnchor="middle" fontSize={14} fontWeight={700} fill="#ffffff">
              {s.num}
            </text>
            <text x={72} y={y + 22} fontSize={14} fontWeight={700} fill={s.text}>
              {s.title}
            </text>
            <text x={72} y={y + 39} fontSize={11.8} fill={SLATE}>
              {s.desc}
            </text>
            <text x={72} y={y + 54} fontSize={11.5} fontWeight={600} fill={MUTED}>
              {s.ex}
            </text>
            {i < steps.length - 1 && (
              <g>
                <line x1={260} y1={y + 62} x2={260} y2={y + 74} stroke={SLATE} strokeWidth={2} />
                <path d={`M 260 ${y + 75} L 255 ${y + 68} L 265 ${y + 68} Z`} fill={SLATE} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. (a ± b)³ tagjainak szerkezete (1–3–3–1 és előjelváltás)
// ─────────────────────────────────────────────────────────────

export function CubeBinomialDiagram({ maxWidth = 500 }: { maxWidth?: number }) {
  const cols = [
    { coeff: '1', powA: 'a³', powB: '· 1', plus: '+a³', minus: '+a³' },
    { coeff: '3', powA: 'a²', powB: 'b', plus: '+3a²b', minus: '−3a²b' },
    { coeff: '3', powA: 'a', powB: 'b²', plus: '+3ab²', minus: '+3ab²' },
    { coeff: '1', powA: '1 ·', powB: 'b³', plus: '+b³', minus: '−b³' },
  ];

  const x0 = 96;
  const cw = 84;
  const gap = 12;

  return (
    <svg
      viewBox="0 0 490 218"
      role="img"
      aria-label="Két tag összegének és különbségének köbe: 1-3-3-1 együtthatók, a kitevője csökken, b kitevője nő, különbségnél váltakozó előjelek"
      style={{ maxWidth }}
    >
      {/* Bal oldali sorcímkék */}
      <text x={86} y={32} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Együtthatók
      </text>
      <text x={86} y={76} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Hatványok
      </text>
      <text x={86} y={130} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_TEAL}>
        (a + b)³
      </text>
      <text x={86} y={178} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        (a − b)³
      </text>

      {cols.map((c, i) => {
        const x = x0 + i * (cw + gap);
        const cx = x + cw / 2;
        const isNeg = i % 2 === 1;
        return (
          <g key={i}>
            {/* Együttható kör */}
            <circle cx={cx} cy={27} r={16} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
            <text x={cx} y={32} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
              {c.coeff}
            </text>

            {/* Hatványok */}
            <rect x={x} y={56} width={cw} height={32} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
            <text x={cx} y={77} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
              {i === 0 ? 'a³' : i === 3 ? 'b³' : `${c.powA}${c.powB}`}
            </text>

            {/* (a + b)³ */}
            <rect x={x} y={108} width={cw} height={34} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
            <text x={cx} y={130} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_TEAL}>
              {c.plus}
            </text>

            {/* (a − b)³ */}
            <rect
              x={x}
              y={156}
              width={cw}
              height={34}
              rx={7}
              fill={isNeg ? ROSE_BG : LIGHT_BG}
              stroke={isNeg ? ROSE : BORDER}
              strokeWidth={1.5}
            />
            <text x={cx} y={178} textAnchor="middle" fontSize={14} fontWeight={700} fill={isNeg ? DARK_ROSE : SLATE}>
              {c.minus}
            </text>
          </g>
        );
      })}

      {/* Irányjelző szöveg alul */}
      <text x={282} y={208} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        a kitevője: 3 → 2 → 1 → 0   |   b kitevője: 0 → 1 → 2 → 3   |   mínusznál váltakozik: +  −  +  −
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. a³ ± b³ előjelszabálya (SOAP / azonos–ellentétes–plusz)
// ─────────────────────────────────────────────────────────────

export function CubeSumDiffDiagram({ maxWidth = 510 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 500 206"
      role="img"
      aria-label="Két köb összegének és különbségének előjelszabálya: azonos, ellentétes, mindig plusz"
      style={{ maxWidth }}
    >
      {/* Fejléc címkék */}
      <rect x={156} y={10} width={82} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={197} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        AZONOS
      </text>

      <rect x={284} y={10} width={94} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={331} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        ELLENTÉTES
      </text>

      <rect x={392} y={10} width={96} height={24} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={440} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>
        MINDIG +
      </text>

      {/* Felső sor: a³ + b³ */}
      <rect x={14} y={48} width={472} height={54} rx={10} fill={LIGHT_BG} stroke={BORDER} strokeWidth={1.4} />
      <text x={34} y={81} fontSize={18} fontWeight={700} fill={SLATE}>
        a³
      </text>
      <circle cx={68} cy={75} r={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={68} y={81} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_PURPLE}>
        +
      </text>
      <text x={88} y={81} fontSize={18} fontWeight={700} fill={SLATE}>
        b³  =  ( a
      </text>
      <circle cx={197} cy={75} r={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={197} y={81} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_PURPLE}>
        +
      </text>
      <text x={218} y={81} fontSize={18} fontWeight={700} fill={SLATE}>
        b )( a²
      </text>
      <circle cx={331} cy={75} r={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={331} y={81} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_ROSE}>
        −
      </text>
      <text x={352} y={81} fontSize={18} fontWeight={700} fill={SLATE}>
        ab
      </text>
      <circle cx={408} cy={75} r={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={408} y={81} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_TEAL}>
        +
      </text>
      <text x={428} y={81} fontSize={18} fontWeight={700} fill={SLATE}>
        b² )
      </text>

      {/* Alsó sor: a³ − b³ */}
      <rect x={14} y={116} width={472} height={54} rx={10} fill={LIGHT_BG} stroke={BORDER} strokeWidth={1.4} />
      <text x={34} y={149} fontSize={18} fontWeight={700} fill={SLATE}>
        a³
      </text>
      <circle cx={68} cy={143} r={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={68} y={149} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_PURPLE}>
        −
      </text>
      <text x={88} y={149} fontSize={18} fontWeight={700} fill={SLATE}>
        b³  =  ( a
      </text>
      <circle cx={197} cy={143} r={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={197} y={149} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_PURPLE}>
        −
      </text>
      <text x={218} y={149} fontSize={18} fontWeight={700} fill={SLATE}>
        b )( a²
      </text>
      <circle cx={331} cy={143} r={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={331} y={149} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_ROSE}>
        +
      </text>
      <text x={352} y={149} fontSize={18} fontWeight={700} fill={SLATE}>
        ab
      </text>
      <circle cx={408} cy={143} r={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={408} y={149} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_TEAL}>
        +
      </text>
      <text x={428} y={149} fontSize={18} fontWeight={700} fill={SLATE}>
        b² )
      </text>

      {/* Figyelmeztetés: nincs 2-es! */}
      <text x={250} y={193} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        Figyelem: a második zárójelben csak ab áll, NEM 2ab!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. aⁿ − bⁿ általános felbontása
// ─────────────────────────────────────────────────────────────

export function NthPowerDiffDiagram({ maxWidth = 520 }: { maxWidth?: number }) {
  const rows = [
    { n: 'n = 2', left: 'a² − b²', right: '(a − b)(a + b)', count: '2 tag' },
    { n: 'n = 3', left: 'a³ − b³', right: '(a − b)(a² + ab + b²)', count: '3 tag' },
    { n: 'n = 4', left: 'a⁴ − b⁴', right: '(a − b)(a³ + a²b + ab² + b³)', count: '4 tag' },
    { n: 'általánosan', left: 'aⁿ − bⁿ', right: '(a − b)(aⁿ⁻¹ + aⁿ⁻²b + … + abⁿ⁻² + bⁿ⁻¹)', count: 'n tag' },
  ];

  return (
    <svg
      viewBox="0 0 510 210"
      role="img"
      aria-label="Az aⁿ − bⁿ általános szorzattá alakítása n = 2, 3, 4 és általános n esetén"
      style={{ maxWidth }}
    >
      {rows.map((r, i) => {
        const y = 12 + i * 48;
        const isGen = i === 3;
        return (
          <g key={r.n}>
            <rect
              x={12}
              y={y}
              width={486}
              height={38}
              rx={8}
              fill={isGen ? LILAC : LIGHT_BG}
              stroke={isGen ? PURPLE : BORDER}
              strokeWidth={isGen ? 1.8 : 1.2}
            />
            <rect x={20} y={y + 7} width={76} height={24} rx={5} fill={isGen ? PURPLE : INDIGO_BG} />
            <text x={58} y={y + 23} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={isGen ? '#ffffff' : DARK_INDIGO}>
              {r.n}
            </text>
            <text x={108} y={y + 24} fontSize={13.5} fontWeight={700} fill={SLATE}>
              {r.left} =
            </text>
            <text x={174} y={y + 24} fontSize={13} fontWeight={700} fill={isGen ? DARK_PURPLE : DARK_INDIGO}>
              {r.right}
            </text>
            <text x={486} y={y + 23} textAnchor="end" fontSize={11} fontWeight={600} fill={MUTED}>
              {r.count}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Teljes négyzetté alakítás geometriai és lépés sémája
// ─────────────────────────────────────────────────────────────

export function CompleteSquareDiagram({
  bHalfLabel = 'b/2',
  maxWidth = 510,
}: {
  bHalfLabel?: string;
  maxWidth?: number;
}) {
  const x0 = 44;
  const y0 = 38;
  const xLen = 90;
  const hLen = 44;

  return (
    <svg
      viewBox="0 0 500 218"
      role="img"
      aria-label="Teljes négyzetté alakítás geometriai sémája: x² és két (b/2)x sáv kiegészítése a (b/2)² sarokkal"
      style={{ maxWidth }}
    >
      {/* Bal oldali geometriai négyzet */}
      <rect x={x0} y={y0} width={xLen} height={xLen} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <rect x={x0 + xLen} y={y0} width={hLen} height={xLen} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.7} />
      <rect x={x0} y={y0 + xLen} width={xLen} height={hLen} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.7} />
      <rect
        x={x0 + xLen}
        y={y0 + xLen}
        width={hLen}
        height={hLen}
        fill={AMBER_BG}
        stroke={AMBER}
        strokeWidth={1.8}
        strokeDasharray="4 3"
      />

      <text x={x0 + xLen / 2} y={y0 + xLen / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        x²
      </text>
      <text x={x0 + xLen + hLen / 2} y={y0 + xLen / 2 + 5} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>
        ({bHalfLabel})x
      </text>
      <text x={x0 + xLen / 2} y={y0 + xLen + hLen / 2 + 5} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_TEAL}>
        ({bHalfLabel})x
      </text>
      <text x={x0 + xLen + hLen / 2} y={y0 + xLen + hLen / 2 + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        +({bHalfLabel})²
      </text>

      {/* Oldalhosszak */}
      <text x={x0 + xLen / 2} y={y0 - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        x
      </text>
      <text x={x0 + xLen + hLen / 2} y={y0 - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        {bHalfLabel}
      </text>
      <text x={x0 - 14} y={y0 + xLen / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        x
      </text>
      <text x={x0 - 16} y={y0 + xLen + hLen / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        {bHalfLabel}
      </text>

      {/* Jobb oldali 3 lépéses doboz */}
      <g>
        <rect x={212} y={24} width={274} height={46} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
        <text x={226} y={43} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
          1. Felezd meg x együtthatóját: b → {bHalfLabel}
        </text>
        <text x={226} y={60} fontSize={11.5} fill={SLATE}>
          Írd fel a teljes négyzetet: (x + {bHalfLabel})²
        </text>

        <rect x={212} y={82} width={274} height={46} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
        <text x={226} y={101} fontSize={12} fontWeight={700} fill={DARK_AMBER}>
          2. Vond le a hozzáadott sarkot: −({bHalfLabel})²
        </text>
        <text x={226} y={118} fontSize={11.5} fill={SLATE}>
          Így az érték változatlan marad!
        </text>

        <rect x={212} y={140} width={274} height={46} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
        <text x={226} y={159} fontSize={12} fontWeight={700} fill={DARK_TEAL}>
          3. Add hozzá az eredeti + c tagot
        </text>
        <text x={226} y={176} fontSize={12} fontWeight={700} fill={SLATE}>
          x² + bx + c = (x + {bHalfLabel})² − ({bHalfLabel})² + c
        </text>
      </g>

      <text x={111} y={196} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        A szaggatott sarok hiányzik
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Csoportosításos szorzattá alakítás folyamata
// ─────────────────────────────────────────────────────────────

export function GroupingFlowDiagram({
  step1 = 'ax + ay + bx + by',
  step2 = '(ax + ay) + (bx + by)',
  step3 = 'a(x + y) + b(x + y)',
  step4 = '(x + y)(a + b)',
  maxWidth = 480,
}: {
  step1?: string;
  step2?: string;
  step3?: string;
  step4?: string;
  maxWidth?: number;
}) {
  const rows = [
    { label: '4 tagú kifejezés', expr: step1, bg: LIGHT_BG, stroke: BORDER, color: SLATE },
    { label: '2 × 2 csoportba rendezés', expr: step2, bg: INDIGO_BG, stroke: INDIGO, color: DARK_INDIGO },
    { label: 'Kiemelés csoportonként', expr: step3, bg: LILAC, stroke: PURPLE, color: DARK_PURPLE },
    { label: 'Közös zárójel kiemelése', expr: step4, bg: TEAL_BG, stroke: TEAL, color: DARK_TEAL },
  ];

  return (
    <svg
      viewBox="0 0 460 250"
      role="img"
      aria-label="Csoportosításos szorzattá alakítás négy lépése: négy tagból párok, kiemelés, közös zárójel"
      style={{ maxWidth }}
    >
      {rows.map((r, i) => {
        const y = 10 + i * 60;
        return (
          <g key={r.label}>
            <rect x={16} y={y} width={428} height={44} rx={8} fill={r.bg} stroke={r.stroke} strokeWidth={1.6} />
            <text x={30} y={y + 27} fontSize={12} fontWeight={700} fill={MUTED}>
              {r.label}:
            </text>
            <text x={430} y={y + 28} textAnchor="end" fontSize={15} fontWeight={700} fill={r.color}>
              {r.expr}
            </text>
            {i < rows.length - 1 && (
              <g>
                <line x1={230} y1={y + 44} x2={230} y2={y + 57} stroke={SLATE} strokeWidth={1.8} />
                <path d={`M 230 ${y + 58} L 225 ${y + 52} L 235 ${y + 52} Z`} fill={SLATE} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
