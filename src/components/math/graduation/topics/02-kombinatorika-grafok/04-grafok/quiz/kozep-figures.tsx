import React from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. 5 csúcsú egyszerű gráf (A-E), fokszámok kiírása nélkül: d = (3, 3, 3, 2, 1), 6 él. */
export const KozepDegreeGraphFig: React.FC = () => {
  const nodes = [
    { id: 'A', x: 76, y: 74 },
    { id: 'B', x: 184, y: 56 },
    { id: 'C', x: 142, y: 158 },
    { id: 'D', x: 266, y: 132 },
    { id: 'E', x: 356, y: 92 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [2, 3],
    [3, 4],
  ];
  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full max-w-md mx-auto"
      role="img"
      aria-label="5 csúcsú egyszerű gráf A, B, C, D, E csúcsokkal és 6 éllel"
    >
      <rect x="6" y="6" width="408" height="188" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      {edges.map(([u, v], i) => (
        <line key={i} x1={nodes[u].x} y1={nodes[u].y} x2={nodes[v].x} y2={nodes[v].y} stroke={INDIGO} strokeWidth="2.4" />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="13" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** 2. 7 csúcsú nem összefüggő gráf (3 komponens: háromszög, 3-as út, izolált csúcs). */
export const KozepComponentsFig: React.FC = () => (
  <svg
    viewBox="0 0 420 190"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="7 csúcsú gráf több különálló darabból állva"
  >
    <rect x="6" y="6" width="408" height="178" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <g stroke={PURPLE} strokeWidth="2.4">
      {/* 1-2-3 háromszög */}
      <line x1="66" y1="62" x2="136" y2="62" />
      <line x1="136" y1="62" x2="101" y2="134" />
      <line x1="66" y1="62" x2="101" y2="134" />
      {/* 4-5-6 út */}
      <line x1="208" y1="60" x2="254" y2="128" />
      <line x1="254" y1="128" x2="304" y2="68" />
    </g>
    {[
      { x: 66, y: 62, l: '1' },
      { x: 136, y: 62, l: '2' },
      { x: 101, y: 134, l: '3' },
      { x: 208, y: 60, l: '4' },
      { x: 254, y: 128, l: '5' },
      { x: 304, y: 68, l: '6' },
      { x: 368, y: 104, l: '7' },
    ].map((v) => (
      <g key={v.l}>
        <circle cx={v.x} cy={v.y} r="12" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
          {v.l}
        </text>
      </g>
    ))}
  </svg>
);

/** 3. 6 csúcsú, 7 élű összefüggő gráf (fa készítése él-elhagyással: 7 - 5 = 2 él). */
export const KozepTreeCheckFig: React.FC = () => {
  const nodes = [
    { id: 'A', x: 74, y: 58 },
    { id: 'B', x: 186, y: 58 },
    { id: 'C', x: 186, y: 142 },
    { id: 'D', x: 74, y: 142 },
    { id: 'E', x: 314, y: 142 },
    { id: 'F', x: 314, y: 58 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [0, 2],
    [2, 4],
    [1, 5],
  ];
  return (
    <svg
      viewBox="0 0 400 196"
      className="w-full max-w-md mx-auto"
      role="img"
      aria-label="6 csúcsú, 7 élű összefüggő gráf"
    >
      <rect x="6" y="6" width="388" height="184" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      {edges.map(([u, v], i) => (
        <line key={i} x1={nodes[u].x} y1={nodes[u].y} x2={nodes[v].x} y2={nodes[v].y} stroke={SLATE} strokeWidth="2.3" />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="12" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** 4. 4 csúcsú teljes gráf (K4) kereszteződő átlókkal (a metszéspont NEM csúcs). */
export const KozepCrossedEdgesFig: React.FC = () => {
  const pts = [
    { id: 'P', x: 120, y: 48 },
    { id: 'Q', x: 260, y: 48 },
    { id: 'R', x: 260, y: 152 },
    { id: 'S', x: 120, y: 152 },
  ];
  const pairs: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [0, 2],
    [1, 3],
  ];
  return (
    <svg
      viewBox="0 0 380 196"
      className="w-full max-w-sm mx-auto"
      role="img"
      aria-label="Négy megjelölt csúcs (P, Q, R, S) minden párja összekötve, a két átló középen metszi egymást"
    >
      <rect x="6" y="6" width="368" height="184" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      {pairs.map(([u, v], i) => (
        <line key={i} x1={pts[u].x} y1={pts[u].y} x2={pts[v].x} y2={pts[v].y} stroke={INDIGO} strokeWidth="2.4" />
      ))}
      {pts.map((p) => (
        <g key={p.id}>
          <circle cx={p.x} cy={p.y} r="13" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
            {p.id}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** 5. 5 csapatos bajnokság eddig lejátszott meccsei (6 él: AB, AC, AD, BC, CE, DE). */
export const KozepTournamentFig: React.FC = () => {
  const nodes = [0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return {
      id: String.fromCharCode(65 + i),
      x: Math.round(190 + 66 * Math.cos(a)),
      y: Math.round(106 + 66 * Math.sin(a)),
    };
  });
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [2, 4],
    [3, 4],
  ];
  return (
    <svg
      viewBox="0 0 380 206"
      className="w-full max-w-sm mx-auto"
      role="img"
      aria-label="Öt csapat (A, B, C, D, E) eddig lejátszott 6 mérkőzésének gráfja"
    >
      <rect x="6" y="6" width="368" height="194" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="190" y="24" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>
        Eddig lejátszott mérkőzések
      </text>
      {edges.map(([u, v], i) => (
        <line key={i} x1={nodes[u].x} y1={nodes[u].y} x2={nodes[v].x} y2={nodes[v].y} stroke={PURPLE} strokeWidth="2.4" />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="12" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
};
