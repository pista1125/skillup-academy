/** 7.3 Kamatos kamat – emelt szintű kvíz ábrák (a megoldást nem árulják el, az ismeretlen „?”). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const TEAL = '#0d9488';
const ROSE = '#e11d48';
const AMBER = '#d97706';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const LILAC = '#ede9fe';
const ROSE_BG = '#ffe4e6';
const TEAL_BG = '#ccfbf1';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_TEAL = '#115e59';

/** 1. Két exponenciális folyamat metszéspontja ismeretlen n* időponttal. */
export function EmeltIntersectionUnknown({
  labelA,
  labelB,
  startA,
  startB,
}: {
  labelA: string;
  labelB: string;
  startA: string;
  startB: string;
}) {
  const W = 400;
  const H = 195;
  const padL = 54;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (t: number) => padL + t * plotW;
  const yOf = (v: number) => padT + plotH - v * plotH;

  const ptsA = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${xOf(t).toFixed(1)},${yOf(0.28 * Math.pow(3.0, t)).toFixed(1)}`;
  }).join(' ');

  const ptsB = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${xOf(t).toFixed(1)},${yOf(0.68 * Math.pow(0.74, t)).toFixed(1)}`;
  }).join(' ');

  // Metszéspont kb. t = 0.63
  const tm = 0.634;
  const ym = 0.28 * Math.pow(3.0, tm);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Két exponenciális folyamat metszéspontja ismeretlen időpontban" style={{ maxWidth: 400 }}>
      <line x1={padL} y1={padT + plotH} x2={W - padR} y2={padT + plotH} stroke={SLATE} strokeWidth={1.5} />
      <line x1={padL} y1={padT + plotH} x2={padL} y2={padT - 4} stroke={SLATE} strokeWidth={1.5} />

      <polyline points={ptsB} fill="none" stroke={TEAL} strokeWidth={2.5} strokeLinecap="round" />
      <polyline points={ptsA} fill="none" stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />

      <circle cx={xOf(0)} cy={yOf(0.28)} r={4} fill={PURPLE} />
      <circle cx={xOf(0)} cy={yOf(0.68)} r={4} fill={TEAL} />
      <text x={padL - 8} y={yOf(0.28) + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={PURPLE}>
        {startA}
      </text>
      <text x={padL - 8} y={yOf(0.68) + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={TEAL}>
        {startB}
      </text>

      <line x1={xOf(tm)} y1={yOf(ym)} x2={xOf(tm)} y2={padT + plotH} stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={xOf(tm)} cy={yOf(ym)} r={5} fill={ROSE} />
      <text x={xOf(tm)} y={padT + plotH + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        n = ? év
      </text>

      <rect x={padL + 10} y={padT} width={154} height={40} rx={7} fill="#ffffff" stroke={GRID} strokeWidth={1} />
      <line x1={padL + 18} y1={padT + 14} x2={padL + 36} y2={padT + 14} stroke={PURPLE} strokeWidth={2.5} />
      <text x={padL + 42} y={padT + 18} fontSize={10.5} fontWeight={600} fill={DARK_PURPLE}>
        {labelA}
      </text>
      <line x1={padL + 18} y1={padT + 30} x2={padL + 36} y2={padT + 30} stroke={TEAL} strokeWidth={2.5} />
      <text x={padL + 42} y={padT + 34} fontSize={10.5} fontWeight={600} fill={DARK_TEAL}>
        {labelB}
      </text>
    </svg>
  );
}

/** 2. Éven belüli tőkésítés séma (1 év m részre osztva, effektív kamat ?). */
export function EmeltSubAnnualSchema({
  nominalText,
  periodsText,
}: {
  nominalText: string;
  periodsText: string;
}) {
  const W = 400;
  const H = 96;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Éven belüli tőkésítés sémája" style={{ maxWidth: 400 }}>
      <rect x={16} y={24} width={116} height={42} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={74} y={42} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        Névleges kamat
      </text>
      <text x={74} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {nominalText}
      </text>

      <line x1={138} y1={45} x2={252} y2={45} stroke={INDIGO} strokeWidth={2} />
      <polygon points="258,45 250,40 250,50" fill={INDIGO} />
      <text x={196} y={35} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        {periodsText}
      </text>
      <text x={196} y={62} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        tőkésítés / év
      </text>

      <rect x={264} y={24} width={120} height={42} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={324} y={42} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Effektív kamat
      </text>
      <text x={324} y={58} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        p = ? %
      </text>
    </svg>
  );
}

/** 3. Kamatadó és infláció láncolat (reálhozam ismeretlen). */
export function EmeltTaxInflationChain({
  grossText,
  taxText,
  inflText,
}: {
  grossText: string;
  taxText: string;
  inflText: string;
}) {
  const W = 420;
  const H = 96;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bruttó kamatból kamatadóval és inflációval a reálkamatlábhoz" style={{ maxWidth: 420 }}>
      <rect x={10} y={26} width={96} height={40} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={58} y={43} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DARK_PURPLE}>
        Bruttó kamat
      </text>
      <text x={58} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {grossText}
      </text>

      <line x1={110} y1={46} x2={150} y2={46} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="155,46 148,42 148,50" fill={SLATE} />
      <text x={131} y={36} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
        {taxText}
      </text>

      <rect x={158} y={26} width={96} height={40} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={206} y={43} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DARK_TEAL}>
        Nettó kamat
      </text>
      <text x={206} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        ? %
      </text>

      <line x1={258} y1={46} x2={298} y2={46} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="303,46 296,42 296,50" fill={SLATE} />
      <text x={279} y={36} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={AMBER}>
        {inflText}
      </text>

      <rect x={306} y={26} width={104} height={40} rx={7} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={358} y={43} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#92400e">
        Reálkamatláb
      </text>
      <text x={358} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        ? %
      </text>
    </svg>
  );
}

/** 4. Szakaszos befektetés közbenső befizetéssel/kivétellel. */
export function EmeltStagedTimeline({
  startText,
  stage1Text,
  midChangeText,
  stage2Text,
}: {
  startText: string;
  stage1Text: string;
  midChangeText: string;
  stage2Text: string;
}) {
  const W = 420;
  const H = 104;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Szakaszos befektetés közbenső pénzmozgással" style={{ maxWidth: 420 }}>
      <rect x={12} y={34} width={90} height={36} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={57} y={56} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {startText}
      </text>
      <text x={57} y={86} textAnchor="middle" fontSize={10} fill={MUTED}>
        0. év
      </text>

      <line x1={106} y1={52} x2={166} y2={52} stroke={INDIGO} strokeWidth={1.8} />
      <polygon points="171,52 164,48 164,56" fill={INDIGO} />
      <text x={138} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        {stage1Text}
      </text>

      <rect x={174} y={34} width={96} height={36} rx={7} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={222} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill="#92400e">
        {midChangeText}
      </text>
      <text x={222} y={86} textAnchor="middle" fontSize={10} fill={MUTED}>
        váltás
      </text>

      <line x1={274} y1={52} x2={330} y2={52} stroke={INDIGO} strokeWidth={1.8} />
      <polygon points="335,52 328,48 328,56" fill={INDIGO} />
      <text x={304} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
        {stage2Text}
      </text>

      <rect x={338} y={34} width={70} height={36} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={373} y={56} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
        ? Ft
      </text>
      <text x={373} y={86} textAnchor="middle" fontSize={10} fill={ROSE}>
        vége
      </text>
    </svg>
  );
}
