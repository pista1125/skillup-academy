/** 4.1 Hatványozás – emelt szintű kvíz segédábrái (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';

/** 1. Permanencia-elv logikai lánca (hiányzó következtetéssel). */
export function PermanenceProofCard() {
  return (
    <svg viewBox="0 0 400 108" role="img" aria-label="Permanencia-elv sémája: az azonos alapú szorzás azonosságából következik az új definíció" style={{ maxWidth: 400 }}>
      <rect x={10} y={18} width={118} height={58} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={69} y={42} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Azonosság
      </text>
      <text x={69} y={62} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        aᵐ · aⁿ = aᵐ⁺ⁿ
      </text>

      <path d="M 134 47 L 160 47" stroke={PURPLE} strokeWidth={2} />
      <path d="M 160 47 L 152 42 L 152 52 Z" fill={PURPLE} />

      <rect x={164} y={18} width={112} height={58} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={220} y={42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Behelyettesítés
      </text>
      <text x={220} y={62} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        aⁿ · a⁻ⁿ = a⁰
      </text>

      <path d="M 282 47 L 308 47" stroke={ROSE} strokeWidth={2} />
      <path d="M 308 47 L 300 42 L 300 52 Z" fill={ROSE} />

      <rect x={312} y={18} width={78} height={58} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={351} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Feltétel?
      </text>
      <text x={351} y={63} textAnchor="middle" fontSize={16} fontWeight={700} fill={ROSE}>
        ?
      </text>

      <text x={200} y={96} textAnchor="middle" fontSize={11} fill={MUTED}>
        Melyik feltétel szükséges az utolsó osztási lépéshez?
      </text>
    </svg>
  );
}

/** 2. Nagy hatványok összehasonlítása (közös kitevő keresése). */
export function BigPowerCompare() {
  return (
    <svg viewBox="0 0 360 112" role="img" aria-label="2 a 300-adikon és 3 a 200-adikon összehasonlítása mérlegen" style={{ maxWidth: 360 }}>
      <rect x={16} y={18} width={116} height={56} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={74} y={53} textAnchor="middle" fontSize={20} fontWeight={700} fill={DARK_INDIGO}>
        2³⁰⁰
      </text>

      <circle cx={180} cy={46} r={20} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={180} y={53} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_ROSE}>
        ?
      </text>

      <rect x={228} y={18} width={116} height={56} rx={9} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={286} y={53} textAnchor="middle" fontSize={20} fontWeight={700} fill={DARK_PURPLE}>
        3²⁰⁰
      </text>

      <text x={180} y={96} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Tipp: keresd a kitevők legnagyobb közös osztóját!
      </text>
    </svg>
  );
}

/** 3. Irracionális kitevő közrefogása – alap 0 és 1 között. */
export function IrrationalBracketQuiz() {
  return (
    <svg viewBox="0 0 380 106" role="img" aria-label="0,5 hatványainak rendezése irracionális kitevővel" style={{ maxWidth: 380 }}>
      <rect x={14} y={14} width={352} height={78} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={190} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Kitevők sorrendje:   1,4  &lt;  √2  &lt;  1,5
      </text>
      <text x={190} y={68} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        0,5
        <tspan dy="-5" fontSize={10.5}>1,4</tspan>
        <tspan dy="5">   [ ? ]   0,5</tspan>
        <tspan dy="-5" fontSize={10.5}>√2</tspan>
        <tspan dy="5">   [ ? ]   0,5</tspan>
        <tspan dy="-5" fontSize={10.5}>1,5</tspan>
      </text>
    </svg>
  );
}

/** 4. Egymásba ágyazott gyökök kártyája. */
export function NestedRadicalTower() {
  return (
    <svg viewBox="0 0 340 104" role="img" aria-label="Egymásba ágyazott gyökök átírása egyetlen a alapú hatványra" style={{ maxWidth: 340 }}>
      <rect x={14} y={14} width={312} height={76} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      {/* Külső négyzetgyök */}
      <path d="M 38 56 L 45 56 L 51 70 L 60 32 L 204 32" fill="none" stroke={DARK_INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <text x={73} y={62} fontSize={20} fontWeight={700} fill={DARK_INDIGO}>
        a ·
      </text>
      {/* Középső köbgyök */}
      <text x={106} y={47} fontSize={11} fontWeight={700} fill={PURPLE}>
        3
      </text>
      <path d="M 102 56 L 108 56 L 113 68 L 120 40 L 198 40" fill="none" stroke={PURPLE} strokeWidth={1.7} strokeLinejoin="round" />
      <text x={131} y={62} fontSize={18} fontWeight={700} fill={DARK_PURPLE}>
        a ·
      </text>
      {/* Belső négyzetgyök */}
      <path d="M 156 57 L 161 57 L 165 66 L 171 46 L 194 46" fill="none" stroke={ROSE} strokeWidth={1.5} strokeLinejoin="round" />
      <text x={182} y={62} textAnchor="middle" fontSize={17} fontWeight={700} fill={DARK_ROSE}>
        a
      </text>

      <text x={226} y={60} textAnchor="middle" fontSize={18} fontWeight={700} fill={SLATE}>
        =
      </text>
      <rect x={246} y={30} width={64} height={44} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={270} y={62} textAnchor="middle" fontSize={21} fontWeight={700} fill={DARK_PURPLE}>
        a
      </text>
      <text x={288} y={47} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        ?
      </text>
    </svg>
  );
}
