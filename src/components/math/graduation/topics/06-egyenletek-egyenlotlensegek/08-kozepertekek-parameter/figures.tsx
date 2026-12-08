/** 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok – egyedi SVG-ábrák (0 nyers ^ és _, magyar derékszög). */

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
// 1. A négy nevezetes közép sorrendje számegyenesen (H ≤ G ≤ A ≤ Q)
// ─────────────────────────────────────────────────────────────

export function FourMeansNumberLine() {
  const W = 560;
  const H = 216;
  // Számegyenes: x ∈ [1, 9], a = 2, b = 8
  // H = 3.2, G = 4, A = 5, Q = √34 ≈ 5.83
  const xMin = 1;
  const xMax = 9;
  const left = 42;
  const right = 518;
  const axisY = 112;
  const toX = (v: number) => left + ((v - xMin) / (xMax - xMin)) * (right - left);

  const points = [
    { val: 2, label: 'a = 2', sub: '', color: SLATE, above: false, dy: 26 },
    { val: 3.2, label: 'H = 3,2', sub: 'harmonikus', color: ROSE, above: true, dy: -36 },
    { val: 4, label: 'G = 4', sub: 'mértani', color: TEAL, above: false, dy: 34 },
    { val: 5, label: 'A = 5', sub: 'számtani', color: INDIGO, above: true, dy: -36 },
    { val: 5.83, label: 'Q ≈ 5,83', sub: 'négyzetes', color: PURPLE, above: false, dy: 34 },
    { val: 8, label: 'b = 8', sub: '', color: SLATE, above: false, dy: 26 },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A négy nevezetes közép sorrendje számegyenesen a = 2 és b = 8 esetén: H = 3,2 kisebb mint G = 4 kisebb mint A = 5 kisebb mint Q = 5,83"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A 4 nevezetes közép sorrendje számegyenesen (a = 2, b = 8)
      </text>
      <text x={W / 2} y={38} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={INDIGO}>
        min(a, b) ≤ H ≤ G ≤ A ≤ Q ≤ max(a, b)
      </text>

      {/* Kiemelt [a, b] szakasz */}
      <line x1={toX(2)} y1={axisY} x2={toX(8)} y2={axisY} stroke={INDIGO_BG} strokeWidth={10} strokeLinecap="round" />

      {/* Számegyenes */}
      <line x1={left - 12} y1={axisY} x2={right + 16} y2={axisY} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${right + 20},${axisY} ${right + 11},${axisY - 4.5} ${right + 11},${axisY + 4.5}`} fill={SLATE} />

      {/* Egész osztásvonalak */}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
        <g key={n}>
          <line x1={toX(n)} y1={axisY - 4} x2={toX(n)} y2={axisY + 4} stroke={MUTED} strokeWidth={1} />
          <text x={toX(n)} y={axisY + 17} textAnchor="middle" fontSize={9.5} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}

      {/* Középértékek jelölése */}
      {points.map((p) => {
        const px = toX(p.val);
        const isEnd = p.sub === '';
        return (
          <g key={p.label}>
            {!isEnd && (
              <line
                x1={px}
                y1={axisY}
                x2={px}
                y2={axisY + (p.above ? -24 : 24)}
                stroke={p.color}
                strokeWidth={1.5}
                strokeDasharray="3 2"
              />
            )}
            <circle cx={px} cy={axisY} r={isEnd ? 4.2 : 5.2} fill={p.color} stroke="#ffffff" strokeWidth={1.6} />
            <text
              x={px}
              y={isEnd ? axisY + 33 : axisY + (p.above ? -38 : 39)}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={700}
              fill={p.color}
            >
              {p.label}
            </text>
            {p.sub && (
              <text
                x={px}
                y={axisY + (p.above ? -26 : 52)}
                textAnchor="middle"
                fontSize={9.8}
                fill={MUTED}
              >
                {p.sub}
              </text>
            )}
          </g>
        );
      })}

      {/* Alsó összefoglaló sáv */}
      <rect x={36} y={178} width={488} height={28} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1} />
      <text x={W / 2} y={196} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
        Egyenlőség (H = G = A = Q) pontosan akkor áll fenn, ha minden szám egyenlő (a = b)!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. A számtani–mértani egyenlőtlenség geometriai bizonyítása (Thálesz-félkör)
// ─────────────────────────────────────────────────────────────

export function ThalesAmGmProof() {
  const W = 540;
  const H = 258;
  // Félkör átmérője AB: A=(90, 200), B=(410, 200), R=160, O=(250, 200)
  // T=(170, 200) → a = 80 (AT), b = 240 (TB) → a:b = 1:3
  // Magasság m = √(80·240) = √19200 ≈ 138.56 → C=(170, 200 - 138.56) = (170, 61.44)
  // Ellenőrzés: OC² = (250-170)² + 138.56² = 6400 + 19200 = 25600 = 160² = R²!
  const Ax = 90;
  const Bx = 410;
  const Ox = 250;
  const baseY = 198;
  const R = 160;
  const Tx = 170;
  const m = Math.sqrt(80 * 240); // 138.564
  const Cx = Tx;
  const Cy = baseY - m; // 59.436

  // Magyar derékszög C-nél (CA és CB között):
  // CA egységvektor: (-80, 138.564)/160 = (-0.5, 0.866)
  // CB egységvektor: (240, 138.564)/277.128 = (0.866, 0.5)
  const rC = 17;
  const c1x = Cx + rC * -0.5;
  const c1y = Cy + rC * 0.866;
  const c2x = Cx + rC * 0.866;
  const c2y = Cy + rC * 0.5;
  // Szögfelező irány C-nél: (-0.5+0.866, 0.866+0.5) = (0.366, 1.366), hossza √2 ≈ 1.414
  const dotCx = Cx + (rC * 0.52) * (0.366 / 1.414);
  const dotCy = Cy + (rC * 0.52) * (1.366 / 1.414);

  // Magyar derékszög T-nél (TC felfelé és TB jobbra):
  const rT = 16;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="A számtani és mértani közép közötti egyenlőtlenség geometriai bizonyítása Thálesz-félkörrel: a magasság m = √(ab) legfeljebb akkora, mint a sugár r = (a+b)/2"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Geometriai bizonyítás Thálesz-félkörrel: √(ab) ≤ (a + b) / 2
      </text>

      {/* Félkör */}
      <path
        d={`M ${Ax} ${baseY} A ${R} ${R} 0 0 1 ${Bx} ${baseY}`}
        fill={INDIGO_BG}
        fillOpacity={0.35}
        stroke={INDIGO}
        strokeWidth={2}
      />

      {/* Átmérő AB */}
      <line x1={Ax} y1={baseY} x2={Bx} y2={baseY} stroke={SLATE} strokeWidth={2.2} />

      {/* a és b szeletek színezése */}
      <line x1={Ax} y1={baseY} x2={Tx} y2={baseY} stroke={TEAL} strokeWidth={4} />
      <line x1={Tx} y1={baseY} x2={Bx} y2={baseY} stroke={PURPLE} strokeWidth={4} />

      {/* Thálesz-háromszög oldalai AC és BC */}
      <line x1={Ax} y1={baseY} x2={Cx} y2={Cy} stroke={SLATE} strokeWidth={1.6} />
      <line x1={Bx} y1={baseY} x2={Cx} y2={Cy} stroke={SLATE} strokeWidth={1.6} />

      {/* Sugár OC (számtani közép) és függőleges sugár összehasonlításhoz */}
      <line x1={Ox} y1={baseY} x2={Cx} y2={Cy} stroke={INDIGO} strokeWidth={2.2} strokeDasharray="5 3" />
      <line x1={Ox} y1={baseY} x2={Ox} y2={baseY - R} stroke={INDIGO} strokeWidth={1.3} strokeDasharray="3 3" opacity={0.6} />

      {/* Magasság CT (mértani közép) */}
      <line x1={Tx} y1={baseY} x2={Cx} y2={Cy} stroke={ROSE} strokeWidth={2.8} />

      {/* Magyar derékszög C-nél (negyedkörív + pont) */}
      <path
        d={`M ${c1x.toFixed(1)} ${c1y.toFixed(1)} A ${rC} ${rC} 0 0 0 ${c2x.toFixed(1)} ${c2y.toFixed(1)}`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.4}
      />
      <circle cx={dotCx} cy={dotCy} r={2.2} fill={SLATE} />

      {/* Magyar derékszög T-nél (negyedkörív + pont) */}
      <path
        d={`M ${Tx} ${baseY - rT} A ${rT} ${rT} 0 0 1 ${Tx + rT} ${baseY}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={1.5}
      />
      <circle cx={Tx + 6.5} cy={baseY - 6.5} r={2.2} fill={ROSE} />

      {/* Csúcspontok */}
      {[
        { x: Ax, y: baseY, name: 'A', dx: -12, dy: 4 },
        { x: Bx, y: baseY, name: 'B', dx: 12, dy: 4 },
        { x: Ox, y: baseY, name: 'O', dx: 0, dy: 18 },
        { x: Tx, y: baseY, name: 'T', dx: 0, dy: 18 },
        { x: Cx, y: Cy, name: 'C', dx: -10, dy: -8 },
      ].map((pt) => (
        <g key={pt.name}>
          <circle cx={pt.x} cy={pt.y} r={3.6} fill={SLATE} />
          <text x={pt.x + pt.dx} y={pt.y + pt.dy} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
            {pt.name}
          </text>
        </g>
      ))}

      {/* Feliratok az ábrán */}
      <text x={(Ax + Tx) / 2} y={baseY + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        a
      </text>
      <text x={(Tx + Bx) / 2 + 24} y={baseY + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        b
      </text>
      <text x={Tx - 30} y={(baseY + Cy) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        m = √(ab)
      </text>
      <text x={(Ox + Cx) / 2 + 34} y={(baseY + Cy) / 2 - 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        r = (a + b) / 2
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={426} y={54} width={104} height={154} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={478} y={76} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        Miért igaz?
      </text>
      <text x={478} y={96} textAnchor="middle" fontSize={10} fill={SLATE}>
        Thálesz-tétel:
      </text>
      <text x={478} y={110} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        ∡ACB = 90°
      </text>
      <text x={478} y={130} textAnchor="middle" fontSize={10} fill={ROSE}>
        Magasságtétel:
      </text>
      <text x={478} y={144} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        m = √(ab)
      </text>
      <text x={478} y={166} textAnchor="middle" fontSize={10} fill={INDIGO}>
        Félkör sugara:
      </text>
      <text x={478} y={180} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        r = (a + b) / 2
      </text>
      <text x={478} y={200} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Mindig: m ≤ r
      </text>

      {/* Alsó megjegyzés */}
      <text x={W / 2} y={244} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Egyenlőség (m = r) csak akkor áll fenn, ha T = O, vagyis a = b!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Az f(x) = x + 1/x grafikonja (x > 0)
// ─────────────────────────────────────────────────────────────

export function ReciprocalSumGraph() {
  const W = 540;
  const H = 242;
  const ox = 56;
  const oy = 204;
  const sx = 86; // 1 egység x = 86 px (x ∈ [0, 5])
  const sy = 30; // 1 egység y = 30 px (y ∈ [0, 5.5])
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  // Görbe pontjai x ∈ [0.22, 4.6]
  const pts: string[] = [];
  for (let i = 0; i <= 88; i++) {
    const x = 0.22 + (4.38 * i) / 88;
    const y = x + 1 / x;
    if (y <= 5.5) {
      pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az f(x) = x + 1/x függvény grafikonja x nagyobb mint 0 esetén: minimuma az (1; 2) pontban van, minden pozitív x-re x + 1/x nagyobb vagy egyenlő 2"
    >
      <text x={W / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Az f(x) = x + 1/x függvény (x &gt; 0): minimuma 2, és x = 1-nél veszi fel
      </text>

      {/* Tiltott tartomány (y < 2) halvány sáv */}
      <rect x={ox} y={toY(2)} width={430} height={oy - toY(2)} fill={ROSE_BG} fillOpacity={0.35} />

      {/* Rácsvonalak */}
      {[1, 2, 3, 4, 5].map((n) => (
        <g key={`gx-${n}`}>
          <line x1={toX(n)} y1={34} x2={toX(n)} y2={oy} stroke={GRID} strokeWidth={1} />
          <text x={toX(n)} y={oy + 16} textAnchor="middle" fontSize={10} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}
      {[1, 2, 3, 4, 5].map((n) => (
        <g key={`gy-${n}`}>
          <line x1={ox} y1={toY(n)} x2={486} y2={toY(n)} stroke={GRID} strokeWidth={1} />
          <text x={ox - 10} y={toY(n) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}

      {/* Tengelyek */}
      <line x1={ox} y1={oy} x2={498} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`502,${oy} 493,${oy - 4} 493,${oy + 4}`} fill={SLATE} />
      <text x={508} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={oy} x2={ox} y2={30} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},26 ${ox - 4},35 ${ox + 4},35`} fill={SLATE} />
      <text x={ox - 14} y={32} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* y = x ferde aszimptota */}
      <line x1={ox} y1={oy} x2={toX(4.8)} y2={toY(4.8)} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5 4" />
      <text x={toX(4.4)} y={toY(4.15)} fontSize={10} fill={MUTED}>
        y = x (aszimptota)
      </text>

      {/* y = 2 alsó korlát */}
      <line x1={ox} y1={toY(2)} x2={486} y2={toY(2)} stroke={ROSE} strokeWidth={1.6} strokeDasharray="6 4" />
      <text x={480} y={toY(2) - 6} textAnchor="end" fontSize={11} fontWeight={700} fill={ROSE}>
        alsó korlát: y = 2
      </text>

      {/* Görbe */}
      <polyline points={pts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />

      {/* Minimumpont (1; 2) */}
      <line x1={toX(1)} y1={oy} x2={toX(1)} y2={toY(2)} stroke={TEAL} strokeWidth={1.4} strokeDasharray="3 3" />
      <circle cx={toX(1)} cy={toY(2)} r={5.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.8} />
      <rect x={toX(1) + 14} y={toY(2) - 34} width={154} height={26} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={toX(1) + 91} y={toY(2) - 17} textAnchor="middle" fontSize={11} fontWeight={700} fill="#115e59">
        Minimum: (1; 2)  (x = 1/x)
      </text>

      {/* Képlet címke */}
      <text x={toX(3.3)} y={toY(4.05)} fontSize={12} fontWeight={700} fill={INDIGO}>
        y = x + 1/x
      </text>
      <text x={toX(2.8)} y={toY(0.85)} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
        Pozitív x-re az érték soha nem esik 2 alá!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Állandó kerületű téglalap maximális területe (K = 24 → négyzet 6×6)
// ─────────────────────────────────────────────────────────────

export function MaxAreaRectangleFigure() {
  const W = 560;
  const H = 224;
  // 3 téglalap: K = 24 → a + b = 12
  // 1) 2 × 10 → T = 20
  // 2) 4 × 8  → T = 32
  // 3) 6 × 6  → T = 36 (MAX, négyzet!)
  const unit = 12; // 1 egység = 12 px
  const rCorner = 11;

  const rects = [
    { a: 10, b: 2, cx: 88, label: '10 × 2', area: 'T = 20', color: MUTED, bg: '#f1f5f9', best: false },
    { a: 8, b: 4, cx: 264, label: '8 × 4', area: 'T = 32', color: INDIGO, bg: INDIGO_BG, best: false },
    { a: 6, b: 6, cx: 452, label: '6 × 6 (négyzet)', area: 'T = 36 (MAX)', color: TEAL, bg: TEAL_BG, best: true },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Állandó kerületű K = 24 téglalapok területének összehasonlítása: 10 szor 2 területe 20, 8 szor 4 területe 32, a 6 szor 6 négyzet területe maximális, 36"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Adott összeg (K = 24, azaz a + b = 12) → maximális szorzat (terület)
      </text>

      {rects.map((r) => {
        const rw = r.a * unit;
        const rh = r.b * unit;
        const rx = r.cx - rw / 2;
        const ry = 104 - rh / 2;
        const rc = Math.min(rCorner, rh * 0.45);
        return (
          <g key={r.label}>
            <rect
              x={rx}
              y={ry}
              width={rw}
              height={rh}
              fill={r.bg}
              stroke={r.color}
              strokeWidth={r.best ? 2.6 : 1.8}
            />
            {/* Magyar derékszög a bal alsó sarokban (negyedkörív + pont) */}
            <path
              d={`M ${rx} ${ry + rh - rc} A ${rc} ${rc} 0 0 1 ${rx + rc} ${ry + rh}`}
              fill="none"
              stroke={r.color}
              strokeWidth={1.3}
            />
            <circle cx={rx + rc * 0.4} cy={ry + rh - rc * 0.4} r={2.2} fill={r.color} />

            {/* Oldalhosszak */}
            <text x={r.cx} y={ry - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              a = {r.a}
            </text>
            <text x={rx - 14} y={ry + rh / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              b = {r.b}
            </text>

            {/* Címkék alul */}
            <text x={r.cx} y={162} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={r.color}>
              {r.label}
            </text>
            <text x={r.cx} y={180} textAnchor="middle" fontSize={12} fontWeight={700} fill={r.best ? '#115e59' : SLATE}>
              {r.area}
            </text>
          </g>
        );
      })}

      <rect x={44} y={192} width={472} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1} />
      <text x={W / 2} y={208} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
        √(ab) ≤ (a + b) / 2 = 6  ⇒  T = ab ≤ 36, és egyenlőség pontosan a = b = 6 esetén!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Állandó területű téglalap minimális kerülete (T = 36 → négyzet 6×6)
// ─────────────────────────────────────────────────────────────

export function MinPerimeterRectangleFigure() {
  const W = 560;
  const H = 224;
  // T = 36:
  // 1) 18 × 2 → K = 40 (arányosan rajzolva: 144×16)
  // 2) 9 × 4  → K = 26 (arányosan rajzolva: 90×40)
  // 3) 6 × 6  → K = 24 (MIN, négyzet: 66×66)
  const rects = [
    { a: 18, b: 2, rw: 144, rh: 18, cx: 92, label: '18 × 2', perim: 'K = 40', color: MUTED, bg: '#f1f5f9', best: false },
    { a: 9, b: 4, rw: 96, rh: 42, cx: 282, label: '9 × 4', perim: 'K = 26', color: INDIGO, bg: INDIGO_BG, best: false },
    { a: 6, b: 6, rw: 66, rh: 66, cx: 454, label: '6 × 6 (négyzet)', perim: 'K = 24 (MIN)', color: TEAL, bg: TEAL_BG, best: true },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Állandó T = 36 területű téglalapok kerületének összehasonlítása: 18 szor 2 kerülete 40, 9 szor 4 kerülete 26, a 6 szor 6 négyzet kerülete minimális, 24"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Adott szorzat (T = ab = 36) → minimális összeg (kerület)
      </text>

      {rects.map((r) => {
        const rx = r.cx - r.rw / 2;
        const ry = 100 - r.rh / 2;
        const rc = Math.min(11, r.rh * 0.45);
        return (
          <g key={r.label}>
            <rect
              x={rx}
              y={ry}
              width={r.rw}
              height={r.rh}
              fill={r.bg}
              stroke={r.color}
              strokeWidth={r.best ? 2.6 : 1.8}
            />
            {/* Magyar derékszög a bal alsó sarokban (negyedkörív + pont) */}
            <path
              d={`M ${rx} ${ry + r.rh - rc} A ${rc} ${rc} 0 0 1 ${rx + rc} ${ry + r.rh}`}
              fill="none"
              stroke={r.color}
              strokeWidth={1.3}
            />
            <circle cx={rx + rc * 0.4} cy={ry + r.rh - rc * 0.4} r={2.2} fill={r.color} />

            <text x={r.cx} y={ry - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              a = {r.a}
            </text>
            <text x={rx - 14} y={ry + r.rh / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              b = {r.b}
            </text>
            <text x={r.cx} y={ry + r.rh / 2 + 4} textAnchor="middle" fontSize={10} fontWeight={600} fill={r.color}>
              T = 36
            </text>

            <text x={r.cx} y={160} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={r.color}>
              {r.label}
            </text>
            <text x={r.cx} y={178} textAnchor="middle" fontSize={12} fontWeight={700} fill={r.best ? '#115e59' : SLATE}>
              {r.perim}
            </text>
          </g>
        );
      })}

      <rect x={44} y={192} width={472} height={24} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1} />
      <text x={W / 2} y={208} textAnchor="middle" fontSize={11} fontWeight={600} fill="#115e59">
        K = 2(a + b) ≥ 4√(ab) = 4 · 6 = 24, és egyenlőség pontosan a = b = 6 esetén!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Háromváltozós számtani–mértani közép: adott térfogatú doboz (V = 64)
// ─────────────────────────────────────────────────────────────

export function ThreeVariableAmGmBox() {
  const W = 540;
  const H = 228;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Háromváltozós számtani-mértani egyenlőtlenség alkalmazása: V = 64 térfogatú téglatestek közül a 4 szor 4 szor 4 kocka felszíne a legkisebb, A = 96"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        3 változós számtani–mértani közép: adott V = 64 térfogat → minimális felszín
      </text>

      {/* Bal oldali kártya: megnyúlt téglatest 2×4×8 */}
      <rect x={18} y={36} width={236} height={148} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      {/* 3D téglatest vázlat: elülső lap 110×32, eltolás (+26, -18) */}
      <polygon points="56,118 166,118 192,100 82,100" fill="#e2e8f0" stroke={SLATE} strokeWidth={1.4} />
      <polygon points="166,118 192,100 192,134 166,152" fill="#cbd5e1" stroke={SLATE} strokeWidth={1.4} />
      <rect x={56} y={118} width={110} height={34} fill="#f1f5f9" stroke={SLATE} strokeWidth={1.5} />
      <text x={111} y={166} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        a = 8, b = 4, c = 2
      </text>
      <text x={136} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Megnyúlt téglatest (V = 64)
      </text>
      <text x={136} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Felszín: A = 2(32 + 16 + 8) = 112
      </text>

      {/* Nyíl középen */}
      <text x={270} y={114} textAnchor="middle" fontSize={20} fontWeight={700} fill={TEAL}>
        →
      </text>

      {/* Jobb oldali kártya: kocka 4×4×4 */}
      <rect x={286} y={36} width={236} height={148} rx={12} fill={TEAL_BG} fillOpacity={0.55} stroke={TEAL} strokeWidth={1.8} />
      {/* 3D kocka vázlat: elülső lap 56×56, eltolás (+22, -18) */}
      <polygon points="366,94 422,94 444,76 388,76" fill="#99f6e4" stroke={TEAL} strokeWidth={1.5} />
      <polygon points="422,94 444,76 444,132 422,150" fill="#5eead4" stroke={TEAL} strokeWidth={1.5} />
      <rect x={366} y={94} width={56} height={56} fill="#ccfbf1" stroke={TEAL} strokeWidth={1.8} />
      <text x={394} y={126} textAnchor="middle" fontSize={11} fontWeight={700} fill="#115e59">
        4 × 4 × 4
      </text>
      <text x={404} y={56} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#115e59">
        Kocka (V = 64) – OPTIMÁLIS
      </text>
      <text x={404} y={170} textAnchor="middle" fontSize={12} fontWeight={700} fill="#115e59">
        Felszín: A = 6 · 16 = 96 (MIN)
      </text>

      {/* Alsó képlet */}
      <rect x={24} y={194} width={492} height={26} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1} />
      <text x={W / 2} y={211} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_INDIGO}>
        (ab + bc + ca) / 3 ≥ ∛(a²b²c²) = ∛(V²) = 16  ⇒  A = 2(ab + bc + ca) ≥ 96
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Paraméteres másodfokú egyenlet: gyökök száma és előjele
// ─────────────────────────────────────────────────────────────

export function ParametricRootSignsTable() {
  const W = 560;
  const H = 244;
  const rows = [
    {
      cond: '2 különböző pozitív gyök',
      d: 'D > 0',
      s: 'x₁ + x₂ > 0',
      p: 'x₁ · x₂ > 0',
      color: TEAL,
      bg: TEAL_BG,
    },
    {
      cond: '2 különböző negatív gyök',
      d: 'D > 0',
      s: 'x₁ + x₂ < 0',
      p: 'x₁ · x₂ > 0',
      color: INDIGO,
      bg: INDIGO_BG,
    },
    {
      cond: '2 ellentétes előjelű gyök',
      d: '(auto > 0)',
      s: 'tetszőleges',
      p: 'x₁ · x₂ < 0',
      color: PURPLE,
      bg: LILAC,
    },
    {
      cond: 'Az egyik gyök 0 (a másik ≠ 0)',
      d: '(auto > 0)',
      s: 'x₁ + x₂ ≠ 0',
      p: 'x₁ · x₂ = 0',
      color: AMBER,
      bg: AMBER_BG,
    },
    {
      cond: 'Nincs valós gyök',
      d: 'D < 0',
      s: '—',
      p: '—',
      color: ROSE,
      bg: ROSE_BG,
    },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Paraméteres másodfokú egyenlet gyökelőjelének feltételtáblázata a diszkrimináns és a Viète-formulák segítségével"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Gyökök száma és előjele: D és Viète-formulák (feltéve a ≠ 0)
      </text>

      {/* Fejléc */}
      <rect x={16} y={32} width={528} height={28} rx={6} fill={SLATE} />
      <text x={118} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        Követelmény a gyökökre
      </text>
      <text x={274} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        Diszkrimináns
      </text>
      <text x={378} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        Összeg (−b/a)
      </text>
      <text x={486} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        Szorzat (c/a)
      </text>

      {/* Sorok */}
      {rows.map((r, i) => {
        const y = 66 + i * 33;
        return (
          <g key={r.cond}>
            <rect x={16} y={y} width={528} height={28} rx={6} fill={r.bg} stroke={r.color} strokeWidth={1} />
            <text x={28} y={y + 18} fontSize={11} fontWeight={700} fill={SLATE}>
              {r.cond}
            </text>
            <text x={274} y={y + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={r.color}>
              {r.d}
            </text>
            <text x={378} y={y + 18} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              {r.s}
            </text>
            <text x={486} y={y + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={r.color}>
              {r.p}
            </text>
          </g>
        );
      })}

      <text x={W / 2} y={238} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
        FIGYELEM: Ha „két pozitív gyök” szerepel („különböző” nélkül), akkor D ≥ 0 kell!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Grafikus paramétervizsgálat: |x² − 4| = p vízszintes egyenesekkel
// ─────────────────────────────────────────────────────────────

export function GraphicalParameterSweep() {
  const W = 560;
  const H = 250;
  const ox = 200;
  const oy = 196;
  const sx = 46; // 1 egység x = 46 px (x ∈ [-3.4, 3.4])
  const sy = 28; // 1 egység y = 28 px (y ∈ [-1, 5.5])
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  // f(x) = |x² − 4| pontjai x ∈ [-3.05, 3.05]
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = -3.05 + (6.1 * i) / 120;
    const y = Math.abs(x * x - 4);
    if (y <= 5.4) {
      pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
    }
  }

  const lines = [
    { p: 4.8, label: 'p > 4 → 2 gyök', color: INDIGO },
    { p: 4, label: 'p = 4 → 3 gyök', color: PURPLE },
    { p: 2, label: '0 < p < 4 → 4 gyök', color: TEAL },
    { p: 0, label: 'p = 0 → 2 gyök', color: AMBER },
    { p: -0.7, label: 'p < 0 → 0 gyök', color: ROSE },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az abszolút érték x négyzet mínusz 4 egyenlő p egyenlet grafikus megoldásszáma vízszintes y = p egyenesek metszéspontjaival"
    >
      <text x={W / 2} y={19} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Grafikus paramétervizsgálat: |x² − 4| = p megoldásszáma
      </text>

      {/* Tengelyek */}
      <line x1={38} y1={oy} x2={366} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`370,${oy} 361,${oy - 4} 361,${oy + 4}`} fill={SLATE} />
      <text x={376} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={226} x2={ox} y2={34} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox},30 ${ox - 4},39 ${ox + 4},39`} fill={SLATE} />
      <text x={ox - 12} y={36} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Tengelyfeliratok */}
      {[-2, 2].map((n) => (
        <g key={`tx-${n}`}>
          <line x1={toX(n)} y1={oy - 4} x2={toX(n)} y2={oy + 4} stroke={SLATE} strokeWidth={1.2} />
          <text x={toX(n)} y={oy + 16} textAnchor="middle" fontSize={10} fill={SLATE}>
            {n}
          </text>
        </g>
      ))}
      <text x={ox - 10} y={toY(4) + 3} textAnchor="end" fontSize={10} fontWeight={700} fill={PURPLE}>
        4
      </text>

      {/* Vízszintes y = p egyenesek */}
      {lines.map((l) => (
        <line
          key={l.label}
          x1={46}
          y1={toY(l.p)}
          x2={360}
          y2={toY(l.p)}
          stroke={l.color}
          strokeWidth={l.p === 0 ? 0 : 1.5}
          strokeDasharray="5 3"
        />
      ))}

      {/* f(x) = |x² − 4| görbe */}
      <polyline points={pts.join(' ')} fill="none" stroke={DARK_INDIGO} strokeWidth={2.6} />

      {/* Metszéspontok kiemelése p = 2-nél (4 db) és p = 4-nél (3 db) */}
      {[-Math.sqrt(6), -Math.sqrt(2), Math.sqrt(2), Math.sqrt(6)].map((xv, idx) => (
        <circle key={`p2-${idx}`} cx={toX(xv)} cy={toY(2)} r={3.6} fill={TEAL} stroke="#ffffff" strokeWidth={1.2} />
      ))}
      {[-Math.sqrt(8), 0, Math.sqrt(8)].map((xv, idx) => (
        <circle key={`p4-${idx}`} cx={toX(xv)} cy={toY(4)} r={3.6} fill={PURPLE} stroke="#ffffff" strokeWidth={1.2} />
      ))}

      {/* Jobb oldali jelmagyarázat */}
      <rect x={392} y={40} width={156} height={184} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={470} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        y = p metszéspontok
      </text>
      {lines.map((l, i) => (
        <g key={`leg-${l.label}`}>
          <rect x={402} y={70 + i * 29} width={136} height={23} rx={5} fill={l.color} fillOpacity={0.12} />
          <text x={470} y={85 + i * 29} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={l.color}>
            {l.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
