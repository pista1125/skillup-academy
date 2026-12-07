const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Kézfogás-tétel és a páratlan fokú csúcsok párossága (6 csúcs, 7 él) */
export function HandshakingOddParityFigure() {
  const nodes = [
    { id: 'A', x: 100, y: 55, deg: 3, odd: true },
    { id: 'B', x: 55, y: 145, deg: 2, odd: false },
    { id: 'C', x: 155, y: 145, deg: 3, odd: true },
    { id: 'D', x: 205, y: 55, deg: 2, odd: false },
    { id: 'E', x: 255, y: 145, deg: 3, odd: true },
    { id: 'F', x: 325, y: 95, deg: 1, odd: true },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [2, 4],
    [3, 4],
    [4, 5],
  ];

  return (
    <svg
      viewBox="0 0 540 215"
      className="w-full max-w-[540px] h-auto"
      role="img"
      aria-label="Kézfogás-tétel és a páratlan fokú csúcsok párossága egy 6 csúcsú, 7 élű egyszerű gráfon"
    >
      <rect x="8" y="8" width="350" height="198" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      {edges.map(([i, j], idx) => (
        <line
          key={idx}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke={SLATE}
          strokeWidth="2.2"
        />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="17"
            fill={n.odd ? ROSE_BG : INDIGO_BG}
            stroke={n.odd ? ROSE : INDIGO}
            strokeWidth="2.4"
          />
          <text
            x={n.x}
            y={n.y + 5}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill={n.odd ? ROSE : DARK_INDIGO}
          >
            {n.deg}
          </text>
          <text
            x={n.x}
            y={n.y - 22}
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill={MUTED}
          >
            {n.id}
          </text>
        </g>
      ))}

      {/* Összegző panel */}
      <rect x="372" y="18" width="160" height="178" rx="10" fill={LILAC} stroke={PURPLE} strokeWidth="1.2" />
      <text x="452" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        Kézfogás-tétel
      </text>
      <text x="386" y="68" fontSize="11.5" fill={SLATE}>
        Élek száma: e = 7
      </text>
      <text x="386" y="88" fontSize="11.5" fill={SLATE}>
        Fokszámok összege:
      </text>
      <text x="386" y="106" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        3+2+3+2+3+1 = 14 = 2·7
      </text>

      <line x1="386" y1="120" x2="518" y2="120" stroke={PURPLE} strokeWidth="0.8" strokeDasharray="3 3" />

      <circle cx="394" cy="140" r="6" fill={ROSE_BG} stroke={ROSE} strokeWidth="2" />
      <text x="406" y="144" fontSize="11.5" fontWeight="600" fill={ROSE}>
        Páratlan fokú: 4 db
      </text>
      <circle cx="394" cy="164" r="6" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
      <text x="406" y="168" fontSize="11.5" fontWeight="600" fill={DARK_INDIGO}>
        Páros fokú: 2 db
      </text>
      <text x="452" y="188" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        (4 páros szám!)
      </text>
    </svg>
  );
}

/** 2. Két azonos fokszámú csúcs tétele – skatulyaelv n = 5 csúcsra */
export function SameDegreePigeonholeFigure() {
  const boxesLeft = [
    { deg: '0', disabled: false },
    { deg: '1', disabled: false },
    { deg: '2', disabled: false },
    { deg: '3', disabled: false },
    { deg: '4', disabled: true },
  ];
  const boxesRight = [
    { deg: '0', disabled: true },
    { deg: '1', disabled: false },
    { deg: '2', disabled: false },
    { deg: '3', disabled: false },
    { deg: '4', disabled: false },
  ];

  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-[560px] h-auto"
      role="img"
      aria-label="Skatulyaelv 5 csúcsú egyszerű gráfban: a 0 és a 4 fokszám nem fordulhat elő egyszerre, ezért legfeljebb 4 skatulya van az 5 csúcsra"
    >
      {/* Bal panel */}
      <rect x="10" y="12" width="260" height="196" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="140" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        1. eset: Van 0 fokú csúcs
      </text>
      <text x="140" y="54" textAnchor="middle" fontSize="11" fill={MUTED}>
        Ekkor senki sem köthető össze mind a 4 másikkal
      </text>

      {boxesLeft.map((b, i) => {
        const x = 24 + i * 47;
        return (
          <g key={b.deg}>
            <rect
              x={x}
              y="74"
              width="38"
              height="44"
              rx="7"
              fill={b.disabled ? ROSE_BG : LILAC}
              stroke={b.disabled ? ROSE : PURPLE}
              strokeWidth="1.8"
              strokeDasharray={b.disabled ? '4 3' : undefined}
            />
            <text
              x={x + 19}
              y="101"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill={b.disabled ? ROSE : DARK_PURPLE}
            >
              {b.deg}
            </text>
            {b.disabled && (
              <line x1={x + 5} y1="79" x2={x + 33} y2="113" stroke={ROSE} strokeWidth="2.2" />
            )}
          </g>
        );
      })}

      <text x="140" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INDIGO}>
        5 csúcs → legfeljebb 4 skatulya {'{0, 1, 2, 3}'}
      </text>
      <text x="140" y="164" textAnchor="middle" fontSize="11" fill={SLATE}>
        A 4-es fokszám kizárt!
      </text>
      <rect x="52" y="176" width="176" height="22" rx="6" fill={INDIGO_BG} />
      <text x="140" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_INDIGO}>
        Skatulyaelv ⇒ van két egyforma!
      </text>

      {/* Jobb panel */}
      <rect x="290" y="12" width="260" height="196" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="420" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        2. eset: Nincs 0 fokú csúcs
      </text>
      <text x="420" y="54" textAnchor="middle" fontSize="11" fill={MUTED}>
        Ekkor minden csúcs foka legalább 1
      </text>

      {boxesRight.map((b, i) => {
        const x = 304 + i * 47;
        return (
          <g key={b.deg}>
            <rect
              x={x}
              y="74"
              width="38"
              height="44"
              rx="7"
              fill={b.disabled ? ROSE_BG : INDIGO_BG}
              stroke={b.disabled ? ROSE : INDIGO}
              strokeWidth="1.8"
              strokeDasharray={b.disabled ? '4 3' : undefined}
            />
            <text
              x={x + 19}
              y="101"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill={b.disabled ? ROSE : DARK_INDIGO}
            >
              {b.deg}
            </text>
            {b.disabled && (
              <line x1={x + 5} y1="79" x2={x + 33} y2="113" stroke={ROSE} strokeWidth="2.2" />
            )}
          </g>
        );
      })}

      <text x="420" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={PURPLE}>
        5 csúcs → legfeljebb 4 skatulya {'{1, 2, 3, 4}'}
      </text>
      <text x="420" y="164" textAnchor="middle" fontSize="11" fill={SLATE}>
        A 0-s fokszám kizárt!
      </text>
      <rect x="332" y="176" width="176" height="22" rx="6" fill={LILAC} />
      <text x="420" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_PURPLE}>
        Skatulyaelv ⇒ van két egyforma!
      </text>
    </svg>
  );
}

/** 3. Leghosszabb út végpontja levél – indirekt bizonyítás ábrája */
export function LongestPathLeafFigure() {
  const path = [
    { label: 'v₁', x: 55, y: 115 },
    { label: 'v₂', x: 140, y: 115 },
    { label: 'v₃', x: 225, y: 115 },
    { label: 'v₄', x: 310, y: 115 },
    { label: 'vₖ', x: 395, y: 115 },
  ];

  return (
    <svg
      viewBox="0 0 540 215"
      className="w-full max-w-[540px] h-auto"
      role="img"
      aria-label="A leghosszabb út végpontja levél: ha lenne másik szomszédja, vagy hosszabb út, vagy kör keletkezne"
    >
      <rect x="8" y="8" width="524" height="198" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />

      {/* Leghosszabb út élei */}
      <line x1="55" y1="115" x2="225" y2="115" stroke={INDIGO} strokeWidth="3.2" />
      <line x1="225" y1="115" x2="310" y2="115" stroke={INDIGO} strokeWidth="3.2" strokeDasharray="6 4" />
      <line x1="310" y1="115" x2="395" y2="115" stroke={INDIGO} strokeWidth="3.2" />

      {/* Lehetetlen (a): új csúcs w */}
      <line x1="395" y1="115" x2="480" y2="115" stroke={ROSE} strokeWidth="2.4" strokeDasharray="5 4" />
      <circle cx="480" cy="115" r="15" fill={ROSE_BG} stroke={ROSE} strokeWidth="2" strokeDasharray="4 3" />
      <text x="480" y="120" textAnchor="middle" fontSize="13" fontWeight="700" fill={ROSE}>
        w
      </text>
      <text x="458" y="155" textAnchor="middle" fontSize="11" fontWeight="700" fill={ROSE}>
        (a) Hosszabb út!
      </text>
      <text x="458" y="170" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        (ellentmondás)
      </text>

      {/* Lehetetlen (b): visszaél v2-be -> kör */}
      <path
        d="M 395 98 Q 268 18 140 98"
        fill="none"
        stroke={ROSE}
        strokeWidth="2.4"
        strokeDasharray="5 4"
      />
      <text x="268" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ROSE}>
        (b) Kör keletkezne! (ellentmondás)
      </text>

      {/* Út csúcsai */}
      {path.map((p, idx) => (
        <g key={p.label}>
          <circle
            cx={p.x}
            cy={p.y}
            r="16"
            fill={idx === 0 || idx === path.length - 1 ? LILAC : INDIGO_BG}
            stroke={idx === 0 || idx === path.length - 1 ? PURPLE : INDIGO}
            strokeWidth="2.4"
          />
          <text
            x={p.x}
            y={p.y + 5}
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="700"
            fill={idx === 0 || idx === path.length - 1 ? DARK_PURPLE : DARK_INDIGO}
          >
            {p.label}
          </text>
        </g>
      ))}

      <text x="195" y="160" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={DARK_INDIGO}>
        Leghosszabb út a fában (mindkét végpontja levél: d(v₁) = d(vₖ) = 1)
      </text>
      <text x="195" y="180" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Ha n ≥ 2, akkor a két végpont különböző ⇒ minden fában van legalább 2 levél
      </text>
    </svg>
  );
}

/** 4. Teljes indukció fák élszámára: levél levágása */
export function TreeLeafInductionFigure() {
  const leftNodes = [
    { id: '1', x: 70, y: 65 },
    { id: '2', x: 135, y: 115 },
    { id: '3', x: 70, y: 165 },
    { id: '4', x: 205, y: 115 },
    { id: '5', x: 205, y: 55 },
    { id: 'v', x: 265, y: 155, leaf: true },
  ];
  const leftEdges: [number, number, boolean][] = [
    [0, 1, false],
    [2, 1, false],
    [1, 3, false],
    [3, 4, false],
    [3, 5, true],
  ];

  const dx = 285;

  return (
    <svg
      viewBox="0 0 560 215"
      className="w-full max-w-[560px] h-auto"
      role="img"
      aria-label="Teljes indukciós lépés: a 6 csúcsú fából a v levél és az e él elhagyásával 5 csúcsú, 4 élű fa marad"
    >
      {/* Bal doboz: n csúcsú fa */}
      <rect x="8" y="10" width="275" height="195" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="145" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        n = 6 csúcsú fa (e = 5 él)
      </text>

      {leftEdges.map(([i, j, isCut], idx) => (
        <line
          key={idx}
          x1={leftNodes[i].x}
          y1={leftNodes[i].y}
          x2={leftNodes[j].x}
          y2={leftNodes[j].y}
          stroke={isCut ? ROSE : INDIGO}
          strokeWidth={isCut ? '2.8' : '2.4'}
          strokeDasharray={isCut ? '5 3' : undefined}
        />
      ))}
      <text x="242" y="128" fontSize="11" fontWeight="700" fill={ROSE}>
        e
      </text>

      {leftNodes.map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="14"
            fill={n.leaf ? ROSE_BG : INDIGO_BG}
            stroke={n.leaf ? ROSE : INDIGO}
            strokeWidth="2.2"
          />
          <text
            x={n.x}
            y={n.y + 4.5}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={n.leaf ? ROSE : DARK_INDIGO}
          >
            {n.id}
          </text>
        </g>
      ))}
      <text x="245" y="186" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={ROSE}>
        levél levágása
      </text>

      {/* Nyíl */}
      <line x1="290" y1="108" x2="328" y2="108" stroke={PURPLE} strokeWidth="2.6" />
      <polygon points="328,102 339,108 328,114" fill={PURPLE} />
      <text x="312" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_PURPLE}>
        −1 csúcs
      </text>
      <text x="312" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_PURPLE}>
        −1 él
      </text>

      {/* Jobb doboz: n-1 csúcsú fa */}
      <rect x="346" y="10" width="206" height="195" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="449" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        n−1 = 5 csúcsú fa (4 él)
      </text>

      {leftEdges
        .filter(([, , isCut]) => !isCut)
        .map(([i, j], idx) => (
          <line
            key={idx}
            x1={leftNodes[i].x + dx + 25}
            y1={leftNodes[i].y}
            x2={leftNodes[j].x + dx + 25}
            y2={leftNodes[j].y}
            stroke={INDIGO}
            strokeWidth="2.4"
          />
        ))}
      {leftNodes
        .filter((n) => !n.leaf)
        .map((n) => (
          <g key={n.id}>
            <circle
              cx={n.x + dx + 25}
              cy={n.y}
              r="14"
              fill={INDIGO_BG}
              stroke={INDIGO}
              strokeWidth="2.2"
            />
            <text
              x={n.x + dx + 25}
              y={n.y + 4.5}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={DARK_INDIGO}
            >
              {n.id}
            </text>
          </g>
        ))}
      <text x="449" y="186" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Összefüggő és körmentes maradt!
      </text>
    </svg>
  );
}

/** 5. Minimális összefüggő vs. maximális körmentes gráf (5 csúcsú fa) */
export function TreeEquivalenceFigure() {
  const baseNodes = [
    { x: 45, y: 75 },
    { x: 90, y: 120 },
    { x: 45, y: 160 },
    { x: 138, y: 95 },
    { x: 138, y: 155 },
  ];
  const baseEdges: [number, number][] = [
    [0, 1],
    [2, 1],
    [1, 3],
    [3, 4],
  ];

  const panels = [
    { title: '1 él elhagyása', sub: 'Szétesik (nem összefüggő)', ox: 10, mode: 'cut' as const },
    { title: 'Fa (n = 5, e = 4)', sub: 'Összefüggő és körmentes', ox: 196, mode: 'tree' as const },
    { title: '1 él hozzáadása', sub: 'Kör keletkezik!', ox: 382, mode: 'add' as const },
  ];

  return (
    <svg
      viewBox="0 0 568 215"
      className="w-full max-w-[568px] h-auto"
      role="img"
      aria-label="A fa egyszerre minimális összefüggő és maximális körmentes gráf: él törlése szétszakítja, él hozzáadása kört hoz létre"
    >
      {panels.map((p) => (
        <g key={p.title}>
          <rect
            x={p.ox}
            y="10"
            width="176"
            height="195"
            rx="12"
            fill={p.mode === 'tree' ? LILAC : '#f8fafc'}
            stroke={p.mode === 'tree' ? PURPLE : GRID}
            strokeWidth={p.mode === 'tree' ? '1.8' : '1.2'}
          />
          <text
            x={p.ox + 88}
            y="32"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={p.mode === 'tree' ? DARK_PURPLE : SLATE}
          >
            {p.title}
          </text>

          {baseEdges.map(([i, j], idx) => {
            const isCutEdge = p.mode === 'cut' && idx === 2;
            const x1 = p.ox + baseNodes[i].x;
            const y1 = baseNodes[i].y;
            const x2 = p.ox + baseNodes[j].x;
            const y2 = baseNodes[j].y;
            return (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isCutEdge ? ROSE : INDIGO}
                  strokeWidth="2.3"
                  strokeDasharray={isCutEdge ? '4 4' : undefined}
                  opacity={isCutEdge ? 0.5 : 1}
                />
                {isCutEdge && (
                  <g stroke={ROSE} strokeWidth="2.4">
                    <line x1={(x1 + x2) / 2 - 6} y1={(y1 + y2) / 2 - 6} x2={(x1 + x2) / 2 + 6} y2={(y1 + y2) / 2 + 6} />
                    <line x1={(x1 + x2) / 2 + 6} y1={(y1 + y2) / 2 - 6} x2={(x1 + x2) / 2 - 6} y2={(y1 + y2) / 2 + 6} />
                  </g>
                )}
              </g>
            );
          })}

          {p.mode === 'add' && (
            <line
              x1={p.ox + baseNodes[1].x}
              y1={baseNodes[1].y}
              x2={p.ox + baseNodes[4].x}
              y2={baseNodes[4].y}
              stroke={ROSE}
              strokeWidth="2.6"
              strokeDasharray="5 3"
            />
          )}

          {baseNodes.map((n, idx) => (
            <circle
              key={idx}
              cx={p.ox + n.x}
              cy={n.y}
              r="9"
              fill={p.mode === 'tree' ? '#ffffff' : INDIGO_BG}
              stroke={p.mode === 'tree' ? PURPLE : INDIGO}
              strokeWidth="2"
            />
          ))}

          <text
            x={p.ox + 88}
            y="190"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill={p.mode === 'tree' ? DARK_PURPLE : ROSE}
          >
            {p.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 6. G vagy komplementere összefüggő (5 csúcs, 2 komponens) */
export function GraphOrComplementConnectedFigure() {
  const nodes = [
    { id: '1', x: 75, y: 68, comp: 1 },
    { id: '2', x: 50, y: 145, comp: 1 },
    { id: '3', x: 118, y: 145, comp: 1 },
    { id: '4', x: 205, y: 78, comp: 2 },
    { id: '5', x: 215, y: 148, comp: 2 },
  ];
  const gEdges: [number, number][] = [
    [0, 1],
    [1, 2],
    [3, 4],
  ];
  // Komplementer élek: (0,2) + az összes keresztél {0,1,2} x {3,4}
  const crossEdges: [number, number][] = [
    [0, 3],
    [0, 4],
    [1, 3],
    [1, 4],
    [2, 3],
    [2, 4],
  ];
  const ox = 288;

  return (
    <svg
      viewBox="0 0 560 215"
      className="w-full max-w-[560px] h-auto"
      role="img"
      aria-label="Ha G nem összefüggő, akkor a komplementer gráfban minden két komponens között van keresztél, ezért a komplementer összefüggő"
    >
      {/* Bal: G nem összefüggő */}
      <rect x="8" y="10" width="260" height="195" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="138" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
        G nem összefüggő
      </text>
      <rect x="26" y="45" width="114" height="125" rx="12" fill={LILAC} opacity="0.55" stroke={PURPLE} strokeDasharray="4 3" />
      <rect x="176" y="52" width="70" height="118" rx="12" fill={INDIGO_BG} opacity="0.6" stroke={INDIGO} strokeDasharray="4 3" />
      <text x="83" y="188" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={DARK_PURPLE}>
        C₁ komponens
      </text>
      <text x="211" y="188" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={DARK_INDIGO}>
        C₂ komponens
      </text>

      {gEdges.map(([i, j], idx) => (
        <line key={idx} x1={nodes[i].x} y1={nodes[i].y} x2={nodes[j].x} y2={nodes[j].y} stroke={SLATE} strokeWidth="2.4" />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="13" fill="#ffffff" stroke={n.comp === 1 ? PURPLE : INDIGO} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4.5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
            {n.id}
          </text>
        </g>
      ))}

      {/* Jobb: G-komplementer összefüggő */}
      <rect x="292" y="10" width="260" height="195" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="422" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        Ḡ összefüggő (minden keresztél megvan!)
      </text>

      {/* (0,2) belső komplementer él */}
      <line
        x1={nodes[0].x + ox}
        y1={nodes[0].y}
        x2={nodes[2].x + ox}
        y2={nodes[2].y}
        stroke={MUTED}
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />
      {/* Összes keresztél */}
      {crossEdges.map(([i, j], idx) => (
        <line
          key={idx}
          x1={nodes[i].x + ox}
          y1={nodes[i].y}
          x2={nodes[j].x + ox}
          y2={nodes[j].y}
          stroke={PURPLE}
          strokeWidth="2"
          opacity="0.85"
        />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x + ox} cy={n.y} r="13" fill={n.comp === 1 ? LILAC : INDIGO_BG} stroke={n.comp === 1 ? PURPLE : INDIGO} strokeWidth="2.2" />
          <text x={n.x + ox} y={n.y + 4.5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
            {n.id}
          </text>
        </g>
      ))}
      <text x="422" y="188" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={DARK_PURPLE}>
        Bármely két csúcs elérhető legfeljebb 2 lépésben!
      </text>
    </svg>
  );
}

/** 7. Kétszínű K₆ egyszínű háromszöge (Ramsey R(3,3) = 6) */
export function RamseyK6Figure() {
  const cx = 135;
  const cy = 112;
  const r = 74;
  const pts = Array.from({ length: 6 }, (_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
    return {
      label: `v${i + 1}`,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  });

  // v1-ből induló élek: v2, v3, v4 piros; v5, v6 indigó
  const v1Red = [1, 2, 3];
  const v1Indigo = [4, 5];

  return (
    <svg
      viewBox="0 0 550 225"
      className="w-full max-w-[550px] h-auto"
      role="img"
      aria-label="A 6 csúcsú teljes gráf kétszínezésében v1-ből legalább 3 azonos színű él indul ki, így v2, v3, v4 között vagy piros, vagy kék háromszög alakul ki"
    >
      <rect x="8" y="8" width="256" height="208" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />

      {/* v2, v3, v4 közötti háromszög (kék/szaggatott) */}
      <polygon
        points={`${pts[1].x},${pts[1].y} ${pts[2].x},${pts[2].y} ${pts[3].x},${pts[3].y}`}
        fill={INDIGO_BG}
        fillOpacity="0.45"
        stroke={INDIGO}
        strokeWidth="2.4"
        strokeDasharray="5 3"
      />

      {/* v1-ből induló 2 indigó él */}
      {v1Indigo.map((j) => (
        <line key={j} x1={pts[0].x} y1={pts[0].y} x2={pts[j].x} y2={pts[j].y} stroke={INDIGO} strokeWidth="1.8" opacity="0.55" />
      ))}

      {/* v1-ből induló 3 piros él */}
      {v1Red.map((j) => (
        <line key={j} x1={pts[0].x} y1={pts[0].y} x2={pts[j].x} y2={pts[j].y} stroke={ROSE} strokeWidth="2.8" />
      ))}

      {pts.map((p, idx) => (
        <g key={p.label}>
          <circle
            cx={p.x}
            cy={p.y}
            r="14"
            fill={idx === 0 ? ROSE_BG : idx <= 3 ? LILAC : '#ffffff'}
            stroke={idx === 0 ? ROSE : idx <= 3 ? PURPLE : MUTED}
            strokeWidth="2.2"
          />
          <text
            x={p.x}
            y={p.y + 4.5}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill={idx === 0 ? ROSE : DARK_INDIGO}
          >
            {p.label}
          </text>
        </g>
      ))}

      {/* Magyarázó doboz */}
      <rect x="278" y="14" width="262" height="196" rx="12" fill={LILAC} stroke={PURPLE} strokeWidth="1.2" />
      <text x="409" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        Skatulyaelv + 2 eset (K₆)
      </text>
      <text x="292" y="64" fontSize="11.5" fill={SLATE}>
        1. v₁-ből 5 él indul, 2 szín van ⇒
      </text>
      <text x="304" y="82" fontSize="11.5" fontWeight="700" fill={ROSE}>
        legalább 3 azonos színű (pl. piros)
      </text>
      <text x="292" y="108" fontSize="11.5" fill={SLATE}>
        2. Nézzük a v₂, v₃, v₄ háromszöget:
      </text>
      <text x="304" y="130" fontSize="11.2" fontWeight="600" fill={ROSE}>
        • Ha bármelyik éle piros ⇒
      </text>
      <text x="316" y="146" fontSize="11" fill={SLATE}>
        v₁-gyel együtt PIROS háromszög!
      </text>
      <text x="304" y="170" fontSize="11.2" fontWeight="600" fill={DARK_INDIGO}>
        • Ha egyik sem piros ⇒
      </text>
      <text x="316" y="186" fontSize="11" fill={SLATE}>
        mindhárom kék ⇒ KÉK háromszög!
      </text>
    </svg>
  );
}

/** 8. Fokszámsorozat megvalósíthatósága: (3,3,2,2,2) vs (4,4,2,2,0) */
export function DegreeSequenceRealizabilityFigure() {
  const nodes = [
    { id: 'A', x: 75, y: 65, deg: 3 },
    { id: 'B', x: 185, y: 65, deg: 3 },
    { id: 'C', x: 130, y: 112, deg: 2 },
    { id: 'D', x: 75, y: 158, deg: 2 },
    { id: 'E', x: 185, y: 158, deg: 2 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 4],
    [3, 4],
  ];

  return (
    <svg
      viewBox="0 0 560 215"
      className="w-full max-w-[560px] h-auto"
      role="img"
      aria-label="Fokszámsorozatok összehasonlítása: a (3,3,2,2,2) megvalósítható egyszerű gráffal, míg a (4,4,2,2,0) lehetetlen"
    >
      {/* Bal: megvalósítható */}
      <rect x="8" y="10" width="256" height="195" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="136" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        (3, 3, 2, 2, 2) – Megvalósítható ✓
      </text>

      {edges.map(([i, j], idx) => (
        <line key={idx} x1={nodes[i].x} y1={nodes[i].y} x2={nodes[j].x} y2={nodes[j].y} stroke={INDIGO} strokeWidth="2.3" />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="14" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4.5} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
            {n.deg}
          </text>
        </g>
      ))}
      <text x="136" y="191" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Összeg = 12 (páros), van 5 csúcsú, 6 élű gráf
      </text>

      {/* Jobb: lehetetlen */}
      <rect x="282" y="10" width="270" height="195" rx="12" fill="#fff1f2" stroke={ROSE} strokeWidth="1.3" />
      <text x="417" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={ROSE}>
        (4, 4, 2, 2, 0) – Lehetetlen! ✗
      </text>
      <text x="417" y="56" textAnchor="middle" fontSize="11.2" fill={SLATE}>
        Fokszámösszeg = 12 (páros) – mégsem létezik!
      </text>

      {/* 5 csúcs rajza: két 4-es és egy 0-s konfliktusa */}
      {[
        { x: 322, y: 112, deg: '4', bad: true },
        { x: 370, y: 112, deg: '4', bad: true },
        { x: 418, y: 112, deg: '2', bad: false },
        { x: 466, y: 112, deg: '2', bad: false },
        { x: 514, y: 112, deg: '0', bad: true },
      ].map((c, idx) => (
        <g key={idx}>
          <circle
            cx={c.x}
            cy={c.y}
            r="16"
            fill={c.bad ? ROSE_BG : '#ffffff'}
            stroke={c.bad ? ROSE : MUTED}
            strokeWidth="2.2"
          />
          <text x={c.x} y={c.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={c.bad ? ROSE : SLATE}>
            {c.deg}
          </text>
        </g>
      ))}
      <path d="M 322 92 Q 418 65 514 92" fill="none" stroke={ROSE} strokeWidth="2" strokeDasharray="4 3" />
      <text x="418" y="158" textAnchor="middle" fontSize="11" fontWeight="700" fill={ROSE}>
        A 4 fokú csúcsnak mindenkihez kapcsolódnia kell,
      </text>
      <text x="418" y="175" textAnchor="middle" fontSize="11" fontWeight="700" fill={ROSE}>
        így nem lehet 0 fokú (izolált) csúcs!
      </text>
      <text x="418" y="194" textAnchor="middle" fontSize="10.2" fill={MUTED}>
        A páros összeg csak szükséges, nem elégséges feltétel!
      </text>
    </svg>
  );
}
