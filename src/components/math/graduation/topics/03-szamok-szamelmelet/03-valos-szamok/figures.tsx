/** 3.3 Racionális és irracionális számok, abszolútérték – altéma-specifikus SVG-ábrák. */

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

function fmt(v: number) {
  const r = Math.round(v * 100) / 100;
  return String(r).replace('.', ',').replace('-', '−');
}

// ─────────────────────────────────────────────────────────────
// 1. Valós számok osztályozó fája (tizedes tört alakok szerint)
// ─────────────────────────────────────────────────────────────

export function RealNumberTree({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 245"
      role="img"
      aria-label="Valós számok osztályozása racionális és irracionális számokra a tizedes tört alakjuk alapján"
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {/* Gyökér: Valós számok */}
      <rect x={165} y={10} width={190} height={38} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={260} y={34} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        Valós számok (ℝ)
      </text>

      {/* Ágak a 2. szintre */}
      <path d="M 215 48 L 145 78" stroke={INDIGO} strokeWidth={1.8} fill="none" />
      <path d="M 305 48 L 395 78" stroke={ROSE} strokeWidth={1.8} fill="none" />

      {/* Racionális számok */}
      <rect x={40} y={78} width={210} height={44} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={145} y={97} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Racionális számok (ℚ)
      </text>
      <text x={145} y={114} textAnchor="middle" fontSize={11} fill={SLATE}>
        felírható p/q alakban (p, q ∈ ℤ, q ≠ 0)
      </text>

      {/* Irracionális számok */}
      <rect x={285} y={78} width={215} height={44} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.8} />
      <text x={392} y={97} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        Irracionális számok (ℝ \ ℚ)
      </text>
      <text x={392} y={114} textAnchor="middle" fontSize={11} fill={SLATE}>
        nem írható fel két egész hányadosaként
      </text>

      {/* Ágak a 3. szintre */}
      <path d="M 100 122 L 75 154" stroke={INDIGO} strokeWidth={1.5} fill="none" />
      <path d="M 190 122 L 210 154" stroke={INDIGO} strokeWidth={1.5} fill="none" />
      <path d="M 392 122 L 392 154" stroke={ROSE} strokeWidth={1.5} fill="none" />

      {/* Véges tizedes tört */}
      <rect x={12} y={154} width={128} height={78} rx={7} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={76} y={173} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Véges tizedes tört
      </text>
      <text x={76} y={191} textAnchor="middle" fontSize={11} fill={SLATE}>
        (az egészek is!)
      </text>
      <text x={76} y={209} textAnchor="middle" fontSize={11} fill={MUTED}>
        −3; 0; 0,75; 5/8
      </text>
      <text x={76} y={224} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        √9 = 3
      </text>

      {/* Végtelen szakaszos */}
      <rect x={150} y={154} width={140} height={78} rx={7} fill="#ffffff" stroke={INDIGO} strokeWidth={1.4} />
      <text x={220} y={173} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Végtelen szakaszos
      </text>
      <text x={220} y={191} textAnchor="middle" fontSize={11} fill={SLATE}>
        ismétlődő számjegyblokk
      </text>
      <text x={220} y={209} textAnchor="middle" fontSize={11} fill={MUTED}>
        1/3 = 0,333…
      </text>
      <text x={220} y={224} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        5/6 = 0,8333…
      </text>

      {/* Végtelen nem szakaszos */}
      <rect x={302} y={154} width={204} height={78} rx={7} fill="#ffffff" stroke={ROSE} strokeWidth={1.4} />
      <text x={404} y={173} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Végtelen, nem szakaszos
      </text>
      <text x={404} y={191} textAnchor="middle" fontSize={11} fill={SLATE}>
        nincs ismétlődő periódus
      </text>
      <text x={404} y={209} textAnchor="middle" fontSize={11} fill={MUTED}>
        √2 ≈ 1,4142…; π ≈ 3,1415…
      </text>
      <text x={404} y={224} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        0,1010010001…
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Véges vs. végtelen szakaszos tizedes tört (nevező prímtényezői)
// ─────────────────────────────────────────────────────────────

export function DecimalDenominatorSplit({ maxWidth = 500 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 500 205"
      role="img"
      aria-label="Egyszerűsített tört tizedes alakja a nevező prímtényezői alapján"
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {/* Felső lépés */}
      <rect x={110} y={8} width={280} height={36} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={250} y={31} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        1. Egyszerűsítsd a p/q törtet (lnko = 1)!
      </text>

      <path d="M 180 44 L 125 72" stroke={INDIGO} strokeWidth={1.8} fill="none" />
      <path d="M 320 44 L 375 72" stroke={ROSE} strokeWidth={1.8} fill="none" />

      {/* Bal ág: csak 2 és 5 */}
      <rect x={14} y={72} width={224} height={122} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={126} y={93} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Nevező prímtényezői CSAK 2 és 5
      </text>
      <text x={126} y={111} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PURPLE}>
        → Véges tizedes tört
      </text>
      <line x1={30} y1={120} x2={222} y2={120} stroke={GRID} strokeWidth={1.2} />
      <text x={126} y={139} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        3/8 = 3 / 2³ = 0,375
      </text>
      <text x={126} y={158} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        7/20 = 7 / (2² · 5) = 0,35
      </text>
      <text x={126} y={177} textAnchor="middle" fontSize={11} fill={MUTED}>
        9/12 = 3/4 = 0,75 (előbb egyszerűsíts!)
      </text>

      {/* Jobb ág: más prím is */}
      <rect x={262} y={72} width={224} height={122} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} />
      <text x={374} y={93} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        Van 2-től és 5-től különböző prím
      </text>
      <text x={374} y={111} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={ROSE}>
        → Végtelen szakaszos
      </text>
      <line x1={278} y1={120} x2={470} y2={120} stroke="#fecdd3" strokeWidth={1.2} />
      <text x={374} y={139} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        1/3 → 3-as prím → 0,333…
      </text>
      <text x={374} y={158} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        5/6 = 5/(2·3) → 0,8333… (vegyes)
      </text>
      <text x={374} y={177} textAnchor="middle" fontSize={11} fill={MUTED}>
        1/7 → 0,142857142857…
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. √2 megszerkesztése a számegyenesen (egységnégyzet + körív)
// ─────────────────────────────────────────────────────────────

export function SqrtTwoConstruction({ maxWidth = 440 }: { maxWidth?: number }) {
  // Egység: 110 px; origó: (70, 165)
  const ox = 70;
  const oy = 165;
  const u = 110;
  const r = Math.SQRT2 * u; // ~155.56
  const sqrt2x = ox + r;
  return (
    <svg
      viewBox="0 0 440 215"
      role="img"
      aria-label="A négyzetgyök 2 megszerkesztése a számegyenesen egységnégyzet átlójával és körívvel"
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {/* Számegyenes */}
      <line x1={24} y1={oy} x2={415} y2={oy} stroke={SLATE} strokeWidth={2} />
      <polygon points="415,165 405,160 405,170" fill={SLATE} />

      {/* Egységnégyzet */}
      <rect x={ox} y={oy - u} width={u} height={u} fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={1.6} />

      {/* Magyar derékszög-jelölés (negyedkörív + pont) az (1, 0) csúcsnál */}
      <path d={`M ${ox + u - 18} ${oy} A 18 18 0 0 1 ${ox + u} ${oy - 18}`} fill="none" stroke={INDIGO} strokeWidth={1.4} />
      <circle cx={ox + u - 7} cy={oy - 7} r={2.2} fill={INDIGO} />

      {/* Átló: √2 */}
      <line x1={ox} y1={oy} x2={ox + u} y2={oy - u} stroke={PURPLE} strokeWidth={2.4} />
      <text x={ox + u * 0.43} y={oy - u * 0.56} fontSize={13} fontWeight={700} fill={DARK_PURPLE} transform={`rotate(-45 ${ox + u * 0.43} ${oy - u * 0.56})`}>
        d = √(1² + 1²) = √2
      </text>

      {/* Oldalhosszak */}
      <text x={ox + u / 2} y={oy + 18} textAnchor="middle" fontSize={12} fill={DARK_INDIGO} fontWeight={600}>
        1
      </text>
      <text x={ox + u + 12} y={oy - u / 2 + 4} textAnchor="middle" fontSize={12} fill={DARK_INDIGO} fontWeight={600}>
        1
      </text>

      {/* Körív: középpont (ox, oy), sugár r, (ox+u, oy-u)-tól (sqrt2x, oy)-ig */}
      <path
        d={`M ${ox + u} ${oy - u} A ${r} ${r} 0 0 1 ${sqrt2x} ${oy}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={2}
        strokeDasharray="6 4"
      />
      <text x={ox + u + 44} y={oy - 62} fontSize={11.5} fill={ROSE} fontWeight={600}>
        körív (r = √2)
      </text>

      {/* Osztópontok: 0, 1, 2, 3 */}
      {[0, 1, 2, 3].map((k) => {
        const px = ox + k * u;
        return (
          <g key={k}>
            <line x1={px} y1={oy - 6} x2={px} y2={oy + 6} stroke={SLATE} strokeWidth={1.8} />
            <text x={px} y={oy + 24} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>
              {k}
            </text>
          </g>
        );
      })}

      {/* √2 pont kiemelve */}
      <circle cx={sqrt2x} cy={oy} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={sqrt2x} y={oy + 38} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        √2 ≈ 1,414
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Abszolútérték mint távolság a számegyenesen (|x| és |x − a|)
// ─────────────────────────────────────────────────────────────

export function AbsDistanceLine({
  center = 2,
  dist = 3,
  maxWidth = 480,
}: {
  center?: number;
  dist?: number;
  maxWidth?: number;
}) {
  const minVal = Math.min(-4, center - dist - 1);
  const maxVal = Math.max(6, center + dist + 1);
  const padL = 34;
  const padR = 34;
  const w = 480;
  const xOf = (v: number) => padL + ((v - minVal) / (maxVal - minVal)) * (w - padL - padR);
  const y1 = 56;
  const y2 = 148;
  const ticks: number[] = [];
  for (let v = minVal; v <= maxVal; v++) ticks.push(v);

  return (
    <svg
      viewBox={`0 0 ${w} 195`}
      role="img"
      aria-label={`Abszolútérték mint távolság a számegyenesen: |x| a 0-tól, |x − ${fmt(center)}| a ${fmt(center)}-től mért távolság`}
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {/* Felső tengely: |x| = 3 */}
      <text x={14} y={18} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        |x|: távolság a 0-tól
      </text>
      <line x1={18} y1={y1} x2={w - 14} y2={y1} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${w - 14},${y1} ${w - 23},${y1 - 4.5} ${w - 23},${y1 + 4.5}`} fill={SLATE} />
      {ticks.map((v) => (
        <g key={`t1-${v}`}>
          <line x1={xOf(v)} y1={y1 - 4} x2={xOf(v)} y2={y1 + 4} stroke={MUTED} strokeWidth={1.2} />
          <text x={xOf(v)} y={y1 + 19} textAnchor="middle" fontSize={11} fill={v === 0 ? DARK_PURPLE : MUTED} fontWeight={v === 0 ? 700 : 400}>
            {fmt(v)}
          </text>
        </g>
      ))}
      {/* Ívek 0-tól -3-ig és +3-ig */}
      <path d={`M ${xOf(0)} ${y1 - 6} Q ${(xOf(0) + xOf(-3)) / 2} ${y1 - 36} ${xOf(-3)} ${y1 - 6}`} fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={(xOf(0) + xOf(-3)) / 2} y={y1 - 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        |−3| = 3
      </text>
      <path d={`M ${xOf(0)} ${y1 - 6} Q ${(xOf(0) + xOf(3)) / 2} ${y1 - 36} ${xOf(3)} ${y1 - 6}`} fill="none" stroke={INDIGO} strokeWidth={2} />
      <text x={(xOf(0) + xOf(3)) / 2} y={y1 - 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        |3| = 3
      </text>
      <circle cx={xOf(-3)} cy={y1} r={4.5} fill={PURPLE} />
      <circle cx={xOf(0)} cy={y1} r={4} fill={SLATE} />
      <circle cx={xOf(3)} cy={y1} r={4.5} fill={INDIGO} />

      {/* Alsó tengely: |x - center| = dist */}
      <text x={14} y={110} fontSize={12} fontWeight={700} fill={ROSE}>
        |x − {fmt(center)}|: távolság a {fmt(center)}-től (itt d = {fmt(dist)})
      </text>
      <line x1={18} y1={y2} x2={w - 14} y2={y2} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${w - 14},${y2} ${w - 23},${y2 - 4.5} ${w - 23},${y2 + 4.5}`} fill={SLATE} />
      {ticks.map((v) => (
        <g key={`t2-${v}`}>
          <line x1={xOf(v)} y1={y2 - 4} x2={xOf(v)} y2={y2 + 4} stroke={MUTED} strokeWidth={1.2} />
          <text x={xOf(v)} y={y2 + 19} textAnchor="middle" fontSize={11} fill={v === center ? ROSE : MUTED} fontWeight={v === center ? 700 : 400}>
            {fmt(v)}
          </text>
        </g>
      ))}
      <path d={`M ${xOf(center)} ${y2 - 6} Q ${(xOf(center) + xOf(center - dist)) / 2} ${y2 - 36} ${xOf(center - dist)} ${y2 - 6}`} fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={(xOf(center) + xOf(center - dist)) / 2} y={y2 - 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        −{fmt(dist)}
      </text>
      <path d={`M ${xOf(center)} ${y2 - 6} Q ${(xOf(center) + xOf(center + dist)) / 2} ${y2 - 36} ${xOf(center + dist)} ${y2 - 6}`} fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={(xOf(center) + xOf(center + dist)) / 2} y={y2 - 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        +{fmt(dist)}
      </text>
      <circle cx={xOf(center - dist)} cy={y2} r={4.5} fill={PURPLE} />
      <circle cx={xOf(center)} cy={y2} r={4.5} fill={ROSE} />
      <circle cx={xOf(center + dist)} cy={y2} r={4.5} fill={PURPLE} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. |x − a| = r és |x − a| < r megoldáshalmaza számegyenesen
// ─────────────────────────────────────────────────────────────

export function AbsEquationInequalityLine({
  a = 3,
  r = 2,
  mode = 'both',
  maxWidth = 480,
}: {
  a?: number;
  r?: number;
  mode?: 'both' | 'lt' | 'ge';
  maxWidth?: number;
}) {
  const minVal = a - r - 2;
  const maxVal = a + r + 2;
  const w = 480;
  const pad = 34;
  const xOf = (v: number) => pad + ((v - minVal) / (maxVal - minVal)) * (w - 2 * pad);
  const ticks: number[] = [];
  for (let v = minVal; v <= maxVal; v++) ticks.push(v);
  const height = mode === 'both' ? 185 : 96;
  const aStr = a >= 0 ? `x − ${fmt(a)}` : `x + ${fmt(-a)}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${height}`}
      role="img"
      aria-label={`Abszolútértékes egyenlet és egyenlőtlenség megoldáshalmaza a számegyenesen: középpont ${fmt(a)}, sugár ${fmt(r)}`}
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {mode === 'both' && (
        <g>
          <text x={14} y={20} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
            |{aStr}| = {fmt(r)} → két pont: x₁ = {fmt(a - r)}, x₂ = {fmt(a + r)}
          </text>
          <line x1={18} y1={52} x2={w - 14} y2={52} stroke={SLATE} strokeWidth={1.8} />
          <polygon points={`${w - 14},52 ${w - 23},47.5 ${w - 23},56.5`} fill={SLATE} />
          {ticks.map((v) => (
            <g key={`eq-${v}`}>
              <line x1={xOf(v)} y1={48} x2={xOf(v)} y2={56} stroke={MUTED} strokeWidth={1.2} />
              <text x={xOf(v)} y={72} textAnchor="middle" fontSize={11} fill={MUTED}>
                {fmt(v)}
              </text>
            </g>
          ))}
          <line x1={xOf(a - r)} y1={35} x2={xOf(a)} y2={35} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="3 3" />
          <line x1={xOf(a)} y1={35} x2={xOf(a + r)} y2={35} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="3 3" />
          <text x={(xOf(a - r) + xOf(a)) / 2} y={31} textAnchor="middle" fontSize={10.5} fill={INDIGO} fontWeight={600}>
            r = {fmt(r)}
          </text>
          <text x={(xOf(a) + xOf(a + r)) / 2} y={31} textAnchor="middle" fontSize={10.5} fill={INDIGO} fontWeight={600}>
            r = {fmt(r)}
          </text>
          <circle cx={xOf(a)} cy={52} r={3.5} fill={ROSE} />
          <circle cx={xOf(a - r)} cy={52} r={5.5} fill={PURPLE} />
          <circle cx={xOf(a + r)} cy={52} r={5.5} fill={PURPLE} />
        </g>
      )}

      {(mode === 'both' || mode === 'lt') && (
        <g transform={mode === 'both' ? 'translate(0, 92)' : 'translate(0, 2)'}>
          <text x={14} y={20} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
            |{aStr}| &lt; {fmt(r)} → nyílt intervallum: ({fmt(a - r)}; {fmt(a + r)})
          </text>
          <line x1={18} y1={52} x2={w - 14} y2={52} stroke={SLATE} strokeWidth={1.8} />
          <polygon points={`${w - 14},52 ${w - 23},47.5 ${w - 23},56.5`} fill={SLATE} />
          <line x1={xOf(a - r)} y1={52} x2={xOf(a + r)} y2={52} stroke={PURPLE} strokeWidth={5.5} />
          {ticks.map((v) => (
            <g key={`lt-${v}`}>
              <line x1={xOf(v)} y1={48} x2={xOf(v)} y2={56} stroke={MUTED} strokeWidth={1.2} />
              <text x={xOf(v)} y={72} textAnchor="middle" fontSize={11} fill={MUTED}>
                {fmt(v)}
              </text>
            </g>
          ))}
          <circle cx={xOf(a)} cy={52} r={3.5} fill={ROSE} />
          <circle cx={xOf(a - r)} cy={52} r={5.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
          <circle cx={xOf(a + r)} cy={52} r={5.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
        </g>
      )}

      {mode === 'ge' && (
        <g transform="translate(0, 2)">
          <text x={14} y={20} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
            |{aStr}| ≥ {fmt(r)} → (−∞; {fmt(a - r)}] ∪ [{fmt(a + r)}; +∞)
          </text>
          <line x1={18} y1={52} x2={w - 14} y2={52} stroke={SLATE} strokeWidth={1.8} />
          <polygon points={`${w - 14},52 ${w - 23},47.5 ${w - 23},56.5`} fill={SLATE} />
          <line x1={22} y1={52} x2={xOf(a - r)} y2={52} stroke={PURPLE} strokeWidth={5.5} />
          <line x1={xOf(a + r)} y1={52} x2={w - 22} y2={52} stroke={PURPLE} strokeWidth={5.5} />
          {ticks.map((v) => (
            <g key={`ge-${v}`}>
              <line x1={xOf(v)} y1={48} x2={xOf(v)} y2={56} stroke={MUTED} strokeWidth={1.2} />
              <text x={xOf(v)} y={72} textAnchor="middle" fontSize={11} fill={MUTED}>
                {fmt(v)}
              </text>
            </g>
          ))}
          <circle cx={xOf(a)} cy={52} r={3.5} fill={ROSE} />
          <circle cx={xOf(a - r)} cy={52} r={5.5} fill={PURPLE} />
          <circle cx={xOf(a + r)} cy={52} r={5.5} fill={PURPLE} />
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Szakaszos tizedes tört átírásának eltolásos sémája (10^k·x − x)
// ─────────────────────────────────────────────────────────────

export function PeriodicShiftDiagram({ maxWidth = 490 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 490 190"
      role="img"
      aria-label="Szakaszos tizedes tört átírása tört alakba 10 hatványaival való eltolással és kivonással"
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {/* Bal panel: tiszta szakaszos */}
      <rect x={10} y={10} width={225} height={170} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={122} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Tiszta szakaszos: x = 0,2727…
      </text>
      <text x={24} y={62} fontSize={12.5} fontFamily="monospace" fill={SLATE}>
        100x = 27,
      </text>
      <rect x={104} y={48} width={68} height={20} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={138} y={62} textAnchor="middle" fontSize={12.5} fontFamily="monospace" fill={DARK_PURPLE} fontWeight={700}>
        2727…
      </text>

      <text x={24} y={90} fontSize={12.5} fontFamily="monospace" fill={SLATE}>
        {'  '}1x = {' '}0,
      </text>
      <rect x={104} y={76} width={68} height={20} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={138} y={90} textAnchor="middle" fontSize={12.5} fontFamily="monospace" fill={DARK_PURPLE} fontWeight={700}>
        2727…
      </text>

      <line x1={22} y1={104} x2={220} y2={104} stroke={SLATE} strokeWidth={1.6} />
      <text x={188} y={84} fontSize={11} fontWeight={700} fill={ROSE}>
        kiesik!
      </text>
      <text x={24} y={125} fontSize={12.5} fontFamily="monospace" fontWeight={700} fill={DARK_INDIGO}>
        {' '}99x = 27
      </text>
      <text x={122} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        x = 27/99 = 3/11
      </text>

      {/* Jobb panel: vegyes szakaszos */}
      <rect x={252} y={10} width={228} height={170} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} />
      <text x={366} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        Vegyes szakaszos: x = 0,1666…
      </text>
      <text x={264} y={62} fontSize={12.5} fontFamily="monospace" fill={SLATE}>
        100x = 16,
      </text>
      <rect x={346} y={48} width={66} height={20} rx={4} fill="#ffe4e6" stroke={ROSE} strokeWidth={1.2} />
      <text x={379} y={62} textAnchor="middle" fontSize={12.5} fontFamily="monospace" fill={ROSE} fontWeight={700}>
        6666…
      </text>

      <text x={264} y={90} fontSize={12.5} fontFamily="monospace" fill={SLATE}>
        {' '}10x = {' '}1,
      </text>
      <rect x={346} y={76} width={66} height={20} rx={4} fill="#ffe4e6" stroke={ROSE} strokeWidth={1.2} />
      <text x={379} y={90} textAnchor="middle" fontSize={12.5} fontFamily="monospace" fill={ROSE} fontWeight={700}>
        6666…
      </text>

      <line x1={264} y1={104} x2={466} y2={104} stroke={SLATE} strokeWidth={1.6} />
      <text x={436} y={84} fontSize={11} fontWeight={700} fill={ROSE}>
        kiesik!
      </text>
      <text x={264} y={125} fontSize={12.5} fontFamily="monospace" fontWeight={700} fill={SLATE}>
        {' '}90x = 16 − 1 = 15
      </text>
      <text x={366} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        x = 15/90 = 1/6
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. √2 irracionalitásának indirekt bizonyítási láncolata
// ─────────────────────────────────────────────────────────────

export function SqrtTwoProofChain({ maxWidth = 520 }: { maxWidth?: number }) {
  const steps = [
    { x: 12, y: 12, w: 152, title: '1. Indirekt feltevés', sub: '√2 = p/q, lnko(p,q) = 1', fill: LILAC, stroke: PURPLE, text: DARK_PURPLE },
    { x: 184, y: 12, w: 152, title: '2. Négyzetre emelés', sub: '2 = p²/q² ⇒ p² = 2q²', fill: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { x: 356, y: 12, w: 152, title: '3. p páros', sub: '2 | p² ⇒ 2 | p ⇒ p = 2k', fill: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { x: 356, y: 112, w: 152, title: '4. Visszahelyettesítés', sub: '4k² = 2q² ⇒ q² = 2k²', fill: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { x: 184, y: 112, w: 152, title: '5. q is páros', sub: '2 | q² ⇒ 2 | q', fill: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { x: 12, y: 112, w: 152, title: '6. Ellentmondás!', sub: '2 | p és 2 | q, de lnko=1', fill: '#fff1f2', stroke: ROSE, text: ROSE },
  ];

  return (
    <svg
      viewBox="0 0 520 184"
      role="img"
      aria-label="A négyzetgyök 2 irracionalitásának indirekt bizonyítási lánca hat lépésben"
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {steps.map((s, i) => (
        <g key={i}>
          <rect x={s.x} y={s.y} width={s.w} height={58} rx={8} fill={s.fill} stroke={s.stroke} strokeWidth={1.7} />
          <text x={s.x + s.w / 2} y={s.y + 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={s.text}>
            {s.title}
          </text>
          <text x={s.x + s.w / 2} y={s.y + 44} textAnchor="middle" fontSize={11} fill={SLATE}>
            {s.sub}
          </text>
        </g>
      ))}

      {/* Nyilak: 1->2, 2->3, 3->4, 4->5, 5->6 */}
      <path d="M 164 41 L 182 41" stroke={SLATE} strokeWidth={1.8} />
      <polygon points="184,41 177,37 177,45" fill={SLATE} />

      <path d="M 336 41 L 354 41" stroke={SLATE} strokeWidth={1.8} />
      <polygon points="356,41 349,37 349,45" fill={SLATE} />

      <path d="M 432 70 L 432 108" stroke={SLATE} strokeWidth={1.8} />
      <polygon points="432,112 428,104 436,104" fill={SLATE} />

      <path d="M 356 141 L 338 141" stroke={SLATE} strokeWidth={1.8} />
      <polygon points="336,141 343,137 343,145" fill={SLATE} />

      <path d="M 184 141 L 166 141" stroke={ROSE} strokeWidth={1.8} />
      <polygon points="164,141 171,137 171,145" fill={ROSE} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Műveletek racionális és irracionális számokkal (táblázat)
// ─────────────────────────────────────────────────────────────

export function RatIrratOpsTable({ maxWidth = 510 }: { maxWidth?: number }) {
  const rows = [
    { op: 'q + α  (q ∈ ℚ, α ∉ ℚ)', res: 'MINDIG irracionális', ex: '3 + √2 ∉ ℚ', always: true },
    { op: 'q · α  (q ∈ ℚ, q ≠ 0, α ∉ ℚ)', res: 'MINDIG irracionális', ex: '5 · √2 ∉ ℚ (de 0 · √2 = 0!)', always: true },
    { op: 'α + β  (α, β ∉ ℚ)', res: 'Lehet racionális is!', ex: '√2 + (−√2) = 0 ∈ ℚ', always: false },
    { op: 'α · β  (α, β ∉ ℚ)', res: 'Lehet racionális is!', ex: '√2 · √8 = 4 ∈ ℚ', always: false },
    { op: 'α / β  (α, β ∉ ℚ)', res: 'Lehet racionális is!', ex: '√18 / √2 = 3 ∈ ℚ', always: false },
  ];

  return (
    <svg
      viewBox="0 0 510 218"
      role="img"
      aria-label="Műveletek racionális és irracionális számokkal: mikor mindig irracionális és mikor lehet racionális az eredmény"
      style={{ maxWidth, width: '100%', height: 'auto' }}
    >
      {/* Fejléc */}
      <rect x={8} y={8} width={494} height={32} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={96} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Művelet
      </text>
      <text x={265} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Eredmény típusa
      </text>
      <text x={422} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Példa / ellenpélda
      </text>

      {rows.map((r, i) => {
        const y = 44 + i * 33;
        return (
          <g key={i}>
            <rect
              x={8}
              y={y}
              width={494}
              height={30}
              rx={5}
              fill={r.always ? INDIGO_BG : '#fff1f2'}
              fillOpacity={0.7}
              stroke={GRID}
              strokeWidth={1}
            />
            <text x={18} y={y + 19} fontSize={11.5} fontWeight={600} fill={SLATE}>
              {r.op}
            </text>
            <text x={265} y={y + 19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={r.always ? DARK_INDIGO : ROSE}>
              {r.res}
            </text>
            <text x={494} y={y + 19} textAnchor="end" fontSize={11} fill={MUTED}>
              {r.ex}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
