/** 8.2 Alapfüggvények és grafikonjuk – egyedi SVG-ábrák (0 nyers ^ és _). */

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

/** Folytonos görbe SVG polyline/path pontsorozatának generálása. */
function samplePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = fn(x);
    const px = toX(x).toFixed(1);
    const py = toY(y).toFixed(1);
    parts.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
  }
  return parts.join(' ');
}

// ─────────────────────────────────────────────────────────────
// 1. Lineáris függvény: meredekség lépcsője és y-tengelymetszet
// ─────────────────────────────────────────────────────────────

export function LinearFunctionGraph() {
  const ox = 112;
  const oy = 186;
  const sx = 42;
  const sy = 36;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  // f(x) = (1/2)x + 1: pontok (-2;0), (0;1), (2;2), (4;3)
  return (
    <svg
      viewBox="0 0 560 250"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Lineáris függvény grafikonja: f(x) = (1/2)x + 1, y-tengelymetszet (0; 1), meredekség lépcsője Δx = 2 és Δy = 1"
    >
      <text x={280} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Lineáris függvény: f(x) = m · x + b
      </text>

      {/* Rács */}
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={224} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2, 3, 4].map((yi) => (
        <line key={`gy-${yi}`} x1={24} y1={toY(yi)} x2={300} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={20} y1={oy} x2={304} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`310,${oy} 301,${oy - 4} 301,${oy + 4}`} fill={SLATE} />
      <text x={315} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={228} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skála */}
      <text x={ox - 10} y={oy + 14} fontSize={10} fill={MUTED}>
        0
      </text>
      {[-2, -1, 1, 2, 3, 4].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-1, 1, 2, 3].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 10} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      {/* Meredekség lépcsője: (0;1) -> (2;1) -> (2;2), derékszög (2;1)-ben */}
      <line x1={toX(0)} y1={toY(1)} x2={toX(2)} y2={toY(1)} stroke={TEAL} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={toX(2)} y1={toY(1)} x2={toX(2)} y2={toY(2)} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      {/* Magyar derékszög-jelölés (negyedkörív + benne pont) a (2;1) csúcsban */}
      <path
        d={`M ${toX(2) - 11} ${toY(1)} A 11 11 0 0 1 ${toX(2)} ${toY(1) - 11}`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.3}
      />
      <circle cx={toX(2) - 4.5} cy={toY(1) - 4.5} r={1.4} fill={SLATE} />

      <text x={toX(1)} y={toY(1) + 14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        Δx = 2
      </text>
      <text x={toX(2) + 6} y={toY(1.5) + 3} fontSize={10.5} fontWeight={700} fill={ROSE}>
        Δy = 1
      </text>

      {/* Egyenes: f(x) = 0,5x + 1 */}
      <line x1={toX(-2.2)} y1={toY(-0.1)} x2={toX(4.3)} y2={toY(3.15)} stroke={PURPLE} strokeWidth={2.8} />

      {/* Kiemelt pontok */}
      <circle cx={toX(-2)} cy={toY(0)} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(0)} cy={toY(1)} r={5} fill={INDIGO} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(2)} cy={toY(2)} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(4)} cy={toY(3)} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />

      <text x={toX(0) - 8} y={toY(1) - 8} textAnchor="end" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        (0; 1)
      </text>
      <text x={toX(4) - 4} y={toY(3) - 9} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        f(x) = ½x + 1
      </text>
      <text x={toX(-2) + 2} y={toY(0) - 9} textAnchor="middle" fontSize={10} fontWeight={700} fill={AMBER}>
        zérushely: −2
      </text>

      {/* Jobb oldali magyarázó kártyák */}
      <rect x={338} y={42} width={206} height={86} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={352} y={62} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Meredekség (m)
      </text>
      <text x={352} y={81} fontSize={11} fill={SLATE}>
        m = Δy / Δx = 1 / 2 = 0,5
      </text>
      <text x={352} y={99} fontSize={10.5} fill={MUTED}>
        m &gt; 0: szigorúan növő
      </text>
      <text x={352} y={115} fontSize={10.5} fill={MUTED}>
        m &lt; 0: csökkenő  |  m = 0: állandó
      </text>

      <rect x={338} y={140} width={206} height={86} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={352} y={160} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Tengelymetszetek
      </text>
      <text x={352} y={179} fontSize={11} fill={SLATE}>
        y-tengelymetszet: (0; b) = (0; 1)
      </text>
      <text x={352} y={197} fontSize={11} fill={SLATE}>
        Zérushely: m·x + b = 0 → x = −b/m
      </text>
      <text x={352} y={214} fontSize={10.5} fill={MUTED}>
        Itt: ½x + 1 = 0 → x = −2
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Abszolútérték- és négyzetgyökfüggvény grafikonja
// ─────────────────────────────────────────────────────────────

export function AbsAndSqrtGraph() {
  // Bal panel: f(x) = |x|
  const ox1 = 140;
  const oy1 = 190;
  const s1 = 36;
  const toX1 = (x: number) => ox1 + x * s1;
  const toY1 = (y: number) => oy1 - y * s1;

  // Jobb panel: g(x) = √x
  const ox2 = 344;
  const oy2 = 190;
  const sx2 = 36;
  const sy2 = 42;
  const toX2 = (x: number) => ox2 + x * sx2;
  const toY2 = (y: number) => oy2 - y * sy2;

  const sqrtPath = samplePath((x) => Math.sqrt(x), 0, 5.2, 60, toX2, toY2);

  return (
    <svg
      viewBox="0 0 560 246"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Az abszolútérték-függvény f(x) = |x| V-alakú grafikonja és a négyzetgyökfüggvény g(x) = √x grafikonja egymás mellett"
    >
      {/* Bal panel: |x| */}
      <rect x={14} y={12} width={254} height={222} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={141} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        f(x) = |x| (abszolútérték)
      </text>

      {[-3, -2, -1, 1, 2, 3].map((xi) => (
        <line key={`a-gx-${xi}`} x1={toX1(xi)} y1={48} x2={toX1(xi)} y2={206} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3].map((yi) => (
        <line key={`a-gy-${yi}`} x1={30} y1={toY1(yi)} x2={252} y2={toY1(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={26} y1={oy1} x2={252} y2={oy1} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`257,${oy1} 249,${oy1 - 3.5} 249,${oy1 + 3.5}`} fill={SLATE} />
      <text x={256} y={oy1 + 14} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={ox1} y1={210} x2={ox1} y2={48} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox1},43 ${ox1 - 3.5},51 ${ox1 + 3.5},51`} fill={SLATE} />
      <text x={ox1 - 12} y={52} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2].map((xi) => (
        <text key={`a-tx-${xi}`} x={toX1(xi)} y={oy1 + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[1, 2, 3].map((yi) => (
        <text key={`a-ty-${yi}`} x={ox1 - 8} y={toY1(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi}
        </text>
      ))}

      <polyline
        points={`${toX1(-3.2)},${toY1(3.2)} ${toX1(0)},${toY1(0)} ${toX1(3.2)},${toY1(3.2)}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.6}
      />
      {[
        [-2, 2],
        [-1, 1],
        [0, 0],
        [1, 1],
        [2, 2],
      ].map(([x, y]) => (
        <circle key={`ap-${x}`} cx={toX1(x)} cy={toY1(y)} r={4} fill={x === 0 ? ROSE : PURPLE} stroke="#fff" strokeWidth={1.3} />
      ))}
      <text x={141} y={224} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        D = ℝ  |  R = [0; ∞)  |  min: (0; 0)
      </text>

      {/* Jobb panel: √x */}
      <rect x={286} y={12} width={260} height={222} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={416} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        g(x) = √x (négyzetgyök)
      </text>

      {[1, 2, 3, 4, 5].map((xi) => (
        <line key={`s-gx-${xi}`} x1={toX2(xi)} y1={48} x2={toX2(xi)} y2={206} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3].map((yi) => (
        <line key={`s-gy-${yi}`} x1={322} y1={toY2(yi)} x2={532} y2={toY2(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={318} y1={oy2} x2={530} y2={oy2} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`536,${oy2} 528,${oy2 - 3.5} 528,${oy2 + 3.5}`} fill={SLATE} />
      <text x={534} y={oy2 + 14} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={ox2} y1={210} x2={ox2} y2={48} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${ox2},43 ${ox2 - 3.5},51 ${ox2 + 3.5},51`} fill={SLATE} />
      <text x={ox2 - 12} y={52} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[1, 2, 3, 4, 5].map((xi) => (
        <text key={`s-tx-${xi}`} x={toX2(xi)} y={oy2 + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi}
        </text>
      ))}
      {[1, 2, 3].map((yi) => (
        <text key={`s-ty-${yi}`} x={ox2 - 8} y={toY2(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi}
        </text>
      ))}

      <path d={sqrtPath} fill="none" stroke={TEAL} strokeWidth={2.6} />
      {[
        [0, 0],
        [1, 1],
        [4, 2],
      ].map(([x, y]) => (
        <circle key={`sp-${x}`} cx={toX2(x)} cy={toY2(y)} r={4.2} fill={x === 0 ? ROSE : TEAL} stroke="#fff" strokeWidth={1.3} />
      ))}
      <text x={toX2(4)} y={toY2(2) - 10} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        (4; 2)
      </text>
      <text x={toX2(1) + 14} y={toY2(1) - 8} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        (1; 1)
      </text>
      <text x={416} y={224} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        D = [0; ∞)  |  R = [0; ∞)  |  szig. növő
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Másodfokú függvény: parabola csúcspontja, tengelye, nyílásiránya
// ─────────────────────────────────────────────────────────────

export function QuadraticParabolaGraph() {
  // Bal panel: f(x) = (x - 1)² - 2 (felfelé nyíló, csúcspont V(1; -2))
  const ox1 = 114;
  const oy1 = 148;
  const sx1 = 36;
  const sy1 = 28;
  const toX1 = (x: number) => ox1 + x * sx1;
  const toY1 = (y: number) => oy1 - y * sy1;
  const path1 = samplePath((x) => (x - 1) * (x - 1) - 2, -1.25, 3.25, 60, toX1, toY1);

  // Jobb panel: g(x) = -x² + 3 (lefelé nyíló, csúcspont V(0; 3))
  const ox2 = 418;
  const oy2 = 160;
  const sx2 = 38;
  const sy2 = 28;
  const toX2 = (x: number) => ox2 + x * sx2;
  const toY2 = (y: number) => oy2 - y * sy2;
  const path2 = samplePath((x) => -x * x + 3, -2.25, 2.25, 60, toX2, toY2);

  return (
    <svg
      viewBox="0 0 560 250"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Két parabola: balra a felfelé nyíló f(x) = (x − 1)² − 2 csúcspontja (1; −2), jobbra a lefelé nyíló g(x) = −x² + 3 csúcspontja (0; 3)"
    >
      {/* Bal panel */}
      <rect x={12} y={10} width={262} height={230} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={143} y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        a &gt; 0 (felfelé nyílik): f(x) = (x − 1)² − 2
      </text>

      {[-1, 1, 2, 3].map((xi) => (
        <line key={`p1-gx-${xi}`} x1={toX1(xi)} y1={46} x2={toX1(xi)} y2={212} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <line key={`p1-gy-${yi}`} x1={38} y1={toY1(yi)} x2={256} y2={toY1(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Szimmetriatengely x = 1 */}
      <line x1={toX1(1)} y1={46} x2={toX1(1)} y2={212} stroke={AMBER} strokeWidth={1.5} strokeDasharray="5 3" />
      <text x={toX1(1) + 5} y={56} fontSize={9.5} fontWeight={700} fill={AMBER}>
        x = 1
      </text>

      <line x1={34} y1={oy1} x2={254} y2={oy1} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`260,${oy1} 252,${oy1 - 3.5} 252,${oy1 + 3.5}`} fill={SLATE} />
      <line x1={ox1} y1={214} x2={ox1} y2={44} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox1},39 ${ox1 - 3.5},47 ${ox1 + 3.5},47`} fill={SLATE} />

      <path d={path1} fill="none" stroke={PURPLE} strokeWidth={2.6} />
      {[
        [-1, 2],
        [0, -1],
        [1, -2],
        [2, -1],
        [3, 2],
      ].map(([x, y]) => (
        <circle key={`q1-${x}`} cx={toX1(x)} cy={toY1(y)} r={x === 1 ? 5 : 3.6} fill={x === 1 ? ROSE : PURPLE} stroke="#fff" strokeWidth={1.2} />
      ))}
      <text x={toX1(1) + 8} y={toY1(-2) + 4} fontSize={10} fontWeight={700} fill={ROSE}>
        V(1; −2) min
      </text>
      <text x={143} y={230} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        R = [−2; ∞)  |  (−∞; 1]-en csökken, [1; ∞)-en nő
      </text>

      {/* Jobb panel */}
      <rect x={286} y={10} width={262} height={230} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={417} y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        a &lt; 0 (lefelé nyílik): g(x) = −x² + 3
      </text>

      {[-2, -1, 1, 2].map((xi) => (
        <line key={`p2-gx-${xi}`} x1={toX2(xi)} y1={46} x2={toX2(xi)} y2={212} stroke={GRID} strokeWidth={1} />
      ))}
      {[-1, 1, 2, 3].map((yi) => (
        <line key={`p2-gy-${yi}`} x1={314} y1={toY2(yi)} x2={524} y2={toY2(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={310} y1={oy2} x2={526} y2={oy2} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`532,${oy2} 524,${oy2 - 3.5} 524,${oy2 + 3.5}`} fill={SLATE} />
      <line x1={ox2} y1={214} x2={ox2} y2={44} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox2},39 ${ox2 - 3.5},47 ${ox2 + 3.5},47`} fill={SLATE} />

      <path d={path2} fill="none" stroke={INDIGO} strokeWidth={2.6} />
      {[
        [-2, -1],
        [-1, 2],
        [0, 3],
        [1, 2],
        [2, -1],
      ].map(([x, y]) => (
        <circle key={`q2-${x}`} cx={toX2(x)} cy={toY2(y)} r={x === 0 ? 5 : 3.6} fill={x === 0 ? ROSE : INDIGO} stroke="#fff" strokeWidth={1.2} />
      ))}
      <text x={toX2(0) + 10} y={toY2(3) - 4} fontSize={10} fontWeight={700} fill={ROSE}>
        V(0; 3) max
      </text>
      <text x={417} y={230} textAnchor="middle" fontSize={10} fontWeight={600} fill={MUTED}>
        R = (−∞; 3]  |  tengely: x = 0 (y-tengely)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Fordított arányosság (1/x hiperbola és aszimptotái)
// ─────────────────────────────────────────────────────────────

export function InverseProportionHyperbolaGraph() {
  const ox = 166;
  const oy = 136;
  const s = 32;
  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;

  // f(x) = 2/x
  const posBranch = samplePath((x) => 2 / x, 0.52, 4.1, 60, toX, toY);
  const negBranch = samplePath((x) => 2 / x, -4.1, -0.52, 60, toX, toY);

  return (
    <svg
      viewBox="0 0 560 250"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Fordított arányosság grafikonja: f(x) = 2/x kétágú hiperbola az I. és III. síknegyedben, a két koordinátatengely aszimptota"
    >
      <text x={280} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Fordított arányosság: f(x) = c / x (hiperbola)
      </text>

      {[-4, -3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`h-gx-${xi}`} x1={toX(xi)} y1={34} x2={toX(xi)} y2={236} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((yi) => (
        <line key={`h-gy-${yi}`} x1={30} y1={toY(yi)} x2={302} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Aszimptoták kiemelése (tengelyek mentén szaggatott piros) */}
      <line x1={30} y1={oy} x2={304} y2={oy} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={ox} y1={236} x2={ox} y2={34} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />

      <polygon points={`310,${oy} 301,${oy - 4} 301,${oy + 4}`} fill={SLATE} />
      <text x={314} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <polygon points={`${ox},29 ${ox - 4},38 ${ox + 4},38`} fill={SLATE} />
      <text x={ox - 14} y={38} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 4].map((xi) => (
        <text key={`h-tx-${xi}`} x={toX(xi)} y={oy + 13} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <text key={`h-ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={posBranch} fill="none" stroke={PURPLE} strokeWidth={2.7} />
      <path d={negBranch} fill="none" stroke={PURPLE} strokeWidth={2.7} />

      {[
        [1, 2],
        [2, 1],
        [-1, -2],
        [-2, -1],
      ].map(([x, y]) => (
        <circle key={`hp-${x}`} cx={toX(x)} cy={toY(y)} r={4.2} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />
      ))}

      <text x={toX(2) + 6} y={toY(1) - 8} fontSize={10.5} fontWeight={700} fill={PURPLE}>
        f(x) = 2/x
      </text>
      <text x={toX(1) + 6} y={toY(2) + 3} fontSize={9.5} fill={DARK_PURPLE}>
        (1; 2)
      </text>
      <text x={toX(-2) - 4} y={toY(-1) + 14} textAnchor="end" fontSize={9.5} fill={DARK_PURPLE}>
        (−2; −1)
      </text>

      {/* Jobb oldali összefoglaló kártyák */}
      <rect x={338} y={38} width={208} height={92} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={352} y={58} fontSize={11.5} fontWeight={700} fill={ROSE}>
        Aszimptoták (közelítő egyenesek)
      </text>
      <text x={352} y={77} fontSize={10.5} fill={SLATE}>
        Függőleges: x = 0 (y-tengely)
      </text>
      <text x={352} y={95} fontSize={10.5} fill={SLATE}>
        Vízszintes: y = 0 (x-tengely)
      </text>
      <text x={352} y={114} fontSize={10} fill={MUTED}>
        A görbe soha nem metszi a tengelyeket!
      </text>

      <rect x={338} y={142} width={208} height={92} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={352} y={162} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Fő tulajdonságok (c &gt; 0)
      </text>
      <text x={352} y={181} fontSize={10.5} fill={SLATE}>
        D = ℝ \ &#123;0&#125;,   R = ℝ \ &#123;0&#125;
      </text>
      <text x={352} y={199} fontSize={10.5} fill={SLATE}>
        Mindkét ágon szig. csökkenő (c &gt; 0)
      </text>
      <text x={352} y={217} fontSize={10} fill={MUTED}>
        Páratlan: origóra szimmetrikus, nincs zérushely
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Exponenciális függvény: 2ˣ és (1/2)ˣ egy koordinátarendszerben
// ─────────────────────────────────────────────────────────────

export function ExponentialFunctionsGraph() {
  const ox = 172;
  const oy = 204;
  const sx = 48;
  const sy = 36;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const exp2 = samplePath((x) => Math.pow(2, x), -2.6, 2.15, 70, toX, toY);
  const expHalf = samplePath((x) => Math.pow(0.5, x), -2.15, 2.6, 70, toX, toY);

  return (
    <svg
      viewBox="0 0 560 250"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Exponenciális függvények grafikonja: f(x) = 2ˣ növő és g(x) = (1/2)ˣ csökkenő görbe, közös (0; 1) fix ponttal és y = 0 vízszintes aszimptotával"
    >
      <text x={280} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Exponenciális függvény: f(x) = aˣ  (a &gt; 0, a ≠ 1)
      </text>

      {[-2, -1, 1, 2].map((xi) => (
        <line key={`e-gx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={220} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4].map((yi) => (
        <line key={`e-gy-${yi}`} x1={38} y1={toY(yi)} x2={304} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Vízszintes aszimptota y = 0 */}
      <line x1={34} y1={oy} x2={306} y2={oy} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <polygon points={`312,${oy} 303,${oy - 4} 303,${oy + 4}`} fill={SLATE} />
      <text x={316} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={226} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2].map((xi) => (
        <text key={`e-tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[1, 2, 3, 4].map((yi) => (
        <text key={`e-ty-${yi}`} x={ox - 9} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi}
        </text>
      ))}

      {/* Görbék */}
      <path d={exp2} fill="none" stroke={PURPLE} strokeWidth={2.7} />
      <path d={expHalf} fill="none" stroke={TEAL} strokeWidth={2.7} />

      {/* Pontok */}
      <circle cx={toX(1)} cy={toY(2)} r={3.8} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(2)} cy={toY(4)} r={3.8} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(-1)} cy={toY(2)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(-2)} cy={toY(4)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />
      {/* Közös (0; 1) fix pont */}
      <circle cx={toX(0)} cy={toY(1)} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.6} />
      <text x={toX(0) + 10} y={toY(1) + 15} fontSize={10.5} fontWeight={700} fill={ROSE}>
        (0; 1) fix pont
      </text>

      <text x={toX(2) - 4} y={toY(4) - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
        f(x) = 2ˣ
      </text>
      <text x={toX(-2) + 4} y={toY(4) - 8} textAnchor="start" fontSize={11} fontWeight={700} fill={TEAL}>
        g(x) = (½)ˣ
      </text>

      {/* Jobb oldali kártyák */}
      <rect x={338} y={38} width={208} height={90} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={352} y={58} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Alap szerepe (a)
      </text>
      <text x={352} y={77} fontSize={10.5} fill={PURPLE} fontWeight={700}>
        a &gt; 1: szigorúan növő (2ˣ)
      </text>
      <text x={352} y={95} fontSize={10.5} fill={TEAL} fontWeight={700}>
        0 &lt; a &lt; 1: szig. csökkenő ((½)ˣ)
      </text>
      <text x={352} y={114} fontSize={10} fill={MUTED}>
        A két görbe az y-tengelyre tükörképe egymásnak
      </text>

      <rect x={338} y={140} width={208} height={92} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={352} y={160} fontSize={11.5} fontWeight={700} fill={ROSE}>
        Közös tulajdonságok
      </text>
      <text x={352} y={179} fontSize={10.5} fill={SLATE}>
        D = ℝ,   R = (0; ∞)  (mindig pozitív!)
      </text>
      <text x={352} y={197} fontSize={10.5} fill={SLATE}>
        Mindig átmegy a (0; 1) ponton (a⁰ = 1)
      </text>
      <text x={352} y={215} fontSize={10} fill={MUTED}>
        Nincs zérushely; y = 0 vízszintes aszimptota
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Logaritmusfüggvény: log₂ x és log_(1/2) x, (1;0) fix pont, x=0 aszimptota
// ─────────────────────────────────────────────────────────────

export function LogarithmFunctionsGraph() {
  const ox = 72;
  const oy = 136;
  const sx = 50;
  const sy = 38;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const log2 = samplePath((x) => Math.log2(x), 0.18, 4.4, 80, toX, toY);
  const logHalf = samplePath((x) => -Math.log2(x), 0.18, 4.4, 80, toX, toY);

  return (
    <svg
      viewBox="0 0 560 250"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Logaritmusfüggvények grafikonja: f(x) = log₂ x növő és g(x) = log₁/₂ x csökkenő görbe, közös (1; 0) fix ponttal és x = 0 függőleges aszimptotával"
    >
      <text x={280} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Logaritmusfüggvény: f(x) = logₐ x  (a &gt; 0, a ≠ 1, x &gt; 0)
      </text>

      {[1, 2, 3, 4].map((xi) => (
        <line key={`l-gx-${xi}`} x1={toX(xi)} y1={36} x2={toX(xi)} y2={236} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <line key={`l-gy-${yi}`} x1={52} y1={toY(yi)} x2={300} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Függőleges aszimptota x = 0 */}
      <line x1={ox} y1={238} x2={ox} y2={36} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 4" />
      <polygon points={`${ox},30 ${ox - 4},39 ${ox + 4},39`} fill={SLATE} />
      <text x={ox - 14} y={39} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      <line x1={48} y1={oy} x2={304} y2={oy} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`310,${oy} 301,${oy - 4} 301,${oy + 4}`} fill={SLATE} />
      <text x={314} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>

      {[1, 2, 3, 4].map((xi) => (
        <text key={`l-tx-${xi}`} x={toX(xi)} y={oy + 14} textAnchor="middle" fontSize={10} fill={MUTED}>
          {xi}
        </text>
      ))}
      {[-2, -1, 1, 2].map((yi) => (
        <text key={`l-ty-${yi}`} x={ox - 9} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      <path d={log2} fill="none" stroke={PURPLE} strokeWidth={2.7} />
      <path d={logHalf} fill="none" stroke={TEAL} strokeWidth={2.7} />

      <circle cx={toX(2)} cy={toY(1)} r={3.8} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(4)} cy={toY(2)} r={3.8} fill={PURPLE} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(2)} cy={toY(-1)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX(4)} cy={toY(-2)} r={3.8} fill={TEAL} stroke="#fff" strokeWidth={1.2} />

      {/* Közös (1; 0) fix pont */}
      <circle cx={toX(1)} cy={toY(0)} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.6} />
      <text x={toX(1) + 8} y={toY(0) - 9} fontSize={10.5} fontWeight={700} fill={ROSE}>
        (1; 0) zérushely
      </text>

      <text x={toX(3.8)} y={toY(2) - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
        log₂ x
      </text>
      <text x={toX(3.8)} y={toY(-2) + 15} textAnchor="end" fontSize={11} fontWeight={700} fill={TEAL}>
        log
        <tspan dy={3} fontSize={8.5}>
          ½
        </tspan>
        <tspan dy={-3}> x</tspan>
      </text>

      {/* Jobb oldali kártyák */}
      <rect x={338} y={38} width={208} height={90} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={352} y={58} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Alap szerepe (a)
      </text>
      <text x={352} y={77} fontSize={10.5} fill={PURPLE} fontWeight={700}>
        a &gt; 1: szigorúan növő (log₂ x)
      </text>
      <text x={352} y={95} fontSize={10.5} fill={TEAL} fontWeight={700}>
        0 &lt; a &lt; 1: szig. csökkenő
      </text>
      <text x={352} y={114} fontSize={10} fill={MUTED}>
        A két görbe az x-tengelyre tükörképe egymásnak
      </text>

      <rect x={338} y={140} width={208} height={92} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={352} y={160} fontSize={11.5} fontWeight={700} fill={ROSE}>
        Közös tulajdonságok
      </text>
      <text x={352} y={179} fontSize={10.5} fill={SLATE}>
        D = (0; ∞)  (csak x &gt; 0!),   R = ℝ
      </text>
      <text x={352} y={197} fontSize={10.5} fill={SLATE}>
        Mindig átmegy az (1; 0) ponton (logₐ 1 = 0)
      </text>
      <text x={352} y={215} fontSize={10} fill={MUTED}>
        x = 0 (y-tengely) függőleges aszimptota
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Grafikus egyenletmegoldás: két grafikon metszéspontjainak x-koordinátái
// ─────────────────────────────────────────────────────────────

export function GraphicalEquationSolveGraph() {
  const ox = 156;
  const oy = 148;
  const sx = 46;
  const sy = 32;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  // f(x) = x² - 2 és g(x) = x -> metszéspontok: (-1; -1) és (2; 2)
  const paraPath = samplePath((x) => x * x - 2, -2.15, 2.35, 70, toX, toY);

  return (
    <svg
      viewBox="0 0 560 250"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Grafikus egyenletmegoldás: az f(x) = x² − 2 parabola és a g(x) = x egyenes a (−1; −1) és (2; 2) pontokban metszi egymást, a megoldások az x-koordináták: x = −1 és x = 2"
    >
      <text x={280} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Grafikus egyenletmegoldás: x² − 2 = x
      </text>

      {[-2, -1, 1, 2, 3].map((xi) => (
        <line key={`g-gx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={232} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <line key={`g-gy-${yi}`} x1={42} y1={toY(yi)} x2={304} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={38} y1={oy} x2={306} y2={oy} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`312,${oy} 303,${oy - 4} 303,${oy + 4}`} fill={SLATE} />
      <text x={316} y={oy + 4} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={234} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.7} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {[-2, -1, 1, 2, 3].map((xi) => (
        <text
          key={`g-tx-${xi}`}
          x={toX(xi)}
          y={oy + 14}
          textAnchor="middle"
          fontSize={10}
          fontWeight={xi === -1 || xi === 2 ? 700 : 400}
          fill={xi === -1 || xi === 2 ? ROSE : MUTED}
        >
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <text key={`g-ty-${yi}`} x={ox - 8} y={toY(yi) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
          {yi < 0 ? `−${Math.abs(yi)}` : yi}
        </text>
      ))}

      {/* Vetítővonalak az x-tengelyre */}
      <line x1={toX(-1)} y1={toY(-1)} x2={toX(-1)} y2={oy} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={toX(2)} y1={toY(2)} x2={toX(2)} y2={oy} stroke={ROSE} strokeWidth={2} strokeDasharray="4 3" />

      {/* Görbék */}
      <path d={paraPath} fill="none" stroke={PURPLE} strokeWidth={2.6} />
      <line x1={toX(-2.1)} y1={toY(-2.1)} x2={toX(2.9)} y2={toY(2.9)} stroke={TEAL} strokeWidth={2.5} />

      {/* Metszéspontok és x-tengelyen a megoldások */}
      <circle cx={toX(-1)} cy={toY(-1)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(2)} cy={toY(2)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <circle cx={toX(-1)} cy={oy} r={3.5} fill={ROSE} />
      <circle cx={toX(2)} cy={oy} r={3.5} fill={ROSE} />

      <text x={toX(-1) - 8} y={toY(-1) + 14} textAnchor="end" fontSize={10} fontWeight={700} fill={ROSE}>
        P₁(−1; −1)
      </text>
      <text x={toX(2) + 8} y={toY(2) - 6} fontSize={10} fontWeight={700} fill={ROSE}>
        P₂(2; 2)
      </text>
      <text x={toX(-2.0)} y={toY(2.3)} fontSize={10.5} fontWeight={700} fill={PURPLE}>
        f(x) = x² − 2
      </text>
      <text x={toX(2.8)} y={toY(2.7) + 14} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TEAL}>
        g(x) = x
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={338} y={42} width={208} height={184} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={352} y={64} fontSize={11.5} fontWeight={700} fill={SLATE}>
        Az f(x) = g(x) egyenlet
      </text>
      <text x={352} y={84} fontSize={10.5} fill={SLATE}>
        1. Ábrázold f(x)-et és g(x)-et
      </text>
      <text x={352} y={100} fontSize={10.5} fill={SLATE}>
        közös koordinátarendszerben!
      </text>
      <text x={352} y={122} fontSize={10.5} fill={SLATE}>
        2. Keresd meg a metszéspontokat:
      </text>
      <text x={352} y={138} fontSize={10.5} fontWeight={700} fill={ROSE}>
        P₁(−1; −1)  és  P₂(2; 2)
      </text>
      <text x={352} y={160} fontSize={10.5} fill={SLATE}>
        3. A megoldás CSAK az x-koordináta!
      </text>
      <rect x={352} y={172} width={180} height={38} rx={7} fill="#fff" stroke={ROSE} strokeWidth={1.2} />
      <text x={442} y={195} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        x₁ = −1   és   x₂ = 2
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Trigonometrikus függvények: sin x, cos x, tan x radiánban (Emelt)
// ─────────────────────────────────────────────────────────────

export function TrigonometricFunctionsGraph() {
  // Felső panel: sin x és cos x a [-π/2; 2π] intervallumon
  const ox1 = 114;
  const oy1 = 96;
  const sx1 = 56; // 1 egység = π/2 -> 56px
  const sy1 = 44; // y=1 -> 44px
  const toX1 = (rad: number) => ox1 + (rad / (Math.PI / 2)) * sx1;
  const toY1 = (y: number) => oy1 - y * sy1;

  const sinPath = samplePath((x) => Math.sin(x), -Math.PI / 2, 2 * Math.PI, 100, toX1, toY1);
  const cosPath = samplePath((x) => Math.cos(x), -Math.PI / 2, 2 * Math.PI, 100, toX1, toY1);

  // Alsó panel: tan x a (-π/2; 3π/2) intervallumon (2 ág)
  const ox2 = 160;
  const oy2 = 250;
  const sx2 = 66; // 1 egység = π/2 -> 66px
  const sy2 = 24;
  const toX2 = (rad: number) => ox2 + (rad / (Math.PI / 2)) * sx2;
  const toY2 = (y: number) => oy2 - y * sy2;

  const tanBranch1 = samplePath((x) => Math.tan(x), -1.18, 1.18, 50, toX2, toY2);
  const tanBranch2 = samplePath((x) => Math.tan(x), Math.PI - 1.18, Math.PI + 1.18, 50, toX2, toY2);

  const ticksTop: { val: number; label: string }[] = [
    { val: -Math.PI / 2, label: '−π/2' },
    { val: Math.PI / 2, label: 'π/2' },
    { val: Math.PI, label: 'π' },
    { val: (3 * Math.PI) / 2, label: '3π/2' },
    { val: 2 * Math.PI, label: '2π' },
  ];

  const ticksBot: { val: number; label: string }[] = [
    { val: -Math.PI / 2, label: '−π/2' },
    { val: Math.PI / 2, label: 'π/2' },
    { val: Math.PI, label: 'π' },
    { val: (3 * Math.PI) / 2, label: '3π/2' },
  ];

  return (
    <svg
      viewBox="0 0 560 330"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Trigonometrikus függvények grafikonja radiánban: felül y = sin x és y = cos x a [−π/2; 2π] intervallumon, alul y = tan x függőleges aszimptotákkal a ±π/2 és 3π/2 helyeken"
    >
      {/* Felső panel: sin x és cos x */}
      <rect x={12} y={8} width={536} height={154} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={28} y={28} fontSize={12} fontWeight={700} fill={SLATE}>
        sin x (lila) és cos x (zöld) — periódus: 2π, R = [−1; 1]
      </text>

      {ticksTop.map((t) => (
        <line key={`t1-gx-${t.label}`} x1={toX1(t.val)} y1={42} x2={toX1(t.val)} y2={148} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={42} y1={toY1(1)} x2={364} y2={toY1(1)} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={42} y1={toY1(-1)} x2={364} y2={toY1(-1)} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

      <line x1={38} y1={oy1} x2={366} y2={oy1} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`372,${oy1} 364,${oy1 - 3.5} 364,${oy1 + 3.5}`} fill={SLATE} />
      <text x={376} y={oy1 + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox1} y1={150} x2={ox1} y2={42} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox1},37 ${ox1 - 3.5},45 ${ox1 + 3.5},45`} fill={SLATE} />

      {ticksTop.map((t) => (
        <text key={`t1-lb-${t.label}`} x={toX1(t.val)} y={oy1 + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
          {t.label}
        </text>
      ))}
      <text x={ox1 - 8} y={toY1(1) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
        1
      </text>
      <text x={ox1 - 8} y={toY1(-1) + 3.5} textAnchor="end" fontSize={9.5} fill={MUTED}>
        −1
      </text>

      <path d={sinPath} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      <path d={cosPath} fill="none" stroke={TEAL} strokeWidth={2.3} strokeDasharray="6 3" />

      {/* Jelmagyarázat jobb oldalon */}
      <rect x={392} y={44} width={144} height={96} rx={8} fill="#fff" stroke={GRID} strokeWidth={1.1} />
      <line x1={404} y1={64} x2={428} y2={64} stroke={PURPLE} strokeWidth={2.6} />
      <text x={434} y={68} fontSize={10.5} fontWeight={700} fill={PURPLE}>
        y = sin x
      </text>
      <text x={404} y={84} fontSize={9.5} fill={MUTED}>
        sin 0 = 0, páratlan
      </text>
      <line x1={404} y1={104} x2={428} y2={104} stroke={TEAL} strokeWidth={2.4} strokeDasharray="5 2.5" />
      <text x={434} y={108} fontSize={10.5} fontWeight={700} fill={TEAL}>
        y = cos x
      </text>
      <text x={404} y={124} fontSize={9.5} fill={MUTED}>
        cos 0 = 1, páros
      </text>

      {/* Alsó panel: tan x */}
      <rect x={12} y={172} width={536} height={150} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.2} />
      <text x={28} y={192} fontSize={12} fontWeight={700} fill={SLATE}>
        tan x — periódus: π, R = ℝ, aszimptoták: x = π/2 + k·π
      </text>

      {/* Aszimptoták */}
      {[-Math.PI / 2, Math.PI / 2, (3 * Math.PI) / 2].map((a) => (
        <line key={`tan-a-${a}`} x1={toX2(a)} y1={202} x2={toX2(a)} y2={310} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      ))}

      <line x1={52} y1={oy2} x2={382} y2={oy2} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`388,${oy2} 380,${oy2 - 3.5} 380,${oy2 + 3.5}`} fill={SLATE} />
      <text x={392} y={oy2 + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={ox2} y1={312} x2={ox2} y2={202} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox2},197 ${ox2 - 3.5},205 ${ox2 + 3.5},205`} fill={SLATE} />

      {ticksBot.map((t) => (
        <text
          key={`t2-lb-${t.label}`}
          x={toX2(t.val)}
          y={oy2 + 14}
          textAnchor="middle"
          fontSize={9.5}
          fontWeight={t.label === 'π' ? 700 : 400}
          fill={t.label === 'π' ? INDIGO : ROSE}
        >
          {t.label}
        </text>
      ))}

      <path d={tanBranch1} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <path d={tanBranch2} fill="none" stroke={INDIGO} strokeWidth={2.5} />
      <circle cx={toX2(0)} cy={toY2(0)} r={4} fill={INDIGO} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX2(Math.PI)} cy={toY2(0)} r={4} fill={INDIGO} stroke="#fff" strokeWidth={1.2} />
      <circle cx={toX2(Math.PI / 4)} cy={toY2(1)} r={3.5} fill={AMBER} stroke="#fff" strokeWidth={1.1} />
      <text x={toX2(Math.PI / 4) + 7} y={toY2(1) - 4} fontSize={9.5} fontWeight={700} fill={AMBER}>
        (π/4; 1)
      </text>

      <rect x={408} y={208} width={128} height={92} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.1} />
      <text x={420} y={228} fontSize={10.5} fontWeight={700} fill={SLATE}>
        tan x jellemzői
      </text>
      <text x={420} y={246} fontSize={9.5} fill={SLATE}>
        Zérushely: k · π
      </text>
      <text x={420} y={262} fontSize={9.5} fill={SLATE}>
        Ágain szig. növő
      </text>
      <text x={420} y={278} fontSize={9.5} fill={SLATE}>
        Páratlan, nem korlátos
      </text>
      <text x={420} y={294} fontSize={9.5} fill={ROSE} fontWeight={700}>
        Periódus: π (nem 2π!)
      </text>
    </svg>
  );
}
