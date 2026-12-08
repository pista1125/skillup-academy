/** 6.3 Másodfokú egyenlet – emelt szintű kvíz segítő SVG-ábrái (megoldást nem árulnak el, 0 nyers ^ és _). */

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

/** 1. Helyettesítéses egyenlet kártya (nem árulja el a megoldást). */
export function QuizSubstitutionCard({ eq, hint }: { eq: string; hint: string }) {
  const W = 330;
  const H = 114;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Másodfokúra visszavezethető egyenlet: ${eq}`}
    >
      <rect x={10} y={10} width={W - 20} height={H - 20} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={W / 2} y={44} textAnchor="middle" fontSize={14} fontWeight={700} fill="#312e81">
        {eq}
      </text>
      <rect x={36} y={58} width={W - 72} height={30} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <text x={W / 2} y={78} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {hint}
      </text>
    </svg>
  );
}

/** 2. Gyökelőjelek számegyenes-vázlat (nem árulja el a paraméter értékeit). */
export function QuizRootSignsSketch({ mode }: { mode: 'both-pos' | 'opposite' | 'both-neg' }) {
  const W = 310;
  const H = 128;
  const axisY = 78;
  const zeroX = mode === 'both-pos' ? 88 : mode === 'both-neg' ? 222 : 155;
  const r1 = mode === 'both-pos' ? 148 : mode === 'both-neg' ? 82 : 95;
  const r2 = mode === 'both-pos' ? 226 : mode === 'both-neg' ? 162 : 218;
  const title =
    mode === 'both-pos'
      ? 'Két különböző pozitív gyök (0 < x₁ < x₂)'
      : mode === 'both-neg'
        ? 'Két különböző negatív gyök (x₁ < x₂ < 0)'
        : 'Két ellentétes előjelű gyök (x₁ < 0 < x₂)';

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={title}
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <text x={W / 2} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>
      {/* Számegyenes */}
      <line x1={26} y1={axisY} x2={W - 28} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - 22},${axisY} ${W - 30},${axisY - 4} ${W - 30},${axisY + 4}`} fill={SLATE} />
      {/* 0 jelölése */}
      <line x1={zeroX} y1={axisY - 8} x2={zeroX} y2={axisY + 8} stroke={ROSE} strokeWidth={2} />
      <text x={zeroX} y={axisY + 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        0
      </text>
      {/* x1 és x2 pontok */}
      <circle cx={r1} cy={axisY} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={1.5} />
      <text x={r1} y={axisY - 12} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        x₁
      </text>
      <circle cx={r2} cy={axisY} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={1.5} />
      <text x={r2} y={axisY - 12} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        x₂
      </text>
    </svg>
  );
}

/** 3. Paraméteres egyenlet kártya (főegyüttható kiemelve, megoldást nem árul el). */
export function QuizParametricBox({ eq, goal }: { eq: string; goal: string }) {
  const W = 340;
  const H = 114;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Paraméteres egyenlet: ${eq}, kérdés: ${goal}`}
    >
      <rect x={10} y={10} width={W - 20} height={H - 20} rx={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={W / 2} y={44} textAnchor="middle" fontSize={14} fontWeight={700} fill="#881337">
        {eq}
      </text>
      <rect x={30} y={58} width={W - 60} height={30} rx={8} fill="#ffffff" stroke={ROSE} strokeWidth={1.2} />
      <text x={W / 2} y={78} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {goal}
      </text>
    </svg>
  );
}

/** 4. Teljes négyzetté alakítás sablonkártya. */
export function QuizCompleteSquareCard({ poly }: { poly: string }) {
  const W = 320;
  const H = 112;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Teljes négyzetté alakítás: ${poly}`}
    >
      <rect x={10} y={10} width={W - 20} height={H - 20} rx={12} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={W / 2} y={42} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#92400e">
        {poly}
      </text>
      <rect x={44} y={56} width={W - 88} height={32} rx={8} fill="#ffffff" stroke={AMBER} strokeWidth={1.2} />
      <text x={W / 2} y={77} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        = (x + ?)² + ?
      </text>
    </svg>
  );
}

/** 5. Szimmetrikus Viète-kifejezés kártya (emelt). */
export function QuizVieteSymmetricCard({ eq, expr }: { eq: string; expr: string }) {
  const W = 320;
  const H = 112;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Egyenlet: ${eq}, keresett szimmetrikus kifejezés: ${expr}`}
    >
      <rect x={10} y={10} width={W - 20} height={H - 20} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={W / 2} y={42} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#4c1d95">
        {eq}
      </text>
      <rect x={44} y={56} width={W - 88} height={32} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
      <text x={W / 2} y={77} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {expr} = ?
      </text>
    </svg>
  );
}
