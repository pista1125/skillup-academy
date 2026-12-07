import React from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Egyszerű gráf fokszámokkal és nem egyszerű gráf (hurokél, többszörös él). */
export const BasicAndNonSimpleGraph: React.FC = () => (
  <svg
    viewBox="0 0 560 220"
    className="w-full max-w-xl mx-auto"
    role="img"
    aria-label="Bal oldalon egyszerű gráf 5 csúccsal és fokszámaikkal, jobb oldalon nem egyszerű gráf hurokéllel és többszörös éllel"
  >
    {/* Bal panel: egyszerű gráf */}
    <rect x="8" y="8" width="264" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="140" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
      Egyszerű gráf
    </text>

    {/* Élek: A-B, A-C, B-C, B-D, C-E, D-E */}
    <g stroke={INDIGO} strokeWidth="2.5">
      <line x1="62" y1="88" x2="140" y2="66" />
      <line x1="62" y1="88" x2="104" y2="158" />
      <line x1="140" y1="66" x2="104" y2="158" />
      <line x1="140" y1="66" x2="218" y2="96" />
      <line x1="104" y1="158" x2="196" y2="168" />
      <line x1="218" y1="96" x2="196" y2="168" />
    </g>

    {/* Csúcsok és fokszámok */}
    {[
      { x: 62, y: 88, name: 'A', deg: 'd=2', dx: -26, dy: -6 },
      { x: 140, y: 66, name: 'B', deg: 'd=3', dx: 0, dy: -22 },
      { x: 104, y: 158, name: 'C', deg: 'd=3', dx: -28, dy: 16 },
      { x: 218, y: 96, name: 'D', deg: 'd=2', dx: 26, dy: -4 },
      { x: 196, y: 168, name: 'E', deg: 'd=2', dx: 28, dy: 12 },
    ].map((v) => (
      <g key={v.name}>
        <circle cx={v.x} cy={v.y} r="13" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
          {v.name}
        </text>
        <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize="11" fontWeight="600" fill={MUTED}>
          {v.deg}
        </text>
      </g>
    ))}
    <text x="140" y="200" textAnchor="middle" fontSize="11" fill={SLATE}>
      5 csúcs, 6 él, nincs hurok- és többszörös él
    </text>

    {/* Jobb panel: nem egyszerű gráf */}
    <rect x="288" y="8" width="264" height="204" rx="12" fill="#fff1f2" stroke="#fecdd3" strokeWidth="1.5" />
    <text x="420" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={ROSE}>
      Nem egyszerű gráf
    </text>

    {/* Sima él: Q-R */}
    <line x1="422" y1="84" x2="496" y2="148" stroke={SLATE} strokeWidth="2.2" />
    {/* Többszörös élek P-Q között */}
    <path d="M 340 132 Q 368 82 422 84" fill="none" stroke={ROSE} strokeWidth="2.5" />
    <path d="M 340 132 Q 394 128 422 84" fill="none" stroke={ROSE} strokeWidth="2.5" />
    {/* Hurokél R-en */}
    <path d="M 504 138 C 538 92, 548 158, 506 154" fill="none" stroke={ROSE} strokeWidth="2.5" />

    {/* Csúcsok */}
    {[
      { x: 340, y: 132, name: 'P' },
      { x: 422, y: 84, name: 'Q' },
      { x: 496, y: 148, name: 'R' },
    ].map((v) => (
      <g key={v.name}>
        <circle cx={v.x} cy={v.y} r="13" fill="#ffffff" stroke={SLATE} strokeWidth="2.2" />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
          {v.name}
        </text>
      </g>
    ))}

    <text x="356" y="76" textAnchor="middle" fontSize="11" fontWeight="600" fill={ROSE}>
      többszörös él
    </text>
    <text x="510" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill={ROSE}>
      hurokél
    </text>
    <text x="420" y="200" textAnchor="middle" fontSize="11" fill={SLATE}>
      Hurokél (R→R) és párhuzamos élek (P–Q)
    </text>
  </svg>
);

/** 2. Teljes gráfok: K4 és K5. */
export const CompleteGraphsFig: React.FC = () => {
  const k4 = [
    { x: 80, y: 62, l: '1' },
    { x: 186, y: 62, l: '2' },
    { x: 186, y: 158, l: '3' },
    { x: 80, y: 158, l: '4' },
  ];
  const k5Center = { x: 410, y: 114, r: 62 };
  const k5 = [0, 1, 2, 3, 4].map((i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return {
      x: Math.round(k5Center.x + k5Center.r * Math.cos(angle)),
      y: Math.round(k5Center.y + k5Center.r * Math.sin(angle)),
      l: String(i + 1),
    };
  });

  const k4Edges: [number, number][] = [];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) k4Edges.push([i, j]);

  const k5Edges: [number, number][] = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) k5Edges.push([i, j]);

  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-xl mx-auto"
      role="img"
      aria-label="K4 és K5 teljes gráfok: K4-ben 4 csúcs és 6 él, K5-ben 5 csúcs és 10 él van"
    >
      <rect x="8" y="8" width="252" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="134" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        K₄ teljes gráf
      </text>
      {k4Edges.map(([i, j]) => (
        <line key={`k4-${i}-${j}`} x1={k4[i].x} y1={k4[i].y} x2={k4[j].x} y2={k4[j].y} stroke={PURPLE} strokeWidth="2.2" />
      ))}
      {k4.map((v) => (
        <g key={`k4v-${v.l}`}>
          <circle cx={v.x} cy={v.y} r="12" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
            {v.l}
          </text>
        </g>
      ))}
      <text x="134" y="198" textAnchor="middle" fontSize="11.5" fill={SLATE}>
        n = 4, minden fokszám 3, élszám = 6
      </text>

      <rect x="280" y="8" width="272" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="416" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        K₅ teljes gráf
      </text>
      {k5Edges.map(([i, j]) => (
        <line key={`k5-${i}-${j}`} x1={k5[i].x} y1={k5[i].y} x2={k5[j].x} y2={k5[j].y} stroke={INDIGO} strokeWidth="2" />
      ))}
      {k5.map((v) => (
        <g key={`k5v-${v.l}`}>
          <circle cx={v.x} cy={v.y} r="12" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
            {v.l}
          </text>
        </g>
      ))}
      <text x="416" y="198" textAnchor="middle" fontSize="11.5" fill={SLATE}>
        n = 5, minden fokszám 4, élszám = 10
      </text>
    </svg>
  );
};

/** 3. Összefüggő vs nem összefüggő gráf (komponensek és izolált csúcs). */
export const ConnectivityFig: React.FC = () => (
  <svg
    viewBox="0 0 560 220"
    className="w-full max-w-xl mx-auto"
    role="img"
    aria-label="Bal oldalon egyetlen komponensű összefüggő gráf, jobb oldalon három komponensű nem összefüggő gráf izolált csúccsal"
  >
    {/* Bal: összefüggő */}
    <rect x="8" y="8" width="256" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="136" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
      Összefüggő (1 komponens)
    </text>
    <g stroke={PURPLE} strokeWidth="2.4">
      <line x1="56" y1="86" x2="112" y2="66" />
      <line x1="112" y1="66" x2="112" y2="146" />
      <line x1="56" y1="86" x2="112" y2="146" />
      <line x1="112" y1="106" x2="112" y2="66" opacity="0" />
      <line x1="112" y1="146" x2="180" y2="122" />
      <line x1="180" y1="122" x2="226" y2="74" />
      <line x1="180" y1="122" x2="226" y2="160" />
    </g>
    {[
      { x: 56, y: 86, l: 'A' },
      { x: 112, y: 66, l: 'B' },
      { x: 112, y: 146, l: 'C' },
      { x: 180, y: 122, l: 'D' },
      { x: 226, y: 74, l: 'E' },
      { x: 226, y: 160, l: 'F' },
    ].map((v) => (
      <g key={v.l}>
        <circle cx={v.x} cy={v.y} r="11" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_PURPLE}>
          {v.l}
        </text>
      </g>
    ))}
    <text x="136" y="198" textAnchor="middle" fontSize="11" fill={SLATE}>
      Bármely két csúcs között vezet út
    </text>

    {/* Jobb: nem összefüggő, 3 komponens */}
    <rect x="280" y="8" width="272" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="416" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={ROSE}>
      Nem összefüggő (3 komponens)
    </text>

    {/* Komponens keretek */}
    <rect x="296" y="48" width="102" height="122" rx="10" fill={INDIGO_BG} fillOpacity="0.45" stroke={INDIGO} strokeDasharray="5 4" strokeWidth="1.4" />
    <rect x="410" y="48" width="66" height="122" rx="10" fill={LILAC} fillOpacity="0.55" stroke={PURPLE} strokeDasharray="5 4" strokeWidth="1.4" />
    <rect x="488" y="80" width="50" height="62" rx="10" fill="#ffe4e6" fillOpacity="0.65" stroke={ROSE} strokeDasharray="5 4" strokeWidth="1.4" />

    {/* 1. komponens élek */}
    <g stroke={INDIGO} strokeWidth="2.3">
      <line x1="322" y1="80" x2="372" y2="80" />
      <line x1="372" y1="80" x2="347" y2="142" />
      <line x1="322" y1="80" x2="347" y2="142" />
    </g>
    {/* 2. komponens él */}
    <line x1="443" y1="80" x2="443" y2="142" stroke={PURPLE} strokeWidth="2.3" />

    {[
      { x: 322, y: 80, l: '1', c: INDIGO, bg: INDIGO_BG, tc: DARK_INDIGO },
      { x: 372, y: 80, l: '2', c: INDIGO, bg: INDIGO_BG, tc: DARK_INDIGO },
      { x: 347, y: 142, l: '3', c: INDIGO, bg: INDIGO_BG, tc: DARK_INDIGO },
      { x: 443, y: 80, l: '4', c: PURPLE, bg: LILAC, tc: DARK_PURPLE },
      { x: 443, y: 142, l: '5', c: PURPLE, bg: LILAC, tc: DARK_PURPLE },
      { x: 513, y: 110, l: '6', c: ROSE, bg: '#fff1f2', tc: ROSE },
    ].map((v) => (
      <g key={v.l}>
        <circle cx={v.x} cy={v.y} r="11" fill={v.bg} stroke={v.c} strokeWidth="2.2" />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={v.tc}>
          {v.l}
        </text>
      </g>
    ))}
    <text x="513" y="158" textAnchor="middle" fontSize="10" fontWeight="600" fill={ROSE}>
      izolált
    </text>
    <text x="416" y="198" textAnchor="middle" fontSize="11" fill={SLATE}>
      A 6-os csúcs külön komponens (d = 0)
    </text>
  </svg>
);

/** 4. Fa (körmentes összefüggő gráf, n-1 él) vs kört tartalmazó gráf. */
export const TreeVsCycleFig: React.FC = () => (
  <svg
    viewBox="0 0 560 220"
    className="w-full max-w-xl mx-auto"
    role="img"
    aria-label="Bal oldalon egy 6 csúcsú fa 5 éllel és kiemelt levelekkel, jobb oldalon egy 6 csúcsú gráf kiemelt 4-es körrel"
  >
    {/* Bal: Fa */}
    <rect x="8" y="8" width="260" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="138" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
      Fa (n = 6 csúcs, 5 él)
    </text>
    <g stroke={PURPLE} strokeWidth="2.4">
      <line x1="138" y1="62" x2="82" y2="108" />
      <line x1="138" y1="62" x2="194" y2="108" />
      <line x1="82" y1="108" x2="48" y2="158" />
      <line x1="82" y1="108" x2="116" y2="158" />
      <line x1="194" y1="108" x2="226" y2="158" />
    </g>
    {[
      { x: 138, y: 62, l: 'A', leaf: false },
      { x: 82, y: 108, l: 'B', leaf: false },
      { x: 194, y: 108, l: 'C', leaf: false },
      { x: 48, y: 158, l: 'D', leaf: true },
      { x: 116, y: 158, l: 'E', leaf: true },
      { x: 226, y: 158, l: 'F', leaf: true },
    ].map((v) => (
      <g key={v.l}>
        <circle
          cx={v.x}
          cy={v.y}
          r="12"
          fill={v.leaf ? INDIGO_BG : LILAC}
          stroke={v.leaf ? INDIGO : PURPLE}
          strokeWidth="2.2"
        />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={v.leaf ? DARK_INDIGO : DARK_PURPLE}>
          {v.l}
        </text>
      </g>
    ))}
    <text x="138" y="198" textAnchor="middle" fontSize="11" fill={SLATE}>
      Nincs kör; D, E, F levelek (d = 1)
    </text>

    {/* Jobb: Kört tartalmazó gráf */}
    <rect x="284" y="8" width="268" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="418" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={ROSE}>
      Van benne kör (nem fa)
    </text>
    {/* Kiemelt 4-es kör: 1-2-3-4-1 */}
    <g stroke={ROSE} strokeWidth="3.2">
      <line x1="342" y1="74" x2="432" y2="74" />
      <line x1="432" y1="74" x2="432" y2="154" />
      <line x1="432" y1="154" x2="342" y2="154" />
      <line x1="342" y1="154" x2="342" y2="74" />
    </g>
    {/* További élek */}
    <g stroke={SLATE} strokeWidth="2.2">
      <line x1="432" y1="74" x2="508" y2="74" />
      <line x1="432" y1="154" x2="508" y2="154" />
    </g>
    {[
      { x: 342, y: 74, l: '1', cyc: true },
      { x: 432, y: 74, l: '2', cyc: true },
      { x: 432, y: 154, l: '3', cyc: true },
      { x: 342, y: 154, l: '4', cyc: true },
      { x: 508, y: 74, l: '5', cyc: false },
      { x: 508, y: 154, l: '6', cyc: false },
    ].map((v) => (
      <g key={v.l}>
        <circle
          cx={v.x}
          cy={v.y}
          r="12"
          fill={v.cyc ? '#ffe4e6' : '#ffffff'}
          stroke={v.cyc ? ROSE : SLATE}
          strokeWidth="2.2"
        />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={v.cyc ? ROSE : SLATE}>
          {v.l}
        </text>
      </g>
    ))}
    <text x="418" y="198" textAnchor="middle" fontSize="11" fill={SLATE}>
      1–2–3–4–1 kör (n = 6 csúcs, 6 él)
    </text>
  </svg>
);

/** 5. Kézfogás-tétel vizualizáció: minden él 2 végponttal növeli a fokszámösszeget. */
export const HandshakeTheoremFig: React.FC = () => {
  const verts = [
    { id: 'A', x: 96, y: 66, d: 3 },
    { id: 'B', x: 242, y: 58, d: 3 },
    { id: 'C', x: 326, y: 132, d: 2 },
    { id: 'D', x: 186, y: 174, d: 3 },
    { id: 'E', x: 64, y: 156, d: 1 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 3],
    [0, 4],
    [1, 2],
    [1, 3],
    [2, 3],
  ];

  const stub = (x1: number, y1: number, x2: number, y2: number) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    return {
      px: x1 + ux * 20,
      py: y1 + uy * 20,
      qx: x2 - ux * 20,
      qy: y2 - uy * 20,
    };
  };

  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-xl mx-auto"
      role="img"
      aria-label="Kézfogás-tétel: egy 5 csúcsú, 6 élű gráf minden élének két végpontja rózsaszín ponttal jelölve, a fokszámok összege 3+3+2+3+1=12, ami 2×6"
    >
      <rect x="8" y="8" width="544" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />

      {/* Élek + 2-2 végpont-jelölés */}
      {edges.map(([i, j], idx) => {
        const a = verts[i];
        const b = verts[j];
        const s = stub(a.x, a.y, b.x, b.y);
        return (
          <g key={idx}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={INDIGO} strokeWidth="2.4" />
            <circle cx={s.px} cy={s.py} r="4.2" fill={ROSE} />
            <circle cx={s.qx} cy={s.qy} r="4.2" fill={ROSE} />
          </g>
        );
      })}

      {/* Csúcsok */}
      {verts.map((v) => (
        <g key={v.id}>
          <circle cx={v.x} cy={v.y} r="14" fill={LILAC} stroke={PURPLE} strokeWidth="2.3" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
            {v.id}
          </text>
        </g>
      ))}

      {/* Jobb oldali magyarázó doboz */}
      <rect x="366" y="34" width="170" height="152" rx="10" fill="#ffffff" stroke={GRID} strokeWidth="1.5" />
      <text x="451" y="58" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        Kézfogás-tétel
      </text>
      <text x="380" y="84" fontSize="11.5" fill={SLATE}>
        d(A) = 3, d(B) = 3
      </text>
      <text x="380" y="102" fontSize="11.5" fill={SLATE}>
        d(C) = 2, d(D) = 3
      </text>
      <text x="380" y="120" fontSize="11.5" fill={SLATE}>
        d(E) = 1
      </text>
      <line x1="380" y1="132" x2="522" y2="132" stroke={GRID} strokeWidth="1.2" />
      <text x="451" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill={ROSE}>
        Σ d(v) = 12 = 2 · 6
      </text>
      <text x="451" y="172" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        6 él → 12 piros végpont
      </text>
    </svg>
  );
};

/** 6. Séta, út, körséta, kör kiemelve egy azonos alapgráfon (2x2 rács). */
export const WalkPathCycleFig: React.FC = () => {
  const baseNodes = [
    { id: 'A', x: 42, y: 42 },
    { id: 'B', x: 118, y: 36 },
    { id: 'C', x: 196, y: 46 },
    { id: 'D', x: 76, y: 92 },
    { id: 'E', x: 162, y: 92 },
  ];
  const baseEdges: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
    [3, 4],
  ];

  const panels: {
    title: string;
    subtitle: string;
    ox: number;
    oy: number;
    highlightEdges: [number, number][];
    color: string;
  }[] = [
    {
      title: 'Séta: A–B–E–B–C',
      subtitle: 'Csúcs és él is ismétlődhet',
      ox: 10,
      oy: 8,
      highlightEdges: [
        [0, 1],
        [1, 4],
        [1, 2],
      ],
      color: PURPLE,
    },
    {
      title: 'Út: A–D–B–E–C',
      subtitle: 'Minden csúcs különböző',
      ox: 288,
      oy: 8,
      highlightEdges: [
        [0, 3],
        [3, 1],
        [1, 4],
        [4, 2],
      ],
      color: INDIGO,
    },
    {
      title: 'Körséta: A–B–D–A–B–E–D–A',
      subtitle: 'Zárt, de csúcs ismétlődik (B, D)',
      ox: 10,
      oy: 142,
      highlightEdges: [
        [0, 1],
        [1, 3],
        [0, 3],
        [1, 4],
        [3, 4],
      ],
      color: ROSE,
    },
    {
      title: 'Kör: B–C–E–D–B',
      subtitle: 'Zárt, csak a kezdő=végpont azonos',
      ox: 288,
      oy: 142,
      highlightEdges: [
        [1, 2],
        [2, 4],
        [3, 4],
        [1, 3],
      ],
      color: PURPLE,
    },
  ];

  const isHighlighted = (a: number, b: number, list: [number, number][]) =>
    list.some(([u, v]) => (u === a && v === b) || (u === b && v === a));

  return (
    <svg
      viewBox="0 0 560 274"
      className="w-full max-w-xl mx-auto"
      role="img"
      aria-label="Négy panelen a séta, út, körséta és kör összehasonlítása ugyanazon az 5 csúcsú gráfon"
    >
      {panels.map((p) => (
        <g key={p.title} transform={`translate(${p.ox}, ${p.oy})`}>
          <rect x="0" y="0" width="262" height="124" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.4" />
          <text x="131" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={p.color}>
            {p.title}
          </text>
          {baseEdges.map(([u, v], idx) => {
            const hl = isHighlighted(u, v, p.highlightEdges);
            return (
              <line
                key={idx}
                x1={baseNodes[u].x + 12}
                y1={baseNodes[u].y + 8}
                x2={baseNodes[v].x + 12}
                y2={baseNodes[v].y + 8}
                stroke={hl ? p.color : GRID}
                strokeWidth={hl ? 3.2 : 1.6}
              />
            );
          })}
          {baseNodes.map((n) => (
            <g key={n.id}>
              <circle cx={n.x + 12} cy={n.y + 8} r="9.5" fill="#ffffff" stroke={SLATE} strokeWidth="1.6" />
              <text x={n.x + 12} y={n.y + 11.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={SLATE}>
                {n.id}
              </text>
            </g>
          ))}
          <text x="131" y="116" textAnchor="middle" fontSize="10" fill={MUTED}>
            {p.subtitle}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** 7. Komplementer gráf: G és Ḡ egymás mellett 5 csúcson. */
export const ComplementGraphFig: React.FC = () => {
  const pentagon = (cx: number, cy: number, r: number) =>
    [0, 1, 2, 3, 4].map((i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      return {
        x: Math.round(cx + r * Math.cos(a)),
        y: Math.round(cy + r * Math.sin(a)),
        l: String.fromCharCode(65 + i),
      };
    });

  const leftV = pentagon(136, 114, 58);
  const rightV = pentagon(424, 114, 58);
  const gEdges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 4],
  ];
  const allPairs: [number, number][] = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) allPairs.push([i, j]);
  const hasEdge = (u: number, v: number) => gEdges.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
  const compEdges = allPairs.filter(([u, v]) => !hasEdge(u, v));

  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-xl mx-auto"
      role="img"
      aria-label="Egy 5 csúcsú 4 élű G gráf és a hozzá tartozó 6 élű komplementer gráf egymás mellett"
    >
      {/* Bal: G */}
      <rect x="8" y="8" width="256" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="136" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        G gráf (4 él)
      </text>
      {compEdges.map(([u, v], idx) => (
        <line
          key={`ghost-l-${idx}`}
          x1={leftV[u].x}
          y1={leftV[u].y}
          x2={leftV[v].x}
          y2={leftV[v].y}
          stroke={GRID}
          strokeDasharray="4 4"
          strokeWidth="1.2"
        />
      ))}
      {gEdges.map(([u, v], idx) => (
        <line key={`g-${idx}`} x1={leftV[u].x} y1={leftV[u].y} x2={leftV[v].x} y2={leftV[v].y} stroke={PURPLE} strokeWidth="2.8" />
      ))}
      {leftV.map((v) => (
        <g key={`lv-${v.l}`}>
          <circle cx={v.x} cy={v.y} r="11" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_PURPLE}>
            {v.l}
          </text>
        </g>
      ))}
      <text x="136" y="198" textAnchor="middle" fontSize="11" fill={SLATE}>
        Fokszámok: 2, 2, 2, 1, 1
      </text>

      {/* Középen nyíl */}
      <text x="280" y="118" textAnchor="middle" fontSize="18" fontWeight="700" fill={MUTED}>
        ↔
      </text>

      {/* Jobb: Ḡ */}
      <rect x="296" y="8" width="256" height="204" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="424" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        Komplementer gráf (6 él)
      </text>
      {gEdges.map(([u, v], idx) => (
        <line
          key={`ghost-r-${idx}`}
          x1={rightV[u].x}
          y1={rightV[u].y}
          x2={rightV[v].x}
          y2={rightV[v].y}
          stroke={GRID}
          strokeDasharray="4 4"
          strokeWidth="1.2"
        />
      ))}
      {compEdges.map(([u, v], idx) => (
        <line key={`c-${idx}`} x1={rightV[u].x} y1={rightV[u].y} x2={rightV[v].x} y2={rightV[v].y} stroke={INDIGO} strokeWidth="2.5" />
      ))}
      {rightV.map((v) => (
        <g key={`rv-${v.l}`}>
          <circle cx={v.x} cy={v.y} r="11" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
          <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_INDIGO}>
            {v.l}
          </text>
        </g>
      ))}
      <text x="424" y="198" textAnchor="middle" fontSize="11" fill={SLATE}>
        Fokszámok: 2, 2, 2, 3, 3 (4 + 6 = 10)
      </text>
    </svg>
  );
};

/** 8. Izomorf (másképp lerajzolt) vs nem izomorf azonos fokszámsorozatú gráfok. */
export const IsomorphicVsNonIsomorphicFig: React.FC = () => (
  <svg
    viewBox="0 0 560 250"
    className="w-full max-w-xl mx-auto"
    role="img"
    aria-label="Bal oldalon két izomorf, másképp lerajzolt 4-es kör; jobb oldalon két nem izomorf 6 csúcsú 2-reguláris gráf, egy 6-os kör és két különálló háromszög"
  >
    {/* Bal panel: Izomorf pár (C4 kétféleképpen) */}
    <rect x="8" y="8" width="264" height="234" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="140" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
      Izomorf gráfok (C₄ másképp rajzolva)
    </text>

    {/* Négyzet: A-B-C-D-A */}
    <g stroke={PURPLE} strokeWidth="2.3">
      <line x1="40" y1="74" x2="108" y2="74" />
      <line x1="108" y1="74" x2="108" y2="146" />
      <line x1="108" y1="146" x2="40" y2="146" />
      <line x1="40" y1="146" x2="40" y2="74" />
    </g>
    {[
      { x: 40, y: 74, l: 'A' },
      { x: 108, y: 74, l: 'B' },
      { x: 108, y: 146, l: 'C' },
      { x: 40, y: 146, l: 'D' },
    ].map((v) => (
      <g key={`iso1-${v.l}`}>
        <circle cx={v.x} cy={v.y} r="10.5" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
        <text x={v.x} y={v.y + 3.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_PURPLE}>
          {v.l}
        </text>
      </g>
    ))}

    <text x="140" y="114" textAnchor="middle" fontSize="16" fontWeight="700" fill={PURPLE}>
      ≅
    </text>

    {/* Keresztezett rajz: 1-2-3-4-1 ahol 1(bal fent), 3(jobb fent), 2(jobb lent), 4(bal lent) */}
    <g stroke={INDIGO} strokeWidth="2.3">
      <line x1="172" y1="74" x2="240" y2="146" />
      <line x1="240" y1="146" x2="240" y2="74" />
      <line x1="240" y1="74" x2="172" y2="146" />
      <line x1="172" y1="146" x2="172" y2="74" />
    </g>
    {[
      { x: 172, y: 74, l: '1' },
      { x: 240, y: 146, l: '2' },
      { x: 240, y: 74, l: '3' },
      { x: 172, y: 146, l: '4' },
    ].map((v) => (
      <g key={`iso2-${v.l}`}>
        <circle cx={v.x} cy={v.y} r="10.5" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
        <text x={v.x} y={v.y + 3.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_INDIGO}>
          {v.l}
        </text>
      </g>
    ))}
    <text x="140" y="188" textAnchor="middle" fontSize="10.8" fill={SLATE}>
      Megfeleltetés: A↔1, B↔2, C↔3, D↔4
    </text>
    <text x="140" y="206" textAnchor="middle" fontSize="10.5" fill={MUTED}>
      A kereszteződés nem csúcs!
    </text>

    {/* Jobb panel: Nem izomorf, azonos fokszámsorozat */}
    <rect x="288" y="8" width="264" height="234" rx="12" fill="#fff1f2" stroke="#fecdd3" strokeWidth="1.5" />
    <text x="420" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ROSE}>
      Nem izomorf (pedig minden fokszám 2)
    </text>

    {/* C6 hatszög */}
    {(() => {
      const hex = [0, 1, 2, 3, 4, 5].map((i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
        return { x: Math.round(350 + 38 * Math.cos(a)), y: Math.round(112 + 38 * Math.sin(a)) };
      });
      return (
        <g>
          {hex.map((p, i) => (
            <line
              key={`h-${i}`}
              x1={p.x}
              y1={p.y}
              x2={hex[(i + 1) % 6].x}
              y2={hex[(i + 1) % 6].y}
              stroke={SLATE}
              strokeWidth="2.2"
            />
          ))}
          {hex.map((p, i) => (
            <circle key={`hv-${i}`} cx={p.x} cy={p.y} r="6.5" fill="#ffffff" stroke={SLATE} strokeWidth="2" />
          ))}
        </g>
      );
    })()}

    <text x="420" y="116" textAnchor="middle" fontSize="16" fontWeight="700" fill={ROSE}>
      ≇
    </text>

    {/* K3 + K3 két külön háromszög */}
    <g stroke={ROSE} strokeWidth="2.2">
      {/* felső háromszög */}
      <line x1="488" y1="60" x2="458" y2="98" />
      <line x1="458" y1="98" x2="518" y2="98" />
      <line x1="518" y1="98" x2="488" y2="60" />
      {/* alsó háromszög */}
      <line x1="488" y1="120" x2="458" y2="158" />
      <line x1="458" y1="158" x2="518" y2="158" />
      <line x1="518" y1="158" x2="488" y2="120" />
    </g>
    {[
      [488, 60],
      [458, 98],
      [518, 98],
      [488, 120],
      [458, 158],
      [518, 158],
    ].map(([x, y], i) => (
      <circle key={`t-${i}`} cx={x} cy={y} r="6.5" fill="#ffe4e6" stroke={ROSE} strokeWidth="2" />
    ))}

    <text x="420" y="188" textAnchor="middle" fontSize="10.8" fill={SLATE}>
      Mindkettő fokszámsorozata: (2, 2, 2, 2, 2, 2)
    </text>
    <text x="420" y="206" textAnchor="middle" fontSize="10.5" fill={ROSE}>
      Bal: összefüggő (C₆) · Jobb: 2 komponens (2·K₃)
    </text>
  </svg>
);
