/** 6.4 Másodfokú egyenlőtlenségek – emelt szintű kvíz SVG-ábrái (0 nyers ^ és _, megoldást nem árulnak el). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const TEAL = '#0d9488';
const ROSE = '#e11d48';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';

const fmt = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n));

// 1. Törtes/szorzatalakú előjeltáblázat kérdőjelekkel
export function QuizSignChartPrompt({
  exprLabel,
  points,
}: {
  exprLabel: string;
  points: { value: string; kind: '0' | 'n.é.' }[];
}) {
  const W = 420;
  const H = 112;
  const cols = points.length + 1;
  const startX = 116;
  const usableW = W - startX - 16;
  const step = usableW / cols;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Előjeltáblázat vázlata a ${exprLabel} kifejezéshez a kritikus pontokkal, az előjelek helyén kérdőjelekkel`}
    >
      <rect x={8} y={10} width={W - 16} height={92} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <rect x={8} y={10} width={W - 16} height={36} rx={8} fill={INDIGO_BG} />
      <line x1={8} y1={46} x2={W - 8} y2={46} stroke={GRID} strokeWidth={1.2} />
      <line x1={startX} y1={10} x2={startX} y2={102} stroke={GRID} strokeWidth={1.3} />

      <text x={62} y={33} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={62} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {exprLabel}
      </text>

      {points.map((pt, i) => {
        const px = startX + (i + 1) * step;
        const isNE = pt.kind === 'n.é.';
        return (
          <g key={pt.value}>
            <line x1={px} y1={10} x2={px} y2={102} stroke={isNE ? ROSE : TEAL} strokeWidth={1.4} strokeDasharray="4 3" />
            <text x={px} y={33} textAnchor="middle" fontSize={12} fontWeight={800} fill={isNE ? ROSE : TEAL}>
              {pt.value}
            </text>
            <text x={px} y={78} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={isNE ? ROSE : TEAL}>
              {pt.kind}
            </text>
          </g>
        );
      })}

      {Array.from({ length: cols }).map((_, i) => {
        const cx = startX + (i + 0.5) * step;
        return (
          <text key={`q-${i}`} x={cx} y={79} textAnchor="middle" fontSize={15} fontWeight={800} fill={MUTED}>
            ?
          </text>
        );
      })}
    </svg>
  );
}

// 2. Számegyenes vegyes (zárt és nyílt) végpontokkal (törtes egyenlőtlenséghez)
export function QuizRationalNumberLine({
  x1,
  x2,
  x1Closed,
  x2Closed,
  inside,
  from = -5,
  to = 6,
}: {
  x1: number;
  x2: number;
  x1Closed: boolean;
  x2Closed: boolean;
  inside: boolean;
  from?: number;
  to?: number;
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
      aria-label={`Számegyenes: ${fmt(x1)} (${x1Closed ? 'teli' : 'üres'} karika) és ${fmt(x2)} (${x2Closed ? 'teli' : 'üres'} karika)`}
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

      <circle cx={px1} cy={y} r={5.5} fill={x1Closed ? TEAL : '#ffffff'} stroke={x1Closed ? TEAL : ROSE} strokeWidth={2.4} />
      <circle cx={px2} cy={y} r={5.5} fill={x2Closed ? TEAL : '#ffffff'} stroke={x2Closed ? TEAL : ROSE} strokeWidth={2.4} />
    </svg>
  );
}

// 3. Egyenlőtlenségrendszer két számegyenessel (metszet = ?)
export function QuizSystemLinesPrompt({
  a1,
  b1,
  a1Closed,
  b1Closed,
  a2,
  b2,
  a2Closed,
  b2Closed,
  from = -4,
  to = 6,
}: {
  a1: number;
  b1: number;
  a1Closed: boolean;
  b1Closed: boolean;
  a2: number;
  b2: number;
  a2Closed: boolean;
  b2Closed: boolean;
  from?: number;
  to?: number;
}) {
  const W = 420;
  const H = 148;
  const padX = 48;
  const toX = (v: number) => padX + ((v - from) / (to - from)) * (W - 2 * padX);
  const ticks: number[] = [];
  for (let t = Math.ceil(from); t <= Math.floor(to); t++) ticks.push(t);
  const y1 = 44;
  const y2 = 96;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Két megoldáshalmaz számegyenesen: M₁ a ${fmt(a1)} és ${fmt(b1)} között, M₂ a ${fmt(a2)} és ${fmt(b2)} között; keresett a metszetük`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />

      <text x={20} y={y1 + 4} fontSize={12} fontWeight={700} fill={INDIGO}>
        M₁
      </text>
      <line x1={padX - 10} y1={y1} x2={W - padX + 12} y2={y1} stroke={SLATE} strokeWidth={1.3} />
      <line x1={toX(a1)} y1={y1} x2={toX(b1)} y2={y1} stroke={INDIGO} strokeWidth={5.5} />
      <circle cx={toX(a1)} cy={y1} r={5} fill={a1Closed ? INDIGO : '#ffffff'} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={toX(b1)} cy={y1} r={5} fill={b1Closed ? INDIGO : '#ffffff'} stroke={INDIGO} strokeWidth={2.2} />

      <text x={20} y={y2 + 4} fontSize={12} fontWeight={700} fill={PURPLE}>
        M₂
      </text>
      <line x1={padX - 10} y1={y2} x2={W - padX + 12} y2={y2} stroke={SLATE} strokeWidth={1.3} />
      <line x1={toX(a2)} y1={y2} x2={toX(b2)} y2={y2} stroke={PURPLE} strokeWidth={5.5} />
      <circle cx={toX(a2)} cy={y2} r={5} fill={a2Closed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={toX(b2)} cy={y2} r={5} fill={b2Closed ? PURPLE : '#ffffff'} stroke={PURPLE} strokeWidth={2.2} />

      {ticks.map((t) => (
        <text key={t} x={toX(t)} y={126} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {fmt(t)}
        </text>
      ))}
    </svg>
  );
}

// 4. Harmadfokú szorzatalak görbéje (három zérushellyel)
export function QuizCubicSignCurve({ r1, r2, r3 }: { r1: number; r2: number; r3: number }) {
  const W = 380;
  const H = 152;
  const axisY = 78;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Harmadfokú függvény grafikonja három zérushellyel: ${fmt(r1)}, ${fmt(r2)} és ${fmt(r3)}`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <line x1={26} y1={axisY} x2={346} y2={axisY} stroke={SLATE} strokeWidth={1.5} />
      <polygon points="352,78 343,74 343,82" fill={SLATE} />
      <text x={356} y={82} fontSize={12} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>

      {/* Harmadfokú görbe: balról alulról indul, r1=95-nél fel, r2=190-nél le, r3=285-nél fel */}
      <path
        d="M 62 138 C 82 95, 118 22, 145 26 C 172 30, 198 128, 235 128 C 266 128, 288 68, 314 18"
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.7}
        strokeLinecap="round"
      />

      {[
        { x: 95, label: fmt(r1) },
        { x: 185, label: fmt(r2) },
        { x: 282, label: fmt(r3) },
      ].map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={axisY} r={4.5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.3} />
          <text x={p.x} y={axisY + 19} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
            {p.label}
          </text>
        </g>
      ))}
      <text x={316} y={32} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        y = P(x)
      </text>
    </svg>
  );
}

// 5. Paraméteres „minden x-re pozitív” vázlat kérdőjellel
export function QuizParametricParabolaPrompt({ conditionLabel = 'ax² + bx + c > 0  minden x ∈ ℝ' }: { conditionLabel?: string }) {
  const W = 380;
  const H = 152;
  const axisY = 108;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Az x-tengely fölött haladó parabola: ${conditionLabel}, milyen feltételek kellenek a főegyütthatóra és a diszkriminánsra?`}
    >
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.3} />
      <text x={W / 2} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {conditionLabel}
      </text>
      <line x1={32} y1={axisY} x2={344} y2={axisY} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="350,108 341,104 341,112" fill={SLATE} />
      <path d="M 116 40 Q 190 132 264 40" fill="none" stroke={TEAL} strokeWidth={2.7} strokeLinecap="round" />
      <text x={190} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        a ? 0   ÉS   D ? 0
      </text>
    </svg>
  );
}
