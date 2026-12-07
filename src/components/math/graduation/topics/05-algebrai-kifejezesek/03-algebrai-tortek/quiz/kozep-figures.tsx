/** 5.3 Algebrai törtek – középszintű kvíz segítő ábrái (nem árulják el a megoldást, 0 nyers ^ és _). */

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

/** 1. Számegyenes üres karikákkal – a kérdés kérdezi, melyik tört értelmezési tartománya ez. */
export function QuizDomainLine({
  from = -5,
  to = 5,
  holes,
}: {
  from?: number;
  to?: number;
  holes: number[];
}) {
  const W = 440;
  const H = 86;
  const padX = 36;
  const y = 44;
  const toX = (v: number) => padX + ((v - from) / (to - from)) * (W - 2 * padX);
  const ticks: number[] = [];
  for (let t = from; t <= to; t++) ticks.push(t);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Számegyenes kizárt pontokkal: ${holes.join(', ')}`}
    >
      <line x1={padX - 12} y1={y} x2={W - padX + 12} y2={y} stroke={TEAL} strokeWidth={5} strokeLinecap="round" opacity={0.3} />
      <line x1={padX - 14} y1={y} x2={W - padX + 16} y2={y} stroke={SLATE} strokeWidth={1.6} />
      <polygon points={`${W - padX + 22},${y} ${W - padX + 13},${y - 4} ${W - padX + 13},${y + 4}`} fill={SLATE} />
      {ticks.map((t) => {
        const tx = toX(t);
        const isHole = holes.includes(t);
        return (
          <g key={t}>
            <line x1={tx} y1={y - 4.5} x2={tx} y2={y + 4.5} stroke={SLATE} strokeWidth={1.3} />
            <text
              x={tx}
              y={y + 21}
              textAnchor="middle"
              fontSize={isHole ? 12 : 10.5}
              fontWeight={isHole ? 700 : 400}
              fill={isHole ? ROSE : MUTED}
            >
              {t < 0 ? `−${Math.abs(t)}` : String(t)}
            </text>
          </g>
        );
      })}
      {holes.map((h) => (
        <circle key={h} cx={toX(h)} cy={y} r={6.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.4} />
      ))}
    </svg>
  );
}

/** 2. Téglalap ismert területtel és egyik oldallal, a másik oldal „?”. */
export function QuizRectRatio({ areaLabel, sideLabel }: { areaLabel: string; sideLabel: string }) {
  return (
    <svg
      viewBox="0 0 360 132"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Téglalap, területe ${areaLabel}, egyik oldala ${sideLabel}, másik oldala ismeretlen`}
    >
      <rect x={80} y={24} width={200} height={80} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={180} y={69} textAnchor="middle" fontSize={14} fontWeight={700} fill={INDIGO}>
        T = {areaLabel}
      </text>
      <text x={180} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        a = {sideLabel}
      </text>
      <text x={298} y={69} textAnchor="start" fontSize={14} fontWeight={800} fill={ROSE}>
        b = ?
      </text>
    </svg>
  );
}

/** 3. Egyszerűsítési kártya hiányzó eredménnyel („?”). */
export function QuizFractionPrompt({ num, den, note }: { num: string; den: string; note?: string }) {
  return (
    <svg
      viewBox="0 0 380 112"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label={`Egyszerűsítendő tört: (${num}) / (${den})`}
    >
      <rect x={16} y={12} width={220} height={88} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={126} y={44} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {num}
      </text>
      <line x1={38} y1={55} x2={214} y2={55} stroke={SLATE} strokeWidth={2} />
      <text x={126} y={78} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        {den}
      </text>

      <text x={256} y={62} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        =
      </text>

      <rect x={280} y={30} width={78} height={52} rx={10} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={319} y={63} textAnchor="middle" fontSize={22} fontWeight={800} fill={ROSE}>
        ?
      </text>
      {note && (
        <text x={319} y={98} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {note}
        </text>
      )}
    </svg>
  );
}

/** 4. Behelyettesítési gép: x bemenet → tört → ? kimenet. */
export function QuizEvalMachine({ inputVal, num, den }: { inputVal: string; num: string; den: string }) {
  return (
    <svg
      viewBox="0 0 420 104"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Behelyettesítés: ${inputVal} érték a (${num}) / (${den}) kifejezésbe`}
    >
      <rect x={10} y={30} width={92} height={44} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={56} y={57} textAnchor="middle" fontSize={13} fontWeight={700} fill={TEAL}>
        {inputVal}
      </text>

      <line x1={104} y1={52} x2={130} y2={52} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="136,52 128,47 128,57" fill={SLATE} />

      <rect x={138} y={14} width={164} height={76} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={220} y={42} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {num}
      </text>
      <line x1={154} y1={52} x2={286} y2={52} stroke={SLATE} strokeWidth={1.8} />
      <text x={220} y={73} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {den}
      </text>

      <line x1={304} y1={52} x2={330} y2={52} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="336,52 328,47 328,57" fill={SLATE} />

      <rect x={338} y={30} width={68} height={44} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={372} y={59} textAnchor="middle" fontSize={20} fontWeight={800} fill={ROSE}>
        ?
      </text>
    </svg>
  );
}
