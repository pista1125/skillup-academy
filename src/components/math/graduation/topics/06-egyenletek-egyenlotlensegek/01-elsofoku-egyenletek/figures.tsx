/** 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok – egyedi SVG-ábrák (0 nyers ^ és _). */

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
// 1. Mérlegelv egyensúly-ábra
// ─────────────────────────────────────────────────────────────

export function BalanceScaleDiagram() {
  return (
    <svg
      viewBox="0 0 540 230"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Mérlegelv egyensúly-ábra: 2x + 3 = 11 egyenlet megoldása egyensúly megtartásával"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        A mérlegelv: amit az egyik oldallal teszel, tedd meg a másikkal is!
      </text>

      {/* Bal oldali mérleg: 2x + 3 = 11 */}
      <g transform="translate(15, 34)">
        <rect x={0} y={0} width={235} height={134} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={117} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
          Kiinduló egyensúly
        </text>
        {/* Talp és tengely */}
        <polygon points="105,122 129,122 117,96" fill={INDIGO} opacity={0.85} />
        <line x1={38} y1={96} x2={196} y2={96} stroke={SLATE} strokeWidth={3} strokeLinecap="round" />
        <circle cx={117} cy={96} r={4.5} fill={DARK_INDIGO} />

        {/* Bal serpenyő: 2x + 3 */}
        <line x1={52} y1={96} x2={52} y2={76} stroke={MUTED} strokeWidth={1.6} />
        <path d="M 24 76 Q 52 86 80 76 Z" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
        <rect x={26} y={44} width={28} height={26} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
        <text x={40} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
          2x
        </text>
        <rect x={57} y={50} width={22} height={20} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
        <text x={68} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
          +3
        </text>

        {/* Jobb serpenyő: 11 */}
        <line x1={182} y1={96} x2={182} y2={76} stroke={MUTED} strokeWidth={1.6} />
        <path d="M 154 76 Q 182 86 210 76 Z" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
        <rect x={158} y={46} width={48} height={24} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
        <text x={182} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
          11
        </text>

        <text x={117} y={118} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
          =
        </text>
      </g>

      {/* Átmenet nyíl: −3 */}
      <g transform="translate(254, 72)">
        <line x1={2} y1={24} x2={26} y2={24} stroke={PURPLE} strokeWidth={2.4} />
        <polygon points="32,24 22,18 22,30" fill={PURPLE} />
        <rect x={0} y={0} width={34} height={18} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
        <text x={17} y={13} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
          − 3
        </text>
      </g>

      {/* Jobb oldali mérleg: 2x = 8 */}
      <g transform="translate(290, 34)">
        <rect x={0} y={0} width={235} height={134} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={117} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
          Mindkét oldalból elvettünk 3-at
        </text>
        <polygon points="105,122 129,122 117,96" fill={TEAL} opacity={0.85} />
        <line x1={38} y1={96} x2={196} y2={96} stroke={SLATE} strokeWidth={3} strokeLinecap="round" />
        <circle cx={117} cy={96} r={4.5} fill={TEAL} />

        {/* Bal serpenyő: 2x */}
        <line x1={52} y1={96} x2={52} y2={76} stroke={MUTED} strokeWidth={1.6} />
        <path d="M 24 76 Q 52 86 80 76 Z" fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
        <rect x={36} y={44} width={32} height={26} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
        <text x={52} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
          2x
        </text>

        {/* Jobb serpenyő: 8 */}
        <line x1={182} y1={96} x2={182} y2={76} stroke={MUTED} strokeWidth={1.6} />
        <path d="M 154 76 Q 182 86 210 76 Z" fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
        <rect x={162} y={46} width={40} height={24} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
        <text x={182} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
          8
        </text>

        <text x={117} y={118} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
          =
        </text>
      </g>

      {/* Alsó összegző sáv: : 2 → x = 4 */}
      <rect x={55} y={182} width={430} height={36} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={270} y={205} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        2x = 8   |  : 2   ⇒   x = 4     (Ellenőrzés: 2 · 4 + 3 = 11 ✓)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Ekvivalens átalakítások folyamata
// ─────────────────────────────────────────────────────────────

export function EquivalentStepsFlow() {
  const steps = [
    { num: '1', title: 'Törtek / zárójelek', sub: 'Közös nevezővel szorzás, zárójelbontás', bg: LILAC, stroke: PURPLE, text: DARK_PURPLE },
    { num: '2', title: 'Összevonás', sub: 'Egynemű tagok összevonása oldalanként', bg: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { num: '3', title: 'Rendezés', sub: 'Ismeretlenek balra, számok jobbra', bg: AMBER_BG, stroke: AMBER, text: '#92400e' },
    { num: '4', title: 'Osztás + próba', sub: 'Osztás x együtthatójával, behelyettesítés', bg: TEAL_BG, stroke: TEAL, text: '#115e59' },
  ];

  return (
    <svg
      viewBox="0 0 560 176"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Elsőfokú egyenlet megoldásának 4 lépése: zárójelbontás és törtek eltüntetése, összevonás, rendezés, osztás és ellenőrzés"
    >
      <text x={280} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Az elsőfokú egyenlet megoldásának biztos receptje
      </text>

      {steps.map((s, idx) => {
        const x = 14 + idx * 136;
        return (
          <g key={s.num}>
            <rect x={x} y={38} width={124} height={92} rx={10} fill={s.bg} stroke={s.stroke} strokeWidth={1.6} />
            <circle cx={x + 22} cy={58} r={11} fill={s.stroke} />
            <text x={x + 22} y={62} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
              {s.num}
            </text>
            <text x={x + 38} y={62} fontSize={11.5} fontWeight={700} fill={s.text}>
              {s.title}
            </text>
            <foreignObject x={x + 8} y={72} width={108} height={52}>
              <div
                style={{
                  fontSize: '10.5px',
                  lineHeight: '1.3',
                  color: SLATE,
                  fontFamily: 'system-ui, sans-serif',
                }}
              >
                {s.sub}
              </div>
            </foreignObject>
            {idx < steps.length - 1 && (
              <g>
                <line x1={x + 124} y1={84} x2={x + 132} y2={84} stroke={SLATE} strokeWidth={2} />
                <polygon points={`${x + 136},${84} ${x + 129},${79} ${x + 129},${89}`} fill={SLATE} />
              </g>
            )}
          </g>
        );
      })}

      {/* Alsó példa sáv */}
      <rect x={14} y={142} width={532} height={26} rx={7} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={280} y={159} textAnchor="middle" fontSize={11} fill={MUTED}>
        Példa:  3(x − 2) = x + 4   ⇒   3x − 6 = x + 4   ⇒   2x = 10   ⇒   x = 5   (3 · 3 = 9 és 5 + 4 = 9 ✓)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Egyenlőtlenség irányváltása negatív szorzásnál (számegyenes)
// ─────────────────────────────────────────────────────────────

export function InequalitySignFlipLine() {
  const W = 540;
  const padX = 48;
  const from = -6;
  const to = 6;
  const toX = (v: number) => padX + ((v - from) / (to - from)) * (W - 2 * padX);
  const ticks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];

  const y1 = 62;
  const y2 = 160;

  return (
    <svg
      viewBox={`0 0 ${W} 206`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Egyenlőtlenség irányváltása negatív számmal való szorzáskor: 2 kisebb mint 5, de mínusz 2 nagyobb mint mínusz 5"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Miért fordul meg a relációjel negatív számmal való szorzáskor?
      </text>

      {/* Felső számegyenes: 2 < 5 */}
      <line x1={padX - 14} y1={y1} x2={W - padX + 16} y2={y1} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${W - padX + 22},${y1} ${W - padX + 13},${y1 - 4.5} ${W - padX + 13},${y1 + 4.5}`} fill={SLATE} />
      {ticks.map((t) => {
        const tx = toX(t);
        return (
          <g key={`t1-${t}`}>
            <line x1={tx} y1={y1 - 4} x2={tx} y2={y1 + 4} stroke={SLATE} strokeWidth={1.2} />
            <text x={tx} y={y1 + 18} textAnchor="middle" fontSize={10.5} fill={t === 0 ? SLATE : MUTED} fontWeight={t === 0 ? 700 : 400}>
              {t < 0 ? `−${Math.abs(t)}` : String(t)}
            </text>
          </g>
        );
      })}
      <circle cx={toX(2)} cy={y1} r={6} fill={INDIGO} />
      <circle cx={toX(5)} cy={y1} r={6} fill={TEAL} />
      <rect x={toX(3.5) - 36} y={y1 - 32} width={72} height={22} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={toX(3.5)} y={y1 - 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        2 &lt; 5
      </text>

      {/* Tükrözés nyilak a 0-ra: · (−1) */}
      <path
        d={`M ${toX(2)} ${y1 + 10} C ${toX(1)} ${(y1 + y2) / 2}, ${toX(-1)} ${(y1 + y2) / 2}, ${toX(-2)} ${y2 - 12}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={1.8}
        strokeDasharray="4 3"
      />
      <path
        d={`M ${toX(5)} ${y1 + 10} C ${toX(2)} ${(y1 + y2) / 2 + 6}, ${toX(-2)} ${(y1 + y2) / 2 + 6}, ${toX(-5)} ${y2 - 12}`}
        fill="none"
        stroke={TEAL}
        strokeWidth={1.8}
        strokeDasharray="4 3"
      />
      <rect x={toX(0) - 52} y={(y1 + y2) / 2 - 13} width={104} height={24} rx={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} />
      <text x={toX(0)} y={(y1 + y2) / 2 + 3} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        · (−1) tükrözés
      </text>

      {/* Alsó számegyenes: −5 < −2, azaz −2 > −5 */}
      <line x1={padX - 14} y1={y2} x2={W - padX + 16} y2={y2} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${W - padX + 22},${y2} ${W - padX + 13},${y2 - 4.5} ${W - padX + 13},${y2 + 4.5}`} fill={SLATE} />
      {ticks.map((t) => {
        const tx = toX(t);
        return (
          <g key={`t2-${t}`}>
            <line x1={tx} y1={y2 - 4} x2={tx} y2={y2 + 4} stroke={SLATE} strokeWidth={1.2} />
            <text x={tx} y={y2 + 18} textAnchor="middle" fontSize={10.5} fill={t === 0 ? SLATE : MUTED} fontWeight={t === 0 ? 700 : 400}>
              {t < 0 ? `−${Math.abs(t)}` : String(t)}
            </text>
          </g>
        );
      })}
      <circle cx={toX(-2)} cy={y2} r={6} fill={INDIGO} />
      <circle cx={toX(-5)} cy={y2} r={6} fill={TEAL} />
      <rect x={toX(-3.5) - 44} y={y2 - 32} width={88} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={toX(-3.5)} y={y2 - 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        −2 &gt; −5
      </text>

      <text x={W / 2} y={198} textAnchor="middle" fontSize={11} fill={MUTED}>
        A negatív számmal való szorzás (vagy osztás) tükrözi a számegyenest: ami jobbra volt, balra kerül!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Intervallum-ábrázolás számegyenesen (testreszabható sorokkal)
// ─────────────────────────────────────────────────────────────

export interface IntervalRow {
  label: string;
  /** Intervallum jelölés, pl. '(−∞; 3)' */
  notation: string;
  /** Bal végpont; undefined = −∞ */
  left?: number;
  /** Jobb végpont; undefined = +∞ */
  right?: number;
  leftClosed?: boolean;
  rightClosed?: boolean;
  color?: string;
}

export interface IntervalNumberLineProps {
  title?: string;
  from?: number;
  to?: number;
  rows?: IntervalRow[];
}

const DEFAULT_INTERVAL_ROWS: IntervalRow[] = [
  { label: 'x < 3', notation: ']−∞; 3[', right: 3, rightClosed: false, color: INDIGO },
  { label: 'x ≤ 3', notation: ']−∞; 3]', right: 3, rightClosed: true, color: PURPLE },
  { label: 'x ≥ −2', notation: '[−2; +∞[', left: -2, leftClosed: true, color: TEAL },
  { label: '−1 ≤ x < 4', notation: '[−1; 4[', left: -1, right: 4, leftClosed: true, rightClosed: false, color: AMBER },
];

export function IntervalNumberLine({
  title = 'Egyenlőtlenségek megoldáshalmaza és intervallum-jelölése',
  from = -4,
  to = 5,
  rows = DEFAULT_INTERVAL_ROWS,
}: IntervalNumberLineProps) {
  const W = 540;
  const rowH = 44;
  const topPad = 36;
  const H = topPad + rows.length * rowH + 18;
  const lineStart = 152;
  const lineEnd = 428;
  const toX = (v: number) => lineStart + ((v - from) / (to - from)) * (lineEnd - lineStart);
  const ticks: number[] = [];
  for (let t = Math.ceil(from); t <= Math.floor(to); t++) ticks.push(t);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label={`${title}: ${rows.map((r) => `${r.label} (${r.notation})`).join('; ')}`}
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {rows.map((r, idx) => {
        const y = topPad + idx * rowH + 22;
        const col = r.color ?? INDIGO;
        const xL = r.left !== undefined ? toX(r.left) : lineStart - 12;
        const xR = r.right !== undefined ? toX(r.right) : lineEnd + 12;

        return (
          <g key={`${r.label}-${idx}`}>
            {/* Bal oldali egyenlőtlenség címke */}
            <rect x={12} y={y - 13} width={116} height={24} rx={6} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
            <text x={70} y={y + 3} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {r.label}
            </text>

            {/* Számegyenes alap */}
            <line x1={lineStart - 12} y1={y} x2={lineEnd + 14} y2={y} stroke={MUTED} strokeWidth={1.4} />
            <polygon points={`${lineEnd + 20},${y} ${lineEnd + 12},${y - 3.5} ${lineEnd + 12},${y + 3.5}`} fill={MUTED} />

            {/* Beosztások */}
            {ticks.map((t) => {
              const tx = toX(t);
              return (
                <g key={t}>
                  <line x1={tx} y1={y - 3.5} x2={tx} y2={y + 3.5} stroke={MUTED} strokeWidth={1} />
                  {idx === rows.length - 1 && (
                    <text x={tx} y={y + 16} textAnchor="middle" fontSize={9.5} fill={MUTED}>
                      {t < 0 ? `−${Math.abs(t)}` : String(t)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Kiemelt intervallum sáv */}
            <line x1={xL} y1={y} x2={xR} y2={y} stroke={col} strokeWidth={5.5} strokeLinecap="round" opacity={0.85} />

            {/* Végpont karikák */}
            {r.left !== undefined && (
              <circle
                cx={xL}
                cy={y}
                r={5.5}
                fill={r.leftClosed ? col : '#ffffff'}
                stroke={col}
                strokeWidth={2.4}
              />
            )}
            {r.right !== undefined && (
              <circle
                cx={xR}
                cy={y}
                r={5.5}
                fill={r.rightClosed ? col : '#ffffff'}
                stroke={col}
                strokeWidth={2.4}
              />
            )}

            {/* Jobb oldali intervallum jelölés */}
            <rect x={454} y={y - 13} width={76} height={24} rx={6} fill="#f8fafc" stroke={col} strokeWidth={1.2} />
            <text x={492} y={y + 3} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={col}>
              {r.notation}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Mozgásos feladat út–idő / találkozás sémája
// ─────────────────────────────────────────────────────────────

export interface MotionDiagramProps {
  title?: string;
  cityA?: string;
  cityB?: string;
  totalDist?: string;
  v1Label?: string;
  v2Label?: string;
  s1Label?: string;
  s2Label?: string;
  equationText?: string;
}

export function MotionDiagram({
  title = 'Mozgásos feladat: két jármű egymással szemben indul',
  cityA = 'A város',
  cityB = 'B város',
  totalDist = 's = 240 km',
  v1Label = 'v₁ = 70 km/h',
  v2Label = 'v₂ = 50 km/h',
  s1Label = 's₁ = v₁ · t',
  s2Label = 's₂ = v₂ · t',
  equationText = 'Találkozásnál:   s₁ + s₂ = s   ⇒   v₁ · t + v₂ · t = s',
}: MotionDiagramProps) {
  const meetX = 315;
  return (
    <svg
      viewBox="0 0 540 198"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label={`${title}: ${cityA} és ${cityB} távolsága ${totalDist}, ${v1Label}, ${v2Label}`}
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Teljes távolság kapocs fent */}
      <line x1={52} y1={42} x2={488} y2={42} stroke={SLATE} strokeWidth={1.5} />
      <line x1={52} y1={37} x2={52} y2={47} stroke={SLATE} strokeWidth={1.5} />
      <line x1={488} y1={37} x2={488} y2={47} stroke={SLATE} strokeWidth={1.5} />
      <rect x={218} y={31} width={104} height={22} rx={6} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={270} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {totalDist}
      </text>

      {/* Útvonal alapvonal */}
      <line x1={52} y1={104} x2={488} y2={104} stroke={GRID} strokeWidth={6} strokeLinecap="round" />
      <line x1={52} y1={104} x2={meetX} y2={104} stroke={INDIGO} strokeWidth={5} strokeLinecap="round" />
      <line x1={meetX} y1={104} x2={488} y2={104} stroke={TEAL} strokeWidth={5} strokeLinecap="round" />

      {/* A és B pont */}
      <circle cx={52} cy={104} r={7} fill={INDIGO} />
      <text x={52} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        {cityA}
      </text>

      <circle cx={488} cy={104} r={7} fill={TEAL} />
      <text x={488} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        {cityB}
      </text>

      {/* Találkozási pont */}
      <circle cx={meetX} cy={104} r={7} fill={ROSE} stroke="#ffffff" strokeWidth={2} />
      <text x={meetX} y={128} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Találkozás (t)
      </text>

      {/* Sebesség nyilak */}
      <g>
        <line x1={74} y1={82} x2={158} y2={82} stroke={INDIGO} strokeWidth={2.4} />
        <polygon points="164,82 154,77 154,87" fill={INDIGO} />
        <text x={118} y={73} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
          {v1Label}
        </text>
      </g>

      <g>
        <line x1={466} y1={82} x2={382} y2={82} stroke={TEAL} strokeWidth={2.4} />
        <polygon points="376,82 386,77 386,87" fill={TEAL} />
        <text x={422} y={73} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
          {v2Label}
        </text>
      </g>

      {/* Megtett utak feliratai */}
      <text x={(52 + meetX) / 2} y={145} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        {s1Label}
      </text>
      <text x={(meetX + 488) / 2} y={145} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        {s2Label}
      </text>

      {/* Egyenlet sáv */}
      <rect x={36} y={158} width={468} height={30} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={270} y={177} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        {equationText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Keveréses feladat (tömeg × töménység = oldott anyag)
// ─────────────────────────────────────────────────────────────

export interface MixtureBeakersProps {
  title?: string;
  m1?: string;
  c1?: string;
  m2?: string;
  c2?: string;
  mTotal?: string;
  cTotal?: string;
  equationText?: string;
}

export function MixtureBeakersDiagram({
  title = 'Keveréses feladat: az oldott anyag mennyisége megmarad',
  m1 = 'm₁ = 300 g',
  c1 = '10%',
  m2 = 'm₂ = x g',
  c2 = '30%',
  mTotal = '300 + x g',
  cTotal = '22%',
  equationText = '300 · 0,10  +  x · 0,30  =  (300 + x) · 0,22',
}: MixtureBeakersProps) {
  const beaker = (x: number, mass: string, conc: string, fill: string, stroke: string, liquidH: number) => (
    <g transform={`translate(${x}, 40)`}>
      {/* Pohár körvonal */}
      <rect x={0} y={0} width={116} height={96} rx={10} fill="#ffffff" stroke={SLATE} strokeWidth={1.8} />
      {/* Folyadék */}
      <rect x={3} y={96 - liquidH} width={110} height={liquidH - 3} rx={7} fill={fill} stroke={stroke} strokeWidth={1.2} />
      {/* Töménység jelvény */}
      <text x={58} y={96 - liquidH / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={stroke}>
        {conc}
      </text>
      {/* Tömeg felirat fent */}
      <text x={58} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {mass}
      </text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 540 198"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label={`${title}: ${m1} (${c1}) + ${m2} (${c2}) = ${mTotal} (${cTotal})`}
    >
      <text x={270} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {beaker(32, m1, c1, INDIGO_BG, INDIGO, 54)}
      <text x={174} y={95} textAnchor="middle" fontSize={22} fontWeight={800} fill={SLATE}>
        +
      </text>
      {beaker(200, m2, c2, AMBER_BG, AMBER, 58)}
      <text x={342} y={95} textAnchor="middle" fontSize={22} fontWeight={800} fill={SLATE}>
        =
      </text>
      {beaker(368, mTotal, cTotal, TEAL_BG, TEAL, 68)}

      {/* Képlet alul */}
      <rect x={32} y={152} width={476} height={34} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={270} y={173} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {equationText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Munkavégzéses feladat (1/t₁ + 1/t₂ = 1/t)
// ─────────────────────────────────────────────────────────────

export function WorkRateDiagram() {
  const barX = 148;
  const barW = 300;
  return (
    <svg
      viewBox="0 0 540 206"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Munkavégzéses feladat: 1 óra alatti részmunkák összeadása, 1/t₁ + 1/t₂ = 1/t"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Munkavégzés: az 1 óra alatt elvégzett munkarészek adódnak össze!
      </text>

      {/* A csap: 6 óra → 1/6 óránként */}
      <text x={20} y={58} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        A csap (t₁ = 6 óra)
      </text>
      <rect x={barX} y={42} width={barW} height={24} rx={5} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <rect x={barX} y={42} width={barW / 6} height={24} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={barX + barW / 12} y={58} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        1/6
      </text>
      <text x={462} y={58} fontSize={11} fill={MUTED}>
        1 óra alatt
      </text>

      {/* B csap: 4 óra → 1/4 óránként */}
      <text x={20} y={98} fontSize={11.5} fontWeight={700} fill={TEAL}>
        B csap (t₂ = 4 óra)
      </text>
      <rect x={barX} y={82} width={barW} height={24} rx={5} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <rect x={barX} y={82} width={barW / 4} height={24} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={barX + barW / 8} y={98} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        1/4
      </text>
      <text x={462} y={98} fontSize={11} fill={MUTED}>
        1 óra alatt
      </text>

      {/* Együtt: 1/6 + 1/4 = 5/12 óránként */}
      <text x={20} y={138} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Együtt (t óra)
      </text>
      <rect x={barX} y={122} width={barW} height={24} rx={5} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <rect x={barX} y={122} width={barW / 6} height={24} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <rect x={barX + barW / 6} y={122} width={barW / 4} height={24} rx={4} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={barX + barW / 12} y={138} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        1/6
      </text>
      <text x={barX + barW / 6 + barW / 8} y={138} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        1/4
      </text>
      <text x={462} y={138} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        5/12 / óra
      </text>

      {/* Alapegyenlet */}
      <rect x={36} y={162} width={468} height={32} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={270} y={182} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        1/t₁ + 1/t₂ = 1/t    ⇒    1/6 + 1/4 = 5/12 = 1/t    ⇒    t = 12/5 = 2,4 óra
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Paraméteres ax = b esetszétválasztási fája (EMELT)
// ─────────────────────────────────────────────────────────────

export function ParametricDecisionTree() {
  return (
    <svg
      viewBox="0 0 540 240"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Paraméteres a·x = b elsőfokú egyenlet esetszétválasztási fája: a ≠ 0 egyetlen gyök; a = 0 és b = 0 azonosság; a = 0 és b ≠ 0 nincs megoldás"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Az a · x = b paraméteres egyenlet teljes esetszétválasztása
      </text>

      {/* Gyökér doboz */}
      <rect x={200} y={32} width={140} height={34} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={270} y={54} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_PURPLE}>
        a · x = b
      </text>

      {/* Fő ágak */}
      <line x1={235} y1={66} x2={115} y2={106} stroke={TEAL} strokeWidth={2} />
      <line x1={305} y1={66} x2={380} y2={106} stroke={AMBER} strokeWidth={2} />

      {/* Bal ág: a ≠ 0 */}
      <rect x={68} y={76} width={54} height={20} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={95} y={90} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        a ≠ 0
      </text>

      <rect x={20} y={108} width={190} height={68} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={115} y={130} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#115e59">
        Egyetlen megoldás
      </text>
      <text x={115} y={150} textAnchor="middle" fontSize={14} fontWeight={800} fill={TEAL}>
        x = b / a
      </text>
      <text x={115} y={167} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        (osztás engedélyezett)
      </text>

      {/* Jobb ág: a = 0 */}
      <rect x={352} y={76} width={54} height={20} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={379} y={90} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        a = 0
      </text>

      <rect x={324} y={108} width={112} height={30} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={380} y={128} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#92400e">
        0 · x = b
      </text>

      {/* Alágak: b = 0 és b ≠ 0 */}
      <line x1={352} y1={138} x2={300} y2={166} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={408} y1={138} x2={456} y2={166} stroke={ROSE} strokeWidth={1.8} />

      {/* b = 0 */}
      <rect x={228} y={166} width={144} height={62} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={300} y={185} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        b = 0  (0 · x = 0)
      </text>
      <text x={300} y={203} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
        Azonosság: M = ℝ
      </text>
      <text x={300} y={219} textAnchor="middle" fontSize={10} fill={SLATE}>
        minden valós szám gyök
      </text>

      {/* b ≠ 0 */}
      <rect x={384} y={166} width={140} height={62} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={454} y={185} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        b ≠ 0  (0 · x = b)
      </text>
      <text x={454} y={203} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        Ellentmondás: M = ∅
      </text>
      <text x={454} y={219} textAnchor="middle" fontSize={10} fill={SLATE}>
        nincs megoldás
      </text>
    </svg>
  );
}
