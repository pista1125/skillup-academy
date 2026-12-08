/** 10.1 Függvény határértéke, folytonosság – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';

/** Tengelynyílhegy segéd: jobbra vagy felfelé mutató háromszög. */
function AxisArrows({ xMax, yMin, xAxisY, yAxisX }: { xMax: number; yMin: number; xAxisY: number; yAxisX: number }) {
  return (
    <g fill={SLATE}>
      <polygon points={`${xMax},${xAxisY} ${xMax - 7},${xAxisY - 3.5} ${xMax - 7},${xAxisY + 3.5}`} />
      <polygon points={`${yAxisX},${yMin} ${yAxisX - 3.5},${yMin + 7} ${yAxisX + 3.5},${yMin + 7}`} />
    </g>
  );
}

/** 1. Határérték szemléletesen: üres lyuk (x₀; A) + eltolt f(x₀) = B pont. */
export function LimitHoleFigure() {
  // Koordináta-transzformáció: x ∈ [-0.5, 5], y ∈ [-0.5, 5]
  const toX = (x: number) => 55 + x * 60;
  const toY = (y: number) => 210 - y * 36;
  const x0 = 2.5;
  const A = 3.0;
  const B = 1.4;

  // Sima görbe: y = 0.25*(x - 0.5)^2 + 2 — két külön ág a lyuk két oldalán
  const leftPts: string[] = [];
  const rightPts: string[] = [];
  for (let i = 0; i <= 25; i++) {
    const xL = 0.2 + (i / 25) * (x0 - 0.34);
    const yL = 0.25 * (xL - 0.5) * (xL - 0.5) + 2;
    leftPts.push(`${toX(xL).toFixed(1)},${toY(yL).toFixed(1)}`);

    const xR = x0 + 0.14 + (i / 25) * (4.6 - x0 - 0.14);
    const yR = 0.25 * (xR - 0.5) * (xR - 0.5) + 2;
    rightPts.push(`${toX(xR).toFixed(1)},${toY(yR).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 420 250"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Függvény határértéke véges helyen: a görbe az (x₀; A) üres karikához tart, miközben f(x₀) = B ettől eltér"
    >
      {/* Rács */}
      {[1, 2, 3, 4].map((k) => (
        <g key={k} stroke={GRID} strokeWidth={1}>
          <line x1={toX(k)} y1={24} x2={toX(k)} y2={225} />
          <line x1={35} y1={toY(k)} x2={380} y2={toY(k)} />
        </g>
      ))}

      {/* Tengelyek */}
      <line x1={35} y1={toY(0)} x2={385} y2={toY(0)} stroke={SLATE} strokeWidth={1.6} />
      <line x1={toX(0)} y1={230} x2={toX(0)} y2={20} stroke={SLATE} strokeWidth={1.6} />
      <AxisArrows xMax={388} yMin={18} xAxisY={toY(0)} yAxisX={toX(0)} />
      <text x={392} y={toY(0) + 4} fontSize={13} fill={SLATE} fontStyle="italic">x</text>
      <text x={toX(0) - 16} y={24} fontSize={13} fill={SLATE} fontStyle="italic">y</text>

      {/* Vetítő szaggatott vonalak */}
      <line x1={toX(x0)} y1={toY(0)} x2={toX(x0)} y2={toY(A)} stroke={PURPLE} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={toX(0)} y1={toY(A)} x2={toX(x0)} y2={toY(A)} stroke={PURPLE} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={toX(0)} y1={toY(B)} x2={toX(x0)} y2={toY(B)} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 3" />

      {/* Görbe két ága */}
      <polyline points={leftPts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={rightPts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      {/* Közeledési nyilak az x tengelyen */}
      <line x1={toX(x0 - 0.9)} y1={toY(0) + 12} x2={toX(x0 - 0.22)} y2={toY(0) + 12} stroke={TEAL} strokeWidth={2} />
      <polygon points={`${toX(x0 - 0.14)},${toY(0) + 12} ${toX(x0 - 0.28)},${toY(0) + 8} ${toX(x0 - 0.28)},${toY(0) + 16}`} fill={TEAL} />
      <line x1={toX(x0 + 0.9)} y1={toY(0) + 12} x2={toX(x0 + 0.22)} y2={toY(0) + 12} stroke={TEAL} strokeWidth={2} />
      <polygon points={`${toX(x0 + 0.14)},${toY(0) + 12} ${toX(x0 + 0.28)},${toY(0) + 8} ${toX(x0 + 0.28)},${toY(0) + 16}`} fill={TEAL} />

      {/* Üres lyuk (x₀; A) */}
      <circle cx={toX(x0)} cy={toY(A)} r={5.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.5} />

      {/* Eltolt függvényérték (x₀; B) */}
      <circle cx={toX(x0)} cy={toY(B)} r={4.8} fill={ROSE} />

      {/* Feliratok */}
      <text x={toX(x0)} y={toY(0) + 27} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>x₀</text>
      <text x={toX(0) - 10} y={toY(A) + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={PURPLE}>A</text>
      <text x={toX(0) - 10} y={toY(B) + 4} textAnchor="end" fontSize={12} fontWeight={600} fill={ROSE}>f(x₀)</text>

      {/* Magyarázó címkék */}
      <rect x={236} y={36} width={166} height={42} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.1} />
      <text x={319} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>Határérték: lim f(x) = A</text>
      <text x={319} y={69} textAnchor="middle" fontSize={10.5} fill={SLATE}>a lyuk (x₀; A) magassága</text>

      <rect x={242} y={138} width={158} height={36} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.1} />
      <text x={321} y={154} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>f(x₀) ≠ A (vagy nem létezik)</text>
      <text x={321} y={168} textAnchor="middle" fontSize={10} fill={SLATE}>a határértéket nem érinti!</text>
    </svg>
  );
}

/** 2. Bal és jobb oldali határérték: ugrásos szakadás. */
export function OneSidedLimitFigure() {
  const toX = (x: number) => 60 + x * 62;
  const toY = (y: number) => 205 - y * 36;
  const x0 = 2;

  return (
    <svg
      viewBox="0 0 420 245"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Bal és jobb oldali határérték eltérése: x₀ = 2 helyen balról 1,5-hez, jobbról 3,5-hez tart a függvény"
    >
      {[1, 2, 3, 4].map((k) => (
        <g key={k} stroke={GRID} strokeWidth={1}>
          <line x1={toX(k)} y1={24} x2={toX(k)} y2={215} />
          <line x1={35} y1={toY(k)} x2={380} y2={toY(k)} />
        </g>
      ))}

      <line x1={35} y1={toY(0)} x2={385} y2={toY(0)} stroke={SLATE} strokeWidth={1.6} />
      <line x1={toX(0)} y1={222} x2={toX(0)} y2={20} stroke={SLATE} strokeWidth={1.6} />
      <AxisArrows xMax={388} yMin={18} xAxisY={toY(0)} yAxisX={toX(0)} />
      <text x={392} y={toY(0) + 4} fontSize={13} fill={SLATE} fontStyle="italic">x</text>
      <text x={toX(0) - 16} y={24} fontSize={13} fill={SLATE} fontStyle="italic">y</text>

      {/* Függőleges szaggatott x₀-nál */}
      <line x1={toX(x0)} y1={toY(0)} x2={toX(x0)} y2={toY(3.5)} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={toX(0)} y1={toY(1.5)} x2={toX(x0)} y2={toY(1.5)} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={toX(0)} y1={toY(3.5)} x2={toX(x0)} y2={toY(3.5)} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 3" />

      {/* Bal ág: y = 0.5x + 0.5, x ≤ 2 */}
      <line x1={toX(0)} y1={toY(0.5)} x2={toX(x0)} y2={toY(1.5)} stroke={TEAL} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={toX(x0)} cy={toY(1.5)} r={5} fill={TEAL} />

      {/* Jobb ág: y = 3.5 + 0.25*(x - 2), x > 2 */}
      <line x1={toX(x0) + 5} y1={toY(3.5)} x2={toX(4.8)} y2={toY(4.2)} stroke={ROSE} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={toX(x0)} cy={toY(3.5)} r={5.2} fill="#ffffff" stroke={ROSE} strokeWidth={2.5} />

      {/* Ugrás jelzése */}
      <line x1={toX(x0) + 12} y1={toY(1.5) - 4} x2={toX(x0) + 12} y2={toY(3.5) + 4} stroke={AMBER} strokeWidth={1.8} />
      <text x={toX(x0) + 18} y={toY(2.5) + 4} fontSize={11} fontWeight={700} fill={AMBER}>ugrás!</text>

      {/* Tengelyfeliratok */}
      <text x={toX(x0)} y={toY(0) + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>x₀ = 2</text>
      <text x={toX(0) - 8} y={toY(1.5) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={TEAL}>A₋</text>
      <text x={toX(0) - 8} y={toY(3.5) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>A₊</text>

      {/* Címkék */}
      <rect x={235} y={142} width={166} height={38} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.1} />
      <text x={318} y={158} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>Balról (x → 2⁻): A₋ = 1,5</text>
      <text x={318} y={172} textAnchor="middle" fontSize={10} fill={SLATE}>Jobbról (x → 2⁺): A₊ = 3,5</text>

      <rect x={235} y={186} width={166} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={318} y={202} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>A₋ ≠ A₊ ⇒ nincs határérték</text>
    </svg>
  );
}

/** 3. Végtelenbe tartó függvény: függőleges aszimptota f(x) = 1/(x - 2). */
export function VerticalAsymptoteFigure() {
  const toX = (x: number) => 60 + x * 62;
  const toY = (y: number) => 128 - y * 24;
  const a = 2;

  const leftPts: string[] = [];
  for (let i = 0; i <= 35; i++) {
    const x = -0.3 + (i / 35) * (a - 0.25 + 0.3);
    const y = 1 / (x - a);
    if (y >= -4.2) leftPts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
  }

  const rightPts: string[] = [];
  for (let i = 0; i <= 35; i++) {
    const x = a + 0.25 + (i / 35) * (4.8 - a - 0.25);
    const y = 1 / (x - a);
    if (y <= 4.2) rightPts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 420 250"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Függőleges aszimptota: f(x) = 1/(x − 2) balról −∞-be, jobbról +∞-be tart az x = 2 egyenes mentén"
    >
      {[1, 2, 3, 4].map((k) => (
        <line key={k} x1={toX(k)} y1={20} x2={toX(k)} y2={232} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3].map((k) => (
        <line key={k} x1={35} y1={toY(k)} x2={380} y2={toY(k)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={35} y1={toY(0)} x2={385} y2={toY(0)} stroke={SLATE} strokeWidth={1.6} />
      <line x1={toX(0)} y1={236} x2={toX(0)} y2={18} stroke={SLATE} strokeWidth={1.6} />
      <AxisArrows xMax={388} yMin={16} xAxisY={toY(0)} yAxisX={toX(0)} />
      <text x={392} y={toY(0) + 4} fontSize={13} fill={SLATE} fontStyle="italic">x</text>
      <text x={toX(0) - 16} y={24} fontSize={13} fill={SLATE} fontStyle="italic">y</text>

      {/* Függőleges aszimptota */}
      <line x1={toX(a)} y1={18} x2={toX(a)} y2={236} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <text x={toX(a) + 6} y={232} fontSize={11.5} fontWeight={700} fill={ROSE}>x = 2 (aszimptota)</text>

      {/* Hiperbola ágak */}
      <polyline points={leftPts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
      <polyline points={rightPts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      {/* +∞ és −∞ jelölések */}
      <rect x={toX(a) + 28} y={24} width={128} height={34} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1} />
      <text x={toX(a) + 92} y={39} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>x → 2⁺ ⇒ f(x) → +∞</text>
      <text x={toX(a) + 92} y={52} textAnchor="middle" fontSize={10} fill={SLATE}>x − 2 &gt; 0 (kis pozitív)</text>

      <rect x={16} y={182} width={132} height={34} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={82} y={197} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>x → 2⁻ ⇒ f(x) → −∞</text>
      <text x={82} y={210} textAnchor="middle" fontSize={10} fill={SLATE}>x − 2 &lt; 0 (kis negatív)</text>

      <text x={320} y={88} fontSize={12.5} fontWeight={700} fill={INDIGO}>f(x) = 1 / (x − 2)</text>
    </svg>
  );
}

/** 4. Határérték a ±∞-ben: vízszintes aszimptota y = 2. */
export function HorizontalAsymptoteFigure() {
  const toX = (x: number) => 210 + x * 28;
  const toY = (y: number) => 195 - y * 36;

  // f(x) = (2x² + 1) / (x² + 1) = 2 - 1/(x² + 1), vagy f(x) = 2 + 2x / (x² + 2)
  // Használjuk: f(x) = 2 + 2x / (x² + 1.5) -> x→+∞ felülről 2-höz, x→-∞ alulról 2-höz!
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -6 + (i / 80) * 12;
    const y = 2 + (2 * x) / (x * x + 1.5);
    pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 420 235"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Vízszintes aszimptota: x → ±∞ esetén a függvény az y = 2 egyeneshez simul"
    >
      {[-4, -2, 2, 4].map((k) => (
        <line key={k} x1={toX(k)} y1={22} x2={toX(k)} y2={212} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4].map((k) => (
        <line key={k} x1={28} y1={toY(k)} x2={392} y2={toY(k)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={28} y1={toY(0)} x2={392} y2={toY(0)} stroke={SLATE} strokeWidth={1.6} />
      <line x1={toX(0)} y1={216} x2={toX(0)} y2={20} stroke={SLATE} strokeWidth={1.6} />
      <AxisArrows xMax={396} yMin={18} xAxisY={toY(0)} yAxisX={toX(0)} />
      <text x={400} y={toY(0) + 4} fontSize={13} fill={SLATE} fontStyle="italic">x</text>
      <text x={toX(0) - 16} y={24} fontSize={13} fill={SLATE} fontStyle="italic">y</text>

      {/* Vízszintes aszimptota y = 2 */}
      <line x1={28} y1={toY(2)} x2={392} y2={toY(2)} stroke={PURPLE} strokeWidth={2} strokeDasharray="6 4" />
      <text x={toX(0) - 10} y={toY(2) - 6} textAnchor="end" fontSize={12} fontWeight={700} fill={PURPLE}>y = 2</text>

      {/* Görbe */}
      <polyline points={pts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />

      {/* Címkék a két végen */}
      <rect x={252} y={32} width={144} height={32} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1} />
      <text x={324} y={46} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>x → +∞ ⇒ f(x) → 2</text>
      <text x={324} y={59} textAnchor="middle" fontSize={9.5} fill={SLATE}>vízszintes aszimptota</text>

      <rect x={24} y={148} width={144} height={32} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1} />
      <text x={96} y={162} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>x → −∞ ⇒ f(x) → 2</text>
      <text x={96} y={175} textAnchor="middle" fontSize={9.5} fill={SLATE}>alulról simul az y = 2-höz</text>
    </svg>
  );
}

/** 5. A 0/0 típusú határozatlanság feloldása: f(x) = (x² − 1)/(x − 1) vs g(x) = x + 1. */
export function ZeroOverZeroFigure() {
  const toX = (x: number) => 95 + x * 62;
  const toY = (y: number) => 195 - y * 38;

  return (
    <svg
      viewBox="0 0 420 235"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="0/0 határozatlanság: f(x) = (x² − 1)/(x − 1) grafikonja megegyezik az y = x + 1 egyenessel, kivéve az (1; 2) lyukat"
    >
      {[-1, 1, 2, 3].map((k) => (
        <line key={k} x1={toX(k)} y1={22} x2={toX(k)} y2={212} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4].map((k) => (
        <line key={k} x1={32} y1={toY(k)} x2={340} y2={toY(k)} stroke={GRID} strokeWidth={1} />
      ))}

      <line x1={32} y1={toY(0)} x2={345} y2={toY(0)} stroke={SLATE} strokeWidth={1.6} />
      <line x1={toX(0)} y1={216} x2={toX(0)} y2={18} stroke={SLATE} strokeWidth={1.6} />
      <AxisArrows xMax={348} yMin={16} xAxisY={toY(0)} yAxisX={toX(0)} />
      <text x={352} y={toY(0) + 4} fontSize={13} fill={SLATE} fontStyle="italic">x</text>
      <text x={toX(0) - 16} y={24} fontSize={13} fill={SLATE} fontStyle="italic">y</text>

      {/* Vetítő vonalak az (1; 2) lyukhoz */}
      <line x1={toX(1)} y1={toY(0)} x2={toX(1)} y2={toY(2)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={toX(0)} y1={toY(2)} x2={toX(1)} y2={toY(2)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Egyenes két része a lyuk körül */}
      <line x1={toX(-0.9)} y1={toY(0.1)} x2={toX(0.92)} y2={toY(1.92)} stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={toX(1.08)} y1={toY(2.08)} x2={toX(3.3)} y2={toY(4.3)} stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />

      {/* Lyuk az (1; 2) pontban */}
      <circle cx={toX(1)} cy={toY(2)} r={5.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.5} />

      {/* Tengelyszámok */}
      <text x={toX(1)} y={toY(0) + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>1</text>
      <text x={toX(2)} y={toY(0) + 16} textAnchor="middle" fontSize={11} fill={MUTED}>2</text>
      <text x={toX(0) - 8} y={toY(1) + 4} textAnchor="end" fontSize={11} fill={MUTED}>1</text>
      <text x={toX(0) - 8} y={toY(2) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>2</text>

      {/* Magyarázó doboz */}
      <rect x={215} y={115} width={192} height={68} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.1} />
      <text x={311} y={133} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>x ≠ 1 esetén egyszerűsíthetünk:</text>
      <text x={311} y={151} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>(x² − 1)/(x − 1) = x + 1</text>
      <text x={311} y={170} textAnchor="middle" fontSize={10.5} fill={SLATE}>x → 1 esetén a lyuk helye: (1; 2)</text>
    </svg>
  );
}

/** 6. Az ∞/∞ típus: fokszám-összehasonlítás és főegyütthatók aránya. */
export function InfOverInfFigure() {
  const cases = [
    {
      badge: 'n < m',
      title: 'Nevező erősebb',
      example: '(3x + 1) / (x² + 5)',
      result: '→ 0',
      color: TEAL,
      bg: TEAL_BG,
      note: 'Vízszintes aszimptota: y = 0',
    },
    {
      badge: 'n = m',
      title: 'Azonos fokszám',
      example: '(6x² − x) / (2x² + 3)',
      result: '→ 6 / 2 = 3',
      color: PURPLE,
      bg: LILAC,
      note: 'Főegyütthatók hányadosa',
    },
    {
      badge: 'n > m',
      title: 'Számláló erősebb',
      example: '(x³ + 2) / (x² − 1)',
      result: '→ ±∞',
      color: ROSE,
      bg: ROSE_BG,
      note: 'Előjel a főtagokból',
    },
  ];

  return (
    <svg
      viewBox="0 0 460 170"
      className="w-full max-w-lg mx-auto block"
      role="img"
      aria-label="Racionális törtfüggvények határértéke a végtelenben a számláló (n) és nevező (m) fokszáma szerint"
    >
      <text x={230} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Racionális törtfüggvény a végtelenben (x → ±∞): osztás a nevező legnagyobb hatványával
      </text>

      {cases.map((c, idx) => {
        const x = 12 + idx * 148;
        return (
          <g key={c.badge}>
            <rect x={x} y={34} width={140} height={124} rx={10} fill={c.bg} stroke={c.color} strokeWidth={1.4} />
            <rect x={x + 42} y={44} width={56} height={22} rx={11} fill={c.color} />
            <text x={x + 70} y={59} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#ffffff">{c.badge}</text>
            <text x={x + 70} y={82} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>{c.title}</text>
            <text x={x + 70} y={102} textAnchor="middle" fontSize={10.5} fill={MUTED}>{c.example}</text>
            <text x={x + 70} y={126} textAnchor="middle" fontSize={14} fontWeight={800} fill={c.color}>{c.result}</text>
            <text x={x + 70} y={147} textAnchor="middle" fontSize={9.5} fill={SLATE}>{c.note}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** 7. Folytonosság és a 3 szakadástípus (4 mini-panel). */
export function ContinuityTypesFigure() {
  const panels = [
    { x: 10, title: '1. Folytonos', sub: 'lim f(x) = f(x₀)', color: TEAL, bg: TEAL_BG },
    { x: 122, title: '2. Megszüntethető', sub: 'lyuk (f(x₀) eltér/nincs)', color: PURPLE, bg: LILAC },
    { x: 234, title: '3. Ugrásos', sub: 'A₋ ≠ A₊', color: AMBER, bg: AMBER_BG },
    { x: 346, title: '4. Végtelen', sub: 'függőleges aszimptota', color: ROSE, bg: ROSE_BG },
  ];

  return (
    <svg
      viewBox="0 0 458 175"
      className="w-full max-w-lg mx-auto block"
      role="img"
      aria-label="Folytonos függvény és a három szakadástípus: megszüntethető (lyuk), ugrásos és végtelen szakadás"
    >
      {panels.map((p, i) => {
        const cx = p.x + 51;
        const baseY = 122;
        return (
          <g key={p.title}>
            <rect x={p.x} y={8} width={102} height={158} rx={9} fill="#ffffff" stroke={p.color} strokeWidth={1.3} />
            <rect x={p.x} y={8} width={102} height={24} rx={9} fill={p.bg} />
            <text x={cx} y={24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={p.color}>{p.title}</text>

            {/* Mini tengelyek */}
            <line x1={p.x + 12} y1={baseY} x2={p.x + 90} y2={baseY} stroke={GRID} strokeWidth={1.2} />
            <line x1={cx} y1={40} x2={cx} y2={baseY + 8} stroke={GRID} strokeWidth={1.2} strokeDasharray="3 2" />
            <text x={cx} y={baseY + 18} textAnchor="middle" fontSize={10} fill={MUTED}>x₀</text>

            {/* Panel-specifikus görbe */}
            {i === 0 && (
              <g>
                <path d={`M ${p.x + 16} ${baseY - 12} Q ${cx} ${baseY - 46} ${p.x + 86} ${baseY - 62}`} fill="none" stroke={TEAL} strokeWidth={2.5} strokeLinecap="round" />
                <circle cx={cx} cy={baseY - 41} r={4.2} fill={TEAL} />
              </g>
            )}
            {i === 1 && (
              <g>
                <path d={`M ${p.x + 16} ${baseY - 14} L ${cx - 4} ${baseY - 42}`} fill="none" stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />
                <path d={`M ${cx + 4} ${baseY - 46} L ${p.x + 86} ${baseY - 66}`} fill="none" stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />
                <circle cx={cx} cy={baseY - 44} r={4.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
                <circle cx={cx} cy={baseY - 18} r={3.8} fill={PURPLE} />
              </g>
            )}
            {i === 2 && (
              <g>
                <path d={`M ${p.x + 16} ${baseY - 18} L ${cx} ${baseY - 26}`} fill="none" stroke={AMBER} strokeWidth={2.5} strokeLinecap="round" />
                <circle cx={cx} cy={baseY - 26} r={4} fill={AMBER} />
                <path d={`M ${cx + 4} ${baseY - 56} L ${p.x + 86} ${baseY - 66}`} fill="none" stroke={AMBER} strokeWidth={2.5} strokeLinecap="round" />
                <circle cx={cx} cy={baseY - 56} r={4.3} fill="#ffffff" stroke={AMBER} strokeWidth={2.2} />
              </g>
            )}
            {i === 3 && (
              <g>
                <line x1={cx} y1={38} x2={cx} y2={baseY + 4} stroke={ROSE} strokeWidth={1.3} strokeDasharray="4 3" />
                <path d={`M ${p.x + 16} ${baseY - 8} Q ${cx - 8} ${baseY - 12} ${cx - 5} ${baseY - 72}`} fill="none" stroke={ROSE} strokeWidth={2.4} strokeLinecap="round" />
                <path d={`M ${cx + 5} ${baseY - 72} Q ${cx + 8} ${baseY - 12} ${p.x + 86} ${baseY - 8}`} fill="none" stroke={ROSE} strokeWidth={2.4} strokeLinecap="round" />
              </g>
            )}

            <text x={cx} y={156} textAnchor="middle" fontSize={9.2} fontWeight={600} fill={SLATE}>{p.sub}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** 8. Nevezetes határértékek: sin(x)/x → 1 és (1 + 1/x)ˣ → e. */
export function FamousLimitsFigure() {
  // Bal panel: sin(x)/x, x ∈ [-6, 6]
  const toXL = (x: number) => 112 + x * 14.5;
  const toYL = (y: number) => 155 - y * 82;
  const sinLeft: string[] = [];
  const sinRight: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const xL = -6 + (i / 40) * 5.82;
    const yL = Math.sin(xL) / xL;
    sinLeft.push(`${toXL(xL).toFixed(1)},${toYL(yL).toFixed(1)}`);

    const xR = 0.18 + (i / 40) * 5.82;
    const yR = Math.sin(xR) / xR;
    sinRight.push(`${toXL(xR).toFixed(1)},${toYL(yR).toFixed(1)}`);
  }

  // Jobb panel: (1 + 1/x)^x, x ∈ [0.3, 12]
  const toXR = (x: number) => 248 + x * 14.5;
  const toYR = (y: number) => 176 - y * 36;
  const ePts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const x = 0.35 + (i / 50) * 11.5;
    const y = Math.pow(1 + 1 / x, x);
    ePts.push(`${toXR(x).toFixed(1)},${toYR(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 460 210"
      className="w-full max-w-lg mx-auto block"
      role="img"
      aria-label="Két nevezetes határérték grafikonja: sin(x)/x az (0; 1) lyukhoz tart, és (1 + 1/x)ˣ az y = e ≈ 2,718 aszimptotához tart"
    >
      {/* Bal panel keret */}
      <rect x={8} y={8} width={214} height={194} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={115} y={27} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>f(x) = sin x / x  (x → 0)</text>

      <line x1={20} y1={toYL(0)} x2={208} y2={toYL(0)} stroke={SLATE} strokeWidth={1.3} />
      <line x1={toXL(0)} y1={186} x2={toXL(0)} y2={42} stroke={SLATE} strokeWidth={1.3} />
      <line x1={20} y1={toYL(1)} x2={208} y2={toYL(1)} stroke={PURPLE} strokeWidth={1.1} strokeDasharray="4 3" />

      <polyline points={sinLeft.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
      <polyline points={sinRight.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={toXL(0)} cy={toYL(1)} r={4.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />
      <text x={toXL(0) + 8} y={toYL(1) - 6} fontSize={11} fontWeight={700} fill={ROSE}>(0; 1) lyuk</text>
      <text x={115} y={194} textAnchor="middle" fontSize={10} fontWeight={600} fill={PURPLE}>x radiánban! lim = 1</text>

      {/* Jobb panel keret */}
      <rect x={234} y={8} width={218} height={194} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.3} />
      <text x={343} y={27} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>g(x) = (1 + 1/x)ˣ  (x → +∞)</text>

      <line x1={244} y1={toYR(0)} x2={440} y2={toYR(0)} stroke={SLATE} strokeWidth={1.3} />
      <line x1={toXR(0)} y1={186} x2={toXR(0)} y2={42} stroke={SLATE} strokeWidth={1.3} />
      <line x1={244} y1={toYR(Math.E)} x2={440} y2={toYR(Math.E)} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />

      <polyline points={ePts.join(' ')} fill="none" stroke={TEAL} strokeWidth={2.5} strokeLinecap="round" />
      <text x={358} y={toYR(Math.E) - 7} fontSize={11} fontWeight={700} fill={ROSE}>y = e ≈ 2,718</text>
      <text x={toXR(0) - 6} y={toYR(2) + 4} textAnchor="end" fontSize={10} fill={MUTED}>2</text>
      <text x={343} y={194} textAnchor="middle" fontSize={10} fontWeight={600} fill={TEAL}>Euler-szám: lim = e</text>
    </svg>
  );
}
