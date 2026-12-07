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

/** 1. 6 csúcsú egyszerű gráf (8 él), fokszámok és paritás nélkül */
export function QuizHandshakingGraphFigure() {
  const nodes = [
    { id: 'A', x: 65, y: 95 },
    { id: 'B', x: 150, y: 42 },
    { id: 'C', x: 150, y: 148 },
    { id: 'D', x: 255, y: 42 },
    { id: 'E', x: 255, y: 148 },
    { id: 'F', x: 340, y: 95 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 4],
    [3, 5],
    [4, 5],
  ];

  return (
    <svg
      viewBox="0 0 405 190"
      className="w-full max-w-[405px] h-auto"
      role="img"
      aria-label="Hat csúcsú egyszerű gráf A, B, C, D, E, F csúcsokkal"
    >
      <rect x="6" y="6" width="393" height="178" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      {edges.map(([i, j], idx) => (
        <line
          key={idx}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke={SLATE}
          strokeWidth="2.4"
        />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="15" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 2. Skatulyaelv n = 7 csúcsra – a 0 és a 6 konfliktusát kérdezi */
export function QuizPigeonholeBoxesFigure() {
  const vals = ['0', '1', '2', '3', '4', '5', '6'];

  return (
    <svg
      viewBox="0 0 430 150"
      className="w-full max-w-[430px] h-auto"
      role="img"
      aria-label="Hét csúcsú egyszerű gráf lehetséges fokszámai 0-tól 6-ig, a 0 és a 6 közötti összefüggés kérdőjellel"
    >
      <rect x="6" y="6" width="418" height="138" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="215" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        n = 7 csúcsú egyszerű gráf lehetséges fokszámai
      </text>

      {vals.map((v, i) => {
        const x = 28 + i * 54;
        const extreme = i === 0 || i === 6;
        return (
          <g key={v}>
            <rect
              x={x}
              y="56"
              width="42"
              height="42"
              rx="8"
              fill={extreme ? LILAC : '#ffffff'}
              stroke={extreme ? PURPLE : MUTED}
              strokeWidth="2"
            />
            <text x={x + 21} y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill={extreme ? DARK_PURPLE : SLATE}>
              {v}
            </text>
          </g>
        );
      })}

      <path d="M 49 104 Q 215 138 373 104" fill="none" stroke={ROSE} strokeWidth="2" strokeDasharray="5 3" />
      <text x="215" y="132" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ROSE}>
        Szerepelhet egyszerre? (?)
      </text>
    </svg>
  );
}

/** 3. Fa belső csúcsai (fokszámok: 3, 4, 3), ismeretlen számú levéllel */
export function QuizTreeLeavesSchemaFigure() {
  return (
    <svg
      viewBox="0 0 420 165"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label="Három belső csúcsú fa sémája, a belső csúcsok fokszáma 3, 4 és 3, a levelek száma ismeretlen"
    >
      <rect x="6" y="6" width="408" height="153" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <text x="210" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        Fa belső csúcsai: fokszámok 3, 4, 3 — levelek száma = ?
      </text>

      {/* Belső élek */}
      <line x1="115" y1="88" x2="210" y2="88" stroke={INDIGO} strokeWidth="2.8" />
      <line x1="210" y1="88" x2="305" y2="88" stroke={INDIGO} strokeWidth="2.8" />

      {/* Szaggatott levelek felé mutató csonkok */}
      <line x1="115" y1="88" x2="55" y2="55" stroke={MUTED} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="115" y1="88" x2="55" y2="122" stroke={MUTED} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="210" y1="88" x2="210" y2="42" stroke={MUTED} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="210" y1="88" x2="210" y2="134" stroke={MUTED} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="305" y1="88" x2="365" y2="55" stroke={MUTED} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="305" y1="88" x2="365" y2="122" stroke={MUTED} strokeWidth="2" strokeDasharray="4 3" />

      {[
        { x: 115, deg: '3' },
        { x: 210, deg: '4' },
        { x: 305, deg: '3' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy="88" r="18" fill={LILAC} stroke={PURPLE} strokeWidth="2.4" />
          <text x={n.x} y="93" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_PURPLE}>
            {n.deg}
          </text>
        </g>
      ))}

      <rect x="135" y="132" width="150" height="20" rx="6" fill={ROSE_BG} />
      <text x="210" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill={ROSE}>
        Minden más csúcs levél (d = 1)
      </text>
    </svg>
  );
}

/** 4. Erdő paraméterei (n = 14, e = 10, c = ?) */
export function QuizForestSchemaFigure() {
  return (
    <svg
      viewBox="0 0 420 140"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label="Körmentes gráf sémája: 14 csúcs, 10 él, a komponensek száma ismeretlen"
    >
      <rect x="6" y="6" width="408" height="128" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      <rect x="24" y="28" width="110" height="84" rx="10" fill={LILAC} stroke={PURPLE} strokeWidth="1.6" />
      <text x="79" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Csúcsok
      </text>
      <text x="79" y="88" textAnchor="middle" fontSize="17" fontWeight="700" fill={PURPLE}>
        n = 14
      </text>

      <rect x="155" y="28" width="110" height="84" rx="10" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
      <text x="210" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        Élek (körmentes)
      </text>
      <text x="210" y="88" textAnchor="middle" fontSize="17" fontWeight="700" fill={INDIGO}>
        e = 10
      </text>

      <rect x="286" y="28" width="110" height="84" rx="10" fill={ROSE_BG} stroke={ROSE} strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="341" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={ROSE}>
        Komponensek
      </text>
      <text x="341" y="88" textAnchor="middle" fontSize="17" fontWeight="700" fill={ROSE}>
        c = ?
      </text>
    </svg>
  );
}

/** 5. K₆ egy csúcsából induló 5 él, két színnel színezve */
export function QuizRamseyStarFigure() {
  const targets = [
    { label: 'v₂', x: 75, y: 122 },
    { label: 'v₃', x: 140, y: 138 },
    { label: 'v₄', x: 210, y: 142 },
    { label: 'v₅', x: 280, y: 138 },
    { label: 'v₆', x: 345, y: 122 },
  ];

  return (
    <svg
      viewBox="0 0 420 175"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label="A K6 teljes gráf v1 csúcsából kiinduló 5 él két színnel színezve"
    >
      <rect x="6" y="6" width="408" height="163" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.2" />
      {targets.map((t) => (
        <line
          key={t.label}
          x1="210"
          y1="44"
          x2={t.x}
          y2={t.y}
          stroke={SLATE}
          strokeWidth="2.2"
          strokeDasharray="5 3"
        />
      ))}
      <circle cx="210" cy="44" r="16" fill={LILAC} stroke={PURPLE} strokeWidth="2.4" />
      <text x="210" y="49" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        v₁
      </text>

      {targets.map((t) => (
        <g key={t.label}>
          <circle cx={t.x} cy={t.y} r="14" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
          <text x={t.x} y={t.y + 4.5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
            {t.label}
          </text>
        </g>
      ))}
      <text x="210" y="164" textAnchor="middle" fontSize="11" fontWeight="700" fill={MUTED}>
        5 él, 2 szín (piros / kék) — legalább hány azonos színű?
      </text>
    </svg>
  );
}
