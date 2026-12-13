/** 16.1 Klasszikus valószínűség – egyedi SVG ábrák. */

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

/** 1. Eseménytér (Ω) és kedvező esemény (A) Venn-diagramja egy dobókocka dobásánál. */
export function SampleSpaceVennFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const outcomes = [
    { val: '2', x: 168, y: 108, inA: true },
    { val: '4', x: 215, y: 138, inA: true },
    { val: '6', x: 168, y: 164, inA: true },
    { val: '1', x: 332, y: 98, inA: false },
    { val: '3', x: 378, y: 136, inA: false },
    { val: '5', x: 336, y: 172, inA: false },
  ];

  return (
    <svg
      viewBox="0 0 480 236"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Venn-diagram: az Ω eseménytér elemei 1-től 6-ig, benne az A páros dobások eseménye 2, 4, 6 elemekkel"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Eseménytér (Ω) és kedvező esemény (A: páros dobás)
      </text>

      {/* Ω téglalap */}
      <rect x={42} y={36} width={396} height={164} rx={14} fill="#f8fafc" stroke={SLATE} strokeWidth={1.8} />
      <text x={58} y={58} fontSize={13} fontWeight={700} fill={SLATE}>
        Ω = {'{1, 2, 3, 4, 5, 6}'} (|Ω| = 6)
      </text>

      {/* A halmaz ellipszis */}
      <ellipse cx={185} cy={134} rx={92} ry={54} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={185} y={74} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        A = {'{2, 4, 6}'} (|A| = 3)
      </text>

      {/* Komplementer felirat */}
      <text x={355} y={74} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        Ā = {'{1, 3, 5}'} (páratlan)
      </text>

      {/* Elemi események */}
      {outcomes.map((o) => (
        <g key={o.val}>
          <circle
            cx={o.x}
            cy={o.y}
            r={15}
            fill={o.inA ? '#ffffff' : LIGHT_GRAY}
            stroke={o.inA ? PURPLE : MUTED}
            strokeWidth={1.8}
          />
          <text
            x={o.x}
            y={o.y + 4.5}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={o.inA ? DARK_PURPLE : SLATE}
          >
            {o.val}
          </text>
        </g>
      ))}

      {/* Alsó összefoglaló */}
      <text x={240} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        P(A) = |A| / |Ω| = 3 / 6 = 1/2 = 50%
      </text>
    </svg>
  );
}

/** 2. Relatív gyakoriság stabilizálódása (nagy számok törvénye szemléletesen). */
export function RelativeFrequencyConvergenceFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const points: Array<[number, number]> = [
    [68, 52],
    [88, 134],
    [108, 72],
    [128, 102],
    [152, 84],
    [178, 122],
    [206, 98],
    [238, 114],
    [272, 104],
    [308, 111],
    [346, 106],
    [386, 109],
    [432, 107.5],
  ];
  const polyline = points.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <svg
      viewBox="0 0 480 236"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Vonaldiagram a fej dobás relatív gyakoriságának 0,5 körüli stabilizálódásáról a dobásszám növekedésével"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A „fej” relatív gyakoriságának stabilizálódása (n dobás)
      </text>

      {/* Y tengely jelölések: 0 (180), 0.5 (108), 1.0 (36) */}
      {[
        { label: '1,0', y: 36 },
        { label: '0,5', y: 108 },
        { label: '0,0', y: 180 },
      ].map((t) => (
        <g key={t.label}>
          <line x1={58} y1={t.y} x2={445} y2={t.y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
          <text x={50} y={t.y + 4} textAnchor="end" fontSize={11} fill={MUTED}>
            {t.label}
          </text>
        </g>
      ))}

      {/* Elméleti valószínűség p = 0,5 vonal */}
      <line x1={58} y1={108} x2={445} y2={108} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="6 4" />
      <rect x={324} y={84} width={118} height={20} rx={5} fill={EMERALD_BG} />
      <text x={383} y={98} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        P(fej) = 0,5 (elméleti)
      </text>

      {/* Tengelyek */}
      <line x1={58} y1={180} x2={450} y2={180} stroke={SLATE} strokeWidth={1.6} />
      <line x1={58} y1={32} x2={58} y2={180} stroke={SLATE} strokeWidth={1.6} />

      {/* X tengely feliratok */}
      {[
        { label: '1', x: 68 },
        { label: '10', x: 128 },
        { label: '50', x: 206 },
        { label: '200', x: 308 },
        { label: '1000', x: 432 },
      ].map((t) => (
        <g key={t.label}>
          <line x1={t.x} y1={177} x2={t.x} y2={184} stroke={SLATE} strokeWidth={1.2} />
          <text x={t.x} y={198} textAnchor="middle" fontSize={11} fill={MUTED}>
            {t.label}
          </text>
        </g>
      ))}
      <text x={254} y={218} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        Kísérletek száma (n)
      </text>

      {/* Töröttvonal */}
      <polyline points={polyline} fill="none" stroke={INDIGO} strokeWidth={2.2} strokeLinejoin="round" />
      {points.map(([x, y], idx) => (
        <circle key={idx} cx={x} cy={y} r={3.2} fill={INDIGO} stroke="#ffffff" strokeWidth={1} />
      ))}

      <text x={120} y={56} fontSize={10.5} fontWeight={600} fill={ROSE}>
        Kis n-nél nagy ingadozás
      </text>
    </svg>
  );
}

/** 3. Valószínűség skála 0-tól 1-ig jellegzetes eseményekkel. */
export function ProbabilityScaleFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const markers = [
    { x: 52, p: '0', pct: '0%', label: 'Lehetetlen', sub: 'P(∅) = 0', color: ROSE, bg: ROSE_BG, dark: DARK_ROSE },
    { x: 146, p: '1/4', pct: '25%', label: 'Ritka', sub: '0,25', color: AMBER, bg: AMBER_BG, dark: DARK_AMBER },
    { x: 240, p: '1/2', pct: '50%', label: 'Fele-fele', sub: '0,5', color: INDIGO, bg: INDIGO_BG, dark: DARK_INDIGO },
    { x: 334, p: '3/4', pct: '75%', label: 'Valószínű', sub: '0,75', color: PURPLE, bg: LILAC, dark: DARK_PURPLE },
    { x: 428, p: '1', pct: '100%', label: 'Biztos', sub: 'P(Ω) = 1', color: EMERALD, bg: EMERALD_BG, dark: DARK_EMERALD },
  ];

  return (
    <svg
      viewBox="0 0 480 182"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Valószínűségi skála 0-tól 1-ig a lehetetlen, ritka, fele-fele, valószínű és biztos eseményekkel"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A valószínűség értékkészlete: 0 ≤ P(A) ≤ 1
      </text>

      {/* Skála sáv */}
      <defs>
        <linearGradient id="probScaleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={ROSE} />
          <stop offset="50%" stopColor={INDIGO} />
          <stop offset="100%" stopColor={EMERALD} />
        </linearGradient>
      </defs>
      <rect x={52} y={86} width={376} height={10} rx={5} fill="url(#probScaleGrad)" />

      {/* Jelölőpontok */}
      {markers.map((m) => (
        <g key={m.p}>
          <circle cx={m.x} cy={91} r={7} fill="#ffffff" stroke={m.color} strokeWidth={2.5} />
          <rect x={m.x - 36} y={40} width={72} height={34} rx={7} fill={m.bg} stroke={m.color} strokeWidth={1.2} />
          <text x={m.x} y={55} textAnchor="middle" fontSize={11} fontWeight={700} fill={m.dark}>
            {m.label}
          </text>
          <text x={m.x} y={68} textAnchor="middle" fontSize={10} fill={m.dark}>
            {m.sub}
          </text>

          <text x={m.x} y={120} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {m.p}
          </text>
          <text x={m.x} y={136} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            ({m.pct})
          </text>
        </g>
      ))}

      <text x={240} y={166} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={ROSE}>
        Negatív vagy 1-nél nagyobb (100% feletti) valószínűség NEM létezik!
      </text>
    </svg>
  );
}

/** 4. Két dobókocka 6×6-os összegtáblázata (36 egyenlő esélyű pár), kiemelve a 7-es összeget. */
export function TwoDiceTableFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const startX = 112;
  const startY = 58;
  const cell = 32;

  return (
    <svg
      viewBox="0 0 480 286"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két dobókocka 6 szor 6-os táblázata a 36 egyenlő esélyű dobáspár összegével, kiemelve a 7-es összeget és a legalább 10-es összegeket"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Két dobókocka összege: 6 × 6 = 36 egyenlő esélyű pár
      </text>

      {/* Fejléc: 2. kocka */}
      <text x={startX + 3 * cell} y={40} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        2. kocka (kék)
      </text>
      <text
        x={76}
        y={startY + 3 * cell}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={700}
        fill={ROSE}
        transform={`rotate(-90 76 ${startY + 3 * cell})`}
      >
        1. kocka (piros)
      </text>

      {/* Oszlop és sor fejlécek */}
      {[1, 2, 3, 4, 5, 6].map((n, idx) => (
        <g key={n}>
          <text x={startX + idx * cell + cell / 2} y={startY - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
            {n}
          </text>
          <text x={startX - 12} y={startY + idx * cell + cell / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
            {n}
          </text>
        </g>
      ))}

      {/* 6x6 cella */}
      {[1, 2, 3, 4, 5, 6].map((r, ri) =>
        [1, 2, 3, 4, 5, 6].map((c, ci) => {
          const sum = r + c;
          const isSeven = sum === 7;
          const isGeTen = sum >= 10;
          const bg = isSeven ? LILAC : isGeTen ? EMERALD_BG : '#ffffff';
          const textCol = isSeven ? DARK_PURPLE : isGeTen ? DARK_EMERALD : SLATE;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={startX + ci * cell}
                y={startY + ri * cell}
                width={cell}
                height={cell}
                fill={bg}
                stroke={LIGHT_GRAY}
                strokeWidth={1.2}
              />
              <text
                x={startX + ci * cell + cell / 2}
                y={startY + ri * cell + cell / 2 + 4.5}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={isSeven || isGeTen ? 700 : 500}
                fill={textCol}
              >
                {sum}
              </text>
            </g>
          );
        }),
      )}

      {/* Jelmagyarázat jobbra */}
      <rect x={324} y={78} width={136} height={64} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={392} y={97} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Összeg = 7
      </text>
      <text x={392} y={114} textAnchor="middle" fontSize={11} fill={DARK_PURPLE}>
        6 kedvező eset
      </text>
      <text x={392} y={131} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        P = 6/36 = 1/6
      </text>

      <rect x={324} y={160} width={136} height={64} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.3} />
      <text x={392} y={179} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Összeg ≥ 10
      </text>
      <text x={392} y={196} textAnchor="middle" fontSize={11} fill={DARK_EMERALD}>
        6 kedvező eset
      </text>
      <text x={392} y={213} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        P = 6/36 = 1/6
      </text>

      <text x={240} y={272} textAnchor="middle" fontSize={11} fill={MUTED}>
        A 7 a leggyakoribb összeg (6 eset); a 2 és a 12 a legritkább (1–1 eset).
      </text>
    </svg>
  );
}

/** 5. Három pénzérme feldobásának fa-diagramja (2³ = 8 egyenlő esélyű kimenetel). */
export function CoinTreeDiagramFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const outcomes = ['FFF', 'FFÍ', 'FÍF', 'FÍÍ', 'ÍFF', 'ÍFÍ', 'ÍÍF', 'ÍÍÍ'];
  const yLeaves = [48, 74, 100, 126, 152, 178, 204, 230];
  const yL2 = [61, 113, 165, 217];
  const yL1 = [87, 191];
  const yRoot = 139;

  const xRoot = 44;
  const xL1 = 132;
  const xL2 = 224;
  const xL3 = 316;

  return (
    <svg
      viewBox="0 0 480 264"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Fa-diagram 3 szabályos pénzérme feldobásához, 8 egyenlő esélyű kimenetellel, kiemelve a pontosan 2 fej eseményt"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Három pénzérme feldobása: fa-diagram (|Ω| = 2 · 2 · 2 = 8)
      </text>

      {/* 1. szint élek */}
      {yL1.map((y1, i) => (
        <g key={`e1-${i}`}>
          <line x1={xRoot} y1={yRoot} x2={xL1} y2={y1} stroke={MUTED} strokeWidth={1.6} />
          <text x={(xRoot + xL1) / 2 - 4} y={(yRoot + y1) / 2 - 6} fontSize={11} fontWeight={700} fill={i === 0 ? PURPLE : INDIGO}>
            {i === 0 ? 'F' : 'Í'}
          </text>
        </g>
      ))}

      {/* 2. szint élek */}
      {yL2.map((y2, i) => {
        const y1 = yL1[Math.floor(i / 2)];
        const isF = i % 2 === 0;
        return (
          <g key={`e2-${i}`}>
            <line x1={xL1} y1={y1} x2={xL2} y2={y2} stroke={MUTED} strokeWidth={1.5} />
            <text x={(xL1 + xL2) / 2 - 4} y={(y1 + y2) / 2 - 4} fontSize={10.5} fontWeight={700} fill={isF ? PURPLE : INDIGO}>
              {isF ? 'F' : 'Í'}
            </text>
          </g>
        );
      })}

      {/* 3. szint élek */}
      {yLeaves.map((y3, i) => {
        const y2 = yL2[Math.floor(i / 2)];
        const isF = i % 2 === 0;
        const twoHeads = outcomes[i].split('').filter((ch) => ch === 'F').length === 2;
        return (
          <g key={`e3-${i}`}>
            <line x1={xL2} y1={y2} x2={xL3} y2={y3} stroke={twoHeads ? EMERALD : MUTED} strokeWidth={twoHeads ? 2 : 1.4} />
            <text x={(xL2 + xL3) / 2 - 2} y={(y2 + y3) / 2 - 2} fontSize={10} fontWeight={700} fill={isF ? PURPLE : INDIGO}>
              {isF ? 'F' : 'Í'}
            </text>
            <rect
              x={xL3 + 12}
              y={y3 - 10}
              width={48}
              height={20}
              rx={5}
              fill={twoHeads ? EMERALD_BG : '#f8fafc'}
              stroke={twoHeads ? EMERALD : LIGHT_GRAY}
              strokeWidth={1.3}
            />
            <text x={xL3 + 36} y={y3 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={twoHeads ? DARK_EMERALD : SLATE}>
              {outcomes[i]}
            </text>
            {twoHeads && (
              <text x={xL3 + 72} y={y3 + 4} fontSize={10.5} fontWeight={700} fill={EMERALD}>
                ✓ 2 fej
              </text>
            )}
          </g>
        );
      })}

      {/* Csomópontok */}
      <circle cx={xRoot} cy={yRoot} r={5} fill={SLATE} />
      {yL1.map((y, i) => (
        <circle key={`n1-${i}`} cx={xL1} cy={y} r={4} fill={INDIGO} />
      ))}
      {yL2.map((y, i) => (
        <circle key={`n2-${i}`} cx={xL2} cy={y} r={4} fill={PURPLE} />
      ))}
      {yLeaves.map((y, i) => (
        <circle key={`n3-${i}`} cx={xL3} cy={y} r={3.5} fill={SLATE} />
      ))}

      <text x={240} y={254} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Pontosan 2 fej: 3 kedvező ág → P(2 fej) = 3/8 = 37,5%
      </text>
    </svg>
  );
}

/** 6. Urnamodell: 5 piros és 3 kék golyóból 2 kihúzása visszatevés nélkül. */
export function UrnModelFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const reds = [
    { cx: 88, cy: 132 },
    { cx: 118, cy: 132 },
    { cx: 148, cy: 132 },
    { cx: 103, cy: 160 },
    { cx: 133, cy: 160 },
  ];
  const blues = [
    { cx: 88, cy: 186 },
    { cx: 118, cy: 186 },
    { cx: 148, cy: 186 },
  ];

  return (
    <svg
      viewBox="0 0 480 232"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Urnamodell 5 piros és 3 kék golyóval, amelyekből 2 golyót húzunk ki visszatevés nélkül kombinációval"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Urnamodell: 5 piros + 3 kék golyóból 2 kihúzása egyszerre
      </text>

      {/* Urna */}
      <path
        d="M 64 90 L 64 196 Q 64 210 80 210 L 156 210 Q 172 210 172 196 L 172 90"
        fill="#f8fafc"
        stroke={SLATE}
        strokeWidth={2.2}
      />
      <line x1={54} y1={90} x2={182} y2={90} stroke={SLATE} strokeWidth={2.4} strokeLinecap="round" />

      {reds.map((b, i) => (
        <circle key={`r-${i}`} cx={b.cx} cy={b.cy} r={11} fill={ROSE} stroke={DARK_ROSE} strokeWidth={1.3} />
      ))}
      {blues.map((b, i) => (
        <circle key={`b-${i}`} cx={b.cx} cy={b.cy} r={11} fill={INDIGO} stroke={DARK_INDIGO} strokeWidth={1.3} />
      ))}

      <text x={118} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        N = 8 golyó
      </text>

      {/* Nyíl */}
      <line x1={188} y1={146} x2={232} y2={146} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="232,140 244,146 232,152" fill={PURPLE} />
      <text x={212} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        2 húzás
      </text>

      {/* Képletkártya */}
      <rect x={252} y={56} width={206} height={154} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={355} y={80} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Kombinatorikus számítás
      </text>
      <text x={268} y={106} fontSize={11.5} fill={SLATE}>
        Összes eset: C(8; 2) = 28
      </text>
      <text x={268} y={132} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        2 piros: C(5; 2) = 10 → P = 10/28
      </text>
      <text x={268} y={158} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        1 piros, 1 kék: 5 · 3 = 15 → P = 15/28
      </text>
      <text x={268} y={184} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        2 kék: C(3; 2) = 3 → P = 3/28
      </text>
      <text x={355} y={203} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Ellenőrzés: 10/28 + 15/28 + 3/28 = 1
      </text>
    </svg>
  );
}

/** 7. Egyenlő esélyűség csapdája: 2 azonos vs 2 megkülönböztethető érme / kocka. */
export function DistinguishableDiceTrapFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 226"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Összehasonlítás két érme feldobásánál: hibás 3 nem egyenlő esélyű eset kontra helyes 4 egyenlő esélyű rendezett pár"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Az egyenlő esélyűség csapdája (2 pénzérme feldobása)
      </text>

      {/* Bal oldal: HIBÁS */}
      <rect x={22} y={40} width={206} height={168} rx={12} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={125} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        ✗ HIBÁS (sorrend nélkül)
      </text>
      <text x={125} y={82} textAnchor="middle" fontSize={11} fill={SLATE}>
        „3 eset: 2 fej, 1 fej–1 írás, 2 írás”
      </text>

      <rect x={42} y={96} width={166} height={24} rx={5} fill="#ffffff" stroke={ROSE} strokeWidth={1} />
      <text x={125} y={112} textAnchor="middle" fontSize={11} fill={SLATE}>
        FF  |  1F–1Í  |  ÍÍ
      </text>

      <text x={125} y={144} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        NEM egyenlő esélyűek!
      </text>
      <text x={125} y={166} textAnchor="middle" fontSize={11} fill={SLATE}>
        P(1 fej, 1 írás) ≠ 1/3
      </text>
      <text x={125} y={190} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Az „1F–1Í” kétszer valószínűbb!
      </text>

      {/* Jobb oldal: HELYES */}
      <rect x={252} y={40} width={206} height={168} rx={12} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
      <text x={355} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        ✓ HELYES (megkülönböztetve)
      </text>
      <text x={355} y={82} textAnchor="middle" fontSize={11} fill={SLATE}>
        1. érme (piros) és 2. érme (kék):
      </text>

      <rect x={270} y={96} width={170} height={24} rx={5} fill="#ffffff" stroke={EMERALD} strokeWidth={1} />
      <text x={355} y={112} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        (F,F) | (F,Í) | (Í,F) | (Í,Í)
      </text>

      <text x={355} y={144} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        4 egyenlő esélyű elemi esemény
      </text>
      <text x={355} y={166} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        P(1 fej, 1 írás) = 2/4 = 1/2
      </text>
      <text x={355} y={190} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Azonos tárgyakat is színezz képzeletben!
      </text>
    </svg>
  );
}

/** 8. Kolmogorov-axiómák és az összeadási tétel (P(A ∪ B) = P(A) + P(B) - P(A ∩ B)) Venn-diagramja. */
export function AxiomsAdditionVennFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 480 238"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Venn-diagram két egymást metsző A és B eseményről az összeadási tétel szemléltetésére"
    >
      <text x={240} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Az összeadási tétel: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
      </text>

      {/* Ω keret */}
      <rect x={36} y={36} width={408} height={158} rx={14} fill="#f8fafc" stroke={SLATE} strokeWidth={1.6} />
      <text x={52} y={56} fontSize={12} fontWeight={700} fill={SLATE}>
        Ω  (P(Ω) = 1)
      </text>

      {/* A és B körök */}
      <circle cx={194} cy={118} r={62} fill={LILAC} fillOpacity={0.72} stroke={PURPLE} strokeWidth={2} />
      <circle cx={286} cy={118} r={62} fill={INDIGO_BG} fillOpacity={0.72} stroke={INDIGO} strokeWidth={2} />

      {/* Feliratok */}
      <text x={156} y={114} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        A \ B
      </text>
      <text x={156} y={132} textAnchor="middle" fontSize={10.5} fill={DARK_PURPLE}>
        csak A
      </text>

      <text x={240} y={114} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        A ∩ B
      </text>
      <text x={240} y={132} textAnchor="middle" fontSize={10} fontWeight={600} fill={DARK_ROSE}>
        kétszer számolva!
      </text>

      <text x={324} y={114} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        B \ A
      </text>
      <text x={324} y={132} textAnchor="middle" fontSize={10.5} fill={DARK_INDIGO}>
        csak B
      </text>

      <text x={392} y={178} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        (A ∪ B) komplementere
      </text>

      {/* Alsó megjegyzés */}
      <text x={240} y={218} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Ha A ∩ B = ∅ (kizáró események), akkor P(A ∪ B) = P(A) + P(B).
      </text>
    </svg>
  );
}
