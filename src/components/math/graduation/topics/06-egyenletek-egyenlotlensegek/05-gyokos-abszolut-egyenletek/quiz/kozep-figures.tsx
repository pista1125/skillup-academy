/** 6.5 Négyzetgyökös és abszolútértékes egyenletek – középszintű kvíz SVG-ábrái (megoldást nem árulnak el, 0 nyers ^ és _). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const INDIGO_BG = '#e0e7ff';
const LILAC = '#ede9fe';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';
const ROSE = '#e11d48';

// 1. Távolság-értelmezés számegyenesen (? végpontokkal)
export function QuizAbsNumberLine({
  centerLabel,
  distLabel,
}: {
  centerLabel: string;
  distLabel: string;
}) {
  const W = 440;
  const H = 125;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Számegyenes a ${centerLabel} ponttól ${distLabel} távolságra lévő két ismeretlen ponttal`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={28} y1={76} x2={406} y2={76} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="412,76 403,72 403,80" fill={SLATE} />

      {/* Középpont */}
      <circle cx={220} cy={76} r={5} fill={SLATE} />
      <text x={220} y={98} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {centerLabel}
      </text>

      {/* Ismeretlen végpontok */}
      <circle cx={105} cy={76} r={6} fill="#ffffff" stroke={INDIGO} strokeWidth={2.5} />
      <text x={105} y={99} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        x₁ = ?
      </text>

      <circle cx={335} cy={76} r={6} fill="#ffffff" stroke={INDIGO} strokeWidth={2.5} />
      <text x={335} y={99} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INDIGO}>
        x₂ = ?
      </text>

      {/* Távolság-ívek */}
      <path d="M 105 66 Q 162 28 220 66" fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={162} y={40} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        {distLabel}
      </text>

      <path d="M 220 66 Q 277 28 335 66" fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={277} y={40} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        {distLabel}
      </text>
    </svg>
  );
}

// 2. Négyzetgyök-függvény és egyenes metszéspontja (x = ?)
export function QuizRadicalGraph({
  curveLabel,
  lineLabel,
}: {
  curveLabel: string;
  lineLabel: string;
}) {
  const W = 440;
  const H = 195;
  const ox = 110;
  const oy = 152;
  const sx = 54;
  const sy = 34;
  const tx = (x: number) => ox + x * sx;
  const ty = (y: number) => oy - y * sy;

  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const x = -1 + i * 0.12;
    const y = Math.sqrt(Math.max(0, x + 1)) * 1.15;
    pts.push(`${tx(x).toFixed(1)},${ty(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`A ${curveLabel} és a ${lineLabel} grafikonok metszéspontjának sematikus ábrája`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      {/* Tengelyek */}
      <line x1={32} y1={oy} x2={406} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="411,152 403,148 403,156" fill={SLATE} />
      <text x={410} y={168} textAnchor="end" fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={178} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="110,17 106,25 114,25" fill={SLATE} />
      <text x={ox + 9} y={28} fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Gyökgörbe */}
      <polyline points={pts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />
      <text x={325} y={44} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {curveLabel}
      </text>

      {/* Egyenes */}
      <line x1={50} y1={ty(2.2)} x2={395} y2={ty(2.2)} stroke={TEAL} strokeWidth={2.3} strokeDasharray="6 4" />
      <text x={385} y={ty(2.2) - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={TEAL}>
        {lineLabel}
      </text>

      {/* Metszéspont x = ? */}
      <line x1={tx(2.66)} y1={ty(2.2)} x2={tx(2.66)} y2={oy} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <circle cx={tx(2.66)} cy={ty(2.2)} r={5.5} fill={PURPLE} stroke="#ffffff" strokeWidth={2} />
      <text x={tx(2.66)} y={oy + 17} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        x = ?
      </text>
    </svg>
  );
}

// 3. Értelmezési tartomány félegyenes (? végponttal)
export function QuizDomainRay({ exprLabel }: { exprLabel: string }) {
  const W = 440;
  const H = 120;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`A ${exprLabel} kifejezés értelmezési tartományát mutató számegyenes ismeretlen kezdőponttal`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={W / 2} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Értelmezési tartomány: {exprLabel} ≥ 0
      </text>

      <line x1={32} y1={72} x2={404} y2={72} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="410,72 401,68 401,76" fill={SLATE} />

      {/* Zöld engedélyezett tartomány */}
      <rect x={180} y={58} width={220} height={14} rx={4} fill={TEAL_BG} />
      <line x1={180} y1={72} x2={400} y2={72} stroke={TEAL} strokeWidth={3.5} />

      {/* Telt kezdőpont */}
      <circle cx={180} cy={72} r={6} fill={TEAL} stroke="#ffffff" strokeWidth={2} />
      <text x={180} y={96} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={TEAL}>
        x₀ = ?
      </text>
      <text x={105} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        nem értelmezett
      </text>
      <text x={290} y={53} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        értelmezett (≥ 0)
      </text>
    </svg>
  );
}

// 4. V-alakú grafikon és vízszintes egyenes metszéspontjai (x₁ = ?, x₂ = ?)
export function QuizVGraphLine({
  vLabel,
  levelLabel,
}: {
  vLabel: string;
  levelLabel: string;
}) {
  const W = 440;
  const H = 195;
  const oy = 152;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`A ${vLabel} V-alakú grafikon és a ${levelLabel} vízszintes egyenes két metszéspontjának vázlata`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      {/* x-tengely */}
      <line x1={32} y1={oy} x2={406} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="411,152 403,148 403,156" fill={SLATE} />
      <text x={410} y={168} textAnchor="end" fontSize={11.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* V-alakú grafikon: csúcs (220, 152) */}
      <polyline points="85,32 220,152 355,32" fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinejoin="round" />
      <text x={352} y={42} textAnchor="start" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {vLabel}
      </text>

      {/* Vízszintes egyenes */}
      <line x1={48} y1={84} x2={395} y2={84} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="6 4" />
      <text x={54} y={76} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {levelLabel}
      </text>

      {/* Metszéspontok vetítése */}
      <line x1={143.5} y1={84} x2={143.5} y2={oy} stroke={TEAL} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={296.5} y1={84} x2={296.5} y2={oy} stroke={TEAL} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={143.5} cy={84} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={2} />
      <circle cx={296.5} cy={84} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={2} />

      <text x={143.5} y={oy + 17} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        x₁ = ?
      </text>
      <text x={296.5} y={oy + 17} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={TEAL}>
        x₂ = ?
      </text>
    </svg>
  );
}

// 5. Négyzet gyökös oldalhosszal (magyar derékszög-jelöléssel!)
export function QuizSquareAreaSide({
  sideLabel,
  infoLabel,
}: {
  sideLabel: string;
  infoLabel: string;
}) {
  const W = 400;
  const H = 175;
  const x0 = 135;
  const y0 = 32;
  const s = 105;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Négyzet, amelynek oldala ${sideLabel}, és ismert adat: ${infoLabel}`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      {/* Négyzet */}
      <rect x={x0} y={y0} width={s} height={s} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.4} />

      {/* Magyar derékszög-jelölés a bal alsó sarokban: negyedkörív + pont */}
      <path d={`M ${x0 + 18} ${y0 + s} A 18 18 0 0 0 ${x0} ${y0 + s - 18}`} fill="none" stroke={DARK_INDIGO} strokeWidth={1.6} />
      <circle cx={x0 + 6.5} cy={y0 + s - 6.5} r={1.8} fill={DARK_INDIGO} />

      {/* Oldalhossz és belső adat */}
      <text x={x0 + s / 2} y={y0 + s + 22} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={DARK_INDIGO}>
        a = {sideLabel}
      </text>
      <rect x={x0 + 14} y={y0 + 36} width={s - 28} height={32} rx={7} fill={LILAC} />
      <text x={x0 + s / 2} y={y0 + 57} textAnchor="middle" fontSize={12} fontWeight={800} fill={PURPLE}>
        {infoLabel}
      </text>
      <text x={x0 + s + 18} y={y0 + s / 2 + 4} fontSize={12} fontWeight={800} fill={MUTED}>
        x = ?
      </text>
    </svg>
  );
}
