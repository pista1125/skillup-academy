/** 9.4 Számtani és mértani sorozat együtt – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const BORDER = '#cbd5e1';
const DARK_PURPLE = '#4c1d95';
const DARK_TEAL = '#115e59';

/** 1. Számtani vs. mértani sorozat jellemző tulajdonságainak összehasonlító kártyája. */
export function ComparePropertiesCard({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 215"
      role="img"
      aria-label="Számtani és mértani sorozat összehasonlítása: jellemző tulajdonság, lépés és szimmetrikus jelölés"
      style={{ maxWidth }}
    >
      {/* Bal kártya: Számtani */}
      <rect x={12} y={12} width={240} height={190} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <rect x={12} y={12} width={240} height={36} rx={12} fill={INDIGO} />
      <rect x={12} y={36} width={240} height={12} fill={INDIGO} />
      <text x={132} y={35} textAnchor="middle" fontSize={14} fontWeight={700} fill="#ffffff">
        Számtani sorozat
      </text>
      <text x={132} y={70} textAnchor="middle" fontSize={12} fill={MUTED}>
        Lépés: állandó különbség (+d)
      </text>
      <rect x={28} y={82} width={208} height={34} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <text x={132} y={104} textAnchor="middle" fontSize={15} fontWeight={700} fill={INDIGO}>
        2b = a + c
      </text>
      <text x={132} y={136} textAnchor="middle" fontSize={12} fill={SLATE}>
        Szimmetrikus jelölés:
      </text>
      <text x={132} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        a − d ,  a ,  a + d
      </text>
      <text x={132} y={182} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Összegük: 3a  (d kiesik)
      </text>

      {/* Jobb kártya: Mértani */}
      <rect x={268} y={12} width={240} height={190} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <rect x={268} y={12} width={240} height={36} rx={12} fill={TEAL} />
      <rect x={268} y={36} width={240} height={12} fill={TEAL} />
      <text x={388} y={35} textAnchor="middle" fontSize={14} fontWeight={700} fill="#ffffff">
        Mértani sorozat
      </text>
      <text x={388} y={70} textAnchor="middle" fontSize={12} fill={MUTED}>
        Lépés: állandó hányados (·q)
      </text>
      <rect x={284} y={82} width={208} height={34} rx={8} fill="#ffffff" stroke={TEAL} strokeWidth={1.2} />
      <text x={388} y={104} textAnchor="middle" fontSize={15} fontWeight={700} fill={TEAL}>
        b² = a · c   (a, b, c ≠ 0)
      </text>
      <text x={388} y={136} textAnchor="middle" fontSize={12} fill={SLATE}>
        Szimmetrikus jelölés:
      </text>
      <text x={388} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_TEAL}>
        b / q ,  b ,  b · q
      </text>
      <text x={388} y={182} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Szorzatuk: b³  (q kiesik)
      </text>
    </svg>
  );
}

/** 2. Szimmetrikus ismeretlenválasztás (a − d, a, a + d és b/q, b, bq). */
export function SymmetricChoiceDiagram({
  mode = 'both',
  maxWidth = 500,
}: {
  mode?: 'arith' | 'geo' | 'both';
  maxWidth?: number;
}) {
  const showArith = mode === 'arith' || mode === 'both';
  const showGeo = mode === 'geo' || mode === 'both';
  const height = mode === 'both' ? 210 : 108;
  const geoY = mode === 'both' ? 112 : 10;

  return (
    <svg
      viewBox={`0 0 500 ${height}`}
      role="img"
      aria-label="Szimmetrikus ismeretlenválasztás számtani és mértani sorozathoz"
      style={{ maxWidth }}
    >
      {showArith && (
        <g transform="translate(0, 8)">
          <text x={14} y={20} fontSize={12} fontWeight={700} fill={INDIGO}>
            Ha az összeg adott (számtani):
          </text>
          {[
            { x: 24, txt: 'a − d', bg: INDIGO_BG },
            { x: 144, txt: 'a', bg: '#ffffff' },
            { x: 264, txt: 'a + d', bg: INDIGO_BG },
          ].map((box, i) => (
            <g key={i}>
              <rect x={box.x} y={32} width={92} height={36} rx={8} fill={box.bg} stroke={INDIGO} strokeWidth={1.5} />
              <text x={box.x + 46} y={55} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
                {box.txt}
              </text>
            </g>
          ))}
          <text x={130} y={55} textAnchor="middle" fontSize={16} fontWeight={700} fill={MUTED}>+</text>
          <text x={250} y={55} textAnchor="middle" fontSize={16} fontWeight={700} fill={MUTED}>+</text>
          <text x={374} y={55} textAnchor="middle" fontSize={16} fontWeight={700} fill={INDIGO}>=</text>
          <rect x={392} y={32} width={92} height={36} rx={8} fill={INDIGO} />
          <text x={438} y={55} textAnchor="middle" fontSize={15} fontWeight={700} fill="#ffffff">
            3a
          </text>
          <text x={190} y={84} textAnchor="middle" fontSize={11.5} fill={MUTED}>
            (−d és +d kioltják egymást → a azonnal megvan!)
          </text>
        </g>
      )}

      {showGeo && (
        <g transform={`translate(0, ${geoY})`}>
          <text x={14} y={20} fontSize={12} fontWeight={700} fill={TEAL}>
            Ha a szorzat adott (mértani):
          </text>
          {[
            { x: 24, txt: 'b / q', bg: TEAL_BG },
            { x: 144, txt: 'b', bg: '#ffffff' },
            { x: 264, txt: 'b · q', bg: TEAL_BG },
          ].map((box, i) => (
            <g key={i}>
              <rect x={box.x} y={32} width={92} height={36} rx={8} fill={box.bg} stroke={TEAL} strokeWidth={1.5} />
              <text x={box.x + 46} y={55} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
                {box.txt}
              </text>
            </g>
          ))}
          <text x={130} y={55} textAnchor="middle" fontSize={16} fontWeight={700} fill={MUTED}>·</text>
          <text x={250} y={55} textAnchor="middle" fontSize={16} fontWeight={700} fill={MUTED}>·</text>
          <text x={374} y={55} textAnchor="middle" fontSize={16} fontWeight={700} fill={TEAL}>=</text>
          <rect x={392} y={32} width={92} height={36} rx={8} fill={TEAL} />
          <text x={438} y={55} textAnchor="middle" fontSize={15} fontWeight={700} fill="#ffffff">
            b³
          </text>
          <text x={190} y={84} textAnchor="middle" fontSize={11.5} fill={MUTED}>
            (1/q és q kiejtik egymást → b azonnal megvan!)
          </text>
        </g>
      )}
    </svg>
  );
}

/** 3. Módosítás számtani sorozatból mértaniba (előtte–utána oszlopokkal és nyilakkal). */
export function ModifyArithToGeo({
  before = ['2', '6', '10'],
  deltas = ['0', '0', '+8'],
  after = ['2', '6', '18'],
  beforeNote = 'Számtani: +4, +4',
  afterNote = 'Mértani: ·3, ·3',
  maxWidth = 500,
}: {
  before?: [string, string, string];
  deltas?: [string, string, string];
  after?: [string, string, string];
  beforeNote?: string;
  afterNote?: string;
  maxWidth?: number;
}) {
  const xs = [110, 250, 390];
  return (
    <svg
      viewBox="0 0 500 205"
      role="img"
      aria-label="Számtani sorozat tagjainak módosítása mértani sorozattá"
      style={{ maxWidth }}
    >
      {/* Felső sor: számtani */}
      <text x={16} y={24} fontSize={12} fontWeight={700} fill={INDIGO}>
        Eredeti ({beforeNote})
      </text>
      {before.map((val, i) => (
        <g key={`b${i}`}>
          <rect x={xs[i] - 42} y={36} width={84} height={36} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
          <text x={xs[i]} y={59} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
            {val}
          </text>
        </g>
      ))}

      {/* Középső nyilak: módosítások */}
      {deltas.map((d, i) => {
        const changed = d !== '0' && d !== '';
        return (
          <g key={`d${i}`}>
            <line
              x1={xs[i]}
              y1={76}
              x2={xs[i]}
              y2={118}
              stroke={changed ? ROSE : BORDER}
              strokeWidth={changed ? 2.2 : 1.5}
              strokeDasharray={changed ? undefined : '4 3'}
            />
            <path d={`M ${xs[i] - 5} 113 L ${xs[i]} 122 L ${xs[i] + 5} 113 Z`} fill={changed ? ROSE : BORDER} />
            {changed && (
              <g>
                <rect x={xs[i] + 10} y={86} width={44} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
                <text x={xs[i] + 32} y={101} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
                  {d}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Alsó sor: mértani */}
      {after.map((val, i) => (
        <g key={`a${i}`}>
          <rect x={xs[i] - 42} y={126} width={84} height={36} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
          <text x={xs[i]} y={149} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_TEAL}>
            {val}
          </text>
        </g>
      ))}
      <text x={16} y={186} fontSize={12} fontWeight={700} fill={TEAL}>
        Módosított ({afterNote})
      </text>
    </svg>
  );
}

/** 4. Két megoldás összehasonlítása: triviális (d = 0, q = 1) vs. valódi (d ≠ 0) megoldás. */
export function TwoSolutionsDiagram({ maxWidth = 500 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 500 175"
      role="img"
      aria-label="Két megoldás összehasonlítása: az állandó (d = 0, q = 1) és a nem állandó (d nem nulla) sorozat"
      style={{ maxWidth }}
    >
      {/* Bal ág: d = 0 */}
      <rect x={14} y={16} width={226} height={144} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={127} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={AMBER}>
        1. eset: d = 0 (állandó sorozat)
      </text>
      <line x1={34} y1={94} x2={220} y2={94} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 4" />
      {[60, 127, 194].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={94} r={7} fill={AMBER} />
          <text x={x} y={78} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>5</text>
        </g>
      ))}
      <text x={127} y={124} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        q = 1 → számtani ÉS mértani is!
      </text>
      <text x={127} y={144} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Kizárva, ha „különböző számok” kell
      </text>

      {/* Jobb ág: d ≠ 0 */}
      <rect x={260} y={16} width={226} height={144} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={373} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        2. eset: d ≠ 0 (valódi változás)
      </text>
      <polyline points="296,108 373,92 450,64" fill="none" stroke={PURPLE} strokeWidth={2} />
      {[
        { x: 296, y: 108, v: '2' },
        { x: 373, y: 92, v: '5' },
        { x: 450, y: 64, v: '8' },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={6.5} fill={PURPLE} />
          <text x={p.x} y={p.y - 12} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {p.v}
          </text>
        </g>
      ))}
      <text x={373} y={124} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        Különböző tagok (pl. d = 3)
      </text>
      <text x={373} y={144} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        Mindkét gyököt ellenőrizd!
      </text>
    </svg>
  );
}

/** 5. Négy elemű vegyes lánc átfedése (első három számtani, utolsó három mértani). */
export function FourTermChainOverlap({
  labels = ['x₁', 'x₂', 'x₃', 'x₄'],
  topLabel = 'Első 3 tag: számtani (2x₂ = x₁ + x₃)',
  bottomLabel = 'Utolsó 3 tag: mértani (x₃² = x₂ · x₄)',
  maxWidth = 500,
}: {
  labels?: [string, string, string, string];
  topLabel?: string;
  bottomLabel?: string;
  maxWidth?: number;
}) {
  const xs = [80, 193, 306, 419];
  return (
    <svg
      viewBox="0 0 500 185"
      role="img"
      aria-label="Négy szám vegyes láncban: az első három számtani, az utolsó három mértani, a két középső közös"
      style={{ maxWidth }}
    >
      {/* Felső zárójel: első 3 */}
      <path d="M 48 58 L 48 44 L 338 44 L 338 58" fill="none" stroke={INDIGO} strokeWidth={2} />
      <text x={193} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {topLabel}
      </text>

      {/* Közös átfedés kiemelése */}
      <rect x={152} y={64} width={196} height={54} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.3} strokeDasharray="5 3" />

      {/* 4 doboz */}
      {labels.map((lab, i) => {
        const shared = i === 1 || i === 2;
        return (
          <g key={i}>
            <rect
              x={xs[i] - 34}
              y={72}
              width={68}
              height={38}
              rx={8}
              fill={shared ? '#ffffff' : i === 0 ? INDIGO_BG : TEAL_BG}
              stroke={shared ? PURPLE : i === 0 ? INDIGO : TEAL}
              strokeWidth={shared ? 2 : 1.5}
            />
            <text x={xs[i]} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
              {lab}
            </text>
          </g>
        );
      })}

      {/* Alsó zárójel: utolsó 3 */}
      <path d="M 161 124 L 161 138 L 451 138 L 451 124" fill="none" stroke={TEAL} strokeWidth={2} />
      <text x={306} y={160} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        {bottomLabel}
      </text>
      <text x={250} y={178} textAnchor="middle" fontSize={11} fill={AMBER} fontWeight={700}>
        A két középső tag mindkét sorozatban szerepel!
      </text>
    </svg>
  );
}

/** 6. Emelt: számtani sorozat kiemelt tagjai (a₁, a_k, a_m) mértani sorozatot alkotnak. */
export function PickedTermsDiagram({
  indices = [1, 3, 7],
  total = 7,
  maxWidth = 500,
}: {
  indices?: [number, number, number];
  total?: number;
  maxWidth?: number;
}) {
  const subs = ['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  const startX = 44;
  const step = (500 - 88) / Math.max(1, total - 1);
  const pos = (idx: number) => startX + (idx - 1) * step;

  const p1 = pos(indices[0]);
  const p2 = pos(indices[1]);
  const p3 = pos(indices[2]);

  return (
    <svg
      viewBox="0 0 500 175"
      role="img"
      aria-label="Egy számtani sorozat három kiemelt tagja mértani sorozatot alkot"
      style={{ maxWidth }}
    >
      {/* Alap számtani sorozat vonal */}
      <line x1={30} y1={105} x2={470} y2={105} stroke={BORDER} strokeWidth={2} />
      <text x={250} y={156} textAnchor="middle" fontSize={12} fill={MUTED}>
        Alap számtani sorozat: aₙ = a₁ + (n − 1)d
      </text>

      {/* Kiemelt mértani ívek */}
      <path d={`M ${p1} 84 Q ${(p1 + p2) / 2} 22 ${p2} 84`} fill="none" stroke={TEAL} strokeWidth={2} />
      <text x={(p1 + p2) / 2} y={42} textAnchor="middle" fontSize={13} fontWeight={700} fill={TEAL}>
        ·q
      </text>
      <path d={`M ${p2} 84 Q ${(p2 + p3) / 2} 22 ${p3} 84`} fill="none" stroke={TEAL} strokeWidth={2} />
      <text x={(p2 + p3) / 2} y={42} textAnchor="middle" fontSize={13} fontWeight={700} fill={TEAL}>
        ·q
      </text>

      {/* Pontok */}
      {Array.from({ length: total }, (_, i) => {
        const idx = i + 1;
        const x = pos(idx);
        const picked = indices.includes(idx);
        return (
          <g key={idx}>
            <circle
              cx={x}
              cy={105}
              r={picked ? 14 : 7}
              fill={picked ? TEAL_BG : '#f1f5f9'}
              stroke={picked ? TEAL : BORDER}
              strokeWidth={picked ? 2.2 : 1.5}
            />
            <text
              x={x}
              y={picked ? 110 : 132}
              textAnchor="middle"
              fontSize={picked ? 12.5 : 11}
              fontWeight={picked ? 700 : 500}
              fill={picked ? DARK_TEAL : MUTED}
            >
              {`a${subs[i] ?? idx}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 7. Logaritmus híd: pozitív mértani sorozat ↔ számtani sorozat. */
export function LogBridgeDiagram({ maxWidth = 500 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 500 185"
      role="img"
      aria-label="Logaritmus híd pozitív mértani sorozat és számtani sorozat között"
      style={{ maxWidth }}
    >
      {/* Bal oldal: mértani */}
      <rect x={16} y={24} width={180} height={136} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={106} y={48} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_TEAL}>
        Pozitív mértani (aₙ)
      </text>
      <text x={106} y={76} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        a₁ ,  a₁q ,  a₁q² ,  …
      </text>
      <text x={106} y={104} textAnchor="middle" fontSize={12} fill={TEAL} fontWeight={700}>
        Szorzás: ·q
      </text>
      <text x={106} y={132} textAnchor="middle" fontSize={12} fill={MUTED}>
        a₂² = a₁ · a₃
      </text>

      {/* Középső nyilak */}
      <line x1={204} y1={72} x2={292} y2={72} stroke={PURPLE} strokeWidth={2.2} />
      <path d="M 286 66 L 298 72 L 286 78 Z" fill={PURPLE} />
      <text x={250} y={62} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        logₐ( · )
      </text>

      <line x1={296} y1={116} x2={208} y2={116} stroke={ROSE} strokeWidth={2.2} />
      <path d="M 214 110 L 202 116 L 214 122 Z" fill={ROSE} />
      <text x={250} y={136} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        hatványozás
      </text>

      {/* Jobb oldal: számtani */}
      <rect x={304} y={24} width={180} height={136} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={394} y={48} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        Számtani (bₙ = log aₙ)
      </text>
      <text x={394} y={76} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        b₁ ,  b₁ + d ,  b₁ + 2d ,  …
      </text>
      <text x={394} y={104} textAnchor="middle" fontSize={12} fill={INDIGO} fontWeight={700}>
        Összeadás: d = log q
      </text>
      <text x={394} y={132} textAnchor="middle" fontSize={12} fill={MUTED}>
        2b₂ = b₁ + b₃
      </text>
    </svg>
  );
}

/** 8. Egyenletrendszer megoldási stratégia folyamatábra (4 lépés). */
export function SystemStrategyFlow({ maxWidth = 520 }: { maxWidth?: number }) {
  const steps = [
    { num: '1', title: 'Ügyes jelölés', sub: 'a−d, a, a+d vagy b/q, b, bq', color: INDIGO, bg: INDIGO_BG },
    { num: '2', title: 'Egyenletek', sub: '2b = a+c  és  b² = ac', color: PURPLE, bg: LILAC },
    { num: '3', title: 'Megoldás', sub: 'Kiemelés (ne ossz 0-val!)', color: TEAL, bg: TEAL_BG },
    { num: '4', title: 'Ellenőrzés', sub: 'd = 0? 0 tag? Előjel?', color: ROSE, bg: ROSE_BG },
  ];
  return (
    <svg
      viewBox="0 0 520 130"
      role="img"
      aria-label="Négy lépéses megoldási stratégia vegyes sorozatfeladatokhoz"
      style={{ maxWidth }}
    >
      {steps.map((st, i) => {
        const x = 10 + i * 128;
        return (
          <g key={st.num}>
            <rect x={x} y={18} width={114} height={92} rx={10} fill={st.bg} stroke={st.color} strokeWidth={1.6} />
            <circle cx={x + 20} cy={38} r={11} fill={st.color} />
            <text x={x + 20} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">
              {st.num}
            </text>
            <text x={x + 66} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {st.title}
            </text>
            <text x={x + 57} y={76} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {st.sub}
            </text>
            {i < steps.length - 1 && (
              <g>
                <line x1={x + 114} y1={64} x2={x + 124} y2={64} stroke={MUTED} strokeWidth={1.8} />
                <path d={`M ${x + 121} 59 L ${x + 128} 64 L ${x + 121} 69 Z`} fill={MUTED} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
