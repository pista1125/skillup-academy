/** 6.1 Elsőfokú egyenletek – emelt szintű kvízábrák (megoldást nem eláruló SVG-k, 0 nyers ^ és _). */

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

// 1. Paraméteres egyenlet vizsgálati kártya
export function EmeltParamBoxPrompt({ eqText, goalText }: { eqText: string; goalText: string }) {
  return (
    <svg
      viewBox="0 0 380 110"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Paraméteres feladat: ${eqText}, kérdés: ${goalText}`}
    >
      <rect x={16} y={12} width={348} height={86} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <rect x={44} y={24} width={292} height={34} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={190} y={46} textAnchor="middle" fontSize={14} fontWeight={800} fill={DARK_PURPLE}>
        {eqText}
      </text>
      <text x={190} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {goalText}
      </text>
    </svg>
  );
}

// 2. Két egyenlőtlenség metszete számegyenesen
export function EmeltIntervalIntersectPrompt({
  from = -5,
  to = 5,
  a,
  b,
  aClosed = false,
  bClosed = false,
}: {
  from?: number;
  to?: number;
  a: number;
  b: number;
  aClosed?: boolean;
  bClosed?: boolean;
}) {
  const W = 400;
  const H = 96;
  const padX = 34;
  const y = 54;
  const toX = (v: number) => padX + ((v - from) / (to - from)) * (W - 2 * padX);
  const ticks: number[] = [];
  for (let t = Math.ceil(from); t <= Math.floor(to); t++) ticks.push(t);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Számegyenes két egyenlőtlenség metszetével"
    >
      <text x={W / 2} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Közös megoldáshalmaz (metszet)
      </text>
      <line x1={padX - 14} y1={y} x2={W - padX + 16} y2={y} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - padX + 22},${y} ${W - padX + 14},${y - 4} ${W - padX + 14},${y + 4}`} fill={SLATE} />
      {ticks.map((t) => {
        const tx = toX(t);
        return (
          <g key={t}>
            <line x1={tx} y1={y - 4} x2={tx} y2={y + 4} stroke={SLATE} strokeWidth={1.2} />
            <text x={tx} y={y + 20} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {t < 0 ? `−${Math.abs(t)}` : String(t)}
            </text>
          </g>
        );
      })}
      <line x1={toX(a)} y1={y} x2={toX(b)} y2={y} stroke={TEAL} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      <circle cx={toX(a)} cy={y} r={6} fill={aClosed ? TEAL : '#ffffff'} stroke={TEAL} strokeWidth={2.5} />
      <circle cx={toX(b)} cy={y} r={6} fill={bClosed ? TEAL : '#ffffff'} stroke={TEAL} strokeWidth={2.5} />
    </svg>
  );
}

// 3. Tartály két töltőcsappal és egy lefolyóval
export function EmeltWorkPipesPrompt({ in1, in2, out1 }: { in1: string; in2: string; out1: string }) {
  return (
    <svg
      viewBox="0 0 380 140"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Tartály két töltőcsappal (${in1}, ${in2}) és egy lefolyóval (${out1})`}
    >
      {/* Tartály */}
      <rect x={120} y={44} width={140} height={74} rx={8} fill={INDIGO_BG} fillOpacity={0.4} stroke={SLATE} strokeWidth={2} />
      <text x={190} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Teljes idő: t = ?
      </text>

      {/* Beömlő 1 */}
      <rect x={16} y={14} width={118} height={24} rx={6} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.3} />
      <text x={75} y={30} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        + {in1}
      </text>
      <line x1={134} y1={26} x2={152} y2={42} stroke={TEAL} strokeWidth={2} />

      {/* Beömlő 2 */}
      <rect x={246} y={14} width={118} height={24} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
      <text x={305} y={30} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        + {in2}
      </text>
      <line x1={246} y1={26} x2={228} y2={42} stroke={INDIGO} strokeWidth={2} />

      {/* Lefolyó */}
      <rect x={246} y={102} width={118} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
      <text x={305} y={118} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        − {out1}
      </text>
      <line x1={260} y1={108} x2={274} y2={108} stroke={ROSE} strokeWidth={2} />
    </svg>
  );
}

// 4. Kétlépcsős keverés folyamatábra
export function EmeltTwoStepMixturePrompt({
  start,
  step1,
  step2,
  end,
}: {
  start: string;
  step1: string;
  step2: string;
  end: string;
}) {
  const card = (x: number, text: string, bg: string, st: string, tc: string) => (
    <g transform={`translate(${x}, 28)`}>
      <rect x={0} y={0} width={84} height={54} rx={8} fill={bg} stroke={st} strokeWidth={1.4} />
      <foreignObject x={4} y={6} width={76} height={42}>
        <div
          style={{
            fontSize: '10.5px',
            fontWeight: 700,
            color: tc,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            lineHeight: '1.25',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          {text}
        </div>
      </foreignObject>
    </g>
  );

  return (
    <svg
      viewBox="0 0 400 104"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Kétlépcsős keverés: ${start}, majd ${step1}, majd ${step2}, végül ${end}`}
    >
      <text x={200} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Kétlépcsős oldatkészítés
      </text>
      {card(10, start, INDIGO_BG, INDIGO, DARK_INDIGO)}
      <text x={102} y={60} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        →
      </text>
      {card(110, step1, AMBER_BG, AMBER, '#92400e')}
      <text x={202} y={60} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        →
      </text>
      {card(210, step2, LILAC, PURPLE, DARK_PURPLE)}
      <text x={302} y={60} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        →
      </text>
      {card(310, end, TEAL_BG, TEAL, '#115e59')}
    </svg>
  );
}

// 5. Három eset táblázata paraméteres egyenlőtlenséghez
export function EmeltSignTablePrompt({ ineq, cond }: { ineq: string; cond: string }) {
  return (
    <svg
      viewBox="0 0 380 112"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Paraméteres egyenlőtlenség: ${ineq}, feltétel: ${cond}`}
    >
      <rect x={14} y={10} width={352} height={92} rx={11} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={190} y={32} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={DARK_INDIGO}>
        {ineq}
      </text>
      <rect x={30} y={46} width={100} height={42} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={80} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        együttható &gt; 0
      </text>
      <text x={80} y={80} textAnchor="middle" fontSize={10} fill={SLATE}>
        irány marad
      </text>

      <rect x={140} y={46} width={100} height={42} rx={7} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={190} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        együttható = 0
      </text>
      <text x={190} y={80} textAnchor="middle" fontSize={10} fill={SLATE}>
        behelyettesítés
      </text>

      <rect x={250} y={46} width={100} height={42} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={300} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        együttható &lt; 0
      </text>
      <text x={300} y={80} textAnchor="middle" fontSize={10} fill={SLATE}>
        irány fordul
      </text>

      <text x={190} y={109} textAnchor="middle" fontSize={10} fill={MUTED}>
        {cond}
      </text>
    </svg>
  );
}
