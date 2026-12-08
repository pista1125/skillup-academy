/** 7.3 Kamatos kamat – középszintű kvíz ábrák (a megoldást nem árulják el, az ismeretlen „?”). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const TEAL = '#0d9488';
const ROSE = '#e11d48';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const LILAC = '#ede9fe';
const ROSE_BG = '#ffe4e6';
const DARK_PURPLE = '#4c1d95';

/** 1. Lépcsős kamatozás ismeretlen végső vagy kezdő értékkel (nem árulja el a választ). */
export function QuizTimelineUnknown({
  boxes,
  stepLabel,
}: {
  boxes: { top: string; sub: string; unknown?: boolean }[];
  stepLabel: string;
}) {
  const n = boxes.length;
  const bw = 78;
  const gap = 20;
  const padX = 14;
  const W = padX * 2 + n * bw + (n - 1) * gap;
  const H = 104;
  const by = 36;
  const bh = 34;
  const xOf = (i: number) => padX + i * (bw + gap);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kamatozási idővonal ismeretlen értékkel" style={{ maxWidth: 440 }}>
      {boxes.map((b, i) => {
        const x = xOf(i);
        const cx = x + bw / 2;
        return (
          <g key={i}>
            <rect
              x={x}
              y={by}
              width={bw}
              height={bh}
              rx={7}
              fill={b.unknown ? ROSE_BG : LILAC}
              stroke={b.unknown ? ROSE : PURPLE}
              strokeWidth={1.6}
            />
            <text x={cx} y={by + 21} textAnchor="middle" fontSize={12} fontWeight={700} fill={b.unknown ? ROSE : DARK_PURPLE}>
              {b.top}
            </text>
            <text x={cx} y={by + bh + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {b.sub}
            </text>
            {i < n - 1 && (
              <g>
                <line x1={x + bw + 3} y1={by + bh / 2} x2={xOf(i + 1) - 4} y2={by + bh / 2} stroke={INDIGO} strokeWidth={1.6} />
                <polygon
                  points={`${xOf(i + 1) - 2},${by + bh / 2} ${xOf(i + 1) - 8},${by + bh / 2 - 3.5} ${xOf(i + 1) - 8},${by + bh / 2 + 3.5}`}
                  fill={INDIGO}
                />
                <text x={(x + bw + xOf(i + 1)) / 2} y={by - 7} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
                  {stepLabel}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Exponenciális növekedés első pontjai (T₃ ismeretlen). */
export function QuizGrowthPoints() {
  const W = 400;
  const H = 195;
  const padL = 48;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (n: number) => padL + (n / 3.4) * plotW;
  const yOf = (v: number) => padT + plotH - (v / 200) * plotH;

  const known = [
    { n: 0, v: 100 },
    { n: 1, v: 120 },
    { n: 2, v: 144 },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Exponenciális sorozat első három pontja" style={{ maxWidth: 400 }}>
      {[50, 100, 150, 200].map((v) => (
        <g key={v}>
          <line x1={padL} y1={yOf(v)} x2={W - padR} y2={yOf(v)} stroke={GRID} strokeWidth={1} />
          <text x={padL - 8} y={yOf(v) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
            {v}
          </text>
        </g>
      ))}
      <line x1={padL} y1={padT + plotH} x2={W - padR} y2={padT + plotH} stroke={SLATE} strokeWidth={1.5} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT} stroke={SLATE} strokeWidth={1.5} />

      {known.map((p) => (
        <g key={p.n}>
          <circle cx={xOf(p.n)} cy={yOf(p.v)} r={4.5} fill={PURPLE} />
          <text x={xOf(p.n)} y={yOf(p.v) - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
            {p.v}
          </text>
          <text x={xOf(p.n)} y={padT + plotH + 16} textAnchor="middle" fontSize={11} fill={SLATE}>
            {p.n}. év
          </text>
        </g>
      ))}

      {/* 3. év: kérdőjel */}
      <line x1={xOf(3)} y1={padT + 14} x2={xOf(3)} y2={padT + plotH} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <circle cx={xOf(3)} cy={yOf(172.8)} r={11} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={xOf(3)} y={yOf(172.8) + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        ?
      </text>
      <text x={xOf(3)} y={padT + plotH + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        3. év
      </text>
    </svg>
  );
}

/** 3. Csökkenő gépérték célvonal alá esése (n ismeretlen). */
export function QuizDecayTarget({
  startLabel,
  targetLabel,
  rateLabel,
}: {
  startLabel: string;
  targetLabel: string;
  rateLabel: string;
}) {
  const W = 400;
  const H = 185;
  const padL = 62;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (t: number) => padL + t * plotW;
  const yOf = (frac: number) => padT + plotH - frac * plotH;

  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${xOf(t).toFixed(1)},${yOf(Math.pow(0.28, t)).toFixed(1)}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Értékcsökkenés célvonal alá esése ismeretlen időpontban" style={{ maxWidth: 400 }}>
      <line x1={padL} y1={padT + plotH} x2={W - padR} y2={padT + plotH} stroke={SLATE} strokeWidth={1.5} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 4} stroke={SLATE} strokeWidth={1.5} />

      {/* Célvonal */}
      <line x1={padL} y1={yOf(0.42)} x2={W - padR} y2={yOf(0.42)} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5 3" />
      <text x={padL - 8} y={yOf(0.42) + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={ROSE}>
        {targetLabel}
      </text>
      <text x={padL - 8} y={yOf(1) + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={SLATE}>
        {startLabel}
      </text>

      <polyline points={pts} fill="none" stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={xOf(0)} cy={yOf(1)} r={4} fill={SLATE} />

      {/* Ismeretlen metszéspont */}
      <line x1={xOf(0.68)} y1={yOf(0.42)} x2={xOf(0.68)} y2={padT + plotH} stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={xOf(0.68)} cy={yOf(0.42)} r={5} fill={ROSE} />
      <text x={xOf(0.68)} y={padT + plotH + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        n = ? év
      </text>

      <text x={W - padR - 4} y={padT + 14} textAnchor="end" fontSize={11} fontWeight={600} fill={TEAL}>
        {rateLabel}
      </text>
    </svg>
  );
}

/** 4. Felezési idő séma ismeretlen időtartammal. */
export function QuizHalfLifeSchema({
  startMass,
  endMass,
  halfLifeText,
}: {
  startMass: string;
  endMass: string;
  halfLifeText: string;
}) {
  const W = 400;
  const H = 100;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Felezési idő sémája ismeretlen időtartammal" style={{ maxWidth: 400 }}>
      <rect x={16} y={28} width={96} height={38} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={64} y={51} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {startMass}
      </text>
      <text x={64} y={84} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        t = 0
      </text>

      <line x1={118} y1={47} x2={274} y2={47} stroke={INDIGO} strokeWidth={2} strokeDasharray="5 3" />
      <polygon points="280,47 272,42 272,52" fill={INDIGO} />
      <text x={198} y={36} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        T½ = {halfLifeText}
      </text>
      <text x={198} y={66} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        t = ?
      </text>

      <rect x={286} y={28} width={96} height={38} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={334} y={51} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        {endMass}
      </text>
      <text x={334} y={84} textAnchor="middle" fontSize={10.5} fill={ROSE}>
        célérték
      </text>
    </svg>
  );
}
