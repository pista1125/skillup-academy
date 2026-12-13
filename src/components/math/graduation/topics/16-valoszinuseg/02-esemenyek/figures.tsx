/** 16.2 Események, komplementer, függetlenség – egyedi SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const LIGHT_GRAY = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** 1. Komplementer (ellentett) esemény és a „legalább egy” elve Venn-diagramon. */
export function ComplementVennFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 220"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Komplementer esemény Venn-diagramja: az A esemény és ellentettje együtt kiadja a teljes eseményteret"
    >
      <rect x={8} y={8} width={464} height={204} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      {/* Bal oldali Venn-doboz: Omega és A / Ā */}
      <rect x={24} y={28} width={220} height={154} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={36} y={48} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Ω (teljes eseménytér)
      </text>

      {/* A kör */}
      <circle cx={114} cy={112} r={52} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
      <text x={114} y={104} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={114} y={124} textAnchor="middle" fontSize={12} fontWeight={600} fill={PURPLE}>
        P(A) = 0,35
      </text>

      {/* Komplementer felirat */}
      <text x={204} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_INDIGO}>
        Ā
      </text>
      <text x={204} y={114} textAnchor="middle" fontSize={11} fontWeight={600} fill={INDIGO}>
        P(Ā) = 0,65
      </text>
      <text x={204} y={132} textAnchor="middle" fontSize={10} fill={MUTED}>
        nem A
      </text>

      {/* Jobb oldali magyarázó kártyák */}
      <rect x={262} y={28} width={194} height={68} rx={9} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.4} />
      <text x={274} y={48} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Komplementer szabály
      </text>
      <text x={274} y={68} fontSize={12} fontWeight={600} fill={SLATE}>
        P(A) + P(Ā) = 1
      </text>
      <text x={274} y={85} fontSize={11.5} fontWeight={600} fill={EMERALD}>
        P(A) = 1 − P(Ā)
      </text>

      <rect x={262} y={110} width={194} height={72} rx={9} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={274} y={130} fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        „Legalább egy” trükk
      </text>
      <text x={274} y={149} fontSize={11} fill={SLATE}>
        A = „legalább egy hatos”
      </text>
      <text x={274} y={167} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        Ā = „egy hatos sem”
      </text>

      <text x={240} y={202} textAnchor="middle" fontSize={11} fill={MUTED}>
        A és Ā egymást kizáró események, uniójuk a biztos Ω esemény: A ∩ Ā = ∅, A ∪ Ā = Ω.
      </text>
    </svg>
  );
}

/** 2. Egymást kizáró (diszjunkt) vs. átfedő események összehasonlítása. */
export function DisjointVsOverlapFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 225"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Egymást kizáró és átfedő események összehasonlítása két Venn-diagramon"
    >
      <rect x={8} y={8} width={464} height={209} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      {/* Bal panel: Egymást kizáró */}
      <rect x={20} y={26} width={212} height={148} rx={10} fill="#ffffff" stroke={EMERALD} strokeWidth={1.6} />
      <text x={126} y={46} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Egymást kizáró (A ∩ B = ∅)
      </text>
      <circle cx={78} cy={108} r={40} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={78} y={106} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={78} y={122} textAnchor="middle" fontSize={10.5} fill={PURPLE}>
        pl. páros
      </text>

      <circle cx={174} cy={108} r={40} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={174} y={106} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_EMERALD}>
        B
      </text>
      <text x={174} y={122} textAnchor="middle" fontSize={10.5} fill={EMERALD}>
        pl. páratlan
      </text>

      <text x={126} y={193} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        P(A ∪ B) = P(A) + P(B)
      </text>
      <text x={126} y={208} textAnchor="middle" fontSize={10} fill={MUTED}>
        Nincs közös rész, egyszerűen összeadható
      </text>

      {/* Jobb panel: Átfedő */}
      <rect x={248} y={26} width={212} height={148} rx={10} fill="#ffffff" stroke={ROSE} strokeWidth={1.6} />
      <text x={354} y={46} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Átfedő események (A ∩ B ≠ ∅)
      </text>
      <circle cx={324} cy={108} r={42} fill={INDIGO_BG} fillOpacity={0.75} stroke={INDIGO} strokeWidth={2} />
      <circle cx={384} cy={108} r={42} fill={ROSE_BG} fillOpacity={0.75} stroke={ROSE} strokeWidth={2} />

      <text x={303} y={112} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <text x={405} y={112} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_ROSE}>
        B
      </text>
      <text x={354} y={107} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        A ∩ B
      </text>
      <text x={354} y={121} textAnchor="middle" fontSize={9.5} fill={SLATE}>
        kétszer!
      </text>

      <text x={354} y={193} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
      </text>
      <text x={354} y={208} textAnchor="middle" fontSize={10} fill={MUTED}>
        A közös metszetet egyszer le kell vonni!
      </text>
    </svg>
  );
}

/** 3. Független események fa-diagramja (két céllövés: P(A) = 0,8, P(B) = 0,6). */
export function IndependentTreeFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 248"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Független események fa-diagramja két független lövéssel és ágvalószínűségekkel"
    >
      <rect x={8} y={8} width={464} height={232} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      <text x={240} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Két független lövés: P(A) = 0,8 és P(B) = 0,6
      </text>

      {/* Gyökér */}
      <circle cx={42} cy={128} r={7} fill={PURPLE} />

      {/* 1. szint ágak */}
      <line x1={49} y1={124} x2={155} y2={74} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={49} y1={132} x2={155} y2={182} stroke={ROSE} strokeWidth={2.2} />

      <text x={95} y={89} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        0,8
      </text>
      <text x={95} y={175} fontSize={11.5} fontWeight={700} fill={ROSE}>
        0,2
      </text>

      {/* 1. szint csomópontok */}
      <rect x={155} y={58} width={44} height={30} rx={7} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
      <text x={177} y={77} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        A
      </text>

      <rect x={155} y={166} width={44} height={30} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={177} y={185} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        Ā
      </text>

      {/* 2. szint ágak */}
      <line x1={199} y1={68} x2={300} y2={52} stroke={EMERALD} strokeWidth={2} />
      <line x1={199} y1={78} x2={300} y2={100} stroke={ROSE} strokeWidth={2} />
      <line x1={199} y1={176} x2={300} y2={154} stroke={EMERALD} strokeWidth={2} />
      <line x1={199} y1={186} x2={300} y2={204} stroke={ROSE} strokeWidth={2} />

      <text x={246} y={54} fontSize={11} fontWeight={700} fill={EMERALD}>
        0,6
      </text>
      <text x={246} y={102} fontSize={11} fontWeight={700} fill={ROSE}>
        0,4
      </text>
      <text x={246} y={158} fontSize={11} fontWeight={700} fill={EMERALD}>
        0,6
      </text>
      <text x={246} y={208} fontSize={11} fontWeight={700} fill={ROSE}>
        0,4
      </text>

      {/* Levelek + szorzatok */}
      {[
        { y: 52, label: 'B', res: '0,8 · 0,6 = 0,48', bg: EMERALD_BG, stroke: EMERALD, tc: DARK_EMERALD },
        { y: 100, label: 'B̄', res: '0,8 · 0,4 = 0,32', bg: INDIGO_BG, stroke: INDIGO, tc: DARK_INDIGO },
        { y: 154, label: 'B', res: '0,2 · 0,6 = 0,12', bg: INDIGO_BG, stroke: INDIGO, tc: DARK_INDIGO },
        { y: 204, label: 'B̄', res: '0,2 · 0,4 = 0,08', bg: ROSE_BG, stroke: ROSE, tc: DARK_ROSE },
      ].map((row) => (
        <g key={row.y}>
          <rect x={300} y={row.y - 14} width={34} height={28} rx={6} fill={row.bg} stroke={row.stroke} strokeWidth={1.5} />
          <text x={317} y={row.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={row.tc}>
            {row.label}
          </text>
          <text x={346} y={row.y + 4} fontSize={11.5} fontWeight={600} fill={SLATE}>
            {row.res}
          </text>
        </g>
      ))}

      <text x={240} y={232} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Ágak mentén szorzunk, kedvező ágakat összeadunk (ellenőrzés: 0,48 + 0,32 + 0,12 + 0,08 = 1).
      </text>
    </svg>
  );
}

/** 4. Sorba és párhuzamosan kapcsolt független elemek megbízhatósága. */
export function SeriesParallelSystemFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 236"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Sorba és párhuzamosan kapcsolt független alkatrészek megbízhatósági sémája"
    >
      <rect x={8} y={8} width={464} height={220} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      {/* Felső sáv: Soros kapcsolás */}
      <rect x={20} y={22} width={440} height={84} rx={10} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
      <text x={34} y={42} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        1. Soros kapcsolás (mindkettőnek működnie kell: A ∩ B)
      </text>

      <line x1={40} y1={72} x2={92} y2={72} stroke={SLATE} strokeWidth={2.2} />
      <circle cx={40} cy={72} r={4} fill={SLATE} />
      <rect x={92} y={56} width={76} height={32} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={130} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        A (p₁)
      </text>
      <line x1={168} y1={72} x2={208} y2={72} stroke={SLATE} strokeWidth={2.2} />
      <rect x={208} y={56} width={76} height={32} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={246} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B (p₂)
      </text>
      <line x1={284} y1={72} x2={326} y2={72} stroke={SLATE} strokeWidth={2.2} />
      <circle cx={326} cy={72} r={4} fill={SLATE} />

      <text x={392} y={68} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        P(működik)
      </text>
      <text x={392} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        = p₁ · p₂
      </text>

      {/* Alsó sáv: Párhuzamos kapcsolás */}
      <rect x={20} y={118} width={440} height={98} rx={10} fill="#ffffff" stroke={EMERALD} strokeWidth={1.5} />
      <text x={34} y={138} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        2. Párhuzamos kapcsolás (legalább egy működik: A ∪ B)
      </text>

      <circle cx={40} cy={176} r={4} fill={SLATE} />
      <line x1={40} y1={176} x2={82} y2={176} stroke={SLATE} strokeWidth={2.2} />
      <line x1={82} y1={156} x2={82} y2={196} stroke={SLATE} strokeWidth={2.2} />
      <line x1={82} y1={156} x2={126} y2={156} stroke={SLATE} strokeWidth={2} />
      <line x1={82} y1={196} x2={126} y2={196} stroke={SLATE} strokeWidth={2} />

      <rect x={126} y={143} width={78} height={26} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.8} />
      <text x={165} y={160} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        A (p₁)
      </text>

      <rect x={126} y={183} width={78} height={26} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.8} />
      <text x={165} y={200} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        B (p₂)
      </text>

      <line x1={204} y1={156} x2={248} y2={156} stroke={SLATE} strokeWidth={2} />
      <line x1={204} y1={196} x2={248} y2={196} stroke={SLATE} strokeWidth={2} />
      <line x1={248} y1={156} x2={248} y2={196} stroke={SLATE} strokeWidth={2.2} />
      <line x1={248} y1={176} x2={290} y2={176} stroke={SLATE} strokeWidth={2.2} />
      <circle cx={290} cy={176} r={4} fill={SLATE} />

      <text x={380} y={169} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        P(működik)
      </text>
      <text x={380} y={187} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        = 1 − (1 − p₁)(1 − p₂)
      </text>
    </svg>
  );
}

/** 5. Általános összeadási tétel Venn-diagramja konkrét valószínűségekkel. */
export function AdditionRuleVennFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 232"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Általános összeadási tétel Venn-diagramja: P(A)=0,5, P(B)=0,4 és P(A metszet B)=0,15"
    >
      <rect x={8} y={8} width={464} height={216} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      <rect x={24} y={24} width={280} height={172} rx={10} fill="#ffffff" stroke={SLATE} strokeWidth={1.5} />
      <text x={36} y={44} fontSize={12} fontWeight={700} fill={SLATE}>
        Ω (P(Ω) = 1)
      </text>

      {/* A és B kör */}
      <circle cx={128} cy={112} r={56} fill={INDIGO_BG} fillOpacity={0.75} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={200} cy={112} r={56} fill={AMBER_BG} fillOpacity={0.75} stroke={AMBER} strokeWidth={2.2} />

      {/* Részek értékei */}
      <text x={98} y={98} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        A \ B
      </text>
      <text x={98} y={118} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INDIGO}>
        0,35
      </text>

      <text x={164} y={98} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        A ∩ B
      </text>
      <text x={164} y={118} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PURPLE}>
        0,15
      </text>

      <text x={230} y={98} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        B \ A
      </text>
      <text x={230} y={118} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={AMBER}>
        0,25
      </text>

      <text x={264} y={184} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        kívül: 0,25
      </text>

      {/* Jobb oldali számítás */}
      <rect x={318} y={24} width={142} height={172} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={389} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Összeadási tétel
      </text>
      <text x={330} y={70} fontSize={11.5} fill={SLATE}>
        P(A) = 0,50
      </text>
      <text x={330} y={88} fontSize={11.5} fill={SLATE}>
        P(B) = 0,40
      </text>
      <text x={330} y={106} fontSize={11.5} fill={PURPLE} fontWeight={700}>
        P(A ∩ B) = 0,15
      </text>
      <line x1={330} y1={118} x2={448} y2={118} stroke={PURPLE} strokeWidth={1} strokeDasharray="3 3" />
      <text x={330} y={138} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P(A ∪ B) =
      </text>
      <text x={330} y={156} fontSize={11.5} fill={SLATE}>
        0,50 + 0,40 − 0,15
      </text>
      <text x={330} y={176} fontSize={13} fontWeight={700} fill={EMERALD}>
        = 0,75
      </text>

      <text x={240} y={214} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Ellenőrzés a diszjunkt részekkel: 0,35 + 0,15 + 0,25 = 0,75; kívül marad 1 − 0,75 = 0,25.
      </text>
    </svg>
  );
}

/** 6. Feltételes valószínűség mint az eseménytér szűkítése B-re. */
export function ConditionalRestrictionFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 225"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Feltételes valószínűség szemléltetése az eseménytér B eseményre való szűkítésével"
    >
      <rect x={8} y={8} width={464} height={209} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      {/* Bal: teljes Omega */}
      <rect x={20} y={28} width={180} height={146} rx={10} fill="#ffffff" stroke={LIGHT_GRAY} strokeWidth={1.6} />
      <text x={30} y={46} fontSize={11.5} fontWeight={700} fill={MUTED}>
        Eredeti eseménytér: Ω
      </text>
      <circle cx={86} cy={110} r={42} fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={1.8} />
      <circle cx={136} cy={110} r={42} fill={EMERALD_BG} fillOpacity={0.75} stroke={EMERALD} strokeWidth={2} />
      <text x={66} y={114} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <text x={156} y={114} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        B
      </text>
      <text x={111} y={114} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        A∩B
      </text>

      {/* Nyíl középen */}
      <line x1={210} y1={102} x2={258} y2={102} stroke={PURPLE} strokeWidth={2.5} />
      <polygon points="256,96 268,102 256,108" fill={PURPLE} />
      <text x={238} y={88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        B már
      </text>
      <text x={238} y={120} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        bekövetkezett
      </text>

      {/* Jobb: B az új eseménytér */}
      <rect x={278} y={28} width={182} height={146} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={369} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Új eseménytér: csak B!
      </text>

      <circle cx={369} cy={112} r={48} fill="#ffffff" stroke={EMERALD} strokeWidth={2} />
      <path
        d="M 369 64 A 48 48 0 0 0 369 160 A 38 48 0 0 0 369 64 Z"
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth={2}
      />
      <text x={346} y={116} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        A ∩ B
      </text>
      <text x={392} y={116} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_EMERALD}>
        B \ A
      </text>

      {/* Képlet alul */}
      <text x={240} y={196} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        P(A | B) = P(A ∩ B) / P(B)
      </text>
      <text x={240} y={211} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A nevező nem 1 (nem Ω), hanem a feltétel valószínűsége: P(B) &gt; 0.
      </text>
    </svg>
  );
}

/** 7. Teljes valószínűség tételének fa-diagramja (két gyártósor selejtaránya). */
export function TotalProbabilityTreeFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 248"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Teljes valószínűség tételének fa-diagramja két gépsorral és selejtes termékekkel"
    >
      <rect x={8} y={8} width={464} height={232} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      <text x={240} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Két gép termelése: B₁ (60%), B₂ (40%) és a selejt (S) valószínűsége
      </text>

      <circle cx={38} cy={126} r={7} fill={INDIGO} />

      {/* 1. szint */}
      <line x1={45} y1={122} x2={132} y2={74} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={45} y1={130} x2={132} y2={178} stroke={AMBER} strokeWidth={2.2} />

      <text x={78} y={88} fontSize={11} fontWeight={700} fill={INDIGO}>
        0,60
      </text>
      <text x={78} y={172} fontSize={11} fontWeight={700} fill={AMBER}>
        0,40
      </text>

      <rect x={132} y={58} width={54} height={30} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={159} y={77} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Gép 1
      </text>

      <rect x={132} y={162} width={54} height={30} rx={7} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={159} y={181} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        Gép 2
      </text>

      {/* 2. szint */}
      <line x1={186} y1={68} x2={278} y2={52} stroke={ROSE} strokeWidth={2.2} />
      <line x1={186} y1={78} x2={278} y2={100} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={186} y1={172} x2={278} y2={154} stroke={ROSE} strokeWidth={2.2} />
      <line x1={186} y1={182} x2={278} y2={202} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4 3" />

      <text x={226} y={53} fontSize={11} fontWeight={700} fill={ROSE}>
        0,02
      </text>
      <text x={226} y={102} fontSize={10.5} fill={MUTED}>
        0,98
      </text>
      <text x={226} y={156} fontSize={11} fontWeight={700} fill={ROSE}>
        0,05
      </text>
      <text x={226} y={206} fontSize={10.5} fill={MUTED}>
        0,95
      </text>

      {/* Levelek */}
      <rect x={278} y={39} width={44} height={26} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={300} y={56} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        S
      </text>
      <text x={332} y={56} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        0,60 · 0,02 = 0,012
      </text>

      <rect x={278} y={87} width={44} height={26} rx={6} fill="#f1f5f9" stroke={LIGHT_GRAY} strokeWidth={1.4} />
      <text x={300} y={104} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        Jó
      </text>
      <text x={332} y={104} fontSize={11} fill={MUTED}>
        0,60 · 0,98 = 0,588
      </text>

      <rect x={278} y={141} width={44} height={26} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={300} y={158} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        S
      </text>
      <text x={332} y={158} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        0,40 · 0,05 = 0,020
      </text>

      <rect x={278} y={189} width={44} height={26} rx={6} fill="#f1f5f9" stroke={LIGHT_GRAY} strokeWidth={1.4} />
      <text x={300} y={206} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        Jó
      </text>
      <text x={332} y={206} fontSize={11} fill={MUTED}>
        0,40 · 0,95 = 0,380
      </text>

      <text x={240} y={232} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P(S) = 0,012 + 0,020 = 0,032 (3,2%)
      </text>
    </svg>
  );
}

/** 8. Bayes-tétel diagnosztikai tesztre: 1000 fős minta kontingenciatáblája. */
export function BayesMedicalTestFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 236"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Bayes-tétel szemléltetése 1000 fős orvosi szűrés kontingenciatáblájával"
    >
      <rect x={8} y={8} width={464} height={220} rx={12} fill="#f8fafc" stroke={LIGHT_GRAY} />

      <text x={240} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Orvosi teszt 1000 főn (beteg: 2%, érzékenység: 95%, álpozitív: 5%)
      </text>

      {/* Táblázat keret */}
      <rect x={24} y={42} width={432} height={116} rx={8} fill="#ffffff" stroke={LIGHT_GRAY} strokeWidth={1.5} />

      {/* Fejléc háttér */}
      <rect x={24} y={42} width={432} height={28} rx={8} fill={INDIGO_BG} />
      <text x={82} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Állapot
      </text>
      <text x={204} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Pozitív teszt (+)
      </text>
      <text x={324} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Negatív teszt (−)
      </text>
      <text x={418} y={60} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Összesen
      </text>

      {/* Kiemelt pozitív oszlop */}
      <rect x={144} y={70} width={120} height={88} fill={ROSE_BG} fillOpacity={0.55} />

      {/* Rácsvonalak */}
      <line x1={24} y1={98} x2={456} y2={98} stroke={LIGHT_GRAY} strokeWidth={1} />
      <line x1={24} y1={126} x2={456} y2={126} stroke={SLATE} strokeWidth={1.2} />
      <line x1={144} y1={42} x2={144} y2={158} stroke={LIGHT_GRAY} strokeWidth={1} />
      <line x1={264} y1={42} x2={264} y2={158} stroke={LIGHT_GRAY} strokeWidth={1} />
      <line x1={382} y1={42} x2={382} y2={158} stroke={LIGHT_GRAY} strokeWidth={1} />

      {/* 1. sor: Beteg */}
      <text x={82} y={88} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Beteg (B)
      </text>
      <text x={204} y={88} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        19 fő
      </text>
      <text x={324} y={88} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        1 fő
      </text>
      <text x={418} y={88} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        20 fő
      </text>

      {/* 2. sor: Egészséges */}
      <text x={82} y={116} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Egészséges (B̄)
      </text>
      <text x={204} y={116} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={AMBER}>
        49 fő
      </text>
      <text x={324} y={116} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        931 fő
      </text>
      <text x={418} y={116} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        980 fő
      </text>

      {/* 3. sor: Összesen */}
      <text x={82} y={146} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Összesen
      </text>
      <text x={204} y={146} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        68 fő
      </text>
      <text x={324} y={146} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        932 fő
      </text>
      <text x={418} y={146} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        1000 fő
      </text>

      {/* Bayes-következtetés doboz */}
      <rect x={24} y={170} width={432} height={46} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={240} y={190} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Bayes: P(Beteg | Pozitív) = 19 / 68 ≈ 27,9%
      </text>
      <text x={240} y={207} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Ritka betegségnél a 49 álpozitív túlsúlyban van a 19 valódi beteghez képest!
      </text>
    </svg>
  );
}
