/** 6.4 Másodfokú egyenlőtlenségek – altéma-specifikus SVG-ábrák (0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

// ─────────────────────────────────────────────────────────────
// 1. Parabola nyílásiránya (a > 0 vs a < 0) és előjeltartományok
// ─────────────────────────────────────────────────────────────

export function ParabolaDirectionSign() {
  const W = 540;
  const H = 225;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Parabola nyílásiránya: a > 0 esetén felfelé nyíló (kívül pozitív, belül negatív), a < 0 esetén lefelé nyíló (belül pozitív, kívül negatív)"
    >
      {/* Bal panel: a > 0 */}
      <rect x={10} y={10} width={250} height={205} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={22} y={20} width={226} height={26} rx={7} fill={INDIGO_BG} />
      <text x={135} y={37} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        a &gt; 0 (felfelé nyíló parabola)
      </text>

      {/* x-tengely bal */}
      <line x1={28} y1={122} x2={242} y2={122} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="247,122 239,118 239,126" fill={SLATE} />
      <text x={248} y={136} textAnchor="end" fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Pozitív tartományok színezése (fölött) */}
      <rect x={32} y={56} width={53} height={66} fill={TEAL_BG} opacity={0.45} rx={4} />
      <rect x={185} y={56} width={53} height={66} fill={TEAL_BG} opacity={0.45} rx={4} />
      {/* Negatív tartomány színezése (alatt) */}
      <rect x={85} y={122} width={100} height={62} fill={ROSE_BG} opacity={0.55} rx={4} />

      {/* Felfelé nyíló parabola: csúcs (135, 174), gyökök (85, 122) és (185, 122) */}
      <path
        d="M 55 55 Q 135 293 215 55"
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.8}
        strokeLinecap="round"
      />

      {/* Gyökök */}
      <circle cx={85} cy={122} r={4.5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.4} />
      <circle cx={185} cy={122} r={4.5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.4} />
      <text x={80} y={138} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        x₁
      </text>
      <text x={190} y={138} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        x₂
      </text>

      {/* + / - jelek */}
      <text x={52} y={95} textAnchor="middle" fontSize={18} fontWeight={800} fill={TEAL}>
        +
      </text>
      <text x={135} y={154} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>
        −
      </text>
      <text x={218} y={95} textAnchor="middle" fontSize={18} fontWeight={800} fill={TEAL}>
        +
      </text>

      <text x={135} y={204} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Kívül pozitív (+), gyökök között negatív (−)
      </text>

      {/* Jobb panel: a < 0 */}
      <rect x={280} y={10} width={250} height={205} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <rect x={292} y={20} width={226} height={26} rx={7} fill={LILAC} />
      <text x={405} y={37} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        a &lt; 0 (lefelé nyíló parabola)
      </text>

      {/* x-tengely jobb */}
      <line x1={298} y1={122} x2={512} y2={122} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="517,122 509,118 509,126" fill={SLATE} />
      <text x={518} y={136} textAnchor="end" fontSize={11} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Pozitív tartomány (belül fölött) */}
      <rect x={355} y={60} width={100} height={62} fill={TEAL_BG} opacity={0.5} rx={4} />
      {/* Negatív tartományok (kívül alatt) */}
      <rect x={302} y={122} width={53} height={62} fill={ROSE_BG} opacity={0.5} rx={4} />
      <rect x={455} y={122} width={53} height={62} fill={ROSE_BG} opacity={0.5} rx={4} />

      {/* Lefelé nyíló parabola: gyökök (355, 122) és (455, 122) */}
      <path
        d="M 325 186 Q 405 -52 485 186"
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.8}
        strokeLinecap="round"
      />

      {/* Gyökök */}
      <circle cx={355} cy={122} r={4.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.4} />
      <circle cx={455} cy={122} r={4.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.4} />
      <text x={350} y={114} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        x₁
      </text>
      <text x={460} y={114} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        x₂
      </text>

      {/* + / - jelek */}
      <text x={322} y={158} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>
        −
      </text>
      <text x={405} y={96} textAnchor="middle" fontSize={18} fontWeight={800} fill={TEAL}>
        +
      </text>
      <text x={488} y={158} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>
        −
      </text>

      <text x={405} y={204} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Gyökök között pozitív (+), kívül negatív (−)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. D > 0 megoldáshalmaz számegyenesen (közöttük vs kívülük)
// ─────────────────────────────────────────────────────────────

export interface TwoRootsIntervalLineProps {
  x1?: number;
  x2?: number;
  from?: number;
  to?: number;
  title?: string;
}

export function TwoRootsIntervalLine({
  x1 = -2,
  x2 = 3,
  from = -5,
  to = 6,
  title = 'D > 0: megoldáshalmaz a számegyenesen (x² − x − 6)',
}: TwoRootsIntervalLineProps) {
  const W = 540;
  const H = 198;
  const padX = 48;
  const span = to - from;
  const toX = (v: number) => padX + ((v - from) / span) * (W - 2 * padX);
  const ticks: number[] = [];
  for (let t = Math.ceil(from); t <= Math.floor(to); t++) ticks.push(t);

  const px1 = toX(x1);
  const px2 = toX(x2);
  const y1 = 80;
  const y2 = 152;
  const fmt = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label={`${title}: gyökök ${fmt(x1)} és ${fmt(x2)}, közöttük nyílt intervallum, kívülük zárt félegyenesek uniója`}
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Felső sor: < 0 → közöttük (nyílt) */}
      <text x={padX} y={48} fontSize={11.5} fontWeight={700} fill={ROSE}>
        (x − {fmt(x2)})(x {x1 < 0 ? `+ ${Math.abs(x1)}` : `− ${x1}`}) &lt; 0  →  gyökök között: ]{fmt(x1)}; {fmt(x2)}[
      </text>
      <line x1={padX - 16} y1={y1} x2={W - padX + 18} y2={y1} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - padX + 24},${y1} ${W - padX + 15},${y1 - 4} ${W - padX + 15},${y1 + 4}`} fill={SLATE} />
      {/* Kiemelt belső szakasz */}
      <line x1={px1} y1={y1} x2={px2} y2={y1} stroke={ROSE} strokeWidth={6} opacity={0.85} />
      {ticks.map((t) => (
        <g key={`t1-${t}`}>
          <line x1={toX(t)} y1={y1 - 4} x2={toX(t)} y2={y1 + 4} stroke={SLATE} strokeWidth={1.2} />
          <text x={toX(t)} y={y1 + 19} textAnchor="middle" fontSize={10.5} fill={t === x1 || t === x2 ? ROSE : MUTED} fontWeight={t === x1 || t === x2 ? 700 : 400}>
            {fmt(t)}
          </text>
        </g>
      ))}
      {/* Üres karikák */}
      <circle cx={px1} cy={y1} r={6} fill="#ffffff" stroke={ROSE} strokeWidth={2.5} />
      <circle cx={px2} cy={y1} r={6} fill="#ffffff" stroke={ROSE} strokeWidth={2.5} />

      {/* Alsó sor: ≥ 0 → kívülük (zárt) */}
      <text x={padX} y={122} fontSize={11.5} fontWeight={700} fill={TEAL}>
        (x − {fmt(x2)})(x {x1 < 0 ? `+ ${Math.abs(x1)}` : `− ${x1}`}) ≥ 0  →  gyökökön kívül: ]−∞; {fmt(x1)}] ∪ [{fmt(x2)}; +∞[
      </text>
      <line x1={padX - 16} y1={y2} x2={W - padX + 18} y2={y2} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - padX + 24},${y2} ${W - padX + 15},${y2 - 4} ${W - padX + 15},${y2 + 4}`} fill={SLATE} />
      {/* Kiemelt külső félegyenesek */}
      <line x1={padX - 14} y1={y2} x2={px1} y2={y2} stroke={TEAL} strokeWidth={6} opacity={0.85} />
      <line x1={px2} y1={y2} x2={W - padX + 12} y2={y2} stroke={TEAL} strokeWidth={6} opacity={0.85} />
      {ticks.map((t) => (
        <g key={`t2-${t}`}>
          <line x1={toX(t)} y1={y2 - 4} x2={toX(t)} y2={y2 + 4} stroke={SLATE} strokeWidth={1.2} />
          <text x={toX(t)} y={y2 + 19} textAnchor="middle" fontSize={10.5} fill={t === x1 || t === x2 ? TEAL : MUTED} fontWeight={t === x1 || t === x2 ? 700 : 400}>
            {fmt(t)}
          </text>
        </g>
      ))}
      {/* Teli karikák */}
      <circle cx={px1} cy={y2} r={6} fill={TEAL} stroke={TEAL} strokeWidth={2} />
      <circle cx={px2} cy={y2} r={6} fill={TEAL} stroke={TEAL} strokeWidth={2} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. D = 0 különleges esetei (érinti az x-tengelyt: mind a 4 reláció)
// ─────────────────────────────────────────────────────────────

export function DoubleRootFourCases() {
  const W = 540;
  const H = 250;
  const cards = [
    { rel: '(x − 2)² > 0', sol: 'x ∈ ℝ \\ {2}', note: 'A 2-t kizárjuk', color: TEAL, bg: TEAL_BG, dotFill: '#ffffff', lineColor: TEAL, fullLine: true },
    { rel: '(x − 2)² ≥ 0', sol: 'x ∈ ℝ', note: 'Minden valós szám', color: INDIGO, bg: INDIGO_BG, dotFill: INDIGO, lineColor: INDIGO, fullLine: true },
    { rel: '(x − 2)² < 0', sol: '∅ (nincs megoldás)', note: 'Soha nem negatív', color: ROSE, bg: ROSE_BG, dotFill: '#ffffff', lineColor: 'none', fullLine: false },
    { rel: '(x − 2)² ≤ 0', sol: 'x = 2 (egyetlen pont)', note: 'Csak az érintési pont', color: AMBER, bg: AMBER_BG, dotFill: AMBER, lineColor: 'none', fullLine: false },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Kettős gyök (D = 0) négy esete az (x − 2)² parabolán: > 0 esetén ℝ kivéve 2, ≥ 0 esetén ℝ, < 0 esetén üres halmaz, ≤ 0 esetén csak x = 2"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        D = 0: a parabola érinti az x-tengelyt (a &gt; 0, példa: (x − 2)²)
      </text>

      {cards.map((c, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = 14 + col * 260;
        const cy = 34 + row * 106;
        const cw = 252;
        const ch = 96;
        const axisY = cy + 62;
        const midX = cx + 126;

        return (
          <g key={c.rel}>
            <rect x={cx} y={cy} width={cw} height={ch} rx={10} fill="#f8fafc" stroke={c.color} strokeWidth={1.5} />
            <rect x={cx + 8} y={cy + 7} width={114} height={22} rx={6} fill={c.bg} />
            <text x={cx + 65} y={cy + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c.color}>
              {c.rel}
            </text>
            <text x={cx + 132} y={cy + 22} fontSize={11.5} fontWeight={700} fill={SLATE}>
              {c.sol}
            </text>

            {/* Kis x-tengely */}
            <line x1={cx + 22} y1={axisY} x2={cx + cw - 22} y2={axisY} stroke={SLATE} strokeWidth={1.3} />
            {c.fullLine && (
              <line x1={cx + 26} y1={axisY} x2={cx + cw - 26} y2={axisY} stroke={c.lineColor} strokeWidth={4.5} opacity={0.45} />
            )}

            {/* Érintő parabola */}
            <path
              d={`M ${midX - 42} ${axisY - 26} Q ${midX} ${axisY + 26} ${midX + 42} ${axisY - 26}`}
              fill="none"
              stroke={INDIGO}
              strokeWidth={2}
              opacity={0.7}
            />

            {/* Érintési pont x = 2 */}
            <circle cx={midX} cy={axisY} r={5} fill={c.dotFill} stroke={c.color} strokeWidth={2.2} />
            <text x={midX} y={axisY + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
              2
            </text>
            <text x={cx + cw - 12} y={cy + ch - 8} textAnchor="end" fontSize={10} fill={MUTED}>
              {c.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. D < 0 különleges esetei (minden valós szám vs üres halmaz)
// ─────────────────────────────────────────────────────────────

export function NoRealRootsCases() {
  const W = 540;
  const H = 218;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Nincs valós gyök (D < 0): ha a > 0, a parabola végig az x-tengely fölött van (mindig pozitív); ha a < 0, végig alatta van (mindig negatív)"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        D &lt; 0: a parabola nem metszi az x-tengelyt (állandó előjel!)
      </text>

      {/* Bal: a > 0 */}
      <rect x={12} y={32} width={250} height={176} rx={12} fill="#f8fafc" stroke={TEAL} strokeWidth={1.5} />
      <rect x={24} y={42} width={226} height={24} rx={6} fill={TEAL_BG} />
      <text x={137} y={58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        a &gt; 0 és D &lt; 0  (pl. x² + 2x + 5)
      </text>

      <line x1={30} y1={134} x2={244} y2={134} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="249,134 241,130 241,138" fill={SLATE} />
      <path d="M 72 74 Q 137 154 202 74" fill="none" stroke={TEAL} strokeWidth={2.8} strokeLinecap="round" />
      <text x={137} y={96} textAnchor="middle" fontSize={15} fontWeight={800} fill={TEAL}>
        + + +
      </text>
      <text x={137} y={160} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        &gt; 0 vagy ≥ 0  ⇒  x ∈ ℝ
      </text>
      <text x={137} y={180} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        &lt; 0 vagy ≤ 0  ⇒  ∅ (nincs megoldás)
      </text>

      {/* Jobb: a < 0 */}
      <rect x={278} y={32} width={250} height={176} rx={12} fill="#f8fafc" stroke={ROSE} strokeWidth={1.5} />
      <rect x={290} y={42} width={226} height={24} rx={6} fill={ROSE_BG} />
      <text x={403} y={58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        a &lt; 0 és D &lt; 0  (pl. −x² − 1)
      </text>

      <line x1={296} y1={88} x2={510} y2={88} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="515,88 507,84 507,92" fill={SLATE} />
      <path d="M 338 148 Q 403 68 468 148" fill="none" stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
      <text x={403} y={136} textAnchor="middle" fontSize={15} fontWeight={800} fill={ROSE}>
        − − −
      </text>
      <text x={403} y={166} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        &lt; 0 vagy ≤ 0  ⇒  x ∈ ℝ
      </text>
      <text x={403} y={186} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        &gt; 0 vagy ≥ 0  ⇒  ∅ (nincs megoldás)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Nullára rendezés fontossága (x² < 4 csapda)
// ─────────────────────────────────────────────────────────────

export function ZeroRearrangeTrap() {
  const W = 540;
  const H = 190;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Nullára rendezés fontossága: x² < 4 esetén nem szabad egyszerűen gyököt vonni (x < 2 hamis, mert x = −5-re 25 < 4 hamis), hanem x² − 4 < 0 alakból −2 < x < 2 adódik"
    >
      {/* Bal: Tilos */}
      <rect x={10} y={12} width={248} height={166} rx={12} fill="#fff1f2" stroke={ROSE} strokeWidth={1.8} />
      <rect x={22} y={22} width={224} height={24} rx={6} fill={ROSE} />
      <text x={134} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">
        ✕ HIBÁS: „csak gyököt vonok”
      </text>

      <text x={134} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        x² &lt; 4   ⇒   x &lt; 2  (vagy x &lt; ±2)
      </text>
      <text x={134} y={96} textAnchor="middle" fontSize={11.5} fill={ROSE} fontWeight={600}>
        Próba: x = −5 (teljesíti, hogy x &lt; 2)
      </text>
      <text x={134} y={116} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        (−5)² = 25 &lt; 4  →  HAMIS!
      </text>
      <text x={134} y={146} textAnchor="middle" fontSize={11} fill={SLATE}>
        Negatív számok négyzete nagy pozitív!
      </text>
      <text x={134} y={162} textAnchor="middle" fontSize={11} fill={MUTED}>
        Az x &lt; ±2 írásmód ráadásul értelmetlen.
      </text>

      {/* Jobb: Helyes */}
      <rect x={282} y={12} width={248} height={166} rx={12} fill="#f0fdfa" stroke={TEAL} strokeWidth={1.8} />
      <rect x={294} y={22} width={224} height={24} rx={6} fill={TEAL} />
      <text x={406} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">
        ✓ HELYES: nullára rendezés
      </text>

      <text x={406} y={66} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        x² − 4 &lt; 0  ⇒  (x − 2)(x + 2) &lt; 0
      </text>

      {/* Kis számegyenes -2 és 2 között */}
      <line x1={310} y1={108} x2={502} y2={108} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="507,108 499,104 499,112" fill={SLATE} />
      <line x1={356} y1={108} x2={456} y2={108} stroke={TEAL} strokeWidth={6} />
      <circle cx={356} cy={108} r={5.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.4} />
      <circle cx={456} cy={108} r={5.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.4} />
      <text x={356} y={126} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        −2
      </text>
      <text x={406} y={126} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        0
      </text>
      <text x={456} y={126} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        2
      </text>

      <text x={406} y={154} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        −2 &lt; x &lt; 2,  vagyis  x ∈ ]−2; 2[
      </text>
      <text x={406} y={170} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        (Ugyanez röviden: |x| &lt; 2)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Törtes egyenlőtlenség előjeltáblázata ((x − 3) / (x + 1) ≥ 0)
// ─────────────────────────────────────────────────────────────

export function RationalSignTable() {
  const W = 540;
  const H = 248;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Előjeltáblázat az (x − 3)/(x + 1) ≥ 0 törtes egyenlőtlenséghez: x = −1-nél nem értelmezett (üres karika), x = 3-nál 0 (teli karika), a megoldás ]−∞; −1[ ∪ [3; +∞["
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Előjeltáblázat: (x − 3) / (x + 1) ≥ 0  (kikötés: x ≠ −1)
      </text>

      {/* Táblázat keret */}
      <rect x={16} y={32} width={508} height={134} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />

      {/* Fejléc sáv */}
      <rect x={16} y={32} width={508} height={32} rx={8} fill={INDIGO_BG} />
      <line x1={16} y1={64} x2={524} y2={64} stroke={GRID} strokeWidth={1.3} />
      <line x1={16} y1={98} x2={524} y2={98} stroke={GRID} strokeWidth={1.2} />
      <line x1={16} y1={132} x2={524} y2={132} stroke={GRID} strokeWidth={1.2} />

      {/* Függőleges elválasztók */}
      <line x1={126} y1={32} x2={126} y2={166} stroke={GRID} strokeWidth={1.4} />
      <line x1={258} y1={32} x2={258} y2={166} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={392} y1={32} x2={392} y2={166} stroke={TEAL} strokeWidth={1.6} strokeDasharray="4 3" />

      {/* Fejléc szövegek */}
      <text x={71} y={53} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        x
      </text>
      <text x={192} y={53} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        x &lt; −1
      </text>
      <text x={258} y={53} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        −1
      </text>
      <text x={325} y={53} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        −1 &lt; x &lt; 3
      </text>
      <text x={392} y={53} textAnchor="middle" fontSize={12} fontWeight={800} fill={TEAL}>
        3
      </text>
      <text x={458} y={53} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        x &gt; 3
      </text>

      {/* 1. sor: x − 3 */}
      <text x={71} y={85} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        x − 3
      </text>
      <text x={192} y={86} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>
        −
      </text>
      <text x={258} y={86} textAnchor="middle" fontSize={12} fill={MUTED}>
        −
      </text>
      <text x={325} y={86} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>
        −
      </text>
      <text x={392} y={86} textAnchor="middle" fontSize={13} fontWeight={800} fill={TEAL}>
        0
      </text>
      <text x={458} y={86} textAnchor="middle" fontSize={15} fontWeight={700} fill={TEAL}>
        +
      </text>

      {/* 2. sor: x + 1 */}
      <text x={71} y={119} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        x + 1
      </text>
      <text x={192} y={120} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>
        −
      </text>
      <text x={258} y={120} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
        0
      </text>
      <text x={325} y={120} textAnchor="middle" fontSize={15} fontWeight={700} fill={TEAL}>
        +
      </text>
      <text x={392} y={120} textAnchor="middle" fontSize={12} fill={MUTED}>
        +
      </text>
      <text x={458} y={120} textAnchor="middle" fontSize={15} fontWeight={700} fill={TEAL}>
        +
      </text>

      {/* 3. sor: Hányados */}
      <rect x={127} y={133} width={130} height={32} fill={TEAL_BG} opacity={0.45} />
      <rect x={393} y={133} width={130} height={32} fill={TEAL_BG} opacity={0.45} />
      <text x={71} y={154} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        (x − 3)/(x + 1)
      </text>
      <text x={192} y={155} textAnchor="middle" fontSize={16} fontWeight={800} fill={TEAL}>
        +
      </text>
      <rect x={236} y={138} width={44} height={22} rx={5} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.1} />
      <text x={258} y={153} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
        n.é.
      </text>
      <text x={325} y={155} textAnchor="middle" fontSize={16} fontWeight={800} fill={ROSE}>
        −
      </text>
      <text x={392} y={154} textAnchor="middle" fontSize={13} fontWeight={800} fill={TEAL}>
        0
      </text>
      <text x={458} y={155} textAnchor="middle" fontSize={16} fontWeight={800} fill={TEAL}>
        +
      </text>

      {/* Alsó számegyenes */}
      <line x1={52} y1={204} x2={492} y2={204} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="498,204 489,200 489,208" fill={SLATE} />
      <line x1={56} y1={204} x2={258} y2={204} stroke={TEAL} strokeWidth={6} />
      <line x1={392} y1={204} x2={486} y2={204} stroke={TEAL} strokeWidth={6} />

      {/* Üres karika a nevező gyökénél (−1), teli a számlálónál (3) */}
      <circle cx={258} cy={204} r={6.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.6} />
      <text x={258} y={224} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        −1 (üres!)
      </text>
      <circle cx={392} cy={204} r={6.5} fill={TEAL} stroke={TEAL} strokeWidth={2} />
      <text x={392} y={224} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        3 (teli)
      </text>

      <text x={W / 2} y={242} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Megoldás: x ∈ ]−∞; −1[ ∪ [3; +∞[  (a nevező gyöke ≥ esetén is kizárt!)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Egyenlőtlenségrendszer metszete számegyenesen
// ─────────────────────────────────────────────────────────────

export function InequalitySystemIntersection() {
  const W = 540;
  const H = 228;
  const padX = 56;
  const from = -4;
  const to = 6;
  const toX = (v: number) => padX + ((v - from) / (to - from)) * (W - 2 * padX);
  const ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
  const fmt = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n));

  const y1 = 64;
  const y2 = 122;
  const y3 = 186;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Egyenlőtlenségrendszer metszete: első feltétel [−2; 4], második feltétel ]−∞; 1[ ∪ ]3; +∞[, közös metszetük [−2; 1[ ∪ ]3; 4]"
    >
      <text x={W / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Egyenlőtlenségrendszer = a megoldáshalmazok metszete (közös rész)
      </text>

      {/* Függőleges segédvonalak a végpontoknál */}
      {[-2, 1, 3, 4].map((v) => (
        <line
          key={`g-${v}`}
          x1={toX(v)}
          y1={50}
          x2={toX(v)}
          y2={198}
          stroke={GRID}
          strokeWidth={1.3}
          strokeDasharray="4 3"
        />
      ))}

      {/* 1. sor: M₁ = [−2; 4] */}
      <text x={padX} y={44} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        (1)  x² − 2x − 8 ≤ 0   ⇒   M₁ = [−2; 4]
      </text>
      <line x1={padX - 14} y1={y1} x2={W - padX + 14} y2={y1} stroke={SLATE} strokeWidth={1.3} />
      <line x1={toX(-2)} y1={y1} x2={toX(4)} y2={y1} stroke={INDIGO} strokeWidth={5.5} opacity={0.85} />
      <circle cx={toX(-2)} cy={y1} r={5.5} fill={INDIGO} />
      <circle cx={toX(4)} cy={y1} r={5.5} fill={INDIGO} />

      {/* 2. sor: M₂ = ]−∞; 1[ ∪ ]3; +∞[ */}
      <text x={padX} y={102} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        (2)  x² − 4x + 3 &gt; 0   ⇒   M₂ = ]−∞; 1[ ∪ ]3; +∞[
      </text>
      <line x1={padX - 14} y1={y2} x2={W - padX + 14} y2={y2} stroke={SLATE} strokeWidth={1.3} />
      <line x1={padX - 12} y1={y2} x2={toX(1)} y2={y2} stroke={PURPLE} strokeWidth={5.5} opacity={0.85} />
      <line x1={toX(3)} y1={y2} x2={W - padX + 10} y2={y2} stroke={PURPLE} strokeWidth={5.5} opacity={0.85} />
      <circle cx={toX(1)} cy={y2} r={5.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.3} />
      <circle cx={toX(3)} cy={y2} r={5.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.3} />

      {/* 3. sor: Metszet M₁ ∩ M₂ = [−2; 1[ ∪ ]3; 4] */}
      <text x={padX} y={164} fontSize={12} fontWeight={800} fill={TEAL}>
        Metszet (M₁ ∩ M₂):  [−2; 1[ ∪ ]3; 4]
      </text>
      <line x1={padX - 14} y1={y3} x2={W - padX + 16} y2={y3} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`${W - padX + 22},${y3} ${W - padX + 13},${y3 - 4} ${W - padX + 13},${y3 + 4}`} fill={SLATE} />
      <line x1={toX(-2)} y1={y3} x2={toX(1)} y2={y3} stroke={TEAL} strokeWidth={6.5} />
      <line x1={toX(3)} y1={y3} x2={toX(4)} y2={y3} stroke={TEAL} strokeWidth={6.5} />
      <circle cx={toX(-2)} cy={y3} r={5.5} fill={TEAL} />
      <circle cx={toX(1)} cy={y3} r={5.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.4} />
      <circle cx={toX(3)} cy={y3} r={5.5} fill="#ffffff" stroke={TEAL} strokeWidth={2.4} />
      <circle cx={toX(4)} cy={y3} r={5.5} fill={TEAL} />

      {/* Beosztások alul */}
      {ticks.map((t) => (
        <g key={`sys-${t}`}>
          <line x1={toX(t)} y1={y3 - 4} x2={toX(t)} y2={y3 + 4} stroke={SLATE} strokeWidth={1.1} />
          <text
            x={toX(t)}
            y={y3 + 20}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={[-2, 1, 3, 4].includes(t) ? 700 : 400}
            fill={[-2, 1, 3, 4].includes(t) ? TEAL : MUTED}
          >
            {fmt(t)}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Paraméteres „minden valós x-re pozitív / negatív” feltétel
// ─────────────────────────────────────────────────────────────

export function ParametricAlwaysPositive() {
  const W = 540;
  const H = 210;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Paraméteres feltételek: ax² + bx + c > 0 minden valós x-re pontosan akkor, ha a > 0 és D < 0; ha ≥ 0, akkor a > 0 és D ≤ 0"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Mikor teljesül ax² + bx + c &gt; 0 (vagy ≥ 0) MINDEN valós x-re?
      </text>

      {/* Bal kártya: szigorúan pozitív (> 0) */}
      <rect x={14} y={32} width={248} height={166} rx={12} fill="#f0fdfa" stroke={TEAL} strokeWidth={1.6} />
      <text x={138} y={54} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={TEAL}>
        ax² + bx + c &gt; 0  minden x ∈ ℝ
      </text>
      <line x1={32} y1={132} x2={244} y2={132} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="249,132 241,128 241,136" fill={SLATE} />
      <path d="M 76 70 Q 138 150 200 70" fill="none" stroke={TEAL} strokeWidth={2.8} strokeLinecap="round" />
      <text x={138} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        lebeg a tengely fölött
      </text>
      <rect x={44} y={148} width={188} height={36} rx={8} fill="#ffffff" stroke={TEAL} strokeWidth={1.3} />
      <text x={138} y={163} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
        a &gt; 0  ÉS  D = b² − 4ac &lt; 0
      </text>
      <text x={138} y={178} textAnchor="middle" fontSize={10} fill={MUTED}>
        (felfelé nyílik, nincs gyöke)
      </text>

      {/* Jobb kártya: nemnegatív (≥ 0) */}
      <rect x={278} y={32} width={248} height={166} rx={12} fill="#eef2ff" stroke={INDIGO} strokeWidth={1.6} />
      <text x={402} y={54} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        ax² + bx + c ≥ 0  minden x ∈ ℝ
      </text>
      <line x1={296} y1={132} x2={508} y2={132} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="513,132 505,128 505,136" fill={SLATE} />
      <path d="M 340 76 Q 402 188 464 76" fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={402} cy={132} r={4.5} fill={INDIGO} />
      <text x={402} y={92} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        lebeg VAGY érinti
      </text>
      <rect x={308} y={148} width={188} height={36} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.3} />
      <text x={402} y={163} textAnchor="middle" fontSize={12} fontWeight={800} fill={DARK_INDIGO}>
        a &gt; 0  ÉS  D = b² − 4ac ≤ 0
      </text>
      <text x={402} y={178} textAnchor="middle" fontSize={10} fill={MUTED}>
        (figyelem: a = 0 esetet külön nézd meg!)
      </text>
    </svg>
  );
}
