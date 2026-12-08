/** 6.3 Másodfokú egyenlet – középszintű kvíz segítő SVG-ábrái (megoldást nem árulnak el, 0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

/** 1. Parabola helyzete az x-tengelyhez képest (nem árulja el a diszkrimináns előjelét vagy értékét). */
export function QuizParabolaCase({ mode }: { mode: 'two' | 'one' | 'zero' }) {
  const W = 280;
  const H = 148;
  const axisY = 98;
  const path =
    mode === 'two'
      ? 'M 54 34 Q 140 164 226 34'
      : mode === 'one'
        ? 'M 54 26 Q 140 170 226 26'
        : 'M 54 22 Q 140 124 226 22';
  const color = mode === 'two' ? TEAL : mode === 'one' ? AMBER : ROSE;
  const dots = mode === 'two' ? [96, 184] : mode === 'one' ? [140] : [];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label="Másodfokú függvény parabolája az x-tengelyhez képest"
    >
      <rect x={8} y={8} width={W - 16} height={H - 16} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
      <line x1={24} y1={axisY} x2={W - 26} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - 20},${axisY} ${W - 28},${axisY - 4} ${W - 28},${axisY + 4}`} fill={SLATE} />
      <text x={W - 22} y={axisY + 15} textAnchor="end" fontSize={11} fontStyle="italic" fill={MUTED}>
        x
      </text>
      <path d={path} fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      {dots.map((cx, i) => (
        <circle key={i} cx={cx} cy={axisY} r={4.5} fill={color} stroke="#ffffff" strokeWidth={1.5} />
      ))}
      <text x={W / 2} y={24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        y = ax² + bx + c  (D = ?)
      </text>
    </svg>
  );
}

/** 2. Téglalap ismeretlen oldalakkal és adott területtel (magyar derékszög-jelöléssel). */
export function QuizRectArea({ sideA, sideB, areaText }: { sideA: string; sideB: string; areaText: string }) {
  const W = 290;
  const H = 148;
  const rx = 55;
  const ry = 30;
  const rw = 180;
  const rh = 82;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Téglalap ${sideA} és ${sideB} oldalakkal, területe ${areaText}`}
    >
      <rect x={rx} y={ry} width={rw} height={rh} rx={3} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      {/* Magyar derékszög-jelölés a bal alsó sarokban: negyedkörív + pont */}
      <path d={`M ${rx + 16} ${ry + rh} A 16 16 0 0 0 ${rx} ${ry + rh - 16}`} fill="none" stroke={INDIGO} strokeWidth={1.5} />
      <circle cx={rx + 6} cy={ry + rh - 6} r={1.8} fill={INDIGO} />

      <text x={rx + rw / 2} y={ry + rh / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={INDIGO}>
        T = {areaText}
      </text>
      <text x={rx + rw / 2} y={ry + rh + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {sideB}
      </text>
      <text x={rx - 12} y={ry + rh / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
        {sideA}
      </text>
    </svg>
  );
}

/** 3. Derékszögű háromszög Pitagorasz-feladathoz (magyar derékszög-jelöléssel). */
export function QuizRightTriangle({ legA, legB, hyp }: { legA: string; legB: string; hyp: string }) {
  const W = 290;
  const H = 156;
  const ax = 68;
  const ay = 122;
  const bx = 228;
  const by = 122;
  const cx = 68;
  const cy = 28;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Derékszögű háromszög befogói ${legA} és ${legB}, átfogója ${hyp}`}
    >
      <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill={TEAL_BG} stroke={TEAL} strokeWidth={2} strokeLinejoin="round" />
      {/* Magyar derékszög-jelölés az A csúcsnál: negyedkörív + pont */}
      <path d={`M ${ax + 18} ${ay} A 18 18 0 0 0 ${ax} ${ay - 18}`} fill="none" stroke={TEAL} strokeWidth={1.6} />
      <circle cx={ax + 6.5} cy={ay - 6.5} r={1.9} fill={TEAL} />

      <text x={ax - 12} y={(ay + cy) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {legA}
      </text>
      <text x={(ax + bx) / 2} y={ay + 20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {legB}
      </text>
      <text x={(bx + cx) / 2 + 16} y={(by + cy) / 2 - 6} textAnchor="start" fontSize={12.5} fontWeight={700} fill={TEAL}>
        {hyp}
      </text>
    </svg>
  );
}

/** 4. Viète-kártya kérdéshez (nem árulja el a válaszokat). */
export function QuizVietePrompt({ equation, ask }: { equation: string; ask: string }) {
  const W = 310;
  const H = 112;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Egyenlet: ${equation}, keresett kifejezés: ${ask}`}
    >
      <rect x={10} y={10} width={W - 20} height={H - 20} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={W / 2} y={44} textAnchor="middle" fontSize={15} fontWeight={700} fill="#4c1d95">
        {equation}
      </text>
      <rect x={44} y={58} width={W - 88} height={30} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
      <text x={W / 2} y={78} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {ask} = ?
      </text>
    </svg>
  );
}

/** 5. Gyöktényezős alak kártya ismeretlen főegyütthatóval vagy gyökkel. */
export function QuizFactorPrompt({ poly, template }: { poly: string; template: string }) {
  const W = 320;
  const H = 112;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-xs mx-auto block"
      role="img"
      aria-label={`Polinom gyöktényezős alakja: ${poly} egyenlő ${template}`}
    >
      <rect x={10} y={10} width={W - 20} height={H - 20} rx={12} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={W / 2} y={42} textAnchor="middle" fontSize={14.5} fontWeight={700} fill="#92400e">
        {poly}
      </text>
      <rect x={30} y={56} width={W - 60} height={32} rx={8} fill="#ffffff" stroke={AMBER} strokeWidth={1.2} />
      <text x={W / 2} y={77} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        = {template}
      </text>
    </svg>
  );
}
