/** 15.3 Statisztikai elemzés és manipuláció – egyedi SVG ábrák. */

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
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';
const BORDER = '#cbd5e1';

/** 1. Csonkított vs. 0-tól induló függőleges tengely összehasonlítása. */
export function TruncatedAxisFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 245"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Csonkított függőleges tengely és nullától induló függőleges tengely összehasonlítása ugyanazon az adatsoron"
    >
      {/* Bal panel: csonkított tengely */}
      <rect x={10} y={10} width={250} height={225} rx={10} fill="#fff1f2" stroke="#fecdd3" strokeWidth={1.2} />
      <text x={135} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Félrevezető (csonkított tengely)
      </text>
      <text x={135} y={48} textAnchor="middle" fontSize={10.5} fill={ROSE}>
        y-tengely 90%-tól indul → 4×-esnek tűnik!
      </text>

      {/* Bal grafikon tengelyek */}
      <line x1={52} y1={65} x2={52} y2={195} stroke={SLATE} strokeWidth={1.5} />
      <line x1={52} y1={195} x2={235} y2={195} stroke={SLATE} strokeWidth={1.5} />
      {/* Csonkítás jelzése */}
      <path d="M 47 186 L 57 182 M 47 180 L 57 176" stroke={ROSE} strokeWidth={1.5} />

      {/* Y skála: 90, 95, 100 */}
      {[
        { label: '100%', y: 75 },
        { label: '95%', y: 135 },
        { label: '90%', y: 195 },
      ].map((t) => (
        <g key={t.label}>
          <line x1={48} y1={t.y} x2={230} y2={t.y} stroke="#fecdd3" strokeDasharray="3 3" strokeWidth={1} />
          <text x={44} y={t.y + 4} textAnchor="end" fontSize={10} fill={SLATE}>
            {t.label}
          </text>
        </g>
      ))}

      {/* Oszlopok: A = 92% (24px), B = 98% (96px) */}
      <rect x={85} y={171} width={44} height={24} rx={3} fill={MUTED} />
      <text x={107} y={165} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        92%
      </text>
      <text x={107} y={212} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        A márka
      </text>

      <rect x={158} y={99} width={44} height={96} rx={3} fill={ROSE} />
      <text x={180} y={93} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        98%
      </text>
      <text x={180} y={212} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        B márka
      </text>

      {/* Jobb panel: 0-tól induló tengely */}
      <rect x={280} y={10} width={250} height={225} rx={10} fill="#ecfdf5" stroke="#a7f3d0" strokeWidth={1.2} />
      <text x={405} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Korrekt (0%-tól induló tengely)
      </text>
      <text x={405} y={48} textAnchor="middle" fontSize={10.5} fill={EMERALD}>
        Valós arány: 98% vs. 92% (csak 6%p eltérés)
      </text>

      {/* Jobb grafikon tengelyek */}
      <line x1={322} y1={65} x2={322} y2={195} stroke={SLATE} strokeWidth={1.5} />
      <line x1={322} y1={195} x2={505} y2={195} stroke={SLATE} strokeWidth={1.5} />

      {/* Y skála: 0, 50, 100 */}
      {[
        { label: '100%', y: 75 },
        { label: '50%', y: 135 },
        { label: '0%', y: 195 },
      ].map((t) => (
        <g key={t.label}>
          <line x1={318} y1={t.y} x2={500} y2={t.y} stroke="#a7f3d0" strokeDasharray="3 3" strokeWidth={1} />
          <text x={314} y={t.y + 4} textAnchor="end" fontSize={10} fill={SLATE}>
            {t.label}
          </text>
        </g>
      ))}

      {/* Oszlopok: A = 92% (110.4px), B = 98% (117.6px) */}
      <rect x={355} y={84.6} width={44} height={110.4} rx={3} fill={MUTED} />
      <text x={377} y={78} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        92%
      </text>
      <text x={377} y={212} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        A márka
      </text>

      <rect x={428} y={77.4} width={44} height={117.6} rx={3} fill={EMERALD} />
      <text x={450} y={71} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        98%
      </text>
      <text x={450} y={212} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        B márka
      </text>
    </svg>
  );
}

/** 2. Piktogram lineáris vs. négyzetes terület-torzítása. */
export function PictogramDistortionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 230"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Piktogram torzítása: kétszeres oldalhossz négyszeres területet ad, szemben a két azonos ikonnal"
    >
      {/* Bal oldal: torzított piktogram */}
      <rect x={10} y={10} width={250} height={210} rx={10} fill="#fff1f2" stroke="#fecdd3" strokeWidth={1.2} />
      <text x={135} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Torzított piktogram (2× méret → 4× terület!)
      </text>

      {/* 2022 kis házikó (36x36) */}
      <g transform="translate(46, 134)">
        <rect x={0} y={14} width={36} height={28} rx={2} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
        <polygon points="-4,14 18,-4 40,14" fill={INDIGO} />
      </g>
      <text x={64} y={194} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        2022: 100 db
      </text>
      <text x={64} y={209} textAnchor="middle" fontSize={10} fill={MUTED}>
        terület = T
      </text>

      {/* 2024 nagy házikó (72x72) */}
      <g transform="translate(148, 92)">
        <rect x={0} y={28} width={72} height={56} rx={3} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
        <polygon points="-8,28 36,-8 80,28" fill={ROSE} />
        {/* 2x2 rács a négyszeres terület jelzésére */}
        <line x1={36} y1={28} x2={36} y2={84} stroke={ROSE} strokeDasharray="3 3" strokeWidth={1.2} />
        <line x1={0} y1={56} x2={72} y2={56} stroke={ROSE} strokeDasharray="3 3" strokeWidth={1.2} />
      </g>
      <text x={184} y={194} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_ROSE}>
        2024: 200 db
      </text>
      <text x={184} y={209} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        terület = 4T (túlzás!)
      </text>

      {/* Jobb oldal: helyes piktogram */}
      <rect x={280} y={10} width={250} height={210} rx={10} fill="#ecfdf5" stroke="#a7f3d0" strokeWidth={1.2} />
      <text x={405} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Korrekt piktogram (azonos méretű ikonok)
      </text>

      {/* 2022: 1 ikon */}
      <g transform="translate(326, 134)">
        <rect x={0} y={14} width={36} height={28} rx={2} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
        <polygon points="-4,14 18,-4 40,14" fill={EMERALD} />
      </g>
      <text x={344} y={194} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        2022: 100 db
      </text>
      <text x={344} y={209} textAnchor="middle" fontSize={10} fill={MUTED}>
        1 ikon (T)
      </text>

      {/* 2024: 2 ikon egymás felett */}
      <g transform="translate(436, 134)">
        <rect x={0} y={14} width={36} height={28} rx={2} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
        <polygon points="-4,14 18,-4 40,14" fill={EMERALD} />
      </g>
      <g transform="translate(436, 78)">
        <rect x={0} y={14} width={36} height={28} rx={2} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
        <polygon points="-4,14 18,-4 40,14" fill={EMERALD} />
      </g>
      <text x={454} y={194} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_EMERALD}>
        2024: 200 db
      </text>
      <text x={454} y={209} textAnchor="middle" fontSize={10} fontWeight={700} fill={EMERALD}>
        2 ikon (2T — pontos!)
      </text>
    </svg>
  );
}

/** 3. 3D kördiagram perspektívatorzítása vs. korrekt 2D kördiagram. */
export function Pie3DPerspectiveFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 235"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="3D kördiagram perspektívatorzítása: az elöl lévő 28 százalékos szelet nagyobbnak látszik a hátul lévő 32 százalékosnál"
    >
      {/* Bal oldal: 3D-s megdöntött kördiagram */}
      <rect x={10} y={10} width={250} height={215} rx={10} fill="#fff1f2" stroke="#fecdd3" strokeWidth={1.2} />
      <text x={135} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        3D kördiagram (perspektívatorzítás)
      </text>
      <text x={135} y={48} textAnchor="middle" fontSize={10} fill={ROSE}>
        Az elülső 28%-os szelet nagyobbnak tűnik 32%-nál!
      </text>

      {/* 3D palást (elülső vastagság) */}
      <path
        d="M 55 128 A 80 40 0 0 0 215 128 L 215 154 A 80 40 0 0 1 55 154 Z"
        fill="#be123c"
        stroke={DARK_ROSE}
        strokeWidth={1.2}
      />
      {/* Felső ellipszis teljes alap (40% maradék szürke-lila) */}
      <ellipse cx={135} cy={128} rx={80} ry={40} fill={INDIGO_BG} stroke={SLATE} strokeWidth={1.2} />
      {/* Hátsó 32% szelet (összenyomódva a perspektíva miatt) */}
      <path
        d="M 135 128 L 78 100 A 80 40 0 0 1 192 100 Z"
        fill={INDIGO}
        stroke="#ffffff"
        strokeWidth={1.2}
      />
      {/* Elülső 28% szelet (előtérben + kiemelt palásttal) */}
      <path
        d="M 135 128 L 62 145 A 80 40 0 0 0 208 145 Z"
        fill={ROSE}
        stroke="#ffffff"
        strokeWidth={1.2}
      />

      <text x={135} y={108} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        32%
      </text>
      <text x={135} y={154} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#ffffff">
        28% (előtér!)
      </text>
      <text x={78} y={128} textAnchor="middle" fontSize={10} fontWeight={600} fill={DARK_INDIGO}>
        40%
      </text>
      <text x={135} y={208} textAnchor="middle" fontSize={10} fill={DARK_ROSE}>
        A 3D perem optikailag felnagyítja az elülső szeletet
      </text>

      {/* Jobb oldal: Korrekt 2D kördiagram */}
      <rect x={280} y={10} width={250} height={215} rx={10} fill="#ecfdf5" stroke="#a7f3d0" strokeWidth={1.2} />
      <text x={405} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Korrekt 2D kördiagram
      </text>
      <text x={405} y={48} textAnchor="middle" fontSize={10} fill={EMERALD}>
        A terület pontosan arányos a középponti szöggel
      </text>

      {/* Kör: középpont (405, 130), r = 58 */}
      {/* 32% = 115.2° (-90° -> +25.2°) */}
      <path
        d="M 405 130 L 405 72 A 58 58 0 0 1 457.5 154.7 Z"
        fill={INDIGO}
        stroke="#ffffff"
        strokeWidth={1.4}
      />
      {/* 28% = 100.8° (+25.2° -> +126°) */}
      <path
        d="M 405 130 L 457.5 154.7 A 58 58 0 0 1 370.9 176.9 Z"
        fill={ROSE}
        stroke="#ffffff"
        strokeWidth={1.4}
      />
      {/* 40% = 144° (+126° -> +270°) */}
      <path
        d="M 405 130 L 370.9 176.9 A 58 58 0 0 1 405 72 Z"
        fill={EMERALD_BG}
        stroke="#ffffff"
        strokeWidth={1.4}
      />
      <circle cx={405} cy={130} r={58} fill="none" stroke={SLATE} strokeWidth={1.2} />

      <text x={432} y={118} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        32%
      </text>
      <text x={413} y={163} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        28%
      </text>
      <text x={374} y={125} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        40%
      </text>
      <text x={405} y={208} textAnchor="middle" fontSize={10} fill={DARK_EMERALD}>
        Világosan látszik, hogy 32% &gt; 28%
      </text>
    </svg>
  );
}

/** 4. Szimmetrikus, jobbra ferde és balra ferde eloszlás – átlag, medián, módusz. */
export function SkewedDistributionFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 210"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Balra ferde, szimmetrikus és jobbra ferde eloszlások összehasonlítása az átlag, medián és módusz helyzetével"
    >
      {/* 1. Balra ferde */}
      <rect x={8} y={10} width={168} height={190} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.1} />
      <text x={92} y={29} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Balra ferde eloszlás
      </text>
      <line x1={20} y1={150} x2={164} y2={150} stroke={SLATE} strokeWidth={1.3} />
      <path
        d="M 22 150 C 55 148, 82 135, 108 82 C 122 54, 136 56, 146 95 C 152 122, 158 144, 162 150 Z"
        fill={INDIGO_BG}
        stroke={INDIGO}
        strokeWidth={2}
      />
      {/* Átlag < Medián < Módusz */}
      <line x1={102} y1={95} x2={102} y2={150} stroke={ROSE} strokeWidth={1.8} strokeDasharray="3 2" />
      <line x1={116} y1={72} x2={116} y2={150} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={131} y1={60} x2={131} y2={150} stroke={PURPLE} strokeWidth={1.8} />
      <text x={92} y={170} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Átlag &lt; Medián &lt; Módusz
      </text>
      <text x={92} y={187} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        pl. könnyű dolgozat jegyei
      </text>

      {/* 2. Szimmetrikus */}
      <rect x={186} y={10} width={168} height={190} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.1} />
      <text x={270} y={29} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Szimmetrikus eloszlás
      </text>
      <line x1={198} y1={150} x2={342} y2={150} stroke={SLATE} strokeWidth={1.3} />
      <path
        d="M 200 150 C 224 148, 244 60, 270 60 C 296 60, 316 148, 340 150 Z"
        fill={EMERALD_BG}
        stroke={EMERALD}
        strokeWidth={2}
      />
      <line x1={270} y1={60} x2={270} y2={150} stroke={DARK_EMERALD} strokeWidth={2} />
      <text x={270} y={170} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Átlag = Medián = Módusz
      </text>
      <text x={270} y={187} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        pl. felnőttek testmagassága
      </text>

      {/* 3. Jobbra ferde */}
      <rect x={364} y={10} width={168} height={190} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.1} />
      <text x={448} y={29} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Jobbra ferde eloszlás
      </text>
      <line x1={376} y1={150} x2={520} y2={150} stroke={SLATE} strokeWidth={1.3} />
      <path
        d="M 378 150 C 382 144, 388 122, 394 95 C 404 56, 418 54, 432 82 C 458 135, 485 148, 518 150 Z"
        fill={ROSE_BG}
        stroke={ROSE}
        strokeWidth={2}
      />
      {/* Módusz < Medián < Átlag */}
      <line x1={409} y1={60} x2={409} y2={150} stroke={PURPLE} strokeWidth={1.8} />
      <line x1={424} y1={72} x2={424} y2={150} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={438} y1={95} x2={438} y2={150} stroke={ROSE} strokeWidth={1.8} strokeDasharray="3 2" />
      <text x={448} y={170} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Módusz &lt; Medián &lt; Átlag
      </text>
      <text x={448} y={187} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        pl. fizetések, jövedelmek
      </text>
    </svg>
  );
}

/** 5. Cseresznyézés / időszak-kivágás vonaldiagramon. */
export function CherryPickingFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const fullPts: [number, number][] = [
    [45, 76],
    [88, 92],
    [131, 128],
    [174, 152],
    [217, 118],
    [260, 82],
    [303, 132],
    [346, 160],
  ];
  const poly = fullPts.map(([x, y]) => `${x},${y}`).join(' ');
  const years = ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'];

  return (
    <svg
      viewBox="0 0 540 225"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Időszak-kivágás (cseresznyézés): a 2018-2025 közötti csökkenő trendből a 2021-2023 közötti emelkedő szakaszt ragadják ki"
    >
      {/* Bal panel: Teljes idősor */}
      <rect x={10} y={10} width={356} height={205} rx={10} fill="#f8fafc" stroke={BORDER} strokeWidth={1.2} />
      <text x={188} y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Teljes adatsor (2018–2025): összességében csökkenő trend
      </text>

      {/* Kiemelt cseresznyézett ablak: 2021-2023 */}
      <rect x={164} y={45} width={106} height={135} rx={4} fill={AMBER_BG} stroke={AMBER} strokeDasharray="4 3" strokeWidth={1.4} />
      <text x={217} y={60} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DARK_AMBER}>
        Kiragadott ablak
      </text>

      {/* Tengelyek */}
      <line x1={38} y1={48} x2={38} y2={180} stroke={SLATE} strokeWidth={1.3} />
      <line x1={38} y1={180} x2={355} y2={180} stroke={SLATE} strokeWidth={1.3} />

      {/* Teljes vonal */}
      <polyline points={poly} fill="none" stroke={INDIGO} strokeWidth={2.4} />
      {fullPts.map(([x, y], i) => (
        <g key={years[i]}>
          <circle cx={x} cy={y} r={3.8} fill={i >= 3 && i <= 5 ? ROSE : INDIGO} />
          <text x={x} y={196} textAnchor="middle" fontSize={9.5} fill={SLATE}>
            {years[i]}
          </text>
        </g>
      ))}

      {/* Jobb panel: Kiragadott szakasz */}
      <rect x={378} y={10} width={152} height={205} rx={10} fill="#fff1f2" stroke="#fecdd3" strokeWidth={1.2} />
      <text x={454} y={30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Kiragadva: 2021–2023
      </text>
      <text x={454} y={45} textAnchor="middle" fontSize={9.8} fill={ROSE}>
        „Dinamikus növekedés!”
      </text>

      <line x1={398} y1={60} x2={398} y2={180} stroke={SLATE} strokeWidth={1.3} />
      <line x1={398} y1={180} x2={518} y2={180} stroke={SLATE} strokeWidth={1.3} />

      <polyline points="412,152 456,118 500,82" fill="none" stroke={ROSE} strokeWidth={2.8} />
      {[
        { x: 412, y: 152, yr: '2021' },
        { x: 456, y: 118, yr: '2022' },
        { x: 500, y: 82, yr: '2023' },
      ].map((p) => (
        <g key={p.yr}>
          <circle cx={p.x} cy={p.y} r={4.2} fill={ROSE} />
          <text x={p.x} y={196} textAnchor="middle" fontSize={9.5} fill={DARK_ROSE}>
            {p.yr}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 6. Korreláció vs. közös háttérváltozó (harmadik tényező). */
export function CorrelationCausationFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 205"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Közös háttérváltozó diagram: a nyári meleg egyszerre növeli a fagylalteladást és a leégések számát, de a kettő között nincs közvetlen ok-okozati kapcsolat"
    >
      <defs>
        <marker id="ste-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={EMERALD} />
        </marker>
      </defs>

      {/* Felső doboz: Közös ok */}
      <rect x={160} y={14} width={200} height={48} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.8} />
      <text x={260} y={35} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        Közös ok (háttérváltozó)
      </text>
      <text x={260} y={52} textAnchor="middle" fontSize={11} fill={SLATE}>
        Magas nyári hőmérséklet és napsütés
      </text>

      {/* Nyilak lefelé */}
      <line x1={215} y1={62} x2={132} y2={116} stroke={EMERALD} strokeWidth={2.2} markerEnd="url(#ste-arrow-green)" />
      <line x1={305} y1={62} x2={388} y2={116} stroke={EMERALD} strokeWidth={2.2} markerEnd="url(#ste-arrow-green)" />
      <text x={148} y={88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        valódi ok
      </text>
      <text x={372} y={88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        valódi ok
      </text>

      {/* Bal alsó doboz */}
      <rect x={24} y={120} width={175} height={54} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={111} y={143} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Fagylalteladás nő
      </text>
      <text x={111} y={160} textAnchor="middle" fontSize={10} fill={SLATE}>
        (A változó)
      </text>

      {/* Jobb alsó doboz */}
      <rect x={321} y={120} width={175} height={54} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={408} y={143} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Leégések száma nő
      </text>
      <text x={408} y={160} textAnchor="middle" fontSize={10} fill={SLATE}>
        (B változó)
      </text>

      {/* Szaggatott vonal + áthúzás a kettő között */}
      <line x1={199} y1={147} x2={321} y2={147} stroke={ROSE} strokeWidth={2} strokeDasharray="5 4" />
      <circle cx={260} cy={147} r={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <line x1={254} y1={141} x2={266} y2={153} stroke={ROSE} strokeWidth={2.2} />
      <line x1={266} y1={141} x2={254} y2={153} stroke={ROSE} strokeWidth={2.2} />

      <text x={260} y={190} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        Erős együttjárás (korreláció), de NEM ok-okozati kapcsolat!
      </text>
    </svg>
  );
}

/** 7. Simpson-paradoxon szemléltetése (alcsoportok vs. összesítés). */
export function SimpsonParadoxFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 235"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Simpson-paradoxon: mindkét alcsoportban az A kezelés eredményesebb, mégis összesítve a B kezelésnek magasabb a sikerességi aránya a különböző esetszám-súlyozás miatt"
    >
      {/* Alcsoport 1: Enyhe esetek */}
      <rect x={10} y={12} width={160} height={210} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.2} />
      <text x={90} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        1. Enyhe esetek
      </text>
      <text x={90} y={47} textAnchor="middle" fontSize={9.5} fill={EMERALD} fontWeight={700}>
        A jobb (95% &gt; 90%)
      </text>
      <line x1={26} y1={176} x2={154} y2={176} stroke={SLATE} strokeWidth={1.2} />
      <rect x={42} y={71.5} width={38} height={104.5} rx={3} fill={INDIGO} />
      <text x={61} y={65} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        95%
      </text>
      <text x={61} y={192} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        A (19/20)
      </text>
      <rect x={100} y={77} width={38} height={99} rx={3} fill={AMBER} />
      <text x={119} y={71} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        90%
      </text>
      <text x={119} y={192} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        B (72/80)
      </text>
      <text x={90} y={211} textAnchor="middle" fontSize={9} fill={MUTED}>
        B-nek itt sok az esete!
      </text>

      {/* Alcsoport 2: Súlyos esetek */}
      <rect x={184} y={12} width={160} height={210} rx={8} fill="#f8fafc" stroke={BORDER} strokeWidth={1.2} />
      <text x={264} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        2. Súlyos esetek
      </text>
      <text x={264} y={47} textAnchor="middle" fontSize={9.5} fill={EMERALD} fontWeight={700}>
        A jobb (50% &gt; 40%)
      </text>
      <line x1={200} y1={176} x2={328} y2={176} stroke={SLATE} strokeWidth={1.2} />
      <rect x={216} y={121} width={38} height={55} rx={3} fill={INDIGO} />
      <text x={235} y={115} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        50%
      </text>
      <text x={235} y={192} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        A (40/80)
      </text>
      <rect x={274} y={132} width={38} height={44} rx={3} fill={AMBER} />
      <text x={293} y={126} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        40%
      </text>
      <text x={293} y={192} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        B (8/20)
      </text>
      <text x={264} y={211} textAnchor="middle" fontSize={9} fill={MUTED}>
        A-nak itt sok az esete!
      </text>

      {/* Összesítve: megfordul az irány */}
      <rect x={364} y={12} width={166} height={210} rx={8} fill="#fff1f2" stroke="#fecdd3" strokeWidth={1.5} />
      <text x={447} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Összesítve (100–100 eset)
      </text>
      <text x={447} y={47} textAnchor="middle" fontSize={9.5} fill={ROSE} fontWeight={700}>
        Megfordul: B jobb (80% &gt; 59%)!
      </text>
      <line x1={382} y1={176} x2={512} y2={176} stroke={SLATE} strokeWidth={1.2} />
      <rect x={398} y={111.1} width={38} height={64.9} rx={3} fill={INDIGO} />
      <text x={417} y={105} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        59%
      </text>
      <text x={417} y={192} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        A (59/100)
      </text>
      <rect x={456} y={88} width={38} height={88} rx={3} fill={ROSE} />
      <text x={475} y={82} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        80%
      </text>
      <text x={475} y={192} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
        B (80/100)
      </text>
      <text x={447} y={211} textAnchor="middle" fontSize={9} fill={DARK_ROSE}>
        A súlyozás fordítja meg!
      </text>
    </svg>
  );
}

/** 8. Haranggörbe (normális eloszlás) az 1σ, 2σ és 3σ empirikus övezetekkel. */
export function NormalEmpiricalRuleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // x: 40..500, középpont mu = 270, sigma = 68 px
  const mu = 270;
  const sigma = 68;
  const baseY = 172;
  const peakH = 122;

  const yAt = (z: number) => baseY - peakH * Math.exp(-0.5 * z * z);

  const buildBand = (zStart: number, zEnd: number, steps = 40) => {
    const pts: string[] = [];
    const x0 = mu + zStart * sigma;
    pts.push(`M ${x0.toFixed(1)} ${baseY}`);
    for (let i = 0; i <= steps; i++) {
      const z = zStart + ((zEnd - zStart) * i) / steps;
      const x = mu + z * sigma;
      const y = yAt(z);
      pts.push(`L ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    const x1 = mu + zEnd * sigma;
    pts.push(`L ${x1.toFixed(1)} ${baseY} Z`);
    return pts.join(' ');
  };

  const curvePath = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const z = -3.4 + (6.8 * i) / 120;
      const x = mu + z * sigma;
      const y = yAt(z);
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const ticks = [
    { z: -3, label: 'μ − 3σ' },
    { z: -2, label: 'μ − 2σ' },
    { z: -1, label: 'μ − σ' },
    { z: 0, label: 'μ' },
    { z: 1, label: 'μ + σ' },
    { z: 2, label: 'μ + 2σ' },
    { z: 3, label: 'μ + 3σ' },
  ];

  return (
    <svg
      viewBox="0 0 540 245"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Normális eloszlás haranggörbéje az 1 szigma (68 százalék), 2 szigma (95 százalék) és 3 szigma (99,7 százalék) övezetekkel"
    >
      {/* Sávok */}
      <path d={buildBand(-3, 3, 60)} fill={AMBER_BG} />
      <path d={buildBand(-2, 2, 50)} fill={INDIGO_BG} />
      <path d={buildBand(-1, 1, 40)} fill={LILAC} />

      {/* Görbe */}
      <path d={curvePath} fill="none" stroke={PURPLE} strokeWidth={2.4} />

      {/* Függőleges határvonalak */}
      {[-2, -1, 0, 1, 2].map((z) => {
        const x = mu + z * sigma;
        return (
          <line
            key={z}
            x1={x}
            y1={yAt(z)}
            x2={x}
            y2={baseY}
            stroke={z === 0 ? DARK_PURPLE : MUTED}
            strokeWidth={z === 0 ? 1.8 : 1.1}
            strokeDasharray={z === 0 ? undefined : '3 3'}
          />
        );
      })}

      {/* Vízszintes tengely */}
      <line x1={32} y1={baseY} x2={508} y2={baseY} stroke={SLATE} strokeWidth={1.5} />

      {/* Tengely feliratok */}
      {ticks.map((t) => {
        const x = mu + t.z * sigma;
        return (
          <g key={t.label}>
            <line x1={x} y1={baseY} x2={x} y2={baseY + 5} stroke={SLATE} strokeWidth={1.3} />
            <text x={x} y={baseY + 18} textAnchor="middle" fontSize={10.5} fontWeight={t.z === 0 ? 700 : 600} fill={SLATE}>
              {t.label}
            </text>
          </g>
        );
      })}

      {/* Belső százalékok */}
      <text x={mu - 0.5 * sigma} y={136} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        34%
      </text>
      <text x={mu + 0.5 * sigma} y={136} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        34%
      </text>
      <text x={mu - 1.48 * sigma} y={156} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        13,5%
      </text>
      <text x={mu + 1.48 * sigma} y={156} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        13,5%
      </text>

      {/* Összesítő sávok alul */}
      <line x1={mu - sigma} y1={203} x2={mu + sigma} y2={203} stroke={PURPLE} strokeWidth={2} />
      <text x={mu} y={200} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        ≈ 68% (±1σ)
      </text>

      <line x1={mu - 2 * sigma} y1={220} x2={mu + 2 * sigma} y2={220} stroke={INDIGO} strokeWidth={2} />
      <text x={mu} y={217} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        ≈ 95% (±2σ)
      </text>

      <line x1={mu - 3 * sigma} y1={237} x2={mu + 3 * sigma} y2={237} stroke={AMBER} strokeWidth={2} />
      <text x={mu} y={234} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        ≈ 99,7% (±3σ)
      </text>
    </svg>
  );
}
