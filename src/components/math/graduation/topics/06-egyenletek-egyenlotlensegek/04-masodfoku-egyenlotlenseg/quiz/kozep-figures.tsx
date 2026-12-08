/** 6.4 Másodfokú egyenlőtlenségek – középszintű kvíz SVG-ábrái (0 nyers ^ és _, megoldást nem árulnak el). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const TEAL = '#0d9488';
const ROSE = '#e11d48';
const GRID = '#e2e8f0';

const fmt = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n));

// 1. Parabola grafikon két zérushellyel (színezés nélkül)
export function QuizParabolaGraph({
  x1,
  x2,
  upward = true,
  label = 'y = f(x)',
}: {
  x1: number;
  x2: number;
  upward?: boolean;
  label?: string;
}) {
  const W = 380;
  const H = 165;
  const axisY = 86;
  const px1 = 128;
  const px2 = 252;
  const midX = 190;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Másodfokú függvény grafikonja, ${upward ? 'felfelé' : 'lefelé'} nyíló parabola, zérushelyei ${fmt(x1)} és ${fmt(x2)}`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      {/* x-tengely */}
      <line x1={30} y1={axisY} x2={346} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="352,86 343,82 343,90" fill={SLATE} />
      <text x={356} y={90} fontSize={12} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Parabola */}
      {upward ? (
        <path d="M 88 22 Q 190 245 292 22" fill="none" stroke={INDIGO} strokeWidth={2.7} strokeLinecap="round" />
      ) : (
        <path d="M 88 150 Q 190 -73 292 150" fill="none" stroke={PURPLE} strokeWidth={2.7} strokeLinecap="round" />
      )}

      {/* Zérushelyek */}
      <circle cx={px1} cy={axisY} r={4.5} fill="#ffffff" stroke={upward ? INDIGO : PURPLE} strokeWidth={2.4} />
      <circle cx={px2} cy={axisY} r={4.5} fill="#ffffff" stroke={upward ? INDIGO : PURPLE} strokeWidth={2.4} />
      <text x={px1 - 4} y={upward ? axisY + 18 : axisY - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {fmt(x1)}
      </text>
      <text x={px2 + 4} y={upward ? axisY + 18 : axisY - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {fmt(x2)}
      </text>
      <text x={midX + 95} y={32} fontSize={11.5} fontWeight={700} fill={upward ? INDIGO : PURPLE}>
        {label}
      </text>
    </svg>
  );
}

// 2. Számegyenes adott megoldáshalmazzal (a kérdés az egyenlőtlenséget kérdezi)
export function QuizIntervalNumberLine({
  x1,
  x2,
  from = -5,
  to = 6,
  inside = true,
  closed = false,
}: {
  x1: number;
  x2: number;
  from?: number;
  to?: number;
  inside?: boolean;
  closed?: boolean;
}) {
  const W = 400;
  const H = 96;
  const padX = 36;
  const y = 46;
  const toX = (v: number) => padX + ((v - from) / (to - from)) * (W - 2 * padX);
  const ticks: number[] = [];
  for (let t = Math.ceil(from); t <= Math.floor(to); t++) ticks.push(t);
  const px1 = toX(x1);
  const px2 = toX(x2);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Számegyenes: ${inside ? 'a két pont közötti' : 'a két ponton kívüli'} ${closed ? 'zárt' : 'nyílt'} tartomány ${fmt(x1)} és ${fmt(x2)} végpontokkal`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={padX - 12} y1={y} x2={W - padX + 14} y2={y} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - padX + 20},${y} ${W - padX + 12},${y - 4} ${W - padX + 12},${y + 4}`} fill={SLATE} />

      {inside ? (
        <line x1={px1} y1={y} x2={px2} y2={y} stroke={TEAL} strokeWidth={6} />
      ) : (
        <>
          <line x1={padX - 10} y1={y} x2={px1} y2={y} stroke={TEAL} strokeWidth={6} />
          <line x1={px2} y1={y} x2={W - padX + 8} y2={y} stroke={TEAL} strokeWidth={6} />
        </>
      )}

      {ticks.map((t) => (
        <g key={t}>
          <line x1={toX(t)} y1={y - 4} x2={toX(t)} y2={y + 4} stroke={SLATE} strokeWidth={1.1} />
          <text
            x={toX(t)}
            y={y + 22}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={t === x1 || t === x2 ? 700 : 400}
            fill={t === x1 || t === x2 ? TEAL : MUTED}
          >
            {fmt(t)}
          </text>
        </g>
      ))}

      <circle cx={px1} cy={y} r={5.5} fill={closed ? TEAL : '#ffffff'} stroke={TEAL} strokeWidth={2.4} />
      <circle cx={px2} cy={y} r={5.5} fill={closed ? TEAL : '#ffffff'} stroke={TEAL} strokeWidth={2.4} />
    </svg>
  );
}

// 3. x-tengelyt érintő parabola (D = 0)
export function QuizTangentParabola({ x0, upward = true }: { x0: number; upward?: boolean }) {
  const W = 360;
  const H = 148;
  const axisY = upward ? 104 : 46;
  const midX = 180;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Az x-tengelyt az x = ${fmt(x0)} pontban érintő, ${upward ? 'felfelé' : 'lefelé'} nyíló parabola`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={30} y1={axisY} x2={326} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`332,${axisY} 323,${axisY - 4} 323,${axisY + 4}`} fill={SLATE} />
      <text x={336} y={axisY + 4} fontSize={12} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {upward ? (
        <path d="M 102 26 Q 180 182 258 26" fill="none" stroke={INDIGO} strokeWidth={2.7} strokeLinecap="round" />
      ) : (
        <path d="M 102 124 Q 180 -32 258 124" fill="none" stroke={ROSE} strokeWidth={2.7} strokeLinecap="round" />
      )}

      <circle cx={midX} cy={axisY} r={5} fill={upward ? INDIGO : ROSE} />
      <text x={midX} y={upward ? axisY + 20 : axisY - 12} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {fmt(x0)}
      </text>
      <text x={274} y={upward ? 42 : 114} fontSize={11.5} fontWeight={700} fill={upward ? INDIGO : ROSE}>
        y = f(x)
      </text>
    </svg>
  );
}

// 4. Tengelyt nem metsző parabola (D < 0)
export function QuizFloatingParabola({ upward = true }: { upward?: boolean }) {
  const W = 360;
  const H = 148;
  const axisY = upward ? 108 : 42;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Az x-tengelyt nem metsző, végig az x-tengely ${upward ? 'fölött' : 'alatt'} haladó parabola`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={30} y1={axisY} x2={326} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`332,${axisY} 323,${axisY - 4} 323,${axisY + 4}`} fill={SLATE} />
      <text x={336} y={axisY + 4} fontSize={12} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {upward ? (
        <path d="M 105 24 Q 180 144 255 24" fill="none" stroke={TEAL} strokeWidth={2.7} strokeLinecap="round" />
      ) : (
        <path d="M 105 126 Q 180 6 255 126" fill="none" stroke={ROSE} strokeWidth={2.7} strokeLinecap="round" />
      )}
      <text x={268} y={upward ? 42 : 114} fontSize={11.5} fontWeight={700} fill={upward ? TEAL : ROSE}>
        y = f(x)
      </text>
    </svg>
  );
}

// 5. Téglalap területi egyenlőtlenséghez (magyar derékszög-jelöléssel!)
export function QuizRectAreaDiagram({
  widthLabel,
  heightLabel,
  areaCondition,
}: {
  widthLabel: string;
  heightLabel: string;
  areaCondition: string;
}) {
  const W = 360;
  const H = 152;
  const rx = 86;
  const ry = 30;
  const rw = 190;
  const rh = 92;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Téglalap, amelynek oldalai ${widthLabel} és ${heightLabel}, területe ${areaCondition}`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <rect x={rx} y={ry} width={rw} height={rh} fill="#eef2ff" stroke={INDIGO} strokeWidth={2.2} />

      {/* Magyar derékszög-jelölés a bal alsó sarokban (negyedkörív + pont) */}
      <path d={`M ${rx} ${ry + rh - 18} A 18 18 0 0 1 ${rx + 18} ${ry + rh}`} fill="none" stroke={INDIGO} strokeWidth={1.6} />
      <circle cx={rx + 6.5} cy={ry + rh - 6.5} r={1.8} fill={INDIGO} />

      <text x={rx + rw / 2} y={ry + rh + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        {widthLabel}
      </text>
      <text x={rx - 14} y={ry + rh / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
        {heightLabel}
      </text>
      <text x={rx + rw / 2} y={ry + rh / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        {areaCondition}
      </text>
    </svg>
  );
}
