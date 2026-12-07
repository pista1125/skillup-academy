import { useId } from 'react';

/** 1.1 Halmazműveletek – emelt szintű kvíz ábrái (a megoldást NEM árulják el). */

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

/** 1. Kéthalmazos Venn-diagram: minden satírozva, kivéve A ∩ B. */
export function EmeltVennNotInter() {
  const uid = useId();
  const clipA = `${uid}-a`;
  const maskNotInter = `${uid}-ni`;

  return (
    <svg
      viewBox="0 0 320 176"
      role="img"
      aria-label="Kéthalmazos Venn-diagram, ahol az A és B metszetén kívüli teljes terület színezett"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 320 }}
    >
      <defs>
        <clipPath id={clipA}>
          <circle cx={124} cy={92} r={52} />
        </clipPath>
        <mask id={maskNotInter}>
          <rect x={12} y={12} width={296} height={152} fill="white" />
          <circle cx={196} cy={92} r={52} fill="black" clipPath={`url(#${clipA})`} />
        </mask>
      </defs>

      <rect x={12} y={12} width={296} height={152} rx={10} fill="#f8fafc" stroke={MUTED} strokeWidth={1.5} />
      <rect x={12} y={12} width={296} height={152} rx={10} fill={LILAC} mask={`url(#${maskNotInter})`} />

      <circle cx={124} cy={92} r={52} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={196} cy={92} r={52} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <rect x={12} y={12} width={296} height={152} rx={10} fill="none" stroke={MUTED} strokeWidth={1.5} />

      <text x={24} y={30} fontSize={12} fontWeight={700} fill={MUTED}>
        U
      </text>
      <text x={96} y={96} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={224} y={96} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
    </svg>
  );
}

/** 2. Háromhalmazos Venn-diagram satírozott résszel: A \ (B ∪ C) vagy (A ∩ B) \ C. */
export function EmeltVenn3Shaded({ kind }: { kind: 'aMinusBC' | 'abMinusC' }) {
  const uid = useId();
  const clipA = `${uid}-ca`;
  const maskNotBC = `${uid}-nbc`;
  const maskNotC = `${uid}-nc`;

  return (
    <svg
      viewBox="0 0 340 236"
      role="img"
      aria-label="Háromhalmazos Venn-diagram megjelölt (színezett) tartománnyal"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 340 }}
    >
      <defs>
        <clipPath id={clipA}>
          <circle cx={136} cy={94} r={54} />
        </clipPath>
        <mask id={maskNotBC}>
          <rect x={10} y={10} width={320} height={216} fill="white" />
          <circle cx={204} cy={94} r={54} fill="black" />
          <circle cx={170} cy={154} r={54} fill="black" />
        </mask>
        <mask id={maskNotC}>
          <rect x={10} y={10} width={320} height={216} fill="white" />
          <circle cx={170} cy={154} r={54} fill="black" />
        </mask>
      </defs>

      <rect x={10} y={10} width={320} height={216} rx={10} fill="#f8fafc" stroke={MUTED} strokeWidth={1.5} />

      {kind === 'aMinusBC' && (
        <circle cx={136} cy={94} r={54} fill={LILAC} mask={`url(#${maskNotBC})`} />
      )}
      {kind === 'abMinusC' && (
        <g mask={`url(#${maskNotC})`}>
          <circle cx={204} cy={94} r={54} fill={LILAC} clipPath={`url(#${clipA})`} />
        </g>
      )}

      <circle cx={136} cy={94} r={54} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={204} cy={94} r={54} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={170} cy={154} r={54} fill="none" stroke={EMERALD} strokeWidth={2.2} />

      <text x={22} y={29} fontSize={12} fontWeight={700} fill={MUTED}>
        U
      </text>
      <text x={78} y={54} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={262} y={54} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
      <text x={170} y={220} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        C
      </text>
    </svg>
  );
}

/** 3. Paraméteres 3-halmazos Venn-diagram x-szel a középen. */
export function EmeltVenn3Param() {
  return (
    <svg
      viewBox="0 0 380 250"
      role="img"
      aria-label="Paraméteres háromhalmazos Venn-diagram, közepén ismeretlen x értékkel"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 380 }}
    >
      <rect x={10} y={10} width={360} height={230} rx={10} fill="#f8fafc" stroke={MUTED} strokeWidth={1.5} />
      <text x={22} y={29} fontSize={12} fontWeight={700} fill={MUTED}>
        U (60 fő)
      </text>

      <circle cx={152} cy={98} r={56} fill={LILAC} fillOpacity={0.45} stroke={PURPLE} strokeWidth={2} />
      <circle cx={228} cy={98} r={56} fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2} />
      <circle cx={190} cy={160} r={56} fill={EMERALD_BG} fillOpacity={0.45} stroke={EMERALD} strokeWidth={2} />

      <text x={82} y={52} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        A (30)
      </text>
      <text x={298} y={52} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B (26)
      </text>
      <text x={190} y={232} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        C (24)
      </text>

      <text x={190} y={84} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        10−x
      </text>
      <text x={150} y={140} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        8−x
      </text>
      <text x={230} y={140} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        7−x
      </text>

      <circle cx={190} cy={120} r={14} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={190} y={124} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
        x
      </text>

      <text x={354} y={224} textAnchor="end" fontSize={13.5} fontWeight={800} fill={ROSE}>
        kívül: ?
      </text>
    </svg>
  );
}

/** 4. Szélsőérték sávdiagram: U = 60, A = 42, B = 35, minimális átfedés = ? */
export function EmeltExtremumBar() {
  return (
    <svg
      viewBox="0 0 420 132"
      role="img"
      aria-label="Sávdiagram: a 60 elemű alaphalmazban A 42 elemű, B 35 elemű, a minimális átfedés ismeretlen"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth: 420 }}
    >
      <rect x={8} y={8} width={404} height={116} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.3} />

      {/* Alaphalmaz sáv */}
      <text x={24} y={28} fontSize={11.5} fontWeight={700} fill={MUTED}>
        Alaphalmaz: |U| = 60
      </text>
      <rect x={24} y={36} width={372} height={14} rx={4} fill="#e2e8f0" />

      {/* A = 42 (balról: 42/60 * 372 = 260.4) */}
      <rect x={24} y={58} width={260} height={22} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={154} y={73} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        |A| = 42
      </text>

      {/* B = 35 (jobbról: 35/60 * 372 = 217) */}
      <rect x={179} y={88} width={217} height={22} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={288} y={103} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        |B| = 35
      </text>

      {/* Átfedés jelölése (179..284) */}
      <rect x={179} y={58} width={105} height={52} rx={4} fill={ROSE_BG} fillOpacity={0.45} stroke={ROSE} strokeDasharray="4 3" strokeWidth={1.6} />
      <text x={231} y={88} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        min = ?
      </text>
    </svg>
  );
}
