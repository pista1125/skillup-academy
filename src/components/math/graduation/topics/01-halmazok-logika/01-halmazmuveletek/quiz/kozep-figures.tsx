import { useId } from 'react';

/** 1.1 Halmazműveletek – középszintű kvíz ábrái (a megoldást NEM árulják el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';

/** 1. Kéthalmazos Venn-diagram ismeretlennel (?). */
export function QuizVenn2Unknown({
  labelA = 'A',
  labelB = 'B',
  total = '30 fő',
  onlyA = '11',
  both = '6',
  onlyB = '9',
  outside = '?',
}: {
  labelA?: string;
  labelB?: string;
  total?: string;
  onlyA?: string;
  both?: string;
  onlyB?: string;
  outside?: string;
}) {
  const isQ = (s: string) => s === '?';
  return (
    <svg
      viewBox="0 0 360 196"
      role="img"
      aria-label={`Kéthalmazos Venn-diagram ismeretlen tartománnyal (${total})`}
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 360 }}
    >
      <rect x={10} y={10} width={340} height={176} rx={10} fill="#f8fafc" stroke={MUTED} strokeWidth={1.5} />
      <text x={22} y={29} fontSize={12} fontWeight={700} fill={MUTED}>
        U ({total})
      </text>

      <circle cx={136} cy={100} r={58} fill={LILAC} fillOpacity={0.6} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={224} cy={100} r={58} fill={INDIGO_BG} fillOpacity={0.6} stroke={INDIGO} strokeWidth={2.2} />

      <text x={100} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {labelA}
      </text>
      <text x={260} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        {labelB}
      </text>

      <text x={110} y={105} textAnchor="middle" fontSize={15} fontWeight={800} fill={isQ(onlyA) ? ROSE : DARK_PURPLE}>
        {onlyA}
      </text>
      <text x={180} y={105} textAnchor="middle" fontSize={15} fontWeight={800} fill={isQ(both) ? ROSE : SLATE}>
        {both}
      </text>
      <text x={250} y={105} textAnchor="middle" fontSize={15} fontWeight={800} fill={isQ(onlyB) ? ROSE : DARK_INDIGO}>
        {onlyB}
      </text>
      <text x={334} y={172} textAnchor="end" fontSize={15} fontWeight={800} fill={isQ(outside) ? ROSE : SLATE}>
        {outside}
      </text>
    </svg>
  );
}

/** 2. Satírozott tartomány azonosítása (művelet felismerése). */
export function QuizVennShaded({
  kind,
}: {
  kind: 'onlyB' | 'outside' | 'symdiff';
}) {
  const uid = useId();
  const maskNotA = `${uid}-na`;
  const maskOutUnion = `${uid}-ou`;
  const maskNotInter = `${uid}-ni`;
  const clipA = `${uid}-ca`;

  return (
    <svg
      viewBox="0 0 320 176"
      role="img"
      aria-label="Kéthalmazos Venn-diagram megjelölt (színezett) tartománnyal"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 320 }}
    >
      <defs>
        <clipPath id={clipA}>
          <circle cx={124} cy={92} r={52} />
        </clipPath>
        <mask id={maskNotA}>
          <rect x={12} y={12} width={296} height={152} fill="white" />
          <circle cx={124} cy={92} r={52} fill="black" />
        </mask>
        <mask id={maskOutUnion}>
          <rect x={12} y={12} width={296} height={152} fill="white" />
          <circle cx={124} cy={92} r={52} fill="black" />
          <circle cx={196} cy={92} r={52} fill="black" />
        </mask>
        <mask id={maskNotInter}>
          <rect x={12} y={12} width={296} height={152} fill="white" />
          <circle cx={196} cy={92} r={52} fill="black" clipPath={`url(#${clipA})`} />
        </mask>
      </defs>

      <rect x={12} y={12} width={296} height={152} rx={10} fill="#f8fafc" stroke={MUTED} strokeWidth={1.5} />

      {kind === 'onlyB' && (
        <circle cx={196} cy={92} r={52} fill={LILAC} mask={`url(#${maskNotA})`} />
      )}
      {kind === 'outside' && (
        <rect x={12} y={12} width={296} height={152} rx={10} fill={LILAC} mask={`url(#${maskOutUnion})`} />
      )}
      {kind === 'symdiff' && (
        <g mask={`url(#${maskNotInter})`}>
          <circle cx={124} cy={92} r={52} fill={LILAC} />
          <circle cx={196} cy={92} r={52} fill={LILAC} />
        </g>
      )}

      <circle cx={124} cy={92} r={52} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={196} cy={92} r={52} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <rect x={12} y={12} width={296} height={152} rx={10} fill="none" stroke={MUTED} strokeWidth={1.5} />

      <text x={24} y={30} fontSize={12} fontWeight={700} fill={MUTED}>
        U
      </text>
      <text x={98} y={96} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={222} y={96} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
    </svg>
  );
}

/** 3. Két intervallum számegyenesen: A = [-3; 4) és B = (1; 6]. */
export function QuizIntervalLine() {
  const xOf = (v: number) => 40 + ((v + 4) / 11) * 320;
  const ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <svg
      viewBox="0 0 400 124"
      role="img"
      aria-label="Számegyenes az A = [-3; 4) és B = (1; 6] intervallumokkal"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 400 }}
    >
      <rect x={6} y={6} width={388} height={112} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.3} />

      {/* Számegyenes */}
      <line x1={26} y1={86} x2={376} y2={86} stroke={SLATE} strokeWidth={1.6} />
      <path d="M 376 86 l -7 -4 l 0 8 z" fill={SLATE} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={xOf(t)} y1={81} x2={xOf(t)} y2={91} stroke={SLATE} strokeWidth={1.3} />
          <text x={xOf(t)} y={106} textAnchor="middle" fontSize={10.5} fill={SLATE}>
            {t < 0 ? `−${Math.abs(t)}` : t}
          </text>
        </g>
      ))}

      {/* A = [-3; 4) */}
      <line x1={xOf(-3)} y1={36} x2={xOf(4)} y2={36} stroke={PURPLE} strokeWidth={4} />
      <circle cx={xOf(-3)} cy={36} r={5} fill={PURPLE} />
      <circle cx={xOf(4)} cy={36} r={5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />
      <text x={xOf(-3) - 10} y={40} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>

      {/* B = (1; 6] */}
      <line x1={xOf(1)} y1={60} x2={xOf(6)} y2={60} stroke={INDIGO} strokeWidth={4} />
      <circle cx={xOf(1)} cy={60} r={5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={xOf(6)} cy={60} r={5} fill={INDIGO} />
      <text x={xOf(6) + 12} y={64} textAnchor="start" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
    </svg>
  );
}

/** 4. Háromhalmazos Venn-diagram ismeretlen tartománnyal (?). */
export function QuizVenn3Unknown({
  total = '50 fő',
  onlyA = '10',
  onlyB = '8',
  onlyC = '9',
  abOnly = '4',
  acOnly = '5',
  bcOnly = '3',
  abc = '2',
  outside = '?',
}: {
  total?: string;
  onlyA?: string;
  onlyB?: string;
  onlyC?: string;
  abOnly?: string;
  acOnly?: string;
  bcOnly?: string;
  abc?: string;
  outside?: string;
}) {
  const isQ = (s: string) => s === '?';
  return (
    <svg
      viewBox="0 0 380 250"
      role="img"
      aria-label={`Háromhalmazos Venn-diagram ismeretlen tartománnyal (${total})`}
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 380 }}
    >
      <rect x={10} y={10} width={360} height={230} rx={10} fill="#f8fafc" stroke={MUTED} strokeWidth={1.5} />
      <text x={22} y={29} fontSize={12} fontWeight={700} fill={MUTED}>
        U ({total})
      </text>

      <circle cx={152} cy={98} r={56} fill={LILAC} fillOpacity={0.5} stroke={PURPLE} strokeWidth={2} />
      <circle cx={228} cy={98} r={56} fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={2} />
      <circle cx={190} cy={160} r={56} fill={EMERALD_BG} fillOpacity={0.5} stroke={EMERALD} strokeWidth={2} />

      <text x={92} y={54} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={288} y={54} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
      <text x={190} y={232} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        C
      </text>

      <text x={126} y={90} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={isQ(onlyA) ? ROSE : DARK_PURPLE}>
        {onlyA}
      </text>
      <text x={254} y={90} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={isQ(onlyB) ? ROSE : DARK_INDIGO}>
        {onlyB}
      </text>
      <text x={190} y={188} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={isQ(onlyC) ? ROSE : DARK_EMERALD}>
        {onlyC}
      </text>

      <text x={190} y={84} textAnchor="middle" fontSize={13} fontWeight={700} fill={isQ(abOnly) ? ROSE : SLATE}>
        {abOnly}
      </text>
      <text x={152} y={140} textAnchor="middle" fontSize={13} fontWeight={700} fill={isQ(acOnly) ? ROSE : SLATE}>
        {acOnly}
      </text>
      <text x={228} y={140} textAnchor="middle" fontSize={13} fontWeight={700} fill={isQ(bcOnly) ? ROSE : SLATE}>
        {bcOnly}
      </text>

      <circle cx={190} cy={120} r={14} fill={isQ(abc) ? ROSE_BG : '#ffffff'} fillOpacity={0.9} stroke={isQ(abc) ? ROSE : SLATE} strokeWidth={1.4} />
      <text x={190} y={125} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={isQ(abc) ? ROSE : SLATE}>
        {abc}
      </text>

      <text x={352} y={224} textAnchor="end" fontSize={15} fontWeight={800} fill={isQ(outside) ? ROSE : SLATE}>
        {outside}
      </text>
    </svg>
  );
}
