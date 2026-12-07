import { useId } from 'react';

/** 1.1 Halmazok, halmazműveletek, Venn-diagram – altéma-specifikus SVG ábrák. */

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
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';

// ─────────────────────────────────────────────────────────────
// 1. Négy alapművelet (unió, metszet, különbség, komplementer)
// ─────────────────────────────────────────────────────────────

export function VennFourOps({ maxWidth = 520 }: { maxWidth?: number }) {
  const uid = useId();
  const clipA = `${uid}-a`;
  const maskNotB = `${uid}-notb`;
  const maskNotA = `${uid}-nota`;

  const panels: {
    title: string;
    subtitle: string;
    x: number;
    y: number;
    kind: 'union' | 'inter' | 'diff' | 'comp';
  }[] = [
    { title: 'A ∪ B  (unió)', subtitle: 'legalább az egyikben', x: 10, y: 10, kind: 'union' },
    { title: 'A ∩ B  (metszet)', subtitle: 'mindkettőben közös', x: 266, y: 10, kind: 'inter' },
    { title: 'A \\ B  (különbség)', subtitle: 'A-ban igen, B-ben nem', x: 10, y: 168, kind: 'diff' },
    { title: 'Ā  (komplementer)', subtitle: 'U-ban igen, A-ban nem', x: 266, y: 168, kind: 'comp' },
  ];

  return (
    <svg
      viewBox="0 0 520 326"
      role="img"
      aria-label="A négy alapvető halmazművelet Venn-diagramon: unió, metszet, különbség és komplementer"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipA}>
          <circle cx={96} cy={84} r={38} />
        </clipPath>
        <mask id={maskNotB}>
          <rect x={14} y={32} width={216} height={106} fill="white" />
          <circle cx={148} cy={84} r={38} fill="black" />
        </mask>
        <mask id={maskNotA}>
          <rect x={14} y={32} width={216} height={106} fill="white" />
          <circle cx={122} cy={84} r={38} fill="black" />
        </mask>
      </defs>

      {panels.map((p) => (
        <g key={p.kind} transform={`translate(${p.x}, ${p.y})`}>
          <rect x={0} y={0} width={244} height={148} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
          <text x={122} y={19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
            {p.title}
          </text>

          {/* Alaphalmaz keret */}
          <rect x={14} y={32} width={216} height={106} rx={7} fill="#f8fafc" stroke={MUTED} strokeWidth={1.2} />
          <text x={222} y={46} textAnchor="end" fontSize={11} fontWeight={700} fill={MUTED}>
            U
          </text>

          {p.kind === 'union' && (
            <>
              <circle cx={96} cy={84} r={38} fill={LILAC} />
              <circle cx={148} cy={84} r={38} fill={LILAC} />
              <circle cx={96} cy={84} r={38} fill="none" stroke={PURPLE} strokeWidth={2} />
              <circle cx={148} cy={84} r={38} fill="none" stroke={INDIGO} strokeWidth={2} />
            </>
          )}

          {p.kind === 'inter' && (
            <>
              <circle cx={96} cy={84} r={38} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
              <circle cx={148} cy={84} r={38} fill="#ffffff" stroke={INDIGO} strokeWidth={2} />
              <circle cx={148} cy={84} r={38} fill={LILAC} clipPath={`url(#${clipA})`} />
              <circle cx={96} cy={84} r={38} fill="none" stroke={PURPLE} strokeWidth={2} />
              <circle cx={148} cy={84} r={38} fill="none" stroke={INDIGO} strokeWidth={2} />
            </>
          )}

          {p.kind === 'diff' && (
            <>
              <circle cx={96} cy={84} r={38} fill={LILAC} mask={`url(#${maskNotB})`} />
              <circle cx={148} cy={84} r={38} fill="#ffffff" fillOpacity={0.85} />
              <circle cx={96} cy={84} r={38} fill="none" stroke={PURPLE} strokeWidth={2} />
              <circle cx={148} cy={84} r={38} fill="none" stroke={INDIGO} strokeWidth={2} />
            </>
          )}

          {p.kind === 'comp' && (
            <>
              <rect x={14} y={32} width={216} height={106} rx={7} fill={LILAC} mask={`url(#${maskNotA})`} />
              <circle cx={122} cy={84} r={38} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
              <rect x={14} y={32} width={216} height={106} rx={7} fill="none" stroke={MUTED} strokeWidth={1.2} />
            </>
          )}

          {p.kind !== 'comp' ? (
            <>
              <text x={74} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
                A
              </text>
              <text x={170} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
                B
              </text>
            </>
          ) : (
            <text x={122} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
              A
            </text>
          )}

          <text x={122} y={133} textAnchor="middle" fontSize={10.5} fill={SLATE}>
            {p.subtitle}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Különbség nem kommutatív: A \ B vs B \ A
// ─────────────────────────────────────────────────────────────

export function VennDiffComparison({ maxWidth = 480 }: { maxWidth?: number }) {
  const uid = useId();
  const maskNotB = `${uid}-nb`;
  const maskNotA = `${uid}-na`;

  return (
    <svg
      viewBox="0 0 480 156"
      role="img"
      aria-label="Az A mínusz B és a B mínusz A halmazkülönbségek összehasonlítása"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      <defs>
        <mask id={maskNotB}>
          <rect x={0} y={0} width={220} height={140} fill="white" />
          <circle cx={136} cy={78} r={40} fill="black" />
        </mask>
        <mask id={maskNotA}>
          <rect x={0} y={0} width={220} height={140} fill="white" />
          <circle cx={84} cy={78} r={40} fill="black" />
        </mask>
      </defs>

      {/* Bal: A \ B */}
      <g transform="translate(8, 8)">
        <rect x={0} y={0} width={212} height={140} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={106} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          A \ B (csak A-ban)
        </text>
        <circle cx={84} cy={78} r={40} fill={LILAC} mask={`url(#${maskNotB})`} />
        <circle cx={84} cy={78} r={40} fill="none" stroke={PURPLE} strokeWidth={2.2} />
        <circle cx={136} cy={78} r={40} fill="none" stroke={INDIGO} strokeWidth={2.2} />
        <text x={62} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          A
        </text>
        <text x={158} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          B
        </text>
      </g>

      {/* Középen: ≠ */}
      <text x={240} y={86} textAnchor="middle" fontSize={22} fontWeight={800} fill={ROSE}>
        ≠
      </text>

      {/* Jobb: B \ A */}
      <g transform="translate(260, 8)">
        <rect x={0} y={0} width={212} height={140} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={106} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          B \ A (csak B-ben)
        </text>
        <circle cx={136} cy={78} r={40} fill={INDIGO_BG} mask={`url(#${maskNotA})`} />
        <circle cx={84} cy={78} r={40} fill="none" stroke={PURPLE} strokeWidth={2.2} />
        <circle cx={136} cy={78} r={40} fill="none" stroke={INDIGO} strokeWidth={2.2} />
        <text x={62} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          A
        </text>
        <text x={158} y={82} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          B
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Speciális helyzetek: részhalmaz és diszjunkt halmazok
// ─────────────────────────────────────────────────────────────

export function SubsetAndDisjointDiagram({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 164"
      role="img"
      aria-label="Részhalmaz (B része A-nak) és diszjunkt halmazok (közös elemük nincs) Venn-diagramon"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      {/* Bal: Részhalmaz */}
      <g transform="translate(8, 8)">
        <rect x={0} y={0} width={224} height={148} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={112} y={21} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
          Részhalmaz: B ⊆ A
        </text>
        <circle cx={112} cy={82} r={46} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
        <circle cx={102} cy={88} r={24} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
        <text x={138} y={62} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          A
        </text>
        <text x={102} y={92} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          B
        </text>
        <text x={112} y={140} textAnchor="middle" fontSize={10.5} fill={SLATE}>
          A ∪ B = A,   A ∩ B = B,   B \ A = ∅
        </text>
      </g>

      {/* Jobb: Diszjunkt */}
      <g transform="translate(248, 8)">
        <rect x={0} y={0} width={224} height={148} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
        <text x={112} y={21} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
          Diszjunkt: A ∩ B = ∅
        </text>
        <circle cx={66} cy={82} r={34} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
        <circle cx={158} cy={82} r={34} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
        <text x={66} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          A
        </text>
        <text x={158} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          B
        </text>
        <text x={112} y={140} textAnchor="middle" fontSize={10.5} fill={SLATE}>
          |A ∪ B| = |A| + |B|,   A \ B = A
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Konfigurálható 2 halmazos Venn-diagram (4 diszjunkt tartomány)
// ─────────────────────────────────────────────────────────────

export function VennTwoFilled({
  labelA = 'A',
  labelB = 'B',
  labelU = 'U',
  onlyA = 'A \\ B',
  both = 'A ∩ B',
  onlyB = 'B \\ A',
  outside = 'kívül',
  totalLabel,
  highlightBoth = false,
  maxWidth = 400,
}: {
  labelA?: string;
  labelB?: string;
  labelU?: string;
  onlyA?: string;
  both?: string;
  onlyB?: string;
  outside?: string;
  totalLabel?: string;
  highlightBoth?: boolean;
  maxWidth?: number;
}) {
  const uid = useId();
  const clipA = `${uid}-a`;

  return (
    <svg
      viewBox="0 0 380 214"
      role="img"
      aria-label={`Kéthalmazos Venn-diagram: ${labelA} és ${labelB}, a négy tartomány értékei: ${onlyA}, ${both}, ${onlyB}, kívül ${outside}`}
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipA}>
          <circle cx={142} cy={104} r={66} />
        </clipPath>
      </defs>

      <rect x={12} y={12} width={356} height={190} rx={12} fill="#f8fafc" stroke={MUTED} strokeWidth={1.6} />
      <text x={26} y={32} fontSize={12.5} fontWeight={700} fill={MUTED}>
        {labelU}
        {totalLabel ? ` (${totalLabel})` : ''}
      </text>

      <circle cx={142} cy={104} r={66} fill={LILAC} fillOpacity={0.65} />
      <circle cx={238} cy={104} r={66} fill={INDIGO_BG} fillOpacity={0.65} />
      <circle
        cx={238}
        cy={104}
        r={66}
        fill={highlightBoth ? ROSE_BG : '#ddd6fe'}
        fillOpacity={0.9}
        clipPath={`url(#${clipA})`}
      />

      <circle cx={142} cy={104} r={66} fill="none" stroke={PURPLE} strokeWidth={2.4} />
      <circle cx={238} cy={104} r={66} fill="none" stroke={INDIGO} strokeWidth={2.4} />

      {/* Halmaznevek */}
      <text x={102} y={34} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        {labelA}
      </text>
      <text x={278} y={34} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        {labelB}
      </text>

      {/* 4 tartomány értékei */}
      <text x={114} y={109} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        {onlyA}
      </text>
      <text x={190} y={109} textAnchor="middle" fontSize={15} fontWeight={800} fill={highlightBoth ? ROSE : DARK_PURPLE}>
        {both}
      </text>
      <text x={266} y={109} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_INDIGO}>
        {onlyB}
      </text>
      <text x={346} y={188} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
        {outside}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Konfigurálható 3 halmazos Venn-diagram (8 diszjunkt tartomány)
// ─────────────────────────────────────────────────────────────

export function VennThreeRegions({
  labelA = 'A',
  labelB = 'B',
  labelC = 'C',
  labelU = 'U',
  onlyA = '③',
  onlyB = '③',
  onlyC = '③',
  abOnly = '②',
  acOnly = '②',
  bcOnly = '②',
  abc = '①',
  outside = '④',
  subtitle,
  maxWidth = 420,
}: {
  labelA?: string;
  labelB?: string;
  labelC?: string;
  labelU?: string;
  onlyA?: string;
  onlyB?: string;
  onlyC?: string;
  abOnly?: string;
  acOnly?: string;
  bcOnly?: string;
  abc?: string;
  outside?: string;
  subtitle?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 420 286"
      role="img"
      aria-label={`Háromhalmazos Venn-diagram: ${labelA}, ${labelB} és ${labelC}, a nyolc tartomány értékei megjelölve`}
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      <rect x={10} y={10} width={400} height={266} rx={12} fill="#f8fafc" stroke={MUTED} strokeWidth={1.6} />
      <text x={24} y={32} fontSize={12.5} fontWeight={700} fill={MUTED}>
        {labelU}
      </text>

      {/* 3 kör */}
      <circle cx={166} cy={112} r={66} fill={LILAC} fillOpacity={0.5} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={254} cy={112} r={66} fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={210} cy={184} r={66} fill={EMERALD_BG} fillOpacity={0.5} stroke={EMERALD} strokeWidth={2.2} />

      {/* Halmaznevek */}
      <text x={96} y={56} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        {labelA}
      </text>
      <text x={324} y={56} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        {labelB}
      </text>
      <text x={210} y={266} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_EMERALD}>
        {labelC}
      </text>

      {/* 7 belső tartomány */}
      <text x={136} y={100} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        {onlyA}
      </text>
      <text x={284} y={100} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        {onlyB}
      </text>
      <text x={210} y={214} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_EMERALD}>
        {onlyC}
      </text>

      <text x={210} y={96} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {abOnly}
      </text>
      <text x={166} y={160} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {acOnly}
      </text>
      <text x={254} y={160} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        {bcOnly}
      </text>

      {/* Közös 3-as metszet kiemelve */}
      <circle cx={210} cy={136} r={16} fill="#ffffff" fillOpacity={0.85} stroke={ROSE} strokeWidth={1.6} />
      <text x={210} y={141} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
        {abc}
      </text>

      {/* Kívül */}
      <text x={388} y={256} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>
        {outside}
      </text>

      {subtitle && (
        <text x={24} y={258} fontSize={10.5} fill={MUTED}>
          {subtitle}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Kéthalmazos szita-elv szemléltetése (dupla számlálás)
// ─────────────────────────────────────────────────────────────

export function SieveTwoDiagram({ maxWidth = 460 }: { maxWidth?: number }) {
  const uid = useId();
  const clipA = `${uid}-a`;

  return (
    <svg
      viewBox="0 0 460 176"
      role="img"
      aria-label="A kéthalmazos logikai szita elve: az A és B összeadásakor a metszetet kétszer számoltuk, ezért egyszer le kell vonni"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipA}>
          <circle cx={182} cy={88} r={54} />
        </clipPath>
      </defs>

      <rect x={8} y={8} width={444} height={160} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      <circle cx={182} cy={88} r={54} fill={LILAC} fillOpacity={0.75} />
      <circle cx={278} cy={88} r={54} fill={INDIGO_BG} fillOpacity={0.75} />
      <circle cx={278} cy={88} r={54} fill={ROSE_BG} clipPath={`url(#${clipA})`} />

      <circle cx={182} cy={88} r={54} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={278} cy={88} r={54} fill="none" stroke={INDIGO} strokeWidth={2.2} />

      <text x={156} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        1×
      </text>
      <text x={156} y={100} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        csak A
      </text>

      <text x={230} y={84} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
        2× !
      </text>
      <text x={230} y={100} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
        A ∩ B
      </text>

      <text x={304} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        1×
      </text>
      <text x={304} y={100} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        csak B
      </text>

      <text x={110} y={40} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={350} y={40} textAnchor="start" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>

      <text x={230} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        |A ∪ B| = |A| + |B| − |A ∩ B|   (mert a metszetet 2× számoltuk)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Háromhalmazos szita-elv: miért +|A ∩ B ∩ C|?
// ─────────────────────────────────────────────────────────────

export function SieveThreeDiagram({ maxWidth = 460 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 460 226"
      role="img"
      aria-label="A háromhalmazos logikai szita elve: a hármas metszetet háromszor hozzáadtuk, háromszor levontuk, ezért egyszer vissza kell adni"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={444} height={210} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />

      {/* Bal oldalon a 3 kör */}
      <g transform="translate(8, 2)">
        <circle cx={112} cy={84} r={50} fill={LILAC} fillOpacity={0.5} stroke={PURPLE} strokeWidth={2} />
        <circle cx={174} cy={84} r={50} fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={2} />
        <circle cx={143} cy={138} r={50} fill={EMERALD_BG} fillOpacity={0.5} stroke={EMERALD} strokeWidth={2} />

        <text x={68} y={42} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
          A
        </text>
        <text x={212} y={42} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
          B
        </text>
        <text x={143} y={204} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
          C
        </text>

        {/* Hármas metszet kiemelve */}
        <circle cx={143} cy={102} r={14} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
        <text x={143} y={106} textAnchor="middle" fontSize={11} fontWeight={800} fill={ROSE}>
          +1
        </text>
      </g>

      {/* Jobb oldalon: számlálás a hármas metszetben */}
      <g transform="translate(248, 28)">
        <text x={0} y={14} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
          Hányszor számoljuk A ∩ B ∩ C-t?
        </text>

        <rect x={0} y={26} width={190} height={34} rx={7} fill="#ffffff" stroke={GRID} />
        <text x={10} y={41} fontSize={11} fontWeight={700} fill={PURPLE}>
          1. +|A| + |B| + |C|
        </text>
        <text x={10} y={54} fontSize={10.5} fill={SLATE}>
          → a közepe +3-szor benne van
        </text>

        <rect x={0} y={68} width={190} height={34} rx={7} fill="#ffffff" stroke={GRID} />
        <text x={10} y={83} fontSize={11} fontWeight={700} fill={INDIGO}>
          2. −|A∩B| − |A∩C| − |B∩C|
        </text>
        <text x={10} y={96} fontSize={10.5} fill={SLATE}>
          → a közepe 3 − 3 = 0-szor maradt!
        </text>

        <rect x={0} y={110} width={190} height={38} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
        <text x={10} y={126} fontSize={11} fontWeight={800} fill={ROSE}>
          3. +|A ∩ B ∩ C|
        </text>
        <text x={10} y={140} fontSize={10.5} fontWeight={600} fill={SLATE}>
          → visszaadjuk: 0 + 1 = 1× ✓
        </text>
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. De Morgan-azonosság szemléltetése (emelt)
// ─────────────────────────────────────────────────────────────

export function DeMorganDiagram({
  variant = 'union',
  maxWidth = 500,
}: {
  variant?: 'union' | 'intersection';
  maxWidth?: number;
}) {
  const uid = useId();
  const maskOutUnion = `${uid}-ou`;
  const maskOutInter = `${uid}-oi`;
  const clipA = `${uid}-ca`;

  const leftTitle = variant === 'union' ? 'Bal oldal:  (A ∪ B) komplementere' : 'Bal oldal:  (A ∩ B) komplementere';
  const rightTitle = variant === 'union' ? 'Jobb oldal:  Ā ∩ B̄' : 'Jobb oldal:  Ā ∪ B̄';

  return (
    <svg
      viewBox="0 0 500 176"
      role="img"
      aria-label={`De Morgan-azonosság szemléltetése Venn-diagramon: ${leftTitle} egyenlő ${rightTitle}`}
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipA}>
          <circle cx={88} cy={92} r={36} />
        </clipPath>
        <mask id={maskOutUnion}>
          <rect x={16} y={36} width={192} height={112} fill="white" />
          <circle cx={88} cy={92} r={36} fill="black" />
          <circle cx={136} cy={92} r={36} fill="black" />
        </mask>
        <mask id={maskOutInter}>
          <rect x={16} y={36} width={192} height={112} fill="white" />
          <circle cx={136} cy={92} r={36} fill="black" clipPath={`url(#${clipA})`} />
        </mask>
      </defs>

      {[0, 1].map((idx) => (
        <g key={idx} transform={`translate(${idx === 0 ? 8 : 268}, 8)`}>
          <rect x={0} y={0} width={224} height={160} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
          <text x={112} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={idx === 0 ? DARK_PURPLE : DARK_INDIGO}>
            {idx === 0 ? leftTitle : rightTitle}
          </text>

          <rect x={16} y={36} width={192} height={112} rx={7} fill="#f8fafc" stroke={MUTED} strokeWidth={1.2} />
          {variant === 'union' ? (
            <rect
              x={16}
              y={36}
              width={192}
              height={112}
              rx={7}
              fill={idx === 0 ? LILAC : INDIGO_BG}
              mask={`url(#${maskOutUnion})`}
            />
          ) : (
            <rect
              x={16}
              y={36}
              width={192}
              height={112}
              rx={7}
              fill={idx === 0 ? LILAC : INDIGO_BG}
              mask={`url(#${maskOutInter})`}
            />
          )}

          <circle cx={88} cy={92} r={36} fill="none" stroke={PURPLE} strokeWidth={2} />
          <circle cx={136} cy={92} r={36} fill="none" stroke={INDIGO} strokeWidth={2} />
          <rect x={16} y={36} width={192} height={112} rx={7} fill="none" stroke={MUTED} strokeWidth={1.2} />

          <text x={72} y={96} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
            A
          </text>
          <text x={152} y={96} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
            B
          </text>
          <text x={200} y={50} textAnchor="end" fontSize={10.5} fontWeight={700} fill={MUTED}>
            U
          </text>
        </g>
      ))}

      <text x={250} y={96} textAnchor="middle" fontSize={22} fontWeight={800} fill={EMERALD}>
        =
      </text>
    </svg>
  );
}
